import { FAQ, PLANS, SITE } from './site';
import { ARTICLES, articleHref, type Article } from './articles';
import { SERVICE_PAGES, serviceHref, type ServicePage } from './services';

/** Alamat publik website. Bisa diganti lewat NEXT_PUBLIC_SITE_URL (misalnya di Vercel). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://queendev.my.id').replace(/\/$/, '');

/** Judul beranda. Kata kunci utama "jasa pembuatan website" diletakkan paling depan. */
export const SEO_TITLE = 'Jasa Pembuatan Website & Aplikasi Mulai Rp 1,5 Juta';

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

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

/** Data terstruktur beranda. */
export function homeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      website(),
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${SEO_TITLE} | ${SITE.name}`,
        description: SITE.description,
        inLanguage: 'id-ID',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        primaryImageOfPage: `${SITE_URL}/opengraph-image`,
      },
      faqPage(`${SITE_URL}/#faq`, FAQ),
    ],
  };
}

/** Data terstruktur halaman daftar layanan. */
export function servicesIndexJsonLd() {
  const url = `${SITE_URL}/layanan`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Jasa Pembuatan Website dan Aplikasi Bisnis',
        inLanguage: 'id-ID',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: SERVICE_PAGES.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${SITE_URL}${serviceHref(s.slug)}`,
            name: s.h1,
          })),
        },
      },
      breadcrumb([
        { name: 'Beranda', path: '/' },
        { name: 'Layanan', path: '/layanan' },
      ]),
    ],
  };
}

/** Data terstruktur satu halaman layanan. */
export function serviceJsonLd(s: ServicePage) {
  const path = serviceHref(s.slug);
  const url = `${SITE_URL}${path}`;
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
        inLanguage: 'id-ID',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': `${url}#service` },
      },
      breadcrumb([
        { name: 'Beranda', path: '/' },
        { name: 'Layanan', path: '/layanan' },
        { name: s.name, path },
      ]),
      faqPage(`${url}#faq`, s.faq),
    ],
  };
}

function publisher() {
  return { '@id': ORG_ID };
}

/** Data terstruktur halaman daftar artikel. */
export function articlesIndexJsonLd() {
  const url = `${SITE_URL}/artikel`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'Blog',
        '@id': `${url}#blog`,
        url,
        name: `Artikel ${SITE.name}: panduan website dan aplikasi bisnis`,
        inLanguage: 'id-ID',
        isPartOf: { '@id': WEBSITE_ID },
        publisher: publisher(),
        blogPost: ARTICLES.map((a) => ({
          '@type': 'BlogPosting',
          headline: a.h1,
          url: `${SITE_URL}${articleHref(a.slug)}`,
          datePublished: a.published,
          dateModified: a.updated,
        })),
      },
      breadcrumb([
        { name: 'Beranda', path: '/' },
        { name: 'Artikel', path: '/artikel' },
      ]),
    ],
  };
}

/** Data terstruktur satu artikel. */
export function articleJsonLd(a: Article) {
  const path = articleHref(a.slug);
  const url = `${SITE_URL}${path}`;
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
        inLanguage: 'id-ID',
        keywords: a.keywords.join(', '),
        articleSection: a.category,
        timeRequired: `PT${a.minutes}M`,
        author: { '@type': 'Organization', name: `Tim ${SITE.name}`, url: SITE_URL },
        publisher: publisher(),
        isPartOf: { '@id': `${SITE_URL}/artikel#blog` },
      },
      breadcrumb([
        { name: 'Beranda', path: '/' },
        { name: 'Artikel', path: '/artikel' },
        { name: a.h1, path },
      ]),
      faqPage(`${url}#faq`, a.faq),
    ],
  };
}

/** Data terstruktur studi kasus KASIRA. */
export function kasiraJsonLd() {
  const path = '/portofolio/kasira';
  const url = `${SITE_URL}${path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Studi kasus KASIRA: aplikasi kasir untuk toko modern',
        inLanguage: 'id-ID',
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
        genre: 'Aplikasi kasir (point of sale) berbasis web',
        inLanguage: 'id-ID',
        description: 'Aplikasi kasir (point of sale) untuk toko modern: scan barcode, struk thermal, stok otomatis, riwayat transaksi, dan laporan penjualan.',
        image: [1, 2, 3, 4, 5, 6, 8, 9].map((n) => `${SITE_URL}/work/kasira${n}.webp`),
        creator: { '@id': ORG_ID },
      },
      breadcrumb([
        { name: 'Beranda', path: '/' },
        { name: 'Portofolio', path: '/#portofolio' },
        { name: 'KASIRA', path },
      ]),
    ],
  };
}
