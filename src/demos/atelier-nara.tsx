'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, type PhotoKey } from '@/components/portfolio/kit';
import { F } from './fonts';

/* Demo: company profile studio arsitektur di Bandung. Brand, orang, dan proyek ilustrasi. */

type Kind = 'res' | 'hos' | 'work';
type Work = { n: string; city: string; year: number; kind: Kind; k: PhotoKey; more: PhotoKey[]; area: string; d: { id: string; en: string } };

const WORKS: Work[] = [
  { n: 'Rumah Kaca Dago', city: 'Bandung', year: 2025, kind: 'res', k: 'glassHouse', more: ['openLiving', 'plantLiving'], area: '420 m²', d: { id: 'Rumah keluarga di lereng Dago dengan dinding kaca penuh ke arah lembah dan atap hijau yang menurunkan suhu ruang hingga 3°C.', en: 'A family home on the Dago slopes with full-height glass toward the valley and a green roof that cools the rooms by up to 3°C.' } },
  { n: 'Villa Batu Putih', city: 'Uluwatu', year: 2024, kind: 'hos', k: 'whiteHouse', more: ['poolHouse', 'bedroom'], area: '1.150 m²', d: { id: 'Enam suite batu kapur yang mengikuti kontur tebing, dengan kolam bertingkat dan ventilasi silang tanpa AC di area umum.', en: 'Six limestone suites following the cliff contour, with stepped pools and cross ventilation instead of air conditioning in shared areas.' } },
  { n: 'Kantor Semanggi', city: 'Jakarta', year: 2025, kind: 'work', k: 'officeHall', more: ['officeOpen', 'teamLoft'], area: '2.800 m²', d: { id: 'Interior kantor tiga lantai untuk 240 orang: area kerja terbuka, ruang fokus, dan tangga tengah yang jadi tempat berkumpul.', en: 'A three-floor office interior for 240 people: open work areas, focus rooms, and a central stair that doubles as a meeting place.' } },
  { n: 'Rumah Kayu Lembang', city: 'Lembang', year: 2023, kind: 'res', k: 'woodHouse', more: ['livingWarm', 'cabin'], area: '260 m²', d: { id: 'Rumah akhir pekan dari kayu pinus bersertifikat, dibangun di atas panggung supaya pohon di tapak tetap hidup.', en: 'A weekend house in certified pine, raised on stilts so the trees on site could stay.' } },
  { n: 'Kubus Sentul', city: 'Bogor', year: 2024, kind: 'res', k: 'cubeHouse', more: ['brightRoom', 'kitchen'], area: '310 m²', d: { id: 'Tiga kubus beton yang disusun mengelilingi taman dalam, dengan bukaan besar untuk cahaya pagi.', en: 'Three concrete cubes arranged around an inner garden, with large openings for morning light.' } },
  { n: 'Hotel Arka Ubud', city: 'Ubud', year: 2026, kind: 'hos', k: 'modernVilla', more: ['villaRoom', 'nightPool'], area: '3.400 m²', d: { id: 'Hotel 28 kamar di tepi sawah yang memakai batu paras lokal dan atap alang-alang dengan struktur baja ringan.', en: 'A 28-room hotel beside the rice fields, using local paras stone and thatched roofs on a light steel frame.' } },
];

