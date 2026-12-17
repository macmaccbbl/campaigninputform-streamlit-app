'use client';

import {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {looks, money, product, type Product, type Slot} from '@/lib/catalog';
import {Garment} from '@/components/Art';
import {ArrowLeft, ArrowRight} from '@/components/Icons';
import {useBag} from '@/components/bag/BagProvider';
import {useReducedMotion} from '@/lib/useReducedMotion';

type Option = {id: string; c: number} | null;
const opts = (id: string): Option[] => product(id).colors.map((_, c) => ({id, c}));

const SLOTS: {key: Slot; label: string; options: Option[]; pos: {l: number; t: number; w: number; r: number}}[] = [
  {key: 'layer', label: 'Layer', options: [null, ...opts('ridge-shell'), ...opts('switchback-hoodie')], pos: {l: 3, t: 4, w: 40, r: -4}},
  {key: 'top', label: 'Top', options: opts('base-tee'), pos: {l: 47, t: 3, w: 33, r: 5}},
  {key: 'bottom', label: 'Bottom', options: [...opts('contour-cargo'), ...opts('trailhead-short')], pos: {l: 27, t: 41, w: 33, r: -3}},
  {key: 'shoes', label: 'Shoes', options: opts('waypoint-runner'), pos: {l: 57, t: 67, w: 38, r: 7}},
  {key: 'cap', label: 'Cap', options: [null, ...opts('summit-cap')], pos: {l: 75, t: 39, w: 21, r: -10}},
  {key: 'bag', label: 'Bag', options: [null, ...opts('cairn-sling')], pos: {l: 2, t: 67, w: 25, r: 6}}
];
type Kit = Record<Slot, number>;
const START: Kit = {layer: 1, top: 0, bottom: 0, shoes: 2, cap: 1, bag: 0};

const DEFAULT_SIZE: Record<Slot, string> = {layer: 'M', top: 'M', bottom: '32', shoes: '42', cap: 'One size', bag: 'One size'};
function pickSize(p: Product) {
  const want = DEFAULT_SIZE[p.slot];
  if (p.sizes.includes(want) && !p.soldOut.includes(want)) return want;
  return p.sizes.find((s) => !p.soldOut.includes(s))!;
}
function indexOf(slot: (typeof SLOTS)[number], id: string, c: number) {
  return slot.options.findIndex((o) => o && o.id === id && o.c === c);
}
function kitFromLook(n: number): Kit {
  const L = looks[n];
  const kit = {...START, cap: 0, bag: 0};
  if (product(L.top[0]).slot === 'layer') kit.layer = indexOf(SLOTS[0], ...L.top);
  else { kit.layer = 0; kit.top = indexOf(SLOTS[1], ...L.top); }
  kit.bottom = indexOf(SLOTS[2], ...L.bottom);
  kit.shoes = indexOf(SLOTS[3], ...L.shoes);
  return kit;
}

export function KitBuilder() {
  const {add} = useBag();
  const reduce = useReducedMotion();
  const [kit, setKit] = useState<Kit>(START);
  const [fromLook, setFromLook] = useState<number | null>(null);
  const [fresh, setFresh] = useState<Record<string, number>>({});
  const board = useRef<HTMLDivElement>(null);

  // /kit/?look=3 starts from the third lookbook look.
  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get('look'));
    if (Number.isInteger(n) && n >= 1 && n <= looks.length) { setKit(kitFromLook(n - 1)); setFromLook(n - 1); }
  }, []);

  const touch = (keys: Slot[]) => setFresh((f) => ({...f, ...Object.fromEntries(keys.map((k) => [k, (f[k] || 0) + 1]))}));
  const step = (key: Slot, d: number) => {
    const n = SLOTS.find((s) => s.key === key)!.options.length;
    setKit((k) => ({...k, [key]: (k[key] + d + n) % n}));
    touch([key]);
  };
  const items = SLOTS.map((s) => s.options[kit[s.key]]).filter((o): o is NonNullable<Option> => Boolean(o));
  const total = items.reduce((sum, o) => sum + product(o.id).price, 0);

  return (
    <div className="kit-grid">
      <div className="kit-controls">
        <p className="eyebrow">Build a kit</p>
        <h1>Lay out your kit</h1>
        <p className="lead">Pick each piece the way you would the night before a trip. The total updates as you go.</p>
        {fromLook !== null && <p className="kit-from" role="status">Started from the <b>{looks[fromLook].name}</b> look. Change anything you like.</p>}
        <ul className="kit-slots">
          {SLOTS.map((slot) => {
            const o = slot.options[kit[slot.key]];
            const p = o ? product(o.id) : null;
            return (
              <li className="kit-slot" key={slot.key}>
                <span className="kit-slot-label">{slot.label}</span>
                <span className="kit-slot-name" aria-live="polite">
                  {p && o ? <>{p.name}<small>{p.colors[o.c].name}</small></> : <>None<small>Skip this one</small></>}
                </span>
                <span className="kit-slot-price">{p ? money(p.price) : ''}</span>
                <span className="kit-arrows">
                  <button className="round-btn is-small" type="button" aria-label={`Previous ${slot.label.toLowerCase()}`} onClick={() => step(slot.key, -1)}><ArrowLeft /></button>
                  <button className="round-btn is-small" type="button" aria-label={`Next ${slot.label.toLowerCase()}`} onClick={() => step(slot.key, 1)}><ArrowRight /></button>
                </span>
              </li>
            );
          })}
        </ul>
        <div className="kit-total"><span>Kit total</span><b>{money(total)}</b></div>
        <div className="actions">
          <button className="btn" type="button" onClick={() => {
            add(items.map((o) => ({id: o.id, c: o.c, size: pickSize(product(o.id)), qty: 1})),
              `Added ${items.length} pieces in your usual sizes. You can change sizes in your bag.`);
          }}>Add kit to bag</button>
          <button className="btn btn-line" type="button" onClick={() => {
            setKit(Object.fromEntries(SLOTS.map((s) => [s.key, Math.floor(Math.random() * s.options.length)])) as Kit);
            setFromLook(null);
            touch(SLOTS.map((s) => s.key));
          }}>Shuffle</button>
        </div>
        <p className="fine">Sizes default to M, 32 and EU 42 (or the nearest in stock). <Link href="/sizing/">Size guide</Link></p>
      </div>
      <div className="kit-board" ref={board} role="img" aria-label={`Your kit laid out: ${items.map((o) => `${product(o.id).name} in ${product(o.id).colors[o.c].name}`).join(', ') || 'empty'}`}>
        {SLOTS.map((slot) => {
          const o = slot.options[kit[slot.key]];
          if (!o) return null;
          return (
            <div key={`${slot.key}-${fresh[slot.key] || 0}`} className={`kit-piece${fresh[slot.key] && !reduce ? ' is-new' : ''}`}
              style={{left: `${slot.pos.l}%`, top: `${slot.pos.t}%`, width: `${slot.pos.w}%`, '--r': `${slot.pos.r}deg`} as React.CSSProperties}>
              <Garment id={o.id} c={o.c} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* A fixed, non-interactive board for the home page teaser. */
export function KitPreview() {
  const kit = START;
  return (
    <div className="kit-board is-preview" aria-hidden="true">
      {SLOTS.map((slot) => {
        const o = slot.options[kit[slot.key]];
        if (!o) return null;
        return (
          <div key={slot.key} className="kit-piece"
            style={{left: `${slot.pos.l}%`, top: `${slot.pos.t}%`, width: `${slot.pos.w}%`, '--r': `${slot.pos.r}deg`} as React.CSSProperties}>
            <Garment id={o.id} c={o.c} />
          </div>
        );
      })}
    </div>
  );
}
