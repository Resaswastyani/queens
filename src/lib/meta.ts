import type { Metadata } from 'next';
import { OG_LOCALE, href, languageAlternates, type Lang } from './i18n';

type Options = {
  lang: Lang;
  /** Alamat versi Indonesia, misalnya '/layanan'. */
  path: string;
  title: string;
  description: string;
  /** Judul tanpa akhiran "| Queensdev". */
  absolute?: boolean;
  openGraph?: Partial<NonNullable<Metadata['openGraph']>>;
  extra?: Metadata;
};

/** Metadata halaman dengan alamat kanonis dan pasangan hreflang ID/EN. */
export function pageMeta({ lang, path, title, description, absolute, openGraph, extra }: Options): Metadata {
  const url = href(lang, path);
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: OG_LOCALE[lang],
      alternateLocale: [OG_LOCALE[lang === 'en' ? 'id' : 'en']],
      ...openGraph,
    } as Metadata['openGraph'],
    twitter: { card: 'summary_large_image', title, description },
    ...extra,
  };
}
