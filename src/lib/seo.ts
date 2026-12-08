import { FAQ, PLANS, SERVICES, SITE } from './site';

/** Alamat publik website. Isi NEXT_PUBLIC_SITE_URL di Vercel, misalnya https://queensdev.id */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/$/, '');

export const SEO_TITLE = 'Jasa Pembuatan Website & Aplikasi Bisnis Mulai Rp 1,5 Juta';

export const SEO_KEYWORDS = [
  'jasa pembuatan website',
  'jasa pembuatan website murah',
  'jasa bikin website',
  'jasa pembuatan landing page',
  'jasa website company profile',
  'jasa pembuatan toko online',
  'jasa pembuatan aplikasi',
  'jasa pembuatan aplikasi kasir',
  'aplikasi kasir online',
  'aplikasi POS',
  'jasa pembuatan HRIS',
  'aplikasi absensi online',
  'aplikasi payroll',
  'jasa pembuatan CRM',
  'sistem manajemen perusahaan',
  'jasa web developer',
  'harga pembuatan website',
];

/** Data terstruktur schema.org agar Google paham bisnis, harga, dan FAQ. */
export function jsonLd() {
  const org = `${SITE_URL}/#organization`;
  const priceNumber = (p: string) => p.replace(/\./g, '');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': org,
        name: SITE.name,
        url: SITE_URL,
        logo: `${SITE_URL}/brand/logo.png`,
        image: `${SITE_URL}/opengraph-image`,
        description: SITE.description,
        slogan: SITE.tagline,
        telephone: `+${SITE.whatsapp}`,
        priceRange: 'Rp 1.500.000 - Rp 12.000.000+',
        currenciesAccepted: 'IDR',
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        knowsLanguage: ['id', 'en'],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: `+${SITE.whatsapp}`,
          contactType: 'customer service',
          availableLanguage: ['Indonesian'],
          url: `https://wa.me/${SITE.whatsapp}`,
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Paket pembuatan website dan aplikasi',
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
            itemOffered: { '@type': 'Service', name: p.for, provider: { '@id': org } },
          })),
        },
        makesOffer: [...SERVICES.website, ...SERVICES.apps].map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.text, provider: { '@id': org } },
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE.name,
        inLanguage: 'id-ID',
        publisher: { '@id': org },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${SITE.name} | ${SEO_TITLE}`,
        description: SITE.description,
        inLanguage: 'id-ID',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': org },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: FAQ.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}
