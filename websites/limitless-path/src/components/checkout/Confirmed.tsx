'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import {methods, ORDER_KEY, type PlacedOrder} from '@/lib/order';
import {money} from '@/lib/catalog';
import {MiniLines} from './Summary';

export function Confirmed() {
  const [order, setOrder] = useState<PlacedOrder | null | undefined>(undefined);
  useEffect(() => {
    try { setOrder(JSON.parse(sessionStorage.getItem(ORDER_KEY) || 'null')); } catch { setOrder(null); }
  }, []);

  if (order === undefined) return <p className="loading" role="status">Loading…</p>;
  if (!order) {
    return (
      <div className="empty-state">
        <p>There is no test order in this browser session yet.</p>
        <div className="actions"><Link className="btn" href="/shop/">Shop Chapter 01</Link></div>
      </div>
    );
  }
  const m = methods.find((x) => x.key === order.method)!;
  return (
    <div className="checkout-grid">
      <div>
        <ol className="next-steps">
          <li><b>Packed</b><span>Within 1 working day, in a recycled mailer.</span></li>
          <li><b>On its way</b><span>{m.label} delivery, {m.eta}.</span></li>
          <li><b>Worn in</b><span>You have 60 days to decide, worn or not.</span></li>
          <li><b>Worn out</b><span>Send it back and we repair it free, for as long as you own it.</span></li>
        </ol>
        <p className="fine">This was a test order. Nothing was charged, sent or stored on a server.</p>
        <div className="actions">
          <Link className="btn" href="/lookbook/">Keep exploring</Link>
          <Link className="btn btn-line" href="/repairs/">How repairs work</Link>
        </div>
      </div>
      <aside className="summary" aria-labelledby="order-title">
        <h2 id="order-title">Order {order.number}</h2>
        <MiniLines items={order.items} />
        <div className="totals">
          <div className="sum-row"><span>Subtotal</span><span>{money(order.subtotal)}</span></div>
          <div className="sum-row"><span>{m.label} delivery</span><span>{order.shipping ? money(order.shipping) : 'Free'}</span></div>
          <div className="sum-row sum-total"><span>Total</span><b>{money(order.total)}</b></div>
        </div>
      </aside>
    </div>
  );
}
