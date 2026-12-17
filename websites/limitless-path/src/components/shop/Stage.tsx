'use client';

import {useEffect, useRef, useState} from 'react';
import {product} from '@/lib/catalog';
import {Garment} from '@/components/Art';
import {useReducedMotion} from '@/lib/useReducedMotion';

/* The floating product: tilts toward the pointer, blurs out and in when the piece or colour changes. */
export function Stage({id, c, dir, onSwipe}: {id: string; c: number; dir: number; onSwipe?: (dir: 1 | -1) => void}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState({id, c});
  const [phase, setPhase] = useState<'' | 'is-leaving' | 'is-entering'>('');
  const stage = useRef<HTMLDivElement>(null);
  const swipeX = useRef<number | null>(null);

  useEffect(() => {
    if (shown.id === id && shown.c === c) return;
    if (reduce) { setShown({id, c}); setPhase(''); return; }
    if (dir === 0 || shown.id === id) { setShown({id, c}); setPhase('is-entering'); return; }
    setPhase('is-leaving');
    const t = setTimeout(() => { setShown({id, c}); setPhase('is-entering'); }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, c]);

  const p = product(shown.id);
  const tilt = (x: number, y: number) => {
    const t = stage.current?.querySelector<HTMLElement>('.tilt');
    if (t) t.style.transform = x || y ? `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg)` : '';
  };

  return (
    <div
      className="stage"
      ref={stage}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        tilt((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => tilt(0, 0)}
      onPointerDown={(e) => { if (e.pointerType !== 'mouse') swipeX.current = e.clientX; }}
      onPointerUp={(e) => {
        if (swipeX.current === null || !onSwipe) return;
        const dx = e.clientX - swipeX.current;
        swipeX.current = null;
        if (Math.abs(dx) > 50) onSwipe(dx < 0 ? 1 : -1);
      }}
    >
      <div className={`stage-item ${phase}${dir < 0 ? ' is-back' : ''}`}>
        <div className="tilt" key={`${shown.id}-${shown.c}`}>
          <Garment id={shown.id} c={shown.c} label={`${p.name} in ${p.colors[shown.c].name}`} />
        </div>
      </div>
      <div className="stage-shadow" aria-hidden="true" />
    </div>
  );
}
