'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, type PhotoKey } from '@/components/portfolio/kit';
import { AppBody, PhoneStage, PhoneToast, StatusBar, TabBar } from '@/components/portfolio/app-kit';
import { F } from './fonts';

/* Demo: aplikasi member gym. Gym, pelatih, dan data latihan ilustrasi. */

const LIME = '#d6ff3f';
const BG = '#0b0b0c';

type Klass = { id: string; n: string; coach: string; face: PhotoKey; k: PhotoKey; time: string; dur: number; spots: number; cap: number; lvl: { id: string; en: string } };
const CLASSES: Klass[] = [
  { id: 'c1', n: 'Strength 45', coach: 'Raka', face: 'pRaka', k: 'barbell', time: '06.30', dur: 45, spots: 3, cap: 16, lvl: { id: 'Menengah', en: 'Intermediate' } },
  { id: 'c2', n: 'Flow Yoga', coach: 'Tasya', face: 'pTasya', k: 'yoga', time: '07.30', dur: 60, spots: 8, cap: 20, lvl: { id: 'Semua level', en: 'All levels' } },
  { id: 'c3', n: 'HIIT Ropes', coach: 'Fajar', face: 'pFajar', k: 'ropes', time: '12.15', dur: 30, spots: 0, cap: 14, lvl: { id: 'Lanjut', en: 'Advanced' } },
  { id: 'c4', n: 'Core & Mobility', coach: 'Tasya', face: 'pTasya', k: 'matWorkout', time: '18.00', dur: 40, spots: 5, cap: 18, lvl: { id: 'Pemula', en: 'Beginner' } },
  { id: 'c5', n: 'Power Lift', coach: 'Raka', face: 'pRaka', k: 'lift', time: '19.30', dur: 60, spots: 2, cap: 10, lvl: { id: 'Lanjut', en: 'Advanced' } },
];

