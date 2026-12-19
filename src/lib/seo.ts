import { PLANS, SITE, content } from './site';
import { articleHref, articlesIn, type LocalArticle } from './articles';
import { href, type Lang } from './i18n';
import { SERVICE_PAGES, serviceHref, servicesFor, type ServicePage } from './services';

/** Alamat publik website. Bisa diganti lewat NEXT_PUBLIC_SITE_URL (misalnya di Vercel). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://queendev.my.id').replace(/\/$/, '');

/** Judul beranda. Kata kunci utama "jasa pembuatan website" diletakkan paling depan. */
export const SEO_TITLE = 'Jasa Pembuatan Website & Aplikasi Mulai Rp 1,5 Juta';

/** Judul beranda versi Inggris. */
export const SEO_TITLE_EN = 'Website & App Development from Rp 1.5 Million';

const inLang = (lang: Lang) => (lang === 'en' ? 'en' : 'id-ID');
/** Alamat lengkap dari alamat Indonesia, dalam bahasa yang diminta. */
const abs = (lang: Lang, path: string) => {
  const p = href(lang, path);
  return p === '/' ? SITE_URL : `${SITE_URL}${p}`;
};
const CRUMB = {
  id: { home: 'Beranda', services: 'Layanan', articles: 'Artikel', portfolio: 'Portofolio' },
  en: { home: 'Home', services: 'Services', articles: 'Articles', portfolio: 'Portfolio' },
};

export const SEO_KEYWORDS = [
  'jasa pembuatan website',
  'jasa website',
  'jasa bikin website',
  'jasa pembuatan website murah',
  'jasa pembuatan website profesional',
  'jasa web developer',
  'harga pembuatan website',
  'jasa pembuatan landing page',
  'jasa website company profile',
  'jasa pembuatan toko online',
  'jasa pembuatan aplikasi',
  'jasa pembuatan aplikasi kasir',
  'jasa pembuatan aplikasi HRIS',
  'aplikasi absensi online',
  'jasa pembuatan CRM',
  'jasa pembuatan sistem ERP',
];

/** Kode verifikasi pemilik situs untuk Google, Bing, dan Ahrefs. */
export const VERIFICATION = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'rPcTRsFX7mfQgOHqf1O2AFrKReG1FqbW-U-zsxAhjv0',
  bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || '',
  ahrefs: process.env.NEXT_PUBLIC_AHREFS_SITE_VERIFICATION || '',
};

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const priceNumber = (p: string) => p.replace(/\./g, '');

function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: SITE.alternateNames,
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/brand/logo.png`, width: 900, height: 324 },
    image: `${SITE_URL}/opengraph-image`,
    description: SITE.description,
    slogan: SITE.tagline,
    telephone: `+${SITE.whatsapp}`,
    areaServed: { '@type': 'Country', name: 'Indonesia' },
    knowsLanguage: ['id', 'en'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${SITE.whatsapp}`,
      contactType: 'customer service',
      availableLanguage: ['Indonesian', 'English'],
      areaServed: 'ID',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Paket jasa pembuatan website dan aplikasi',
      itemListElement: PLANS.map((p) => ({
        '@type': 'Offer',
        name: `Paket ${p.name}, ${p.for}`,
        description: p.items.join(', '),
        priceCurrency: 'IDR',
        price: priceNumber(p.price),
        ...(p.prefix
          ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: priceNumber(p.price), priceCurrency: 'IDR' } }
          : {}),
        url: `${SITE_URL}/#harga`,
        availability: 'https://schema.org/InStock',
        itemOffered: { '@type': 'Service', name: p.for, provider: { '@id': ORG_ID } },
      })),
    },
    makesOffer: SERVICE_PAGES.map((s) => ({
      '@type': 'Offer',
      url: `${SITE_URL}${serviceHref(s.slug)}`,
      itemOffered: { '@type': 'Service', name: s.h1, description: s.short, provider: { '@id': ORG_ID } },
    })),
  };
}

function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE.name,
    alternateName: SITE.alternateNames,
    inLanguage: 'id-ID',
    publisher: { '@id': ORG_ID },
  };
}

function faqPage(id: string, items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumb(items: { name: string; path: string }[], lang: Lang = 'id') {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(lang, it.path),
    })),
  };
}

/** Data terstruktur beranda. */
export function homeJsonLd(lang: Lang = 'id') {
  const c = content(lang);
  const url = abs(lang, '/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      website(),
      {
        '@type': 'WebPage',
        '@id': `${url}/#webpage`,
        url,
        name: `${lang === 'en' ? SEO_TITLE_EN : SEO_TITLE} | ${SITE.name}`,
        description: c.SITE.description,
        inLanguage: inLang(lang),
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        primaryImageOfPage: `${SITE_URL}/opengraph-image`,
      },
      faqPage(`${url}/#faq`, c.FAQ),
    ],
  };
}

/** Data terstruktur halaman daftar layanan. */
export function servicesIndexJsonLd(lang: Lang = 'id') {
  const url = abs(lang, '/layanan');
  const k = CRUMB[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: lang === 'en' ? 'Website and Business App Development' : 'Jasa Pembuatan Website dan Aplikasi Bisnis',
        inLanguage: inLang(lang),
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: servicesFor(lang).map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: abs(lang, serviceHref(s.slug)),
            name: s.h1,
          })),
        },
      },
      breadcrumb(
        [
          { name: k.home, path: '/' },
          { name: k.services, path: '/layanan' },
        ],
        lang,
      ),
    ],
  };
}

