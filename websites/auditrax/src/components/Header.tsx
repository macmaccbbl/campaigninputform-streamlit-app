'use client';

import {useEffect, useRef, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Menu, X} from 'lucide-react';
import {Link, usePathname} from '@/i18n/navigation';
import {Logo} from './Logo';

const links = [
  {href: '/services', key: 'services'},
  {href: '/approach', key: 'approach'},
  {href: '/about', key: 'about'},
  {href: '/contact', key: 'contact'}
] as const;

function normalise(path: string) {
  return path.replace(/\/+$/, '') || '/';
}

function LangSwitch({pathname}: {pathname: string}) {
  const t = useTranslations('common.lang');
  const locale = useLocale();
  return (
    <div className="lang" role="group" aria-label={t('label')}>
      {(['en', 'vi'] as const).map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          lang={l}
          hrefLang={l}
          aria-current={l === locale ? 'true' : undefined}
          aria-label={t(l === 'en' ? 'enFull' : 'viFull')}
        >
          {t(l)}
        </Link>
      ))}
    </div>
  );
}

export function Header() {
  const t = useTranslations('common');
  const pathname = normalise(usePathname());
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const navLinks = links.map((l) => (
    <Link key={l.key} href={l.href} aria-current={pathname === l.href ? 'page' : undefined}>
      {t(`nav.${l.key}`)}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Logo label={t('home')} />
        <nav className="nav" aria-label={t('nav.label')}>{navLinks}</nav>
        <div className="header-actions">
          <LangSwitch pathname={pathname} />
          <Link href="/contact" className="btn btn-primary btn-small">{t('cta.short')}</Link>
          <button
            ref={buttonRef}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-panel"
            aria-label={open ? t('menu.close') : t('menu.open')}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id="mobile-panel" className={open ? 'mobile-panel is-open' : 'mobile-panel'}>
        <nav aria-label={t('nav.label')}>{navLinks}</nav>
        <LangSwitch pathname={pathname} />
        <Link href="/contact" className="btn btn-primary">{t('cta.long')}</Link>
      </div>
    </header>
  );
}
