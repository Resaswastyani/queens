'use client';

import { useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { F } from './fonts';

/* Demo: website pemesanan villa di Uluwatu. Brand dan data ilustrasi. */

const SEA = '#0f3b46';
const SAND = '#f4efe6';
const GOLD = '#c9a36a';

type Villa = { n: string; k: PhotoKey; size: number; guests: number; beds: string; price: number; left: number };
const VILLAS: Villa[] = [
  { n: 'Cliff Pool Villa', k: 'cliffPool', size: 180, guests: 2, beds: 'King', price: 6800000, left: 2 },
  { n: 'Ocean Suite', k: 'villaRoom', size: 95, guests: 2, beds: 'King', price: 4200000, left: 4 },
  { n: 'Residence Dua Kamar', k: 'modernVilla', size: 320, guests: 4, beds: '2 King', price: 11500000, left: 1 },
];

const C = {
  id: {
    nav: ['Villa', 'Pengalaman', 'Restoran', 'Lokasi'],
    book: 'Pesan',
    kicker: 'Uluwatu, Bali · 9 villa pribadi',
    h1a: 'Di tepi tebing,',
    h1b: 'menghadap Samudra Hindia.',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    guests: 'Tamu',
    adults: (n: number) => `${n} dewasa`,
    search: 'Cek ketersediaan',
    result: (n: number, v: number) => `${v} villa tersedia untuk ${n} malam. Harga terbaik saat pesan langsung, tanpa biaya tambahan.`,
    introLabel: 'Tentang Arunika',
    intro: 'Sembilan villa dengan kolam pribadi, dibangun dari batu kapur dan kayu ulin daur ulang, 70 meter di atas ombak Uluwatu.',
    stats: [
      ['9', 'villa pribadi'],
      ['70 m', 'di atas laut'],
      ['12 mnt', 'ke Padang Padang'],
      ['4,96', 'rating tamu'],
    ],
    villasLabel: 'Villa',
    villasTitle: 'Pilih tempat Anda bangun pagi',
    size: 'Luas',
    sleeps: 'Tamu',
    bed: 'Ranjang',
    from: 'mulai',
    night: '/ malam',
    only: (n: number) => `Tersisa ${n} di tanggal pilihan Anda`,
    amen: ['Kolam pribadi', 'Sarapan di villa', 'Antar jemput bandara', 'Wi-Fi 300 Mbps'],
    choose: 'Pilih villa ini',
    expLabel: 'Pengalaman',
    expTitle: 'Hari-hari yang tidak terburu-buru',
    exps: [
      { n: 'Senja di Pura Uluwatu', d: 'Tari kecak dan matahari terbenam, dengan pemandu lokal.', k: 'seaTemple' as PhotoKey, p: 'Rp 450 rb' },
      { n: 'Surfing pagi', d: 'Kelas privat di Padang Padang untuk pemula dan menengah.', k: 'wave' as PhotoKey, p: 'Rp 850 rb' },
      { n: 'Makan malam di tebing', d: 'Tujuh hidangan laut dari nelayan Jimbaran.', k: 'nightPool' as PhotoKey, p: 'Rp 1,6 jt' },
      { n: 'Sehari ke Nusa Penida', d: 'Speedboat pribadi ke Kelingking dan Crystal Bay.', k: 'cliffBeach' as PhotoKey, p: 'Rp 3,2 jt' },
    ],
    revLabel: 'Kata tamu',
    reviews: [
      ['Bangun dengan suara ombak dan kolam yang langsung menghadap laut. Stafnya mengingat nama kami sejak hari pertama.', 'Dimas & Ayu', 'Jakarta', 'pDimas'],
      ['Pesan langsung lewat website lebih murah dan dapat antar jemput gratis. Villa-nya persis seperti di foto.', 'Citra', 'Surabaya', 'pCitra'],
      ['Tempat paling tenang yang pernah kami tinggali di Bali. Makan malam di tebing itu wajib.', 'Raka', 'Singapura', 'pRaka'],
    ],
    locLabel: 'Lokasi',
    locTitle: 'Cukup dekat, cukup jauh.',
    locs: [
      ['Bandara Ngurah Rai', '35 menit'],
      ['Pantai Padang Padang', '12 menit'],
      ['Pura Luhur Uluwatu', '15 menit'],
      ['Jimbaran', '25 menit'],
    ],
    address: 'Jl. Labuansait, Pecatu, Kuta Selatan, Bali',
    rights: 'Arunika Villas Uluwatu',
  },
  en: {
    nav: ['Villas', 'Experiences', 'Dining', 'Location'],
    book: 'Book',
    kicker: 'Uluwatu, Bali · 9 private villas',
    h1a: 'On the edge of the cliff,',
    h1b: 'facing the Indian Ocean.',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    guests: 'Guests',
    adults: (n: number) => `${n} adult${n > 1 ? 's' : ''}`,
    search: 'Check availability',
    result: (n: number, v: number) => `${v} villas available for ${n} nights. Best rate when you book direct, no extra fees.`,
    introLabel: 'About Arunika',
    intro: 'Nine villas with private pools, built from limestone and reclaimed ironwood, 70 metres above the Uluwatu surf.',
    stats: [
      ['9', 'private villas'],
      ['70 m', 'above the sea'],
      ['12 min', 'to Padang Padang'],
      ['4.96', 'guest rating'],
    ],
    villasLabel: 'Villas',
    villasTitle: 'Choose where you wake up',
    size: 'Size',
    sleeps: 'Sleeps',
    bed: 'Bed',
    from: 'from',
    night: '/ night',
    only: (n: number) => `Only ${n} left for your dates`,
    amen: ['Private pool', 'In-villa breakfast', 'Airport transfer', '300 Mbps Wi-Fi'],
    choose: 'Choose this villa',
    expLabel: 'Experiences',
    expTitle: 'Days that are never rushed',
    exps: [
      { n: 'Sunset at Uluwatu Temple', d: 'Kecak dance and the sunset, with a local guide.', k: 'seaTemple' as PhotoKey, p: 'IDR 450k' },
      { n: 'Morning surf', d: 'Private lessons at Padang Padang for beginners and improvers.', k: 'wave' as PhotoKey, p: 'IDR 850k' },
      { n: 'Clifftop dinner', d: 'Seven seafood courses from Jimbaran fishermen.', k: 'nightPool' as PhotoKey, p: 'IDR 1.6m' },
      { n: 'A day on Nusa Penida', d: 'Private speedboat to Kelingking and Crystal Bay.', k: 'cliffBeach' as PhotoKey, p: 'IDR 3.2m' },
    ],
    revLabel: 'Guest reviews',
    reviews: [
      ['Waking up to the waves with a pool facing the sea. The staff knew our names from day one.', 'Dimas & Ayu', 'Jakarta', 'pDimas'],
      ['Booking direct on the website was cheaper and came with a free transfer. The villa looked exactly like the photos.', 'Citra', 'Surabaya', 'pCitra'],
      ['The quietest place we have stayed in Bali. The clifftop dinner is a must.', 'Raka', 'Singapore', 'pRaka'],
    ],
    locLabel: 'Location',
    locTitle: 'Close enough, far enough.',
    locs: [
      ['Ngurah Rai Airport', '35 min'],
      ['Padang Padang Beach', '12 min'],
      ['Uluwatu Temple', '15 min'],
      ['Jimbaran', '25 min'],
    ],
    address: 'Jl. Labuansait, Pecatu, South Kuta, Bali',
    rights: 'Arunika Villas Uluwatu',
  },
};

export default function ArunikaVillas() {
  const { lang } = useLang();
  const t = C[lang];
  const [inD, setIn] = useState('2027-01-14');
  const [outD, setOut] = useState('2027-01-18');
  const [adults, setAdults] = useState(2);
  const [shown, setShown] = useState(false);
  const [v, setV] = useState(0);
  const serif = { fontFamily: F.instrument };
  const nights = Math.max(1, Math.round((new Date(outD).getTime() - new Date(inD).getTime()) / 86400000));
  const villa = VILLAS[v];

  return (
    <div className="min-h-screen" style={{ fontFamily: F.interTight, background: SAND, color: SEA }}>
      {/* ---------- hero ---------- */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden text-white">
        <Pic k="cliffPool" sizes="100vw" priority className="scale-105" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,24,30,.55)_0%,rgba(6,24,30,.05)_35%,rgba(6,24,30,.2)_60%,rgba(6,24,30,.85)_100%)]" />
        <header className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 py-6 sm:px-10">
          <span className="text-[28px] leading-none" style={serif}>
            Arunika<span style={{ color: GOLD }}>.</span>
          </span>
          <nav className="hidden gap-9 text-[14px] text-white/85 md:flex">
            {t.nav.map((n) => (
              <a key={n} href="#" className="hover:text-white">
                {n}
              </a>
            ))}
          </nav>
          <a href="#villas" className="rounded-full border border-white/40 px-5 py-2.5 text-[14px] font-medium backdrop-blur-sm hover:bg-white hover:text-[#0f3b46]">
            {t.book}
          </a>
        </header>

        <div className="relative z-10 mx-auto mt-auto w-full max-w-[1400px] px-5 pb-28 sm:px-10 sm:pb-24">
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-white/80">{t.kicker}</p>
          <h1 className="mt-4 max-w-[1100px] text-[clamp(48px,8vw,128px)] leading-[0.92] tracking-[-0.02em]" style={serif}>
            {t.h1a} <em className="text-[#f1dcb4]">{t.h1b}</em>
          </h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setShown(true);
            }}
            className="mt-10 grid gap-2 rounded-[26px] bg-white/12 p-2 ring-1 ring-white/25 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]"
          >
            {[
              [t.checkIn, inD, setIn],
              [t.checkOut, outD, setOut],
            ].map(([l, val, set]) => (
              <label key={l as string} className="rounded-[20px] bg-white/10 px-5 py-3">
                <span className="block text-[12px] font-medium uppercase tracking-[0.14em] text-white/65">{l as string}</span>
                <input
                  type="date"
                  value={val as string}
                  onChange={(e) => (set as (s: string) => void)(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-[17px] font-medium text-white [color-scheme:dark] focus:outline-none"
                />
              </label>
            ))}
            <div className="flex items-center justify-between rounded-[20px] bg-white/10 px-5 py-3">
              <span>
                <span className="block text-[12px] font-medium uppercase tracking-[0.14em] text-white/65">{t.guests}</span>
                <span className="text-[17px] font-medium">{t.adults(adults)}</span>
              </span>
              <span className="flex gap-1.5">
                <button type="button" onClick={() => setAdults((a) => Math.max(1, a - 1))} className="grid h-9 w-9 place-items-center rounded-full bg-white/15 hover:bg-white/25" aria-label="-">
                  <Ic n="minus" size={15} />
                </button>
                <button type="button" onClick={() => setAdults((a) => Math.min(8, a + 1))} className="grid h-9 w-9 place-items-center rounded-full bg-white/15 hover:bg-white/25" aria-label="+">
                  <Ic n="plus" size={15} />
                </button>
              </span>
            </div>
            <button className="h-full min-h-14 rounded-[20px] px-7 text-[15px] font-semibold text-[#0f3b46] transition-transform hover:scale-[1.02]" style={{ background: '#f1dcb4' }}>
              {t.search}
            </button>
          </form>
          <p className={`mt-4 flex items-center gap-2 text-[14px] text-white/90 transition-all duration-500 ${shown ? 'opacity-100' : 'h-0 opacity-0'}`} role="status">
            {shown && (
              <>
                <Ic n="check" size={16} stroke={2.4} className="text-[#f1dcb4]" />
                {t.result(nights, adults > 2 ? 1 : 5)}
              </>
            )}
          </p>
        </div>
      </section>

      {/* ---------- intro ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 sm:py-28">
        <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-[#0f3b46]/60">{t.introLabel}</p>
        <p className="mt-6 max-w-[1100px] text-[clamp(30px,4vw,58px)] leading-[1.08] tracking-[-0.01em]" style={serif}>
          {t.intro}
        </p>
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-[#0f3b46]/12 lg:grid-cols-4">
          {t.stats.map(([a, b]) => (
            <div key={b} className="px-6 py-7" style={{ background: SAND }}>
              <dt className="text-[clamp(40px,4.6vw,64px)] leading-none" style={serif}>
                {a}
              </dt>
              <dd className="mt-2 text-[14px] text-[#0f3b46]/65">{b}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- villa ---------- */}
      <section id="villas" className="text-[#f4efe6]" style={{ background: SEA }}>
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 sm:py-28">
          <p className="text-[13px] font-medium uppercase tracking-[0.22em]" style={{ color: GOLD }}>
            {t.villasLabel}
          </p>
          <h2 className="mt-4 text-[clamp(40px,5.4vw,80px)] leading-[0.98]" style={serif}>
            {t.villasTitle}
          </h2>
          <div className="mt-12 grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="flex flex-col">
              <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
                {VILLAS.map((x, n) => (
                  <button
                    key={x.n}
                    type="button"
                    onClick={() => setV(n)}
                    aria-pressed={v === n}
                    className={`shrink-0 rounded-full px-5 py-3 text-left text-[15px] transition-colors lg:rounded-none lg:border-b lg:border-white/15 lg:px-0 lg:py-6 ${v === n ? 'bg-white/15 lg:bg-transparent' : 'text-white/55 hover:text-white'}`}
                  >
                    <span className="lg:text-[38px] lg:leading-none" style={serif}>
                      {x.n}
                    </span>
                    <span className="hidden lg:mt-2 lg:block lg:text-[14px] lg:text-white/55">
                      {x.size} m² · {x.guests} {t.sleeps.toLowerCase()} · {t.from} {rp(x.price)}
                    </span>
                  </button>
                ))}
              </div>
              <ul className="mt-8 grid grid-cols-2 gap-3 text-[14px] text-white/80 lg:mt-auto">
                {t.amen.map((a, n) => (
                  <li key={a} className="flex items-center gap-2.5">
                    <Ic n={['pool', 'coffee', 'car', 'wifi'][n]} size={18} style={{ color: GOLD }} />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="relative aspect-[16/11] overflow-hidden rounded-[30px]">
                {VILLAS.map((x, n) => (
                  <div key={x.n} className={`absolute inset-0 transition-all duration-700 ${v === n ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}>
                    <Pic k={x.k} sizes="(max-width: 1024px) 92vw, 60vw" />
                  </div>
                ))}
                <span className="absolute left-4 top-4 rounded-full bg-[#0f3b46]/80 px-4 py-2 text-[13px] font-medium backdrop-blur">{t.only(villa.left)}</span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-[20px] bg-white/15">
                {[
                  [t.size, `${villa.size} m²`],
                  [t.sleeps, String(villa.guests)],
                  [t.bed, villa.beds],
                ].map(([k, val]) => (
                  <div key={k} className="px-4 py-4" style={{ background: SEA }}>
                    <p className="text-[12px] uppercase tracking-[0.14em] text-white/50">{k}</p>
                    <p className="mt-1 text-[18px] font-medium">{val}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p>
                  <span className="text-[14px] text-white/60">{t.from} </span>
                  <span className="text-[34px] leading-none" style={serif}>
                    {rp(villa.price)}
                  </span>
                  <span className="text-[14px] text-white/60"> {t.night}</span>
                </p>
                <button type="button" className="h-12 rounded-full px-6 text-[15px] font-semibold text-[#0f3b46]" style={{ background: '#f1dcb4' }}>
                  {t.choose}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- pengalaman ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 sm:py-28">
        <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-[#0f3b46]/60">{t.expLabel}</p>
        <h2 className="mt-4 text-[clamp(40px,5.4vw,80px)] leading-[0.98]" style={serif}>
          {t.expTitle}
        </h2>
        <div className="no-scrollbar -mx-5 mt-12 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
          {t.exps.map((e) => (
            <article key={e.n} className="group w-[80%] shrink-0 snap-start sm:w-auto">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[26px]">
                <Pic k={e.k} sizes="(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 24vw" className="transition-transform duration-[1.2s] group-hover:scale-105" />
                <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-semibold">{e.p}</span>
              </div>
              <h3 className="mt-4 text-[26px] leading-tight" style={serif}>
                {e.n}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#0f3b46]/70">{e.d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- ulasan ---------- */}
      <section className="bg-[#e9e1d3]">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 sm:px-10 sm:py-24 lg:grid-cols-[0.6fr_1.4fr]">
          <div>
            <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-[#0f3b46]/60">{t.revLabel}</p>
            <p className="mt-4 text-[120px] leading-none" style={serif}>
              {lang === 'id' ? '4,96' : '4.96'}
            </p>
            <div className="mt-2 flex gap-1" style={{ color: GOLD }}>
              {[0, 1, 2, 3, 4].map((s) => (
                <svg key={s} viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              ))}
            </div>
            <p className="mt-2 text-[14px] text-[#0f3b46]/60">{lang === 'id' ? 'dari 318 ulasan terverifikasi' : 'from 318 verified reviews'}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {t.reviews.map(([q, n, c, k]) => (
              <figure key={n} className="flex flex-col rounded-[24px] p-6" style={{ background: SAND }}>
                <blockquote className="text-[16px] leading-relaxed">“{q}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-6">
                  <Face k={k as PhotoKey} size={42} />
                  <span>
                    <span className="block text-[15px] font-semibold">{n}</span>
                    <span className="text-[13px] text-[#0f3b46]/60">{c}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- lokasi ---------- */}
      <section className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 sm:px-10 sm:py-28 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-[#0f3b46]/60">{t.locLabel}</p>
          <h2 className="mt-4 text-[clamp(40px,5vw,72px)] leading-[0.98]" style={serif}>
            {t.locTitle}
          </h2>
          <ul className="mt-10 divide-y divide-[#0f3b46]/12 border-y border-[#0f3b46]/12">
            {t.locs.map(([a, b]) => (
              <li key={a} className="flex items-center justify-between py-4 text-[17px]">
                {a}
                <span className="text-[#0f3b46]/60">{b}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-[15px] text-[#0f3b46]/70">
            <Ic n="pin" size={17} />
            {t.address}
          </p>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[32px] sm:aspect-[4/3]">
          <Pic k="seaTemple" sizes="(max-width: 1024px) 92vw, 46vw" />
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-[20px] bg-white/90 px-5 py-4 backdrop-blur">
            <span>
              <span className="block text-[12px] font-medium uppercase tracking-[0.16em] text-[#0f3b46]/60">{lang === 'id' ? '15 menit dari villa' : '15 minutes from the villas'}</span>
              <span className="text-[22px] leading-tight" style={serif}>
                Pura Luhur Uluwatu
              </span>
            </span>
            <a href="#" className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[#f4efe6]" style={{ background: SEA }} aria-label="Maps">
              <Ic n="arrowUR" size={18} />
            </a>
          </div>
        </div>
      </section>

      <footer className="text-[#f4efe6]" style={{ background: SEA }}>
        <div className="mx-auto max-w-[1400px] px-5 pb-28 pt-16 sm:px-10">
          <p className="text-[clamp(72px,16vw,240px)] leading-[0.85]" style={serif}>
            Arunika<span style={{ color: GOLD }}>.</span>
          </p>
          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-[13px] text-white/60 sm:flex-row">
            <span>© 2026 {t.rights}</span>
            <span>reservations@arunika.example · +62 361 000 000</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
