'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';
import type { Lang } from '@/lib/i18n';
import { content, type STEPS } from '@/lib/site';
import { Icon, SectionHead } from './ui';

const THEMES = [
  { bg: '#ffffff', ink: '#10140f', sub: '#6d7268', chip: '#f5f2ea', icon: 'handshake' },
  { bg: '#c4e538', ink: '#12301f', sub: 'rgba(18,48,31,.7)', chip: 'rgba(255,255,255,.45)', icon: 'receipt' },
  { bg: '#12301f', ink: '#ffffff', sub: 'rgba(255,255,255,.65)', chip: 'rgba(255,255,255,.08)', icon: 'layers' },
  { bg: '#ffd000', ink: '#2a1f00', sub: 'rgba(42,31,0,.7)', chip: 'rgba(255,255,255,.45)', icon: 'code' },
  { bg: '#0a0c0a', ink: '#ffffff', sub: 'rgba(255,255,255,.6)', chip: 'rgba(255,255,255,.08)', icon: 'rocket' },
];

function StepCard({ s, i, total, progress }: { s: (typeof STEPS)[number]; i: number; total: number; progress: MotionValue<number> }) {
  const t = THEMES[i % THEMES.length];
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - 1 - i) * 0.035]);
  return (
    <div className="sticky h-[min(62svh,400px)]" style={{ top: `calc(96px + ${i * 22}px)` }}>
      <motion.article
        style={{ scale, background: t.bg, color: t.ink }}
        className="relative flex min-h-[280px] origin-top flex-col gap-10 overflow-hidden rounded-[32px] p-7 shadow-[0_-20px_50px_-30px_rgba(0,0,0,.35)] sm:min-h-[320px] sm:rounded-[40px] sm:p-10 lg:px-14 lg:py-12"
      >
        <div className="flex items-start justify-between gap-6">
          <span className="display text-[clamp(64px,8vw,120px)] leading-[0.8]">{String(i + 1).padStart(2, '0')}</span>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full sm:h-16 sm:w-16" style={{ background: t.chip }}>
            <Icon name={t.icon} size={26} />
          </span>
        </div>
        <div className="mt-auto grid gap-4 md:grid-cols-[1fr_1.1fr] md:items-end md:gap-10">
          <h3 className="text-[clamp(28px,3.8vw,52px)] font-semibold leading-[1] tracking-[-0.04em]">{s.title}</h3>
          <p className="max-w-md text-[15.5px] leading-relaxed sm:text-[17px]" style={{ color: t.sub }}>
            {s.text}
          </p>
        </div>
      </motion.article>
    </div>
  );
}

const COPY = {
  id: { label: 'Proses kerja', title: 'Lima langkah', accent: 'dari ide sampai online.', text: 'Anda selalu tahu proyek sedang di tahap mana, dan bisa memberi masukan di setiap langkah.' },
  en: { label: 'How we work', title: 'Five steps', accent: 'from idea to launch.', text: 'You always know which stage the project is in, and you can give feedback at every step.' },
};

export function Process({ lang = 'id' }: { lang?: Lang }) {
  const c = COPY[lang];
  const STEPS = content(lang).STEPS;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section id="proses" className="bg-paper pt-24 sm:pt-32">
      <div className="container-x">
        <SectionHead
          label={c.label}
          title={c.title}
          accent={c.accent}
          text={c.text}
        />
        <div ref={ref} className="mt-14 pb-24 sm:mt-20 sm:pb-32">
          {STEPS.map((s, i) => (
            <StepCard key={s.title} s={s} i={i} total={STEPS.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
