import {Link} from '@/i18n/navigation';

export function Logo({light = false, label}: {light?: boolean; label: string}) {
  return (
    <Link href="/" className={light ? 'logo logo-light' : 'logo'} aria-label={label}>
      <span className="logo-bar" aria-hidden="true" />
      <span className="logo-word" aria-hidden="true">AUDITRAX</span>
    </Link>
  );
}
