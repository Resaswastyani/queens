import type { Lang } from '@/lib/i18n';
import { content } from '@/lib/site';
import { Reveal } from './Reveal';
import { Icon, SectionHead } from './ui';

const ALWAYS_ICONS = ['device', 'bolt', 'shield', 'search', 'key', 'lifebuoy'];
const TECH = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Laravel', 'Node.js', 'PostgreSQL', 'MySQL', 'Figma', 'Vercel'];

function List({ title, tag, items, dark = false }: { title: string; tag: string; items: string[]; dark?: boolean }) {
  return (
    <div className={`h-full rounded-2xl p-6 sm:p-8 ${dark ? 'bg-forest text-white' : 'border border-line bg-white text-ink'}`}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-[22px] font-bold tracking-[-0.02em] sm:text-[24px]">{title}</h3>
        <span className={`rounded-md px-2.5 py-1 text-[12.5px] font-semibold ${dark ? 'bg-lime text-forest' : 'bg-cream text-forest'}`}>{tag}</span>
      </div>
      <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-3 text-[15px]">
            <Icon name="check" size={18} stroke={2.4} className={`mt-[2px] shrink-0 ${dark ? 'text-lime' : 'text-leaf-ink'}`} />
            <span className={dark ? 'text-white/85' : 'text-ink-2'}>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const COPY = {
  id: { label: 'Komponen', title: 'Apa saja yang Anda dapatkan', text: 'Komponen dipilih sesuai paket dan kebutuhan. Semua dijelaskan di penawaran sebelum pengerjaan dimulai.', web: 'Komponen website', webTag: 'Website', apps: 'Komponen aplikasi', appsTag: 'Aplikasi', always: 'Selalu termasuk di semua paket', tech: 'Teknologi yang kami pakai:' },
  en: { label: 'What’s included', title: 'What you get', text: 'Components are chosen to match the plan and your needs. Everything is listed in the quote before work begins.', web: 'Website components', webTag: 'Website', apps: 'App components', appsTag: 'App', always: 'Always included in every plan', tech: 'Technology we use:' },
};

export function Includes({ lang = 'id' }: { lang?: Lang }) {
  const c = COPY[lang];
  const COMPONENTS = content(lang).COMPONENTS;
  return (
    <section id="komponen" className="section bg-cream">
      <div className="container-x">
        <SectionHead
          center
          label={c.label}
          title={c.title}
          text={c.text}
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <Reveal className="h-full">
            <List title={c.web} tag={c.webTag} items={COMPONENTS.website} />
          </Reveal>
          <Reveal delay={0.06} className="h-full">
            <List title={c.apps} tag={c.appsTag} items={COMPONENTS.apps} dark />
          </Reveal>
        </div>

        <div className="mt-16">
          <h3 className="text-center text-[22px] font-bold tracking-[-0.02em] sm:text-[24px]">{c.always}</h3>
          <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {COMPONENTS.always.map((a, i) => (
              <Reveal key={a.title} delay={(i % 3) * 0.05}>
                <div className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lime text-forest">
                    <Icon name={ALWAYS_ICONS[i]} size={21} />
                  </span>
                  <div>
                    <p className="text-[17px] font-semibold tracking-[-0.01em]">{a.title}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{a.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-14 max-w-3xl border-t border-line pt-8 text-center text-[14.5px] leading-relaxed text-muted">
          <span className="font-semibold text-ink-2">{c.tech}</span> {TECH.join(', ')}.
        </p>
      </div>
    </section>
  );
}
