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
import { articlesFor } from '@/lib/articles';
import { serviceJsonLd } from '@/lib/seo';
import { SERVICE_PAGES, getService, serviceHref } from '@/lib/services';
import { PLANS, STEPS } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  const path = serviceHref(s.slug);
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: path },
    openGraph: { title: s.title, description: s.description, url: path, type: 'website', locale: 'id_ID' },
    twitter: { card: 'summary_large_image', title: s.title, description: s.description },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const plan = PLANS.find((p) => p.id === s.plan);
  const screen = SCREENS[s.screen];
  const Desk = screen.desktop;
  const Mob = screen.mobile;
  const guides = articlesFor(s.slug).slice(0, 3);
  const related = s.related.map(getService).filter((r): r is NonNullable<typeof r> => Boolean(r));
  const priceLabel = plan ? `${plan.prefix ? 'Mulai ' : ''}Rp ${plan.price}` : 'Sesuai ruang lingkup';
  const timeLabel = plan ? plan.time : 'Disepakati setelah konsultasi';

  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <Nav />
      <main>
        {/* pembuka */}
        <section className="overflow-hidden bg-cream pb-16 pt-[100px] sm:pb-20 sm:pt-[116px] lg:pb-24">
          <div className="container-x">
            <Breadcrumb items={[{ name: 'Beranda', href: '/' }, { name: 'Layanan', href: '/layanan' }, { name: s.name }]} />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-10 xl:gap-16">
              <div>
                <p className="t-label mb-3">{s.group === 'website' ? 'Jasa website' : 'Aplikasi bisnis'}</p>
                <h1 className="t-h1 text-ink">{s.h1}</h1>
                <p className="t-lead mt-5 max-w-[560px]">{s.lead}</p>
                <dl className="mt-7 grid max-w-[520px] grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-line">
                  <div className="bg-white px-5 py-4">
                    <dt className="text-[13px] font-medium text-muted">Harga</dt>
                    <dd className="mt-1 text-[18px] font-bold tracking-[-0.01em] text-forest">{priceLabel}</dd>
                  </div>
                  <div className="bg-white px-5 py-4">
                    <dt className="text-[13px] font-medium text-muted">Waktu pengerjaan</dt>
                    <dd className="mt-1 text-[15.5px] font-semibold text-ink">{timeLabel}</dd>
                  </div>
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <PillLink href={waConsult(s.name)} external>
                    Konsultasi gratis
                  </PillLink>
                  <Link href="/#harga" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-forest">
                    Bandingkan semua paket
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
              <h2 className="t-h2 text-ink">Kenapa bisnis Anda butuh {s.name}?</h2>
              <div className="t-body mt-6 space-y-4">
                {s.intro.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
            <Reveal className="self-start rounded-[26px] bg-forest p-7 text-white sm:p-8">
              <h3 className="text-[20px] font-bold tracking-[-0.015em]">Cocok untuk</h3>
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
              <p className="t-label mb-3">Fitur</p>
              <h2 className="t-h2 text-ink">
                Fitur <span className="hl">{s.name}</span> yang Anda dapatkan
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
              <p className="t-label mb-3">Harga</p>
              <h2 className="t-h2 text-ink">Harga {s.name}</h2>
              <div className="mt-8">
                {plan ? (
                  <PlanCard plan={plan} />
                ) : (
                  <div className="rounded-[26px] bg-lime p-7 text-forest">
                    <p className="text-[20px] font-bold">Harga sesuai ruang lingkup</p>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-forest/80">
                      Setelah konsultasi, kami kirim ruang lingkup fitur, timeline, dan harga final. Pengerjaan dimulai setelah Anda menyetujui
                      penawaran dan membayar DP 50%.
                    </p>
                    <PillLink href={waConsult(s.name)} external tone="dark" className="mt-6 w-full justify-between">
                      Minta penawaran
                    </PillLink>
                  </div>
                )}
              </div>
            </div>
            <div>
              <p className="t-label mb-3">Proses kerja</p>
              <h2 className="t-h2 text-ink">Dari konsultasi sampai online</h2>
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
              <p className="t-label mb-3">Pertanyaan umum</p>
              <h2 className="t-h2 text-ink">Tanya jawab seputar {s.name}</h2>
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
              <h2 className="t-h2 text-ink">Layanan terkait</h2>
              <Link href="/layanan" className="text-[15px] font-semibold text-forest hover:underline">
                Lihat semua layanan
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <ServiceCard key={r.slug} icon={r.icon} title={r.name} text={r.short} href={serviceHref(r.slug)} i={i} />
              ))}
            </div>
          </div>
        </section>

        {guides.length > 0 && (
          <section className="section bg-cream">
            <div className="container-x">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="t-h2 text-ink">Panduan sebelum memutuskan</h2>
                <Link href="/artikel" className="text-[15px] font-semibold text-forest hover:underline">
                  Semua artikel
                </Link>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {guides.map((a) => (
                  <ArticleCard key={a.slug} a={a} />
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaBand topic={s.name} title={`Siap membuat ${s.name} untuk bisnis Anda?`} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
