import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { ARTICLES, articleHref } from '@/lib/articles';
import { SERVICE_PAGES, serviceHref } from '@/lib/services';
import { PROJECTS, shotSrc } from '@/lib/portfolio';

// Tanggal ubah konten terakhir. Perbarui saat isi halaman berubah supaya
// Google dan Bing tahu kapan perlu crawl ulang.
const UPDATED = new Date('2026-12-19');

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
    {
      url: `${SITE_URL}/portofolio`,
      lastModified: UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
      images: PROJECTS.map((p) => `${SITE_URL}${shotSrc(p.slug)}`),
    },
    {
      url: `${SITE_URL}/portofolio/kasira`,
      lastModified: UPDATED,
      changeFrequency: 'monthly',
      priority: 0.7,
      images: [1, 2, 3, 5, 6, 8].map((n) => `${SITE_URL}/work/kasira${n}.webp`),
    },
    {
      url: `${SITE_URL}/artikel`,
      lastModified: UPDATED,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    ...ARTICLES.map((a) => ({
      url: `${SITE_URL}${articleHref(a.slug)}`,
      lastModified: new Date(a.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
