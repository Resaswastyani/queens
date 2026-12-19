'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CATEGORY_SHORT, PROJECTS, portfolioHref, type Project } from '@/lib/portfolio';
import { href } from '@/lib/i18n';
import { SITE, waLink } from '@/lib/site';
import { LangSwitch, useLang } from './i18n';
import { Ic } from './kit';

const UI = {
  id: {
    back: 'Portofolio',
    note: 'Karya konsep Queensdev. Nama brand dan data di dalamnya adalah contoh',
    info: 'Tentang proyek',
    make: 'Buat seperti ini',
    features: 'Yang dibangun',
    stack: 'Teknologi',
    next: 'Proyek berikutnya',
    hide: 'Sembunyikan bilah',
    show: 'Tampilkan bilah Queensdev',
    wa: (n: string) => `Halo ${SITE.name}, saya lihat proyek ${n} di portofolio dan ingin dibuatkan yang serupa untuk bisnis saya.`,
  },
  en: {
    back: 'Portfolio',
    note: 'A Queensdev concept project. Brand names and data inside are samples',
    info: 'About this project',
    make: 'Build one like this',
    features: 'What we built',
    stack: 'Stack',
    next: 'Next project',
    hide: 'Hide bar',
    show: 'Show Queensdev bar',
    wa: (n: string) => `Hi ${SITE.name}, I saw the ${n} project in your portfolio and would like something similar for my business.`,
  },
};

/** Bilah melayang di bawah setiap karya: kembali, bahasa, info proyek, dan ajakan WhatsApp. */
export function DemoBar({ project }: { project: Project }) {
  const { lang } = useLang();
  const t = UI[lang];
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="font-sans" style={{ fontFamily: 'var(--font-jakarta), system-ui, sans-serif' }}>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-end justify-center bg-black/45 p-3 backdrop-blur-[2px] sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t.info}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85svh] w-full max-w-[520px] overflow-y-auto rounded-[28px] bg-[#fbfaf7] p-6 text-[#121712] shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#3f6a0d]">
                    {CATEGORY_SHORT[project.category][lang]} · {project.field[lang]} · {project.year}
                  </p>
                  <h2 className="mt-2 text-[26px] font-bold leading-tight tracking-[-0.02em]">{project.name}</h2>
                  <p className="mt-1 text-[15px] font-medium text-[#384037]">{project.title[lang]}</p>
                </div>
                <button type="button" onClick={() => setOpen(false)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black/[0.06] hover:bg-black/10" aria-label="Close">
                  <Ic n="close" size={18} stroke={2.2} />
                </button>
              </div>
              <p className="mt-5 text-[15.5px] leading-relaxed text-[#384037]">{project.summary[lang]}</p>
              <p className="mt-6 text-[13px] font-bold text-[#121712]">{t.features}</p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {project.features[lang].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[14.5px] text-[#384037]">
                    <span className="mt-[3px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#c4e538] text-[#12301f]">
                      <Ic n="check" size={11} stroke={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] font-bold">{t.stack}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="rounded-full border border-black/10 bg-white px-3 py-1 text-[13px] font-medium">
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-6 rounded-2xl bg-black/[0.04] px-4 py-3 text-[13px] leading-relaxed text-[#5b6358]">{t.note}.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={waLink(t.wa(project.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#12301f] px-5 text-[15px] font-semibold text-white hover:bg-[#1c4a31]"
                >
                  {t.make}
                  <Ic n="arrow" size={17} stroke={2} />
                </a>
                <Link
                  href={href(lang, portfolioHref(next.slug))}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-5 text-[15px] font-semibold hover:border-black/30"
                >
                  {t.next}: {next.name}
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[150] flex justify-center p-3 sm:p-4" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
        <AnimatePresence initial={false} mode="wait">
          {hidden ? (
            <motion.button
              key="show"
              type="button"
              onClick={() => setHidden(false)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="pointer-events-auto ml-auto grid h-11 w-11 place-items-center rounded-full bg-[#12301f] text-[#c4e538] shadow-[0_12px_30px_-8px_rgba(0,0,0,.5)] ring-1 ring-white/10"
              aria-label={t.show}
              title={t.show}
            >
              <Ic n="grid" size={18} stroke={2} />
            </motion.button>
          ) : (
            <motion.div
              key="bar"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto flex max-w-full items-center gap-1.5 rounded-full bg-[#0f1a13]/92 p-1.5 text-white shadow-[0_18px_40px_-12px_rgba(0,0,0,.55)] ring-1 ring-white/10 backdrop-blur-md"
            >
              <Link href={href(lang, '/portofolio')} className="flex h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-white/80 hover:bg-white/10 hover:text-white" aria-label={t.back}>
                <Ic n="arrowL" size={16} stroke={2} />
                <span className="hidden sm:inline">{t.back}</span>
              </Link>
              <button type="button" onClick={() => setOpen(true)} className="flex h-10 min-w-0 items-center gap-2 rounded-full px-3 text-left hover:bg-white/10">
                <Ic n="info" size={16} stroke={2} className="text-[#c4e538]" />
                <span className="min-w-0 leading-tight">
                  <span className="block max-w-[120px] truncate text-[13px] font-semibold sm:max-w-[200px]">{project.name}</span>
                  <span className="hidden text-[11px] text-white/50 md:block">{project.field[lang]}</span>
                </span>
              </button>
              <LangSwitch tone="dark" />
              <a
                href={waLink(t.wa(project.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center gap-2 rounded-full bg-[#c4e538] px-4 text-[13px] font-bold text-[#12301f] hover:bg-[#d3ef5a]"
              >
                <span className="hidden sm:inline">{t.make}</span>
                <span className="sm:hidden">{lang === 'id' ? 'Pesan' : 'Order'}</span>
              </a>
              <button type="button" onClick={() => setHidden(true)} className="grid h-10 w-8 place-items-center rounded-full text-white/50 hover:bg-white/10 hover:text-white" aria-label={t.hide} title={t.hide}>
                <Ic n="chevD" size={16} stroke={2} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
