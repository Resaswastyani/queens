'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Ic } from './kit';

/*
 * Panggung untuk demo aplikasi mobile: teks di kiri, ponsel interaktif di tengah,
 * daftar layar di kanan. Di HP ponselnya tetap tampil, diperkecil mengikuti layar.
 */

export type Screen = { id: string; label: string; icon: string };

export function PhoneStage({
  bg,
  ink,
  accent,
  font,
  brand,
  logo,
  kicker,
  title,
  lead,
  points,
  screens,
  active,
  onScreen,
  stores,
  children,
}: {
  bg: string;
  ink: string;
  accent: string;
  font?: string;
  brand: string;
  logo: ReactNode;
  kicker: string;
  title: ReactNode;
  lead: string;
  points: string[];
  screens: Screen[];
  active: string;
  onScreen: (id: string) => void;
  stores?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: bg, color: ink, fontFamily: font }}>
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[28vw] font-black leading-none tracking-[-0.06em] opacity-[0.05]">
        {brand}
      </span>
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-5 pb-32 pt-8 sm:px-10 md:grid-cols-[1fr_auto] lg:min-h-screen lg:grid-cols-[1fr_auto_1fr] lg:gap-12 lg:pb-24">
        {/* kiri: cerita */}
        <div className="max-w-[460px]">
          <div className="flex items-center gap-3">
            {logo}
            <span className="text-[20px] font-bold tracking-[-0.02em]">{brand}</span>
          </div>
          <p className="mt-8 text-[13px] font-semibold uppercase tracking-[0.16em] opacity-60">{kicker}</p>
          <h1 className="mt-3 text-[clamp(34px,4.2vw,58px)] font-bold leading-[1.02] tracking-[-0.035em]">{title}</h1>
          <p className="mt-5 text-[16.5px] leading-relaxed opacity-75">{lead}</p>
          <ul className="mt-7 hidden gap-3 md:grid">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px]">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full" style={{ background: accent, color: bg }}>
                  <Ic n="check" size={13} stroke={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          {stores && (
            <div className="mt-8 hidden items-center gap-3 md:flex">
              {['App Store', 'Google Play'].map((s) => (
                <span key={s} className="flex h-12 items-center gap-2 rounded-2xl px-4 text-[13px] font-semibold ring-1 ring-current/20">
                  <Ic n="download" size={16} />
                  {s}
                </span>
              ))}
              <span className="text-[13px] opacity-60">{stores}</span>
            </div>
          )}
        </div>

        {/* tengah: ponsel */}
        <div className="order-first flex flex-col items-center gap-4 md:order-none">
          <div className="no-scrollbar -mx-5 flex max-w-[100vw] gap-1.5 overflow-x-auto px-5 lg:hidden">
            {screens.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onScreen(s.id)}
                aria-pressed={active === s.id}
                className="flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors"
                style={active === s.id ? { background: ink, color: bg } : { background: 'color-mix(in srgb, currentColor 8%, transparent)' }}
              >
                <Ic n={s.icon} size={15} />
                {s.label}
              </button>
            ))}
          </div>
          <Phone>{children}</Phone>
        </div>

        {/* kanan: daftar layar */}
        <div className="hidden justify-self-end lg:block">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] opacity-60">{screens.length} screens</p>
          <ul className="mt-4 grid gap-2">
            {screens.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => onScreen(s.id)}
                  aria-pressed={active === s.id}
                  className="group flex w-[240px] items-center gap-3 rounded-2xl p-2.5 text-left transition-colors"
                  style={active === s.id ? { background: ink, color: bg } : undefined}
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: active === s.id ? accent : 'color-mix(in srgb, currentColor 8%, transparent)', color: active === s.id ? bg : undefined }}>
                    <Ic n={s.icon} size={18} />
                  </span>
                  <span className="flex-1 text-[15px] font-semibold">{s.label}</span>
                  <span className="text-[12px] tabular-nums opacity-50">0{i + 1}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/*
 * Ukuran iPhone 15 Pro: layar 393 x 852 pt, bingkai 10 pt di setiap sisi (total 413 x 872).
 * Isi aplikasi selalu ditata pada lebar layar asli, lalu seluruh ponsel diperkecil
 * sebagai satu kesatuan, jadi proporsinya tidak pernah berubah di layar mana pun.
 */
const SCREEN_W = 393;
const SCREEN_H = 852;
const BEZEL = 10;
const DEVICE_W = SCREEN_W + BEZEL * 2;
const DEVICE_H = SCREEN_H + BEZEL * 2;

/** Tombol samping iPhone: action button dan volume di kiri, power di kanan. */
const BUTTONS = [
  { side: 'left', top: 120, h: 32 },
  { side: 'left', top: 180, h: 62 },
  { side: 'left', top: 254, h: 62 },
  { side: 'right', top: 214, h: 96 },
] as const;

