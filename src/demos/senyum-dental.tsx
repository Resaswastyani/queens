'use client';

import { useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { F } from './fonts';

/* Demo: website klinik gigi di Yogyakarta dengan booking online. Brand, dokter, dan harga ilustrasi. */

const TEAL = '#0b3b3a';
const MINT = '#dff1ee';
const ACC = '#13a38b';

const C = {
  id: {
    nav: ['Perawatan', 'Dokter', 'Harga', 'Lokasi'],
    call: 'Telepon',
    badge: 'Klinik gigi keluarga · Yogyakarta',
    h1a: 'Periksa gigi tanpa',
    h1b: 'rasa was-was.',
    lead: 'Dokter gigi yang sabar menjelaskan, harga tertulis sebelum tindakan, dan jadwal yang bisa dipilih sendiri dari ponsel.',
    rating: '4,9 dari 820 ulasan Google',
    bookTitle: 'Buat janji',
    service: 'Perawatan',
    doctor: 'Dokter',
    any: 'Dokter mana saja',
    date: 'Tanggal',
    time: 'Jam',
    book: 'Buat janji',
    booked: 'Janji dibuat',
    bookedText: (s: string, d: string, t: string) => `${s} pada ${d} pukul ${t}. Pengingat dikirim lewat WhatsApp H-1.`,
    rebook: 'Ubah jadwal',
    est: 'Perkiraan biaya',
    servicesTitle: 'Perawatan',
    servicesLead: 'Semua harga sudah termasuk konsultasi dan pemeriksaan awal.',
    from: 'mulai',
    services: [
      ['Pemeriksaan & scaling', 'Pembersihan karang gigi dan pemeriksaan menyeluruh.', 250000, 'tooth', '45 menit'],
      ['Tambal gigi estetik', 'Tambalan komposit sewarna gigi asli.', 350000, 'sparkle', '30–60 menit'],
      ['Behel (ortodonti)', 'Kawat gigi metal atau keramik dengan kontrol bulanan.', 7500000, 'layers', '18–24 bulan'],
      ['Pemutihan gigi', 'Bleaching di klinik, hasil terlihat dalam satu kunjungan.', 2200000, 'sun', '90 menit'],
      ['Perawatan saluran akar', 'Menyelamatkan gigi yang berlubang dalam.', 1500000, 'shield', '2–3 kunjungan'],
      ['Gigi anak', 'Perawatan ramah anak dengan ruang tunggu bermain.', 200000, 'heart', '30 menit'],
    ] as [string, string, number, string, string][],
    docsTitle: 'Dokter kami',
    docs: [
      ['drg. Rina Kusuma, Sp.Ort', 'Spesialis ortodonti', 'Sen, Rab, Jum', 'pRina', 12],
      ['drg. Andi Pratama', 'Dokter gigi umum', 'Setiap hari', 'pAndi', 8],
      ['drg. Maya Anggraini, Sp.KGA', 'Spesialis gigi anak', 'Sel, Kam, Sab', 'pMaya', 10],
    ] as [string, string, string, PhotoKey, number][],
    years: 'tahun praktik',
    whyTitle: 'Kenapa pasien kembali',
    why: [
      ['Harga tertulis di awal', 'Rincian biaya diberikan sebelum tindakan, tanpa tambahan mendadak.'],
      ['Alat steril per pasien', 'Sterilisasi autoklaf kelas B, alat dibuka di depan Anda.'],
      ['Rontgen digital', 'Radiasi lebih rendah, hasil langsung tampil di layar.'],
      ['Cicilan 0%', 'Untuk behel dan implan, hingga 12 bulan dengan kartu kredit.'],
    ],
    faqTitle: 'Pertanyaan yang sering ditanyakan',
    faq: [
      ['Apakah menerima BPJS?', 'Kami belum menerima BPJS. Asuransi swasta dan rekanan perusahaan bisa digunakan untuk pemeriksaan dan tambal.'],
      ['Apakah scaling terasa sakit?', 'Kebanyakan pasien hanya merasakan ngilu ringan. Kami bisa memakai gel anestesi topikal jika gigi Anda sensitif.'],
      ['Berapa lama pasang behel?', 'Rata-rata 18 sampai 24 bulan, tergantung kondisi gigi. Dokter akan memberi perkiraan setelah foto rontgen dan cetak gigi.'],
      ['Bisa datang tanpa janji?', 'Bisa, tetapi pasien dengan janji didahulukan. Booking online membuat waktu tunggu Anda di bawah 10 menit.'],
    ],
    quote: 'Anak saya yang biasanya menangis ke dokter gigi malah minta datang lagi. Dokternya sabar sekali.',
    quoteBy: 'Dewi, ibu dua anak',
    hours: 'Senin – Sabtu 09.00 – 20.00 · Minggu 10.00 – 15.00',
    address: 'Jl. Kaliurang Km 5,6 No. 21, Sleman, Yogyakarta',
    days: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
  },
  en: {
    nav: ['Treatments', 'Dentists', 'Prices', 'Location'],
    call: 'Call',
    badge: 'Family dental clinic · Yogyakarta',
    h1a: 'A dental check-up',
    h1b: 'without the worry.',
    lead: 'Dentists who take time to explain, prices in writing before any treatment, and appointments you can pick yourself on your phone.',
    rating: '4.9 from 820 Google reviews',
    bookTitle: 'Book a visit',
    service: 'Treatment',
    doctor: 'Dentist',
    any: 'Any dentist',
    date: 'Date',
    time: 'Time',
    book: 'Book appointment',
    booked: 'Appointment booked',
    bookedText: (s: string, d: string, t: string) => `${s} on ${d} at ${t}. A WhatsApp reminder will be sent the day before.`,
    rebook: 'Change time',
    est: 'Estimated cost',
    servicesTitle: 'Treatments',
    servicesLead: 'All prices include a consultation and an initial check-up.',
    from: 'from',
    services: [
      ['Check-up & scaling', 'Tartar removal and a full examination.', 250000, 'tooth', '45 min'],
      ['Cosmetic filling', 'Tooth-coloured composite fillings.', 350000, 'sparkle', '30–60 min'],
      ['Braces (orthodontics)', 'Metal or ceramic braces with monthly check-ups.', 7500000, 'layers', '18–24 months'],
      ['Teeth whitening', 'In-clinic bleaching with results in one visit.', 2200000, 'sun', '90 min'],
      ['Root canal treatment', 'Saving teeth with deep cavities.', 1500000, 'shield', '2–3 visits'],
      ['Children’s dentistry', 'Child-friendly care with a play area in the waiting room.', 200000, 'heart', '30 min'],
    ] as [string, string, number, string, string][],
    docsTitle: 'Our dentists',
    docs: [
      ['Dr. Rina Kusuma, Orthodontist', 'Orthodontics specialist', 'Mon, Wed, Fri', 'pRina', 12],
      ['Dr. Andi Pratama', 'General dentist', 'Every day', 'pAndi', 8],
      ['Dr. Maya Anggraini, Paediatric', 'Paediatric dentist', 'Tue, Thu, Sat', 'pMaya', 10],
    ] as [string, string, string, PhotoKey, number][],
    years: 'years in practice',
    whyTitle: 'Why patients come back',
    why: [
      ['Prices up front', 'A written cost breakdown before treatment, with no surprise extras.'],
      ['Sterile tools per patient', 'Class B autoclave sterilisation, tools unwrapped in front of you.'],
      ['Digital X-ray', 'Lower radiation and results on screen straight away.'],
      ['0% instalments', 'For braces and implants, up to 12 months on a credit card.'],
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      ['Do you accept BPJS?', 'Not yet. Private insurance and corporate partners can be used for check-ups and fillings.'],
      ['Does scaling hurt?', 'Most patients feel only mild sensitivity. We can use a topical anaesthetic gel if your teeth are sensitive.'],
      ['How long do braces take?', 'Usually 18 to 24 months, depending on your teeth. The dentist will estimate after an X-ray and impressions.'],
      ['Can I walk in without booking?', 'Yes, but booked patients go first. Booking online keeps your wait under 10 minutes.'],
    ],
    quote: 'My son usually cries at the dentist, and now he asks to go back. The dentist was so patient.',
    quoteBy: 'Dewi, mother of two',
    hours: 'Monday – Saturday 9am – 8pm · Sunday 10am – 3pm',
    address: 'Jl. Kaliurang Km 5.6 No. 21, Sleman, Yogyakarta',
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  },
};

const TIMES = ['09.00', '10.00', '11.00', '13.00', '14.00', '15.00', '16.00', '18.00', '19.00'];
const START = new Date(2026, 11, 21);

export default function SenyumDental() {
  const { lang } = useLang();
  const t = C[lang];
  const [svc, setSvc] = useState(0);
  const [doc, setDoc] = useState(-1);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState('10.00');
  const [done, setDone] = useState(false);
  const [faq, setFaq] = useState(0);
  const days = Array.from({ length: 6 }, (_, n) => new Date(START.getTime() + n * 86400000));
  const taken = (d: number, tm: string) => (d * 7 + tm.charCodeAt(1) + tm.charCodeAt(0)) % 4 === 0;
  const dl = (d: Date) => `${t.days[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}`;

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: F.figtree, color: TEAL }}>
      <header className="sticky top-0 z-30 border-b border-[#0b3b3a]/8 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-3.5 sm:px-8">
          <span className="flex items-center gap-2 text-[19px] font-bold tracking-[-0.02em]">
            <span className="grid h-9 w-9 place-items-center rounded-xl text-white" style={{ background: ACC }}>
              <Ic n="tooth" size={20} stroke={2} />
            </span>
            Senyum Dental
          </span>
          <nav className="hidden gap-8 text-[15px] font-medium text-[#0b3b3a]/70 md:flex">
            {t.nav.map((n) => (
              <a key={n} href="#" className="hover:text-[#0b3b3a]">
                {n}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#" className="hidden h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold ring-1 ring-[#0b3b3a]/15 sm:flex">
              <Ic n="phone" size={16} />
              {t.call}
            </a>
            <a href="#book" className="flex h-10 items-center rounded-full px-4 text-[14px] font-semibold text-white" style={{ background: TEAL }}>
              {t.book}
            </a>
          </div>
        </div>
      </header>

      {/* ---------- hero + booking ---------- */}
      <section className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pt-12">
        <div className="relative overflow-hidden rounded-[32px]" style={{ background: MINT }}>
          <div className="relative z-10 p-7 sm:p-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold">
              <span className="h-2 w-2 rounded-full" style={{ background: ACC }} />
              {t.badge}
            </span>
            <h1 className="mt-6 max-w-[560px] text-[clamp(40px,5.4vw,76px)] font-bold leading-[0.98] tracking-[-0.04em]">
              {t.h1a} <span style={{ color: ACC }}>{t.h1b}</span>
            </h1>
            <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-[#0b3b3a]/75">{t.lead}</p>
            <div className="mt-7 flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {(['pDewi', 'pFajar', 'pAyu', 'pYoga'] as PhotoKey[]).map((k) => (
                  <Face key={k} k={k} size={38} className="ring-2 ring-[#dff1ee]" />
                ))}
              </div>
              <span className="text-[14px] font-semibold">
                <span className="text-[#f5a524]">★★★★★</span>
                <span className="block text-[#0b3b3a]/65">{t.rating}</span>
              </span>
            </div>
          </div>
          <div className="relative mx-5 mb-5 aspect-[16/10] overflow-hidden rounded-[24px] sm:mx-10 sm:mb-10">
            <Pic k="dentalCheck" sizes="(max-width: 1024px) 90vw, 50vw" priority />
          </div>
        </div>

        <div id="book" className="rounded-[32px] border border-[#0b3b3a]/10 p-6 shadow-[0_30px_80px_-40px_rgba(11,59,58,.35)] sm:p-8">
          {done ? (
            <div className="flex h-full min-h-[460px] flex-col items-center justify-center text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full text-white" style={{ background: ACC }}>
                <Ic n="check" size={30} stroke={2.6} />
              </span>
              <p className="mt-5 text-[28px] font-bold tracking-[-0.02em]">{t.booked}</p>
              <p className="mt-3 max-w-[340px] text-[16px] leading-relaxed text-[#0b3b3a]/70">{t.bookedText(t.services[svc][0], dl(days[day]), time)}</p>
              <button type="button" onClick={() => setDone(false)} className="mt-6 text-[14px] font-semibold underline underline-offset-4">
                {t.rebook}
              </button>
            </div>
          ) : (
            <>
              <p className="text-[24px] font-bold tracking-[-0.02em]">{t.bookTitle}</p>
              <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0b3b3a]/55">{t.service}</p>
              <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">
                {t.services.slice(0, 5).map(([n], i) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSvc(i)}
                    aria-pressed={svc === i}
                    className={`shrink-0 rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors ${svc === i ? 'text-white' : 'bg-[#f1f7f6] hover:bg-[#e4f0ee]'}`}
                    style={svc === i ? { background: TEAL } : undefined}
                  >
                    {n}
                  </button>
                ))}
              </div>

              <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0b3b3a]/55">{t.doctor}</p>
              <div className="mt-2 grid gap-2">
                {[[t.any, '', '', '' as PhotoKey, 0] as const, ...t.docs].map(([n, role, , k], i) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setDoc(i - 1)}
                    aria-pressed={doc === i - 1}
                    className={`flex items-center gap-3 rounded-2xl p-2.5 text-left transition-colors ${doc === i - 1 ? 'bg-[#dff1ee] ring-2 ring-[#13a38b]' : 'bg-[#f6faf9] hover:bg-[#eef6f4]'}`}
                  >
                    {k ? (
                      <Face k={k} size={40} />
                    ) : (
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-white">
                        <Ic n="users" size={18} />
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block truncate text-[15px] font-semibold">{n}</span>
                      {role && <span className="text-[13px] text-[#0b3b3a]/60">{role}</span>}
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0b3b3a]/55">{t.date}</p>
              <div className="mt-2 grid grid-cols-6 gap-1.5">
                {days.map((d, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setDay(i)}
                    aria-pressed={day === i}
                    className={`rounded-xl py-2 text-center transition-colors ${day === i ? 'text-white' : 'bg-[#f1f7f6] hover:bg-[#e4f0ee]'}`}
                    style={day === i ? { background: ACC } : undefined}
                  >
                    <span className="block text-[11px] font-semibold opacity-75">{t.days[d.getDay()]}</span>
                    <span className="text-[18px] font-bold">{d.getDate()}</span>
                  </button>
                ))}
              </div>
              <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0b3b3a]/55">{t.time}</p>
              <div className="mt-2 grid grid-cols-5 gap-1.5 sm:grid-cols-9 lg:grid-cols-5 xl:grid-cols-9">
                {TIMES.map((tm) => {
                  const off = taken(day, tm);
                  return (
                    <button
                      key={tm}
                      type="button"
                      disabled={off}
                      onClick={() => setTime(tm)}
                      className={`h-10 rounded-lg text-[13px] font-semibold tabular-nums ${off ? 'text-[#0b3b3a]/25 line-through' : time === tm ? 'text-white' : 'bg-[#f1f7f6] hover:bg-[#e4f0ee]'}`}
                      style={!off && time === tm ? { background: TEAL } : undefined}
                    >
                      {tm}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex items-center justify-between rounded-2xl bg-[#f6faf9] px-4 py-3">
                <span className="text-[14px] text-[#0b3b3a]/65">{t.est}</span>
                <span className="text-[18px] font-bold tabular-nums">
                  {t.from} {rp(t.services[svc][2])}
                </span>
              </div>
              <button type="button" onClick={() => setDone(true)} className="mt-4 h-13 w-full rounded-full py-3.5 text-[16px] font-semibold text-white transition-transform hover:scale-[1.01]" style={{ background: ACC }}>
                {t.book} · {dl(days[day])}, {time}
              </button>
            </>
          )}
        </div>
      </section>

      {/* ---------- perawatan ---------- */}
      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(34px,4vw,56px)] font-bold tracking-[-0.035em]">{t.servicesTitle}</h2>
          <p className="max-w-[380px] text-[16px] text-[#0b3b3a]/65">{t.servicesLead}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.map(([n, d, p, ic, dur]) => (
            <article key={n} className="group flex flex-col rounded-[24px] border border-[#0b3b3a]/10 p-6 transition-colors hover:border-transparent hover:bg-[#dff1ee]">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#dff1ee] transition-colors group-hover:bg-white" style={{ color: ACC }}>
                <Ic n={ic} size={22} />
              </span>
              <h3 className="mt-5 text-[20px] font-bold tracking-[-0.01em]">{n}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#0b3b3a]/65">{d}</p>
              <div className="mt-auto flex items-end justify-between pt-6">
                <span className="text-[13px] text-[#0b3b3a]/55">
                  <Ic n="clock" size={14} className="mr-1 inline" />
                  {dur}
                </span>
                <span className="text-right">
                  <span className="block text-[12px] text-[#0b3b3a]/55">{t.from}</span>
                  <span className="text-[19px] font-bold tabular-nums">{rp(p)}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- dokter ---------- */}
      <section style={{ background: TEAL }} className="text-white">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24">
          <h2 className="text-[clamp(34px,4vw,56px)] font-bold tracking-[-0.035em]">{t.docsTitle}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {t.docs.map(([n, role, sched, k, yrs]) => (
              <article key={n} className="overflow-hidden rounded-[28px] bg-white/8">
                <div className="relative aspect-[4/4.2] bg-[#dff1ee]">
                  <Pic k={k} sizes="(max-width: 768px) 92vw, 30vw" max={1200} className="object-[50%_22%]" />
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[13px] font-bold" style={{ color: TEAL }}>
                    {yrs} {t.years}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-[19px] font-bold">{n}</h3>
                  <p className="mt-1 text-[15px] text-white/70">{role}</p>
                  <p className="mt-4 flex items-center gap-2 text-[14px] text-[#7ee0cd]">
                    <Ic n="cal" size={15} />
                    {sched}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- alasan + foto ---------- */}
      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3.4] overflow-hidden rounded-[32px]">
          <Pic k="dentalRoom" sizes="(max-width: 1024px) 92vw, 46vw" />
          <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[14px] font-semibold">
            <Ic n="shield" size={16} style={{ color: ACC }} />
            ISO 9001 · Kemenkes
          </span>
        </div>
        <div>
          <h2 className="text-[clamp(34px,4vw,56px)] font-bold tracking-[-0.035em]">{t.whyTitle}</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {t.why.map(([a, b]) => (
              <li key={a}>
                <span className="grid h-9 w-9 place-items-center rounded-full text-white" style={{ background: ACC }}>
                  <Ic n="check" size={17} stroke={2.6} />
                </span>
                <p className="mt-3 text-[17px] font-bold">{a}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#0b3b3a]/65">{b}</p>
              </li>
            ))}
          </ul>
          <figure className="mt-10 rounded-[24px] p-6" style={{ background: MINT }}>
            <blockquote className="text-[18px] font-medium leading-relaxed">“{t.quote}”</blockquote>
            <figcaption className="mt-4 flex items-center gap-3 text-[14px] font-semibold">
              <Face k="pDewi" size={36} />
              {t.quoteBy}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- faq ---------- */}
      <section className="mx-auto max-w-[920px] px-5 pb-16 sm:px-8 sm:pb-24">
        <h2 className="text-center text-[clamp(30px,3.4vw,48px)] font-bold tracking-[-0.03em]">{t.faqTitle}</h2>
        <div className="mt-8 divide-y divide-[#0b3b3a]/10 rounded-[24px] border border-[#0b3b3a]/10">
          {t.faq.map(([q, a], i) => (
            <div key={q}>
              <button type="button" onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[17px] font-semibold">
                {q}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f1f7f6] transition-transform ${faq === i ? 'rotate-45' : ''}`}>
                  <Ic n="plus" size={16} />
                </span>
              </button>
              <div className={`grid transition-all duration-300 ${faq === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <p className="overflow-hidden px-6 text-[15.5px] leading-relaxed text-[#0b3b3a]/70">
                  <span className="block pb-5">{a}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ background: MINT }}>
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 pb-28 pt-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <span className="flex items-center gap-2 text-[22px] font-bold tracking-[-0.02em]">
              <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: ACC }}>
                <Ic n="tooth" size={22} stroke={2} />
              </span>
              Senyum Dental
            </span>
            <p className="mt-4 max-w-[300px] text-[14px] text-[#0b3b3a]/65">© 2026 Senyum Dental Clinic</p>
          </div>
          <p className="flex items-start gap-2 text-[15px]">
            <Ic n="pin" size={18} className="mt-0.5 shrink-0" style={{ color: ACC }} />
            {t.address}
          </p>
          <p className="flex items-start gap-2 text-[15px]">
            <Ic n="clock" size={18} className="mt-0.5 shrink-0" style={{ color: ACC }} />
            {t.hours}
          </p>
        </div>
      </footer>
    </div>
  );
}
