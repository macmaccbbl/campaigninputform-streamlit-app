import type {Viewport} from 'next';
import {notFound} from 'next/navigation';
import {Inter, Plus_Jakarta_Sans} from 'next/font/google';
import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {routing} from '@/i18n/routing';
import {site} from '@/site.config';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import '../globals.css';

const jakarta = Plus_Jakarta_Sans({subsets: ['latin', 'vietnamese'], weight: ['600', '700', '800'], variable: '--font-jakarta', display: 'swap'});
const inter = Inter({subsets: ['latin', 'vietnamese'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap'});

export const viewport: Viewport = {themeColor: '#0F1B2D'};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({children, params}: {children: React.ReactNode; params: Promise<{locale: string}>}) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({locale, namespace: 'common'});

  return (
    <html lang={locale} className={`${jakarta.variable} ${inter.variable}`}>
      <body>
        <NextIntlClientProvider>
          <a className="skip" href="#main">{t('skip')}</a>
          {site.uat && <p className="uat-strip">{t('uat')}</p>}
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
