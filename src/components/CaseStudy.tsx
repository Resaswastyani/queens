'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Laptop, Phone } from './devices';
import { KasiraDesktop, KasiraMobile } from './screens';
import { href, type Lang } from '@/lib/i18n';
import { Icon, PillLink, waConsult } from './ui';

type Shot = { src: string; label: string };

const COPY = {
  id: {
    features: ['Scan barcode', 'Cetak struk thermal', 'Stok otomatis', 'Laporan penjualan', 'Akses admin dan kasir', 'Nyaman di HP'],
    gallery: ['Kanvas kasir', 'Detail produk', 'Keranjang', 'Manajemen produk', 'Riwayat transaksi', 'Struk pembayaran'],
    main: 'Tampilan utama',
    dialog: 'Preview aplikasi KASIRA',
    close: 'Tutup preview',
    prev: 'Tampilan sebelumnya',
    next: 'Tampilan berikutnya',
    label: 'Portofolio: proyek nyata',
    lead: 'Aplikasi kasir untuk toko modern, dari layar kasir sampai laporan.',
    text: 'KASIRA kami rancang dan bangun dari nol. Kasir bisa melayani lebih cepat, pemilik toko bisa memantau penjualan dan stok dari mana saja.',
    stack: 'Dibangun dengan Next.js, TypeScript, dan Tailwind CSS',
    topic: 'aplikasi kasir seperti KASIRA',
    cta: 'Buat aplikasi seperti ini',
    preview: 'Lihat preview KASIRA',
    study: 'Baca studi kasus',
    more: 'Lihat 20 portofolio lainnya',
    see: (l: string) => `Lihat preview ${l}`,
  },
  en: {
    features: ['Barcode scan', 'Thermal receipt printing', 'Automatic stock', 'Sales reports', 'Admin and cashier access', 'Works well on phones'],
    gallery: ['Cashier canvas', 'Product detail', 'Cart', 'Product management', 'Transaction history', 'Payment receipt'],
    main: 'Main screen',
    dialog: 'KASIRA app preview',
    close: 'Close preview',
    prev: 'Previous screen',
    next: 'Next screen',
    label: 'Portfolio: a real project',
    lead: 'A point-of-sale app for modern shops, from the cashier screen to the reports.',
    text: 'We designed and built KASIRA from scratch. Cashiers serve customers faster, and owners can track sales and stock from anywhere.',
    stack: 'Built with Next.js, TypeScript, and Tailwind CSS',
    topic: 'a point-of-sale app like KASIRA',
    cta: 'Build an app like this',
    preview: 'Preview KASIRA',
    study: 'Read the case study',
    more: 'See 20 more portfolio projects',
    see: (l: string) => `Preview ${l}`,
  },
};

const GALLERY_SRC = ['/work/kasira3.webp', '/work/kasira4.webp', '/work/kasira5.webp', '/work/kasira6.webp', '/work/kasira8.webp', '/work/kasira9.webp'];

function shots(lang: Lang) {
  const gallery: Shot[] = GALLERY_SRC.map((src, i) => ({ src, label: COPY[lang].gallery[i] }));
  return { gallery, preview: [{ src: '/work/kasira2.webp', label: COPY[lang].main }, ...gallery] };
}

const PV = { maxWidth: 'min(64rem, calc((100svh - 240px) * 1.5))' };


