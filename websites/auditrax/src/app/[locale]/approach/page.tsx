import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {pageMetadata, type LocaleParams} from '@/lib';
import {CtaBand} from '@/components/CtaBand';
import {stepKeys} from '@/components/Cards';

export async function generateMetadata({params}: LocaleParams) {
  return pageMetadata((await params).locale as Locale, 'approach');
}

export default async function ApproachPage({params}: LocaleParams) {
  setRequestLocale((await params).locale);
  return <Approach />;
}

function Approach() {
  const t = useTranslations('approach');
  const s = useTranslations('steps');
  return (
    <>
      <section className="page-hero on-dark" aria-labelledby="page-title">
        <div className="wrap">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 id="page-title" className="h1">{t('title')}</h1>
          <p className="lead">{t('lead')}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ol className="phases">
            {stepKeys.map((k, i) => (
              <li className="phase" key={k}>
                <span className="step-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="phase-label">{t('phase', {number: i + 1})}</p>
                  <h2 className="h3">{s(`${k}.title`)}</h2>
                  <p>{s(`${k}.body`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