const C = {
  id: {
    nav: ['Karya', 'Studio', 'Proses', 'Kontak'],
    hello: 'Mulai proyek',
    kicker: 'Studio arsitektur & interior · Bandung',
    h1: 'Ruang yang tenang untuk hidup yang sibuk.',
    lead: 'Kami merancang rumah, hotel, dan kantor yang hemat energi, jujur pada material, dan nyaman ditinggali bertahun-tahun.',
    since: 'Sejak 2014',
    filters: { all: 'Semua', res: 'Rumah', hos: 'Hospitality', work: 'Kantor' },
    worksTitle: 'Karya terpilih',
    view: 'Lihat proyek',
    area: 'Luas',
    year: 'Tahun',
    city: 'Lokasi',
    type: 'Jenis',
    close: 'Tutup',
    studioLabel: 'Studio',
    studio: 'Sebelas orang arsitek, desainer interior, dan drafter. Kami sengaja tetap kecil supaya setiap proyek dipegang langsung oleh prinsipal dari sketsa pertama sampai serah terima kunci.',
    stats: [
      ['86', 'proyek selesai'],
      ['11', 'anggota tim'],
      ['14', 'kota di Indonesia'],
    ],
    team: [
      ['Nara Prameswari', 'Prinsipal, IAI', 'pNadia'],
      ['Bagus Hartanto', 'Arsitek senior', 'pBagus'],
      ['Indah Larasati', 'Desainer interior', 'pIndah'],
      ['Reza Mahendra', 'Manajer proyek', 'pReza'],
    ],
    procLabel: 'Cara kami bekerja',
    proc: [
      ['01', 'Survei & brief', 'Kunjungan tapak, ukur, dan wawancara kebutuhan seluruh penghuni.', '2 minggu'],
      ['02', 'Konsep', 'Dua alternatif denah, maket studi, dan perkiraan biaya awal.', '3–4 minggu'],
      ['03', 'Gambar kerja', 'Gambar lengkap untuk PBG dan tender kontraktor, beserta RAB.', '6–8 minggu'],
      ['04', 'Pengawasan', 'Kunjungan rutin ke lapangan sampai bangunan siap dihuni.', 'sesuai durasi bangun'],
    ],
    press: 'Dimuat di',
    contactTitle: 'Punya tapak atau ruang yang ingin diubah?',
    name: 'Nama',
    email: 'Email',
    kind: 'Jenis proyek',
    budget: 'Perkiraan anggaran',
    budgets: ['< Rp 1 M', 'Rp 1–3 M', 'Rp 3–10 M', '> Rp 10 M'],
    msg: 'Ceritakan proyeknya',
    send: 'Kirim',
    sent: 'Terima kasih. Kami membalas dalam 2 hari kerja.',
    address: 'Jl. Bukit Pakar Timur No. 12, Bandung',
  },
  en: {
    nav: ['Work', 'Studio', 'Process', 'Contact'],
    hello: 'Start a project',
    kicker: 'Architecture & interiors studio · Bandung',
    h1: 'Quiet spaces for busy lives.',
    lead: 'We design homes, hotels, and offices that use little energy, stay honest to their materials, and remain comfortable for years.',
    since: 'Since 2014',
    filters: { all: 'All', res: 'Homes', hos: 'Hospitality', work: 'Offices' },
    worksTitle: 'Selected work',
    view: 'View project',
    area: 'Area',
    year: 'Year',
    city: 'Location',
    type: 'Type',
    close: 'Close',
    studioLabel: 'Studio',
    studio: 'Eleven architects, interior designers, and drafters. We stay small on purpose, so a principal leads every project from the first sketch to the handover of keys.',
    stats: [
      ['86', 'projects completed'],
      ['11', 'team members'],
      ['14', 'cities in Indonesia'],
    ],
    team: [
      ['Nara Prameswari', 'Principal, IAI', 'pNadia'],
      ['Bagus Hartanto', 'Senior architect', 'pBagus'],
      ['Indah Larasati', 'Interior designer', 'pIndah'],
      ['Reza Mahendra', 'Project manager', 'pReza'],
    ],
    procLabel: 'How we work',
    proc: [
      ['01', 'Survey & brief', 'Site visit, measurements, and interviews with everyone who will live there.', '2 weeks'],
      ['02', 'Concept', 'Two plan options, a study model, and an early cost estimate.', '3–4 weeks'],
      ['03', 'Construction drawings', 'Full drawings for the permit and contractor tender, with a bill of quantities.', '6–8 weeks'],
      ['04', 'Supervision', 'Regular site visits until the building is ready to live in.', 'for the build'],
    ],
    press: 'Featured in',
    contactTitle: 'Have a site or a space you want to change?',
    name: 'Name',
    email: 'Email',
    kind: 'Project type',
    budget: 'Estimated budget',
    budgets: ['< IDR 1B', 'IDR 1–3B', 'IDR 3–10B', '> IDR 10B'],
    msg: 'Tell us about the project',
    send: 'Send',
    sent: 'Thank you. We reply within 2 working days.',
    address: 'Jl. Bukit Pakar Timur No. 12, Bandung',
  },
};