/** Jendela preview tampilan KASIRA (tanpa membuka aplikasi aslinya). */
function Preview({ start, onClose, lang }: { start: number; onClose: () => void; lang: Lang }) {
  const PREVIEW = shots(lang).preview;
  const c = COPY[lang];
  const total = PREVIEW.length;
  const [i, setI] = useState(start);
  const go = useCallback((d: number) => setI((v) => (v + d + total) % total), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [go, onClose]);

  const item = PREVIEW[i];
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#050705]/90 p-4 backdrop-blur-sm sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={c.dialog}
    >
      <div className="flex w-full items-center justify-between pb-4 text-white" style={PV} onClick={(e) => e.stopPropagation()}>
        <p className="text-[14px] font-semibold">
          <span className="text-lime">KASIRA</span> · {item.label}
          <span className="ml-3 tabular text-white/40">
            {i + 1} / {PREVIEW.length}
          </span>
        </p>
        <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20" aria-label={c.close}>
          <Icon name="close" size={18} stroke={2.2} />
        </button>
      </div>

      <div className="relative w-full" style={PV} onClick={(e) => e.stopPropagation()}>
        <div className="overflow-hidden rounded-[14px] bg-white shadow-[0_40px_120px_-30px_rgba(0,0,0,.8)] ring-1 ring-white/10">
          <div className="flex h-8 items-center gap-1.5 bg-[#eceee8] px-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="mx-auto rounded-md bg-white px-10 py-0.5 text-[11px] text-black/45">kasira · preview</span>
          </div>
          <div className="relative aspect-[16/10]">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div key={item.src} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <Image src={item.src} alt={`KASIRA, ${item.label.toLowerCase()}`} fill sizes="(max-width: 1024px) 95vw, 1024px" className="object-cover object-top" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <button
          type="button"
          onClick={() => go(-1)}
          className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-forest text-lime shadow-lg sm:-left-5"
          aria-label={c.prev}
        >
          <Icon name="arrow" size={18} stroke={2.2} className="rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-forest text-lime shadow-lg sm:-right-5"
          aria-label={c.next}
        >
          <Icon name="arrow" size={18} stroke={2.2} />
        </button>
      </div>

      <div className="no-scrollbar mt-5 flex w-full gap-2 overflow-x-auto" style={PV} onClick={(e) => e.stopPropagation()}>
        {PREVIEW.map((p, n) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setI(n)}
            className={`relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-lg ring-2 transition ${n === i ? 'ring-lime' : 'opacity-50 ring-transparent hover:opacity-80'}`}
            aria-label={p.label}
          >
            <Image src={p.src} alt="" fill sizes="96px" className="object-cover object-top" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export function CaseStudy({ lang = 'id' }: { lang?: Lang }) {
  const c = COPY[lang];
  const GALLERY = shots(lang).gallery;
  const [preview, setPreview] = useState<number | null>(null);

  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: rowP } = useScroll({ target: rowRef, offset: ['start end', 'end start'] });
  const rowX = useTransform(rowP, [0, 1], ['4%', '-22%']);

  return (
    <section id="portofolio" className="bg-cream pb-24 sm:pb-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[32px] bg-forest text-white sm:rounded-[40px]">
          <div className="relative grid gap-12 p-7 pb-0 sm:p-12 sm:pb-0 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-6 lg:p-16 lg:pr-0">
            <div className="lg:pb-16">
              <p className="t-label !text-lime">{c.label}</p>
              <h2 className="display mt-6 text-[clamp(64px,10vw,150px)] text-lime">Kasira</h2>
              <p className="mt-4 max-w-md text-[clamp(22px,2.4vw,30px)] font-semibold leading-[1.15] tracking-[-0.03em]">
                {c.lead}
              </p>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/65">
                {c.text}
              </p>
              <ul className="mt-7 flex max-w-lg flex-wrap gap-2">
                {c.features.map((f) => (
                  <li key={f} className="flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3.5 py-2 text-[13px] font-medium text-white/85">
                    <Icon name="check" size={14} stroke={2.4} className="text-lime" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] text-white/45">{c.stack}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <PillLink href={waConsult(c.topic, lang)} external tone="lime">
                  {c.cta}
                </PillLink>
                <button type="button" onClick={() => setPreview(0)} className="group inline-flex items-center gap-2 text-[14px] font-semibold text-white">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                    </svg>
                  </span>
                  {c.preview}
                </button>
                <Link href={href(lang, '/portofolio/kasira')} className="text-[14px] font-semibold text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime">
                  {c.study}
                </Link>
                <Link href={href(lang, '/portofolio')} className="text-[14px] font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  {c.more}
                </Link>
              </div>
            </div>

            <div className="relative -mr-7 h-[min(92vw,520px)] sm:-mr-12 sm:h-[560px] lg:mr-0 lg:h-[640px]">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 top-[6%] w-[118%] sm:w-[104%] lg:left-[4%] lg:w-[118%]"
              >
                <Laptop shadow={false}>
                  <KasiraDesktop src="/work/kasira2.webp" />
                </Laptop>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-[2%] left-[2%] w-[34%] sm:w-[28%] lg:left-[-2%] lg:w-[30%]"
              >
                <Phone>
                  <KasiraMobile />
                </Phone>
              </motion.div>
            </div>
          </div>
        </div>

        {/* galeri bergeser mengikuti scroll */}
        <div ref={rowRef} className="mt-6 overflow-hidden sm:mt-8">
          <motion.div style={{ x: rowX }} className="flex w-max gap-4 sm:gap-5">
            {GALLERY.map((g, n) => (
              <figure key={g.src} className="w-[78vw] max-w-[440px] shrink-0 sm:w-[44vw]">
                <button
                  type="button"
                  onClick={() => setPreview(n + 1)}
                  className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-white ring-1 ring-line"
                  aria-label={c.see(g.label)}
                >
                  <Image
                    src={g.src}
                    alt={`KASIRA, ${g.label.toLowerCase()}`}
                    fill
                    sizes="(max-width: 640px) 78vw, 440px"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="mt-3 flex items-center justify-between text-[13px] font-medium text-muted">
                  {g.label}
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink/40">KASIRA</span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>{preview !== null && <Preview start={preview} onClose={() => setPreview(null)} lang={lang} />}</AnimatePresence>
    </section>
  );
}
