import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {pageMetadata, type LocaleParams} from '@/lib';
import {CtaBand} from '@/components/CtaBand';
import {CapabilityCard, ServiceCard, capabilityKeys, offerKeys} from '@/components/Cards';

export async function generateMetadata({params}: LocaleParams) {
  return pageMetadata((await params).locale as Locale, 'services');
}

export default async function ServicesPage({params}: LocaleParams) {
  setRequestLocale((await params).locale);
  return <Services />;
}

function Services() {
  const t = useTranslations('services');
  return (
    <>
      <section className="page-hero on-dark" aria-labelledby="page-title">
        <div className="wrap">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 id="page-title" className="h1">{t('title')}</h1>
          <p className="lead">{t('lead')}</p>
        </div>
      </section>
      <section className="section" aria-labelledby="core-title">
        <div className="wrap">
          <h2 id="core-title" className="h2" style={{marginBottom: 32}}>{t('coreTitle')}</h2>
          <div className="grid-2">
            {offerKeys.map((k) => <ServiceCard key={k} id={k} />)}
          </div>
        </div>
      </section>
      <section className="section section-paper" aria-labelledby="support-title">
        <div className="wrap">
          <h2 id="support-title" className="h2" style={{marginBottom: 32}}>{t('supportTitle')}</h2>
          <div className="grid-3">
            {capabilityKeys.map((k) => <CapabilityCard key={k} id={k} detailed />)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
