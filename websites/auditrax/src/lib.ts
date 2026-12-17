import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {routing, type Locale} from '@/i18n/routing';
import {site} from '@/site.config';

export type PageKey = 'home' | 'services' | 'approach' | 'about' | 'contact' | 'privacy' | 'terms';

export const pagePaths: Record<PageKey, string> = {
  home: '/',
  services: '/services',
  approach: '/approach',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms'
};

export type LocaleParams = {params: Promise<{locale: string}>};

export function href(locale: string, path: string) {
  return `/${locale}${path === '/' ? '' : path}/`;
}

export async function pageMetadata(locale: Locale, key: PageKey): Promise<Metadata> {
  const t = await getTranslations({locale, namespace: `meta.${key}`});
  const path = pagePaths[key];
  return {
    metadataBase: new URL(site.url),
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: href(locale, path),
      languages: Object.fromEntries([
        ...routing.locales.map((l) => [l, href(l, path)]),
        ['x-default', href(routing.defaultLocale, path)]
      ])
    },
    openGraph: {title: t('title'), description: t('description'), siteName: 'AUDITRAX', locale: locale === 'vi' ? 'vi_VN' : 'en_US', type: 'website'},
    robots: site.uat ? {index: false, follow: false} : undefined
  };
}
