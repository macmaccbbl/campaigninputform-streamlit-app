import type {MetadataRoute} from 'next';
import {site} from '@/site.config';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return site.uat
    ? {rules: {userAgent: '*', disallow: '/'}}
    : {rules: {userAgent: '*', allow: '/'}, sitemap: `${site.url}/sitemap.xml`};
}
