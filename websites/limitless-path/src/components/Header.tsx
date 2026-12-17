'use client';

import {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useBag} from '@/components/bag/BagProvider';
import {Close, Menu} from '@/components/Icons';

const nav = [
  {href: '/shop/', label: 'Shop'},
  {href: '/lookbook/', label: 'Lookbook'},
  {href: '/kit/', label: 'Build a kit'},
  {href: '/repairs/', label: 'Repairs'}
];

export function Wordmark({small = false}: {small?: boolean}) {
  return <span className={`wordmark${small ? ' wordmark-small' : ''}`}>limitless<span>path</span></span>;
}

export function Header() {
  const pathname = usePathname();
  const {count, ready, openDrawer, bump} = useBag();
  const [open, setOpen] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); menuBtn.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Pop the count when something is added.
  useEffect(() => {
    const el = countRef.current;
    if (!bump || !el) return;
    el.classList.remove('is-bump');
    void el.offsetWidth;
    el.classList.add('is-bump');
  }, [bump]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark-link" href="/" aria-label="Limitless Path home"><Wordmark /></Link>
        <nav className={`nav${open ? ' is-open' : ''}`} id="site-nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href) ? 'page' : undefined}>{n.label}</Link>
          ))}
        </nav>
        <button className="bag-btn" type="button" onClick={openDrawer} aria-haspopup="dialog">
          Bag <span className="bag-count" ref={countRef}>{ready ? count : 0}</span>
          <span className="sr-only">{count === 1 ? 'item' : 'items'}</span>
        </button>
        <button className="icon-btn menu-btn" type="button" ref={menuBtn} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? <Close /> : <Menu />}<span className="sr-only">Menu</span>
        </button>
      </div>
    </header>
  );
}
