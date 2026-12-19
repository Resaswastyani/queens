import { Breadcrumb } from '@/components/Breadcrumb';
import { CtaBand } from '@/components/CtaBand';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Nav } from '@/components/Nav';
import { ServiceCard } from '@/components/Services';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { href, type Lang } from '@/lib/i18n';
import { servicesIndexJsonLd } from '@/lib/seo';
import { serviceGroups, serviceHref, servicesInLang } from '@/lib/services';

export const SERVICES_INDEX_META = {
  id: {
    title: 'Jasa Website dan Aplikasi Bisnis: Semua Layanan',
    description:
      'Daftar layanan jasa website Queensdev: landing page, company profile, toko online, dashboard, aplikasi kasir, HRIS, absensi, CRM, ERP, dan aplikasi custom.',
  },
  en: {
    title: 'Website and Business App Development: All Services',
    description:
      'All Queensdev services: landing pages, company profiles, online stores, dashboards, point of sale, HRIS, attendance, CRM, ERP, and custom apps.',
  },
};

const COPY = {
  id: {
    home: 'Beranda',
    crumb: 'Layanan',
    label: 'Layanan',
    h1a: 'Jasa website dan aplikasi untuk',
    h1b: 'setiap tahap bisnis',
    lead: 'Butuh tampil di internet, berjualan online, atau merapikan operasional? Pilih layanan di bawah untuk melihat fitur, harga, dan contoh tampilannya.',
    web: 'Jasa pembuatan website',
    apps: 'Jasa pembuatan aplikasi bisnis',
  },
  en: {
    home: 'Home',
    crumb: 'Services',
    label: 'Services',
    h1a: 'Websites and apps for',
    h1b: 'every stage of your business',
    lead: 'Need to show up online, sell on the internet, or tidy up your operations? Choose a service below to see its features, price, and what it looks like.',
    web: 'Website development',
    apps: 'Business app development',
  },
};

export function ServicesIndexView({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <>
      <JsonLd data={servicesIndexJsonLd(lang)} />
      <Nav />
      <main>
        <section className="bg-cream pb-20 pt-[100px] sm:pb-28 sm:pt-[116px]">
          <div className="container-x">
            <Breadcrumb items={[{ name: c.home, href: href(lang, '/') }, { name: c.crumb }]} />
            <div className="mt-8 max-w-[780px]">
              <p className="t-label mb-3">{c.label}</p>
              <h1 className="t-h1 text-ink">
                {c.h1a} <span className="hl">{c.h1b}</span>
              </h1>
              <p className="t-lead mt-5">{c.lead}</p>
            </div>

            {serviceGroups(lang).map((g, gi) => (
              <div key={g.id} className="mt-14 sm:mt-16">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
                  <h2 className="flex items-baseline gap-3 text-[22px] font-semibold tracking-[-0.03em] text-ink sm:text-[26px]">
                    <span className="tabular text-[12px] font-bold text-leaf-ink">{String(gi + 1).padStart(2, '0')}</span>
                    {g.id === 'website' ? c.web : c.apps}
                  </h2>
                  <p className="text-[14.5px] text-muted">{g.text}</p>
                </div>
                <div className={`grid gap-4 sm:grid-cols-2 ${g.id === 'website' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                  {servicesInLang(lang, g.id).map((s, i) => (
                    <ServiceCard key={s.slug} icon={s.icon} title={s.name} text={s.short} href={href(lang, serviceHref(s.slug))} i={i} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <CtaBand lang={lang} />
      </main>
      <Footer lang={lang} />
      <WhatsAppFloat />
    </>
  );
}
