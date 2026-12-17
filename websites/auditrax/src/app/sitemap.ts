import type {MetadataRoute} from 'next';
import {routing} from '@/i18n/routing';
import {site} from '@/site.config';
import {href, pagePaths} from '@/lib';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pagePaths).flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${site.url}${href(locale, path)}`,
      alternates: {languages: Object.fromEntries(routing.locales.map((l) => [l, `${site.url}${href(l, path)}`]))}
    }))
  );
}
