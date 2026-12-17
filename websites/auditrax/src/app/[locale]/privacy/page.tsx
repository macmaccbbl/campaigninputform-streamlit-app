import {setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {pageMetadata, type LocaleParams} from '@/lib';
import {LegalPage} from '@/components/LegalPage';

export async function generateMetadata({params}: LocaleParams) {
  return pageMetadata((await params).locale as Locale, 'privacy');
}

export default async function Page({params}: LocaleParams) {
  setRequestLocale((await params).locale);
  return <LegalPage doc="privacy" />;
}
