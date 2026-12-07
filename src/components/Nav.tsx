'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';
import { NAV, SITE } from '@/lib/site';
import { Icon, Logo, PillLink, WhatsAppGlyph, waConsult } from './ui';

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 640 && y > prev + 4 && !open);
    if (y < prev - 4) setHidden(false);
  });

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-3 z-50 sm:top-4"
      >
        <div className="container-x">
          <nav
            aria-label="Navigasi utama"
            className={`flex h-[60px] items-center justify-between rounded-full bg-white/95 pl-5 pr-2 backdrop-blur-md transition-shadow duration-500 sm:h-16 sm:pl-6 ${
              scrolled ? 'shadow-[0_10px_40px_-12px_rgba(16,20,15,.25)]' : 'shadow-[0_4px_20px_-12px_rgba(16,20,15,.18)]'
            }`}
          >
            <a href="#top" aria-label={`${SITE.name}, kembali ke atas`} className="shrink-0">
              <Logo priority className="w-[104px] sm:w-[118px]" />
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="rounded-full px-4 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:bg-cream hover:text-ink">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <span className="hidden sm:block">
                <PillLink href={waConsult()} external>
                  Konsultasi gratis
                </PillLink>
              </span>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Buka menu"
                aria-expanded={open}
                className="grid h-11 w-11 place-items-center rounded-full bg-cream text-ink transition-colors hover:bg-[#ece8dc] lg:hidden"
              >
                <Icon name="menu" size={20} stroke={2} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button aria-label="Tutup menu" className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ y: '-104%' }}
              animate={{ y: 0 }}
              exit={{ y: '-104%' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-3 top-3 overflow-hidden rounded-[28px] bg-forest text-white shadow-2xl sm:inset-x-4 sm:top-4"
            >
              <div className="flex h-[60px] items-center justify-between pl-5 pr-2 sm:h-16 sm:pl-6">
                <span className="rounded-full bg-white px-3 py-1.5">
                  <Logo className="w-[92px]" />
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup menu"
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/15"
                >
                  <Icon name="close" size={20} stroke={2} />
                </button>
              </div>
              <ul className="px-5 pb-2 pt-4 sm:px-6">
                {NAV.map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between border-b border-white/10 py-4 text-[26px] font-semibold tracking-[-0.03em]"
                    >
                      {n.label}
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-lime transition-transform duration-500 group-hover:-rotate-45">
                        <Icon name="arrow" size={16} stroke={2} />
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="grid gap-3 p-5 sm:p-6">
                <a
                  href={waConsult()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-14 items-center justify-center gap-2.5 rounded-full bg-lime text-[15px] font-bold text-forest"
                >
                  <WhatsAppGlyph size={20} />
                  Konsultasi gratis
                </a>
                <p className="text-center text-[13px] text-white/55">WhatsApp {SITE.waDisplay}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
