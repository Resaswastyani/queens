'use client';

import { AnimatePresence, motion, useAnimationFrame, useMotionValue, type MotionValue } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/i18n';
import { content, type Slide } from '@/lib/site';
import { Laptop, Phone } from './devices';
import { SCREENS } from './screens';
import { Icon, PillLink, waConsult } from './ui';

const DURATION = 6500;
const EASE = [0.16, 1, 0.3, 1] as const;

const COPY = {
  id: {
    labels: { landing: 'Landing Page', company: 'Company Profile', shop: 'Toko Online', kasir: 'Aplikasi Kasir', hris: 'HRIS & Absensi', dashboard: 'Dashboard & CRM' } as Record<string, string>,
    chips: {
      landing: ['Tombol WhatsApp', 'Cepat dibuka'],
      company: ['Panel admin', 'SEO on page'],
      shop: ['QRIS dan transfer', 'Cek ongkir'],
      kasir: ['Scan barcode', 'Cetak struk'],
      hris: ['Absen lokasi', 'Slip gaji'],
      dashboard: ['Laporan langsung', 'Export Excel'],
    } as Record<string, [string, string]>,
    h1: 'Jasa pembuatan website dan aplikasi',
    consult: 'Konsultasi gratis',
    from: 'mulai',
    plan: 'paket',
    fromBadge: (b: string) => `Mulai ${b}`,
    seePlans: 'Lihat paket',
    region: 'Layanan Queensdev',
    pick: 'Pilih layanan',
    prev: 'Slide sebelumnya',
    next: 'Slide berikutnya',
    live: (i: number, n: number, l: string) => `Slide ${i} dari ${n}: ${l}`,
  },
  en: {
    labels: { landing: 'Landing Page', company: 'Company Profile', shop: 'Online Store', kasir: 'Point of Sale', hris: 'HRIS & Attendance', dashboard: 'Dashboard & CRM' } as Record<string, string>,
    chips: {
      landing: ['WhatsApp button', 'Loads fast'],
      company: ['Admin panel', 'On-page SEO'],
      shop: ['QRIS and transfer', 'Shipping rates'],
      kasir: ['Barcode scan', 'Print receipts'],
      hris: ['Location check-in', 'Payslips'],
      dashboard: ['Live reports', 'Excel export'],
    } as Record<string, [string, string]>,
    h1: 'Website and app development',
    consult: 'Free consultation',
    from: 'from',
    plan: 'plan',
    fromBadge: (b: string) => `From ${b}`,
    seePlans: 'See plans',
    region: 'Queensdev services',
    pick: 'Choose a service',
    prev: 'Previous slide',
    next: 'Next slide',
    live: (i: number, n: number, l: string) => `Slide ${i} of ${n}: ${l}`,
  },
};

function isDark(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}

/* Lebar tiap huruf Anton dalam em (diukur di browser), untuk menghitung lebar kata raksasa. */
const ANTON: Record<string, number> = {
  A: 0.475, B: 0.469, C: 0.464, D: 0.483, E: 0.402, F: 0.389, G: 0.475, H: 0.489, I: 0.217, J: 0.456, K: 0.462, L: 0.387, M: 0.736,
  N: 0.488, O: 0.476, P: 0.462, Q: 0.484, R: 0.467, S: 0.451, T: 0.386, U: 0.464, V: 0.459, W: 0.702, X: 0.474, Y: 0.436, Z: 0.4,
  '&': 0.51, ' ': 0.224, '.': 0.219,
};
const wordEm = (w: string) => [...w.toUpperCase()].reduce((sum, ch) => sum + (ANTON[ch] ?? 0.48), 0);

