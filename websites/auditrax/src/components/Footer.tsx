import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {site} from '@/site.config';
import {Logo} from './Logo';

export function Footer() {
  const t = useTranslations('footer');
  const c = useTranslations('common');
  const reg = site.registration;
  return (
    <footer className="site-footer on-dark">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo light label={c('home')} />
            <p>{t('blurb')}</p>
            <p className="footer-location">{c('location')}</p>
          </div>
          <div className="footer-col">
            <h2>{t('company')}</h2>
            <ul>
              <li><Link href="/about">{c('nav.about')}</Link></li>
              <li><Link href="/approach">{c('nav.approach')}</Link></li>
              <li><Link href="/contact">{c('nav.contact')}</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h2>{t('legal')}</h2>
            <ul>
              <li><Link href="/privacy">{t('privacy')}</Link></li>
              <li><Link href="/terms">{t('terms')}</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h2>{t('contact')}</h2>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t('rights', {year: 2026})}</p>
          {reg.issued && (
            <p>{t('registration', {code: reg.enterpriseCode, issuer: reg.issuedBy, date: reg.issuedOn})}</p>
          )}
        </div>
      </div>
    </footer>
  );
}
