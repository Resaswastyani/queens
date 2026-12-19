'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { Lang } from '@/lib/i18n';
import { content } from '@/lib/site';
import { Icon, PillLink, WhatsAppGlyph, waConsult } from './ui';

const COPY = {
  id: { label: 'Pertanyaan umum', t1: 'Pertanyaan yang', t2: 'sering ditanyakan', more: 'Masih ada pertanyaan?', moreText: 'Tanyakan langsung ke tim kami lewat WhatsApp. Konsultasi gratis, tanpa komitmen.', chat: 'Chat sekarang' },
  en: { label: 'FAQ', t1: 'Frequently', t2: 'asked questions', more: 'Still have questions?', moreText: 'Ask our team directly on WhatsApp. Free consultation, no commitment.', chat: 'Chat now' },
};

export function Faq({ lang = 'id' }: { lang?: Lang }) {
  const c = COPY[lang];
  const FAQ = content(lang).FAQ;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-paper py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="t-label mb-3">
            {c.label}
          </p>
          <h2 className="t-h2">
            {c.t1} <span className="hl">{c.t2}</span>
          </h2>
          <div className="mt-10 rounded-[28px] bg-forest p-7 text-white sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white">
              <WhatsAppGlyph size={24} />
            </span>
            <p className="mt-5 text-[22px] font-semibold tracking-[-0.03em]">{c.more}</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-white/65">{c.moreText}</p>
            <PillLink href={waConsult(undefined, lang)} external tone="lime" className="mt-6">
              {c.chat}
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
