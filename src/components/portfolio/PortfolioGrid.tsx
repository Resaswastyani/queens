'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CATEGORIES, CATEGORY_SHORT, PROJECTS, portfolioHref, shotSrc, type Category } from '@/lib/portfolio';
import { href } from '@/lib/i18n';
import { LangSwitch, useLang } from './i18n';
import { Ic } from './kit';

const COPY = {
  id: {
    label: 'Portofolio',
    title: (
      <>
        20 karya, <span className="hl">bisa dicoba langsung</span>
      </>
    ),
    lead: 'Landing page, sistem, dan aplikasi untuk berbagai bidang usaha. Setiap karya bisa langsung dicoba dan diklik, di HP maupun laptop, dalam bahasa Indonesia dan Inggris.',
    note: 'Karya konsep: nama brand, orang, dan angka di dalamnya adalah contoh.',
    all: 'Semua',
    open: 'Lihat proyek',
    featured: 'Proyek nyata',
    kasiraT: 'KASIRA: aplikasi kasir untuk toko modern',
    kasiraD: 'Studi kasus lengkap aplikasi point of sale yang kami rancang dan bangun dari nol: scan barcode, struk thermal, stok, dan laporan penjualan.',
    kasiraCta: 'Baca studi kasus',
    lang: 'Bahasa',
  },
  en: {
    label: 'Portfolio',
    title: (
      <>
        20 projects, <span className="hl">ready to try</span>
      </>
    ),
    lead: 'Landing pages, systems, and apps for many kinds of business. Every project can be opened and clicked through, on a phone or a laptop, in Indonesian and English.',
    note: 'Concept projects: brand names, people, and figures inside are samples.',
    all: 'All',
    open: 'View project',
    featured: 'Real project',
    kasiraT: 'KASIRA: a point of sale app for modern shops',
    kasiraD: 'A full case study of the point of sale app we designed and built from scratch: barcode scanning, thermal receipts, stock, and sales reports.',
    kasiraCta: 'Read the case study',
    lang: 'Language',
  },
};

export function PortfolioGrid() {
  const { lang } = useLang();
  const t = COPY[lang];
  const [cat, setCat] = useState<'all' | Category>('all');
  const list = PROJECTS.filter((p) => cat === 'all' || p.category === cat);

  return (
    <>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-[760px]">
          <p className="t-label mb-3">{t.label}</p>
          <h1 className="t-h1 text-ink">{t.title}</h1>
          <p className="t-lead mt-5 max-w-[640px]">{t.lead}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[14px] text-muted">{t.lang}</span>
          <LangSwitch tone="light" />
        </div>
      </div>

      {/* proyek nyata */}
      <Link href={href(lang, '/portofolio/kasira')} className="group mt-12 grid overflow-hidden rounded-[28px] bg-forest text-white md:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col p-7 sm:p-10">
          <span className="w-fit rounded-full bg-lime px-3 py-1.5 text-[12.5px] font-semibold text-forest">{t.featured}</span>
          <h2 className="mt-5 text-[clamp(26px,3vw,38px)] font-semibold leading-[1.1] tracking-[-0.02em]">{t.kasiraT}</h2>
          <p className="mt-4 max-w-[460px] text-[16px] leading-relaxed text-white/70">{t.kasiraD}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-semibold text-lime">
            {t.kasiraCta}
            <Ic n="arrowUR" size={17} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
        <div className="relative min-h-[240px] bg-[#0d2418]">
          <Image src="/work/kasira2.webp" alt="Dashboard KASIRA" fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
      </Link>

      {/* filter */}
      <div className="no-scrollbar -mx-5 mt-14 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist">
        {[{ id: 'all' as const, label: { id: t.all, en: t.all } }, ...CATEGORIES].map((c) => {
          const n = c.id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === c.id).length;
          const on = cat === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setCat(c.id)}
              className={`flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold transition-colors ${on ? 'bg-ink text-white' : 'border border-line bg-white text-ink hover:border-ink/30'}`}
            >
              {c.label[lang]}
              <span className={`rounded-full px-2 py-0.5 text-[12px] ${on ? 'bg-white/15' : 'bg-cream'}`}>{n}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li key={p.slug} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }}>
              <Link href={href(lang, portfolioHref(p.slug))} className="group block">
                <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] ring-1 ring-black/5" style={{ background: p.bg }}>
                  <Image
                    src={shotSrc(p.slug, lang)}
                    alt={`${p.name}: ${p.title[lang]}`}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold text-ink backdrop-blur">{CATEGORY_SHORT[p.category][lang]}</span>
                  <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[13px] font-semibold text-white opacity-0 transition-all duration-300 group-hover:opacity-100 sm:translate-y-1 sm:group-hover:translate-y-0">
                    {t.open}
                    <Ic n="arrowUR" size={14} />
                  </span>
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-ink">{p.name}</h3>
                    <p className="mt-1 text-[15px] leading-snug text-muted">{p.title[lang]}</p>
                  </div>
                  <span className="shrink-0 pt-1 text-[13px] text-muted">{p.field[lang]}</span>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      <p className="mt-12 text-[14px] text-muted">{t.note}</p>
    </>
  );
}
