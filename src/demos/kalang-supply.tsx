'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLang } from '@/components/portfolio/i18n';
import { Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { F } from './fonts';

/* Demo: toko online streetwear di Bandung. Brand, produk, dan harga ilustrasi. */

const RED = '#e3241b';
type Cat = 'tops' | 'outer' | 'bottoms' | 'acc';
type Item = { id: string; n: string; cat: Cat; p: number; k: PhotoKey; color: { id: string; en: string }; sold?: boolean; isNew?: boolean };

const ITEMS: Item[] = [
  { id: 'KS-014', n: 'Heavy Tee 260', cat: 'tops', p: 289000, k: 'teeWhite', color: { id: 'Putih tulang', en: 'Bone white' }, isNew: true },
  { id: 'KS-015', n: 'Hand Sign Tee', cat: 'tops', p: 319000, k: 'teeBlack', color: { id: 'Hitam', en: 'Black' } },
  { id: 'KS-021', n: 'Field Hoodie', cat: 'outer', p: 649000, k: 'hoodie', color: { id: 'Abu muda', en: 'Heather grey' }, isNew: true },
  { id: 'KS-022', n: 'Flight Jacket', cat: 'outer', p: 899000, k: 'bomber', color: { id: 'Bata', en: 'Brick' } },
  { id: 'KS-030', n: 'Track Set', cat: 'bottoms', p: 759000, k: 'yellowSuit', color: { id: 'Kuning mustard', en: 'Mustard' }, sold: true },
  { id: 'KS-031', n: 'Stripe Trouser', cat: 'bottoms', p: 559000, k: 'stripePants', color: { id: 'Hitam/putih', en: 'Black/white' } },
  { id: 'KS-040', n: 'Round Frame 02', cat: 'acc', p: 389000, k: 'roundShades', color: { id: 'Emas', en: 'Gold' } },
  { id: 'KS-041', n: 'Loose Knit', cat: 'tops', p: 469000, k: 'knit', color: { id: 'Krem', en: 'Cream' }, isNew: true },
];
const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

const C = {
  id: {
    nav: ['Baru', 'Arsip', 'Lookbook', 'Toko'],
    bag: 'Tas',
    drop: 'Drop 07 · "Kota Hujan"',
    h1: 'Dibuat di Bandung. Dipakai di mana saja.',
    in: 'Rilis dalam',
    units: ['hari', 'jam', 'mnt', 'dtk'],
    remind: 'Ingatkan saya',
    reminded: 'Pengingat aktif',
    filters: { all: 'Semua', tops: 'Atasan', outer: 'Jaket', bottoms: 'Bawahan', acc: 'Aksesori' },
    shop: 'Koleksi',
    sold: 'Habis',
    fresh: 'Baru',
    size: 'Ukuran',
    guide: 'Panduan ukuran',
    add: 'Tambah ke tas',
    added: 'Masuk ke tas',
    soldOut: 'Stok habis',
    details: ['Katun combed 24s, 260 gsm', 'Dijahit di Bandung', 'Potongan boxy, turun 1 ukuran untuk pas badan'],
    ship: 'Gratis ongkir Pulau Jawa di atas Rp 500.000',
    lookLabel: 'Lookbook',
    lookTitle: 'Kota Hujan, musim 07',
    storeTitle: 'Toko fisik',
    store: 'Jl. Trunojoyo No. 31, Bandung · Setiap hari 11.00 – 22.00',
    news: 'Masuk daftar rilis. Kami kirim kabar satu jam sebelum drop dibuka.',
    email: 'Email kamu',
    join: 'Daftar',
    joined: 'Terdaftar',
    bagTitle: 'Tas belanja',
    empty: 'Tas masih kosong.',
    checkout: 'Checkout',
    subtotal: 'Subtotal',
    remove: 'Hapus',
  },
  en: {
    nav: ['New', 'Archive', 'Lookbook', 'Store'],
    bag: 'Bag',
    drop: 'Drop 07 · "Rain City"',
    h1: 'Made in Bandung. Worn anywhere.',
    in: 'Drops in',
    units: ['days', 'hrs', 'min', 'sec'],
    remind: 'Remind me',
    reminded: 'Reminder set',
    filters: { all: 'All', tops: 'Tops', outer: 'Outerwear', bottoms: 'Bottoms', acc: 'Accessories' },
    shop: 'Collection',
    sold: 'Sold out',
    fresh: 'New',
    size: 'Size',
    guide: 'Size guide',
    add: 'Add to bag',
    added: 'Added to bag',
    soldOut: 'Sold out',
    details: ['24s combed cotton, 260 gsm', 'Sewn in Bandung', 'Boxy cut, size down for a closer fit'],
    ship: 'Free shipping across Java over IDR 500,000',
    lookLabel: 'Lookbook',
    lookTitle: 'Rain City, season 07',
    storeTitle: 'Flagship store',
    store: 'Jl. Trunojoyo No. 31, Bandung · Daily 11am – 10pm',
    news: 'Join the drop list. We email you one hour before a drop opens.',
    email: 'Your email',
    join: 'Join',
    joined: 'Joined',
    bagTitle: 'Your bag',
    empty: 'Your bag is empty.',
    checkout: 'Checkout',
    subtotal: 'Subtotal',
    remove: 'Remove',
  },
};

export default function KalangSupply() {
  const { lang } = useLang();
  const t = C[lang];
  const [f, setF] = useState<'all' | Cat>('all');
  const [open, setOpen] = useState<Item | null>(null);
  const [size, setSize] = useState('L');
  const [bag, setBag] = useState<{ item: Item; size: string }[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [remind, setRemind] = useState(false);
  const [joined, setJoined] = useState(false);
  const [left, setLeft] = useState(2 * 86400 + 7 * 3600 + 41 * 60 + 18);
  const wide = { fontVariationSettings: '"wdth" 125' };
  const narrow = { fontVariationSettings: '"wdth" 62' };

  useEffect(() => {
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const lock = open || bagOpen;
    document.body.style.overflow = lock ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, bagOpen]);

  const parts = [Math.floor(left / 86400), Math.floor((left % 86400) / 3600), Math.floor((left % 3600) / 60), left % 60];
  const list = ITEMS.filter((i) => f === 'all' || i.cat === f);
  const total = bag.reduce((s, b) => s + b.item.p, 0);

  return (
    <div className="min-h-screen bg-[#e4e4e2] text-[#111]" style={{ fontFamily: F.archivo }}>
      <header className="sticky top-0 z-40 bg-[#e4e4e2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 py-3.5 sm:px-8">
          <span className="text-[22px] font-black uppercase leading-none tracking-[-0.02em]" style={wide}>
            Kalang<span style={{ color: RED }}>/</span>
          </span>
          <nav className="hidden gap-7 text-[13px] font-semibold uppercase tracking-[0.08em] md:flex">
            {t.nav.map((n) => (
              <a key={n} href="#" className="hover:text-[#e3241b]">
                {n}
              </a>
            ))}
          </nav>
          <button type="button" onClick={() => setBagOpen(true)} className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em]">
            {t.bag}
            <span className="grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[12px] text-white" style={{ background: bag.length ? RED : '#111' }}>
              {bag.length}
            </span>
          </button>
        </div>
      </header>

      {/* ---------- hero: drop ---------- */}
      <section className="relative mx-auto max-w-[1500px] overflow-hidden px-4 pb-14 pt-6 sm:px-8">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em]" style={{ color: RED }}>
          {t.drop}
        </p>
        <h1 className="mt-3 text-[clamp(56px,13.5vw,230px)] font-black uppercase leading-[0.8] tracking-[-0.04em]" style={narrow}>
          {t.h1}
        </h1>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {(['yellowSuit', 'hoodie', 'stripePants'] as PhotoKey[]).map((k, i) => (
            <div key={k} className={`relative overflow-hidden bg-[#d3d3d0] ${i === 1 ? 'aspect-[4/5] sm:translate-y-10' : 'aspect-[4/5]'} ${i === 2 ? 'hidden sm:block' : ''}`}>
              <Pic k={k} sizes="(max-width: 640px) 92vw, 32vw" priority={i === 0} />
            </div>
          ))}
        </div>
        <div className="relative z-10 mx-auto mt-6 flex max-w-[760px] flex-col items-center gap-4 bg-[#111] p-4 text-white sm:-mt-24 sm:flex-row sm:justify-between sm:p-5">
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/60">{t.in}</span>
          <div className="flex gap-4 tabular-nums" aria-live="off">
            {parts.map((v, i) => (
              <span key={i} className="text-center">
                <span className="block text-[34px] font-black leading-none" style={narrow}>
                  {String(v).padStart(2, '0')}
                </span>
                <span className="text-[11px] uppercase tracking-[0.12em] text-white/55">{t.units[i]}</span>
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setRemind((r) => !r)}
            className="flex h-11 items-center gap-2 px-5 text-[13px] font-bold uppercase tracking-[0.1em] transition-colors"
            style={{ background: remind ? '#fff' : RED, color: remind ? '#111' : '#fff' }}
          >
            <Ic n={remind ? 'check' : 'bell'} size={16} stroke={2.2} />
            {remind ? t.reminded : t.remind}
          </button>
        </div>
      </section>

      {/* ---------- koleksi ---------- */}
      <section className="mx-auto max-w-[1500px] px-4 py-14 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#111] pb-4">
          <h2 className="text-[clamp(40px,6vw,96px)] font-black uppercase leading-[0.85] tracking-[-0.03em]" style={narrow}>
            {t.shop}
            <sup className="ml-1 align-top text-[0.3em]" style={{ color: RED }}>
              {list.length}
            </sup>
          </h2>
          <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {(Object.keys(t.filters) as ('all' | Cat)[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setF(k)}
                aria-pressed={f === k}
                className={`shrink-0 px-3.5 py-2 text-[12px] font-bold uppercase tracking-[0.1em] transition-colors ${f === k ? 'bg-[#111] text-white' : 'bg-white/60 hover:bg-white'}`}
              >
                {t.filters[k]}
              </button>
            ))}
          </div>
        </div>
        <motion.div layout className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((it) => (
              <motion.button
                layout
                key={it.id}
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  setOpen(it);
                  setSize('L');
                }}
                className="group text-left"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#d3d3d0]">
                  <Pic k={it.k} sizes="(max-width: 768px) 46vw, (max-width: 1024px) 31vw, 23vw" className={`transition-transform duration-700 group-hover:scale-105 ${it.sold ? 'opacity-60 grayscale' : ''}`} />
                  {(it.sold || it.isNew) && (
                    <span className="absolute left-2 top-2 px-2 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-white" style={{ background: it.sold ? '#111' : RED }}>
                      {it.sold ? t.sold : t.fresh}
                    </span>
                  )}
                  <span className="absolute bottom-2 right-2 grid h-9 w-9 translate-y-2 place-items-center bg-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    <Ic n="plus" size={16} />
                  </span>
                </div>
                <div className="mt-2.5 flex items-start justify-between gap-2">
                  <span>
                    <span className="block text-[11px] text-black/45">{it.id}</span>
                    <span className="text-[15px] font-semibold uppercase leading-tight">{it.n}</span>
                  </span>
                  <span className="shrink-0 text-[14px] font-semibold tabular-nums">{rp(it.p)}</span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ---------- lookbook ---------- */}
      <section className="bg-[#111] text-white">
        <div className="mx-auto max-w-[1500px] px-4 py-16 sm:px-8 sm:py-24">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em]" style={{ color: RED }}>
            {t.lookLabel}
          </p>
          <h2 className="mt-2 text-[clamp(44px,8vw,140px)] font-black uppercase leading-[0.82] tracking-[-0.04em]" style={narrow}>
            {t.lookTitle}
          </h2>
          <div className="no-scrollbar -mx-4 mt-10 flex snap-x gap-3 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {(['shopper', 'boutique', 'rack', 'hangers', 'teeBlack'] as PhotoKey[]).map((k, i) => (
              <div key={k} className={`relative shrink-0 snap-start overflow-hidden bg-white/10 ${i % 2 ? 'aspect-[3/4] w-[62vw] sm:w-[300px]' : 'aspect-[4/5] w-[74vw] sm:w-[380px]'}`}>
                <Pic k={k} sizes="(max-width: 640px) 74vw, 380px" />
                <span className="absolute bottom-3 left-3 text-[12px] font-bold uppercase tracking-[0.12em]">Look {String(i + 1).padStart(2, '0')}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- toko + newsletter ---------- */}
      <section className="mx-auto grid max-w-[1500px] gap-3 px-4 py-14 sm:px-8 md:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden bg-[#d3d3d0]">
          <Pic k="boutique" sizes="(max-width: 768px) 92vw, 48vw" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16 text-white">
            <p className="text-[28px] font-black uppercase leading-none" style={narrow}>
              {t.storeTitle}
            </p>
            <p className="mt-2 text-[14px] text-white/80">{t.store}</p>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8 p-6 text-white sm:p-10" style={{ background: RED }}>
          <p className="text-[clamp(28px,3.4vw,46px)] font-black uppercase leading-[0.95] tracking-[-0.02em]" style={narrow}>
            {t.news}
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setJoined(true);
            }}
            className="flex border-b-2 border-white"
          >
            <input type="email" placeholder={t.email} className="h-14 min-w-0 flex-1 bg-transparent text-[17px] placeholder:text-white/60 focus:outline-none" />
            <button className="px-2 text-[13px] font-bold uppercase tracking-[0.12em]">{joined ? t.joined : t.join} →</button>
          </form>
        </div>
      </section>

      <footer className="overflow-hidden px-4 pb-28 sm:px-8">
        <p className="text-center text-[25vw] font-black uppercase leading-[0.78] tracking-[-0.05em]" style={narrow}>
          Kalang<span style={{ color: RED }}>/</span>
        </p>
        <p className="mt-4 text-center text-[12px] uppercase tracking-[0.14em] text-black/50">© 2026 Kalang Supply Co. · Bandung</p>
      </footer>

      {/* ---------- detail produk ---------- */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[120] flex justify-end bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={open.n}
              className="flex h-full w-full max-w-[880px] flex-col overflow-y-auto bg-[#e4e4e2] sm:flex-row"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/5] shrink-0 bg-[#d3d3d0] sm:aspect-auto sm:w-1/2">
                <Pic k={open.k} sizes="(max-width: 640px) 100vw, 440px" />
              </div>
              <div className="flex flex-1 flex-col p-5 pb-28 sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="text-[12px] text-black/50">{open.id}</span>
                  <button type="button" onClick={() => setOpen(null)} className="grid h-9 w-9 place-items-center bg-white" aria-label="Close">
                    <Ic n="close" size={16} />
                  </button>
                </div>
                <h3 className="mt-2 text-[44px] font-black uppercase leading-[0.85] tracking-[-0.03em]" style={narrow}>
                  {open.n}
                </h3>
                <p className="mt-3 text-[20px] font-semibold tabular-nums">{rp(open.p)}</p>
                <p className="mt-1 text-[14px] text-black/55">{open.color[lang]}</p>
                <div className="mt-6 flex items-center justify-between text-[12px] font-bold uppercase tracking-[0.1em]">
                  {t.size}
                  <a href="#" className="text-black/50 underline underline-offset-2">
                    {t.guide}
                  </a>
                </div>
                <div className="mt-2 grid grid-cols-5 gap-1.5">
                  {SIZES.map((s) => {
                    const off = open.sold || (open.id.endsWith('5') && s === 'S');
                    return (
                      <button
                        key={s}
                        type="button"
                        disabled={off}
                        onClick={() => setSize(s)}
                        className={`h-11 text-[14px] font-bold ${off ? 'text-black/25 line-through' : size === s ? 'bg-[#111] text-white' : 'bg-white hover:bg-white/70'}`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  disabled={open.sold}
                  onClick={() => {
                    setBag((b) => [...b, { item: open, size }]);
                    setOpen(null);
                    setBagOpen(true);
                  }}
                  className="mt-4 h-14 text-[14px] font-bold uppercase tracking-[0.12em] text-white disabled:bg-black/30"
                  style={{ background: open.sold ? undefined : RED }}
                >
                  {open.sold ? t.soldOut : `${t.add} · ${size}`}
                </button>
                <ul className="mt-6 grid gap-2 border-t border-black/15 pt-5 text-[14px] text-black/70">
                  {t.details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span style={{ color: RED }}>—</span>
                      {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto flex items-center gap-2 pt-6 text-[13px] text-black/55">
                  <Ic n="truck" size={16} />
                  {t.ship}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- tas ---------- */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div className="fixed inset-0 z-[120] flex justify-end bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setBagOpen(false)}>
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={t.bagTitle}
              className="flex h-full w-full max-w-[420px] flex-col bg-[#e4e4e2]"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-black/15 p-5">
                <p className="text-[28px] font-black uppercase leading-none" style={narrow}>
                  {t.bagTitle} ({bag.length})
                </p>
                <button type="button" onClick={() => setBagOpen(false)} className="grid h-9 w-9 place-items-center bg-white" aria-label="Close">
                  <Ic n="close" size={16} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                {bag.length === 0 ? (
                  <p className="text-[15px] text-black/55">{t.empty}</p>
                ) : (
                  <ul className="grid gap-4">
                    {bag.map((b, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="relative h-24 w-20 shrink-0 overflow-hidden bg-[#d3d3d0]">
                          <Pic k={b.item.k} sizes="80px" max={480} />
                        </span>
                        <span className="flex flex-1 flex-col">
                          <span className="text-[14px] font-semibold uppercase">{b.item.n}</span>
                          <span className="text-[13px] text-black/55">
                            {t.size} {b.size} · {b.item.color[lang]}
                          </span>
                          <span className="mt-auto flex items-center justify-between">
                            <span className="text-[14px] font-semibold tabular-nums">{rp(b.item.p)}</span>
                            <button type="button" onClick={() => setBag((x) => x.filter((_, j) => j !== i))} className="text-[12px] text-black/50 underline">
                              {t.remove}
                            </button>
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="border-t border-black/15 p-5 pb-28">
                <p className="flex justify-between text-[15px]">
                  {t.subtotal}
                  <span className="font-semibold tabular-nums">{rp(total)}</span>
                </p>
                <button type="button" className="mt-4 h-14 w-full text-[14px] font-bold uppercase tracking-[0.12em] text-white" style={{ background: RED }}>
                  {t.checkout}
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
