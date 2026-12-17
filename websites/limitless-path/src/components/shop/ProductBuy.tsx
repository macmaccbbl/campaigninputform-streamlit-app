'use client';

import {useState} from 'react';
import {product} from '@/lib/catalog';
import {Stage} from './Stage';
import {BuyForm} from './BuyForm';

/* Product page: info column (server-rendered, passed in), floating stage, buy panel. */
export function ProductBuy({id, children}: {id: string; children: React.ReactNode}) {
  const p = product(id);
  const [c, setC] = useState(0);
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  return (
    <div className="pdp-grid">
      <div className="pdp-info">{children}</div>
      <Stage id={id} c={c} dir={0} onSwipe={(d) => setC((c + d + p.colors.length) % p.colors.length)} />
      <BuyForm p={p} c={c} onColor={setC} size={size} onSize={setSize} />
    </div>
  );
}
