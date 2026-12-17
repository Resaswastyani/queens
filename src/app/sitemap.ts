import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { SERVICE_PAGES, serviceHref } from '@/lib/services';

// Tanggal ubah konten terakhir. Perbarui saat isi halaman berubah supaya
// Google dan Bing tahu kapan perlu crawl ulang.
const UPDATED = new Date('2026-12-17');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${SITE_URL}/opengraph-image`, `${SITE_URL}/work/kasira1.webp`, `${SITE_URL}/work/kasira2.webp`],
    },
    {
      url: `${SITE_URL}/layanan`,
      lastModified: UPDATED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...SERVICE_PAGES.map((s) => ({
      url: `${SITE_URL}${serviceHref(s.slug)}`,
      lastModified: UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
