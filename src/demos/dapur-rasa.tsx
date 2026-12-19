'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { AppBody, PhoneStage, PhoneToast, StatusBar, TabBar } from '@/components/portfolio/app-kit';
import { F } from './fonts';

/* Demo: aplikasi pesan makanan restoran. Restoran, menu, dan harga ilustrasi. */

const ACC = '#e8542f';
const BG = '#ffd8c2';
const INK = '#3a1306';

type Cat = 'rice' | 'noodle' | 'grill' | 'sweet';
type Dish = { id: string; n: { id: string; en: string }; cat: Cat; p: number; k: PhotoKey; kcal: number; time: number; rate: number; hot?: boolean };
const MENU: Dish[] = [
  { id: 'd1', n: { id: 'Nasi goreng kampung', en: 'Village fried rice' }, cat: 'rice', p: 38000, k: 'friedRice', kcal: 640, time: 15, rate: 4.9, hot: true },
  { id: 'd2', n: { id: 'Sate ayam madura', en: 'Madura chicken satay' }, cat: 'grill', p: 42000, k: 'satay', kcal: 520, time: 20, rate: 4.8 },
  { id: 'd3', n: { id: 'Mie goreng jawa', en: 'Javanese fried noodles' }, cat: 'noodle', p: 35000, k: 'noodles', kcal: 580, time: 15, rate: 4.7 },
  { id: 'd4', n: { id: 'Ramen ayam pedas', en: 'Spicy chicken ramen' }, cat: 'noodle', p: 48000, k: 'ramen', kcal: 610, time: 18, rate: 4.8, hot: true },
  { id: 'd5', n: { id: 'Bowl salmon teriyaki', en: 'Teriyaki salmon bowl' }, cat: 'rice', p: 62000, k: 'pokeBowl', kcal: 490, time: 12, rate: 4.9 },
  { id: 'd6', n: { id: 'Burger sapi asap', en: 'Smoked beef burger' }, cat: 'grill', p: 58000, k: 'burger', kcal: 820, time: 18, rate: 4.6 },
  { id: 'd7', n: { id: 'Kue raspberry', en: 'Raspberry layer cake' }, cat: 'sweet', p: 32000, k: 'cake', kcal: 380, time: 5, rate: 4.8 },
];

