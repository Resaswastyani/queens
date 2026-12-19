'use client';

import { useMemo, useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { F } from './fonts';

/* Demo: landing page perumahan di Sleman dengan simulasi KPR. Developer, unit, dan harga ilustrasi. */

const FOREST = '#2f4a32';
const PAPER = '#f3f0e6';
const OCHRE = '#d9a441';

type Unit = { n: string; lt: number; lb: number; bed: number; bath: number; price: number; k: PhotoKey; inside: PhotoKey; left: number };
const UNITS: Unit[] = [
  { n: 'Kenari', lt: 90, lb: 45, bed: 2, bath: 1, price: 685000000, k: 'familyHouse', inside: 'brightRoom', left: 6 },
  { n: 'Cemara', lt: 112, lb: 70, bed: 3, bath: 2, price: 985000000, k: 'porchHouse', inside: 'livingWarm', left: 3 },
  { n: 'Jati', lt: 144, lb: 110, bed: 4, bath: 3, price: 1450000000, k: 'palmHouse', inside: 'openLiving', left: 2 },
];

const C = {
  id: {
    nav: ['Tipe rumah', 'Simulasi KPR', 'Fasilitas', 'Lokasi'],
    visit: 'Jadwalkan survei',
    tag: 'Sleman, Yogyakarta · 148 unit · SHM',
    h1a: 'Rumah tumbuh,',
    h1b: 'keluarga tumbuh.',
    lead: 'Perumahan asri 12 menit dari Jalan Kaliurang, dengan taman di setiap blok dan jalur sepeda keliling kawasan.',
    from: 'mulai',
    promo: 'Promo akhir tahun: gratis biaya KPR & AJB sampai 31 Desember',
    typesLabel: 'Tipe rumah',
    typesTitle: 'Tiga tipe, satu kawasan yang tenang',
    lt: 'Luas tanah',
    lb: 'Luas bangunan',
    bed: 'Kamar tidur',
    bath: 'Kamar mandi',
    left: (n: number) => `sisa ${n} unit`,
    simulate: 'Simulasikan KPR tipe ini',
    kprLabel: 'Simulasi KPR',
    kprTitle: 'Hitung cicilan sebelum datang ke kantor pemasaran',
    price: 'Harga rumah',
    dp: 'Uang muka',
    tenor: 'Tenor',
    years: 'tahun',
    rate: 'Bunga fix (per tahun)',
    monthly: 'Cicilan per bulan',
    loan: 'Pokok pinjaman',
    income: 'Penghasilan minimum yang disarankan',
    note: 'Perhitungan anuitas, bunga fix selama tenor. Angka akhir mengikuti persetujuan bank.',
    banks: 'Bank rekanan',
    facLabel: 'Fasilitas',
    fac: [
      ['Taman di setiap blok', 'leaf'],
      ['Jalur sepeda 1,8 km', 'route'],
      ['Keamanan 24 jam & CCTV', 'shield'],
      ['Masjid & ruang serbaguna', 'home'],
      ['Kolam renang keluarga', 'pool'],
      ['Air PDAM & sumur dalam', 'drop'],
    ],
    locLabel: 'Akses',
    locs: [
      ['Jalan Kaliurang', '12 menit'],
      ['Universitas Gadjah Mada', '18 menit'],
      ['Pakuwon Mall Jogja', '15 menit'],
      ['RS Panti Nugroho', '9 menit'],
      ['Bandara YIA (via tol)', '55 menit'],
    ],
    agent: 'Konsultan pemasaran',
    agentName: 'Yoga Prasetyo',
    agentNote: 'Balas dalam 5 menit, Senin – Minggu 08.00 – 20.00',
    chat: 'Chat WhatsApp',
    legal: 'PT Griya Asri Lestari · Anggota REI · Izin PBG No. 503/0128/2025',
  },
  en: {
    nav: ['House types', 'Mortgage', 'Facilities', 'Location'],
    visit: 'Book a site visit',
    tag: 'Sleman, Yogyakarta · 148 homes · Freehold',
    h1a: 'Homes that grow,',
    h1b: 'families that grow.',
    lead: 'A green neighbourhood 12 minutes from Jalan Kaliurang, with a park on every block and a cycling loop around the estate.',
    from: 'from',
    promo: 'Year-end offer: free mortgage and deed fees until 31 December',
    typesLabel: 'House types',
    typesTitle: 'Three types, one quiet neighbourhood',
    lt: 'Land',
    lb: 'Building',
    bed: 'Bedrooms',
    bath: 'Bathrooms',
    left: (n: number) => `${n} homes left`,
    simulate: 'Simulate a mortgage for this type',
    kprLabel: 'Mortgage calculator',
    kprTitle: 'Work out your instalment before visiting the sales office',
    price: 'House price',
    dp: 'Down payment',
    tenor: 'Term',
    years: 'years',
    rate: 'Fixed rate (per year)',
    monthly: 'Monthly instalment',
    loan: 'Loan amount',
    income: 'Suggested minimum income',
    note: 'Annuity calculation with a fixed rate for the whole term. Final figures depend on bank approval.',
    banks: 'Partner banks',
    facLabel: 'Facilities',
    fac: [
      ['A park on every block', 'leaf'],
      ['1.8 km cycling loop', 'route'],
      ['24-hour security & CCTV', 'shield'],
      ['Mosque & community hall', 'home'],
      ['Family swimming pool', 'pool'],
      ['Mains water & deep well', 'drop'],
    ],
    locLabel: 'Access',
    locs: [
      ['Jalan Kaliurang', '12 min'],
      ['Gadjah Mada University', '18 min'],
      ['Pakuwon Mall Jogja', '15 min'],
      ['Panti Nugroho Hospital', '9 min'],
      ['YIA Airport (toll road)', '55 min'],
    ],
    agent: 'Sales consultant',
    agentName: 'Yoga Prasetyo',
    agentNote: 'Replies within 5 minutes, Monday – Sunday 8am – 8pm',
    chat: 'Chat on WhatsApp',
    legal: 'PT Griya Asri Lestari · REI member · Building permit No. 503/0128/2025',
  },
};

const jt = (n: number, lang: 'id' | 'en') =>
  n >= 1e9
    ? `${(n / 1e9).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { maximumFractionDigits: 2 })} ${lang === 'id' ? 'M' : 'B'}`
    : `${Math.round(n / 1e6)} ${lang === 'id' ? 'jt' : 'M'}`;

export default function GriyaAsri() {
  const { lang } = useLang();
  const t = C[lang];
  const [u, setU] = useState(1);
  const [price, setPrice] = useState(UNITS[1].price);
  const [dp, setDp] = useState(20);
  const [tenor, setTenor] = useState(15);
  const [rate, setRate] = useState(7.25);
  const serif = { fontFamily: F.fraunces };
  const unit = UNITS[u];

  const calc = useMemo(() => {
    const loan = price * (1 - dp / 100);
    const r = rate / 100 / 12;
    const n = tenor * 12;
    const m = (loan * r) / (1 - Math.pow(1 + r, -n));
    return { loan, m, income: m / 0.35 };
  }, [price, dp, tenor, rate]);

  const pickUnit = (i: number) => {
    setU(i);
    setPrice(UNITS[i].price);
  };

  return (
    <div className="min-h-screen" style={{ fontFamily: F.dmSans, background: PAPER, color: FOREST }}>
      {/* ---------- hero ---------- */}
      <section className="relative min-h-[100svh] overflow-hidden text-white">
        <Pic k="palmHouse" sizes="100vw" priority />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,32,22,.6)_0%,rgba(20,32,22,.1)_40%,rgba(20,32,22,.75)_100%)]" />
        <header className="relative z-10 mx-auto flex max-w-[1380px] items-center justify-between px-5 py-6 sm:px-10">
          <span className="flex items-center gap-2.5 text-[20px] font-semibold tracking-[-0.01em]" style={serif}>
            <span className="grid h-9 w-9 place-items-center rounded-full" style={{ background: OCHRE, color: FOREST }}>
              <Ic n="home" size={18} stroke={2.2} />
            </span>
            Griya Asri
          </span>
          <nav className="hidden gap-8 text-[14px] text-white/85 lg:flex">
            {t.nav.map((n) => (
              <a key={n} href="#" className="hover:text-white">
                {n}
              </a>
            ))}
          </nav>
          <a href="#kpr" className="rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold" style={{ color: FOREST }}>
            {t.visit}
          </a>
        </header>
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-88px)] max-w-[1380px] flex-col justify-end px-5 pb-28 sm:px-10 sm:pb-20">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[13px] font-medium backdrop-blur">
            <Ic n="pin" size={14} />
            {t.tag}
          </p>
          <h1 className="mt-5 text-[clamp(48px,8vw,128px)] font-medium leading-[0.92] tracking-[-0.03em]" style={serif}>
            {t.h1a}
            <br />
            <em className="font-normal" style={{ color: '#f3d48f' }}>
              {t.h1b}
            </em>
          </h1>
          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-[520px] text-[17px] leading-relaxed text-white/85">{t.lead}</p>
            <div className="flex items-center gap-4 rounded-[22px] bg-white/12 p-3 pr-5 backdrop-blur-xl ring-1 ring-white/20">
              <span className="rounded-[16px] px-4 py-3 text-center" style={{ background: OCHRE, color: FOREST }}>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.1em]">{t.from}</span>
                <span className="text-[24px] font-semibold leading-none" style={serif}>
                  Rp {jt(UNITS[0].price, lang)}
                </span>
              </span>
              <span className="max-w-[220px] text-[14px] leading-snug text-white/90">{t.promo}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- tipe ---------- */}
      <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-10 sm:py-28">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em]" style={{ color: OCHRE }}>
          {t.typesLabel}
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[720px] text-[clamp(36px,4.6vw,68px)] font-medium leading-[1] tracking-[-0.025em]" style={serif}>
            {t.typesTitle}
          </h2>
          <div className="flex gap-1 rounded-full bg-[#2f4a32]/8 p-1">
            {UNITS.map((x, i) => (
              <button
                key={x.n}
                type="button"
                onClick={() => pickUnit(i)}
                aria-pressed={u === i}
                className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors ${u === i ? 'bg-[#2f4a32] text-white' : 'hover:bg-white'}`}
              >
                {x.n} {x.lb}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] sm:aspect-auto sm:min-h-[440px]">
              {UNITS.map((x, i) => (
                <div key={x.n} className={`absolute inset-0 transition-opacity duration-700 ${u === i ? 'opacity-100' : 'opacity-0'}`}>
                  <Pic k={x.k} sizes="(max-width: 640px) 92vw, 46vw" />
                </div>
              ))}
              <span className="absolute left-4 top-4 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold">
                {lang === 'id' ? 'Tipe' : 'Type'} {unit.n} {unit.lb}/{unit.lt}
              </span>
            </div>
            <div className="relative hidden overflow-hidden rounded-[28px] sm:block">
              {UNITS.map((x, i) => (
                <div key={x.n} className={`absolute inset-0 transition-opacity duration-700 ${u === i ? 'opacity-100' : 'opacity-0'}`}>
                  <Pic k={x.inside} sizes="30vw" />
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col rounded-[28px] bg-white p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <p className="text-[46px] font-medium leading-none" style={serif}>
                {unit.n}
              </p>
              <span className="rounded-full bg-[#d9a441]/20 px-3 py-1.5 text-[13px] font-semibold text-[#8a6418]">{t.left(unit.left)}</span>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-[#2f4a32]/10">
              {[
                [t.lt, `${unit.lt} m²`, 'area'],
                [t.lb, `${unit.lb} m²`, 'home'],
                [t.bed, String(unit.bed), 'bed'],
                [t.bath, String(unit.bath), 'bath'],
              ].map(([a, b, ic]) => (
                <div key={a} className="bg-white p-4">
                  <dt className="flex items-center gap-1.5 text-[13px] text-[#2f4a32]/60">
                    <Ic n={ic} size={15} />
                    {a}
                  </dt>
                  <dd className="mt-1 text-[22px] font-semibold">{b}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[14px] text-[#2f4a32]/60">{t.from}</p>
            <p className="text-[38px] font-semibold leading-none tracking-[-0.02em] tabular-nums">{rp(unit.price)}</p>
            <a href="#kpr" className="mt-auto flex h-13 items-center justify-center gap-2 rounded-full pt-0 text-[15px] font-semibold text-white" style={{ background: FOREST, minHeight: 52, marginTop: 28 }}>
              {t.simulate}
              <Ic n="arrow" size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- KPR ---------- */}
      <section id="kpr" style={{ background: FOREST }} className="text-white">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-5 py-20 sm:px-10 sm:py-28 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em]" style={{ color: OCHRE }}>
              {t.kprLabel}
            </p>
            <h2 className="mt-4 text-[clamp(34px,4.2vw,60px)] font-medium leading-[1.02] tracking-[-0.02em]" style={serif}>
              {t.kprTitle}
            </h2>
            <div className="mt-10 grid gap-7">
              {[
                [t.price, rp(price), price, 500000000, 2000000000, 5000000, setPrice],
                [t.dp, `${dp}% · ${rp(price * (dp / 100))}`, dp, 10, 50, 5, setDp],
                [t.tenor, `${tenor} ${t.years}`, tenor, 5, 25, 1, setTenor],
                [t.rate, `${rate.toFixed(2).replace('.', lang === 'id' ? ',' : '.')}%`, rate, 4, 12, 0.25, setRate],
              ].map(([l, shown, val, min, max, step, set]) => (
                <label key={l as string} className="block">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-[14px] text-white/65">{l as string}</span>
                    <span className="text-[18px] font-semibold tabular-nums">{shown as string}</span>
                  </span>
                  <input
                    type="range"
                    min={min as number}
                    max={max as number}
                    step={step as number}
                    value={val as number}
                    onChange={(e) => (set as (n: number) => void)(Number(e.target.value))}
                    className="mt-3 w-full accent-[#d9a441]"
                  />
                </label>
              ))}
            </div>
          </div>
          <div className="flex flex-col rounded-[32px] p-7 sm:p-10" style={{ background: PAPER, color: FOREST }}>
            <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-[#2f4a32]/60">{t.monthly}</p>
            <p className="mt-3 text-[clamp(44px,5.4vw,76px)] font-medium leading-none tracking-[-0.03em] tabular-nums" style={serif}>
              {rp(Math.round(calc.m / 1000) * 1000)}
            </p>
            <div className="mt-8 h-3 overflow-hidden rounded-full bg-[#2f4a32]/10">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${100 - dp}%`, background: FOREST }} />
            </div>
            <dl className="mt-6 grid gap-4 border-t border-[#2f4a32]/12 pt-6">
              {[
                [t.loan, rp(Math.round(calc.loan))],
                [t.income, rp(Math.round(calc.income / 100000) * 100000)],
              ].map(([a, b]) => (
                <div key={a} className="flex items-baseline justify-between gap-4">
                  <dt className="text-[15px] text-[#2f4a32]/70">{a}</dt>
                  <dd className="text-[18px] font-semibold tabular-nums">{b}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[13px] leading-relaxed text-[#2f4a32]/55">{t.note}</p>
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
              <span className="mr-1 text-[13px] text-[#2f4a32]/60">{t.banks}</span>
              {['Bank Nusa', 'Bank Mandala', 'Bank Arta Syariah'].map((b) => (
                <span key={b} className="rounded-full border border-[#2f4a32]/15 px-3 py-1.5 text-[13px] font-semibold">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- fasilitas + galeri ---------- */}
      <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-10 sm:py-28">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em]" style={{ color: OCHRE }}>
          {t.facLabel}
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] lg:col-span-2 lg:row-span-2 lg:aspect-auto">
            <Pic k="poolHouse" sizes="(max-width: 1024px) 92vw, 46vw" />
          </div>
          {(['kitchen', 'bedroom', 'plantLiving', 'whiteHouse'] as PhotoKey[]).map((k) => (
            <div key={k} className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
              <Pic k={k} sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw" />
            </div>
          ))}
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.fac.map(([n, ic]) => (
            <li key={n} className="flex items-center gap-3 text-[17px] font-medium">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#2f4a32]/8">
                <Ic n={ic} size={19} />
              </span>
              {n}
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- akses + agen ---------- */}
      <section className="mx-auto grid max-w-[1380px] gap-6 px-5 pb-28 sm:px-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[28px] bg-white p-6 sm:p-9">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em]" style={{ color: OCHRE }}>
            {t.locLabel}
          </p>
          <ul className="mt-5 divide-y divide-[#2f4a32]/10">
            {t.locs.map(([a, b]) => (
              <li key={a} className="flex items-center justify-between gap-4 py-4 text-[17px]">
                <span className="flex items-center gap-3">
                  <Ic n="pin" size={17} style={{ color: OCHRE }} />
                  {a}
                </span>
                <span className="shrink-0 font-semibold tabular-nums">{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col rounded-[28px] p-6 text-white sm:p-9" style={{ background: OCHRE }}>
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#2f4a32]/75">{t.agent}</p>
          <div className="mt-5 flex items-center gap-4">
            <Face k="pYoga" size={64} />
            <span>
              <span className="block text-[24px] font-medium leading-tight text-[#1f3322]" style={serif}>
                {t.agentName}
              </span>
              <span className="text-[14px] text-[#2f4a32]/80">{t.agentNote}</span>
            </span>
          </div>
          <a href="#" className="mt-auto flex h-14 items-center justify-center gap-2 rounded-full text-[16px] font-semibold text-white" style={{ background: FOREST, marginTop: 32 }}>
            <Ic n="chat" size={18} />
            {t.chat}
          </a>
        </div>
      </section>

      <footer style={{ background: FOREST }} className="text-white/70">
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-3 px-5 pb-28 pt-10 text-[13px] sm:flex-row sm:px-10">
          <span>© 2026 Griya Asri Residence</span>
          <span>{t.legal}</span>
        </div>
      </footer>
    </div>
  );
}
