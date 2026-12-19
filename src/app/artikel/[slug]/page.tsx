import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleBody } from '@/components/ArticleBody';
import { ArticleCard } from '@/components/ArticleCard';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CtaBand } from '@/components/CtaBand';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Nav } from '@/components/Nav';
import { Icon, PillLink, waConsult } from '@/components/ui';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { ARTICLES, articleHref, formatDate, getArticle } from '@/lib/articles';
import { articleJsonLd } from '@/lib/seo';
import { getService, serviceHref } from '@/lib/services';
import { SITE } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  const path = articleHref(a.slug);
  return {
    title: a.title,
    description: a.description,
    keywords: a.keywords,
    alternates: { canonical: path },
    authors: [{ name: `Tim ${SITE.name}` }],
    openGraph: {
      title: a.title,
      description: a.description,
      url: path,
      type: 'article',
      locale: 'id_ID',
      publishedTime: a.published,
      modifiedTime: a.updated,
      section: a.category,
      tags: a.keywords,
    },
    twitter: { card: 'summary_large_image', title: a.title, description: a.description },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();

  const services = a.services.map(getService).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const others = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleJsonLd(a)} />
      <Nav />
      <main>
        <article>
          <header className="bg-cream pb-12 pt-[100px] sm:pb-14 sm:pt-[116px]">
            <div className="container-x">
              <Breadcrumb items={[{ name: 'Beranda', href: '/' }, { name: 'Artikel', href: '/artikel' }, { name: a.category }]} />
              <div className="mt-8 max-w-[820px]">
                <span className="inline-flex rounded-full bg-lime/30 px-3 py-1 text-[13px] font-semibold text-leaf-ink">{a.category}</span>
                <h1 className="t-h1 mt-4 text-ink">{a.h1}</h1>
                <p className="t-lead mt-5 max-w-[700px]">{a.lead}</p>
                <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-muted">
                  <span className="font-semibold text-ink">Tim {SITE.name}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={a.updated}>Diperbarui {formatDate(a.updated)}</time>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="clock" size={15} stroke={2} />
                    {a.minutes} menit baca
                  </span>
                </p>
              </div>
            </div>
          </header>

          <div className="bg-paper py-14 sm:py-20">
            <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_320px]">
              <div className="max-w-[720px]">
                <ArticleBody blocks={a.body} />

                {a.faq.length > 0 && (
                  <section className="mt-14" aria-labelledby="faq-artikel">
                    <h2 id="faq-artikel" className="text-[clamp(24px,2.6vw,30px)] font-bold leading-tight tracking-[-0.02em] text-ink">
                      Pertanyaan yang sering diajukan
                    </h2>
                    <div className="mt-6 divide-y divide-line overflow-hidden rounded-[22px] border border-line bg-white">
                      {a.faq.map((f) => (
                        <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16.5px] font-semibold text-ink">
                            {f.q}
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-forest transition-transform duration-300 group-open:rotate-45">
                              <Icon name="plus" size={16} stroke={2.2} />
                            </span>
                          </summary>
                          <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{f.a}</p>
                        </details>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <aside className="lg:sticky lg:top-[100px] lg:self-start">
                <div className="rounded-[26px] bg-forest p-7 text-white">
                  <p className="text-[13px] font-semibold text-lime">Butuh bantuan?</p>
                  <p className="mt-2 text-[20px] font-bold leading-snug tracking-[-0.015em]">Konsultasi gratis, tanpa komitmen.</p>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-white/70">Ceritakan kebutuhan Anda, kami bantu pilih yang paling pas untuk bisnis dan anggaran Anda.</p>
                  <div className="mt-6">
                    <PillLink href={waConsult(a.h1)} external tone="lime">
                      Chat WhatsApp
                    </PillLink>
                  </div>
                </div>
                {services.length > 0 && (
                  <div className="mt-4 rounded-[26px] border border-line bg-white p-6">
                    <p className="text-[13px] font-semibold text-muted">Layanan terkait</p>
                    <ul className="mt-3 space-y-1">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={serviceHref(s.slug)}
                            className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold text-ink transition-colors hover:bg-cream"
                          >
                            {s.h1}
                            <Icon name="chevronRight" size={16} stroke={2} className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </article>

        <section className="bg-cream py-16 sm:py-20" aria-labelledby="artikel-lain">
          <div className="container-x">
            <div className="flex items-end justify-between gap-6">
              <h2 id="artikel-lain" className="t-h2 text-ink">
                Artikel lainnya
              </h2>
              <Link href="/artikel" className="hidden text-[15px] font-semibold text-forest hover:underline sm:inline">
                Semua artikel
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <ArticleCard key={o.slug} a={o} />
              ))}
            </div>
          </div>
        </section>

        <CtaBand topic={a.h1} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
