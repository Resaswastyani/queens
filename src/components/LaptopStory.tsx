'use client';

import { AnimatePresence, animate, motion, useInView, useMotionValue } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Laptop, Phone } from './devices';
import {
  CompanyDesktop,
  CompanyMobile,
  DashboardDesktop,
  HrisMobile,
  KasiraDesktop,
  KasiraMobile,
  LandingDesktop,
  LandingMobile,
  ShopDesktop,
  ShopMobile,
} from './screens';

const EASE = [0.16, 1, 0.3, 1] as const;
const DURATION = 6; // detik per slide

const STAGES: { tab: string; h: [string, string]; note: string; Screen: React.ComponentType; Mobile: React.ComponentType }[] = [
  { tab: 'Landing Page', h: ['LANDING', 'PAGE.'], note: 'Paket Starter mulai Rp 1,5 juta', Screen: LandingDesktop, Mobile: LandingMobile },
  { tab: 'Company Profile', h: ['COMPANY', 'PROFILE.'], note: 'Paket Bisnis mulai Rp 3,5 juta', Screen: CompanyDesktop, Mobile: CompanyMobile },
  { tab: 'Toko Online', h: ['TOKO', 'ONLINE.'], note: 'Paket Commerce mulai Rp 6,5 juta', Screen: ShopDesktop, Mobile: ShopMobile },
  { tab: 'Aplikasi Kasir', h: ['APLIKASI', 'KASIR.'], note: 'Proyek nyata: KASIRA', Screen: KasiraDesktop, Mobile: KasiraMobile },
  { tab: 'Dashboard & HRIS', h: ['DASHBOARD', 'DAN SISTEM.'], note: 'CRM, HRIS, absensi, dan sistem manajemen', Screen: DashboardDesktop, Mobile: HrisMobile },
];

export function LaptopStory() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [opened, setOpened] = useState(false);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const lid = useMotionValue(-88);

  // buka layar laptop sekali saat section terlihat
  useEffect(() => {
    if (!inView || opened) return;
    const c = animate(lid, 0, { duration: 1.4, ease: EASE, onComplete: () => setOpened(true) });
    return () => c.stop();
  }, [inView, opened, lid]);

  // ganti slide otomatis
  useEffect(() => {
    if (!inView || paused || !opened) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % STAGES.length), DURATION * 1000);
    return () => clearTimeout(t);
  }, [idx, inView, paused, opened]);

  const stage = STAGES[idx];
  const { Screen, Mobile } = stage;
  const running = inView && !paused && opened;

  return (
    <section
      id="karya"
      ref={ref}
      aria-label="Contoh website dan aplikasi yang kami bangun"
      className="relative overflow-hidden bg-[#0a0c0a] pb-14 pt-20 text-white sm:pb-16 sm:pt-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-[radial-gradient(60%_60%_at_50%_100%,rgba(196,229,56,.10),transparent_70%)]" />

      {/* judul dua baris: putih lalu abu */}
      <h2 className="relative w-full px-5 text-center" style={{ fontSize: 'clamp(40px, min(7.5vw, 10svh), 104px)' }}>
        <span className="sr-only">{stage.h.join(' ')}</span>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={idx} className="display block" aria-hidden="true">
            {stage.h.map((line, li) => (
              <span key={li} className="block overflow-hidden pb-[0.02em] pt-[0.05em]">
                <motion.span
                  className={`block ${li === 1 ? 'text-white/35' : ''}`}
                  initial={{ y: '105%' }}
                  animate={{ y: '0%', transition: { duration: 0.8, delay: li * 0.07, ease: EASE } }}
                  exit={{ y: '-105%', transition: { duration: 0.45, delay: li * 0.04, ease: [0.7, 0, 0.84, 0] } }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.span>
        </AnimatePresence>
      </h2>

      {/* tab */}
      <div className="no-scrollbar relative mt-6 flex justify-start gap-2 overflow-x-auto px-5 sm:justify-center" role="tablist" aria-label="Pilih contoh">
        {STAGES.map((s, i) => {
          const active = i === idx;
          return (
            <button
              key={s.tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setIdx(i)}
              className={`relative shrink-0 overflow-hidden rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors duration-300 ${
                active ? 'bg-white/[0.12] text-white' : 'text-white/50 hover:text-white/80'
              }`}
            >
              {s.tab}
              {active && (
                <motion.span
                  key={`${idx}-${running}`}
                  className="absolute bottom-0 left-0 h-[2px] bg-lime"
                  initial={{ width: '0%' }}
                  animate={{ width: running ? '100%' : '0%' }}
                  transition={{ duration: running ? DURATION : 0, ease: 'linear' }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* perangkat */}
      <div className="relative mx-auto mt-8 w-[min(88vw,820px)] sm:mt-10">
        <Laptop lidStyle={{ rotateX: lid }}>
          <AnimatePresence initial={false}>
            <motion.div
              key={idx}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <Screen />
            </motion.div>
          </AnimatePresence>
        </Laptop>
        <div className="absolute -right-[4%] bottom-[-2%] z-10 w-[20%] sm:-right-[7%]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <Phone>
                <Mobile />
              </Phone>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* keterangan */}
      <div className="relative mt-10 text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="text-[14px] font-medium text-white/70"
          >
            {stage.note}
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  );
}
