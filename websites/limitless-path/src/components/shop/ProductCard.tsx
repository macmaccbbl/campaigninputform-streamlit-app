'use client';

import {useState} from 'react';
import Link from 'next/link';
import {categoryOf, money, product} from '@/lib/catalog';
import {Garment} from '@/components/Art';

/* Grid card. The colour dots swap the art in place; the whole card links to the product page. */
export function ProductCard({id, headingLevel = 3}: {id: string; headingLevel?: 2 | 3}) {
  const p = product(id);
  const [c, setC] = useState(0);
  const H = `h${headingLevel}` as 'h2' | 'h3';
  const allOut = p.sizes.every((s) => p.soldOut.includes(s));
  return (
    <article className="card">
      <div className="card-art">
        <Garment id={p.id} c={c} key={c} className="card-garment" />
      </div>
      <div className="card-body">
        <p className="card-cat">{categoryOf(p).label}</p>
        <H className="card-name"><Link className="card-link" href={`/shop/${p.id}/`}>{p.name}</Link></H>
        <p className="card-summary">{p.summary}</p>
        <div className="card-row">
          <span className="card-price">{money(p.price)}</span>
          <div className="card-dots" role="group" aria-label={`${p.name} colours`}>
            {p.colors.map((col, ci) => (
              <button key={col.name} type="button" className="dot" aria-pressed={ci === c} aria-label={col.name} title={col.name}
                style={{'--c1': col.base, '--c2': col.accent} as React.CSSProperties} onClick={() => setC(ci)} />
            ))}
          </div>
        </div>
        {allOut && <p className="card-flag">Sold out</p>}
        {!allOut && p.soldOut.length > 0 && <p className="card-flag">Some sizes sold out</p>}
      </div>
    </article>
  );
}
