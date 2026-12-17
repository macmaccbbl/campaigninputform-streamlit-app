import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {pageMetadata, type LocaleParams} from '@/lib';
import {CtaBand} from '@/components/CtaBand';

export async function generateMetadata({params}: LocaleParams) {
  return pageMetadata((await params).locale as Locale, 'about');
}

export default async function AboutPage({params}: LocaleParams) {
  setRequestLocale((await params).locale);
  return <About />;
}

function About() {
  const t = useTranslations('about');
  return (
    <>
      <section className="page-hero on-dark" aria-labelledby="page-title">
        <div className="wrap">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 id="page-title" className="h1">{t('title')}</h1>
          <p className="lead">{t('body')}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <dl className="facts">
            <div><dt>{t('whoLabel')}</dt><dd>{t('whoValue')}</dd></div>
            <div><dt>{t('whereLabel')}</dt><dd>{t('whereValue')}</dd></div>
            <div><dt>{t('languagesLabel')}</dt><dd>{t('languagesValue')}</dd></div>
          </dl>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
