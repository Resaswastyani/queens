import { Breadcrumb } from '@/components/Breadcrumb';
import { CtaBand } from '@/components/CtaBand';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Nav } from '@/components/Nav';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { LangProvider } from '@/components/portfolio/i18n';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';
import { href, type Lang } from '@/lib/i18n';
import { PROJECTS, portfolioHref } from '@/lib/portfolio';
import { SITE_URL, breadcrumb } from '@/lib/seo';

export const PORTFOLIO_META = {
  id: {
    title: 'Portofolio: 20 Contoh Landing Page, Sistem, dan Aplikasi',
    description:
      'Portofolio Queensdev: 20 contoh landing page, sistem dashboard, dan aplikasi mobile untuk kopi, spa, villa, klinik, rumah sakit, sekolah, gudang, koperasi, restoran, dan lainnya. Semua bisa dicoba langsung.',
  },
  en: {
    title: 'Portfolio: 20 Landing Pages, Systems, and Apps',
    description:
      'The Queensdev portfolio: 20 landing pages, dashboard systems, and mobile apps for coffee, spas, villas, clinics, hospitals, schools, warehouses, cooperatives, restaurants, and more. Every one can be tried right away.',
  },
};

const COPY = {
  id: {
    home: 'Beranda',
    crumb: 'Portofolio',
    topic: 'website atau aplikasi seperti di portofolio',
    cta: 'Suka salah satu? Kami buatkan versi untuk bisnis Anda.',
  },
  en: {
    home: 'Home',
    crumb: 'Portfolio',
    topic: 'a website or app like the ones in your portfolio',
    cta: 'Like one of them? We will build a version for your business.',
  },
};

function jsonLd(lang: Lang) {
  const url = `${SITE_URL}${href(lang, '/portofolio')}`;
  const m = PORTFOLIO_META[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        url,
        name: m.title,
        description: m.description,
        inLanguage: lang === 'en' ? 'en' : 'id-ID',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, url: `${SITE_URL}${href(lang, '/portofolio/kasira')}`, name: 'KASIRA' },
            ...PROJECTS.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 2,
              url: `${SITE_URL}${href(lang, portfolioHref(p.slug))}`,
              name: `${p.name}: ${p.title[lang]}`,
            })),
          ],
        },
      },
      breadcrumb(
        [
          { name: COPY[lang].home, path: '/' },
          { name: COPY[lang].crumb, path: '/portofolio' },
        ],
        lang,
      ),
    ],
  };
}

export function PortfolioIndexView({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <>
      <JsonLd data={jsonLd(lang)} />
      <Nav />
      <main>
        <section className="bg-cream pb-16 pt-[100px] sm:pb-24 sm:pt-[116px]">
          <div className="container-x">
            <Breadcrumb items={[{ name: c.home, href: href(lang, '/') }, { name: c.crumb }]} />
            <LangProvider lang={lang}>
              <PortfolioGrid />
            </LangProvider>
          </div>
        </section>
        <CtaBand topic={c.topic} title={c.cta} lang={lang} />
      </main>
      <Footer lang={lang} />
      <WhatsAppFloat />
    </>
  );
}
