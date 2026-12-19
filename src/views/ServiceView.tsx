import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/ArticleCard';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CtaBand } from '@/components/CtaBand';
import { Laptop, Phone } from '@/components/devices';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Nav } from '@/components/Nav';
import { PlanCard } from '@/components/Pricing';
import { Reveal } from '@/components/Reveal';
import { SCREENS } from '@/components/screens';
import { ServiceCard } from '@/components/Services';
import { Icon, PillLink, waConsult } from '@/components/ui';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { articlesIn } from '@/lib/articles';
import { href, type Lang } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { serviceJsonLd } from '@/lib/seo';
import { getServiceIn, serviceHref } from '@/lib/services';
import { content } from '@/lib/site';

const COPY = {
  id: {
    home: 'Beranda',
    services: 'Layanan',
    web: 'Jasa website',
    apps: 'Aplikasi bisnis',
    from: 'Mulai ',
    byScope: 'Sesuai ruang lingkup',
    agreed: 'Disepakati setelah konsultasi',
    price: 'Harga',
    time: 'Waktu pengerjaan',
    consult: 'Konsultasi gratis',
    compare: 'Bandingkan semua paket',
    why: (n: string) => `Kenapa bisnis Anda butuh ${n}?`,
    for: 'Cocok untuk',
    features: 'Fitur',
    featA: 'Fitur',
    featB: 'yang Anda dapatkan',
    priceOf: (n: string) => `Harga ${n}`,
    scopeH: 'Harga sesuai ruang lingkup',
    scopeP: 'Setelah konsultasi, kami kirim ruang lingkup fitur, timeline, dan harga final. Pengerjaan dimulai setelah Anda menyetujui penawaran dan membayar DP 50%.',
    quote: 'Minta penawaran',
    process: 'Proses kerja',
    processH: 'Dari konsultasi sampai online',
    faq: 'Pertanyaan umum',
    faqH: (n: string) => `Tanya jawab seputar ${n}`,
    related: 'Layanan terkait',
    allServices: 'Lihat semua layanan',
    guides: 'Panduan sebelum memutuskan',
    allArticles: 'Semua artikel',
    cta: (n: string) => `Siap membuat ${n} untuk bisnis Anda?`,
  },
  en: {
    home: 'Home',
    services: 'Services',
    web: 'Websites',
    apps: 'Business apps',
    from: 'From ',
    byScope: 'Based on scope',
    agreed: 'Agreed after consultation',
    price: 'Price',
    time: 'Timeline',
    consult: 'Free consultation',
    compare: 'Compare all plans',
    why: (n: string) => `${n}: why your business needs it`,
    for: 'A good fit for',
    features: 'Features',
    featA: 'What your',
    featB: 'includes',
    priceOf: (n: string) => `${n} pricing`,
    scopeH: 'Priced by scope',
    scopeP: 'After the consultation, we send the feature scope, timeline, and final price. Work begins once you approve the quote and pay a 50% deposit.',
    quote: 'Request a quote',
    process: 'How we work',
    processH: 'From consultation to launch',
    faq: 'FAQ',
    faqH: (n: string) => `${n}: frequently asked questions`,
    related: 'Related services',
    allServices: 'See all services',
    guides: 'Guides before you decide',
    allArticles: 'All articles',
    cta: (n: string) => `Ready to start your ${n} project?`,
  },
};

/** Metadata satu halaman layanan dalam bahasa yang diminta. */
export function serviceMeta(lang: Lang, slug: string): Metadata {
  const s = getServiceIn(lang, slug);
  if (!s) return {};
  return {
    ...pageMeta({ lang, path: serviceHref(s.slug), title: s.title, description: s.description }),
    twitter: { card: 'summary_large_image', title: s.title, description: s.description },
  };
}

