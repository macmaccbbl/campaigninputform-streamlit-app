import type {Metadata} from 'next';
import {site} from '@/site.config';

/* Per-page metadata: title, description, canonical URL and noindex while in UAT. */
export function meta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: {canonical: path},
    openGraph: {title: `${title} | ${site.name}`, description, url: path, siteName: site.name, type: 'website', locale: 'en_US'}
  };
}

export const routes = [
  '/', '/shop/', '/lookbook/', '/kit/', '/bag/', '/checkout/', '/checkout/confirmed/',
  '/sizing/', '/repairs/', '/about/', '/help/', '/journey/', '/privacy/', '/terms/'
];
