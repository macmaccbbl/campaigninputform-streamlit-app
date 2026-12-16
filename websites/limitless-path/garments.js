/* Limitless Path — garment illustrations drawn as SVG.
   Each draw function returns { w, h, body } so pieces can be shown alone
   or composed into an outfit. Placeholder art until product photography exists. */
(function (global) {
  "use strict";

  var uid = 0;
  function nextId(prefix) { uid += 1; return prefix + uid; }

  function hexToRgb(hex) {
    var h = hex.replace("#", "");
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgbToHex(r) {
    return "#" + r.map(function (v) { return Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0"); }).join("");
  }
  function mix(a, b, t) {
    var x = hexToRgb(a), y = hexToRgb(b);
    return rgbToHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]);
  }
  function dark(c, t) { return mix(c, "#0d1113", t == null ? 0.2 : t); }
  function light(c, t) { return mix(c, "#ffffff", t == null ? 0.2 : t); }

  function mirror(d) {
    // Mirror an absolute path (M/L/C/Q/Z with x,y pairs) around x = 160.
    return d.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, function (_, x, y) {
      return (320 - parseFloat(x)) + " " + y;
    });
  }

  // Soft studio light from the upper left, reused by every piece.
  function sheen(id) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".22"/>' +
      '<stop offset=".45" stop-color="#fff" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>';
  }

  /* ---------- Ridge Shell: hooded technical jacket ---------- */
  function shell(c) {
    var g = nextId("sh");
    var base = c.base, sl = dark(base, 0.08), deep = dark(base, 0.5), seam = dark(base, 0.3), hi = light(base, 0.25);
    var torso = "M128 74 L192 74 L230 100 L225 170 L223 350 Q160 366 97 350 L95 170 L90 100 Z";
    var sleeve = "M96 98 C72 104 60 128 57 158 L38 310 L80 322 L100 176 Z";
    var cuff = "M38 310 L80 322 L78 338 L36 326 Z";
    return {
      w: 320, h: 380,
      body:
        "<defs>" + sheen(g) + "</defs>" +
        '<path d="M116 92 C104 50 130 18 160 18 C190 18 216 50 204 92 Z" fill="' + sl + '"/>' +
        '<path d="M134 88 C130 60 144 40 160 40 C176 40 190 60 186 88 Z" fill="' + deep + '"/>' +
        '<path d="' + sleeve + '" fill="' + sl + '"/><path d="' + mirror(sleeve) + '" fill="' + sl + '"/>' +
        '<path d="' + cuff + '" fill="' + seam + '"/><path d="' + mirror(cuff) + '" fill="' + seam + '"/>' +
        '<path d="M44 330 L60 334" stroke="' + c.accent + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="' + mirror("M44 330 L60 334") + '" stroke="' + c.accent + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="' + torso + '" fill="' + base + '"/>' +
        '<path d="M132 76 Q160 118 188 76 Z" fill="' + deep + '"/>' +
        '<path d="M126 74 C130 96 146 110 160 112 C174 110 190 96 194 74" fill="none" stroke="' + seam + '" stroke-width="5"/>' +
        '<path d="M94 118 Q160 134 226 118" fill="none" stroke="' + hi + '" stroke-width="1.5" stroke-dasharray="3 4"/>' +
        '<path d="M100 176 L100 348" stroke="' + seam + '" stroke-width="1.2" opacity=".6"/>' +
        '<path d="M220 176 L220 348" stroke="' + seam + '" stroke-width="1.2" opacity=".6"/>' +
        '<path d="M160 112 L160 356" stroke="' + seam + '" stroke-width="3.2"/>' +
        '<path d="M164 112 L164 356" stroke="' + hi + '" stroke-width="1" opacity=".7"/>' +
        '<rect x="155.5" y="114" width="9" height="16" rx="2" fill="' + c.accent + '"/>' +
        '<path d="M194 134 L206 200" stroke="' + seam + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M106 252 L124 300" stroke="' + seam + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M214 252 L196 300" stroke="' + seam + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M118 150 C124 142 128 158 134 150 C140 142 144 158 150 150" fill="none" stroke="' + c.accent + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="104" cy="350" r="4.5" fill="' + c.accent + '"/><circle cx="216" cy="350" r="4.5" fill="' + c.accent + '"/>' +
        '<path d="' + torso + '" fill="url(#' + g + ')"/>' +
        '<path d="' + sleeve + '" fill="url(#' + g + ')"/>'
    };
  }

  /* ---------- Switchback Hoodie: fleece mid-layer ---------- */
  function hoodie(c) {
    var g = nextId("hd");
    var base = c.base, sl = dark(base, 0.07), deep = dark(base, 0.45), rib = dark(base, 0.16), seam = dark(base, 0.28);
    var torso = "M126 76 L194 76 L234 104 L230 172 L228 336 L92 336 L90 172 L86 104 Z";
    var sleeve = "M92 102 C66 110 56 134 54 164 L42 304 L82 312 L98 178 Z";
    var cuff = "M42 304 L82 312 L80 334 L40 326 Z";
    return {
      w: 320, h: 380,
      body:
        "<defs>" + sheen(g) + "</defs>" +
        '<path d="M112 96 C98 52 126 22 160 22 C194 22 222 52 208 96 Z" fill="' + sl + '"/>' +
        '<path d="M132 92 C128 62 142 42 160 42 C178 42 192 62 188 92 Z" fill="' + deep + '"/>' +
        '<path d="' + sleeve + '" fill="' + sl + '"/><path d="' + mirror(sleeve) + '" fill="' + sl + '"/>' +
        '<path d="' + cuff + '" fill="' + rib + '"/><path d="' + mirror(cuff) + '" fill="' + rib + '"/>' +
        '<path d="' + torso + '" fill="' + base + '"/>' +
        '<path d="M126 76 C128 100 144 116 160 116 C176 116 192 100 194 76 C186 92 174 100 160 100 C146 100 134 92 126 76 Z" fill="' + sl + '"/>' +
        '<path d="M150 108 L148 164" stroke="' + c.accent + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M170 108 L172 164" stroke="' + c.accent + '" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="145" y="162" width="6" height="12" rx="2" fill="' + seam + '"/><rect x="169" y="162" width="6" height="12" rx="2" fill="' + seam + '"/>' +
        '<path d="M112 248 L208 248 L222 318 L98 318 Z" fill="' + sl + '"/>' +
        '<path d="M112 248 L98 318" stroke="' + seam + '" stroke-width="2.4"/><path d="M208 248 L222 318" stroke="' + seam + '" stroke-width="2.4"/>' +
        '<path d="M112 248 L208 248" stroke="' + seam + '" stroke-width="1.2" stroke-dasharray="3 3"/>' +
        '<rect x="92" y="320" width="136" height="24" rx="3" fill="' + rib + '"/>' +
        '<path d="M100 324 V340 M110 324 V340 M120 324 V340 M130 324 V340 M140 324 V340 M150 324 V340 M160 324 V340 M170 324 V340 M180 324 V340 M190 324 V340 M200 324 V340 M210 324 V340 M220 324 V340" stroke="' + seam + '" stroke-width="1" opacity=".5"/>' +
        '<path d="' + torso + '" fill="url(#' + g + ')"/>' +
        '<path d="' + sleeve + '" fill="url(#' + g + ')"/>'
    };
  }

  /* ---------- Base Tee ---------- */
  function tee(c) {
    var g = nextId("te");
    var base = c.base, deep = dark(base, 0.35), seam = dark(base, 0.2);
    var body = "M112 62 Q160 80 208 62 L262 86 L292 148 L252 166 L232 134 L230 340 Q160 350 90 340 L88 134 L68 166 L28 148 L58 86 Z";
    return {
      w: 320, h: 380,
      body:
        "<defs>" + sheen(g) + "</defs>" +
        '<path d="' + body + '" fill="' + base + '"/>' +
        '<path d="M112 62 Q160 104 208 62 Q160 82 112 62 Z" fill="' + deep + '"/>' +
        '<path d="M112 62 Q160 104 208 62" fill="none" stroke="' + seam + '" stroke-width="6"/>' +
        '<path d="M34 140 L66 156 M286 140 L254 156" stroke="' + seam + '" stroke-width="1.4" stroke-dasharray="3 3"/>' +
        '<path d="M92 330 Q160 340 228 330" stroke="' + seam + '" stroke-width="1.4" stroke-dasharray="3 3" fill="none"/>' +
        '<path d="M182 140 C188 132 192 148 198 140 C204 132 208 148 214 140" fill="none" stroke="' + c.accent + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="' + body + '" fill="url(#' + g + ')"/>'
    };
  }

  /* ---------- Bottoms: cargo pant and short share a cut ---------- */
  function bottoms(c, short) {
    var g = nextId("bt");
    var base = c.base, deep = dark(base, 0.22), seam = dark(base, 0.32), hi = light(base, 0.2);
    var hem = short ? 226 : 362;
    var body = short
      ? "M100 30 L220 30 L236 118 L248 220 L174 228 L160 142 L146 228 L72 220 L84 118 Z"
      : "M100 30 L220 30 L232 120 L240 358 L178 364 L162 150 L158 150 L142 364 L80 358 L88 120 Z";
    var pocket = short ? "M80 150 L112 150 L112 200 L82 200 Z" : "M88 178 L122 178 L122 246 L90 246 Z";
    var flap = short ? "M79 146 L113 146 L113 162 L80 162 Z" : "M87 174 L123 174 L123 190 L88 190 Z";
    var cuffs = short ? "" :
      '<path d="M80 340 L142 344 L142 364 L80 358 Z" fill="' + deep + '"/>' +
      '<path d="' + mirror("M80 340 L142 344 L142 364 L80 358 Z") + '" fill="' + deep + '"/>';
    var knees = short ? "" :
      '<path d="M96 268 Q114 276 132 268 M96 280 Q114 288 132 280" stroke="' + seam + '" stroke-width="1.3" fill="none"/>' +
      '<path d="' + mirror("M96 268 Q114 276 132 268 M96 280 Q114 288 132 280") + '" stroke="' + seam + '" stroke-width="1.3" fill="none"/>';
    return {
      w: 320, h: 380, legEnd: hem,
      body:
        "<defs>" + sheen(g) + "</defs>" +
        '<path d="' + body + '" fill="' + base + '"/>' +
        '<rect x="98" y="14" width="124" height="22" rx="3" fill="' + deep + '"/>' +
        '<rect x="112" y="12" width="7" height="26" rx="2" fill="' + seam + '"/><rect x="201" y="12" width="7" height="26" rx="2" fill="' + seam + '"/><rect x="156.5" y="12" width="7" height="26" rx="2" fill="' + seam + '"/>' +
        '<path d="M160 36 L160 118 Q160 138 148 146" stroke="' + seam + '" stroke-width="2" fill="none"/>' +
        '<path d="M104 38 Q118 74 94 92" stroke="' + seam + '" stroke-width="2" fill="none"/>' +
        '<path d="' + mirror("M104 38 Q118 74 94 92") + '" stroke="' + seam + '" stroke-width="2" fill="none"/>' +
        '<path d="' + pocket + '" fill="' + hi + '" opacity=".35"/><path d="' + pocket + '" fill="none" stroke="' + seam + '" stroke-width="1.6"/>' +
        '<path d="' + flap + '" fill="' + deep + '"/>' +
        '<path d="' + mirror(pocket) + '" fill="' + hi + '" opacity=".35"/><path d="' + mirror(pocket) + '" fill="none" stroke="' + seam + '" stroke-width="1.6"/>' +
        '<path d="' + mirror(flap) + '" fill="' + deep + '"/>' +
        (short ? '<path d="M78 206 L84 206" stroke="' + c.accent + '" stroke-width="4" stroke-linecap="round"/>'
               : '<path d="M108 186 L116 186" stroke="' + c.accent + '" stroke-width="4" stroke-linecap="round"/>') +
        knees + cuffs +
        '<path d="' + body + '" fill="url(#' + g + ')"/>'
    };
  }
  function cargo(c) { return bottoms(c, false); }
  function short(c) { return bottoms(c, true); }

  /* ---------- Waypoint Runner: side profile, toe to the right ---------- */
  function shoe(c) {
    var g = nextId("so");
    var base = c.base, sole = c.sole || "#E9E7E0", deep = dark(base, 0.35), over = dark(base, 0.16), out = dark(sole, 0.62);
    var upper = "M26 128 C18 102 22 76 34 62 C42 52 54 52 64 56 L102 72 C116 60 132 46 150 40 C162 38 170 44 174 54 L192 84 C232 96 288 104 322 112 C342 116 350 124 346 132 L26 132 Z";
    return {
      w: 360, h: 190,
      body:
        "<defs>" + sheen(g) + "</defs>" +
        '<path d="M18 146 C16 162 28 172 46 172 L322 172 C340 172 350 160 346 144 Z" fill="' + out + '"/>' +
        '<path d="M40 172 v6 h14 v-6 M76 172 v6 h14 v-6 M112 172 v6 h14 v-6 M148 172 v6 h14 v-6 M184 172 v6 h14 v-6 M220 172 v6 h14 v-6 M256 172 v6 h14 v-6 M292 172 v6 h14 v-6" fill="' + out + '"/>' +
        '<path d="' + upper + '" fill="' + base + '"/>' +
        '<path d="M26 128 C18 104 22 86 32 72 L66 84 C72 100 72 116 66 128 Z" fill="' + over + '"/>' +
        '<path d="M34 62 C42 52 54 52 64 56 L102 72 L98 82 L60 68 C50 64 42 66 38 72 Z" fill="' + deep + '"/>' +
        '<path d="M102 72 C116 60 132 46 150 40 C162 38 170 44 174 54 L178 64 L120 86 Z" fill="' + light(base, 0.12) + '"/>' +
        '<path d="M110 92 L178 62 L198 92 L132 114 Z" fill="' + over + '"/>' +
        '<path d="M124 100 L136 88 M138 96 L150 82 M152 90 L164 76 M166 84 L178 70" stroke="' + (c.lace || "#F4F3EE") + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M268 104 C300 108 330 112 344 124 C348 130 342 134 332 134 L258 134 C258 122 262 110 268 104 Z" fill="' + over + '"/>' +
        '<path d="M64 120 C108 114 150 96 196 104 C230 110 256 114 292 108" fill="none" stroke="' + c.accent + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M28 60 C22 50 30 42 38 50" fill="none" stroke="' + c.accent + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="' + upper + '" fill="url(#' + g + ')"/>' +
        '<path d="M16 124 C12 142 18 154 32 156 L326 156 C342 156 352 146 348 128 C322 134 290 136 252 134 L40 130 Z" fill="' + sole + '"/>' +
        '<path d="M30 146 L330 146" stroke="' + dark(sole, 0.12) + '" stroke-width="1.5"/>' +
        '<path d="M60 138 L100 138" stroke="' + c.accent + '" stroke-width="3" stroke-linecap="round" opacity=".9"/>'
    };
  }

  /* ---------- Summit Cap ---------- */
  function cap(c) {
    var g = nextId("cp");
    var base = c.base, seam = dark(base, 0.28), under = dark(base, 0.4);
    var crown = "M60 170 C56 96 104 52 168 52 C232 52 272 100 268 170 Z";
    return {
      w: 320, h: 240,
      body:
        "<defs>" + sheen(g) + "</defs>" +
        '<path d="' + crown + '" fill="' + base + '"/>' +
        '<path d="M168 52 C150 90 140 130 140 170 M168 52 C200 90 214 130 216 170 M168 52 C120 78 92 120 86 168" fill="none" stroke="' + seam + '" stroke-width="1.6"/>' +
        '<ellipse cx="168" cy="54" rx="9" ry="4" fill="' + seam + '"/>' +
        '<path d="M176 118 C182 110 186 126 192 118 C198 110 202 126 208 118" fill="none" stroke="' + c.accent + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M60 170 L268 170 L268 178 L60 178 Z" fill="' + seam + '"/>' +
        '<path d="M150 172 C210 160 272 162 314 190 C306 204 272 208 232 202 C196 196 168 188 150 180 Z" fill="' + under + '"/>' +
        '<path d="M150 170 C210 158 272 160 314 186 C300 194 270 196 232 192 C198 188 170 182 150 176 Z" fill="' + base + '"/>' +
        '<path d="M160 174 C214 166 266 168 300 186" fill="none" stroke="' + seam + '" stroke-width="1.3" stroke-dasharray="3 3"/>' +
        '<path d="' + crown + '" fill="url(#' + g + ')"/>'
    };
  }

  /* ---------- Cairn Sling ---------- */
  function sling(c) {
    var g = nextId("sl");
    var base = c.base, seam = dark(base, 0.3), strap = c.strap || dark(base, 0.45);
    var bag = "M62 112 C62 94 76 86 94 86 L226 86 C244 86 258 94 258 112 L258 168 C258 192 242 204 218 204 L102 204 C78 204 62 192 62 168 Z";
    return {
      w: 320, h: 240,
      body:
        "<defs>" + sheen(g) + "</defs>" +
        '<path d="M70 118 C72 20 248 20 250 118" fill="none" stroke="' + strap + '" stroke-width="13" stroke-linecap="round"/>' +
        '<path d="M70 118 C72 20 248 20 250 118" fill="none" stroke="' + c.accent + '" stroke-width="2" stroke-dasharray="6 8" opacity=".8"/>' +
        '<path d="' + bag + '" fill="' + base + '"/>' +
        '<path d="M70 120 C120 104 200 104 250 120" fill="none" stroke="' + seam + '" stroke-width="3"/>' +
        '<rect x="224" y="112" width="10" height="20" rx="3" fill="' + c.accent + '"/>' +
        '<path d="M96 140 L224 140 L224 186 C224 192 220 194 214 194 L106 194 C100 194 96 192 96 186 Z" fill="' + dark(base, 0.08) + '" stroke="' + seam + '" stroke-width="1.6"/>' +
        '<path d="M140 160 C146 152 150 168 156 160 C162 152 166 168 172 160 C178 152 182 168 188 160" fill="none" stroke="' + c.accent + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="' + bag + '" fill="url(#' + g + ')"/>'
    };
  }

  var DRAW = { shell: shell, hoodie: hoodie, tee: tee, cargo: cargo, short: short, shoe: shoe, cap: cap, sling: sling };

  function svg(type, colors, label) {
    var piece = DRAW[type](colors);
    return '<svg viewBox="0 0 ' + piece.w + " " + piece.h + '" xmlns="http://www.w3.org/2000/svg" ' +
      (label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true"') + ">" + piece.body + "</svg>";
  }

  /* Compose a standing "ghost" outfit: bottom, then top over the waistband, then a pair of runners. */
  function outfit(parts, label) {
    var top = DRAW[parts.top.type](parts.top.colors);
    var bottom = DRAW[parts.bottom.type](parts.bottom.colors);
    var drop = 268;
    var feet = drop + 336; // same ground line for shorts and trousers
    var shoes = "";
    if (parts.shoe) {
      var s1 = DRAW.shoe(parts.shoe.colors), s2 = DRAW.shoe(parts.shoe.colors);
      shoes =
        '<g transform="translate(136 ' + (feet + 8) + ') scale(.5)">' + s2.body + "</g>" +
        '<g transform="translate(34 ' + feet + ') scale(.5)">' + s1.body + "</g>";
    }
    var height = feet + 98;
    return '<svg viewBox="0 0 320 ' + height + '" xmlns="http://www.w3.org/2000/svg" ' +
      (label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true"') + ">" +
      '<g transform="translate(0 ' + drop + ')">' + bottom.body + "</g>" +
      shoes +
      "<g>" + top.body + "</g></svg>";
  }

  global.Garments = { svg: svg, outfit: outfit, mix: mix };
})(window);
