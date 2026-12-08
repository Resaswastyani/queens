import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${SITE_URL}/opengraph-image`, `${SITE_URL}/work/kasira1.webp`, `${SITE_URL}/work/kasira2.webp`],
    },
  ];
}