const C = {
  id: {
    kicker: 'Aplikasi member gym · iOS & Android',
    title: (
      <>
        Datang, pindai, <span style={{ color: LIME }}>angkat.</span>
      </>
    ),
    lead: 'Satu aplikasi untuk check-in tanpa kartu, booking kelas, program latihan dari pelatih, dan perpanjang membership.',
    points: ['Check-in dengan QR di pintu masuk', 'Booking kelas dan daftar tunggu otomatis', 'Program latihan yang dicatat set demi set', 'Perpanjang membership lewat QRIS'],
    stores: '4,9 · dipakai 3 cabang',
    screens: ['Beranda', 'Kelas', 'Latihan', 'Kartu'],
    hi: 'Selamat pagi, Andi',
    streak: 'hari beruntun',
    today: 'Hari ini',
    steps: 'langkah',
    kcal: 'kkal',
    active: 'menit aktif',
    booked: 'Kelas kamu berikutnya',
    crowd: 'Keramaian gym sekarang',
    quiet: 'Sepi · cocok untuk latihan beban',
    week: 'Minggu ini',
    days: ['S', 'S', 'R', 'K', 'J', 'S', 'M'],
    classes: 'Kelas hari ini',
    left: (n: number) => (n ? `${n} slot tersisa` : 'Penuh'),
    book: 'Booking',
    bookedBtn: 'Terdaftar',
    wait: 'Daftar tunggu',
    bookedMsg: (n: string) => `Kamu terdaftar di ${n}`,
    waitMsg: 'Kamu masuk daftar tunggu, kami kabari kalau ada slot',
    min: 'mnt',
    plan: 'Program · Upper body A',
    planBy: 'dari Coach Raka · minggu 3 dari 8',
    rest: 'Istirahat',
    startRest: 'Mulai istirahat 90 dtk',
    finish: 'Selesai latihan',
    finished: 'Latihan tersimpan. Volume naik 6% dari minggu lalu',
    ex: [
      ['Bench press', '4 × 8', '62,5 kg'],
      ['Pull up', '4 × 6', 'berat badan'],
      ['Overhead press', '3 × 10', '35 kg'],
      ['Seated row', '3 × 12', '50 kg'],
      ['Face pull', '3 × 15', '15 kg'],
    ],
    card: 'Kartu member',
    scan: 'Tunjukkan QR ini di pintu masuk',
    plan2: 'Black · 12 bulan',
    valid: 'Berlaku sampai 14 Agu 2027',
    branches: 'Akses 3 cabang: Dago, Buah Batu, Pasteur',
    renew: 'Perpanjang',
    visits: 'kunjungan tahun ini',
  },
  en: {
    kicker: 'Gym membership app · iOS & Android',
    title: (
      <>
        Walk in, scan, <span style={{ color: LIME }}>lift.</span>
      </>
    ),
    lead: 'One app for card-free check-in, class booking, training plans from coaches, and membership renewals.',
    points: ['QR check-in at the entrance', 'Class booking with an automatic waitlist', 'Training plans logged set by set', 'Renew membership with QRIS'],
    stores: '4.9 · used across 3 branches',
    screens: ['Home', 'Classes', 'Workout', 'Card'],
    hi: 'Good morning, Andi',
    streak: 'day streak',
    today: 'Today',
    steps: 'steps',
    kcal: 'kcal',
    active: 'active min',
    booked: 'Your next class',
    crowd: 'Gym crowd right now',
    quiet: 'Quiet · good time for weights',
    week: 'This week',
    days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    classes: 'Today’s classes',
    left: (n: number) => (n ? `${n} spots left` : 'Full'),
    book: 'Book',
    bookedBtn: 'Booked',
    wait: 'Waitlist',
    bookedMsg: (n: string) => `You are booked into ${n}`,
    waitMsg: 'You are on the waitlist, we’ll tell you if a spot opens',
    min: 'min',
    plan: 'Plan · Upper body A',
    planBy: 'from Coach Raka · week 3 of 8',
    rest: 'Rest',
    startRest: 'Start 90 s rest',
    finish: 'Finish workout',
    finished: 'Workout saved. Volume up 6% from last week',
    ex: [
      ['Bench press', '4 × 8', '62.5 kg'],
      ['Pull up', '4 × 6', 'bodyweight'],
      ['Overhead press', '3 × 10', '35 kg'],
      ['Seated row', '3 × 12', '50 kg'],
      ['Face pull', '3 × 15', '15 kg'],
    ],
    card: 'Membership card',
    scan: 'Show this QR at the entrance',
    plan2: 'Black · 12 months',
    valid: 'Valid until 14 Aug 2027',
    branches: 'Access to 3 branches: Dago, Buah Batu, Pasteur',
    renew: 'Renew',
    visits: 'visits this year',
  },
};

/** QR dekoratif yang konsisten (bukan kode sungguhan). */
function FakeQr() {
  const cells = Array.from({ length: 21 * 21 }, (_, i) => {
    const x = i % 21;
    const y = Math.floor(i / 21);
    const finder = (a: number, b: number) => x >= a && x < a + 7 && y >= b && y < b + 7;
    if (finder(0, 0) || finder(14, 0) || finder(0, 14)) {
      const lx = x % 14 === x ? x : x - 14;
      const ly = y % 14 === y ? y : y - 14;
      const ring = lx === 0 || lx === 6 || ly === 0 || ly === 6;
      const core = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
      return ring || core;
    }
    return ((x * 7 + y * 13 + x * y) % 5) < 2;
  });
  return (
    <svg viewBox="0 0 21 21" className="h-full w-full" shapeRendering="crispEdges" aria-hidden="true">
      {cells.map((on, i) => (on ? <rect key={i} x={i % 21} y={Math.floor(i / 21)} width="1" height="1" fill="#0b0b0c" /> : null))}
    </svg>
  );
}

