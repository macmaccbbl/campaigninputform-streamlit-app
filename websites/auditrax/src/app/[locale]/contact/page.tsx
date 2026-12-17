import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {site} from '@/site.config';
import {pageMetadata, type LocaleParams} from '@/lib';
import {ContactForm} from '@/components/ContactForm';

export async function generateMetadata({params}: LocaleParams) {
  return pageMetadata((await params).locale as Locale, 'contact');
}

export default async function ContactPage({params}: LocaleParams) {
  setRequestLocale((await params).locale);
  return <Contact />;
}

function Contact() {
  const t = useTranslations('contact');
  const c = useTranslations('common');
  return (
    <section className="contact" aria-labelledby="page-title">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 id="page-title" className="h1">{t('title')}</h1>
          <p className="lead">{t('lead')}</p>
          <dl className="contact-details">
            <div><dt>{t('emailLabel')}</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>{t('officeLabel')}</dt><dd>{c('location')}</dd></div>
          </dl>
        </div>
        <div className="form-card">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
