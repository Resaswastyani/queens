'use client';

import { AnimatePresence, motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { langOf } from '@/lib/i18n';
import { Icon, WhatsAppGlyph, waConsult } from './ui';

/** Tombol WhatsApp yang menggantung di kanan bawah, dengan sapaan singkat. */
const T = {
  id: { hi: 'Halo! Ada yang bisa kami bantu?', sub: 'Konsultasi gratis lewat WhatsApp.', close: 'Tutup sapaan' },
  en: { hi: 'Hi! How can we help?', sub: 'Free consultation on WhatsApp.', close: 'Close greeting' },
};

export function WhatsAppFloat() {
  const lang = langOf(usePathname());
  const t = T[lang];
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('qd_wa_tip') === '0') return;
    const show = window.setTimeout(() => setTip(true), 9000);
    const hide = window.setTimeout(() => setTip(false), 21000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  const dismiss = () => {
    setTip(false);
    sessionStorage.setItem('qd_wa_tip', '0');
  };

  return (
    <div className="fixed bottom-4 right-4 z-[55] flex items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {tip && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-2 w-[230px] origin-bottom-right rounded-[20px] rounded-br-md bg-white p-4 pr-9 text-ink shadow-[0_20px_50px_-15px_rgba(0,0,0,.35)]"
          >
            <p className="text-[14px] font-semibold">{t.hi}</p>
            <p className="mt-1 text-[12.5px] leading-snug text-muted">{t.sub}</p>
            <button type="button" onClick={dismiss} aria-label={t.close} className="absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full text-muted hover:bg-cream">
              <Icon name="close" size={13} stroke={2.2} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a
        href={waConsult(undefined, lang)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp Queensdev"
        onClick={dismiss}
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_34px_-8px_rgba(37,211,102,.65)] sm:h-16 sm:w-16"
      >
        <span className="wa-ping absolute inset-0 rounded-full bg-[#25d366]" aria-hidden="true" />
        <WhatsAppGlyph size={30} className="relative" />
      </motion.a>
    </div>
  );
}
