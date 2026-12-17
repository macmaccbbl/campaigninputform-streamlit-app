'use client';

import {useId, useRef, useState} from 'react';
import Link from 'next/link';
import type {Product} from '@/lib/catalog';
import {useBag} from '@/components/bag/BagProvider';

type Props = {p: Product; c: number; onColor: (c: number) => void; size: string | null; onSize: (s: string) => void};

/* Colour, size and add-to-bag. Sold-out sizes stay visible but can't be picked. */
export function BuyForm({p, c, onColor, size, onSize}: Props) {
  const {add} = useBag();
  const [error, setError] = useState(false);
  const sizesRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  return (
    <form
      className="buy"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!size) {
          setError(true);
          sizesRef.current?.querySelector<HTMLButtonElement>('.size:not(:disabled)')?.focus();
          return;
        }
        add([{id: p.id, c, size, qty: 1}], `Added ${p.name}, ${p.colors[c].name}, size ${size}.`);
      }}
    >
      <fieldset className="swatches">
        <legend>Colour: <span>{p.colors[c].name}</span></legend>
        <div className="swatch-row">
          {p.colors.map((col, ci) => (
            <button key={col.name} type="button" className="swatch" aria-label={col.name} aria-pressed={ci === c}
              style={{'--c1': col.base, '--c2': col.accent} as React.CSSProperties}
              onClick={() => onColor(ci)} />
          ))}
        </div>
      </fieldset>
      <fieldset className="sizes" aria-describedby={error ? `${uid}-err` : undefined}>
        <legend>
          Size {p.sizeNote && <span className="size-note">({p.sizeNote})</span>}
          {p.sizeChart && <Link className="size-guide" href={`/sizing/#${p.sizeChart}`}>Size guide</Link>}
        </legend>
        <div className={`size-grid${p.sizes.length === 1 ? ' is-one' : ''}`} ref={sizesRef}>
          {p.sizes.map((s) => {
            const out = p.soldOut.includes(s);
            return (
              <button key={s} type="button" className="size" disabled={out} aria-pressed={size === s}
                aria-label={out ? `${s}, sold out` : undefined}
                onClick={() => { onSize(s); setError(false); }}>{s}</button>
            );
          })}
        </div>
        {error && <p className="field-error" id={`${uid}-err`} role="alert">Choose a size first.</p>}
      </fieldset>
      <button className="btn btn-block" type="submit">Add to bag</button>
      <p className="buy-note">Free returns within 60 days. Free repairs for life.</p>
    </form>
  );
}
