'use client';

import {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import Link from 'next/link';
import {getProduct, money, product} from '@/lib/catalog';
import {Garment} from '@/components/Art';
import {Close} from '@/components/Icons';

/* The bag lives in this browser only (localStorage). Nothing is sent anywhere. */

export type BagItem = {id: string; c: number; size: string; qty: number};

type BagContext = {
  items: BagItem[];
  ready: boolean;
  count: number;
  subtotal: number;
  add: (items: BagItem[], message: string) => void;
  update: (index: number, patch: Partial<Pick<BagItem, 'size' | 'qty'>>) => void;
  remove: (index: number) => void;
  clear: () => void;
  openDrawer: () => void;
  bump: number;
};

const Ctx = createContext<BagContext | null>(null);
const KEY = 'lp-bag-v1';
export const MAX_QTY = 5;

export function useBag() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useBag must be used inside <BagProvider>');
  return ctx;
}

function load(): BagItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw.filter((it): it is BagItem => {
      const p = it && getProduct(it.id);
      return Boolean(p && p.colors[it.c] && p.sizes.includes(it.size) && it.qty >= 1);
    }).map((it) => ({...it, qty: Math.min(MAX_QTY, Math.floor(it.qty))}));
  } catch {
    return [];
  }
}

export function BagProvider({children}: {children: React.ReactNode}) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [ready, setReady] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [bump, setBump] = useState(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setItems(load());
    setReady(true);
    // Keep tabs in step with each other.
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) setItems(load()); };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const commit = useCallback((next: BagItem[]) => {
    setItems(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: bag lasts for this page only */ }
  }, []);

  const add = useCallback((adds: BagItem[], message: string) => {
    setItems((prev) => {
      const next = prev.map((it) => ({...it}));
      for (const a of adds) {
        const found = next.find((b) => b.id === a.id && b.c === a.c && b.size === a.size);
        if (found) found.qty = Math.min(MAX_QTY, found.qty + a.qty);
        else next.push({...a});
      }
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
    setBump((b) => b + 1);
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 5000);
  }, []);

  const update = useCallback((index: number, patch: Partial<Pick<BagItem, 'size' | 'qty'>>) => {
    const next = items.map((it, i) => (i === index ? {...it, ...patch} : it));
    // Changing a size can make two lines identical: merge them.
    const merged: BagItem[] = [];
    for (const it of next) {
      const same = merged.find((m) => m.id === it.id && m.c === it.c && m.size === it.size);
      if (same) same.qty = Math.min(MAX_QTY, same.qty + it.qty);
      else merged.push(it);
    }
    commit(merged);
  }, [items, commit]);

  const remove = useCallback((index: number) => commit(items.filter((_, i) => i !== index)), [items, commit]);
  const clear = useCallback(() => commit([]), [commit]);

  const value = useMemo<BagContext>(() => ({
    items,
    ready,
    count: items.reduce((n, it) => n + it.qty, 0),
    subtotal: items.reduce((n, it) => n + product(it.id).price * it.qty, 0),
    add, update, remove, clear,
    openDrawer: () => { setToast(null); setDrawer(true); },
    bump
  }), [items, ready, add, update, remove, clear, bump]);

  return (
    <Ctx.Provider value={value}>
      {children}
      {drawer && <BagDrawer onClose={() => setDrawer(false)} />}
      {toast && (
        <div className="toast" role="status">
          <span>{toast}</span>
          <button type="button" onClick={() => { setToast(null); setDrawer(true); }}>View bag</button>
        </div>
      )}
    </Ctx.Provider>
  );
}

export function BagLines({compact = false}: {compact?: boolean}) {
  const {items, update, remove} = useBag();
  return (
    <ul className={`bag-lines${compact ? ' is-compact' : ''}`}>
      {items.map((it, i) => {
        const p = product(it.id);
        return (
          <li className="bag-line" key={`${it.id}-${it.c}-${it.size}`}>
            <Link className="bag-thumb" href={`/shop/${p.id}/`} tabIndex={-1} aria-hidden="true">
              <Garment id={p.id} c={it.c} />
            </Link>
            <div>
              <p className="bag-name"><Link href={`/shop/${p.id}/`}>{p.name}</Link></p>
              <p className="bag-meta">{p.colors[it.c].name}</p>
              <div className="bag-controls">
                <label>
                  Size{' '}
                  <select value={it.size} onChange={(e) => update(i, {size: e.target.value})} disabled={p.sizes.length === 1}>
                    {p.sizes.map((s) => (
                      <option key={s} value={s} disabled={p.soldOut.includes(s)}>{s}{p.soldOut.includes(s) ? ' (sold out)' : ''}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Qty{' '}
                  <select value={it.qty} onChange={(e) => update(i, {qty: Number(e.target.value)})}>
                    {Array.from({length: MAX_QTY}, (_, q) => q + 1).map((q) => <option key={q} value={q}>{q}</option>)}
                  </select>
                </label>
              </div>
              <button className="link-btn" type="button" onClick={() => remove(i)} aria-label={`Remove ${p.name}, ${p.colors[it.c].name}, size ${it.size}`}>Remove</button>
            </div>
            <span className="bag-price">{money(p.price * it.qty)}</span>
          </li>
        );
      })}
    </ul>
  );
}

function BagDrawer({onClose}: {onClose: () => void}) {
  const {items, subtotal, ready} = useBag();
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab' || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), select:not(:disabled)');
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [onClose]);

  const empty = ready && items.length === 0;
  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <div className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" ref={panel}>
        <div className="drawer-head">
          <h2 id="drawer-title">Your bag</h2>
          <button className="icon-btn" type="button" onClick={onClose} ref={closeBtn} aria-label="Close bag"><Close /></button>
        </div>
        {empty ? (
          <div className="drawer-empty">
            <p>Your bag is empty.</p>
            <Link className="btn btn-line" href="/shop/" onClick={onClose}>Shop Chapter 01</Link>
          </div>
        ) : (
          <>
            <div className="drawer-body"><BagLines compact /></div>
            <div className="drawer-foot">
              <div className="sum-row sum-total"><span>Subtotal</span><b>{money(subtotal)}</b></div>
              <Link className="btn btn-block" href="/checkout/" onClick={onClose}>Check out</Link>
              <Link className="btn btn-line btn-block" href="/bag/" onClick={onClose}>View bag</Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