export default function AtelierNara() {
  const { lang } = useLang();
  const t = C[lang];
  const [f, setF] = useState<'all' | Kind>('all');
  const [open, setOpen] = useState<Work | null>(null);
  const [budget, setBudget] = useState(1);
  const [sent, setSent] = useState(false);
  const serif = { fontFamily: F.newsreader };
  const list = WORKS.filter((w) => f === 'all' || w.kind === f);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="min-h-screen bg-[#ecebe6] text-[#1c1b19]" style={{ fontFamily: F.interTight }}>
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#ecebe6]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-10">
          <span className="text-[17px] font-semibold tracking-[-0.02em]">
            Atelier Nara<sup className="ml-0.5 text-[10px] font-medium">®</sup>
          </span>
          <nav className="hidden gap-8 text-[14px] text-black/65 md:flex">
            {t.nav.map((n) => (
              <a key={n} href="#" className="hover:text-black">
                {n}
              </a>
            ))}
          </nav>
          <a href="#contact" className="flex items-center gap-2 rounded-full bg-[#1c1b19] px-4 py-2.5 text-[14px] font-medium text-white hover:bg-black">
            {t.hello}
            <Ic n="arrowUR" size={15} />
          </a>
        </div>
      </header>

      {/* ---------- hero ---------- */}
      <section className="mx-auto max-w-[1440px] px-5 pt-10 sm:px-10 sm:pt-16">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <div>
            <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-black/55">{t.kicker}</p>
            <h1 className="mt-5 text-[clamp(46px,7.4vw,124px)] font-normal leading-[0.94] tracking-[-0.035em]" style={serif}>
              {t.h1}
            </h1>
          </div>
          <div className="lg:pb-3">
            <p className="text-[17px] leading-relaxed text-black/70">{t.lead}</p>
            <p className="mt-5 text-[13px] font-medium uppercase tracking-[0.18em] text-black/45">{t.since}</p>
          </div>
        </div>
        <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[6px] sm:aspect-[16/9] lg:aspect-[21/9]">
          <Pic k="glassHouse" sizes="100vw" priority />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white sm:bottom-6 sm:left-6 sm:right-6">
            <span>
              <span className="block text-[12px] uppercase tracking-[0.18em] text-white/80">2025 · Bandung</span>
              <span className="text-[clamp(22px,2.6vw,34px)]" style={serif}>
                Rumah Kaca Dago
              </span>
            </span>
            <button type="button" onClick={() => setOpen(WORKS[0])} className="flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14px] font-medium text-black">
              {t.view}
              <Ic n="arrow" size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ---------- karya ---------- */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/15 pb-6">
          <h2 className="text-[clamp(36px,4.4vw,64px)] leading-none tracking-[-0.03em]" style={serif}>
            {t.worksTitle} <span className="align-top text-[0.4em] text-black/45">({list.length})</span>
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(t.filters) as ('all' | Kind)[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setF(k)}
                aria-pressed={f === k}
                className={`rounded-full px-4 py-2 text-[14px] transition-colors ${f === k ? 'bg-[#1c1b19] text-white' : 'text-black/60 ring-1 ring-black/15 hover:text-black'}`}
              >
                {t.filters[k]}
              </button>
            ))}
          </div>
        </div>
        <motion.div layout className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((w, n) => (
              <motion.button
                layout
                key={w.n}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                onClick={() => setOpen(w)}
                className={`group text-left ${n % 3 === 1 ? 'lg:mt-20' : ''}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-black/10">
                  <Pic k={w.k} sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw" className="transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
                  <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white text-black opacity-0 transition-opacity group-hover:opacity-100">
                    <Ic n="arrowUR" size={16} />
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="text-[24px] leading-tight tracking-[-0.01em]" style={serif}>
                    {w.n}
                  </span>
                  <span className="shrink-0 text-[13px] text-black/50">
                    {w.city}, {w.year}
                  </span>
                </div>
                <span className="mt-1 block text-[13px] uppercase tracking-[0.14em] text-black/45">{t.filters[w.kind]}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ---------- studio ---------- */}
      <section className="bg-[#1c1b19] text-[#ecebe6]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.45fr_1.55fr]">
            <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-white/50">{t.studioLabel}</p>
            <div>
              <p className="text-[clamp(28px,3.4vw,50px)] leading-[1.12] tracking-[-0.02em]" style={serif}>
                {t.studio}
              </p>
              <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
                {t.stats.map(([a, b]) => (
                  <div key={b}>
                    <dt className="text-[clamp(40px,5vw,76px)] leading-none tracking-[-0.03em]" style={serif}>
                      {a}
                    </dt>
                    <dd className="mt-2 text-[14px] text-white/55">{b}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="mt-20 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {t.team.map(([n, r, k]) => (
              <figure key={n}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-white/10 grayscale transition-[filter] duration-500 hover:grayscale-0">
                  <Pic k={k as PhotoKey} sizes="(max-width: 1024px) 46vw, 23vw" max={1200} className="object-[50%_25%]" />
                </div>
                <figcaption className="mt-3">
                  <span className="block text-[16px] font-medium">{n}</span>
                  <span className="text-[14px] text-white/55">{r}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- proses ---------- */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28">
        <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-black/55">{t.procLabel}</p>
        <ol className="mt-8 border-t border-black/15">
          {t.proc.map(([no, n, d, time]) => (
            <li key={no} className="grid gap-2 border-b border-black/15 py-7 sm:grid-cols-[80px_1fr_1.4fr_160px] sm:items-baseline sm:gap-6">
              <span className="text-[14px] text-black/45">{no}</span>
              <span className="text-[clamp(26px,2.6vw,38px)] leading-tight tracking-[-0.02em]" style={serif}>
                {n}
              </span>
              <span className="text-[16px] leading-relaxed text-black/65">{d}</span>
              <span className="text-[14px] text-black/50 sm:text-right">{time}</span>
            </li>
          ))}
        </ol>
        <div className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-4 text-black/40">
          <span className="text-[13px] font-medium uppercase tracking-[0.18em]">{t.press}</span>
          {['Ruang Rupa', 'Majalah Griya', 'Design Week ID', 'Arsitektur Kini'].map((p) => (
            <span key={p} className="text-[22px] italic tracking-[-0.01em]" style={serif}>
              {p}
            </span>
          ))}
        </div>
      </section>

      {/* ---------- kontak ---------- */}
      <section id="contact" className="mx-auto max-w-[1440px] px-5 pb-28 sm:px-10">
        <div className="grid gap-10 rounded-[6px] bg-[#d9d4ca] p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
          <div className="flex flex-col">
            <h2 className="text-[clamp(36px,4.4vw,64px)] leading-[1] tracking-[-0.03em]" style={serif}>
              {t.contactTitle}
            </h2>
            <div className="mt-8 flex items-center gap-3">
              <Face k="pNadia" size={52} />
              <span className="text-[15px] leading-snug">
                <span className="block font-medium">Nara Prameswari</span>
                <span className="text-black/55">studio@ateliernara.example</span>
              </span>
            </div>
            <p className="mt-auto flex items-center gap-2 pt-10 text-[14px] text-black/60">
              <Ic n="pin" size={16} />
              {t.address}
            </p>
          </div>
          {sent ? (
            <div className="flex min-h-[320px] flex-col items-start justify-center rounded-[6px] bg-[#ecebe6] p-8">
              <Ic n="check" size={30} stroke={2} />
              <p className="mt-4 text-[28px] leading-tight" style={serif}>
                {t.sent}
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="grid gap-5"
            >
              {[
                [t.name, 'text', 'Andi Wirawan'],
                [t.email, 'email', 'andi@email.com'],
              ].map(([l, type, ph]) => (
                <label key={l} className="block">
                  <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-black/55">{l}</span>
                  <input type={type} placeholder={ph} className="mt-2 h-12 w-full border-b border-black/25 bg-transparent text-[17px] placeholder:text-black/30 focus:border-black focus:outline-none" />
                </label>
              ))}
              <div>
                <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-black/55">{t.budget}</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {t.budgets.map((b, n) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBudget(n)}
                      aria-pressed={budget === n}
                      className={`rounded-full px-4 py-2 text-[14px] transition-colors ${budget === n ? 'bg-[#1c1b19] text-white' : 'ring-1 ring-black/20 hover:bg-black/5'}`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
              <label className="block">
                <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-black/55">{t.msg}</span>
                <textarea rows={3} className="mt-2 w-full resize-none border-b border-black/25 bg-transparent py-2 text-[17px] focus:border-black focus:outline-none" />
              </label>
              <button className="mt-2 flex h-14 items-center justify-between rounded-full bg-[#1c1b19] px-6 text-[16px] font-medium text-white hover:bg-black">
                {t.send}
                <Ic n="arrow" size={18} />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ---------- detail proyek ---------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[120] overflow-y-auto bg-[#ecebe6]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={open.n}
          >
            <div className="mx-auto max-w-[1440px] px-5 pb-28 pt-5 sm:px-10">
              <div className="flex items-center justify-between">
                <span className="text-[13px] uppercase tracking-[0.18em] text-black/50">{t.filters[open.kind]}</span>
                <button type="button" onClick={() => setOpen(null)} className="flex items-center gap-2 rounded-full bg-[#1c1b19] px-4 py-2.5 text-[14px] text-white">
                  {t.close}
                  <Ic n="close" size={15} />
                </button>
              </div>
              <h3 className="mt-8 text-[clamp(44px,7vw,112px)] leading-[0.95] tracking-[-0.035em]" style={serif}>
                {open.n}
              </h3>
              <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.5fr]">
                <p className="text-[clamp(19px,1.6vw,24px)] leading-relaxed text-black/75">{open.d[lang]}</p>
                <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-[6px] bg-black/15">
                  {[
                    [t.city, open.city],
                    [t.year, String(open.year)],
                    [t.area, open.area],
                    [t.type, t.filters[open.kind]],
                  ].map(([a, b]) => (
                    <div key={a} className="bg-[#ecebe6] p-4">
                      <dt className="text-[12px] uppercase tracking-[0.14em] text-black/45">{a}</dt>
                      <dd className="mt-1 text-[17px]">{b}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-12 grid gap-4">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[6px]">
                  <Pic k={open.k} sizes="100vw" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {open.more.map((k) => (
                    <div key={k} className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                      <Pic k={k} sizes="(max-width: 640px) 92vw, 48vw" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="border-t border-black/10">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 px-5 pb-28 pt-8 text-[13px] text-black/50 sm:flex-row sm:px-10">
          <span>© 2026 Atelier Nara</span>
          <span>Instagram · Pinterest · LinkedIn</span>
        </div>
      </footer>
    </div>
  );
}
