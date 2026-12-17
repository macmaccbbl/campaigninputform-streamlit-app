'use client';

import {money, product, shipping} from '@/lib/catalog';
import {shippingCost, type Method} from '@/lib/order';
import {Garment} from '@/components/Art';

type Line = {id: string; c: number; size: string; qty: number};

/* Order totals, shared by the bag, checkout and confirmation pages. */
export function Totals({subtotal, method}: {subtotal: number; method: Method | null}) {
  const ship = method ? shippingCost(subtotal, method) : subtotal >= shipping.freeOver ? 0 : shipping.standard;
  const toFree = shipping.freeOver - subtotal;
  return (
    <div className="totals">
      <div className="sum-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
      <div className="sum-row">
        <span>{method === 'express' ? 'Express delivery' : 'Standard delivery'}</span>
        <span>{ship === 0 ? 'Free' : money(ship)}</span>
      </div>
      {method !== 'express' && toFree > 0 && <p className="fine">Spend {money(toFree)} more for free standard delivery.</p>}
      <div className="sum-row"><span>Taxes</span><span className="muted">Added when real checkout is on</span></div>
      <div className="sum-row sum-total"><span>Total</span><b>{money(subtotal + ship)}</b></div>
    </div>
  );
}

export function MiniLines({items}: {items: Line[]}) {
  return (
    <ul className="mini-lines">
      {items.map((it) => {
        const p = product(it.id);
        return (
          <li key={`${it.id}-${it.c}-${it.size}`}>
            <span className="mini-thumb"><Garment id={p.id} c={it.c} />{it.qty > 1 && <span className="mini-qty">{it.qty}</span>}</span>
            <span><b>{p.name}</b><small>{p.colors[it.c].name}, {it.size}{it.qty > 1 ? `, ×${it.qty}` : ''}</small></span>
            <span>{money(p.price * it.qty)}</span>
          </li>
        );
      })}
    </ul>
  );
}
