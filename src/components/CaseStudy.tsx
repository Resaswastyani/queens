'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Laptop, Phone } from './devices';
import { KasiraDesktop, KasiraMobile } from './screens';
import { Icon, PillLink, waConsult } from './ui';

const KASIRA_URL = 'https://kasirapp-theta.vercel.app/login';

const FEATURES = ['Scan barcode', 'Cetak struk thermal', 'Stok otomatis', 'Laporan penjualan', 'Akses admin dan kasir', 'Nyaman di HP'];

const GALLERY = [
  { src: '/work/kasira3.webp', label: 'Kanvas kasir' },
  { src: '/work/kasira4.webp', label: 'Detail produk' },
  { src: '/work/kasira5.webp', label: 'Keranjang' },
  { src: '/work/kasira6.webp', label: 'Manajemen produk' },
  { src: '/work/kasira8.webp', label: 'Riwayat transaksi' },
  { src: '/work/kasira9.webp', label: 'Struk pembayaran' },
];

export function CaseStudy() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const laptopY = useTransform(scrollYProgress, [0, 1], [60, -40]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [140, -90]);

  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: rowP } = useScroll({ target: rowRef, offset: ['start end', 'end start'] });
  const rowX = useTransform(rowP, [0, 1], ['4%', '-22%']);

  return (
    <section id="portofolio" className="bg-cream pb-24 sm:pb-32">
      <div className="container-x">
        <div ref={ref} className="relative overflow-hidden rounded-[32px] bg-forest text-white sm:rounded-[40px]">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-lime/10 blur-3xl" />
          <div className="relative grid gap-12 p-7 pb-0 sm:p-12 sm:pb-0 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-6 lg:p-16 lg:pr-0">
            <div className="lg:pb-16">
              <p className="eyebrow flex items-center gap-2 text-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                Studi kasus
              </p>
              <h2 className="display mt-6 text-[clamp(64px,10vw,150px)] text-lime">Kasira</h2>
              <p className="mt-4 max-w-md text-[clamp(22px,2.4vw,30px)] font-semibold leading-[1.15] tracking-[-0.03em]">
                Aplikasi kasir untuk toko modern, dari layar kasir sampai laporan.
              </p>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/65">
                KASIRA kami rancang dan bangun dari nol. Kasir bisa melayani lebih cepat, pemilik toko bisa memantau penjualan dan stok dari mana saja.
              </p>
              <ul className="mt-7 flex max-w-lg flex-wrap gap-2">
                {FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3.5 py-2 text-[13px] font-medium text-white/85">
                    <Icon name="check" size={14} stroke={2.4} className="text-lime" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] text-white/45">Dibangun dengan Next.js, TypeScript, dan Tailwind CSS</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <PillLink href={waConsult('aplikasi kasir seperti KASIRA')} external tone="lime">
                  Buat aplikasi seperti ini
                </PillLink>
                <a href={KASIRA_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-[14px] font-semibold text-white">
                  Kunjungi KASIRA
                  <Icon name="arrowUpRight" size={16} stroke={2} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            <div className="relative -mr-7 h-[min(92vw,520px)] sm:-mr-12 sm:h-[560px] lg:mr-0 lg:h-[640px]">
              <motion.div style={{ y: laptopY }} className="absolute left-0 top-[6%] w-[118%] sm:w-[104%] lg:left-[4%] lg:w-[118%]">
                <Laptop shadow={false}>
                  <KasiraDesktop src="/work/kasira2.webp" />
                </Laptop>
              </motion.div>
              <motion.div style={{ y: phoneY }} className="absolute bottom-[-6%] left-[2%] w-[34%] sm:w-[28%] lg:left-[-2%] lg:w-[30%]">
                <Phone>
                  <KasiraMobile />
                </Phone>
              </motion.div>
            </div>
          </div>
        </div>

        <div ref={rowRef} className="mt-6 overflow-hidden sm:mt-8">
          <motion.div style={{ x: rowX }} className="flex w-max gap-4 sm:gap-5">
            {GALLERY.map((g) => (
              <figure key={g.src} className="w-[78vw] max-w-[440px] shrink-0 sm:w-[44vw]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-white ring-1 ring-line">
                  <Image src={g.src} alt={`KASIRA, ${g.label.toLowerCase()}`} fill sizes="(max-width: 640px) 78vw, 440px" className="object-cover object-top" />
                </div>
                <figcaption className="mt-3 flex items-center justify-between text-[13px] font-medium text-muted">
                  {g.label}
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink/40">KASIRA</span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
