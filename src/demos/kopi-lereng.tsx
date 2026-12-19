'use client';

import { useEffect, useState } from 'react';
import { useLang, type Lang } from '@/components/portfolio/i18n';
import { Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { F } from './fonts';

/* Demo: landing page roastery kopi spesialti. Brand dan data ilustrasi. */

type Origin = {
  id: string;
  name: string;
  region: string;
  bg: string;
  ink: string;
  accent: string;
  notes: Record<Lang, string>;
  process: Record<Lang, string>;
  altitude: string;
  variety: string;
  roast: Record<Lang, string>;
  price: number;
  photo: PhotoKey;
};

const ORIGINS: Origin[] = [
  {
    id: 'gayo',
    name: 'Gayo',
    region: 'Aceh Tengah',
    bg: '#6e1a26',
    ink: '#fbe9dc',
    accent: '#ff9b6a',
    notes: { id: 'Anggur merah, cokelat hitam, rempah.', en: 'Red grape, dark chocolate, spice.' },
    process: { id: 'Natural', en: 'Natural' },
    altitude: '1.550',
    variety: 'Ateng, Tim Tim',
    roast: { id: 'Medium', en: 'Medium' },
    price: 145000,
    photo: 'latte',
  },
  {
    id: 'toraja',
    name: 'Toraja',
    region: 'Sapan, Sulawesi Selatan',
    bg: '#1d4a37',
    ink: '#eef3e2',
    accent: '#d9e87a',
    notes: { id: 'Gula aren, kayu manis, kulit jeruk.', en: 'Palm sugar, cinnamon, orange peel.' },
    process: { id: 'Full wash', en: 'Fully washed' },
    altitude: '1.650',
    variety: 'S795, Typica',
    roast: { id: 'Medium dark', en: 'Medium dark' },
    price: 135000,
    photo: 'beansDark',
  },
  {
    id: 'kintamani',
    name: 'Kintamani',
    region: 'Bangli, Bali',
    bg: '#f0a531',
    ink: '#2a1606',
    accent: '#7a2d0e',
    notes: { id: 'Jeruk Bali, madu, teh hitam.', en: 'Pomelo, honey, black tea.' },
    process: { id: 'Honey', en: 'Honey' },
    altitude: '1.400',
    variety: 'Kopyol, S795',
    roast: { id: 'Light', en: 'Light' },
    price: 125000,
    photo: 'iceLatte',
  },
  {
    id: 'flores',
    name: 'Bajawa',
    region: 'Ngada, Flores',
    bg: '#25338a',
    ink: '#eef0ff',
    accent: '#ffd27a',
    notes: { id: 'Karamel, kacang panggang, plum.', en: 'Caramel, roasted nut, plum.' },
    process: { id: 'Semi wash', en: 'Wet hulled' },
    altitude: '1.350',
    variety: 'Juria, Typica',
    roast: { id: 'Medium', en: 'Medium' },
    price: 130000,
    photo: 'coffeeTop',
  },
];

const C = {
  id: {
    nav: ['Biji kopi', 'Langganan', 'Panduan seduh', 'Kedai'],
    cart: 'Keranjang',
    origin: 'Origin',
    specs: ['Proses', 'Ketinggian', 'Varietas', 'Sangrai'],
    mdpl: 'mdpl',
    weight: '200 g · biji utuh',
    add: 'Tambah ke keranjang',
    added: 'Masuk keranjang',
    roasted: 'Disangrai Senin & Kamis, dikirim di hari yang sama',
    storyLabel: 'Dari lereng ke cangkir',
    story: 'Kami membeli langsung dari 38 petani di empat lereng, membayar di atas harga pasar, dan menyangrai dalam batch kecil 12 kg.',
    steps: [
      { t: 'Dipetik merah', d: 'Hanya ceri yang matang penuh. Petani memilah dua kali sebelum dijemur.' },
      { t: 'Diuji di meja cupping', d: 'Setiap lot dicicipi tim kami. Skor di bawah 84 tidak kami beli.' },
      { t: 'Disangrai segar', d: 'Profil sangrai dibuat per origin, lalu dikirim maksimal 48 jam setelahnya.' },
    ],
    subLabel: 'Langganan',
    subTitle: 'Kopi segar datang sendiri, Anda tinggal menyeduh.',
    grind: 'Gilingan',
    grinds: ['Biji utuh', 'V60 / pour over', 'Tubruk', 'Espresso'],
    plans: [
      { n: 'Seduh santai', f: '2 kantong / bulan', p: 245000, note: 'Hemat 6%' },
      { n: 'Setiap pagi', f: '4 kantong / bulan', p: 465000, note: 'Paling banyak dipilih', hot: true },
      { n: 'Kantor & kedai', f: '5 kg / bulan', p: 1650000, note: 'Gratis grinder sewa' },
    ],
    perMonth: '/ bulan',
    choose: 'Pilih paket',
    free: 'Gratis ongkir se-Jawa dan Bali. Bisa jeda atau berhenti kapan saja.',
    brewLabel: 'Panduan seduh',
    brewTitle: 'Tiga cara menyeduh di rumah',
    brew: [
      { n: 'V60', ratio: '1 : 15', dose: '15 g kopi · 225 ml air', temp: '92°C', time: '2:45', steps: ['Bilas kertas filter dengan air panas.', 'Bloom 40 ml air, tunggu 35 detik.', 'Tuang memutar sampai 225 ml.', 'Selesai di menit 2:45.'] },
      { n: 'Tubruk', ratio: '1 : 12', dose: '12 g kopi · 150 ml air', temp: '94°C', time: '4:00', steps: ['Masukkan kopi giling kasar ke cangkir.', 'Tuang air, aduk tiga kali.', 'Diamkan 4 menit sampai ampas turun.', 'Minum perlahan, sisakan ampas.'] },
      { n: 'Espresso', ratio: '1 : 2', dose: '18 g kopi · 36 g hasil', temp: '93°C', time: '0:28', steps: ['Ratakan kopi, tamp dengan tekanan stabil.', 'Ekstraksi 26 sampai 30 detik.', 'Hasil sekitar 36 gram.', 'Tambahkan susu untuk latte.'] },
    ],
    ratio: 'Rasio',
    temp: 'Suhu',
    time: 'Waktu',
    shopLabel: 'Kedai',
    shopTitle: 'Mampir, kami seduhkan.',
    shops: [
      { n: 'Lereng Dago', a: 'Jl. Ir. H. Juanda No. 187, Bandung', h: 'Setiap hari 07.00 – 22.00', k: 'brewBar' as PhotoKey },
      { n: 'Lereng Senopati', a: 'Jl. Senopati No. 42, Jakarta Selatan', h: 'Senin – Sabtu 07.00 – 21.00', k: 'coffeeShop' as PhotoKey },
    ],
    route: 'Petunjuk arah',
    reviews: [
      ['Toraja-nya manis sekali, cocok buat V60 pagi. Kantong selalu datang dua hari setelah disangrai.', 'Nadia, Bandung'],
      ['Langganan kantor 5 kg, tim jadi berhenti beli kopi sachet. Grinder pinjamannya awet.', 'Fajar, Jakarta'],
      ['Kintamani honey-nya juara buat es kopi susu. Asamnya segar tapi tidak tajam.', 'Ayu, Denpasar'],
    ],
    news: 'Dapat kabar lot baru dan diskon pelanggan.',
    email: 'Email Anda',
    join: 'Daftar',
    rights: 'Kopi Lereng Roastery. Bandung, Indonesia.',
  },
  en: {
    nav: ['Beans', 'Subscribe', 'Brew guides', 'Cafés'],
    cart: 'Cart',
    origin: 'Origin',
    specs: ['Process', 'Altitude', 'Variety', 'Roast'],
    mdpl: 'masl',
    weight: '200 g · whole bean',
    add: 'Add to cart',
    added: 'Added to cart',
    roasted: 'Roasted Mondays & Thursdays, shipped the same day',
    storyLabel: 'From slope to cup',
    story: 'We buy directly from 38 farmers on four mountain slopes, pay above market price, and roast in small 12 kg batches.',
    steps: [
      { t: 'Picked ripe', d: 'Only fully ripe cherries. Farmers sort twice before drying.' },
      { t: 'Tested on the cupping table', d: 'Our team tastes every lot. Anything under 84 points, we don’t buy.' },
      { t: 'Roasted fresh', d: 'A roast profile for each origin, shipped within 48 hours.' },
    ],
    subLabel: 'Subscription',
    subTitle: 'Fresh coffee shows up on its own. You just brew.',
    grind: 'Grind',
    grinds: ['Whole bean', 'V60 / pour over', 'Tubruk', 'Espresso'],
    plans: [
      { n: 'Slow brew', f: '2 bags / month', p: 245000, note: 'Save 6%' },
      { n: 'Every morning', f: '4 bags / month', p: 465000, note: 'Most popular', hot: true },
      { n: 'Office & café', f: '5 kg / month', p: 1650000, note: 'Free grinder rental' },
    ],
    perMonth: '/ month',
    choose: 'Choose plan',
    free: 'Free shipping across Java and Bali. Pause or cancel any time.',
    brewLabel: 'Brew guides',
    brewTitle: 'Three ways to brew at home',
    brew: [
      { n: 'V60', ratio: '1 : 15', dose: '15 g coffee · 225 ml water', temp: '92°C', time: '2:45', steps: ['Rinse the paper filter with hot water.', 'Bloom with 40 ml, wait 35 seconds.', 'Pour in circles up to 225 ml.', 'Done at 2:45.'] },
      { n: 'Tubruk', ratio: '1 : 12', dose: '12 g coffee · 150 ml water', temp: '94°C', time: '4:00', steps: ['Add coarse coffee to the cup.', 'Pour the water, stir three times.', 'Let it sit 4 minutes so grounds settle.', 'Sip slowly, leave the grounds.'] },
      { n: 'Espresso', ratio: '1 : 2', dose: '18 g coffee · 36 g out', temp: '93°C', time: '0:28', steps: ['Level the bed, tamp evenly.', 'Extract for 26 to 30 seconds.', 'Aim for about 36 grams.', 'Add milk for a latte.'] },
    ],
    ratio: 'Ratio',
    temp: 'Temp',
    time: 'Time',
    shopLabel: 'Cafés',
    shopTitle: 'Drop by, we’ll brew for you.',
    shops: [
      { n: 'Lereng Dago', a: 'Jl. Ir. H. Juanda No. 187, Bandung', h: 'Daily 7am – 10pm', k: 'brewBar' as PhotoKey },
      { n: 'Lereng Senopati', a: 'Jl. Senopati No. 42, South Jakarta', h: 'Mon – Sat 7am – 9pm', k: 'coffeeShop' as PhotoKey },
    ],
    route: 'Directions',
    reviews: [
      ['The Toraja is so sweet, perfect for a morning V60. Bags always arrive two days after roasting.', 'Nadia, Bandung'],
      ['We switched the office to the 5 kg plan and stopped buying sachets. The loaner grinder is solid.', 'Fajar, Jakarta'],
      ['The Kintamani honey is unbeatable for iced milk coffee. Bright but never sharp.', 'Ayu, Denpasar'],
    ],
    news: 'Hear about new lots and subscriber discounts.',
    email: 'Your email',
    join: 'Sign up',
    rights: 'Kopi Lereng Roastery. Bandung, Indonesia.',
  },
};

/** Foto produk nyata per origin, dengan label kemasan. */
function ProductShot({ o, lang }: { o: Origin; lang: Lang }) {
  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[32px] bg-black/20 shadow-[0_50px_80px_-30px_rgba(0,0,0,.6)]">
      <Pic k={o.photo} sizes="(max-width: 1024px) 60vw, 380px" priority />
      <div className="absolute inset-x-3 bottom-3 rounded-[22px] bg-[#fbf6ee]/92 p-4 text-[#1c140d] backdrop-blur-md">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[28px] font-extrabold uppercase leading-none tracking-[-0.03em] transition-colors duration-700" style={{ color: o.bg, fontVariationSettings: '"wdth" 75' }}>
            {o.name}
          </span>
          <span className="text-[12px] font-bold uppercase tracking-[0.12em] opacity-60">200 g</span>
        </div>
        <p className="mt-1.5 text-[13px] leading-snug opacity-75">
          {o.process[lang]} · {o.region}
        </p>
      </div>
    </div>
  );
}

