'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { FAQ, SITE } from '@/lib/site';
import { Icon, PillLink, WhatsAppGlyph, waConsult } from './ui';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-paper py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4 flex items-center gap-2 text-leaf">
            <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
            FAQ
          </p>
          <h2 className="text-[clamp(34px,5.4vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Pertanyaan yang <span className="serif font-normal">sering ditanyakan.</span>
          </h2>
          <div className="mt-10 rounded-[28px] bg-forest p-7 text-white sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white">
              <WhatsAppGlyph size={24} />
            </span>
            <p className="mt-5 text-[22px] font-semibold tracking-[-0.03em]">Masih ada pertanyaan?</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-white/65">Tanyakan langsung ke kami lewat WhatsApp di {SITE.waDisplay}. Konsultasi gratis.</p>
            <PillLink href={waConsult()} external tone="lime" className="mt-6">
              Chat sekarang
            </PillLink>
          </div>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left sm:py-7"
                  >
                    <span className="text-[18px] font-semibold tracking-[-0.02em] sm:text-[21px]">{f.q}</span>
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                        isOpen ? 'rotate-45 bg-forest text-lime' : 'bg-cream text-ink'
                      }`}
                    >
                      <Icon name="plus" size={18} stroke={2.2} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-14 text-[15.5px] leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
