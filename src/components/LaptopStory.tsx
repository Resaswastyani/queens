'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { Laptop, Phone } from './devices';
import {
  CompanyDesktop,
  DashboardDesktop,
  KasiraDesktop,
  LandingDesktop,
  LandingMobile,
  PaidDesktop,
  ShopDesktop,
  ShopMobile,
  WelcomeDesktop,
} from './screens';

const EASE = [0.16, 1, 0.3, 1] as const;

const STAGES: { h: [string, string]; note: string; Screen: React.ComponentType }[] = [
  { h: ['PUNYA IDE', 'BISNIS?'], note: 'Gulir untuk melihat', Screen: WelcomeDesktop },
  { h: ['KAMI BANGUN', 'WEBSITENYA.'], note: 'Desain custom sesuai brand Anda', Screen: WelcomeDesktop },
  { h: ['COMPANY', 'PROFILE.'], note: 'Paket Bisnis mulai Rp 3,5 juta', Screen: CompanyDesktop },
  { h: ['TOKO', 'ONLINE.'], note: 'Paket Commerce mulai Rp 6,5 juta', Screen: ShopDesktop },
  { h: ['TERJUAL.', 'LUNAS.'], note: 'Bayar lewat QRIS, VA, dan dompet digital', Screen: PaidDesktop },
  { h: ['APLIKASI', 'KASIR.'], note: 'Contoh nyata: KASIRA', Screen: KasiraDesktop },
  { h: ['DASHBOARD', 'DAN SISTEM.'], note: 'CRM, HRIS, absensi, dan sistem manajemen', Screen: DashboardDesktop },
  { h: ['WEBSITE ANDA.', 'DI SETIAP LAYAR.'], note: 'Responsif di HP, tablet, laptop, dan desktop', Screen: LandingDesktop },
];

const OPEN_END = 0.08;
const STEP = (1 - OPEN_END) / (STAGES.length - 1);

function stageAt(p: number) {
  if (p < OPEN_END * 0.6) return 0;
  return Math.min(STAGES.length - 1, 1 + Math.floor(Math.max(0, p - OPEN_END) / STEP));
}

export function LaptopStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [idx, setIdx] = useState(0);

  useMotionValueEvent(p, 'change', (v) => {
    const next = stageAt(v);
    setIdx((cur) => (cur === next ? cur : next));
  });

  const lid = useTransform(p, [0, OPEN_END], [-88, 0]);
  const dim = useTransform(p, [OPEN_END * 0.5, OPEN_END], [1, 0]);
  const lift = useTransform(p, [0, OPEN_END], [60, 0]);
  const scale = useTransform(p, [0, OPEN_END, 0.86, 0.95], [0.9, 1, 1, 0.92]);
  const phoneL = useTransform(p, [0.86, 0.95], ['-70vw', '0vw']);
  const phoneR = useTransform(p, [0.88, 0.97], ['70vw', '0vw']);
  const phoneO = useTransform(p, [0.86, 0.92], [0, 1]);
  const bar = useTransform(p, [0, 1], [0, 1]);

  const stage = STAGES[idx];
  const Screen = stage.Screen;

  return (
    <section ref={ref} aria-label="Apa yang bisa kami bangun" className="relative h-[680vh] bg-[#0a0c0a] text-white">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center overflow-hidden pt-[92px] sm:pt-[104px]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-[radial-gradient(60%_60%_at_50%_100%,rgba(196,229,56,.10),transparent_70%)]" />

        {/* judul dua baris: putih lalu abu */}
        <h2 className="relative w-full px-5 text-center" style={{ fontSize: 'clamp(44px, min(13.5vw, 12svh), 138px)' }}>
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

        {/* perangkat */}
        <div className="relative mt-auto flex w-full flex-1 items-center justify-center pb-4">
          <motion.div style={{ y: lift, scale }} className="relative" >
            <div style={{ width: 'min(90vw, 780px, calc((100svh - 330px) * 1.62))' }}>
              <Laptop lidStyle={{ rotateX: lid }}>
                <AnimatePresence initial={false}>
                  <motion.div
                    key={idx === 0 ? 1 : idx}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <Screen />
                  </motion.div>
                </AnimatePresence>
                <motion.div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dim }} />
              </Laptop>
            </div>
            <motion.div style={{ x: phoneL, opacity: phoneO }} className="absolute -left-[9%] bottom-[2%] z-10 w-[21%] -rotate-[6deg]">
              <Phone>
                <LandingMobile />
              </Phone>
            </motion.div>
            <motion.div style={{ x: phoneR, opacity: phoneO }} className="absolute -right-[9%] bottom-[2%] z-10 w-[21%] rotate-[6deg]">
              <Phone>
                <ShopMobile />
              </Phone>
            </motion.div>
          </motion.div>
        </div>

        {/* keterangan dan progres */}
        <div className="relative w-full pb-6 sm:pb-8">
          <div className="container-x flex items-center gap-4 pr-[84px] sm:gap-6 sm:pr-[100px]">
            <span className="tabular text-[12px] font-bold text-white/45">
              {String(idx + 1).padStart(2, '0')} / {String(STAGES.length).padStart(2, '0')}
            </span>
            <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.span className="absolute inset-0 origin-left bg-lime" style={{ scaleX: bar }} />
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="max-w-[52vw] truncate text-right text-[13px] font-medium text-white/70 sm:max-w-none sm:text-[14px]"
              >
                {stage.note}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