export function ServiceView({ lang, slug }: { lang: Lang; slug: string }) {
  const s = getServiceIn(lang, slug);
  if (!s) notFound();
  const c = COPY[lang];
  const { PLANS, STEPS } = content(lang);

  const plan = PLANS.find((p) => p.id === s.plan);
  const screen = SCREENS[s.screen];
  const Desk = screen.desktop;
  const Mob = screen.mobile;
  const guides = articlesIn(lang).filter((a) => a.services.includes(s.slug)).slice(0, 3);
  const related = s.related.map((r) => getServiceIn(lang, r)).filter((r): r is NonNullable<typeof r> => Boolean(r));
  const priceLabel = plan ? `${plan.prefix ? c.from : ''}Rp ${plan.price}` : c.byScope;
  const timeLabel = plan ? plan.time : c.agreed;

  return (
    <>
      <JsonLd data={serviceJsonLd(s, lang)} />
      <Nav />
      <main>
        {/* pembuka */}
        <section className="overflow-hidden bg-cream pb-16 pt-[100px] sm:pb-20 sm:pt-[116px] lg:pb-24">
          <div className="container-x">
            <Breadcrumb items={[{ name: c.home, href: href(lang, '/') }, { name: c.services, href: href(lang, '/layanan') }, { name: s.name }]} />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-10 xl:gap-16">
              <div>
                <p className="t-label mb-3">{s.group === 'website' ? c.web : c.apps}</p>
                <h1 className="t-h1 text-ink">{s.h1}</h1>
                <p className="t-lead mt-5 max-w-[560px]">{s.lead}</p>
                <dl className="mt-7 grid max-w-[520px] grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-line">
                  <div className="bg-white px-5 py-4">
                    <dt className="text-[13px] font-medium text-muted">{c.price}</dt>
                    <dd className="mt-1 text-[18px] font-bold tracking-[-0.01em] text-forest">{priceLabel}</dd>
                  </div>
                  <div className="bg-white px-5 py-4">
                    <dt className="text-[13px] font-medium text-muted">{c.time}</dt>
                    <dd className="mt-1 text-[15.5px] font-semibold text-ink">{timeLabel}</dd>
                  </div>
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <PillLink href={waConsult(s.name, lang)} external>
                    {c.consult}
                  </PillLink>
                  <Link href={href(lang, '/#harga')} className="group inline-flex items-center gap-2 text-[15px] font-semibold text-forest">
                    {c.compare}
                    <Icon name="arrowUpRight" size={16} stroke={2} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-[600px] pb-[6%] pr-[5%] lg:max-w-none">
                <Laptop>
                  <Desk />
                </Laptop>
                <Phone className="absolute bottom-0 right-0 w-[22%]">
                  <Mob />
                </Phone>
              </div>
            </div>
          </div>
        </section>

        {/* penjelasan */}
        <section className="section bg-paper">
          <div className="container-x grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div>
              <h2 className="t-h2 text-ink">{c.why(s.name)}</h2>
              <div className="t-body mt-6 space-y-4">
                {s.intro.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
            <Reveal className="self-start rounded-[26px] bg-forest p-7 text-white sm:p-8">
              <h3 className="text-[20px] font-bold tracking-[-0.015em]">{c.for}</h3>
              <ul className="mt-5 space-y-3.5">
                {s.audience.map((a) => (
                  <li key={a} className="flex gap-3 text-[15.5px] text-white/85">
                    <span className="mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime text-forest">
                      <Icon name="check" size={12} stroke={2.8} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* fitur */}
        <section className="section bg-cream">
          <div className="container-x">
            <div className="mx-auto max-w-[720px] text-center">
              <p className="t-label mb-3">{c.features}</p>
              <h2 className="t-h2 text-ink">
                {c.featA} <span className="hl">{s.name}</span> {c.featB}
              </h2>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 3) * 0.06} className="h-full">
                  <div className="h-full rounded-[26px] bg-white p-6 sm:p-7">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-lime text-forest">
                      <Icon name="check" size={20} stroke={2.4} />
                    </span>
                    <h3 className="t-h3 mt-5 text-ink">{f.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* harga dan proses */}
        <section className="section bg-paper">
          <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-16">
            <div>
              <p className="t-label mb-3">{c.price}</p>
              <h2 className="t-h2 text-ink">{c.priceOf(s.name)}</h2>
              <div className="mt-8">
                {plan ? (
                  <PlanCard plan={plan} lang={lang} />
                ) : (
                  <div className="rounded-[26px] bg-lime p-7 text-forest">
                    <p className="text-[20px] font-bold">{c.scopeH}</p>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-forest/80">
                      {c.scopeP}
                    </p>
                    <PillLink href={waConsult(s.name, lang)} external tone="dark" className="mt-6 w-full justify-between">
                      {c.quote}
                    </PillLink>
                  </div>
                )}
              </div>
            </div>
            <div>
              <p className="t-label mb-3">{c.process}</p>
              <h2 className="t-h2 text-ink">{c.processH}</h2>
              <ol className="mt-8 space-y-3">
                {STEPS.map((st, i) => (
                  <li key={st.title} className="flex gap-5 rounded-[22px] bg-white p-5 sm:p-6">
                    <span className="display w-10 shrink-0 text-[34px] text-leaf-ink">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="t-h3 text-ink">{st.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted">{st.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section bg-cream">
          <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="t-label mb-3">{c.faq}</p>
              <h2 className="t-h2 text-ink">{c.faqH(s.name)}</h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {s.faq.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                    <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-ink sm:text-[19px]">{f.q}</h3>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-open:rotate-45 group-open:bg-forest group-open:text-lime">
                      <Icon name="plus" size={18} stroke={2.2} />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 pr-14 text-[15.5px] leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* layanan terkait */}
        <section className="section bg-paper">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="t-h2 text-ink">{c.related}</h2>
              <Link href={href(lang, '/layanan')} className="text-[15px] font-semibold text-forest hover:underline">
                {c.allServices}
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <ServiceCard key={r.slug} icon={r.icon} title={r.name} text={r.short} href={href(lang, serviceHref(r.slug))} i={i} />
              ))}
            </div>
          </div>
        </section>

        {guides.length > 0 && (
          <section className="section bg-cream">
            <div className="container-x">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="t-h2 text-ink">{c.guides}</h2>
                <Link href={href(lang, '/artikel')} className="text-[15px] font-semibold text-forest hover:underline">
                  {c.allArticles}
                </Link>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {guides.map((a) => (
                  <ArticleCard key={a.slug} a={a} lang={lang} />
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaBand topic={s.name} title={c.cta(s.name)} lang={lang} />
      </main>
      <Footer lang={lang} />
      <WhatsAppFloat />
    </>
  );
}
