'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { AppBody, PhoneStage, PhoneToast, StatusBar, TabBar } from '@/components/portfolio/app-kit';
import { F } from './fonts';

/* Demo: aplikasi booking barbershop. Barbershop, kapster, dan harga ilustrasi. */

const GOLD = '#e0b36a';
const BG = '#1a1410';
const CARD = '#261d17';

type Barber = { id: string; n: string; k: PhotoKey; spec: { id: string; en: string }; rate: number; cuts: number };
const BARBERS: Barber[] = [
  { id: 'b1', n: 'Dimas', k: 'pDimas', spec: { id: 'Fade & skin fade', en: 'Fades & skin fades' }, rate: 4.9, cuts: 2140 },
  { id: 'b2', n: 'Raka', k: 'pRaka', spec: { id: 'Gaya klasik & pompadour', en: 'Classic & pompadour' }, rate: 4.8, cuts: 1680 },
  { id: 'b3', n: 'Fajar', k: 'pFajar', spec: { id: 'Jenggot & cukur basah', en: 'Beard & wet shave' }, rate: 4.9, cuts: 1920 },
];

type Svc = { id: string; n: { id: string; en: string }; p: number; min: number };
const SVCS: Svc[] = [
  { id: 'v1', n: { id: 'Potong rambut', en: 'Haircut' }, p: 65000, min: 40 },
  { id: 'v2', n: { id: 'Potong + cuci + styling', en: 'Cut, wash & style' }, p: 90000, min: 55 },
  { id: 'v3', n: { id: 'Rapikan jenggot', en: 'Beard trim' }, p: 45000, min: 25 },
  { id: 'v4', n: { id: 'Cukur basah handuk hangat', en: 'Hot towel wet shave' }, p: 70000, min: 35 },
];

const C = {
  id: {
    kicker: 'Aplikasi barbershop · iOS & Android',
    title: (
      <>
        Datang tepat waktu, <span style={{ color: GOLD }}>tanpa antre.</span>
      </>
    ),
    lead: 'Pelanggan memilih kapster, layanan, dan jam sendiri. Barbershop dapat jadwal rapi, pengingat otomatis, dan pelanggan yang kembali.',
    points: ['Booking kapster favorit dalam 30 detik', 'Pengingat WhatsApp H-1 dan 1 jam sebelum', 'Galeri gaya untuk referensi potongan', 'Kartu stempel digital: potong ke-6 gratis'],
    stores: '4,9 · 3 cabang di Bandung',
    screens: ['Beranda', 'Booking', 'Gaya', 'Kartu'],
    hi: 'Halo, Bagus',
    next: 'Jadwal berikutnya',
    nextT: 'Sabtu, 26 Des · 16.00',
    with: 'bersama',
    barbers: 'Kapster',
    cuts: 'potongan',
    services: 'Layanan',
    min: 'mnt',
    bookT: 'Booking',
    service: 'Layanan',
    barber: 'Kapster',
    date: 'Tanggal',
    time: 'Jam',
    total: 'Total',
    confirm: 'Konfirmasi booking',
    confirmed: 'Booking dikonfirmasi. Pengingat dikirim ke WhatsApp',
    days: ['Sab', 'Min', 'Sen', 'Sel', 'Rab'],
    styles: 'Galeri gaya',
    stylesSub: 'Tunjukkan ke kapster sebagai referensi',
    tags: ['Semua', 'Fade', 'Klasik', 'Jenggot'],
    save: 'Simpan',
    saved: 'Gaya disimpan ke favorit',
    card: 'Kartu stempel',
    cardSub: 'Potongan ke-6 gratis',
    stamps: (n: number) => `${n} dari 6 stempel`,
    history: 'Riwayat',
    branch: 'Cabang Dago',
  },
  en: {
    kicker: 'Barbershop app · iOS & Android',
    title: (
      <>
        Arrive on time, <span style={{ color: GOLD }}>skip the queue.</span>
      </>
    ),
    lead: 'Customers pick their barber, service, and time. The shop gets a tidy schedule, automatic reminders, and customers who come back.',
    points: ['Book a favourite barber in 30 seconds', 'WhatsApp reminders the day before and 1 hour before', 'Style gallery for cut references', 'Digital stamp card: 6th cut free'],
    stores: '4.9 · 3 branches in Bandung',
    screens: ['Home', 'Book', 'Styles', 'Card'],
    hi: 'Hi, Bagus',
    next: 'Next appointment',
    nextT: 'Saturday, 26 Dec · 4:00pm',
    with: 'with',
    barbers: 'Barbers',
    cuts: 'cuts',
    services: 'Services',
    min: 'min',
    bookT: 'Book',
    service: 'Service',
    barber: 'Barber',
    date: 'Date',
    time: 'Time',
    total: 'Total',
    confirm: 'Confirm booking',
    confirmed: 'Booking confirmed. A reminder was sent to WhatsApp',
    days: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed'],
    styles: 'Style gallery',
    stylesSub: 'Show your barber as a reference',
    tags: ['All', 'Fade', 'Classic', 'Beard'],
    save: 'Save',
    saved: 'Style saved to favourites',
    card: 'Stamp card',
    cardSub: '6th cut free',
    stamps: (n: number) => `${n} of 6 stamps`,
    history: 'History',
    branch: 'Dago branch',
  },
};

