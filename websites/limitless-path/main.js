/* Limitless Path — UAT draft interactions. */
(function () {
  "use strict";

  var D = window.LP_DATA;
  var G = window.Garments;
  var byId = {};
  D.products.forEach(function (p) { byId[p.id] = p; });

  function $(id) { return document.getElementById(id); }
  function money(n) { return "$" + n.toLocaleString("en-US"); }
  function pad2(n) { return String(n).padStart(2, "0"); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function piece(id, ci) { var p = byId[id]; return { type: p.type, colors: p.colors[ci] }; }
  function pieceSvg(id, ci, label) { var p = byId[id]; return G.svg(p.type, p.colors[ci], label); }
  function lookSvg(top, bottom, shoes, label) {
    return G.outfit({ top: piece(top[0], top[1]), bottom: piece(bottom[0], bottom[1]), shoe: shoes ? piece(shoes[0], shoes[1]) : null }, label);
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
     Hero: wordmark fitted to the page width, then stretched once
     ========================================================= */
  var hero = document.querySelector(".hero");
  var heroWord = document.querySelector(".hero-word");
  var hw1 = document.querySelector(".hw-1");
  var hw2 = document.querySelector(".hw-2");

  $("hero-figure").innerHTML = lookSvg(["ridge-shell", 0], ["contour-cargo", 0], ["waypoint-runner", 2],
    "Ridge Shell in Glacier, Contour Cargo in Moss and Waypoint Runner in Sand and Moss");

  function fitHero() {
    var avail = heroWord.clientWidth;
    hw1.style.display = "inline-block";
    hw1.style.fontSize = "100px";
    var prevAnim = hw1.style.animation;
    hw1.style.animation = "none";
    var w = hw1.getBoundingClientRect().width;
    hw1.style.animation = prevAnim;
    hw1.style.display = "";
    var size = Math.floor((100 * avail) / w * 0.995);
    hw1.style.fontSize = size + "px";
    hw2.style.fontSize = size + "px";
  }

  /* =========================================================
     Trail lookbook
     ========================================================= */
  var trail = $("trail");
  var viewport = $("trail-viewport");
  var track = $("trail-track");
  var profile = $("trail-profile");
  var roKm = $("ro-km");
  var roM = $("ro-m");
  var looks = [];
  var samples = [];
  var points = [];
  var scrollDist = 0;
  var native = false;
  var anchorX = 0;
  var dot, ring;

  D.looks.forEach(function (L, i) {
    var el = document.createElement("article");
    el.className = "look";
    var items = [L.top, L.bottom, L.shoes].map(function (it) {
      var p = byId[it[0]];
      return "<li><span>" + p.name + ", " + p.colors[it[1]].name + "</span><span>" + money(p.price) + "</span></li>";
    }).join("");
    el.innerHTML =
      '<div class="look-figure">' + lookSvg(L.top, L.bottom, L.shoes, "Look: " + L.name) + "</div>" +
      '<div class="look-card">' +
        '<p class="look-place">km ' + L.km.toFixed(1) + ", " + L.elev.toLocaleString("en-US") + " m</p>" +
        '<h3 class="look-name">' + L.name + "</h3>" +
        '<p class="look-note">' + L.note + "</p>" +
        '<ul class="look-items">' + items + "</ul>" +
        '<button class="look-btn" type="button" data-look="' + i + '">Lay out this kit</button>' +
      "</div>";
    track.appendChild(el);
    looks.push(el);
  });

  function isNativeMode() { return reduceMotion || window.innerWidth < 900; }

  function catmullRom(pts) {
    var d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      var c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      var c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += " C" + c1x.toFixed(1) + " " + c1y.toFixed(1) + " " + c2x.toFixed(1) + " " + c2y.toFixed(1) + " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
    }
    return d;
  }

  function layoutTrail() {
    var wasNative = native;
    native = isNativeMode();
    trail.classList.toggle("is-native", native);
    // Only focusable when it is a sideways scroller (phones, reduced motion).
    if (native) viewport.setAttribute("tabindex", "0"); else viewport.removeAttribute("tabindex");
    if (native) { trail.style.height = ""; track.style.transform = ""; }
    else if (wasNative !== native) { track.style.transform = ""; }

    var vw = viewport.clientWidth;
    var vh = viewport.clientHeight;
    var figH = Math.round(vh * (native ? 0.56 : 0.7));
    var figW = Math.round(figH * 320 / 702);
    var cardW = native ? Math.min(180, vw * 0.42) : 210;
    var groupW = figW + 18 + cardW;
    var lookW = native ? Math.max(groupW + 28, Math.min(vw * 0.88, 440)) : clamp(vw * 0.36, 420, 560);
    // anchorX is where the "current" figure stands on screen: the centre on desktop,
    // and wherever centres the whole look (figure + card) on phones.
    anchorX = native ? (vw - groupW) / 2 + figW / 2 : vw / 2;
    var figOffset = lookW / 2 - groupW / 2 + figW / 2;
    var startPad = anchorX - figOffset;
    var trackW = startPad + lookW * (looks.length - 1) + figOffset + (vw - anchorX);
    var maxE = Math.max.apply(null, D.looks.map(function (l) { return l.elev; }));
    function yOf(e) { return vh * 0.95 - (e / maxE) * vh * 0.21; }

    track.style.width = trackW + "px";
    points = [];
    var pts = [[0, yOf(D.looks[0].elev)]];
    D.looks.forEach(function (L, i) {
      var cx = startPad + lookW * i + lookW / 2;
      var figCx = cx - groupW / 2 + figW / 2;
      points.push({ x: figCx, km: L.km, elev: L.elev });
      if (i > 0) {
        var prev = D.looks[i - 1];
        var px = points[i - 1].x;
        var wiggle = (i % 2 ? 1 : -1) * Math.abs(L.elev - prev.elev) * 0.18 + 60;
        pts.push([(px + figCx) / 2, yOf((L.elev + prev.elev) / 2 + wiggle)]);
      }
      pts.push([figCx, yOf(L.elev)]);
      var el = looks[i];
      el.style.width = groupW + "px";
      el.style.height = figH + "px";
      el.style.left = (cx - groupW / 2) + "px";
      el.style.top = (yOf(L.elev) - figH + 6) + "px";
      el.querySelector(".look-figure").style.height = figH + "px";
      el.querySelector(".look-figure").style.width = figW + "px";
      el.querySelector(".look-card").style.width = cardW + "px";
    });
    pts.push([trackW, yOf(D.looks[D.looks.length - 1].elev)]);

    var line = catmullRom(pts);
    var ticks = points.map(function (p, i) {
      return '<line class="profile-tick" x1="' + p.x + '" x2="' + p.x + '" y1="' + (yOf(D.looks[i].elev) + 8) + '" y2="' + (vh - 4) + '" stroke-dasharray="2 4"/>';
    }).join("");
    profile.setAttribute("viewBox", "0 0 " + trackW + " " + vh);
    profile.setAttribute("width", trackW);
    profile.setAttribute("height", vh);
    profile.innerHTML =
      '<defs><linearGradient id="trail-fill" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#2E3CF0" stop-opacity=".12"/><stop offset="1" stop-color="#2E3CF0" stop-opacity="0"/></linearGradient></defs>' +
      '<path class="profile-area" d="' + line + " L" + trackW + " " + vh + " L0 " + vh + ' Z"/>' +
      ticks +
      '<path class="profile-line" id="profile-line" d="' + line + '"/>' +
      '<circle class="profile-ring" r="14"/><circle class="profile-dot" r="6"/>';
    dot = profile.querySelector(".profile-dot");
    ring = profile.querySelector(".profile-ring");

    // Sample the path once so the dot can follow it by x.
    var path = $("profile-line");
    var total = path.getTotalLength();
    samples = [];
    for (var s = 0; s <= total; s += 4) {
      var pt = path.getPointAtLength(s);
      samples.push([pt.x, pt.y]);
    }

    scrollDist = Math.max(0, trackW - vw);
    if (!native) trail.style.height = (scrollDist + window.innerHeight) + "px";
    updateTrail();
  }

  function yAt(x) {
    var lo = 0, hi = samples.length - 1;
    while (hi - lo > 1) {
      var mid = (lo + hi) >> 1;
      if (samples[mid][0] < x) lo = mid; else hi = mid;
    }
    var a = samples[lo], b = samples[hi];
    var t = b[0] === a[0] ? 0 : (x - a[0]) / (b[0] - a[0]);
    return a[1] + (b[1] - a[1]) * t;
  }

  function readoutAt(x) {
    if (x <= points[0].x) return points[0];
    var last = points[points.length - 1];
    if (x >= last.x) return last;
    for (var i = 0; i < points.length - 1; i++) {
      var a = points[i], b = points[i + 1];
      if (x >= a.x && x <= b.x) {
        var t = (x - a.x) / (b.x - a.x);
        return { km: a.km + (b.km - a.km) * t, elev: a.elev + (b.elev - a.elev) * t };
      }
    }
    return last;
  }

  var lastKm = "", lastM = "";
  function updateTrail() {
    if (!samples.length) return;
    var vw = viewport.clientWidth;
    var offset;
    if (native) {
      offset = viewport.scrollLeft;
    } else {
      var rect = trail.getBoundingClientRect();
      var p = scrollDist ? clamp(-rect.top / scrollDist, 0, 1) : 0;
      offset = p * scrollDist;
      track.style.transform = "translate3d(" + (-offset) + "px,0,0)";
    }
    var hx = offset + anchorX;
    var hy = yAt(hx);
    dot.setAttribute("cx", hx); dot.setAttribute("cy", hy);
    ring.setAttribute("cx", hx); ring.setAttribute("cy", hy);
    var r = readoutAt(hx);
    var km = r.km.toFixed(1), m = Math.round(r.elev / 10) * 10;
    m = m.toLocaleString("en-US");
    if (km !== lastKm) { roKm.textContent = km; lastKm = km; }
    if (m !== lastM) { roM.textContent = m; lastM = m; }
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; if (!native) updateTrail(); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  viewport.addEventListener("scroll", function () { if (native) requestAnimationFrame(updateTrail); }, { passive: true });

  track.addEventListener("click", function (e) {
    var btn = e.target.closest(".look-btn");
    if (!btn) return;
    setKitFromLook(+btn.getAttribute("data-look"));
    $("kit").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* =========================================================
     Product viewer
     ========================================================= */
  var P = D.products;
  var view = { i: 0, c: 0, size: null };
  var stageItem = $("pv-item");
  var rail = $("pv-rail");
  $("pv-total").textContent = pad2(P.length);

  P.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "rail-thumb";
    b.setAttribute("role", "listitem");
    b.setAttribute("aria-label", p.name);
    b.innerHTML = pieceSvg(p.id, 0);
    b.addEventListener("click", function () { showProduct(i, 0, i < view.i ? -1 : 1); });
    rail.appendChild(b);
  });

  function stageMarkup() {
    var p = P[view.i];
    return '<div class="tilt">' + pieceSvg(p.id, view.c, p.name + " in " + p.colors[view.c].name) + "</div>";
  }

  var swapTimer = null;
  function swapStage(dir) {
    clearTimeout(swapTimer);
    stageItem.classList.remove("is-entering", "is-leaving", "is-back");
    if (reduceMotion || !dir) {
      stageItem.innerHTML = stageMarkup();
      if (!reduceMotion && dir === 0) {
        void stageItem.offsetWidth;
        stageItem.classList.add("is-entering");
      }
      return;
    }
    if (dir < 0) stageItem.classList.add("is-back");
    stageItem.classList.add("is-leaving");
    swapTimer = setTimeout(function () {
      stageItem.classList.remove("is-leaving");
      stageItem.innerHTML = stageMarkup();
      void stageItem.offsetWidth;
      stageItem.classList.add("is-entering");
    }, 300);
  }

  function renderBuy() {
    var p = P[view.i];
    $("pv-color-name").textContent = p.colors[view.c].name;
    var sw = $("pv-swatches");
    sw.innerHTML = "";
    p.colors.forEach(function (col, ci) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "swatch";
      b.style.setProperty("--c1", col.base);
      b.style.setProperty("--c2", col.accent);
      b.setAttribute("aria-label", col.name);
      b.setAttribute("aria-pressed", String(ci === view.c));
      b.addEventListener("click", function () {
        if (ci === view.c) return;
        view.c = ci;
        renderBuy();
        swapStage(0);
      });
      sw.appendChild(b);
    });

    var sizes = $("pv-sizes");
    sizes.innerHTML = "";
    sizes.classList.toggle("is-one", p.sizes.length === 1);
    $("pv-size-note").textContent = p.sizeNote ? "(" + p.sizeNote + ")" : "";
    p.sizes.forEach(function (s) {
      var out = p.soldOut.indexOf(s) !== -1;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "size";
      b.textContent = s;
      b.disabled = out;
      if (out) b.setAttribute("aria-label", s + ", sold out");
      b.setAttribute("aria-pressed", String(view.size === s));
      b.addEventListener("click", function () {
        view.size = s;
        $("pv-size-error").hidden = true;
        renderBuy();
      });
      sizes.appendChild(b);
    });
  }

  function showProduct(i, c, dir) {
    view.i = (i + P.length) % P.length;
    view.c = c || 0;
    var p = P[view.i];
    view.size = p.sizes.length === 1 ? p.sizes[0] : null;
    $("pv-index").textContent = pad2(view.i + 1);
    $("shop-title").textContent = p.name;
    $("pv-price").textContent = money(p.price);
    $("pv-desc").textContent = p.desc;
    $("pv-size-error").hidden = true;
    Array.prototype.forEach.call(rail.children, function (b, bi) { b.setAttribute("aria-current", String(bi === view.i)); });
    renderBuy();
    swapStage(dir);
  }

  $("pv-prev").addEventListener("click", function () { showProduct(view.i - 1, 0, -1); });
  $("pv-next").addEventListener("click", function () { showProduct(view.i + 1, 0, 1); });

  $("pv-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var p = P[view.i];
    if (!view.size) {
      $("pv-size-error").hidden = false;
      var first = $("pv-sizes").querySelector(".size:not(:disabled)");
      if (first) first.focus();
      return;
    }
    addToBag({ id: p.id, c: view.c, size: view.size, qty: 1 });
    showToast("Added " + p.name + ", " + p.colors[view.c].name + ", size " + view.size + ".");
  });

  // Tilt the product toward the pointer.
  var stage = $("pv-stage");
  stage.addEventListener("pointermove", function (e) {
    if (reduceMotion) return;
    var r = stage.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5;
    var y = (e.clientY - r.top) / r.height - 0.5;
    var t = stage.querySelector(".tilt");
    if (t) t.style.transform = "perspective(900px) rotateY(" + (x * 14) + "deg) rotateX(" + (-y * 10) + "deg)";
  });
  // Swipe the stage to change product on touch screens.
  var swipeX = null;
  stage.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") swipeX = e.clientX; });
  stage.addEventListener("pointerup", function (e) {
    if (swipeX === null) return;
    var dx = e.clientX - swipeX;
    swipeX = null;
    if (Math.abs(dx) > 50) showProduct(view.i + (dx < 0 ? 1 : -1), 0, dx < 0 ? 1 : -1);
  });
  stage.addEventListener("pointerleave", function () {
    var t = stage.querySelector(".tilt");
    if (t) t.style.transform = "";
  });

  document.querySelectorAll("[data-open]").forEach(function (a) {
    a.addEventListener("click", function () {
      var idx = P.findIndex(function (p) { return p.id === a.getAttribute("data-open"); });
      if (idx >= 0) showProduct(idx, 0, 0);
    });
  });

  /* =========================================================
     Kit builder
     ========================================================= */
  function opts(id) { return byId[id].colors.map(function (_, ci) { return { id: id, c: ci }; }); }
  var SLOTS = [
    { key: "layer", label: "Layer", options: [null].concat(opts("ridge-shell"), opts("switchback-hoodie")), pos: { l: 3, t: 4, w: 40, r: -4 } },
    { key: "top", label: "Top", options: opts("base-tee"), pos: { l: 47, t: 3, w: 33, r: 5 } },
    { key: "bottom", label: "Bottom", options: opts("contour-cargo").concat(opts("trailhead-short")), pos: { l: 27, t: 41, w: 33, r: -3 } },
    { key: "shoes", label: "Shoes", options: opts("waypoint-runner"), pos: { l: 57, t: 67, w: 38, r: 7 } },
    { key: "cap", label: "Cap", options: [null].concat(opts("summit-cap")), pos: { l: 75, t: 39, w: 21, r: -10 } },
    { key: "bag", label: "Bag", options: [null].concat(opts("cairn-sling")), pos: { l: 2, t: 67, w: 25, r: 6 } }
  ];
  var kit = { layer: 1, top: 0, bottom: 0, shoes: 2, cap: 1, bag: 0 };
  var slotList = $("kit-slots");
  var board = $("kit-board");
  var arrowL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 L8 12 L15 19" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  var arrowR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 L16 12 L9 19" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

  SLOTS.forEach(function (slot) {
    var li = document.createElement("li");
    li.className = "kit-slot";
    li.innerHTML =
      '<span class="kit-slot-label">' + slot.label + "</span>" +
      '<span class="kit-slot-name" aria-live="polite"></span>' +
      '<span class="kit-slot-price"></span>' +
      '<span class="kit-arrows">' +
        '<button class="kit-arrow" type="button" data-step="-1" aria-label="Previous ' + slot.label.toLowerCase() + '">' + arrowL + "</button>" +
        '<button class="kit-arrow" type="button" data-step="1" aria-label="Next ' + slot.label.toLowerCase() + '">' + arrowR + "</button>" +
      "</span>";
    li.querySelectorAll(".kit-arrow").forEach(function (b) {
      b.addEventListener("click", function () {
        var n = slot.options.length;
        kit[slot.key] = (kit[slot.key] + +b.getAttribute("data-step") + n) % n;
        renderSlot(slot, true);
        renderKitTotal();
      });
    });
    slot.li = li;
    slotList.appendChild(li);

    var pieceEl = document.createElement("div");
    pieceEl.className = "kit-piece";
    pieceEl.style.left = slot.pos.l + "%";
    pieceEl.style.top = slot.pos.t + "%";
    pieceEl.style.width = slot.pos.w + "%";
    pieceEl.style.setProperty("--r", slot.pos.r + "deg");
    slot.el = pieceEl;
    board.appendChild(pieceEl);
  });

  function renderSlot(slot, animate) {
    var o = slot.options[kit[slot.key]];
    var name = slot.li.querySelector(".kit-slot-name");
    var price = slot.li.querySelector(".kit-slot-price");
    if (!o) {
      name.innerHTML = "None<small>Skip this one</small>";
      price.textContent = "";
      slot.el.innerHTML = "";
      slot.el.hidden = true;
      return;
    }
    var p = byId[o.id];
    name.innerHTML = p.name + "<small>" + p.colors[o.c].name + "</small>";
    price.textContent = money(p.price);
    slot.el.hidden = false;
    slot.el.innerHTML = pieceSvg(o.id, o.c, p.name + " in " + p.colors[o.c].name);
    if (animate && !reduceMotion) {
      slot.el.classList.remove("is-new");
      void slot.el.offsetWidth;
      slot.el.classList.add("is-new");
    }
  }

  function kitItems() {
    return SLOTS.map(function (s) { return s.options[kit[s.key]]; }).filter(Boolean);
  }
  function renderKitTotal() {
    var total = kitItems().reduce(function (sum, o) { return sum + byId[o.id].price; }, 0);
    $("kit-total").textContent = money(total);
  }
  function renderKit(animate) {
    SLOTS.forEach(function (s) { renderSlot(s, animate); });
    renderKitTotal();
  }

  function optionIndex(slot, id, c) {
    for (var i = 0; i < slot.options.length; i++) {
      var o = slot.options[i];
      if (o && o.id === id && o.c === c) return i;
    }
    return -1;
  }

  function setKitFromLook(i) {
    var L = D.looks[i];
    var topType = byId[L.top[0]].slot;
    if (topType === "layer") {
      kit.layer = optionIndex(SLOTS[0], L.top[0], L.top[1]);
    } else {
      kit.layer = 0;
      kit.top = optionIndex(SLOTS[1], L.top[0], L.top[1]);
    }
    kit.bottom = optionIndex(SLOTS[2], L.bottom[0], L.bottom[1]);
    kit.shoes = optionIndex(SLOTS[3], L.shoes[0], L.shoes[1]);
    kit.cap = 0;
    kit.bag = 0;
    renderKit(true);
  }

  $("kit-shuffle").addEventListener("click", function () {
    SLOTS.forEach(function (s) { kit[s.key] = Math.floor(Math.random() * s.options.length); });
    renderKit(true);
  });

  var DEFAULT_SIZE = { layer: "M", top: "M", bottom: "32", shoes: "42", cap: "One size", bag: "One size" };
  function pickSize(p) {
    var want = DEFAULT_SIZE[p.slot];
    if (p.sizes.indexOf(want) !== -1 && p.soldOut.indexOf(want) === -1) return want;
    return p.sizes.filter(function (s) { return p.soldOut.indexOf(s) === -1; })[0];
  }

  $("kit-add").addEventListener("click", function () {
    var items = kitItems();
    items.forEach(function (o) { addToBag({ id: o.id, c: o.c, size: pickSize(byId[o.id]), qty: 1 }, true); });
    saveBag(); renderBag(); bumpCount();
    showToast("Added " + items.length + " pieces. You can change sizes in your bag.");
  });

  /* =========================================================
     Bag
     ========================================================= */
  var bag = [];
  try { bag = JSON.parse(localStorage.getItem("lp-bag") || "[]").filter(function (it) { return byId[it.id]; }); } catch (e) { bag = []; }
  function saveBag() { try { localStorage.setItem("lp-bag", JSON.stringify(bag)); } catch (e) { /* private mode */ } }

  function addToBag(item, quiet) {
    var found = bag.find(function (b) { return b.id === item.id && b.c === item.c && b.size === item.size; });
    if (found) found.qty = Math.min(5, found.qty + 1);
    else bag.push(item);
    if (!quiet) { saveBag(); renderBag(); bumpCount(); }
  }

  var countEl = document.querySelector(".bag-count");
  function bumpCount() {
    if (reduceMotion) return;
    countEl.classList.remove("is-bump");
    void countEl.offsetWidth;
    countEl.classList.add("is-bump");
  }

  function renderBag() {
    var list = $("bag-list");
    list.innerHTML = "";
    var count = 0, sub = 0;
    bag.forEach(function (it, idx) {
      var p = byId[it.id];
      count += it.qty; sub += p.price * it.qty;
      var li = document.createElement("li");
      li.className = "bag-item";
      var sizeOpts = p.sizes.map(function (s) {
        var out = p.soldOut.indexOf(s) !== -1;
        return "<option" + (s === it.size ? " selected" : "") + (out ? " disabled" : "") + ">" + s + "</option>";
      }).join("");
      var qtyOpts = [1, 2, 3, 4, 5].map(function (q) { return "<option" + (q === it.qty ? " selected" : "") + ">" + q + "</option>"; }).join("");
      li.innerHTML =
        '<div class="bag-thumb">' + pieceSvg(p.id, it.c) + "</div>" +
        "<div>" +
          '<p class="bag-name">' + p.name + "</p>" +
          '<p class="bag-meta">' + p.colors[it.c].name + "</p>" +
          '<div class="bag-controls">' +
            '<label>Size <select data-k="size" data-i="' + idx + '">' + sizeOpts + "</select></label>" +
            '<label>Qty <select data-k="qty" data-i="' + idx + '">' + qtyOpts + "</select></label>" +
          "</div>" +
          '<button class="bag-remove" type="button" data-remove="' + idx + '">Remove</button>' +
        "</div>" +
        '<span class="bag-price">' + money(p.price * it.qty) + "</span>";
      list.appendChild(li);
    });
    countEl.textContent = count;
    $("bag-sub").textContent = money(sub);
    $("bag-empty").hidden = bag.length > 0;
    $("bag-foot").hidden = bag.length === 0;
  }

  $("bag-list").addEventListener("change", function (e) {
    var sel = e.target.closest("select");
    if (!sel) return;
    var it = bag[+sel.getAttribute("data-i")];
    if (sel.getAttribute("data-k") === "qty") it.qty = +sel.value; else it.size = sel.value;
    saveBag(); renderBag();
  });
  $("bag-list").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-remove]");
    if (!btn) return;
    bag.splice(+btn.getAttribute("data-remove"), 1);
    saveBag(); renderBag();
    $("bag-close").focus();
  });

  var bagEl = $("bag"), backdrop = $("bag-backdrop"), opener = null;
  function openBag() {
    opener = document.activeElement;
    bagEl.hidden = false; backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    $("bag-close").focus();
  }
  function closeBag() {
    bagEl.hidden = true; backdrop.hidden = true;
    document.body.style.overflow = "";
    if (opener && opener.focus) opener.focus();
  }
  document.querySelector(".bag-btn").addEventListener("click", openBag);
  $("bag-close").addEventListener("click", closeBag);
  backdrop.addEventListener("click", closeBag);
  $("bag-shop").addEventListener("click", closeBag);
  document.addEventListener("keydown", function (e) {
    if (bagEl.hidden) return;
    if (e.key === "Escape") { closeBag(); return; }
    if (e.key === "Tab") {
      var f = bagEl.querySelectorAll("button:not(:disabled), select, a[href]");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Toast */
  var toast = $("toast"), toastTimer = null;
  function showToast(text) {
    $("toast-text").textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 4500);
  }
  $("toast-view").addEventListener("click", function () { toast.hidden = true; openBag(); });

  /* Newsletter (UAT: nothing is sent) */
  $("signup-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = $("signup-email"), msg = $("signup-msg");
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    input.setAttribute("aria-invalid", String(!ok));
    msg.textContent = ok
      ? "You're on the list. This is a UAT draft, so nothing was sent."
      : "Enter an email address like you@example.com.";
    if (!ok) input.focus();
  });

  /* =========================================================
     Start
     ========================================================= */
  showProduct(0, 0, null);
  renderKit(false);
  renderBag();

  var started = false;
  function init() {
    fitHero();
    layoutTrail();
    if (!started && !reduceMotion) hero.classList.add("is-ready");
    started = true;
  }
  // Measure the wordmark only once the display face has loaded.
  var fontLoads = document.fonts && document.fonts.load
    ? Promise.all([document.fonts.load('850 100px "Anybody"'), document.fonts.load('400 16px "Hanken Grotesk"')]).catch(function () {})
    : Promise.resolve();
  fontLoads.then(function () { return document.fonts ? document.fonts.ready : null; }).then(init);
  window.addEventListener("load", function () { fitHero(); layoutTrail(); });

  var resizeTimer = null, lastW = window.innerWidth, lastH = window.innerHeight;
  window.addEventListener("resize", function () {
    // Ignore the small height changes mobile browsers make while scrolling.
    if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 120) return;
    lastW = window.innerWidth; lastH = window.innerHeight;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { fitHero(); layoutTrail(); }, 120);
  });
})();
