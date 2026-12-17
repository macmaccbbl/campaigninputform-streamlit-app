'use client';

import {useEffect, useState} from 'react';
import {categories, products, type CategoryKey} from '@/lib/catalog';
import {ProductCard} from './ProductCard';

type Sort = 'featured' | 'price-asc' | 'price-desc';
const sorts: {key: Sort; label: string}[] = [
  {key: 'featured', label: 'Featured'},
  {key: 'price-asc', label: 'Price, low to high'},
  {key: 'price-desc', label: 'Price, high to low'}
];

/* Category chips and sort. The choice is kept in the URL (?category=…) so a filtered view can be shared. */
export function ShopGrid() {
  const [cat, setCat] = useState<CategoryKey | 'all'>('all');
  const [sort, setSort] = useState<Sort>('featured');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('category');
    if (q && categories.some((c) => c.key === q)) setCat(q as CategoryKey);
  }, []);

  const choose = (next: CategoryKey | 'all') => {
    setCat(next);
    const url = new URL(window.location.href);
    if (next === 'all') url.searchParams.delete('category'); else url.searchParams.set('category', next);
    window.history.replaceState(null, '', url);
  };

  const slots = cat === 'all' ? null : categories.find((c) => c.key === cat)!.slots;
  const shown = products
    .filter((p) => !slots || slots.includes(p.slot))
    .sort((a, b) => (sort === 'price-asc' ? a.price - b.price : sort === 'price-desc' ? b.price - a.price : 0));

  return (
    <>
      <div className="filters">
        <div className="chips" role="group" aria-label="Filter by category">
          <button type="button" className="chip" aria-pressed={cat === 'all'} onClick={() => choose('all')}>
            All <span>{products.length}</span>
          </button>
          {categories.map((c) => (
            <button key={c.key} type="button" className="chip" aria-pressed={cat === c.key} onClick={() => choose(c.key)}>
              {c.label} <span>{products.filter((p) => c.slots.includes(p.slot)).length}</span>
            </button>
          ))}
        </div>
        <label className="sort">
          Sort by{' '}
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            {sorts.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
        </label>
      </div>
      <p className="result-count" role="status">{shown.length} {shown.length === 1 ? 'piece' : 'pieces'}</p>
      <div className="grid-cards">
        {shown.map((p) => <ProductCard key={p.id} id={p.id} />)}
      </div>
    </>
  );
}
