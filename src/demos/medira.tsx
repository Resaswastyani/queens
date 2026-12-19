'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { AppBody, PhoneStage, PhoneToast, StatusBar, TabBar } from '@/components/portfolio/app-kit';
import { F } from './fonts';

/* Demo: aplikasi konsultasi dokter online. Dokter, pasien, dan harga ilustrasi. */

const ACC = '#1663e0';
const BG = '#e9f3ff';
const INK = '#0a2a52';

type Doc = { id: string; n: string; k: PhotoKey; sp: { id: string; en: string }; yrs: number; rate: number; rev: number; p: number; online: boolean; hosp: string };
const DOCS: Doc[] = [
  { id: 'a', n: 'dr. Arief Wicaksono, Sp.PD', k: 'doctorGlasses', sp: { id: 'Penyakit dalam', en: 'Internal medicine' }, yrs: 12, rate: 4.9, rev: 1240, p: 85000, online: true, hosp: 'RS Kenanga Medika' },
  { id: 'b', n: 'dr. Andi Pratama, Sp.A', k: 'doctorScrubs', sp: { id: 'Anak', en: 'Paediatrics' }, yrs: 9, rate: 4.8, rev: 860, p: 75000, online: true, hosp: 'Klinik Tumbuh Kembang' },
  { id: 'c', n: 'dr. Maya Anggraini, Sp.KK', k: 'doctorGarden', sp: { id: 'Kulit & kelamin', en: 'Dermatology' }, yrs: 7, rate: 4.9, rev: 1530, p: 95000, online: false, hosp: 'Derma Clinic Bandung' },
  { id: 'd', n: 'dr. Reza Mahendra', k: 'doctorPhone', sp: { id: 'Dokter umum', en: 'General practitioner' }, yrs: 5, rate: 4.7, rev: 2210, p: 35000, online: true, hosp: 'Medira 24 jam' },
];

