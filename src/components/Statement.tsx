'use client';

import Image from 'next/image';
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

type Piece = { t: string; em?: boolean } | { img: 'crown' | 'kasira' | 'devices' };

const PIECES: Piece[] = [
  { t: 'Kami' }, { t: 'membantu' }, { t: 'bisnis' }, { t: 'tampil' }, { t: 'profesional', em: true }, { img: 'crown' },
  { t: 'di' }, { t: 'internet' }, { t: 'dan' }, { t: 'bekerja' }, { t: 'lebih' }, { t: 'rapi', em: true }, { t: 'dengan' },
  { t: 'aplikasi' }, { img: 'kasira' }, { t: 'yang' }, { t: 'dibuat' }, { t: 'khusus.' }, { t: 'Dari' }, { t: 'landing' },
  { t: 'page' }, { t: 'pertama' }, { t: 'sampai' }, { t: 'sistem' }, { t: 'untuk' }, { t: 'seluruh' }, { t: 'tim,' },
  { img: 'devices' }, { t: 'semuanya' }, { t: 'dikerjakan' }, { t: 'dengan' }, { t: 'detail.', em: true },
];

function Word({ piece, i, total, progress }: { piece: Piece; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const end = Math.min(1, start + 1.6 / total);
  const opacity = useTransform(progress, [start, end], [0.14, 1]);
  const y = useTransform(progress, [start, end], [6, 0]);
  const scale = useTransform(progress, [start, end], [0.4, 1]);

  if ('img' in piece) {
    return (
      <motion.span style={{ opacity, scale }} className="mx-[0.12em] inline-flex h-[0.86em] translate-y-[0.08em] items-center overflow-hidden rounded-full align-baseline">
        {piece.img === 'crown' && (
          <span className="grid h-full w-[1.7em] place-items-center rounded-full bg-forest">
            <Image src="/brand/crown.webp" alt="" width={240} height={150} className="h-auto w-[62%]" />
          </span>
        )}
        {piece.img === 'kasira' && (
          <span className="relative block h-full w-[2.3em] overflow-hidden rounded-full bg-white ring-1 ring-line">
            <Image src="/work/kasira1.webp" alt="" fill sizes="160px" className="object-cover object-left-top" />
          </span>
        )}
        {piece.img === 'devices' && (
          <span className="flex h-full items-center gap-[0.12em] rounded-full bg-lime px-[0.3em] text-forest">
            <svg viewBox="0 0 24 24" className="h-[0.5em] w-[0.5em]" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M3 5h13v10H3zM1 18h17M19 8h3v11h-3z" /></svg>
          </span>
        )}
      </motion.span>
    );
  }
  return (
    <motion.span style={{ opacity, y }} className={`inline-block ${piece.em ? 'serif text-leaf' : ''}`}>
      {piece.t}
    </motion.span>
  );
}

function Count({ to, suffix = '', decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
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
      {v.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

const FACTS = [
  { n: 1.5, d: 1, s: ' jt', label: 'Harga paket mulai dari' },
  { n: 5, d: 0, s: ' hari', label: 'Landing page selesai paling cepat' },
  { n: 30, d: 0, s: ' hari', label: 'Garansi perbaikan bug website' },
  { n: 4, d: 0, s: ' layar', label: 'HP, tablet, laptop, dan desktop' },
];

export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.82', 'end 0.45'] });

  return (
    <section className="bg-cream py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <p className="eyebrow mb-8 flex items-center gap-2 text-leaf sm:mb-10">
          <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
          Tentang Queensdev
        </p>
        <div ref={ref}>
          <p className="max-w-[1180px] text-[clamp(30px,5.2vw,74px)] font-semibold leading-[1.08] tracking-[-0.04em] text-ink">
            {PIECES.map((p, i) => (
              <span key={i}>
                <Word piece={p} i={i} total={PIECES.length} progress={scrollYProgress} />{' '}
              </span>
            ))}
          </p>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-line sm:mt-24 lg:grid-cols-4">
          {FACTS.map((f) => (
            <div key={f.label} className="bg-cream p-6 sm:p-8">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="display block whitespace-nowrap text-[clamp(40px,5.4vw,76px)] text-ink">
                  <Count to={f.n} decimals={f.d} suffix={f.s} />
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
