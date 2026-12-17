import type {MetadataRoute} from 'next';
import {site} from '@/site.config';
import {products} from '@/lib/catalog';
import {routes} from '@/lib/meta';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const transactional = ['/bag/', '/checkout/', '/checkout/confirmed/', '/journey/'];
  return [
    ...routes.filter((r) => !transactional.includes(r)),
    ...products.map((p) => `/shop/${p.id}/`)
  ].map((path) => ({url: `${site.url}${path}`}));
}