const C = {
  id: {
    kicker: 'Aplikasi restoran · iOS & Android',
    title: (
      <>
        Pesan dari meja, <span style={{ color: ACC }}>atau dari rumah.</span>
      </>
    ),
    lead: 'Aplikasi milik restoran sendiri: menu dengan foto, pesan antar tanpa komisi platform, dan poin untuk pelanggan yang kembali.',
    points: ['Menu dan stok sinkron dengan kasir', 'Bayar QRIS, e-wallet, atau di tempat', 'Lacak kurir secara langsung', 'Poin dan voucher pelanggan setia'],
    stores: '4,8 · 12 rb unduhan',
    screens: ['Menu', 'Keranjang', 'Lacak', 'Poin'],
    hi: 'Halo, Citra',
    deliver: 'Antar ke',
    addr: 'Jl. Kaliurang Km 5 No. 21',
    search: 'Cari nasi goreng, sate, kopi…',
    promo: 'Diskon 20% untuk pesanan pertama',
    promoCode: 'Kode: DAPURBARU',
    cats: { all: 'Semua', rice: 'Nasi', noodle: 'Mie', grill: 'Bakar', sweet: 'Manis' },
    popular: 'Paling laris',
    min: 'mnt',
    add: 'Tambah',
    added: (n: string) => `${n} masuk keranjang`,
    cart: 'Keranjang',
    note: 'Catatan untuk dapur',
    notePh: 'Contoh: tidak pakai bawang',
    sub: 'Subtotal',
    fee: 'Ongkir',
    disc: 'Diskon pesanan pertama',
    total: 'Total',
    pay: 'Bayar dengan QRIS',
    empty: 'Keranjang kosong. Pilih menu dulu, ya.',
    back: 'Lihat menu',
    paid: 'Pembayaran berhasil, dapur mulai memasak',
    track: 'Pesanan #DR-48211',
    eta: 'Tiba sekitar',
    steps: ['Pesanan diterima', 'Sedang dimasak', 'Dibawa kurir', 'Sampai tujuan'],
    courier: 'Kurir',
    call: 'Telepon',
    chat: 'Chat',
    ptsLabel: 'Poin Dapur',
    tier: 'Member Emas',
    toNext: '260 poin lagi ke Platinum',
    vouchers: 'Voucher kamu',
    v: [['Gratis es teh', '120 poin'], ['Diskon Rp 15.000', '300 poin'], ['Gratis ongkir 3x', '450 poin']],
    redeem: 'Tukar',
    redeemed: 'Voucher ditukar dan siap dipakai',
    history: 'Riwayat pesanan',
  },
  en: {
    kicker: 'Restaurant app · iOS & Android',
    title: (
      <>
        Order from the table, <span style={{ color: ACC }}>or from home.</span>
      </>
    ),
    lead: 'The restaurant’s own app: a photo menu, delivery without platform commission, and points for customers who come back.',
    points: ['Menu and stock synced with the POS', 'Pay with QRIS, e-wallet, or cash', 'Track the courier live', 'Loyalty points and vouchers'],
    stores: '4.8 · 12k downloads',
    screens: ['Menu', 'Cart', 'Track', 'Rewards'],
    hi: 'Hi, Citra',
    deliver: 'Deliver to',
    addr: 'Jl. Kaliurang Km 5 No. 21',
    search: 'Search fried rice, satay, coffee…',
    promo: '20% off your first order',
    promoCode: 'Code: DAPURBARU',
    cats: { all: 'All', rice: 'Rice', noodle: 'Noodles', grill: 'Grill', sweet: 'Sweet' },
    popular: 'Best sellers',
    min: 'min',
    add: 'Add',
    added: (n: string) => `${n} added to cart`,
    cart: 'Cart',
    note: 'Note for the kitchen',
    notePh: 'E.g. no onions',
    sub: 'Subtotal',
    fee: 'Delivery',
    disc: 'First order discount',
    total: 'Total',
    pay: 'Pay with QRIS',
    empty: 'Your cart is empty. Pick something from the menu.',
    back: 'See menu',
    paid: 'Payment received, the kitchen is cooking',
    track: 'Order #DR-48211',
    eta: 'Arriving around',
    steps: ['Order received', 'Cooking', 'With the courier', 'Delivered'],
    courier: 'Courier',
    call: 'Call',
    chat: 'Chat',
    ptsLabel: 'Dapur Points',
    tier: 'Gold member',
    toNext: '260 more points to Platinum',
    vouchers: 'Your vouchers',
    v: [['Free iced tea', '120 pts'], ['IDR 15,000 off', '300 pts'], ['Free delivery ×3', '450 pts']],
    redeem: 'Redeem',
    redeemed: 'Voucher redeemed and ready to use',
    history: 'Order history',
  },
};

