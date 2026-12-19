'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { AppBody, PhoneStage, PhoneToast, StatusBar, TabBar } from '@/components/portfolio/app-kit';
import { F } from './fonts';

/* Demo: aplikasi pencatat keuangan pribadi. Pengguna dan angka ilustrasi. */

const ACC = '#4361ee';
const BG = '#1e2a78';
const MINT = '#3ddc97';

type Cat = 'food' | 'transport' | 'bills' | 'fun' | 'shop' | 'income';
const CATS: Record<Cat, { c: string; ic: string; id: string; en: string }> = {
  food: { c: '#ff8a5b', ic: 'coffee', id: 'Makan', en: 'Food' },
  transport: { c: '#4cc9f0', ic: 'car', id: 'Transport', en: 'Transport' },
  bills: { c: '#7209b7', ic: 'bolt', id: 'Tagihan', en: 'Bills' },
  fun: { c: '#f72585', ic: 'play', id: 'Hiburan', en: 'Fun' },
  shop: { c: '#ffbe0b', ic: 'bag', id: 'Belanja', en: 'Shopping' },
  income: { c: MINT, ic: 'wallet', id: 'Pemasukan', en: 'Income' },
};

type Tx = { id: number; n: string; cat: Cat; amt: number; time: string };
const TXS: Tx[] = [
  { id: 1, n: 'Kopi susu gula aren', cat: 'food', amt: -28000, time: '08.12' },
  { id: 2, n: 'Ojek online ke kantor', cat: 'transport', amt: -21000, time: '08.40' },
  { id: 3, n: 'Makan siang tim', cat: 'food', amt: -65000, time: '12.30' },
  { id: 4, n: 'Proyek desain logo', cat: 'income', amt: 1500000, time: '14.05' },
  { id: 5, n: 'Token listrik', cat: 'bills', amt: -200000, time: '16.20' },
  { id: 6, n: 'Langganan musik', cat: 'fun', amt: -54990, time: '19.00' },
];

const C = {
  id: {
    kicker: 'Aplikasi keuangan pribadi · iOS & Android',
    title: (
      <>
        Tahu uangmu ke mana, <span style={{ color: MINT }}>sebelum habis.</span>
      </>
    ),
    lead: 'Catat pengeluaran dalam tiga ketukan, atur anggaran per kategori, dan kumpulkan tabungan untuk tujuan yang jelas.',
    points: ['Catat transaksi secepat mengetik pesan', 'Anggaran bulanan dengan peringatan dini', 'Target tabungan dengan progres visual', 'Data terenkripsi dan bisa diekspor ke Excel'],
    stores: '4,7 · 50 rb pengguna',
    screens: ['Ringkasan', 'Catat', 'Anggaran', 'Tabungan'],
    hi: 'Hai, Reza',
    balance: 'Saldo semua dompet',
    inM: 'Masuk',
    outM: 'Keluar',
    month: 'Desember',
    trend: 'Pengeluaran 7 hari',
    today: 'Hari ini',
    add: 'Catat transaksi',
    amount: 'Jumlah',
    note: 'Catatan',
    notePh: 'Makan malam',
    cat: 'Kategori',
    wallet: 'Dompet',
    wallets: ['Rekening utama', 'E-wallet', 'Tunai'],
    save: 'Simpan',
    saved: 'Transaksi tersimpan',
    expense: 'Pengeluaran',
    incomeT: 'Pemasukan',
    budget: 'Anggaran Desember',
    left: 'sisa',
    over: 'Hampir habis',
    of: 'dari',
    goals: 'Target tabungan',
    goal: [
      ['Dana darurat', 'pReza', 18000000, 30000000, 'shield', 'Jun 2027'],
      ['Liburan ke Labuan Bajo', 'bayResort', 4200000, 9000000, 'sun', 'Agu 2027'],
      ['Laptop baru', 'stethoLaptop', 9600000, 16000000, 'grid', 'Mar 2027'],
    ] as [string, PhotoKey, number, number, string, string][],
    topup: 'Tambah setoran',
    topped: 'Setoran ditambahkan ke target',
    by: 'target',
    tip: 'Pengeluaran makan naik 18% dari bulan lalu. Coba bawa bekal 2 hari seminggu untuk hemat sekitar Rp 260.000.',
  },
  en: {
    kicker: 'Personal finance app · iOS & Android',
    title: (
      <>
        Know where your money goes, <span style={{ color: MINT }}>before it’s gone.</span>
      </>
    ),
    lead: 'Log spending in three taps, set budgets per category, and save toward goals that are easy to see.',
    points: ['Log a transaction as fast as a text', 'Monthly budgets with early warnings', 'Savings goals with visual progress', 'Encrypted data, exportable to Excel'],
    stores: '4.7 · 50k users',
    screens: ['Overview', 'Add', 'Budget', 'Goals'],
    hi: 'Hi, Reza',
    balance: 'Balance across wallets',
    inM: 'In',
    outM: 'Out',
    month: 'December',
    trend: 'Spending over 7 days',
    today: 'Today',
    add: 'Add transaction',
    amount: 'Amount',
    note: 'Note',
    notePh: 'Dinner',
    cat: 'Category',
    wallet: 'Wallet',
    wallets: ['Main account', 'E-wallet', 'Cash'],
    save: 'Save',
    saved: 'Transaction saved',
    expense: 'Expense',
    incomeT: 'Income',
    budget: 'December budget',
    left: 'left',
    over: 'Almost used up',
    of: 'of',
    goals: 'Savings goals',
    goal: [
      ['Emergency fund', 'pReza', 18000000, 30000000, 'shield', 'Jun 2027'],
      ['Trip to Labuan Bajo', 'bayResort', 4200000, 9000000, 'sun', 'Aug 2027'],
      ['New laptop', 'stethoLaptop', 9600000, 16000000, 'grid', 'Mar 2027'],
    ] as [string, PhotoKey, number, number, string, string][],
    topup: 'Add deposit',
    topped: 'Deposit added to the goal',
    by: 'by',
    tip: 'Food spending is up 18% from last month. Bringing lunch two days a week would save about IDR 260,000.',
  },
};

