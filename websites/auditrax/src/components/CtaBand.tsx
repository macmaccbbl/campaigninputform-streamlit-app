import {useTranslations} from 'next-intl';
import {ArrowRight} from 'lucide-react';
import {Link} from '@/i18n/navigation';

export function CtaBand() {
  const t = useTranslations('ctaBand');
  const c = useTranslations('common.cta');
  return (
    <section className="cta-band on-dark" aria-labelledby="cta-title">
      <div className="wrap cta-inner">
        <div>
          <h2 id="cta-title" className="h2">{t('title')}</h2>
          <p className="lead">{t('body')}</p>
        </div>
        <Link href="/contact" className="btn btn-primary">
          {c('short')} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