const C = {
  id: {
    kicker: 'Aplikasi telemedis · iOS & Android',
    title: (
      <>
        Dokter, <span style={{ color: ACC }}>satu ketukan saja.</span>
      </>
    ),
    lead: 'Konsultasi lewat chat atau video dengan dokter ber-STR, resep digital, dan obat diantar dari apotek terdekat.',
    points: ['Dokter umum 24 jam, spesialis terjadwal', 'Chat, panggilan suara, dan video', 'Resep elektronik dan antar obat', 'Rekam medis tersimpan aman'],
    stores: '4,8 · dokter ber-STR terverifikasi',
    screens: ['Beranda', 'Dokter', 'Konsultasi', 'Resep'],
    hi: 'Halo, Indah',
    ask: 'Apa keluhanmu hari ini?',
    search: 'Cari dokter, spesialis, atau gejala',
    specs: [
      ['Umum', 'steth'],
      ['Anak', 'heart'],
      ['Kulit', 'sparkle'],
      ['Gigi', 'tooth'],
      ['Jantung', 'bolt'],
      ['Mata', 'eye'],
      ['Jiwa', 'chat'],
      ['Gizi', 'leaf'],
    ],
    urgent: 'Konsultasi sekarang',
    urgentSub: 'Dokter umum siap dalam ±3 menit',
    top: 'Dokter pilihan',
    online: 'Online',
    offline: 'Jadwal besok',
    yrs: 'th pengalaman',
    reviews: 'ulasan',
    book: 'Pilih jadwal',
    about: 'Tentang dokter',
    aboutT: 'Menangani hipertensi, diabetes, dan keluhan lambung. Lulusan FK Universitas Padjadjaran, praktik di rumah sakit dan konsultasi daring sejak 2019.',
    mode: 'Jenis konsultasi',
    modes: ['Chat', 'Suara', 'Video'],
    slotT: 'Jadwal hari ini',
    fee: 'Biaya konsultasi',
    start: 'Mulai konsultasi',
    started: 'Dokter sudah bergabung di ruang konsultasi',
    msgs: [
      ['doc', 'Selamat siang, Bu Indah. Saya dr. Arief. Keluhannya sejak kapan?'],
      ['me', 'Sejak 3 hari, Dok. Pusing di belakang kepala dan tengkuk terasa kaku.'],
      ['doc', 'Apakah sempat mengukur tekanan darah? Ada riwayat hipertensi di keluarga?'],
      ['me', 'Tadi pagi 150/95. Ibu saya punya darah tinggi.'],
    ],
    reply: 'Baik, saya buatkan resep dan saran pola makan. Mohon cek tensi lagi 3 hari ke depan, ya.',
    typing: 'mengetik…',
    msgPh: 'Tulis pesan',
    rx: 'Resep digital',
    rxFrom: 'dari dr. Arief Wicaksono · berlaku 30 hari',
    drugs: [
      ['Amlodipine 5 mg', '1 × sehari, pagi · 30 tablet', 42000],
      ['Paracetamol 500 mg', 'bila pusing · 10 tablet', 9500],
    ] as [string, string, number][],
    pharmacy: 'Apotek terdekat',
    pharmName: 'Apotek Sehat Sentosa · 1,2 km',
    deliv: 'Antar 45 menit',
    order: 'Pesan obat',
    ordered: 'Obat dipesan, kurir apotek sedang menuju',
    total: 'Total',
    note: 'Catatan dokter',
    noteT: 'Kurangi garam, jalan kaki 30 menit setiap hari, dan kontrol kembali jika tensi tetap di atas 140/90.',
  },
  en: {
    kicker: 'Telemedicine app · iOS & Android',
    title: (
      <>
        A doctor, <span style={{ color: ACC }}>one tap away.</span>
      </>
    ),
    lead: 'Chat or video consultations with licensed doctors, digital prescriptions, and medicine delivered from a nearby pharmacy.',
    points: ['GPs around the clock, specialists by appointment', 'Chat, voice, and video calls', 'E-prescriptions and medicine delivery', 'Medical records stored securely'],
    stores: '4.8 · licensed, verified doctors',
    screens: ['Home', 'Doctor', 'Consult', 'Rx'],
    hi: 'Hi, Indah',
    ask: 'How are you feeling today?',
    search: 'Search doctors, specialties, or symptoms',
    specs: [
      ['General', 'steth'],
      ['Children', 'heart'],
      ['Skin', 'sparkle'],
      ['Dental', 'tooth'],
      ['Heart', 'bolt'],
      ['Eyes', 'eye'],
      ['Mental', 'chat'],
      ['Nutrition', 'leaf'],
    ],
    urgent: 'Consult now',
    urgentSub: 'A GP is ready in about 3 minutes',
    top: 'Top doctors',
    online: 'Online',
    offline: 'Tomorrow',
    yrs: 'yrs experience',
    reviews: 'reviews',
    book: 'Choose a time',
    about: 'About the doctor',
    aboutT: 'Treats hypertension, diabetes, and stomach complaints. Medical graduate of Padjadjaran University, practising in hospital and online since 2019.',
    mode: 'Consultation type',
    modes: ['Chat', 'Voice', 'Video'],
    slotT: 'Today’s times',
    fee: 'Consultation fee',
    start: 'Start consultation',
    started: 'The doctor has joined the consultation room',
    msgs: [
      ['doc', 'Good afternoon, Ms Indah. I’m Dr Arief. How long have you had the symptoms?'],
      ['me', 'Three days, doctor. A headache at the back of my head and a stiff neck.'],
      ['doc', 'Have you measured your blood pressure? Any family history of hypertension?'],
      ['me', 'It was 150/95 this morning. My mother has high blood pressure.'],
    ],
    reply: 'All right, I’ll write a prescription and some diet advice. Please check your blood pressure again over the next 3 days.',
    typing: 'typing…',
    msgPh: 'Write a message',
    rx: 'Digital prescription',
    rxFrom: 'from Dr Arief Wicaksono · valid for 30 days',
    drugs: [
      ['Amlodipine 5 mg', 'once daily, morning · 30 tablets', 42000],
      ['Paracetamol 500 mg', 'when needed for headache · 10 tablets', 9500],
    ] as [string, string, number][],
    pharmacy: 'Nearest pharmacy',
    pharmName: 'Sehat Sentosa Pharmacy · 1.2 km',
    deliv: '45-minute delivery',
    order: 'Order medicine',
    ordered: 'Medicine ordered, the pharmacy courier is on the way',
    total: 'Total',
    note: 'Doctor’s note',
    noteT: 'Cut down on salt, walk 30 minutes a day, and come back if your blood pressure stays above 140/90.',
  },
};

