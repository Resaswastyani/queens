import type { Metadata } from 'next';
import { ArticleCard } from '@/components/ArticleCard';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CtaBand } from '@/components/CtaBand';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Nav } from '@/components/Nav';
import { Reveal } from '@/components/Reveal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { ARTICLES } from '@/lib/articles';
import { articlesIndexJsonLd } from '@/lib/seo';

const TITLE = 'Artikel: Panduan Biaya dan Pembuatan Website Bisnis';
const DESCRIPTION =
  'Panduan praktis seputar biaya pembuatan website, cara memilih jasa website, landing page, company profile, dan aplikasi kasir untuk pemilik bisnis.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/artikel' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/artikel', type: 'website', locale: 'id_ID' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function ArticlesPage() {
  const sorted = [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <JsonLd data={articlesIndexJsonLd()} />
      <Nav />
      <main>
        <section className="bg-cream pb-16 pt-[100px] sm:pb-20 sm:pt-[116px]">
          <div className="container-x">
            <Breadcrumb items={[{ name: 'Beranda', href: '/' }, { name: 'Artikel' }]} />
            <div className="mt-8 max-w-[760px]">
              <p className="t-label mb-3">Artikel</p>
              <h1 className="t-h1 text-ink">
                Panduan website untuk <span className="hl">pemilik bisnis</span>
              </h1>
              <p className="t-lead mt-5 max-w-[620px]">
                Jawaban jujur atas pertanyaan yang paling sering kami dengar: berapa biayanya, berapa lama, dan jenis website apa yang sebenarnya Anda butuhkan.
              </p>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sorted.map((a, i) => (
                <Reveal key={a.slug} delay={(i % 3) * 0.06} className="h-full">
                  <ArticleCard a={a} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <CtaBand title="Punya pertanyaan yang belum terjawab? Tanya langsung, gratis." />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
