import { SERVICES, SITE, waLink } from '@/lib/site';
import { Reveal } from './Reveal';
import { Icon, SectionHead } from './ui';

function Card({ icon, title, text, i }: { icon: string; title: string; text: string; i: number }) {
  return (
    <Reveal delay={(i % 4) * 0.06} className="h-full">
      <a
        href={waLink(`Halo ${SITE.name}, saya mau tanya harga pembuatan ${title}.`)}
        target="_blank"
        rel="noopener noreferrer"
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
      </a>
    </Reveal>
  );
}

function GroupLabel({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
      <h3 className="flex items-baseline gap-3 text-[22px] font-semibold tracking-[-0.03em] text-ink sm:text-[26px]">
        <span className="tabular text-[12px] font-bold text-leaf">{n}</span>
        {title}
      </h3>
      <p className="text-[14px] text-muted">{text}</p>
    </div>
  );
}

export function Services() {
  return (
    <section id="layanan" className="bg-cream pb-24 sm:pb-32">
      <div className="container-x">
        <SectionHead
          eyebrow="Layanan"
          title="Semua yang bisnis Anda butuhkan,"
          accent="dalam satu tim."
          text="Mulai dari halaman promosi sederhana sampai sistem yang dipakai seluruh karyawan setiap hari."
        />

        <div className="mt-14 sm:mt-20">
          <GroupLabel n="01" title="Website" text="Untuk tampil dan berjualan di internet" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.website.map((s, i) => (
              <Card key={s.title} {...s} i={i} />
            ))}
          </div>
        </div>

        <div className="mt-14 sm:mt-16">
          <GroupLabel n="02" title="Aplikasi bisnis" text="Untuk operasional yang lebih rapi" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.apps.map((s, i) => (
              <Card key={s.title} {...s} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
