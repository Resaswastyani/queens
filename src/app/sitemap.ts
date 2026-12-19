import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { ARTICLES, articleHref } from '@/lib/articles';
import { href, LANGS } from '@/lib/i18n';
import { SERVICE_PAGES, serviceHref } from '@/lib/services';
import { PROJECTS, shotSrc } from '@/lib/portfolio';

// Tanggal ubah konten terakhir. Perbarui saat isi halaman berubah supaya
// Google dan Bing tahu kapan perlu crawl ulang.
const UPDATED = new Date('2026-12-19');

type Entry = MetadataRoute.Sitemap[number];
type Page = Omit<Entry, 'url' | 'alternates'> & { path: string; imagesFor?: (lang: 'id' | 'en') => string[] };

const abs = (path: string) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`);

/** Setiap halaman muncul dua kali (ID dan EN), masing-masing dengan pasangan hreflang-nya. */
function both({ path, imagesFor, ...rest }: Page): Entry[] {
  const languages = { 'id-ID': abs(href('id', path)), en: abs(href('en', path)) };
  return LANGS.map((lang) => ({
    ...rest,
    url: abs(href(lang, path)),
    alternates: { languages },
    ...(imagesFor ? { images: imagesFor(lang) } : {}),
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...both({
      path: '/',
      lastModified: UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
      imagesFor: () => [`${SITE_URL}/opengraph-image`, `${SITE_URL}/work/kasira1.webp`, `${SITE_URL}/work/kasira2.webp`],
    }),
    ...both({ path: '/layanan', lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.9 }),
    ...SERVICE_PAGES.flatMap((s) => both({ path: serviceHref(s.slug), lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 })),
    ...both({
      path: '/portofolio',
      lastModified: UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
      imagesFor: (lang) => PROJECTS.map((p) => `${SITE_URL}${shotSrc(p.slug, lang)}`),
    }),
    ...both({
      path: '/portofolio/kasira',
      lastModified: UPDATED,
      changeFrequency: 'monthly',
      priority: 0.7,
      imagesFor: () => [1, 2, 3, 5, 6, 8].map((n) => `${SITE_URL}/work/kasira${n}.webp`),
    }),
    ...both({ path: '/artikel', lastModified: UPDATED, changeFrequency: 'weekly', priority: 0.7 }),
    ...ARTICLES.flatMap((a) => both({ path: articleHref(a.slug), lastModified: new Date(a.updated), changeFrequency: 'monthly', priority: 0.6 })),
  ];
}
