import Link from 'next/link';
import { href, type Lang } from '@/lib/i18n';
import { serviceHref, servicesInLang } from '@/lib/services';
import { Reveal } from './Reveal';
import { Icon, SectionHead } from './ui';

export function ServiceCard({ icon, title, text, href, i }: { icon: string; title: string; text: string; href: string; i: number }) {
  return (
    <Reveal delay={(i % 4) * 0.06} className="h-full">
      <Link
        href={href}
        className="group relative flex h-full min-h-[236px] flex-col overflow-hidden rounded-[26px] bg-white p-6 transition-[background-color,transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:bg-forest hover:shadow-[0_30px_60px_-30px_rgba(18,48,31,.55)] sm:p-7"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-forest transition-colors duration-500 group-hover:bg-lime">
          <Icon name={icon} size={22} />
        </span>
        <h3 className="mt-auto pt-10 text-[21px] font-semibold tracking-[-0.03em] text-ink transition-colors duration-500 group-hover:text-white">{title}</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">{text}</p>
        <span className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-all duration-500 group-hover:-rotate-45 group-hover:border-white/20 group-hover:text-lime sm:right-7 sm:top-7">
          <Icon name="arrow" size={16} stroke={2} />
        </span>
      </Link>
    </Reveal>
  );
}

function GroupLabel({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
      <h3 className="flex items-baseline gap-3 text-[22px] font-semibold tracking-[-0.03em] text-ink sm:text-[26px]">
        <span className="tabular text-[12px] font-bold text-leaf-ink">{n}</span>
        {title}
      </h3>
      <p className="text-[14px] text-muted">{text}</p>
    </div>
  );
}

const COPY = {
  id: { eyebrow: 'Layanan', title: 'Jasa website dan aplikasi untuk semua kebutuhan bisnis,', accent: 'dalam satu tim.', text: 'Mulai dari halaman promosi sederhana sampai sistem yang dipakai seluruh karyawan setiap hari. Klik layanan untuk melihat fitur, harga, dan contohnya.', web: 'Website', webText: 'Untuk tampil dan berjualan di internet', apps: 'Aplikasi bisnis', appsText: 'Untuk operasional yang lebih rapi' },
  en: { eyebrow: 'Services', title: 'Websites and apps for every business need,', accent: 'from one team.', text: 'From a simple promo page to a system the whole team uses every day. Click a service to see its features, price, and examples.', web: 'Websites', webText: 'To show up and sell online', apps: 'Business apps', appsText: 'For tidier operations' },
};

export function Services({ lang = 'id' }: { lang?: Lang }) {
  const c = COPY[lang];
  return (
    <section id="layanan" className="bg-cream pb-24 sm:pb-32">
      <div className="container-x">
        <SectionHead
          eyebrow={c.eyebrow}
          title={c.title}
          accent={c.accent}
          text={c.text}
        />

        <div className="mt-14 sm:mt-20">
          <GroupLabel n="01" title={c.web} text={c.webText} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {servicesInLang(lang, 'website').map((s, i) => (
              <ServiceCard key={s.slug} icon={s.icon} title={s.name} text={s.short} href={href(lang, serviceHref(s.slug))} i={i} />
            ))}
          </div>
        </div>

        <div className="mt-14 sm:mt-16">
          <GroupLabel n="02" title={c.apps} text={c.appsText} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicesInLang(lang, 'aplikasi').map((s, i) => (
              <ServiceCard key={s.slug} icon={s.icon} title={s.name} text={s.short} href={href(lang, serviceHref(s.slug))} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
