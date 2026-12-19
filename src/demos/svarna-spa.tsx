'use client';

import { useMemo, useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { F } from './fonts';

/* Demo: website spa dan hammam di Ubud. Brand dan data ilustrasi. */

const INK = '#3b2e22';
const CLAY = '#b5643c';

type Ritual = { n: string; d: number; p: number; t: { id: string; en: string }; k: PhotoKey };

const RITUALS: Record<'massage' | 'face' | 'couple', Ritual[]> = {
  massage: [
    { n: 'Svarna Signature', d: 90, p: 685000, k: 'baliMassage', t: { id: 'Pijat Bali dengan minyak kelapa hangat, batu lava, dan kompres rempah.', en: 'Balinese massage with warm coconut oil, lava stones, and herbal compress.' } },
    { n: 'Hot Stone Ritual', d: 75, p: 590000, k: 'hotStone', t: { id: 'Batu basal hangat untuk otot punggung dan bahu yang kaku.', en: 'Warm basalt stones for tight back and shoulder muscles.' } },
    { n: 'Boreh Body Scrub', d: 60, p: 450000, k: 'oilMassage', t: { id: 'Lulur tradisional jahe, cengkeh, dan beras untuk menghangatkan tubuh.', en: 'Traditional scrub of ginger, clove, and rice to warm the body.' } },
  ],
  face: [
    { n: 'Glow Facial', d: 60, p: 520000, k: 'facial', t: { id: 'Pembersihan, eksfoliasi enzim pepaya, dan masker madu hutan.', en: 'Cleanse, papaya enzyme exfoliation, and wild honey mask.' } },
    { n: 'Jade Lift', d: 45, p: 430000, k: 'oilDrop', t: { id: 'Pijat wajah dengan roller giok untuk mengurangi bengkak.', en: 'Facial massage with a jade roller to reduce puffiness.' } },
  ],
  couple: [
    { n: 'Dua Hati', d: 120, p: 1650000, k: 'towels', t: { id: 'Hammam berdua, pijat bersamaan, dan mandi bunga di ruang pribadi.', en: 'Private hammam, side-by-side massage, and flower bath for two.' } },
    { n: 'Sunset Soak', d: 90, p: 1280000, k: 'bathtub', t: { id: 'Berendam air rempah dan teh jahe hangat menjelang senja.', en: 'Herbal soak and warm ginger tea as the sun goes down.' } },
  ],
};

const C = {
  id: {
    nav: ['Ritual', 'Hammam', 'Voucher', 'Kontak'],
    book: 'Reservasi',
    place: 'Spa & Hammam · Ubud, Bali',
    h1a: 'Kembali hangat,',
    h1b: 'pelan-pelan.',
    lead: 'Hammam batu, pijat Bali, dan kolam dingin di tepi lembah Sayan. Datang lelah, pulang ringan.',
    cta: 'Pilih ritual',
    open: 'Buka setiap hari 09.00 – 21.00',
    rooms: [
      ['38', 'Hammam', 'Uap lembap di ruang marmer, untuk membuka pori dan melemaskan otot.'],
      ['46', 'Sauna kayu', 'Panas kering dari kayu ulin, cukup 12 menit.'],
      ['16', 'Kolam dingin', 'Bilas cepat untuk menutup sesi panas.'],
      ['29', 'Kolam batu', 'Berendam santai menghadap pepohonan.'],
    ],
    roomsLabel: 'Suhu yang kami jaga setiap hari',
    ritualsLabel: 'Menu ritual',
    ritualsTitle: 'Dipilih sesuai kebutuhan tubuh Anda',
    tabs: { massage: 'Pijat & tubuh', face: 'Wajah', couple: 'Berdua' },
    min: 'menit',
    bookLabel: 'Reservasi',
    bookTitle: 'Pilih jam, kami siapkan ruangnya.',
    ritual: 'Ritual',
    date: 'Tanggal',
    time: 'Jam',
    guests: 'Tamu',
    total: 'Total',
    confirm: 'Konfirmasi reservasi',
    full: 'penuh',
    done: 'Reservasi diterima',
    doneText: (n: string, d: string, t: string) => `${n}, ${d} pukul ${t}. Konfirmasi dikirim ke WhatsApp Anda.`,
    again: 'Ubah reservasi',
    quote: 'Seperti dipeluk air hangat. Terapisnya tahu persis di mana bahu saya menahan lelah.',
    quoteBy: 'Laras, tamu dari Jakarta',
    giftTitle: 'Voucher hadiah',
    giftText: 'Berikan satu sore yang tenang. Voucher digital dikirim lewat email dalam 5 menit.',
    giftCta: 'Beli voucher',
    address: 'Jl. Raya Sanggingan No. 88, Ubud, Gianyar, Bali',
    rights: 'Svarna Spa & Hammam',
    days: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  },
  en: {
    nav: ['Rituals', 'Hammam', 'Gift vouchers', 'Contact'],
    book: 'Book',
    place: 'Spa & Hammam · Ubud, Bali',
    h1a: 'Warm up again,',
    h1b: 'slowly.',
    lead: 'A stone hammam, Balinese massage, and a cold plunge on the edge of the Sayan valley. Arrive tired, leave light.',
    cta: 'Choose a ritual',
    open: 'Open daily 9am – 9pm',
    rooms: [
      ['38', 'Hammam', 'Moist steam in a marble room to open the pores and loosen the muscles.'],
      ['46', 'Wood sauna', 'Dry heat from ironwood. Twelve minutes is enough.'],
      ['16', 'Cold plunge', 'A quick dip to close a hot session.'],
      ['29', 'Stone pool', 'A slow soak facing the trees.'],
    ],
    roomsLabel: 'Temperatures we keep every day',
    ritualsLabel: 'Ritual menu',
    ritualsTitle: 'Chosen for what your body needs',
    tabs: { massage: 'Massage & body', face: 'Face', couple: 'For two' },
    min: 'min',
    bookLabel: 'Booking',
    bookTitle: 'Pick a time, we’ll prepare the room.',
    ritual: 'Ritual',
    date: 'Date',
    time: 'Time',
    guests: 'Guests',
    total: 'Total',
    confirm: 'Confirm booking',
    full: 'full',
    done: 'Booking received',
    doneText: (n: string, d: string, t: string) => `${n}, ${d} at ${t}. Confirmation sent to your WhatsApp.`,
    again: 'Change booking',
    quote: 'Like being held by warm water. The therapist knew exactly where my shoulders were holding on.',
    quoteBy: 'Laras, guest from Jakarta',
    giftTitle: 'Gift vouchers',
    giftText: 'Give someone a quiet afternoon. Digital vouchers arrive by email within 5 minutes.',
    giftCta: 'Buy a voucher',
    address: 'Jl. Raya Sanggingan No. 88, Ubud, Gianyar, Bali',
    rights: 'Svarna Spa & Hammam',
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
};

const SLOTS = ['10.00', '11.30', '13.00', '14.30', '16.00', '17.30', '19.00'];
const FULL = new Set(['0-11.30', '0-16.00', '1-13.00', '2-10.00', '2-17.30', '4-14.30', '5-11.30', '5-19.00']);
// Tanggal demo tetap supaya tampilan sama setiap kali dibuka.
const START = new Date(2026, 11, 21);

export default function SvarnaSpa() {
  const { lang } = useLang();
  const t = C[lang];
  const [tab, setTab] = useState<keyof typeof RITUALS>('massage');
  const [hover, setHover] = useState(0);
  const [pick, setPick] = useState('Svarna Signature');
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState('14.30');
  const [guests, setGuests] = useState(1);
  const [done, setDone] = useState(false);

  const all = useMemo(() => Object.values(RITUALS).flat(), []);
  const ritual = all.find((r) => r.n === pick) ?? all[0];
  const days = Array.from({ length: 7 }, (_, n) => new Date(START.getTime() + n * 86400000));
  const dLabel = (d: Date) => `${t.days[d.getDay()]}, ${d.getDate()} ${t.months[d.getMonth()]}`;
  const list = RITUALS[tab];
  const serif = { fontFamily: F.cormorant };

  return (
    <div className="min-h-screen bg-[#efe6d8]" style={{ fontFamily: F.manrope, color: INK }}>
      {/* ---------- nav ---------- */}
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto grid max-w-[1360px] grid-cols-[1fr_auto_1fr] items-center px-5 py-6 sm:px-10">
          <nav className="hidden gap-7 text-[14px] lg:flex">
            {t.nav.map((n) => (
              <a key={n} href="#" className="opacity-75 hover:opacity-100">
                {n}
              </a>
            ))}
          </nav>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-current/20 lg:hidden" aria-label="Menu">
            <Ic n="menu" size={18} />
          </button>
          <span className="text-center text-[26px] tracking-[0.32em]" style={serif}>
            SVARNA
          </span>
          <a href="#book" className="justify-self-end rounded-full bg-[#3b2e22] px-5 py-2.5 text-[14px] font-semibold text-[#efe6d8] hover:bg-black">
            {t.book}
          </a>
        </div>
      </header>

      {/* ---------- hero ---------- */}
      <section className="relative mx-auto grid max-w-[1360px] items-center gap-10 px-5 pb-16 pt-28 sm:px-10 lg:min-h-[100svh] lg:grid-cols-[1.05fr_0.95fr] lg:pb-10 lg:pt-24">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#b5643c]">{t.place}</p>
          <h1 className="mt-6 text-[clamp(52px,7.6vw,112px)] font-light leading-[0.92] tracking-[-0.02em]" style={serif}>
            {t.h1a}
            <br />
            <em className="font-normal text-[#b5643c]">{t.h1b}</em>
          </h1>
          <p className="mt-7 max-w-[460px] text-[17px] leading-relaxed text-[#3b2e22]/75">{t.lead}</p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a href="#rituals" className="inline-flex h-13 items-center gap-3 rounded-full bg-[#b5643c] py-3.5 pl-6 pr-3 text-[15px] font-semibold text-white hover:bg-[#9e5430]">
              {t.cta}
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20">
                <Ic n="arrow" size={16} />
              </span>
            </a>
            <span className="flex items-center gap-2 text-[14px] text-[#3b2e22]/70">
              <Ic n="clock" size={16} />
              {t.open}
            </span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[36px] bg-[#d9cbb6]">
            <Pic k="baliMassage" sizes="(max-width: 1024px) 90vw, 520px" priority />
          </div>
          <div className="absolute -left-4 bottom-10 rounded-[28px] bg-[#efe6d8] px-6 py-5 shadow-[0_30px_60px_-30px_rgba(59,46,34,.5)] sm:-left-12">
            <p className="text-[72px] font-light leading-none" style={serif}>
              38<span className="align-top text-[30px]">°C</span>
            </p>
            <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#b5643c]">Hammam</p>
          </div>
          <div className="absolute -right-3 top-12 hidden h-28 w-28 place-items-center rounded-full bg-[#3b2e22] text-center text-[#efe6d8] sm:grid">
            <span className="text-[12px] leading-tight tracking-[0.14em]">
              <span className="block text-[30px] tracking-normal" style={serif}>
                4.9
              </span>
              GOOGLE · 1.2K
            </span>
          </div>
        </div>
      </section>

      {/* ---------- suhu ---------- */}
      <section className="border-y border-[#3b2e22]/12 bg-[#e7dccb]">
        <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-10">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#3b2e22]/60">{t.roomsLabel}</p>
          <div className="no-scrollbar -mx-5 mt-8 flex snap-x gap-px overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
            {t.rooms.map(([deg, n, d]) => (
              <div key={n} className="w-[78%] shrink-0 snap-start border-l border-[#3b2e22]/15 py-2 pl-6 pr-4 sm:w-auto">
                <p className="text-[clamp(64px,7vw,104px)] font-light leading-none" style={serif}>
                  {deg}
                  <span className="align-top text-[0.4em]">°</span>
                </p>
                <p className="mt-3 text-[17px] font-semibold">{n}</p>
                <p className="mt-1.5 max-w-[260px] text-[14.5px] leading-relaxed text-[#3b2e22]/65">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- ritual ---------- */}
      <section id="rituals" className="mx-auto max-w-[1360px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#b5643c]">{t.ritualsLabel}</p>
            <h2 className="mt-4 max-w-[640px] text-[clamp(40px,5vw,72px)] font-light leading-[1] tracking-[-0.01em]" style={serif}>
              {t.ritualsTitle}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist">
            {(Object.keys(RITUALS) as (keyof typeof RITUALS)[]).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={tab === k}
                onClick={() => {
                  setTab(k);
                  setHover(0);
                }}
                className={`h-11 rounded-full px-5 text-[14px] font-semibold transition-colors ${tab === k ? 'bg-[#3b2e22] text-[#efe6d8]' : 'ring-1 ring-[#3b2e22]/20 hover:bg-[#3b2e22]/5'}`}
              >
                {t.tabs[k]}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <ul className="border-t border-[#3b2e22]/15">
            {list.map((r, n) => (
              <li key={r.n} onMouseEnter={() => setHover(n)} className="group border-b border-[#3b2e22]/15">
                <button
                  type="button"
                  onClick={() => {
                    setPick(r.n);
                    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-7 text-left"
                >
                  <span className={`text-[clamp(30px,3.4vw,46px)] font-light leading-none transition-colors ${hover === n ? 'text-[#b5643c]' : ''}`} style={serif}>
                    {r.n}
                  </span>
                  <span className="text-[18px] font-semibold tabular-nums">{rp(r.p)}</span>
                  <span className="max-w-[520px] text-[15px] leading-relaxed text-[#3b2e22]/65">{r.t[lang]}</span>
                  <span className="text-[14px] text-[#3b2e22]/60">
                    {r.d} {t.min}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[36px] bg-[#d9cbb6] lg:block">
            {list.map((r, n) => (
              <div key={r.n} className={`absolute inset-0 transition-opacity duration-700 ${hover === n ? 'opacity-100' : 'opacity-0'}`}>
                <Pic k={r.k} sizes="40vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- reservasi ---------- */}
      <section id="book" className="bg-[#3b2e22] text-[#efe6d8]">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-5 py-20 sm:px-10 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#e0a07c]">{t.bookLabel}</p>
            <h2 className="mt-4 text-[clamp(40px,5vw,68px)] font-light leading-[1]" style={serif}>
              {t.bookTitle}
            </h2>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[28px] lg:block">
              <Pic k={ritual.k} sizes="36vw" />
            </div>
          </div>
          <div className="rounded-[32px] bg-[#efe6d8] p-6 text-[#3b2e22] sm:p-9">
            {done ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-[#b5643c] text-white">
                  <Ic n="check" size={28} stroke={2.4} />
                </span>
                <p className="mt-6 text-[44px] font-light leading-none" style={serif}>
                  {t.done}
                </p>
                <p className="mt-4 max-w-[360px] text-[16px] leading-relaxed text-[#3b2e22]/70">{t.doneText(ritual.n, dLabel(days[day]), slot)}</p>
                <button type="button" onClick={() => setDone(false)} className="mt-8 text-[14px] font-semibold underline underline-offset-4">
                  {t.again}
                </button>
              </div>
            ) : (
              <>
                <label className="block text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3b2e22]/60" htmlFor="ritual">
                  {t.ritual}
                </label>
                <div className="relative mt-2">
                  <select
                    id="ritual"
                    value={pick}
                    onChange={(e) => setPick(e.target.value)}
                    className="h-14 w-full appearance-none rounded-2xl border border-[#3b2e22]/15 bg-white px-4 pr-10 text-[16px] font-semibold focus:border-[#b5643c] focus:outline-none"
                  >
                    {all.map((r) => (
                      <option key={r.n} value={r.n}>
                        {r.n} · {r.d} {t.min} · {rp(r.p)}
                      </option>
                    ))}
                  </select>
                  <Ic n="chevD" size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                </div>

                <p className="mt-7 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3b2e22]/60">{t.date}</p>
                <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">
                  {days.map((d, n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setDay(n)}
                      aria-pressed={day === n}
                      className={`flex w-[68px] shrink-0 flex-col items-center rounded-2xl py-3 transition-colors ${day === n ? 'bg-[#3b2e22] text-[#efe6d8]' : 'bg-white hover:bg-[#f7f1e8]'}`}
                    >
                      <span className="text-[12px] font-semibold opacity-70">{t.days[d.getDay()]}</span>
                      <span className="text-[26px] font-light leading-tight" style={serif}>
                        {d.getDate()}
                      </span>
                      <span className="text-[11px] opacity-60">{t.months[d.getMonth()]}</span>
                    </button>
                  ))}
                </div>

                <p className="mt-7 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3b2e22]/60">{t.time}</p>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {SLOTS.map((s) => {
                    const full = FULL.has(`${day}-${s}`);
                    return (
                      <button
                        key={s}
                        type="button"
                        disabled={full}
                        onClick={() => setSlot(s)}
                        aria-pressed={slot === s}
                        className={`h-12 rounded-xl text-[15px] font-semibold tabular-nums transition-colors ${
                          full ? 'cursor-not-allowed bg-transparent text-[#3b2e22]/30 line-through ring-1 ring-[#3b2e22]/10' : slot === s ? 'bg-[#b5643c] text-white' : 'bg-white hover:bg-[#f7f1e8]'
                        }`}
                      >
                        {s}
                        {full && <span className="sr-only"> ({t.full})</span>}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#3b2e22]/12 pt-6">
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3b2e22]/60">{t.guests}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="grid h-10 w-10 place-items-center rounded-full bg-white" aria-label="-">
                        <Ic n="minus" size={16} />
                      </button>
                      <span className="w-6 text-center text-[20px] font-semibold">{guests}</span>
                      <button type="button" onClick={() => setGuests((g) => Math.min(4, g + 1))} className="grid h-10 w-10 place-items-center rounded-full bg-white" aria-label="+">
                        <Ic n="plus" size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3b2e22]/60">{t.total}</p>
                    <p className="mt-1 text-[30px] font-semibold tabular-nums tracking-[-0.02em]">{rp(ritual.p * guests)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDone(true)}
                  className="mt-6 h-14 w-full rounded-full bg-[#3b2e22] text-[16px] font-semibold text-[#efe6d8] transition-colors hover:bg-black"
                >
                  {t.confirm} · {dLabel(days[day])}, {slot}
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ---------- galeri & kutipan ---------- */}
      <section className="mx-auto max-w-[1360px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {(['towels', 'oilDrop', 'bathtub', 'massageHands'] as PhotoKey[]).map((k, n) => (
            <div key={k} className={`relative overflow-hidden rounded-[28px] bg-[#d9cbb6] ${n % 2 ? 'aspect-[3/4] lg:mt-16' : 'aspect-[3/4]'}`}>
              <Pic k={k} sizes="(max-width: 1024px) 46vw, 24vw" />
            </div>
          ))}
        </div>
        <figure className="mx-auto mt-20 max-w-[900px] text-center">
          <blockquote className="text-[clamp(30px,3.6vw,50px)] font-light italic leading-[1.15]" style={serif}>
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-6 text-[14px] font-semibold uppercase tracking-[0.18em] text-[#b5643c]">{t.quoteBy}</figcaption>
        </figure>
      </section>

      {/* ---------- voucher ---------- */}
      <section className="px-5 sm:px-10">
        <div className="relative mx-auto flex max-w-[1360px] flex-col justify-between gap-8 overflow-hidden rounded-[36px] bg-[#b5643c] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
          <div>
            <p className="text-[clamp(40px,4.6vw,64px)] font-light leading-none" style={serif}>
              {t.giftTitle}
            </p>
            <p className="mt-4 max-w-[520px] text-[16px] leading-relaxed text-white/85">{t.giftText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {[500000, 1000000, 1500000].map((v) => (
              <span key={v} className="rounded-full bg-white/15 px-5 py-3 text-[15px] font-semibold tabular-nums">
                {rp(v)}
              </span>
            ))}
            <a href="#" className="rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-[#b5643c]">
              {t.giftCta}
            </a>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-[1360px] px-5 pb-28 pt-20 sm:px-10">
        <p className="text-center text-[clamp(64px,14vw,220px)] font-light leading-none tracking-[0.12em]" style={{ ...serif, color: CLAY }}>
          SVARNA
        </p>
        <div className="mt-10 grid gap-6 border-t border-[#3b2e22]/15 pt-8 text-[14px] text-[#3b2e22]/70 sm:grid-cols-3">
          <p className="flex items-start gap-2">
            <Ic n="pin" size={16} className="mt-0.5" />
            {t.address}
          </p>
          <p className="flex items-center gap-2 sm:justify-center">
            <Ic n="clock" size={16} />
            {t.open}
          </p>
          <p className="sm:text-right">© 2026 {t.rights}</p>
        </div>
      </footer>
    </div>
  );
}
