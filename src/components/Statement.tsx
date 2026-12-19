'use client';

import Image from 'next/image';
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/i18n';

type Piece = { t: string; em?: boolean } | { img: 'crown' | 'kasira' };

const PIECES_EN: Piece[] = [
  { t: 'We' }, { t: 'help' }, { t: 'businesses' }, { t: 'look' }, { t: 'professional', em: true }, { img: 'crown' },
  { t: 'online' }, { t: 'and' }, { t: 'work' }, { t: 'more' }, { t: 'smoothly', em: true },
  { t: 'with' }, { t: 'apps' }, { img: 'kasira' }, { t: 'built' }, { t: 'just' }, { t: 'for' }, { t: 'them.' },
];

const PIECES_ID: Piece[] = [
  { t: 'Kami' }, { t: 'membantu' }, { t: 'bisnis' }, { t: 'tampil' }, { t: 'profesional', em: true }, { img: 'crown' },
  { t: 'di' }, { t: 'internet' }, { t: 'dan' }, { t: 'bekerja' }, { t: 'lebih' }, { t: 'rapi', em: true },
  { t: 'dengan' }, { t: 'aplikasi' }, { img: 'kasira' }, { t: 'yang' }, { t: 'dibuat' }, { t: 'khusus.' },
];

function Word({ piece, i, total, progress }: { piece: Piece; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const end = Math.min(1, start + 2 / total);
  const opacity = useTransform(progress, [start, end], [0.14, 1]);
  const y = useTransform(progress, [start, end], [6, 0]);

  if ('img' in piece) {
    return (
      <motion.span style={{ opacity }} className="mx-[0.06em] inline-flex h-[0.8em] translate-y-[0.1em] items-center overflow-hidden rounded-full align-baseline">
        {piece.img === 'crown' && (
          <span className="grid h-full w-[1.6em] place-items-center rounded-full bg-forest">
            <Image src="/brand/crown.webp" alt="" width={240} height={150} className="h-auto w-[60%]" />
          </span>
        )}
        {piece.img === 'kasira' && (
          <span className="grid h-full w-[1.6em] place-items-center rounded-full bg-lime text-forest">
            <svg viewBox="0 0 24 24" className="h-[0.48em] w-[0.48em]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3" />
            </svg>
          </span>
        )}
      </motion.span>
    );
  }
  return (
    <motion.span style={{ opacity, y }} className={`inline-block ${piece.em ? 'text-leaf-ink' : ''}`}>
      {piece.t}
    </motion.span>
  );
}

function Count({ to, suffix = '', decimals = 0, locale = 'id-ID' }: { to: number; suffix?: string; decimals?: number; locale?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular">
      {v.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

const COPY = {
  id: {
    label: 'Tentang Queensdev',
    side: 'Dari landing page pertama sampai sistem untuk seluruh tim, semuanya kami kerjakan dengan detail dan tetap nyaman dipakai di HP, tablet, maupun laptop.',
    pieces: PIECES_ID,
    facts: [
      { n: 1.5, d: 1, s: ' jt', label: 'Harga paket mulai dari' },
      { n: 5, d: 0, s: ' hari', label: 'Landing page selesai paling cepat' },
      { n: 30, d: 0, s: ' hari', label: 'Garansi perbaikan bug website' },
      { n: 100, d: 0, s: '%', label: 'Source code dan akses admin jadi milik Anda' },
    ],
  },
  en: {
    label: 'About Queensdev',
    side: 'From a first landing page to a system for the whole team, we build every detail with care, and it stays comfortable on phones, tablets, and laptops.',
    pieces: PIECES_EN,
    facts: [
      { n: 1.5, d: 1, s: 'M', label: 'Plans start from, in rupiah' },
      { n: 5, d: 0, s: ' days', label: 'Fastest landing page delivery' },
      { n: 30, d: 0, s: ' days', label: 'Bug-fix warranty on websites' },
      { n: 100, d: 0, s: '%', label: 'Source code and admin access are yours' },
    ],
  },
};

export function Statement({ lang = 'id' }: { lang?: Lang }) {
  const c = COPY[lang];
  const PIECES = c.pieces;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] });

  return (
    <section className="bg-cream py-24 sm:py-32 lg:py-36">
      <div className="container-x">
        <p className="t-label mb-8 sm:mb-10">
          {c.label}
        </p>
        <div ref={ref} className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-16">
          <p className="max-w-[920px] text-[clamp(30px,4.2vw,58px)] font-semibold leading-[1.12] tracking-[-0.035em] text-ink">
            {PIECES.map((p, i) => (
              <span key={i}>
                <Word piece={p} i={i} total={PIECES.length} progress={scrollYProgress} />{' '}
              </span>
            ))}
          </p>
          <p className="max-w-sm border-l-2 border-leaf pl-5 text-[15.5px] leading-relaxed text-muted lg:mb-2">
            {c.side}
          </p>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-line sm:mt-20 lg:grid-cols-4">
          {c.facts.map((f) => (
            <div key={f.label} className="bg-cream p-6 sm:p-8">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="display block whitespace-nowrap text-[clamp(40px,5.4vw,76px)] text-ink">
                  <Count to={f.n} decimals={f.d} suffix={f.s} locale={lang === 'en' ? 'en-US' : 'id-ID'} />
                </span>
                <span className="mt-3 block max-w-[220px] text-[14px] leading-snug text-muted">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