/** Data terstruktur satu halaman layanan. */
export function serviceJsonLd(s: ServicePage, lang: Lang = 'id') {
  const path = serviceHref(s.slug);
  const url = abs(lang, path);
  const k = CRUMB[lang];
  const plan = PLANS.find((p) => p.id === s.plan);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: s.h1,
        serviceType: s.name,
        description: s.description,
        url,
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        ...(plan
          ? {
              offers: {
                '@type': 'Offer',
                priceCurrency: 'IDR',
                price: priceNumber(plan.price),
                ...(plan.prefix
                  ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: priceNumber(plan.price), priceCurrency: 'IDR' } }
                  : {}),
                url,
                availability: 'https://schema.org/InStock',
              },
            }
          : {}),
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: s.title,
        description: s.description,
        inLanguage: inLang(lang),
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': `${url}#service` },
      },
      breadcrumb(
        [
          { name: k.home, path: '/' },
          { name: k.services, path: '/layanan' },
          { name: s.name, path },
        ],
        lang,
      ),
      faqPage(`${url}#faq`, s.faq),
    ],
  };
}

function publisher() {
  return { '@id': ORG_ID };
}

/** Data terstruktur halaman daftar artikel. */
export function articlesIndexJsonLd(lang: Lang = 'id') {
  const url = abs(lang, '/artikel');
  const k = CRUMB[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'Blog',
        '@id': `${url}#blog`,
        url,
        name: lang === 'en' ? `${SITE.name} articles: guides to websites and business apps` : `Artikel ${SITE.name}: panduan website dan aplikasi bisnis`,
        inLanguage: inLang(lang),
        isPartOf: { '@id': WEBSITE_ID },
        publisher: publisher(),
        blogPost: articlesIn(lang).map((a) => ({
          '@type': 'BlogPosting',
          headline: a.h1,
          url: abs(lang, articleHref(a.slug)),
          datePublished: a.published,
          dateModified: a.updated,
        })),
      },
      breadcrumb(
        [
          { name: k.home, path: '/' },
          { name: k.articles, path: '/artikel' },
        ],
        lang,
      ),
    ],
  };
}

/** Data terstruktur satu artikel. */
export function articleJsonLd(a: LocalArticle, lang: Lang = 'id') {
  const path = articleHref(a.slug);
  const url = abs(lang, path);
  const k = CRUMB[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: a.h1,
        description: a.description,
        url,
        mainEntityOfPage: url,
        image: `${SITE_URL}/opengraph-image`,
        datePublished: `${a.published}T08:00:00+07:00`,
        dateModified: `${a.updated}T08:00:00+07:00`,
        inLanguage: inLang(lang),
        keywords: a.keywords.join(', '),
        articleSection: a.category,
        timeRequired: `PT${a.minutes}M`,
        author: { '@type': 'Organization', name: lang === 'en' ? `${SITE.name} team` : `Tim ${SITE.name}`, url: SITE_URL },
        publisher: publisher(),
        isPartOf: { '@id': `${abs(lang, '/artikel')}#blog` },
      },
      breadcrumb(
        [
          { name: k.home, path: '/' },
          { name: k.articles, path: '/artikel' },
          { name: a.h1, path },
        ],
        lang,
      ),
      faqPage(`${url}#faq`, a.faq),
    ],
  };
}

/** Data terstruktur studi kasus KASIRA. */
export function kasiraJsonLd(lang: Lang = 'id') {
  const path = '/portofolio/kasira';
  const url = abs(lang, path);
  const k = CRUMB[lang];
  const en = lang === 'en';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: en ? 'KASIRA case study: a point-of-sale app for modern shops' : 'Studi kasus KASIRA: aplikasi kasir untuk toko modern',
        inLanguage: inLang(lang),
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': `${url}#app` },
        primaryImageOfPage: `${SITE_URL}/work/kasira1.webp`,
      },
      {
        // CreativeWork, bukan SoftwareApplication: tipe itu mewajibkan rating dan harga
        // di Google, dan tanpa keduanya Search Console akan menandainya error.
        '@type': 'CreativeWork',
        '@id': `${url}#app`,
        name: 'KASIRA',
        genre: en ? 'Web-based point-of-sale app' : 'Aplikasi kasir (point of sale) berbasis web',
        inLanguage: inLang(lang),
        description: en
          ? 'A point-of-sale app for modern shops: barcode scanning, thermal receipts, automatic stock, transaction history, and sales reports.'
          : 'Aplikasi kasir (point of sale) untuk toko modern: scan barcode, struk thermal, stok otomatis, riwayat transaksi, dan laporan penjualan.',
        image: [1, 2, 3, 4, 5, 6, 8, 9].map((n) => `${SITE_URL}/work/kasira${n}.webp`),
        creator: { '@id': ORG_ID },
      },
      breadcrumb(
        [
          { name: k.home, path: '/' },
          { name: k.portfolio, path: '/portofolio' },
          { name: 'KASIRA', path },
        ],
        lang,
      ),
    ],
  };
}