export default function DapurRasa() {
  const { lang } = useLang();
  const t = C[lang];
  const [scr, setScr] = useState('menu');
  const [cat, setCat] = useState<'all' | Cat>('all');
  const [cart, setCart] = useState<Record<string, number>>({ d1: 1, d2: 2 });
  const [toast, setToast] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const ids = ['menu', 'cart', 'track', 'points'];
  const screens = t.screens.map((label, i) => ({ id: ids[i], label, icon: ['home', 'bag', 'route', 'gift'][i] }));
  const count = Object.values(cart).reduce((s, n) => s + n, 0);
  const sub = Object.entries(cart).reduce((s, [id, n]) => s + (MENU.find((d) => d.id === id)?.p ?? 0) * n, 0);
  const disc = Math.round(sub * 0.2);
  const fee = sub ? 8000 : 0;

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(id);
  }, [toast]);
  useEffect(() => {
    if (scr !== 'track') return;
    const id = setInterval(() => setStep((s) => (s >= 2 ? 2 : s + 1)), 2500);
    return () => clearInterval(id);
  }, [scr]);

  const add = (d: Dish) => {
    setCart((c) => ({ ...c, [d.id]: (c[d.id] ?? 0) + 1 }));
    setToast(t.added(d.n[lang]));
  };

  return (
    <PhoneStage
      bg={BG}
      ink={INK}
      accent={ACC}
      font={F.outfit}
      brand="Dapur Rasa"
      logo={
        <span className="grid h-11 w-11 place-items-center rounded-2xl text-white" style={{ background: ACC }}>
          <Ic n="flame" size={22} stroke={2.2} />
        </span>
      }
      kicker={t.kicker}
      title={t.title}
      lead={t.lead}
      points={t.points}
      stores={t.stores}
      screens={screens}
      active={scr}
      onScreen={setScr}
    >
      <StatusBar />
      <PhoneToast show={!!toast} accent="#ffd8c2">
        {toast}
      </PhoneToast>
      <AppBody id={scr} className="bg-[#fff8f4]">
        {scr === 'menu' && (
          <div className="pb-6" style={{ fontFamily: F.outfit }}>
            <div className="flex items-center justify-between px-5 pt-1">
              <div>
                <p className="text-[12px] text-black/50">{t.deliver}</p>
                <p className="flex items-center gap-1 text-[14px] font-semibold">
                  <Ic n="pin" size={14} style={{ color: ACC }} />
                  {t.addr}
                  <Ic n="chevD" size={14} />
                </p>
              </div>
              <Face k="pCitra" size={38} />
            </div>
            <p className="mt-4 px-5 text-[26px] font-bold leading-tight tracking-[-0.02em]">{t.hi} 👋</p>
            <div className="mx-5 mt-3 flex h-11 items-center gap-2 rounded-2xl bg-white px-3.5 text-[13.5px] text-black/40 shadow-sm">
              <Ic n="search" size={17} />
              {t.search}
            </div>
            <div className="relative mx-5 mt-4 h-[132px] overflow-hidden rounded-[22px]">
              <Pic k="spread" sizes="360px" max={800} />
              <div className="absolute inset-0 bg-gradient-to-r from-[#3a1306]/85 via-[#3a1306]/40 to-transparent" />
              <div className="absolute inset-y-0 left-4 flex max-w-[60%] flex-col justify-center text-white">
                <p className="text-[18px] font-bold leading-tight">{t.promo}</p>
                <p className="mt-1.5 w-fit rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">{t.promoCode}</p>
              </div>
            </div>
            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto px-5">
              {(Object.keys(t.cats) as ('all' | Cat)[]).map((c) => (
                <button key={c} type="button" onClick={() => setCat(c)} className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold ${cat === c ? 'text-white' : 'bg-white text-black/60'}`} style={cat === c ? { background: ACC } : undefined}>
                  {t.cats[c]}
                </button>
              ))}
            </div>
            <p className="mt-5 px-5 text-[17px] font-bold">{t.popular}</p>
            <div className="mt-3 grid grid-cols-2 gap-3 px-5">
              {MENU.filter((d) => cat === 'all' || d.cat === cat).map((d) => (
                <div key={d.id} className="overflow-hidden rounded-[20px] bg-white shadow-sm">
                  <div className="relative aspect-[4/3.2]">
                    <Pic k={d.k} sizes="180px" max={480} />
                    {d.hot && <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[10.5px] font-bold" style={{ color: ACC }}>🔥 Hot</span>}
                  </div>
                  <div className="p-2.5">
                    <p className="line-clamp-2 min-h-[34px] text-[13.5px] font-semibold leading-tight">{d.n[lang]}</p>
                    <p className="mt-1 flex items-center gap-2 text-[11px] text-black/45">
                      <span>★ {d.rate}</span>
                      <span>
                        {d.time} {t.min}
                      </span>
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[13.5px] font-bold">{rp(d.p).replace('Rp ', 'Rp')}</span>
                      <button type="button" onClick={() => add(d)} className="grid h-8 w-8 place-items-center rounded-full text-white" style={{ background: ACC }} aria-label={t.add}>
                        <Ic n="plus" size={16} stroke={2.6} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {scr === 'cart' && (
          <div className="px-5 pb-6">
            <p className="text-[24px] font-bold">
              {t.cart} <span className="text-black/35">({count})</span>
            </p>
            {count === 0 ? (
              <div className="mt-10 text-center">
                <p className="text-[14px] text-black/55">{t.empty}</p>
                <button type="button" onClick={() => setScr('menu')} className="mt-4 rounded-full px-5 py-2.5 text-[14px] font-semibold text-white" style={{ background: ACC }}>
                  {t.back}
                </button>
              </div>
            ) : (
              <>
                <ul className="mt-4 grid gap-3">
                  {Object.entries(cart).map(([id, n]) => {
                    const d = MENU.find((x) => x.id === id)!;
                    return (
                      <li key={id} className="flex items-center gap-3 rounded-[18px] bg-white p-2.5 shadow-sm">
                        <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[14px]">
                          <Pic k={d.k} sizes="64px" max={480} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[14px] font-semibold">{d.n[lang]}</span>
                          <span className="text-[13px] font-bold" style={{ color: ACC }}>
                            {rp(d.p * n)}
                          </span>
                        </span>
                        <span className="flex items-center gap-2 rounded-full bg-[#fff1ea] p-1">
                          <button
                            type="button"
                            onClick={() =>
                              setCart((c) => {
                                const x = { ...c };
                                if (x[id] <= 1) delete x[id];
                                else x[id] -= 1;
                                return x;
                              })
                            }
                            className="grid h-7 w-7 place-items-center rounded-full bg-white"
                            aria-label="-"
                          >
                            <Ic n="minus" size={14} />
                          </button>
                          <span className="w-4 text-center text-[14px] font-bold">{n}</span>
                          <button type="button" onClick={() => setCart((c) => ({ ...c, [id]: c[id] + 1 }))} className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: ACC }} aria-label="+">
                            <Ic n="plus" size={14} />
                          </button>
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <label className="mt-4 block">
                  <span className="text-[13px] font-semibold">{t.note}</span>
                  <input placeholder={t.notePh} className="mt-1.5 h-11 w-full rounded-2xl border border-black/10 bg-white px-3.5 text-[14px] focus:border-[#e8542f] focus:outline-none" />
                </label>
                <dl className="mt-4 grid gap-2 rounded-[18px] bg-white p-4 text-[14px] shadow-sm">
                  {[
                    [t.sub, rp(sub)],
                    [t.fee, rp(fee)],
                    [t.disc, `− ${rp(disc)}`],
                  ].map(([a, b]) => (
                    <div key={a} className="flex justify-between">
                      <dt className="text-black/55">{a}</dt>
                      <dd className={`font-semibold tabular-nums ${b.startsWith('−') ? 'text-emerald-600' : ''}`}>{b}</dd>
                    </div>
                  ))}
                  <div className="mt-1 flex justify-between border-t border-dashed border-black/15 pt-3 text-[16px] font-bold">
                    <dt>{t.total}</dt>
                    <dd className="tabular-nums">{rp(sub + fee - disc)}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() => {
                    setToast(t.paid);
                    setStep(1);
                    setScr('track');
                  }}
                  className="mt-4 flex h-13 w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-[15px] font-bold text-white"
                  style={{ background: ACC }}
                >
                  <Ic n="qr" size={18} />
                  {t.pay} · {rp(sub + fee - disc)}
                </button>
              </>
            )}
          </div>
        )}

        {scr === 'track' && (
          <div className="pb-6">
            <div className="relative h-[230px]">
              <Pic k="restaurant" sizes="370px" max={800} />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#fff8f4]" />
            </div>
            <div className="relative -mt-16 px-5">
              <div className="rounded-[22px] bg-white p-4 shadow-md">
                <p className="text-[13px] text-black/50">{t.track}</p>
                <p className="mt-1 text-[22px] font-bold">
                  {t.eta} <span style={{ color: ACC }}>12.48</span>
                </p>
                <div className="mt-3 flex gap-1.5">
                  {t.steps.map((_, i) => (
                    <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10">
                      <span className="block h-full rounded-full transition-all duration-700" style={{ width: i <= step ? '100%' : '0%', background: ACC }} />
                    </span>
                  ))}
                </div>
                <ol className="mt-4 grid gap-3">
                  {t.steps.map((s, i) => (
                    <li key={s} className={`flex items-center gap-3 text-[14px] ${i <= step ? 'font-semibold' : 'text-black/40'}`}>
                      <span className={`grid h-6 w-6 place-items-center rounded-full ${i <= step ? 'text-white' : 'bg-black/[0.06]'}`} style={i <= step ? { background: ACC } : undefined}>
                        {i < step ? <Ic n="check" size={13} stroke={3} /> : <span className="text-[11px]">{i + 1}</span>}
                      </span>
                      {s}
                      {i === step && <span className="demo-pulse ml-auto h-2 w-2 rounded-full" style={{ background: ACC }} />}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-3 flex items-center gap-3 rounded-[22px] bg-white p-3 shadow-sm">
                <Face k="pYoga" size={46} />
                <span className="flex-1">
                  <span className="block text-[12px] text-black/45">{t.courier}</span>
                  <span className="block text-[15px] font-semibold">Yoga · AB 4821 KD</span>
                </span>
                <button type="button" className="grid h-10 w-10 place-items-center rounded-full bg-[#fff1ea]" style={{ color: ACC }} aria-label={t.chat}>
                  <Ic n="chat" size={18} />
                </button>
                <button type="button" className="grid h-10 w-10 place-items-center rounded-full text-white" style={{ background: ACC }} aria-label={t.call}>
                  <Ic n="phone" size={18} />
                </button>
              </div>
            </div>
          </div>
        )}

        {scr === 'points' && (
          <div className="px-5 pb-6">
            <div className="relative overflow-hidden rounded-[24px] p-5 text-white" style={{ background: INK }}>
              <span className="absolute -right-8 -top-10 h-36 w-36 rounded-full opacity-40" style={{ background: ACC }} />
              <p className="relative text-[13px] opacity-70">{t.ptsLabel}</p>
              <p className="relative mt-1 text-[38px] font-bold leading-none tabular-nums">1.240</p>
              <p className="relative mt-3 inline-flex rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold">⭐ {t.tier}</p>
              <div className="relative mt-4 h-2 overflow-hidden rounded-full bg-white/15">
                <div className="h-full w-[82%] rounded-full" style={{ background: '#ffd8c2' }} />
              </div>
              <p className="relative mt-2 text-[12px] opacity-70">{t.toNext}</p>
            </div>
            <p className="mt-5 text-[17px] font-bold">{t.vouchers}</p>
            <ul className="mt-3 grid gap-2.5">
              {t.v.map(([a, b]) => (
                <li key={a} className="flex items-center gap-3 rounded-[18px] border border-dashed border-[#e8542f]/40 bg-white p-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff1ea]" style={{ color: ACC }}>
                    <Ic n="gift" size={20} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[14px] font-semibold">{a}</span>
                    <span className="text-[12px] text-black/45">{b}</span>
                  </span>
                  <button type="button" onClick={() => setToast(t.redeemed)} className="rounded-full px-3.5 py-1.5 text-[12.5px] font-bold text-white" style={{ background: ACC }}>
                    {t.redeem}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[17px] font-bold">{t.history}</p>
            <ul className="mt-3 grid gap-2.5">
              {MENU.slice(3, 6).map((d, i) => (
                <li key={d.id} className="flex items-center gap-3 rounded-[18px] bg-white p-2.5 shadow-sm">
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                    <Pic k={d.k} sizes="48px" max={480} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[13.5px] font-semibold">{d.n[lang]}</span>
                    <span className="text-[12px] text-black/45">{['18', '11', '2'][i]} {lang === 'id' ? 'Des' : 'Dec'}</span>
                  </span>
                  <span className="text-[13px] font-bold">{rp(d.p)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </AppBody>
      <TabBar
        items={screens}
        active={scr}
        onChange={setScr}
        accent={ACC}
        center={
          <button type="button" onClick={() => setScr('cart')} className="relative -mt-6 grid h-14 w-14 place-items-center rounded-full text-white shadow-lg" style={{ background: ACC }} aria-label={t.cart}>
            <Ic n="cart" size={22} stroke={2.2} />
            {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#3a1306] px-1 text-[11px] font-bold">{count}</span>}
          </button>
        }
      />
    </PhoneStage>
  );
}