export default function GerakFitness() {
  const { lang } = useLang();
  const t = C[lang];
  const [scr, setScr] = useState('home');
  const [booked, setBooked] = useState<Record<string, 'book' | 'wait'>>({ c1: 'book' });
  const [done, setDone] = useState<Record<number, number>>({ 0: 4, 1: 2 });
  const [rest, setRest] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const ids = ['home', 'classes', 'workout', 'card'];
  const screens = t.screens.map((label, i) => ({ id: ids[i], label, icon: ['home', 'cal', 'dumbbell', 'qr'][i] }));
  const disp = { fontFamily: F.unbounded };

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(id);
  }, [toast]);
  useEffect(() => {
    if (rest <= 0) return;
    const id = setTimeout(() => setRest((r) => r - 1), 1000);
    return () => clearTimeout(id);
  }, [rest]);

  const next = CLASSES.find((c) => booked[c.id] === 'book') ?? CLASSES[0];
  const totalSets = t.ex.reduce((s, e) => s + Number(e[1].split(' × ')[0]), 0);
  const doneSets = Object.values(done).reduce((s, n) => s + n, 0);

  return (
    <PhoneStage
      bg={BG}
      ink="#f4f4f0"
      accent={LIME}
      font={F.spaceGrotesk}
      brand="Gerak"
      logo={
        <span className="grid h-11 w-11 place-items-center rounded-2xl text-black" style={{ background: LIME }}>
          <Ic n="bolt" size={22} stroke={2.4} />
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
      <div className="absolute inset-0 bg-[#0b0b0c]" />
      <StatusBar dark />
      <PhoneToast show={!!toast} accent={LIME}>
        {toast}
      </PhoneToast>
      <AppBody id={scr} className="text-white">
        {scr === 'home' && (
          <div className="px-5 pb-6" style={{ fontFamily: F.spaceGrotesk }}>
            <div className="flex items-center justify-between pt-1">
              <div>
                <p className="text-[13px] text-white/50">{t.hi}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[22px] font-bold" style={disp}>
                  🔥 12 <span className="text-[13px] font-medium text-white/60" style={{ fontFamily: F.spaceGrotesk }}>{t.streak}</span>
                </p>
              </div>
              <Face k="pAndi" size={42} className="ring-2 ring-[#d6ff3f]" />
            </div>
            <div className="mt-5 flex items-center gap-5 rounded-[24px] bg-white/[0.06] p-4">
              <div className="relative h-[104px] w-[104px] shrink-0">
                <svg viewBox="0 0 100 100" className="-rotate-90" aria-hidden="true">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#ffffff14" strokeWidth="10" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke={LIME} strokeWidth="10" strokeLinecap="round" strokeDasharray={`${0.74 * 264} 264`} />
                  <circle cx="50" cy="50" r="28" fill="none" stroke="#ffffff14" strokeWidth="8" />
                  <circle cx="50" cy="50" r="28" fill="none" stroke="#7cf0ff" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${0.52 * 176} 176`} />
                </svg>
                <span className="absolute inset-0 grid place-items-center text-[13px] font-bold">74%</span>
              </div>
              <dl className="grid flex-1 gap-2.5">
                {[
                  ['7.412', t.steps, LIME],
                  ['486', t.kcal, '#7cf0ff'],
                  ['38', t.active, '#ff8a5b'],
                ].map(([a, b, c]) => (
                  <div key={b} className="flex items-baseline gap-2">
                    <dt className="text-[20px] font-bold tabular-nums" style={{ color: c }}>
                      {a}
                    </dt>
                    <dd className="text-[12.5px] text-white/55">{b}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/45">{t.booked}</p>
            <div className="relative mt-2 h-[150px] overflow-hidden rounded-[24px]">
              <Pic k={next.k} sizes="370px" max={800} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-x-4 bottom-3 flex items-end justify-between">
                <div>
                  <p className="text-[20px] font-bold" style={disp}>
                    {next.n}
                  </p>
                  <p className="text-[13px] text-white/70">
                    {next.time} · {next.dur} {t.min} · Coach {next.coach}
                  </p>
                </div>
                <Face k={next.face} size={38} className="ring-2 ring-white/50" />
              </div>
            </div>
            <div className="mt-4 rounded-[24px] bg-white/[0.06] p-4">
              <div className="flex items-center justify-between">
                <p className="text-[14px] font-semibold">{t.crowd}</p>
                <span className="rounded-full px-2 py-0.5 text-[11px] font-bold text-black" style={{ background: LIME }}>
                  32%
                </span>
              </div>
              <div className="mt-3 flex h-14 items-end gap-1">
                {[20, 35, 62, 80, 54, 40, 32, 45, 70, 88, 76, 50].map((v, i) => (
                  <span key={i} className="flex-1 rounded-t" style={{ height: `${v}%`, background: i === 6 ? LIME : '#ffffff1f' }} />
                ))}
              </div>
              <p className="mt-2 text-[12.5px] text-white/50">{t.quiet}</p>
            </div>
            <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/45">{t.week}</p>
            <div className="mt-2 flex justify-between">
              {t.days.map((d, i) => (
                <span key={i} className="flex flex-col items-center gap-1.5">
                  <span className={`grid h-10 w-10 place-items-center rounded-full text-[13px] font-bold ${i < 4 ? 'text-black' : i === 4 ? 'ring-2 ring-[#d6ff3f]' : 'bg-white/[0.06] text-white/40'}`} style={i < 4 ? { background: LIME } : undefined}>
                    {i < 4 ? <Ic n="check" size={16} stroke={3} /> : d}
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}

        {scr === 'classes' && (
          <div className="px-5 pb-6">
            <p className="text-[24px] font-bold" style={disp}>
              {t.classes}
            </p>
            <ul className="mt-4 grid gap-3">
              {CLASSES.map((c) => {
                const st = booked[c.id];
                return (
                  <li key={c.id} className="overflow-hidden rounded-[22px] bg-white/[0.06]">
                    <div className="flex gap-3 p-3">
                      <span className="relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-2xl">
                        <Pic k={c.k} sizes="84px" max={480} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between">
                          <span className="text-[13px] font-bold tabular-nums" style={{ color: LIME }}>
                            {c.time}
                          </span>
                          <span className="text-[11.5px] text-white/45">{c.lvl[lang]}</span>
                        </span>
                        <span className="mt-0.5 block text-[16px] font-bold">{c.n}</span>
                        <span className="mt-1 flex items-center gap-1.5 text-[12.5px] text-white/55">
                          <Face k={c.face} size={18} />
                          {c.coach} · {c.dur} {t.min}
                        </span>
                        <span className="mt-2 flex items-center justify-between gap-2">
                          <span className={`text-[12px] ${c.spots ? 'text-white/60' : 'text-[#ff8a5b]'}`}>{t.left(c.spots)}</span>
                          <button
                            type="button"
                            onClick={() => {
                              if (st) return;
                              const kind = c.spots ? 'book' : 'wait';
                              setBooked((b) => ({ ...b, [c.id]: kind }));
                              setToast(kind === 'book' ? t.bookedMsg(c.n) : t.waitMsg);
                            }}
                            className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-bold ${st ? 'bg-white/10 text-white/70' : 'text-black'}`}
                            style={st ? undefined : { background: c.spots ? LIME : '#ff8a5b' }}
                          >
                            {st === 'book' ? `✓ ${t.bookedBtn}` : st === 'wait' ? `⏳ ${t.wait}` : c.spots ? t.book : t.wait}
                          </button>
                        </span>
                      </span>
                    </div>
                    <div className="h-1 bg-white/[0.06]">
                      <div className="h-full" style={{ width: `${((c.cap - c.spots) / c.cap) * 100}%`, background: c.spots ? LIME : '#ff8a5b' }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {scr === 'workout' && (
          <div className="px-5 pb-6">
            <div className="relative h-[120px] overflow-hidden rounded-[22px]">
              <Pic k="gymFloor" sizes="370px" max={800} />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 to-black/20" />
              <div className="absolute inset-y-0 left-4 flex flex-col justify-center">
                <p className="text-[18px] font-bold" style={disp}>
                  {t.plan}
                </p>
                <p className="text-[12.5px] text-white/65">{t.planBy}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full transition-all" style={{ width: `${(doneSets / totalSets) * 100}%`, background: LIME }} />
              </div>
              <span className="text-[12.5px] font-bold tabular-nums">
                {doneSets}/{totalSets}
              </span>
            </div>
            <ul className="mt-4 grid gap-2.5">
              {t.ex.map(([n, sets, w], i) => {
                const total = Number(sets.split(' × ')[0]);
                const d = done[i] ?? 0;
                return (
                  <li key={n} className="rounded-[18px] bg-white/[0.06] p-3.5">
                    <div className="flex items-center justify-between">
                      <span>
                        <span className="block text-[15px] font-bold">{n}</span>
                        <span className="text-[12.5px] text-white/50">
                          {sets} · {w}
                        </span>
                      </span>
                      {d >= total && <Ic n="check" size={20} stroke={2.6} style={{ color: LIME }} />}
                    </div>
                    <div className="mt-2.5 flex gap-1.5">
                      {Array.from({ length: total }, (_, s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => {
                            setDone((x) => ({ ...x, [i]: s < d ? s : s + 1 }));
                            if (s >= d) setRest(90);
                          }}
                          className={`h-9 flex-1 rounded-xl text-[12.5px] font-bold ${s < d ? 'text-black' : 'bg-white/[0.07] text-white/50'}`}
                          style={s < d ? { background: LIME } : undefined}
                        >
                          {s + 1}
                        </button>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={() => setRest(90)} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-white/10 text-[14px] font-bold tabular-nums">
                <Ic n="clock" size={17} />
                {rest > 0 ? `${t.rest} ${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}` : t.startRest}
              </button>
              <button type="button" onClick={() => setToast(t.finished)} className="h-12 flex-1 rounded-2xl text-[14px] font-bold text-black" style={{ background: LIME }}>
                {t.finish}
              </button>
            </div>
          </div>
        )}

        {scr === 'card' && (
          <div className="px-5 pb-6">
            <p className="text-[24px] font-bold" style={disp}>
              {t.card}
            </p>
            <div className="relative mt-4 overflow-hidden rounded-[26px] p-5 text-black" style={{ background: LIME }}>
              <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-black/10" />
              <div className="relative flex items-center gap-3">
                <Face k="pAndi" size={48} className="ring-2 ring-black/20" />
                <div>
                  <p className="text-[17px] font-bold">Andi Wirawan</p>
                  <p className="text-[12.5px] opacity-70">ID GRK-0042188</p>
                </div>
              </div>
              <div className="relative mx-auto mt-5 aspect-square w-[64%] rounded-2xl bg-white p-3">
                <FakeQr />
              </div>
              <p className="relative mt-3 text-center text-[12.5px] font-semibold opacity-70">{t.scan}</p>
            </div>
            <div className="mt-4 rounded-[22px] bg-white/[0.06] p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[16px] font-bold">{t.plan2}</p>
                  <p className="mt-0.5 text-[12.5px] text-white/55">{t.valid}</p>
                </div>
                <button type="button" className="rounded-full px-3.5 py-1.5 text-[12.5px] font-bold text-black" style={{ background: LIME }}>
                  {t.renew}
                </button>
              </div>
              <p className="mt-3 flex items-center gap-2 text-[12.5px] text-white/60">
                <Ic n="pin" size={14} />
                {t.branches}
              </p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                ['146', t.visits],
                ['12', t.streak],
              ].map(([a, b]) => (
                <div key={b} className="rounded-[20px] bg-white/[0.06] p-4">
                  <p className="text-[26px] font-bold" style={{ ...disp, color: LIME }}>
                    {a}
                  </p>
                  <p className="text-[12.5px] text-white/55">{b}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </AppBody>
      <TabBar items={screens} active={scr} onChange={setScr} accent={LIME} dark />
    </PhoneStage>
  );
}