/** Rangka iPhone dengan Dynamic Island dan home indicator. Ukurannya menyesuaikan layar tanpa mengubah proporsi. */
export function Phone({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / DEVICE_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative shrink-0 w-[min(calc(100vw-48px),clamp(260px,calc((100svh-180px)*0.4736),413px))] md:w-[clamp(280px,calc((100svh-150px)*0.4736),340px)] lg:w-[clamp(300px,calc((100svh-150px)*0.4736),413px)]"
      style={{ aspectRatio: `${DEVICE_W} / ${DEVICE_H}` }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left transition-opacity duration-300"
        style={{ width: DEVICE_W, height: DEVICE_H, transform: `scale(${scale || 1})`, opacity: scale ? 1 : 0 }}
      >
        {BUTTONS.map((btn) => (
          <span
            key={btn.side + btn.top}
            aria-hidden="true"
            className={`absolute w-[4px] bg-gradient-to-b from-[#3b3b3f] via-[#55555a] to-[#3b3b3f] ${btn.side === 'left' ? '-left-[3px] rounded-l-[2px]' : '-right-[3px] rounded-r-[2px]'}`}
            style={{ top: btn.top, height: btn.h }}
          />
        ))}
        <div className="relative h-full w-full rounded-[64px] bg-[#0c0c0e] p-[10px] shadow-[0_60px_120px_-40px_rgba(0,0,0,.55),0_0_0_2px_#2c2c30,inset_0_0_0_1.5px_rgba(255,255,255,.14)]">
          <div className="relative flex h-full flex-col overflow-hidden rounded-[54px] bg-white text-[#111]" style={{ containerType: 'inline-size' }}>
            <div className="pointer-events-none absolute left-1/2 top-[11px] z-50 h-[36px] w-[124px] -translate-x-1/2 rounded-full bg-black" />
            {children}
            <div className="pointer-events-none absolute bottom-[8px] left-1/2 z-50 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-black/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Status bar ponsel; warna mengikuti layar di bawahnya. */
export function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`relative z-40 flex h-[54px] shrink-0 items-end justify-between px-8 pb-[9px] text-[15px] font-semibold ${dark ? 'text-white' : 'text-black'}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={i * 5} y={9 - i * 3} width="3.2" height={3 + i * 3} rx="1" fill="currentColor" />
          ))}
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
          <path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.2 6.6a6.8 6.8 0 0 1 9.6 0l-1.3 1.3a5 5 0 0 0-7 0zM.8 4.2a10.2 10.2 0 0 1 14.4 0l-1.3 1.3a8.4 8.4 0 0 0-11.8 0z" fill="currentColor" />
        </svg>
        <span className="relative h-[12px] w-[25px] rounded-[4px] border border-current/40 p-[1.5px]">
          <span className="block h-full w-[78%] rounded-[2px] bg-current" />
        </span>
      </span>
    </div>
  );
}

/** Area isi yang bisa digulir, dengan transisi antarlayar. */
export function AppBody({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <div className={`no-scrollbar relative flex-1 overflow-y-auto overscroll-contain ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={id} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** Tab bar bawah aplikasi. */
export function TabBar({ items, active, onChange, accent, dark = false, center }: { items: Screen[]; active: string; onChange: (id: string) => void; accent: string; dark?: boolean; center?: ReactNode }) {
  const half = Math.ceil(items.length / 2);
  const render = (s: Screen) => {
    const on = s.id === active;
    return (
      <button key={s.id} type="button" onClick={() => onChange(s.id)} aria-current={on ? 'page' : undefined} className="flex flex-1 flex-col items-center gap-1 py-1 text-[10.5px] font-semibold">
        <span className="grid h-7 place-items-center transition-colors" style={{ color: on ? accent : undefined, opacity: on ? 1 : 0.45 }}>
          <Ic n={s.icon} size={22} stroke={on ? 2.2 : 1.8} />
        </span>
        <span style={{ color: on ? accent : undefined, opacity: on ? 1 : 0.5 }}>{s.label}</span>
      </button>
    );
  };
  return (
    <nav className={`relative z-30 flex shrink-0 items-start px-3 pb-6 pt-2 ${dark ? 'border-t border-white/10 bg-[#0b0b0c] text-white' : 'border-t border-black/[0.06] bg-white/95 text-black backdrop-blur'}`}>
      {center ? (
        <>
          {items.slice(0, half).map(render)}
          <div className="flex flex-1 justify-center">{center}</div>
          {items.slice(half).map(render)}
        </>
      ) : (
        items.map(render)
      )}
    </nav>
  );
}

/** Notifikasi singkat di dalam ponsel. */
export function PhoneToast({ show, children, accent }: { show: boolean; children: ReactNode; accent: string }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute left-3 right-3 top-[58px] z-[60] flex items-center gap-2.5 rounded-2xl bg-[#111]/95 px-4 py-3 text-[13.5px] font-medium text-white shadow-xl backdrop-blur"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
        >
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-black" style={{ background: accent }}>
            <Ic n="check" size={13} stroke={3} />
          </span>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
