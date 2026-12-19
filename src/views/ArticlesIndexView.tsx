import { ArticleCard } from '@/components/ArticleCard';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CtaBand } from '@/components/CtaBand';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Nav } from '@/components/Nav';
import { Reveal } from '@/components/Reveal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { articlesIn } from '@/lib/articles';
import { href, type Lang } from '@/lib/i18n';
import { articlesIndexJsonLd } from '@/lib/seo';

export const ARTICLES_INDEX_META = {
  id: {
    title: 'Artikel: Panduan Biaya dan Pembuatan Website Bisnis',
    description:
      'Panduan praktis seputar biaya pembuatan website, cara memilih jasa website, landing page, company profile, dan aplikasi kasir untuk pemilik bisnis.',
  },
  en: {
    title: 'Articles: Guides to Website Costs and Building a Business Website',
    description:
      'Practical guides on website costs, choosing a web developer, landing pages, company profiles, and point-of-sale apps for business owners.',
  },
};

const COPY = {
  id: {
    home: 'Beranda',
    crumb: 'Artikel',
    h1a: 'Panduan website untuk',
    h1b: 'pemilik bisnis',
    lead: 'Jawaban jujur atas pertanyaan yang paling sering kami dengar: berapa biayanya, berapa lama, dan jenis website apa yang sebenarnya Anda butuhkan.',
    cta: 'Punya pertanyaan yang belum terjawab? Tanya langsung, gratis.',
  },
  en: {
    home: 'Home',
    crumb: 'Articles',
    h1a: 'Website guides for',
    h1b: 'business owners',
    lead: 'Honest answers to the questions we hear most: how much it costs, how long it takes, and which kind of website you actually need.',
    cta: 'Have a question we have not answered? Ask us directly, for free.',
  },
};

export function ArticlesIndexView({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const sorted = [...articlesIn(lang)].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <JsonLd data={articlesIndexJsonLd(lang)} />
      <Nav />
      <main>
        <section className="bg-cream pb-16 pt-[100px] sm:pb-20 sm:pt-[116px]">
          <div className="container-x">
            <Breadcrumb items={[{ name: c.home, href: href(lang, '/') }, { name: c.crumb }]} />
            <div className="mt-8 max-w-[760px]">
              <p className="t-label mb-3">{c.crumb}</p>
              <h1 className="t-h1 text-ink">
                {c.h1a} <span className="hl">{c.h1b}</span>
              </h1>
              <p className="t-lead mt-5 max-w-[620px]">{c.lead}</p>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sorted.map((a, i) => (
                <Reveal key={a.slug} delay={(i % 3) * 0.06} className="h-full">
                  <ArticleCard a={a} lang={lang} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <CtaBand title={c.cta} lang={lang} />
      </main>
      <Footer lang={lang} />
      <WhatsAppFloat />
    </>
  );
}
