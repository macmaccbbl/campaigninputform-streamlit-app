'use client';

import {useState} from 'react';
import Link from 'next/link';
import {money, pad2, products} from '@/lib/catalog';
import {Garment} from '@/components/Art';
import {ArrowLeft, ArrowRight} from '@/components/Icons';
import {Stage} from './Stage';
import {BuyForm} from './BuyForm';

/* Home: the whole chapter in one floating viewer, with a thumbnail rail underneath. */
export function ProductViewer() {
  const [view, setView] = useState({i: 0, c: 0, dir: 0, size: null as string | null});
  const p = products[view.i];
  const go = (i: number, dir: number) => {
    const n = (i + products.length) % products.length;
    const next = products[n];
    setView({i: n, c: 0, dir, size: next.sizes.length === 1 ? next.sizes[0] : null});
  };

  return (
    <div className="viewer">
      <div className="viewer-grid">
        <div className="viewer-info">
          <p className="viewer-index"><span>{pad2(view.i + 1)}</span> / {pad2(products.length)}</p>
          <h3 className="viewer-name" aria-live="polite">{p.name}</h3>
          <p className="viewer-price">{money(p.price)}</p>
          <p className="viewer-desc">{p.desc}</p>
          <Link className="text-link" href={`/shop/${p.id}/`}>Fit, materials and care <ArrowRight className="inline-icon" /></Link>
        </div>
        <Stage id={p.id} c={view.c} dir={view.dir} onSwipe={(d) => go(view.i + d, d)} />
        <BuyForm key={p.id} p={p} c={view.c} onColor={(c) => setView({...view, c, dir: 0})} size={view.size} onSize={(size) => setView({...view, size})} />
      </div>
      <div className="rail">
        <button className="round-btn" type="button" aria-label="Previous piece" onClick={() => go(view.i - 1, -1)}><ArrowLeft /></button>
        <ul className="rail-list">
          {products.map((q, i) => (
            <li key={q.id}>
              <button type="button" className="rail-thumb" aria-label={q.name} aria-current={i === view.i}
                onClick={() => i !== view.i && go(i, i < view.i ? -1 : 1)}>
                <Garment id={q.id} />
              </button>
            </li>
          ))}
        </ul>
        <button className="round-btn" type="button" aria-label="Next piece" onClick={() => go(view.i + 1, 1)}><ArrowRight /></button>
      </div>
    </div>
  );
}
