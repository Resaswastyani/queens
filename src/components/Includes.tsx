import { COMPONENTS } from '@/lib/site';
import { Reveal } from './Reveal';
import { Icon, SectionHead } from './ui';

const ALWAYS_ICONS = ['device', 'bolt', 'shield', 'search', 'key', 'lifebuoy'];

function List({ title, tag, items, dark = false }: { title: string; tag: string; items: string[]; dark?: boolean }) {
  return (
    <div className={`h-full rounded-[30px] p-7 sm:p-9 ${dark ? 'bg-forest text-white' : 'bg-white text-ink'}`}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-[24px] font-semibold tracking-[-0.03em] sm:text-[28px]">{title}</h3>
        <span className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] ${dark ? 'bg-lime text-forest' : 'bg-cream text-forest'}`}>{tag}</span>
      </div>
      <ul className="mt-7 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-3 text-[15px]">
            <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${dark ? 'bg-white/10 text-lime' : 'bg-cream text-leaf'}`}>
              <Icon name="check" size={12} stroke={2.8} />
            </span>
            <span className={dark ? 'text-white/85' : 'text-ink-2'}>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Includes() {
  return (
    <section id="komponen" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          eyebrow="Komponen"
          title="Apa saja yang"
          accent="Anda dapatkan."
          text="Komponen dipilih sesuai paket dan kebutuhan. Semua dijelaskan di penawaran sebelum pengerjaan dimulai."
        />

        <div className="mt-14 grid gap-4 sm:mt-20 lg:grid-cols-2">
          <Reveal className="h-full">
            <List title="Komponen website" tag="Website" items={COMPONENTS.website} />
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <List title="Komponen aplikasi" tag="Aplikasi" items={COMPONENTS.apps} dark />
          </Reveal>
        </div>

        <div className="mt-16 sm:mt-20">
          <h3 className="text-[22px] font-semibold tracking-[-0.03em] sm:text-[26px]">
            Selalu termasuk <span className="serif font-normal">di semua paket</span>
          </h3>
          <div className="mt-7 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {COMPONENTS.always.map((a, i) => (
              <Reveal key={a.title} delay={(i % 3) * 0.06}>
                <div className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lime text-forest">
                    <Icon name={ALWAYS_ICONS[i]} size={22} />
                  </span>
                  <div>
                    <p className="text-[17px] font-semibold tracking-[-0.02em]">{a.title}</p>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{a.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
