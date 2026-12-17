import Link from 'next/link';
import {site} from '@/site.config';
import {Wordmark} from '@/components/Header';
import {SignupForm} from '@/components/SignupForm';

const cols = [
  {title: 'Shop', links: [['/shop/', 'All of Chapter 01'], ['/lookbook/', 'Lookbook'], ['/kit/', 'Build a kit'], ['/bag/', 'Your bag']]},
  {title: 'Help', links: [['/sizing/', 'Size guide'], ['/repairs/', 'Repairs and returns'], ['/help/', 'Help and FAQ']]},
  {title: 'About', links: [['/about/', 'Our story'], ['/privacy/', 'Privacy'], ['/terms/', 'Terms'], ['/journey/', 'UAT journey map']]}
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-signup">
        <h2>Get Chapter 02 before anyone else.</h2>
        <SignupForm id="footer-signup" />
      </div>
      <div className="footer-grid">
        <div className="footer-brand">
          <Wordmark small />
          <p>Clothing for the long way round. Repairs for life.</p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        {cols.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2>{col.title}</h2>
            <ul>{col.links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <p className="footer-legal">© 2026 {site.name}. UAT draft, not for public release.</p>
    </footer>
  );
}
