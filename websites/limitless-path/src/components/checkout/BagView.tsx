'use client';

import Link from 'next/link';
import {BagLines, useBag} from '@/components/bag/BagProvider';
import {Totals} from './Summary';

export function BagView() {
  const {items, ready, subtotal, count, clear} = useBag();
  if (!ready) return <p className="loading" role="status">Loading your bag…</p>;
  if (!items.length) {
    return (
      <div className="empty-state">
        <p>Your bag is empty.</p>
        <div className="actions">
          <Link className="btn" href="/shop/">Shop Chapter 01</Link>
          <Link className="btn btn-line" href="/kit/">Build a kit</Link>
        </div>
      </div>
    );
  }
  return (
    <div className="checkout-grid">
      <div>
        <p className="result-count">{count} {count === 1 ? 'item' : 'items'}</p>
        <BagLines />
        <button className="link-btn" type="button" onClick={clear}>Empty bag</button>
      </div>
      <aside className="summary" aria-labelledby="summary-title">
        <h2 id="summary-title">Summary</h2>
        <Totals subtotal={subtotal} method={null} />
        <Link className="btn btn-block" href="/checkout/">Check out</Link>
        <p className="fine">Free returns within 60 days. Your bag is saved in this browser only.</p>
      </aside>
    </div>
  );
}