const SLOTS = ['13.30', '14.00', '14.30', '15.00', '16.00', '19.00'];

export default function Medira() {
  const { lang } = useLang();
  const t = C[lang];
  const [scr, setScr] = useState('home');
  const [doc, setDoc] = useState(DOCS[0]);
  const [mode, setMode] = useState(0);
  const [slot, setSlot] = useState('14.00');
  const [sent, setSent] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const [replied, setReplied] = useState(false);
  const [draft, setDraft] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const chatEnd = useRef<HTMLDivElement>(null);
  const ids = ['home', 'doctor', 'chat', 'rx'];
  const screens = t.screens.map((label, i) => ({ id: ids[i], label, icon: ['home', 'steth', 'chat', 'pill'][i] }));

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);
  useEffect(() => {
    if (scr !== 'chat' || replied) return;
    setTyping(true);
    const id = setTimeout(() => {
      setTyping(false);
      setReplied(true);
    }, 2600);
    return () => clearTimeout(id);
  }, [scr, replied]);
  useEffect(() => {
    chatEnd.current?.scrollIntoView({ block: 'end' });
  }, [sent, typing, replied, scr]);

  return (
    <PhoneStage
      bg={BG}
      ink={INK}
      accent={ACC}
      font={F.figtree}
      brand="Medira"
      logo={
        <span className="grid h-11 w-11 place-items-center rounded-2xl text-white" style={{ background: ACC }}>
          <Ic n="plus" size={24} stroke={2.6} />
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
      <PhoneToast show={!!toast} accent="#bfe0ff">
        {toast}
      </PhoneToast>
      <AppBody id={scr} className="bg-[#f5f9ff]">
        <div style={{ fontFamily: F.figtree }}>
          {scr === 'home' && (
            <div className="pb-6">
              <div className="flex items-center justify-between px-5 pt-1">
                <div>
                  <p className="text-[13px] text-black/50">{t.hi}</p>
                  <p className="text-[21px] font-bold leading-tight tracking-[-0.01em]">{t.ask}</p>
                </div>
                <Face k="pIndah" size={42} />
              </div>
              <div className="mx-5 mt-4 flex h-11 items-center gap-2 rounded-2xl bg-white px-3.5 text-[13.5px] text-black/40 shadow-sm">
                <Ic n="search" size={17} />
                {t.search}
              </div>
              <button type="button" onClick={() => setScr('doctor')} className="relative mx-5 mt-4 flex w-[calc(100%-40px)] items-center overflow-hidden rounded-[22px] p-4 text-left text-white" style={{ background: ACC }}>
                <span className="relative z-10 max-w-[58%]">
                  <span className="flex items-center gap-1.5 text-[12px] font-semibold opacity-85">
                    <span className="demo-pulse h-2 w-2 rounded-full bg-[#7dffb0]" /> 24/7
                  </span>
                  <span className="mt-1 block text-[18px] font-bold leading-tight">{t.urgent}</span>
                  <span className="mt-1 block text-[12.5px] opacity-80">{t.urgentSub}</span>
                </span>
                <span className="absolute -bottom-2 right-0 top-0 w-[46%]">
                  <Pic k="doctorPhone" sizes="170px" max={480} className="object-[50%_20%]" />
                </span>
              </button>
              <div className="mx-5 mt-5 grid grid-cols-4 gap-2.5">
                {t.specs.map(([n, ic]) => (
                  <button key={n} type="button" className="flex flex-col items-center gap-1.5">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-sm" style={{ color: ACC }}>
                      <Ic n={ic} size={22} />
                    </span>
                    <span className="text-[11.5px] font-semibold">{n}</span>
                  </button>
                ))}
              </div>
              <p className="mx-5 mt-5 text-[16px] font-bold">{t.top}</p>
              <ul className="mx-5 mt-2.5 grid gap-2.5">
                {DOCS.map((d) => (
                  <li key={d.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setDoc(d);
                        setScr('doctor');
                      }}
                      className="flex w-full items-center gap-3 rounded-[20px] bg-white p-2.5 text-left shadow-sm"
                    >
                      <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-[#dbeaff]">
                        <Pic k={d.k} sizes="64px" max={480} className="object-[50%_20%]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[14px] font-bold">{d.n}</span>
                        <span className="text-[12.5px] text-black/50">{d.sp[lang]}</span>
                        <span className="mt-1 flex items-center gap-2 text-[11.5px]">
                          <span className="font-semibold text-amber-500">★ {d.rate}</span>
                          <span className={d.online ? 'font-semibold text-emerald-600' : 'text-black/40'}>● {d.online ? t.online : t.offline}</span>
                        </span>
                      </span>
                      <span className="text-[13px] font-bold" style={{ color: ACC }}>
                        {rp(d.p).replace('Rp ', 'Rp')}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {scr === 'doctor' && (
            <div className="pb-6">
              <div className="relative mx-4 h-[220px] overflow-hidden rounded-[26px] bg-[#dbeaff]">
                <Pic k={doc.k} sizes="370px" max={800} className="object-[50%_20%]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2a52]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-3 text-white">
                  <p className="text-[18px] font-bold leading-tight">{doc.n}</p>
                  <p className="text-[13px] opacity-80">
                    {doc.sp[lang]} · {doc.hosp}
                  </p>
                </div>
              </div>
              <div className="mx-4 mt-3 grid grid-cols-3 gap-2">
                {[
                  [`${doc.yrs}`, t.yrs],
                  [`★ ${doc.rate}`, `${doc.rev.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')} ${t.reviews}`],
                  ['STR', lang === 'id' ? 'terverifikasi' : 'verified'],
                ].map(([a, b]) => (
                  <div key={b} className="rounded-2xl bg-white p-3 text-center shadow-sm">
                    <p className="text-[16px] font-bold">{a}</p>
                    <p className="text-[11px] leading-tight text-black/45">{b}</p>
                  </div>
                ))}
              </div>
              <div className="mx-5 mt-4">
                <p className="text-[14.5px] font-bold">{t.about}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-black/60">{t.aboutT}</p>
                <p className="mt-4 text-[14.5px] font-bold">{t.mode}</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {t.modes.map((m, i) => (
                    <button key={m} type="button" onClick={() => setMode(i)} className={`flex h-11 items-center justify-center gap-1.5 rounded-2xl text-[13px] font-bold ${mode === i ? 'text-white' : 'bg-white shadow-sm'}`} style={mode === i ? { background: ACC } : undefined}>
                      <Ic n={['chat', 'phone', 'video'][i]} size={15} />
                      {m}
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-[14.5px] font-bold">{t.slotT}</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {SLOTS.map((s, i) => (
                    <button key={s} type="button" disabled={i === 0} onClick={() => setSlot(s)} className={`h-10 rounded-xl text-[13px] font-bold tabular-nums ${i === 0 ? 'text-black/25 line-through' : slot === s ? 'text-white' : 'bg-white shadow-sm'}`} style={i !== 0 && slot === s ? { background: INK } : undefined}>
                      {s}
                    </button>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span>
                    <span className="block text-[12px] text-black/45">{t.fee}</span>
                    <span className="text-[20px] font-bold tabular-nums">{rp(doc.p + mode * 20000)}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setToast(t.started);
                      setScr('chat');
                    }}
                    className="h-12 rounded-2xl px-5 text-[14px] font-bold text-white"
                    style={{ background: ACC }}
                  >
                    {t.start}
                  </button>
                </div>
              </div>
            </div>
          )}

          {scr === 'chat' && (
            <div className="flex min-h-full flex-col">
              <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-black/[0.06] bg-white/95 px-4 py-2.5 backdrop-blur">
                <Face k={DOCS[0].k} size={38} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-bold">{DOCS[0].n}</span>
                  <span className="text-[11.5px] font-semibold text-emerald-600">{typing ? t.typing : t.online}</span>
                </span>
                <Ic n="phone" size={19} style={{ color: ACC }} />
                <Ic n="video" size={20} style={{ color: ACC }} />
              </div>
              <div className="flex-1 space-y-2.5 px-4 py-4">
                {[...t.msgs, ...(replied ? [['doc', t.reply]] : []), ...sent.map((m) => ['me', m])].map(([who, m], i) => (
                  <div key={i} className={`flex ${who === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <p className={`max-w-[80%] rounded-[18px] px-3.5 py-2.5 text-[13.5px] leading-snug ${who === 'me' ? 'rounded-br-md text-white' : 'rounded-bl-md bg-white shadow-sm'}`} style={who === 'me' ? { background: ACC } : undefined}>
                      {m}
                    </p>
                  </div>
                ))}
                {typing && (
                  <div className="flex">
                    <span className="flex gap-1 rounded-[18px] rounded-bl-md bg-white px-4 py-3 shadow-sm">
                      {[0, 1, 2].map((d) => (
                        <span key={d} className="demo-pulse h-2 w-2 rounded-full bg-black/30" style={{ animationDelay: `${d * 0.2}s` }} />
                      ))}
                    </span>
                  </div>
                )}
                {replied && (
                  <button type="button" onClick={() => setScr('rx')} className="flex w-full items-center gap-3 rounded-[18px] border border-[#1663e0]/20 bg-white p-3 text-left shadow-sm">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e3efff]" style={{ color: ACC }}>
                      <Ic n="file" size={19} />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[13.5px] font-bold">{t.rx}</span>
                      <span className="text-[11.5px] text-black/45">2 {lang === 'id' ? 'obat' : 'items'}</span>
                    </span>
                    <Ic n="chevR" size={17} />
                  </button>
                )}
                <div ref={chatEnd} />
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!draft.trim()) return;
                  setSent((s) => [...s, draft.trim()]);
                  setDraft('');
                }}
                className="sticky bottom-0 flex items-center gap-2 border-t border-black/[0.06] bg-white px-3 py-2.5"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-black/[0.04]">
                  <Ic n="plus" size={18} />
                </span>
                <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={t.msgPh} className="h-10 min-w-0 flex-1 rounded-full bg-black/[0.04] px-4 text-[14px] focus:outline-none" />
                <button className="grid h-10 w-10 place-items-center rounded-full text-white" style={{ background: ACC }} aria-label="Send">
                  <Ic n="send" size={17} />
                </button>
              </form>
            </div>
          )}

          {scr === 'rx' && (
            <div className="px-5 pb-6">
              <p className="text-[22px] font-bold">{t.rx}</p>
              <p className="text-[12.5px] text-black/50">{t.rxFrom}</p>
              <ul className="mt-4 grid gap-2.5">
                {t.drugs.map(([n, d, p]) => (
                  <li key={n} className="flex items-center gap-3 rounded-[20px] bg-white p-3.5 shadow-sm">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e3efff]" style={{ color: ACC }}>
                      <Ic n="pill" size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-bold">{n}</span>
                      <span className="text-[12px] text-black/50">{d}</span>
                    </span>
                    <span className="text-[13px] font-bold tabular-nums">{rp(p)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 rounded-[20px] bg-[#fffbea] p-3.5">
                <p className="text-[12.5px] font-bold text-[#8a6100]">{t.note}</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#6b4c00]">{t.noteT}</p>
              </div>
              <p className="mt-5 text-[14.5px] font-bold">{t.pharmacy}</p>
              <div className="mt-2 flex items-center gap-3 rounded-[20px] bg-white p-3 shadow-sm">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                  <Pic k="clinicLobby" sizes="56px" max={480} />
                </span>
                <span className="flex-1">
                  <span className="block text-[13.5px] font-bold">{t.pharmName}</span>
                  <span className="flex items-center gap-1 text-[12px] text-emerald-600">
                    <Ic n="truck" size={13} />
                    {t.deliv}
                  </span>
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span>
                  <span className="block text-[12px] text-black/45">{t.total}</span>
                  <span className="text-[20px] font-bold tabular-nums">{rp(51500 + 10000)}</span>
                </span>
                <button type="button" onClick={() => setToast(t.ordered)} className="h-12 rounded-2xl px-6 text-[14px] font-bold text-white" style={{ background: ACC }}>
                  {t.order}
                </button>
              </div>
            </div>
          )}
        </div>
      </AppBody>
      <TabBar items={screens} active={scr} onChange={setScr} accent={ACC} />
    </PhoneStage>
  );
}
