import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CtaBand } from '@/components/CtaBand';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Nav } from '@/components/Nav';
import { ServiceCard } from '@/components/Services';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { servicesIndexJsonLd } from '@/lib/seo';
import { SERVICE_GROUPS, serviceHref, servicesIn } from '@/lib/services';

const TITLE = 'Jasa Website dan Aplikasi Bisnis: Semua Layanan';
const DESCRIPTION =
  'Daftar layanan jasa website Queensdev: landing page, company profile, toko online, dashboard, aplikasi kasir, HRIS, absensi, CRM, ERP, dan aplikasi custom.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/layanan' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/layanan', type: 'website', locale: 'id_ID' },
};

export default function LayananPage() {
  return (
    <>
      <JsonLd data={servicesIndexJsonLd()} />
      <Nav />
      <main>
        <section className="bg-cream pb-20 pt-[100px] sm:pb-28 sm:pt-[116px]">
          <div className="container-x">
            <Breadcrumb items={[{ name: 'Beranda', href: '/' }, { name: 'Layanan' }]} />
            <div className="mt-8 max-w-[780px]">
              <p className="t-label mb-3">Layanan</p>
              <h1 className="t-h1 text-ink">
                Jasa website dan aplikasi untuk <span className="hl">setiap tahap bisnis</span>
              </h1>
              <p className="t-lead mt-5">
                Butuh tampil di internet, berjualan online, atau merapikan operasional? Pilih layanan di bawah untuk melihat fitur, harga, dan
                contoh tampilannya.
              </p>
            </div>

            {SERVICE_GROUPS.map((g, gi) => (
              <div key={g.id} className="mt-14 sm:mt-16">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
                  <h2 className="flex items-baseline gap-3 text-[22px] font-semibold tracking-[-0.03em] text-ink sm:text-[26px]">
                    <span className="tabular text-[12px] font-bold text-leaf-ink">{String(gi + 1).padStart(2, '0')}</span>
                    {g.id === 'website' ? 'Jasa pembuatan website' : 'Jasa pembuatan aplikasi bisnis'}
                  </h2>
                  <p className="text-[14.5px] text-muted">{g.text}</p>
                </div>
                <div className={`grid gap-4 sm:grid-cols-2 ${g.id === 'website' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                  {servicesIn(g.id).map((s, i) => (
                    <ServiceCard key={s.slug} icon={s.icon} title={s.name} text={s.short} href={serviceHref(s.slug)} i={i} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <CtaBand />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
