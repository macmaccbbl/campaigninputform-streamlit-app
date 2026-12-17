import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {ArrowRight} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {pageMetadata, type LocaleParams} from '@/lib';
import {CtaBand} from '@/components/CtaBand';
import {CapabilityCard, SectionHead, ServiceCard, StepCard, capabilityKeys, offerKeys, stepKeys} from '@/components/Cards';

export async function generateMetadata({params}: LocaleParams) {
  return pageMetadata((await params).locale as Locale, 'home');
}

export default async function HomePage({params}: LocaleParams) {
  setRequestLocale((await params).locale);
  return <Home />;
}

function Home() {
  const t = useTranslations('home');
  const c = useTranslations('common.cta');
  return (
    <>
      <section className="hero on-dark" aria-labelledby="hero-title">
        <div className="wrap">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 id="hero-title" className="h1">{t('title')}</h1>
          <p className="lead">{t('lead')}</p>
          <div className="hero-actions">
            <Link href="/contact" className="btn btn-primary">{c('long')}</Link>
            <Link href="/services" className="btn btn-dark">{c('explore')}</Link>
          </div>
        </div>
      </section>

      <section className="value" aria-labelledby="value-title">
        <div className="wrap">
          <h2 id="value-title" className="h2">{t('valueTitle')}</h2>
          <p className="lead">{t('valueBody')}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="core-title">
        <div className="wrap">
          <SectionHead id="core-title" eyebrow={t('coreEyebrow')} title={t('coreTitle')} />
          <div className="grid-2">
            {offerKeys.map((k) => <ServiceCard key={k} id={k} />)}
          </div>
        </div>
      </section>

      <section className="section section-paper" aria-labelledby="support-title">
        <div className="wrap">
          <SectionHead id="support-title" eyebrow={t('supportEyebrow')} title={t('supportTitle')} />
          <div className="grid-3">
            {capabilityKeys.map((k) => <CapabilityCard key={k} id={k} />)}
          </div>
          <p className="section-foot">
            <Link href="/services" className="text-link">{t('learnMore')} <ArrowRight size={18} aria-hidden="true" /></Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="method-title">
        <div className="wrap">
          <SectionHead id="method-title" eyebrow={t('methodEyebrow')} title={t('methodTitle')} />
          <ol className="grid-3">
            {stepKeys.map((k, i) => <StepCard key={k} id={k} index={i} />)}
          </ol>
          <p className="section-foot">
            <Link href="/approach" className="text-link">{t('methodMore')} <ArrowRight size={18} aria-hidden="true" /></Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