export default function KopiLereng() {
  const { lang } = useLang();
  const t = C[lang];
  const [i, setI] = useState(0);
  const [cart, setCart] = useState(2);
  const [toast, setToast] = useState(false);
  const [grind, setGrind] = useState(1);
  const [brew, setBrew] = useState(0);
  const o = ORIGINS[i];
  const go = (d: number) => setI((v) => (v + d + ORIGINS.length) % ORIGINS.length);
  const word = o.name.toUpperCase();
  // ukuran kata raksasa menyesuaikan panjang kata supaya selalu muat satu baris
  const giant = `min(${(88 / (word.length * 0.37)).toFixed(1)}vw, 52svh, 560px)`;

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(false), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  const b = t.brew[brew];

  return (
    <div className="min-h-screen bg-[#f6efe4] text-[#1c140d]" style={{ fontFamily: F.bricolage }}>
      {/* ---------- hero dengan pemilih origin ---------- */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden transition-colors duration-700" style={{ background: o.bg, color: o.ink }}>
        <header className="relative z-20 flex items-center justify-between px-5 py-5 sm:px-10">
          <span className="text-[22px] font-extrabold tracking-[-0.04em]">
            kopi lereng<span style={{ color: o.accent }}>.</span>
          </span>
          <nav className="hidden items-center gap-8 text-[15px] font-medium opacity-80 lg:flex">
            {t.nav.map((n) => (
              <a key={n} href="#" className="hover:opacity-100">
                {n}
              </a>
            ))}
          </nav>
          <button type="button" className="flex h-11 items-center gap-2 rounded-full px-4 text-[14px] font-semibold ring-1 ring-current/25 transition-colors hover:bg-white/10">
            <Ic n="bag" size={18} />
            <span className="hidden sm:inline">{t.cart}</span>
            <span className="grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[12px] font-bold transition-colors duration-700" style={{ background: o.accent, color: o.bg }}>
              {cart}
            </span>
          </button>
        </header>

        {/* kata raksasa */}
        <div className="pointer-events-none absolute inset-x-0 top-[16%] z-0 flex justify-center sm:top-[14%]">
          <span
            key={o.id}
            className="demo-rise select-none font-extrabold leading-[0.8] tracking-[-0.04em]"
            style={{ fontSize: giant, fontVariationSettings: '"wdth" 75', color: `color-mix(in srgb, ${o.ink} 16%, transparent)` }}
          >
            {word}
          </span>
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1320px] flex-1 items-center gap-8 px-5 pb-8 pt-4 sm:px-10 lg:grid-cols-[1fr_minmax(280px,380px)_1fr] lg:gap-12">
          <div className="order-2 lg:order-1">
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] opacity-70">
              {t.origin} 0{i + 1} / 0{ORIGINS.length} · {o.region}
            </p>
            <h1 key={o.id + lang} className="demo-rise mt-4 text-[clamp(34px,4.4vw,58px)] font-bold leading-[1.02] tracking-[-0.035em]">
              {o.notes[lang]}
            </h1>
            <p className="mt-5 flex items-center gap-2 text-[14px] opacity-75">
              <Ic n="flame" size={16} />
              {t.roasted}
            </p>
          </div>

          <div className="order-1 mx-auto w-[72%] max-w-[380px] sm:w-[46%] lg:order-2 lg:w-full">
            <div key={o.id} className="demo-rise">
              <ProductShot o={o} lang={lang} />
            </div>
          </div>

          <div className="order-3">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-current/20 pt-5">
              {[o.process[lang], `${o.altitude} ${t.mdpl}`, o.variety, o.roast[lang]].map((v, n) => (
                <div key={n}>
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] opacity-60">{t.specs[n]}</dt>
                  <dd className="mt-1 text-[16px] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-current/20 pt-5">
              <div>
                <p className="text-[34px] font-extrabold leading-none tracking-[-0.03em]">{rp(o.price)}</p>
                <p className="mt-1 text-[13px] opacity-65">{t.weight}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCart((c) => c + 1);
                  setToast(true);
                }}
                className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-bold transition-transform duration-300 hover:scale-[1.03] active:scale-95"
                style={{ background: o.ink, color: o.bg }}
              >
                <Ic n="plus" size={18} stroke={2.4} />
                {t.add}
              </button>
            </div>
          </div>
        </div>

        {/* pemilih origin */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-5 pb-24 sm:px-10">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {ORIGINS.map((x, n) => (
              <button
                key={x.id}
                type="button"
                onClick={() => setI(n)}
                aria-pressed={n === i}
                className={`flex h-11 shrink-0 items-center gap-2 rounded-full pl-1.5 pr-4 text-[14px] font-semibold transition-all ${n === i ? 'bg-white/20 ring-1 ring-current/40' : 'opacity-70 hover:opacity-100'}`}
              >
                <span className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-white/40">
                  <Pic k={x.photo} sizes="64px" max={480} />
                </span>
                {x.name}
              </button>
            ))}
          </div>
          <div className="hidden gap-2 sm:flex">
            {[-1, 1].map((d) => (
              <button key={d} type="button" onClick={() => go(d)} className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-current/30 hover:bg-white/10" aria-label={d < 0 ? 'Prev' : 'Next'}>
                <Ic n={d < 0 ? 'arrowL' : 'arrow'} size={18} />
              </button>
            ))}
          </div>
        </div>

        <div
          className={`fixed left-1/2 top-5 z-50 -translate-x-1/2 rounded-full bg-[#1c140d] px-5 py-3 text-[14px] font-semibold text-white shadow-xl transition-all duration-500 ${toast ? 'translate-y-0 opacity-100' : '-translate-y-4 pointer-events-none opacity-0'}`}
          role="status"
        >
          ✓ {o.name} · {t.added}
        </div>
      </section>

      {/* ---------- cerita ---------- */}
      <section className="px-5 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#a3431f]">{t.storyLabel}</p>
          <p className="mt-5 max-w-[1050px] text-[clamp(28px,3.8vw,54px)] font-semibold leading-[1.08] tracking-[-0.035em]">{t.story}</p>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {t.steps.map((s, n) => (
              <article key={s.t} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#e6dccb]">
                  <Pic k={(['cuppingTable', 'beans', 'portafilter'] as PhotoKey[])[n]} sizes="(max-width: 768px) 92vw, 32vw" className="transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                  <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[#f6efe4] text-[15px] font-extrabold">{n + 1}</span>
                </div>
                <h3 className="mt-5 text-[22px] font-bold tracking-[-0.02em]">{s.t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#1c140d]/65">{s.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- langganan ---------- */}
      <section className="bg-[#1c140d] px-5 py-20 text-[#f6efe4] sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#ff9b6a]">{t.subLabel}</p>
              <h2 className="mt-4 max-w-[760px] text-[clamp(32px,4.4vw,60px)] font-bold leading-[1.02] tracking-[-0.04em]">{t.subTitle}</h2>
            </div>
            <div>
              <p className="mb-2 text-[13px] font-semibold text-white/55">{t.grind}</p>
              <div className="flex flex-wrap gap-2">
                {t.grinds.map((g, n) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrind(n)}
                    aria-pressed={grind === n}
                    className={`h-10 rounded-full px-4 text-[14px] font-semibold transition-colors ${grind === n ? 'bg-[#f6efe4] text-[#1c140d]' : 'bg-white/[0.08] text-white/75 hover:bg-white/15'}`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {t.plans.map((p) => (
              <div key={p.n} className={`relative flex flex-col rounded-[28px] p-7 ${p.hot ? 'bg-[#ff9b6a] text-[#1c140d]' : 'bg-white/[0.06]'}`}>
                <span className={`self-start rounded-full px-3 py-1 text-[12px] font-bold ${p.hot ? 'bg-[#1c140d] text-[#ff9b6a]' : 'bg-white/10 text-white/80'}`}>{p.note}</span>
                <h3 className="mt-8 text-[26px] font-bold tracking-[-0.03em]">{p.n}</h3>
                <p className={`mt-1 text-[15px] ${p.hot ? 'text-[#1c140d]/70' : 'text-white/60'}`}>
                  {p.f} · {t.grinds[grind]}
                </p>
                <p className="mt-8 text-[38px] font-extrabold leading-none tracking-[-0.04em]">
                  {rp(p.p)}
                  <span className={`ml-1 text-[15px] font-medium tracking-normal ${p.hot ? 'text-[#1c140d]/60' : 'text-white/50'}`}>{t.perMonth}</span>
                </p>
                <button type="button" className={`mt-7 h-12 rounded-full text-[15px] font-bold transition-colors ${p.hot ? 'bg-[#1c140d] text-white hover:bg-black' : 'bg-white text-[#1c140d] hover:bg-[#f6efe4]'}`}>
                  {t.choose}
                </button>
              </div>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-[14px] text-white/55">
            <Ic n="truck" size={17} />
            {t.free}
          </p>
        </div>
      </section>

      {/* ---------- panduan seduh ---------- */}
      <section className="px-5 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[#e6dccb] lg:aspect-[4/4.6]">
            <Pic k={(['coffeeTable', 'coffeeFlat', 'espresso'] as PhotoKey[])[brew]} sizes="(max-width: 1024px) 92vw, 44vw" />
            <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-2 rounded-[22px] bg-[#f6efe4]/92 p-4 backdrop-blur">
              {[
                [t.ratio, b.ratio],
                [t.temp, b.temp],
                [t.time, b.time],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-[12px] font-semibold text-[#1c140d]/55">{k}</p>
                  <p className="text-[22px] font-extrabold tracking-[-0.03em]">{v}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#a3431f]">{t.brewLabel}</p>
            <h2 className="mt-4 text-[clamp(32px,4vw,54px)] font-bold leading-[1.04] tracking-[-0.04em]">{t.brewTitle}</h2>
            <div className="mt-8 flex gap-2" role="tablist">
              {t.brew.map((x, n) => (
                <button
                  key={x.n}
                  type="button"
                  role="tab"
                  aria-selected={brew === n}
                  onClick={() => setBrew(n)}
                  className={`h-11 rounded-full px-5 text-[15px] font-bold transition-colors ${brew === n ? 'bg-[#1c140d] text-[#f6efe4]' : 'bg-[#1c140d]/[0.06] hover:bg-[#1c140d]/10'}`}
                >
                  {x.n}
                </button>
              ))}
            </div>
            <p className="mt-6 text-[15px] font-semibold text-[#1c140d]/60">{b.dose}</p>
            <ol className="mt-4 divide-y divide-[#1c140d]/10 border-y border-[#1c140d]/10">
              {b.steps.map((s, n) => (
                <li key={s} className="flex gap-5 py-4 text-[17px]">
                  <span className="w-6 font-extrabold text-[#a3431f]">0{n + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- ulasan ---------- */}
      <section className="overflow-hidden border-y border-[#1c140d]/10 bg-[#efe5d4] py-10">
        <div className="demo-marquee flex w-max gap-5" style={{ ['--d' as string]: '50s' }}>
          {[...t.reviews, ...t.reviews].map(([q, a], n) => (
            <figure key={n} className="w-[340px] shrink-0 rounded-[24px] bg-[#f6efe4] p-6 sm:w-[420px]">
              <div className="flex gap-0.5 text-[#e8572a]">
                {[0, 1, 2, 3, 4].map((s) => (
                  <svg key={s} viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-3 text-[16px] leading-relaxed">{q}</blockquote>
              <figcaption className="mt-4 text-[14px] font-semibold text-[#1c140d]/60">{a}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- kedai ---------- */}
      <section className="px-5 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#a3431f]">{t.shopLabel}</p>
          <h2 className="mt-4 text-[clamp(32px,4vw,54px)] font-bold leading-[1.04] tracking-[-0.04em]">{t.shopTitle}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {t.shops.map((s) => (
              <article key={s.n} className="overflow-hidden rounded-[28px] bg-white">
                <div className="relative aspect-[16/10]">
                  <Pic k={s.k} sizes="(max-width: 768px) 92vw, 46vw" />
                </div>
                <div className="flex flex-wrap items-end justify-between gap-4 p-6">
                  <div>
                    <h3 className="text-[24px] font-bold tracking-[-0.02em]">{s.n}</h3>
                    <p className="mt-2 flex items-center gap-2 text-[15px] text-[#1c140d]/65">
                      <Ic n="pin" size={16} />
                      {s.a}
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-[15px] text-[#1c140d]/65">
                      <Ic n="clock" size={16} />
                      {s.h}
                    </p>
                  </div>
                  <a href="#" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1c140d] px-5 text-[14px] font-bold text-white">
                    {t.route}
                    <Ic n="arrowUR" size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- footer ---------- */}
      <footer className="overflow-hidden bg-[#e8572a] px-5 pb-28 pt-16 text-[#fff6ec] sm:px-10 sm:pb-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-[420px] text-[22px] font-semibold leading-snug tracking-[-0.02em]">{t.news}</p>
            <form className="flex w-full max-w-[440px] gap-2 rounded-full bg-white/15 p-1.5" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder={t.email} aria-label={t.email} className="min-w-0 flex-1 bg-transparent px-4 text-[15px] text-white placeholder:text-white/65 focus:outline-none" />
              <button className="h-11 rounded-full bg-[#fff6ec] px-5 text-[14px] font-bold text-[#e8572a]">{t.join}</button>
            </form>
          </div>
          <p className="mt-14 select-none text-center text-[clamp(72px,21vw,320px)] font-extrabold leading-[0.8] tracking-[-0.05em]" style={{ fontVariationSettings: '"wdth" 75' }}>
            LERENG
          </p>
          <div className="mt-8 flex flex-col justify-between gap-3 text-[13px] text-white/75 sm:flex-row">
            <span>© 2026 {t.rights}</span>
            <span className="flex gap-5">
              <a href="#">Instagram</a>
              <a href="#">TikTok</a>
              <a href="#">WhatsApp</a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
