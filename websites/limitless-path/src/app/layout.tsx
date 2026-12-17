import type {Metadata, Viewport} from 'next';
import {Anybody, Hanken_Grotesk} from 'next/font/google';
import {site} from '@/site.config';
import {BagProvider} from '@/components/bag/BagProvider';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import {SvgDefs} from '@/components/Art';
import './globals.css';

// Anybody is a variable font with a width axis: the wordmark and headings stretch it from 50% to 150%.
const display = Anybody({subsets: ['latin'], axes: ['wdth'], variable: '--font-display', display: 'swap'});
const body = Hanken_Grotesk({subsets: ['latin'], variable: '--font-body', display: 'swap'});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {default: `${site.name} | Clothing for the long way round`, template: `%s | ${site.name}`},
  description: 'Limitless Path makes shells, layers and runners for days that start in the city and end on a ridge.',
  robots: site.uat ? {index: false, follow: false} : undefined
};

export const viewport: Viewport = {themeColor: '#E8EAE7'};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <SvgDefs />
        <BagProvider>
          <a className="skip" href="#main">Skip to content</a>
          {site.uat && <p className="uat-strip">UAT draft: products, prices and checkout are placeholders. Nothing you enter is sent.</p>}
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </BagProvider>
      </body>
    </html>
  );
}
