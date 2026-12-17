'use client';

import {useEffect, useRef} from 'react';
import Link from 'next/link';
import {looks, money, product} from '@/lib/catalog';
import {LookFigure} from '@/components/Art';
import {OUTFIT_RATIO} from '@/lib/garments';

/* Scroll-driven lookbook: six looks stand on the route's elevation profile.
   Desktop: the page scroll moves the trail sideways while the section sticks.
   Phones and reduced motion: a plain sideways scroller with snap points. */

function catmullRom(pts: number[][]) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function Trail() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const profile = useRef<SVGSVGElement>(null);
  const roKm = useRef<HTMLElement>(null);
  const roM = useRef<HTMLElement>(null);

  useEffect(() => {
    const trail = section.current!, vp = viewport.current!, tr = track.current!, prof = profile.current!;
    const lookEls = Array.from(tr.querySelectorAll<HTMLElement>('.look'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let samples: number[][] = [];
    let points: {x: number; km: number; elev: number}[] = [];
    let scrollDist = 0, anchorX = 0, native = false;
    let dot: SVGCircleElement | null = null, ring: SVGCircleElement | null = null;
    let lastKm = '', lastM = '';

    function layout() {
      const wasNative = native;
      native = reduce || window.innerWidth < 900;
      trail.classList.toggle('is-native', native);
      if (native) { vp.setAttribute('tabindex', '0'); trail.style.height = ''; tr.style.transform = ''; }
      else { vp.removeAttribute('tabindex'); if (wasNative) tr.style.transform = ''; }

      const vw = vp.clientWidth, vh = vp.clientHeight;
      const figH = Math.round(vh * (native ? 0.56 : 0.7));
      const figW = Math.round(figH * OUTFIT_RATIO);
      const cardW = native ? Math.min(180, vw * 0.42) : 210;
      const groupW = figW + 18 + cardW;
      const lookW = native ? Math.max(groupW + 28, Math.min(vw * 0.88, 440)) : clamp(vw * 0.36, 420, 560);
      // anchorX is where the "current" figure stands on screen.
      anchorX = native ? (vw - groupW) / 2 + figW / 2 : vw / 2;
      const figOffset = lookW / 2 - groupW / 2 + figW / 2;
      const startPad = anchorX - figOffset;
      const trackW = startPad + lookW * (looks.length - 1) + figOffset + (vw - anchorX);
      const maxE = Math.max(...looks.map((l) => l.elev));
      const yOf = (e: number) => vh * 0.95 - (e / maxE) * vh * 0.21;

      tr.style.width = `${trackW}px`;
      points = [];
      const pts: number[][] = [[0, yOf(looks[0].elev)]];
      looks.forEach((L, i) => {
        const cx = startPad + lookW * i + lookW / 2;
        const figCx = cx - groupW / 2 + figW / 2;
        points.push({x: figCx, km: L.km, elev: L.elev});
        if (i > 0) {
          const prev = looks[i - 1];
          const wiggle = (i % 2 ? 1 : -1) * Math.abs(L.elev - prev.elev) * 0.18 + 60;
          pts.push([(points[i - 1].x + figCx) / 2, yOf((L.elev + prev.elev) / 2 + wiggle)]);
        }
        pts.push([figCx, yOf(L.elev)]);
        const el = lookEls[i];
        el.style.width = `${groupW}px`;
        el.style.height = `${figH}px`;
        el.style.left = `${cx - groupW / 2}px`;
        el.style.top = `${yOf(L.elev) - figH + 6}px`;
        const fig = el.querySelector<HTMLElement>('.look-figure')!;
        fig.style.height = `${figH}px`;
        fig.style.width = `${figW}px`;
        el.querySelector<HTMLElement>('.look-card')!.style.width = `${cardW}px`;
      });
      pts.push([trackW, yOf(looks[looks.length - 1].elev)]);

      const line = catmullRom(pts);
      const ticks = points.map((p, i) =>
        `<line class="profile-tick" x1="${p.x}" x2="${p.x}" y1="${yOf(looks[i].elev) + 8}" y2="${vh - 4}" stroke-dasharray="2 4"/>`).join('');
      prof.setAttribute('viewBox', `0 0 ${trackW} ${vh}`);
      prof.setAttribute('width', String(trackW));
      prof.setAttribute('height', String(vh));
      prof.innerHTML =
        '<defs><linearGradient id="trail-fill" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#2E3CF0" stop-opacity=".12"/><stop offset="1" stop-color="#2E3CF0" stop-opacity="0"/></linearGradient></defs>' +
        `<path class="profile-area" d="${line} L${trackW} ${vh} L0 ${vh} Z"/>` + ticks +
        `<path class="profile-line" d="${line}"/>` +
        '<circle class="profile-ring" r="14"/><circle class="profile-dot" r="6"/>';
      dot = prof.querySelector('.profile-dot');
      ring = prof.querySelector('.profile-ring');

      // Sample the path once so the dot can follow it by x.
      const path = prof.querySelector<SVGPathElement>('.profile-line')!;
      const total = path.getTotalLength();
      samples = [];
      for (let s = 0; s <= total; s += 4) {
        const pt = path.getPointAtLength(s);
        samples.push([pt.x, pt.y]);
      }
      scrollDist = Math.max(0, trackW - vw);
      if (!native) trail.style.height = `${scrollDist + window.innerHeight}px`;
      update();
    }

    function yAt(x: number) {
      let lo = 0, hi = samples.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (samples[mid][0] < x) lo = mid; else hi = mid;
      }
      const a = samples[lo], b = samples[hi];
      const t = b[0] === a[0] ? 0 : (x - a[0]) / (b[0] - a[0]);
      return a[1] + (b[1] - a[1]) * t;
    }

    function readoutAt(x: number) {
      if (x <= points[0].x) return points[0];
      const last = points[points.length - 1];
      if (x >= last.x) return last;
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i], b = points[i + 1];
        if (x >= a.x && x <= b.x) {
          const t = (x - a.x) / (b.x - a.x);
          return {km: a.km + (b.km - a.km) * t, elev: a.elev + (b.elev - a.elev) * t};
        }
      }
      return last;
    }

    function update() {
      if (!samples.length || !dot || !ring) return;
      let offset: number;
      if (native) offset = vp.scrollLeft;
      else {
        const rect = trail.getBoundingClientRect();
        offset = (scrollDist ? clamp(-rect.top / scrollDist, 0, 1) : 0) * scrollDist;
        tr.style.transform = `translate3d(${-offset}px,0,0)`;
      }
      const hx = offset + anchorX, hy = yAt(hx);
      dot.setAttribute('cx', String(hx)); dot.setAttribute('cy', String(hy));
      ring.setAttribute('cx', String(hx)); ring.setAttribute('cy', String(hy));
      const r = readoutAt(hx);
      const km = r.km.toFixed(1), m = (Math.round(r.elev / 10) * 10).toLocaleString('en-US');
      if (km !== lastKm && roKm.current) { roKm.current.textContent = km; lastKm = km; }
      if (m !== lastM && roM.current) { roM.current.textContent = m; lastM = m; }
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; if (!native) update(); });
    };
    const onVpScroll = () => { if (native) requestAnimationFrame(update); };
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    let lastW = window.innerWidth, lastH = window.innerHeight;
    const onResize = () => {
      // Ignore the small height changes mobile browsers make while scrolling.
      if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 120) return;
      lastW = window.innerWidth; lastH = window.innerHeight;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layout, 120);
    };

    layout();
    document.fonts?.ready.then(layout);
    window.addEventListener('scroll', onScroll, {passive: true});
    vp.addEventListener('scroll', onVpScroll, {passive: true});
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      vp.removeEventListener('scroll', onVpScroll);
      window.removeEventListener('resize', onResize);
      clearTimeout(resizeTimer);
      trail.style.height = '';
    };
  }, []);

  return (
    <section className="trail" ref={section} aria-labelledby="trail-title">
      <div className="trail-sticky">
        <div className="trail-head">
          <div>
            <p className="eyebrow">Lookbook, Chapter 01</p>
            <h1 id="trail-title">Walk the trail</h1>
            <p className="trail-lead">Six looks along one 21 km route. Scroll to walk it, then lay out any kit you like.</p>
          </div>
          <div className="readout" aria-hidden="true">
            <span><b ref={roKm}>0.0</b> km</span>
            <span><b ref={roM}>320</b> m</span>
          </div>
        </div>
        <div className="trail-viewport" ref={viewport} role="region" aria-label="Six looks along the route">
          <div className="trail-track" ref={track}>
            <svg className="trail-profile" ref={profile} aria-hidden="true" />
            {looks.map((L, i) => (
              <article className="look" key={L.name} id={`look-${i + 1}`}>
                <div className="look-figure"><LookFigure look={L} label={`Look: ${L.name}`} /></div>
                <div className="look-card">
                  <p className="look-place">km {L.km.toFixed(1)}, {L.elev.toLocaleString('en-US')} m</p>
                  <h2 className="look-name">{L.name}</h2>
                  <p className="look-note">{L.note}</p>
                  <ul className="look-items">
                    {[L.top, L.bottom, L.shoes].map(([id, c]) => {
                      const p = product(id);
                      return (
                        <li key={id}>
                          <Link href={`/shop/${id}/`}>{p.name}, {p.colors[c].name}</Link>
                          <span>{money(p.price)}</span>
                        </li>
                      );
                    })}
                  </ul>
                  <Link className="look-btn" href={`/kit/?look=${i + 1}`}>Lay out this kit</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