/* Kata raksasa: tiap huruf naik dari balik garis. */
function GiantWord({ text, align }: { text: string; align: 'left' | 'right' }) {
  return (
    <span className={`display flex overflow-hidden pb-[0.02em] pt-[0.06em] ${align === 'right' ? 'justify-end' : ''}`} aria-hidden="true">
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          initial={{ y: '110%' }}
          animate={{ y: '0%', transition: { duration: 0.9, delay: 0.05 + i * 0.035, ease: EASE } }}
          exit={{ y: '-110%', transition: { duration: 0.55, delay: i * 0.02, ease: [0.7, 0, 0.84, 0] } }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function Device({ slide }: { slide: Slide }) {
  const screen = SCREENS[slide.screen as keyof typeof SCREENS];
  const Desk = screen.desktop;
  const Mob = screen.mobile;
  if (slide.device === 'phone') {
    return (
      <Phone className="w-[clamp(150px,40vw,210px)] sm:w-[200px] xl:w-[clamp(200px,15.5vw,250px)]">
        <Mob />
      </Phone>
    );
  }
  if (slide.device === 'duo') {
    return (
      <div className="relative w-[min(78vw,520px)] sm:w-[min(66vw,560px)] xl:w-[clamp(480px,40vw,700px)]">
        <Laptop>
          <Desk />
        </Laptop>
        <Phone className="absolute -bottom-[8%] -right-[6%] w-[23%]">
          <Mob />
        </Phone>
      </div>
    );
  }
  return (
    <Laptop className="w-[min(84vw,540px)] sm:w-[min(70vw,580px)] xl:w-[clamp(500px,42vw,720px)]">
      <Desk />
    </Laptop>
  );
}

/* Cincin orbit: bagian belakang di balik perangkat, bagian depan di atasnya. */
const ORBIT = 'M30,300 a470,140 0 1,0 940,0 a470,140 0 1,0 -940,0';
function Orbit({ front, accent }: { front?: boolean; accent: string }) {
  const id = front ? 'orbit-front' : 'orbit-back';
  return (
    <svg
      viewBox="0 0 1000 600"
      className={`pointer-events-none absolute left-1/2 top-1/2 w-[min(118vw,780px)] -translate-x-1/2 -translate-y-1/2 overflow-visible xl:w-[min(54vw,820px)] ${front ? 'z-20' : 'z-0'}`}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={id}>
          <rect x="-200" y={front ? 300 : -200} width="1400" height={front ? 500 : 500} />
        </clipPath>
      </defs>
      <g transform="rotate(-11 500 300)">
        <g clipPath={`url(#${id})`}>
          <path d={ORBIT} fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
          <ellipse cx="500" cy="300" rx="430" ry="118" fill="none" stroke="currentColor" strokeOpacity=".16" strokeWidth="1.2" strokeDasharray="3 9" vectorEffect="non-scaling-stroke" />
          <circle r="9" style={{ fill: accent, transition: 'fill .9s' }}>
            <animateMotion dur="11s" repeatCount="indefinite" path={ORBIT} />
          </circle>
        </g>
      </g>
    </svg>
  );
}

function Segment({ active, done, progress }: { active: boolean; done: boolean; progress: MotionValue<number> }) {
  return (
    <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-current/20">
      <motion.span className="absolute inset-0 origin-left rounded-full bg-current" style={{ scaleX: active ? progress : done ? 1 : 0 }} />
    </span>
  );
}

export function Hero({ lang = 'id' }: { lang?: Lang }) {
  const c = COPY[lang];
  const SLIDES = content(lang).SLIDES;
  const LABELS = c.labels;
  const CHIPS = c.chips;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [running, setRunning] = useState(true);
  const progress = useMotionValue(0);
  const ref = useRef<HTMLElement>(null);
  const slide = SLIDES[index];
  const n = SLIDES.length;
  const dark = isDark(slide.bg);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i + d + n) % n);
      progress.set(0);
    },
    [n, progress],
  );

  const select = (i: number) => {
    if (i === index) return;
    setDir(i > index ? 1 : -1);
    setIndex(i);
    progress.set(0);
  };

  useAnimationFrame((_, delta) => {
    if (!running) return;
    const p = progress.get() + Math.min(delta, 64) / DURATION;
    if (p >= 1) go(1);
    else progress.set(p);
  });

  // Jeda saat hero tidak terlihat atau tab disembunyikan.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let inView = true;
    const sync = () => setRunning(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener('visibilitychange', sync);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };

  const chips = CHIPS[slide.id];
  // Ukuran kata raksasa mengikuti lebar kata terpanjang di slide, supaya selalu proporsional dengan layar.
  const giant = { '--em': Math.max(wordEm(slide.words[0]), wordEm(slide.words[1])).toFixed(3) } as React.CSSProperties;

  return (
    <motion.section
      id="top"
      ref={ref}
      aria-roledescription="carousel"
      aria-label={c.region}
      onKeyDown={onKey}
      animate={{ backgroundColor: slide.bg, color: slide.ink }}
      initial={false}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative overflow-hidden"
      style={{ backgroundColor: SLIDES[0].bg, color: SLIDES[0].ink }}
    >
      {/* butiran halus agar warna tidak terasa datar */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_45%,rgba(255,255,255,.22),transparent_60%)]" />

      <div className="container-x relative flex min-h-[100svh] flex-col pb-5 pt-[92px] sm:pb-7 sm:pt-[104px] xl:min-h-[max(100svh,760px)] xl:pt-[112px]">
        <div className="relative flex flex-1 flex-col xl:block">
          {/* panggung visual */}
          <div className="relative h-[clamp(330px,52svh,560px)] [container-type:inline-size] sm:h-[clamp(420px,54svh,620px)] xl:absolute xl:inset-0 xl:h-auto">
            <motion.div className="absolute inset-0" animate={{ color: slide.accent }} transition={{ duration: 0.9 }} initial={false}>
              <div className="absolute left-0 top-0 w-full xl:top-[1%]">
                <AnimatePresence initial={false}>
                  <div key={slide.id} className="giant absolute left-0 top-0" style={giant}>
                    <GiantWord text={slide.words[0]} align="left" />
                  </div>
                </AnimatePresence>
              </div>
              <div className="absolute bottom-0 right-0 w-full xl:bottom-[1%]">
                <AnimatePresence initial={false}>
                  <div key={slide.id} className="giant absolute bottom-0 right-0" style={giant}>
                    <GiantWord text={slide.words[1]} align="right" />
                  </div>
                </AnimatePresence>
              </div>
            </motion.div>

            <Orbit accent={slide.accent} />

            <div className="absolute inset-0 z-10 grid place-items-center">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div
                  key={slide.id}
                  custom={dir}
                  variants={{
                    enter: (d: number) => ({ opacity: 0, y: 70, scale: 0.86, rotate: d * 7 }),
                    center: { opacity: 1, y: 0, scale: 1, rotate: 0 },
                    exit: (d: number) => ({ opacity: 0, y: -50, scale: 0.9, rotate: d * -7 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 1, ease: EASE }}
                  className="relative"
                >
                  <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }} className="relative">
                    <Device slide={slide} />
                    {chips.map((c, i) => (
                      <motion.span
                        key={c}
                        initial={{ opacity: 0, scale: 0.6, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: 0.55 + i * 0.15, duration: 0.7, ease: EASE }}
                        className={`absolute z-30 hidden items-center gap-2 whitespace-nowrap rounded-full bg-white py-1.5 pl-1.5 pr-3.5 text-[12.5px] font-semibold text-ink shadow-[0_12px_30px_-10px_rgba(0,0,0,.35)] sm:flex ${
                          i === 0 ? '-left-[10%] top-[14%]' : '-right-[8%] bottom-[24%]'
                        }`}
                      >
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-forest text-lime">
                          <Icon name="check" size={13} stroke={2.6} />
                        </span>
                        {c}
                      </motion.span>
                    ))}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            <Orbit front accent={slide.accent} />

            {/* lencana harga */}
            <div className="absolute right-[2%] top-[49%] z-30 hidden xl:block">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={slide.id}
                  initial={{ scale: 0.4, opacity: 0, rotate: -40 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.4, opacity: 0, rotate: 40 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="relative grid h-[128px] w-[128px] place-items-center rounded-full border border-current/25 text-center"
                >
                  <svg viewBox="0 0 128 128" className="absolute inset-0 animate-[orbit-spin_18s_linear_infinite]" aria-hidden="true">
                    <defs>
                      <path id="badge-ring" d="M64,64 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
                    </defs>
                    <text className="fill-current text-[9.5px] font-bold uppercase tracking-[0.32em]" opacity=".6">
                      <textPath href="#badge-ring">queensdev • website • aplikasi •</textPath>
                    </text>
                  </svg>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] opacity-60">{slide.badge.startsWith('Rp') ? c.from : c.plan}</span>
                    <span className="display block text-[25px] leading-none">{slide.badge}</span>
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* teks */}
          <div className="relative z-30 mt-5 grid gap-5 sm:mt-6 md:grid-cols-[1fr_1fr] md:items-end md:gap-10 xl:absolute xl:left-0 xl:top-[43%] xl:mt-0 xl:block xl:w-[min(25vw,340px)]">
            <div>
              <h1 className="eyebrow flex items-center gap-2 opacity-70">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {c.h1}
              </h1>
              <div className="relative mt-3 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={slide.id}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="text-[clamp(26px,6.6vw,34px)] font-bold leading-[1.06] tracking-[-0.035em] xl:text-[clamp(26px,2.2vw,34px)]"
                  >
                    {slide.title[0]}
                    <br />
                    {slide.title[1]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
            <div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={slide.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 0.75, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
                  className="min-h-[72px] text-[15px] leading-relaxed xl:mt-4"
                >
                  {slide.text}
                </motion.p>
              </AnimatePresence>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <PillLink href={waConsult(LABELS[slide.id], lang)} external tone={dark ? 'lime' : 'dark'}>
                  {c.consult}
                </PillLink>
                <a href="#harga" className="group inline-flex items-center gap-2 text-[14px] font-semibold">
                  <span className="xl:hidden">{slide.badge.startsWith('Rp') ? c.fromBadge(slide.badge) : c.seePlans}</span>
                  <span className="hidden xl:inline">{c.seePlans}</span>
                  <Icon name="arrowUpRight" size={16} stroke={2} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* daftar slide vertikal */}
          <ol className="absolute right-0 top-[4%] z-30 hidden w-[190px] xl:block" aria-label={c.pick}>
            {SLIDES.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => select(i)}
                  aria-current={i === index}
                  className={`flex w-full items-baseline gap-3 py-1.5 text-left text-[14px] font-semibold transition-opacity duration-300 ${i === index ? 'opacity-100' : 'opacity-45 hover:opacity-80'}`}
                >
                  <span className="tabular w-6 text-[11px] font-bold">{String(i + 1).padStart(2, '0')}</span>
                  <span>{LABELS[s.id]}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* kontrol */}
        <div className="relative z-30 mt-6 flex items-center gap-4 pr-[68px] sm:gap-6 sm:pr-[76px] xl:mt-4 xl:pr-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={c.prev}
              className="grid h-11 w-11 place-items-center rounded-full border border-current/25 transition-colors hover:bg-current/10"
            >
              <Icon name="arrow" size={17} stroke={2} className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={c.next}
              className="grid h-11 w-11 place-items-center rounded-full border border-current/25 transition-colors hover:bg-current/10"
            >
              <Icon name="arrow" size={17} stroke={2} />
            </button>
          </div>
          <span className="tabular text-[13px] font-bold">
            {String(index + 1).padStart(2, '0')}
            <span className="opacity-45"> / {String(n).padStart(2, '0')}</span>
          </span>
          <div className="flex flex-1 gap-1.5">
            {SLIDES.map((s, i) => (
              <Segment key={s.id} active={i === index} done={i < index} progress={progress} />
            ))}
          </div>
          <span className="sr-only" aria-live="polite">
            {c.live(index + 1, n, LABELS[slide.id])}
          </span>
        </div>
      </div>
    </motion.section>
  );
}
