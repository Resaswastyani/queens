import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CtaBand } from '@/components/CtaBand';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Nav } from '@/components/Nav';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { LangProvider } from '@/components/portfolio/i18n';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';
import { PROJECTS, portfolioHref } from '@/lib/portfolio';
import { SITE_URL, breadcrumb } from '@/lib/seo';

const TITLE = 'Portofolio: 20 Contoh Landing Page, Sistem, dan Aplikasi';
const DESCRIPTION =
  'Portofolio Queensdev: 20 contoh landing page, sistem dashboard, dan aplikasi mobile untuk kopi, spa, villa, klinik, rumah sakit, sekolah, gudang, koperasi, restoran, dan lainnya. Semua bisa dicoba langsung.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/portofolio' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/portofolio', type: 'website', locale: 'id_ID' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

function jsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/portofolio#page`,
        url: `${SITE_URL}/portofolio`,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: 'id-ID',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, url: `${SITE_URL}/portofolio/kasira`, name: 'KASIRA' },
            ...PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 2, url: `${SITE_URL}${portfolioHref(p.slug)}`, name: `${p.name}: ${p.title.id}` })),
          ],
        },
      },
      breadcrumb([
        { name: 'Beranda', path: '/' },
        { name: 'Portofolio', path: '/portofolio' },
      ]),
    ],
  };
}

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={jsonLd()} />
      <Nav />
      <main>
        <section className="bg-cream pb-16 pt-[100px] sm:pb-24 sm:pt-[116px]">
          <div className="container-x">
            <Breadcrumb items={[{ name: 'Beranda', href: '/' }, { name: 'Portofolio' }]} />
            <LangProvider>
              <PortfolioGrid />
            </LangProvider>
          </div>
        </section>
        <CtaBand topic="website atau aplikasi seperti di portofolio" title="Suka salah satu? Kami buatkan versi untuk bisnis Anda." />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
