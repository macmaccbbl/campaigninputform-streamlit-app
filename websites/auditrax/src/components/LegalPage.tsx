import {useFormatter, useTranslations} from 'next-intl';
import {CtaBand} from './CtaBand';

type Section = {heading: string; body: string};

export function LegalPage({doc}: {doc: 'privacy' | 'terms'}) {
  const t = useTranslations('legal');
  const format = useFormatter();
  const sections = t.raw(`${doc}.sections`) as Section[];
  return (
    <>
      <section className="page-hero page-hero-light" aria-labelledby="page-title">
        <div className="wrap">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 id="page-title" className="h1">{t(`${doc}.title`)}</h1>
        </div>
      </section>
      <div className="legal">
        <div className="wrap legal-body">
          <p className="draft-note" role="note">{t('draft')}</p>
          <p className="legal-updated">{t('updated', {date: format.dateTime(new Date('2026-12-17T00:00:00Z'), {dateStyle: 'long', timeZone: 'Asia/Ho_Chi_Minh'})})}</p>
          {sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
        </div>
      </div>
      <CtaBand />
    </>
  );
}