const TX_EN: Record<number, string> = { 1: 'Palm sugar iced latte', 2: 'Ride to the office', 3: 'Team lunch', 4: 'Logo design project', 5: 'Electricity token', 6: 'Music subscription' };
const BUDGET: [Cat, number, number][] = [
  ['food', 1840000, 2200000],
  ['transport', 610000, 900000],
  ['bills', 1150000, 1200000],
  ['fun', 420000, 600000],
  ['shop', 980000, 1500000],
];

export default function Tabung() {
  const { lang } = useLang();
  const t = C[lang];
  const [scr, setScr] = useState('home');
  const [txs, setTxs] = useState(TXS);
  const [amt, setAmt] = useState('45000');
  const [cat, setCat] = useState<Cat>('food');
  const [kind, setKind] = useState<'out' | 'in'>('out');
  const [wallet, setWallet] = useState(1);
  const [note, setNote] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const ids = ['home', 'add', 'budget', 'goals'];
  const screens = t.screens.map((label, i) => ({ id: ids[i], label, icon: ['home', 'plus', 'pie', 'star'][i] }));
  const bal = 24860500 + txs.slice(TXS.length).reduce((s, x) => s + x.amt, 0);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  const key = (k: string) =>
    setAmt((a) => {
      if (k === 'del') return a.slice(0, -1);
      if (k === '000') return a ? a + '000' : a;
      return (a + k).replace(/^0+/, '').slice(0, 10);
    });

  return (
    <PhoneStage
      bg={BG}
      ink="#e7ecff"
      accent={MINT}
      font={F.manrope}
      brand="Tabung"
      logo={
        <span className="grid h-11 w-11 place-items-center rounded-2xl text-[#1e2a78]" style={{ background: MINT }}>
          <Ic n="wallet" size={22} stroke={2.2} />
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
      <PhoneToast show={!!toast} accent={MINT}>
        {toast}
      </PhoneToast>
      <AppBody id={scr} className="bg-[#f5f6fb]">
        <div style={{ fontFamily: F.manrope }}>
          {scr === 'home' && (
            <div className="pb-6">
              <div className="mx-4 rounded-[26px] p-5 text-white" style={{ background: `linear-gradient(140deg, ${ACC}, #1e2a78)` }}>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2.5">
                    <Face k="pReza" size={34} className="ring-2 ring-white/30" />
                    <span className="text-[14px] font-semibold">{t.hi}</span>
                  </span>
                  <Ic n="bell" size={19} />
                </div>
                <p className="mt-5 text-[12.5px] opacity-70">{t.balance}</p>
                <p className="mt-1 text-[32px] font-extrabold tracking-[-0.02em] tabular-nums">{rp(bal)}</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[
                    [t.inM, 9850000, 'arrowL', MINT],
                    [t.outM, 6420500, 'arrowUR', '#ff8a5b'],
                  ].map(([a, b, ic, c]) => (
                    <div key={a as string} className="rounded-2xl bg-white/12 p-3">
                      <p className="flex items-center gap-1.5 text-[12px] opacity-80">
                        <span className="grid h-5 w-5 place-items-center rounded-full" style={{ background: c as string, color: '#1e2a78' }}>
                          <Ic n={ic as string} size={11} stroke={3} />
                        </span>
                        {a as string} · {t.month}
                      </p>
                      <p className="mt-1 text-[15px] font-bold tabular-nums">{rp(b as number)}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mx-4 mt-4 rounded-[22px] bg-white p-4 shadow-sm">
                <p className="text-[14px] font-bold">{t.trend}</p>
                <div className="mt-3 flex h-24 items-end gap-2">
                  {[210, 145, 320, 180, 260, 410, 114].map((v, i) => (
                    <span key={i} className="flex flex-1 flex-col items-center gap-1.5">
                      <span className="w-full rounded-lg" style={{ height: `${(v / 410) * 72}px`, background: i === 6 ? ACC : '#e3e7fb' }} />
                      <span className="text-[10.5px] text-black/40">{(lang === 'id' ? ['S', 'S', 'R', 'K', 'J', 'S', 'M'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S'])[i]}</span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="mx-4 mt-3 flex gap-3 rounded-[20px] bg-[#fff4e5] p-3.5 text-[12.5px] leading-snug text-[#7a4a00]">
                <Ic n="sparkle" size={18} className="mt-0.5 shrink-0" />
                {t.tip}
              </div>
              <p className="mx-5 mt-5 text-[15px] font-bold">{t.today}</p>
              <ul className="mx-4 mt-2 divide-y divide-black/[0.05] rounded-[22px] bg-white shadow-sm">
                {[...txs].reverse().slice(0, 6).map((x) => {
                  const c = CATS[x.cat];
                  return (
                    <li key={x.id} className="flex items-center gap-3 px-3.5 py-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: `${c.c}22`, color: c.c }}>
                        <Ic n={c.ic} size={18} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[14px] font-semibold">{lang === 'en' && TX_EN[x.id] ? TX_EN[x.id] : x.n}</span>
                        <span className="text-[12px] text-black/45">
                          {c[lang]} · {x.time}
                        </span>
                      </span>
                      <span className={`text-[14px] font-bold tabular-nums ${x.amt > 0 ? 'text-emerald-600' : ''}`}>
                        {x.amt > 0 ? '+' : '−'}
                        {rp(Math.abs(x.amt)).replace('Rp ', 'Rp')}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {scr === 'add' && (
            <div className="flex min-h-full flex-col px-5 pb-4">
              <div className="grid grid-cols-2 gap-1 rounded-2xl bg-black/[0.05] p-1">
                {(['out', 'in'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setKind(k);
                      setCat(k === 'in' ? 'income' : 'food');
                    }}
                    className={`h-10 rounded-xl text-[14px] font-bold ${kind === k ? 'bg-white shadow-sm' : 'text-black/50'}`}
                    style={kind === k ? { color: k === 'in' ? '#059669' : ACC } : undefined}
                  >
                    {k === 'out' ? t.expense : t.incomeT}
                  </button>
                ))}
              </div>
              <p className="mt-5 text-center text-[12.5px] text-black/45">{t.amount}</p>
              <p className="mt-1 text-center text-[40px] font-extrabold tracking-[-0.02em] tabular-nums" style={{ color: kind === 'in' ? '#059669' : '#111' }}>
                {rp(Number(amt || 0))}
              </p>
              <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
                {(Object.keys(CATS) as Cat[])
                  .filter((c) => (kind === 'in' ? c === 'income' : c !== 'income'))
                  .map((c) => (
                    <button key={c} type="button" onClick={() => setCat(c)} className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-[12.5px] font-bold ${cat === c ? 'text-white' : 'bg-white'}`} style={cat === c ? { background: CATS[c].c } : undefined}>
                      <Ic n={CATS[c].ic} size={14} />
                      {CATS[c][lang]}
                    </button>
                  ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {t.wallets.map((w, i) => (
                  <button key={w} type="button" onClick={() => setWallet(i)} className={`h-9 rounded-xl text-[12px] font-bold ${wallet === i ? 'text-white' : 'bg-white text-black/60'}`} style={wallet === i ? { background: '#1e2a78' } : undefined}>
                    {w}
                  </button>
                ))}
              </div>
              <input value={note} onChange={(e) => setNote(e.target.value)} placeholder={`${t.note}: ${t.notePh}`} className="mt-3 h-11 rounded-2xl border border-black/10 bg-white px-3.5 text-[14px] focus:border-[#4361ee] focus:outline-none" />
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '000', '0', 'del'].map((k) => (
                  <button key={k} type="button" onClick={() => key(k)} className="grid h-11 place-items-center rounded-xl bg-white text-[18px] font-bold shadow-sm active:bg-black/5">
                    {k === 'del' ? <Ic n="arrowL" size={18} /> : k}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={!amt}
                onClick={() => {
                  const v = Number(amt) * (kind === 'in' ? 1 : -1);
                  setTxs((x) => [...x, { id: Date.now(), n: note || CATS[cat][lang], cat, amt: v, time: '20.15' }]);
                  setAmt('');
                  setNote('');
                  setToast(t.saved);
                  setScr('home');
                }}
                className="mt-3 h-12 rounded-2xl text-[15px] font-bold text-white disabled:opacity-40"
                style={{ background: ACC }}
              >
                {t.save}
              </button>
            </div>
          )}

          {scr === 'budget' && (
            <div className="px-5 pb-6">
              <p className="text-[22px] font-extrabold">{t.budget}</p>
              <div className="mt-4 flex items-center gap-5 rounded-[22px] bg-white p-4 shadow-sm">
                <div className="relative h-[110px] w-[110px] shrink-0">
                  <svg viewBox="0 0 100 100" className="-rotate-90" aria-hidden="true">
                    {(() => {
                      const total = BUDGET.reduce((s, b) => s + b[1], 0);
                      let acc = 0;
                      return BUDGET.map(([c, used]) => {
                        const len = (used / total) * 251;
                        const el = <circle key={c} cx="50" cy="50" r="40" fill="none" stroke={CATS[c].c} strokeWidth="14" strokeDasharray={`${len - 2} 251`} strokeDashoffset={-acc} />;
                        acc += len;
                        return el;
                      });
                    })()}
                  </svg>
                  <span className="absolute inset-0 grid place-items-center text-center">
                    <span>
                      <span className="block text-[17px] font-extrabold">78%</span>
                      <span className="text-[10.5px] text-black/45">{lang === 'id' ? 'terpakai' : 'used'}</span>
                    </span>
                  </span>
                </div>
                <div>
                  <p className="text-[12.5px] text-black/45">{t.left}</p>
                  <p className="text-[22px] font-extrabold tabular-nums">{rp(1400000)}</p>
                  <p className="text-[12.5px] text-black/45">
                    {t.of} {rp(6400000)}
                  </p>
                </div>
              </div>
              <ul className="mt-3 grid gap-2.5">
                {BUDGET.map(([c, used, cap]) => {
                  const pct = (used / cap) * 100;
                  const k = CATS[c];
                  return (
                    <li key={c} className="rounded-[20px] bg-white p-3.5 shadow-sm">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `${k.c}22`, color: k.c }}>
                          <Ic n={k.ic} size={17} />
                        </span>
                        <span className="flex-1">
                          <span className="block text-[14px] font-bold">{k[lang]}</span>
                          {pct > 90 && <span className="text-[11.5px] font-bold text-rose-600">{t.over}</span>}
                        </span>
                        <span className="text-right text-[12.5px]">
                          <span className="block font-bold tabular-nums">{rp(used)}</span>
                          <span className="text-black/45">
                            {t.of} {rp(cap)}
                          </span>
                        </span>
                      </div>
                      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-black/[0.06]">
                        <div className="h-full rounded-full" style={{ width: `${Math.min(100, pct)}%`, background: pct > 90 ? '#e11d48' : k.c }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {scr === 'goals' && (
            <div className="px-5 pb-6">
              <p className="text-[22px] font-extrabold">{t.goals}</p>
              <ul className="mt-4 grid gap-3">
                {t.goal.map(([n, k, have, need, ic, by], i) => {
                  const pct = Math.round((have / need) * 100);
                  return (
                    <li key={n} className="overflow-hidden rounded-[22px] bg-white shadow-sm">
                      {i > 0 && (
                        <div className="relative h-24">
                          <Pic k={k} sizes="370px" max={800} />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        </div>
                      )}
                      <div className="p-4">
                        <div className="flex items-center gap-3">
                          {i === 0 && (
                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e3e7fb]" style={{ color: ACC }}>
                              <Ic n={ic} size={19} />
                            </span>
                          )}
                          <span className="flex-1">
                            <span className="block text-[15px] font-bold">{n}</span>
                            <span className="text-[12px] text-black/45">
                              {t.by} {by}
                            </span>
                          </span>
                          <span className="text-[18px] font-extrabold" style={{ color: ACC }}>
                            {pct}%
                          </span>
                        </div>
                        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-black/[0.06]">
                          <div className="h-full rounded-full" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${ACC}, ${MINT})` }} />
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[12.5px]">
                          <span className="font-bold tabular-nums">
                            {rp(have)} <span className="font-normal text-black/45">/ {rp(need)}</span>
                          </span>
                          <button type="button" onClick={() => setToast(t.topped)} className="rounded-full px-3 py-1.5 text-[12px] font-bold text-white" style={{ background: ACC }}>
                            + {t.topup}
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </AppBody>
      <TabBar items={screens} active={scr} onChange={setScr} accent={ACC} />
    </PhoneStage>
  );
}