const TIMES = ['10.00', '11.00', '13.00', '14.00', '15.00', '16.00', '17.00', '19.00', '20.00'];
const STYLES: { k: PhotoKey; n: string; tag: number }[] = [
  { k: 'fade', n: 'Mid fade + textured top', tag: 1 },
  { k: 'haircut', n: 'Messy crop', tag: 2 },
  { k: 'barberChair', n: 'Beard sculpt', tag: 3 },
  { k: 'pBizman', n: 'Side part', tag: 2 },
  { k: 'pRaka', n: 'Low taper', tag: 1 },
  { k: 'pDimas', n: 'Short crew', tag: 2 },
];

export default function Pangkas() {
  const { lang } = useLang();
  const t = C[lang];
  const [scr, setScr] = useState('home');
  const [svc, setSvc] = useState('v2');
  const [bar, setBar] = useState('b1');
  const [day, setDay] = useState(0);
  const [time, setTime] = useState('16.00');
  const [tag, setTag] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const ids = ['home', 'book', 'styles', 'card'];
  const screens = t.screens.map((label, i) => ({ id: ids[i], label, icon: ['home', 'scissors', 'grid', 'gift'][i] }));
  const disp = { fontFamily: F.syne };
  const s = SVCS.find((x) => x.id === svc)!;
  const b = BARBERS.find((x) => x.id === bar)!;

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <PhoneStage
      bg={BG}
      ink="#f0d9b5"
      accent={GOLD}
      font={F.syne}
      brand="Pangkas"
      logo={
        <span className="grid h-11 w-11 place-items-center rounded-2xl text-[#1a1410]" style={{ background: GOLD }}>
          <Ic n="scissors" size={22} stroke={2.2} />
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
      <div className="absolute inset-0" style={{ background: BG }} />
      <StatusBar dark />
      <PhoneToast show={!!toast} accent={GOLD}>
        {toast}
      </PhoneToast>
      <AppBody id={scr} className="text-[#f6ecdd]">
        <div style={{ fontFamily: F.manrope }}>
          {scr === 'home' && (
            <div className="pb-6">
              <div className="flex items-center justify-between px-5 pt-1">
                <p className="text-[24px] font-bold" style={disp}>
                  {t.hi}
                </p>
                <Face k="pBagus" size={40} className="ring-2 ring-[#e0b36a]" />
              </div>
              <div className="relative mx-4 mt-4 h-[170px] overflow-hidden rounded-[24px]">
                <Pic k="barberShop" sizes="370px" max={800} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute inset-x-4 bottom-3">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em]" style={{ color: GOLD }}>
                    {t.next}
                  </p>
                  <p className="mt-0.5 text-[19px] font-bold" style={disp}>
                    {t.nextT}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-[13px] text-white/75">
                    <Face k="pDimas" size={22} />
                    {SVCS[1].n[lang]} · {t.with} Dimas
                  </p>
                </div>
              </div>
              <p className="mx-5 mt-5 text-[16px] font-bold" style={disp}>
                {t.barbers}
              </p>
              <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-5">
                {BARBERS.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => {
                      setBar(x.id);
                      setScr('book');
                    }}
                    className="w-[132px] shrink-0 overflow-hidden rounded-[20px] text-left"
                    style={{ background: CARD }}
                  >
                    <span className="relative block aspect-[4/4.4]">
                      <Pic k={x.k} sizes="132px" max={480} className="object-[50%_22%]" />
                    </span>
                    <span className="block p-2.5">
                      <span className="block text-[15px] font-bold" style={disp}>
                        {x.n}
                      </span>
                      <span className="block truncate text-[11.5px] text-white/55">{x.spec[lang]}</span>
                      <span className="mt-1 block text-[11.5px] font-semibold" style={{ color: GOLD }}>
                        ★ {x.rate} · {x.cuts.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')} {t.cuts}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              <p className="mx-5 mt-5 text-[16px] font-bold" style={disp}>
                {t.services}
              </p>
              <ul className="mx-4 mt-2 divide-y divide-white/[0.06] rounded-[20px]" style={{ background: CARD }}>
                {SVCS.map((x) => (
                  <li key={x.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSvc(x.id);
                        setScr('book');
                      }}
                      className="flex w-full items-center justify-between px-4 py-3.5 text-left"
                    >
                      <span>
                        <span className="block text-[14.5px] font-semibold">{x.n[lang]}</span>
                        <span className="text-[12px] text-white/45">
                          {x.min} {t.min}
                        </span>
                      </span>
                      <span className="text-[14px] font-bold tabular-nums" style={{ color: GOLD }}>
                        {rp(x.p)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {scr === 'book' && (
            <div className="px-5 pb-6">
              <p className="text-[24px] font-bold" style={disp}>
                {t.bookT}
              </p>
              <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45">{t.barber}</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {BARBERS.map((x) => (
                  <button key={x.id} type="button" onClick={() => setBar(x.id)} className={`flex flex-col items-center gap-1.5 rounded-2xl py-3 ${bar === x.id ? 'ring-2' : ''}`} style={{ background: CARD, ['--tw-ring-color' as string]: GOLD }}>
                    <Face k={x.k} size={46} />
                    <span className="text-[13px] font-bold">{x.n}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45">{t.service}</p>
              <div className="mt-2 grid gap-1.5">
                {SVCS.map((x) => (
                  <button key={x.id} type="button" onClick={() => setSvc(x.id)} className="flex items-center justify-between rounded-2xl px-3.5 py-3 text-left" style={{ background: svc === x.id ? GOLD : CARD, color: svc === x.id ? BG : undefined }}>
                    <span className="text-[14px] font-semibold">{x.n[lang]}</span>
                    <span className="text-[13px] font-bold tabular-nums">{rp(x.p)}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45">{t.date}</p>
              <div className="mt-2 grid grid-cols-5 gap-1.5">
                {t.days.map((d, i) => (
                  <button key={d} type="button" onClick={() => setDay(i)} className="rounded-2xl py-2 text-center" style={{ background: day === i ? GOLD : CARD, color: day === i ? BG : undefined }}>
                    <span className="block text-[11px] font-semibold opacity-70">{d}</span>
                    <span className="text-[17px] font-bold">{26 + i > 31 ? 26 + i - 31 : 26 + i}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45">{t.time}</p>
              <div className="mt-2 grid grid-cols-5 gap-1.5">
                {TIMES.map((x, i) => {
                  const off = (i + day * 2) % 4 === 1;
                  return (
                    <button key={x} type="button" disabled={off} onClick={() => setTime(x)} className={`h-10 rounded-xl text-[12.5px] font-bold tabular-nums ${off ? 'text-white/20 line-through' : ''}`} style={off ? { background: 'transparent' } : { background: time === x ? GOLD : CARD, color: time === x ? BG : undefined }}>
                      {x}
                    </button>
                  );
                })}
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-[20px] p-3.5" style={{ background: CARD }}>
                <Face k={b.k} size={42} />
                <span className="flex-1">
                  <span className="block text-[13.5px] font-semibold">
                    {s.n[lang]} · {b.n}
                  </span>
                  <span className="text-[12px] text-white/50">
                    {t.days[day]} · {time} · {t.branch}
                  </span>
                </span>
                <span className="text-[16px] font-bold tabular-nums" style={{ color: GOLD }}>
                  {rp(s.p)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setToast(t.confirmed);
                  setScr('home');
                }}
                className="mt-3 h-13 w-full rounded-2xl py-3.5 text-[15px] font-bold"
                style={{ background: GOLD, color: BG }}
              >
                {t.confirm}
              </button>
            </div>
          )}

          {scr === 'styles' && (
            <div className="px-5 pb-6">
              <p className="text-[24px] font-bold" style={disp}>
                {t.styles}
              </p>
              <p className="text-[13px] text-white/55">{t.stylesSub}</p>
              <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
                {t.tags.map((x, i) => (
                  <button key={x} type="button" onClick={() => setTag(i)} className="shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold" style={{ background: tag === i ? GOLD : CARD, color: tag === i ? BG : undefined }}>
                    {x}
                  </button>
                ))}
              </div>
              <div className="mt-4 columns-2 gap-2.5">
                {STYLES.filter((x) => tag === 0 || x.tag === tag).map((x, i) => (
                  <div key={x.n} className={`relative mb-2.5 break-inside-avoid overflow-hidden rounded-[20px] ${i % 3 === 0 ? 'aspect-[3/4.4]' : 'aspect-[3/3.6]'}`}>
                    <Pic k={x.k} sizes="170px" max={480} className="object-[50%_25%]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <span className="absolute bottom-2 left-2.5 right-9 text-[12.5px] font-bold leading-tight">{x.n}</span>
                    <button type="button" onClick={() => setToast(t.saved)} className="absolute bottom-2 right-2 grid h-7 w-7 place-items-center rounded-full bg-white/20 backdrop-blur" aria-label={t.save}>
                      <Ic n="heart" size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {scr === 'card' && (
            <div className="px-5 pb-6">
              <p className="text-[24px] font-bold" style={disp}>
                {t.card}
              </p>
              <div className="relative mt-4 overflow-hidden rounded-[26px] p-5" style={{ background: GOLD, color: BG }}>
                <span className="absolute -right-6 -top-8 text-[120px] leading-none opacity-10" style={disp}>
                  ✂
                </span>
                <p className="text-[13px] font-semibold opacity-70">{t.cardSub}</p>
                <p className="mt-1 text-[22px] font-bold" style={disp}>
                  {t.stamps(4)}
                </p>
                <div className="mt-4 grid grid-cols-6 gap-2">
                  {Array.from({ length: 6 }, (_, i) => (
                    <span key={i} className={`grid aspect-square place-items-center rounded-full ${i < 4 ? 'bg-[#1a1410] text-[#e0b36a]' : 'border-2 border-dashed border-[#1a1410]/30'}`}>
                      {i < 4 ? <Ic n="scissors" size={15} /> : i === 5 ? <Ic n="gift" size={15} /> : null}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-5 text-[16px] font-bold" style={disp}>
                {t.history}
              </p>
              <ul className="mt-2 grid gap-2">
                {[
                  ['5 Des', 'v2', 'pDimas', 'Dimas'],
                  ['14 Nov', 'v1', 'pRaka', 'Raka'],
                  ['20 Okt', 'v3', 'pFajar', 'Fajar'],
                  ['26 Sep', 'v2', 'pDimas', 'Dimas'],
                ].map(([d, v, k, n]) => (
                  <li key={d} className="flex items-center gap-3 rounded-[18px] p-3" style={{ background: CARD }}>
                    <Face k={k as PhotoKey} size={38} />
                    <span className="flex-1">
                      <span className="block text-[13.5px] font-semibold">{SVCS.find((x) => x.id === v)!.n[lang]}</span>
                      <span className="text-[12px] text-white/50">
                        {lang === 'en' ? d.replace('Des', 'Dec').replace('Okt', 'Oct') : d} · {n}
                      </span>
                    </span>
                    <span className="text-[13px] font-bold tabular-nums" style={{ color: GOLD }}>
                      {rp(SVCS.find((x) => x.id === v)!.p)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </AppBody>
      <TabBar items={screens} active={scr} onChange={setScr} accent={GOLD} dark />
    </PhoneStage>
  );
}
