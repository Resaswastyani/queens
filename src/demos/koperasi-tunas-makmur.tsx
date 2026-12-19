'use client';

import { useMemo, useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { Area, Badge, Btn, Card, DataTable, Donut, Kpi, Progress, Sheet, SysShell, Tabs, Toast, useToast, type Theme } from '@/components/portfolio/system-kit';

/* Demo: sistem koperasi simpan pinjam. Nama koperasi, anggota, dan angka ilustrasi. */

const T: Theme = { accent: '#0f7a4f', side: '#0b2e21', sideInk: '#e6f5ec', bg: '#f3f6f3' };
const GOLD = '#d9a62e';

type Member = { no: string; n: string; k: PhotoKey; job: { id: string; en: string }; since: number; pokok: number; wajib: number; sukarela: number; loan: number; paid: number; tenor: number; st: 'lancar' | 'telat' | 'none' };
const MEMBERS: Member[] = [
  { no: 'KTM-0142', n: 'Sari Wulandari', k: 'pSari', job: { id: 'Pedagang pasar', en: 'Market trader' }, since: 2019, pokok: 500000, wajib: 8400000, sukarela: 12650000, loan: 25000000, paid: 14, tenor: 24, st: 'lancar' },
  { no: 'KTM-0218', n: 'Budi Santoso', k: 'pBudi', job: { id: 'Petani padi', en: 'Rice farmer' }, since: 2020, pokok: 500000, wajib: 7200000, sukarela: 3100000, loan: 15000000, paid: 9, tenor: 18, st: 'telat' },
  { no: 'KTM-0305', n: 'Dewi Kartika', k: 'pDewi', job: { id: 'Penjahit', en: 'Tailor' }, since: 2021, pokok: 500000, wajib: 6000000, sukarela: 8900000, loan: 0, paid: 0, tenor: 0, st: 'none' },
  { no: 'KTM-0377', n: 'Fajar Nugroho', k: 'pFajar', job: { id: 'Bengkel motor', en: 'Motorbike workshop' }, since: 2021, pokok: 500000, wajib: 5400000, sukarela: 2250000, loan: 30000000, paid: 6, tenor: 36, st: 'lancar' },
  { no: 'KTM-0410', n: 'Ayu Lestari', k: 'pAyu', job: { id: 'Usaha katering', en: 'Catering business' }, since: 2022, pokok: 500000, wajib: 4800000, sukarela: 15400000, loan: 20000000, paid: 20, tenor: 24, st: 'lancar' },
  { no: 'KTM-0466', n: 'Raka Aditya', k: 'pRaka', job: { id: 'Guru honorer', en: 'Contract teacher' }, since: 2023, pokok: 500000, wajib: 3600000, sukarela: 900000, loan: 8000000, paid: 3, tenor: 12, st: 'telat' },
];

type App = { id: string; m: number; amt: number; tenor: number; purpose: { id: string; en: string }; score: number; st: 'review' | 'ok' | 'no' };
const APPS: App[] = [
  { id: 'PJ-26-0391', m: 2, amt: 12000000, tenor: 12, purpose: { id: 'Mesin jahit obras baru', en: 'New overlock sewing machine' }, score: 86, st: 'review' },
  { id: 'PJ-26-0392', m: 4, amt: 35000000, tenor: 24, purpose: { id: 'Tambah oven dan freezer', en: 'Extra oven and freezer' }, score: 91, st: 'review' },
  { id: 'PJ-26-0394', m: 1, amt: 10000000, tenor: 12, purpose: { id: 'Pupuk dan bibit musim tanam', en: 'Fertiliser and seeds for planting season' }, score: 58, st: 'review' },
];

const C = {
  id: {
    nav: ['Ringkasan', 'Anggota', 'Pengajuan pinjaman', 'Simpanan', 'Angsuran', 'SHU', 'Laporan RAT'],
    titles: ['Koperasi Tunas Makmur', 'Data anggota', 'Pengajuan pinjaman'],
    sub: 'Per 21 Desember 2026 · Tahun buku 2026',
    search: 'Cari anggota atau nomor pinjaman',
    kpi: ['Anggota aktif', 'Total simpanan', 'Pinjaman beredar', 'Kredit bermasalah (NPL)'],
    growth: 'Pertumbuhan simpanan & pinjaman (Rp juta)',
    sav: 'Simpanan',
    loanL: 'Pinjaman',
    mix: 'Komposisi simpanan',
    pokok: 'Pokok',
    wajib: 'Wajib',
    sukarela: 'Sukarela',
    due: 'Angsuran jatuh tempo minggu ini',
    remind: 'Kirim pengingat WA',
    reminded: 'Pengingat angsuran dikirim lewat WhatsApp',
    cols: ['Anggota', 'Pekerjaan', 'Total simpanan', 'Pinjaman', 'Status'],
    st: { lancar: 'Lancar', telat: 'Telat bayar', none: 'Tanpa pinjaman' },
    since: 'Anggota sejak',
    savings: 'Rincian simpanan',
    loanTitle: 'Pinjaman aktif',
    paid: 'angsuran dibayar',
    perMonth: 'Angsuran per bulan',
    deposit: 'Catat setoran',
    deposited: 'Setoran dicatat dan bukti dikirim ke anggota',
    amount: 'Plafon',
    tenor: 'Tenor',
    months: 'bulan',
    purpose: 'Keperluan',
    score: 'Skor kelayakan',
    approve: 'Setujui',
    reject: 'Tolak',
    approved: 'Pinjaman disetujui, dana dicairkan ke rekening anggota',
    rejected: 'Pengajuan ditolak dengan catatan untuk anggota',
    simTitle: 'Simulasi pinjaman',
    rate: 'Jasa 1% flat per bulan',
    total: 'Total pengembalian',
    all: 'Semua',
    filters: { lancar: 'Lancar', telat: 'Telat' },
    ok: 'Disetujui',
    no: 'Ditolak',
    review: 'Perlu ditinjau',
  },
  en: {
    nav: ['Overview', 'Members', 'Loan applications', 'Savings', 'Instalments', 'Surplus sharing', 'Annual meeting report'],
    titles: ['Tunas Makmur Cooperative', 'Members', 'Loan applications'],
    sub: 'As of 21 December 2026 · Financial year 2026',
    search: 'Search members or loan numbers',
    kpi: ['Active members', 'Total savings', 'Outstanding loans', 'Non-performing loans'],
    growth: 'Savings & loan growth (IDR million)',
    sav: 'Savings',
    loanL: 'Loans',
    mix: 'Savings mix',
    pokok: 'Principal',
    wajib: 'Mandatory',
    sukarela: 'Voluntary',
    due: 'Instalments due this week',
    remind: 'Send WhatsApp reminder',
    reminded: 'Instalment reminders sent via WhatsApp',
    cols: ['Member', 'Occupation', 'Total savings', 'Loan', 'Status'],
    st: { lancar: 'On track', telat: 'Late', none: 'No loan' },
    since: 'Member since',
    savings: 'Savings breakdown',
    loanTitle: 'Active loan',
    paid: 'instalments paid',
    perMonth: 'Monthly instalment',
    deposit: 'Record deposit',
    deposited: 'Deposit recorded and receipt sent to the member',
    amount: 'Amount',
    tenor: 'Term',
    months: 'months',
    purpose: 'Purpose',
    score: 'Eligibility score',
    approve: 'Approve',
    reject: 'Reject',
    approved: 'Loan approved, funds sent to the member’s account',
    rejected: 'Application rejected with a note for the member',
    simTitle: 'Loan simulator',
    rate: 'Service fee 1% flat per month',
    total: 'Total repayment',
    all: 'All',
    filters: { lancar: 'On track', telat: 'Late' },
    ok: 'Approved',
    no: 'Rejected',
    review: 'Needs review',
  },
};

const totalSav = (m: Member) => m.pokok + m.wajib + m.sukarela;
const inst = (amt: number, tenor: number) => (tenor ? Math.round((amt / tenor + amt * 0.01) / 1000) * 1000 : 0);

export default function KoperasiTunasMakmur() {
  const { lang } = useLang();
  const t = C[lang];
  const [view, setView] = useState('dash');
  const [sel, setSel] = useState<Member | null>(null);
  const [f, setF] = useState<'all' | 'lancar' | 'telat'>('all');
  const [apps, setApps] = useState(APPS);
  const [amt, setAmt] = useState(20000000);
  const [ten, setTen] = useState(24);
  const [toast, setToast] = useToast(2600);
  const views = ['dash', 'members', 'apps'];
  const vi = Math.max(0, views.indexOf(view));
  const sum = useMemo(() => ({ p: MEMBERS.reduce((s, m) => s + m.pokok, 0), w: MEMBERS.reduce((s, m) => s + m.wajib, 0), s: MEMBERS.reduce((s, m) => s + m.sukarela, 0) }), []);

  const MemberCell = ({ m }: { m: Member }) => (
    <span className="flex items-center gap-3">
      <Face k={m.k} size={36} />
      <span className="min-w-0">
        <span className="block truncate font-semibold">{m.n}</span>
        <span className="text-[12px] text-black/45">{m.no}</span>
      </span>
    </span>
  );

  return (
    <>
      <SysShell
        brand="Tunas Makmur"
        brandIcon="leaf"
        theme={T}
        nav={t.nav.map((label, i) => ({ id: views[i] ?? `x${i}`, label, icon: ['grid', 'users', 'file', 'wallet', 'cal', 'pie', 'book'][i], badge: i === 2 ? apps.filter((a) => a.st === 'review').length : undefined }))}
        active={view}
        onNav={(id) => views.includes(id) && setView(id)}
        user={{ name: 'Bagus Hartanto', role: lang === 'id' ? 'Manajer simpan pinjam' : 'Savings & loans manager', face: 'pBagus' }}
        title={t.titles[vi]}
        subtitle={t.sub}
        search={t.search}
        actions={
          <Btn accent={T.accent} primary icon="plus" onClick={() => setToast(t.deposited)}>
            {t.deposit}
          </Btn>
        }
      >
        {view === 'dash' && (
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
              <Kpi label={t.kpi[0]} value="1.248" delta="64" icon="users" accent={T.accent} note={lang === 'id' ? 'anggota baru tahun ini' : 'new members this year'} />
              <Kpi label={t.kpi[1]} value="Rp 18,6 M" delta="14%" icon="wallet" accent={GOLD} />
              <Kpi label={t.kpi[2]} value="Rp 11,2 M" delta="9%" icon="cash" accent="#0ea5e9" />
              <Kpi label={t.kpi[3]} value="2,8%" delta="0,6%" up icon="alert" accent="#e11d48" note={lang === 'id' ? 'turun, sehat' : 'down, healthy'} />
            </div>
            <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
              <Card
                title={t.growth}
                action={
                  <span className="flex gap-4 text-[12.5px] text-black/55">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: T.accent }} />
                      {t.sav}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: GOLD }} />
                      {t.loanL}
                    </span>
                  </span>
                }
              >
                <Area data={[13400, 14100, 14800, 15200, 15900, 16500, 17100, 17600, 18100, 18600]} second={[8200, 8600, 9100, 9300, 9800, 10100, 10400, 10700, 11000, 11200]} secondColor={GOLD} color={T.accent} labels={['Mar', 'Apr', lang === 'id' ? 'Mei' : 'May', 'Jun', 'Jul', lang === 'id' ? 'Agu' : 'Aug', 'Sep', lang === 'id' ? 'Okt' : 'Oct', 'Nov', lang === 'id' ? 'Des' : 'Dec']} h={220} />
              </Card>
              <Card title={t.mix}>
                <div className="flex items-center gap-6">
                  <Donut
                    size={140}
                    parts={[
                      { v: sum.p, c: '#a7d7c0' },
                      { v: sum.w, c: T.accent },
                      { v: sum.s, c: GOLD },
                    ]}
                    center={<Ic n="wallet" size={26} className="text-black/30" />}
                  />
                  <ul className="grid flex-1 gap-3 text-[14px]">
                    {[
                      [t.pokok, '#a7d7c0', 3],
                      [t.wajib, T.accent, 39],
                      [t.sukarela, GOLD, 58],
                    ].map(([a, c, v]) => (
                      <li key={a as string} className="flex items-center gap-2.5">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: c as string }} />
                        <span className="flex-1">{a as string}</span>
                        <span className="font-semibold">{v as number}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative mt-5 h-28 overflow-hidden rounded-xl">
                  <Pic k="coinsPlant" sizes="(max-width: 1280px) 92vw, 30vw" />
                </div>
              </Card>
            </div>
            <Card title={t.due} action={<Btn accent={T.accent} icon="chat" onClick={() => setToast(t.reminded)}>{t.remind}</Btn>} pad={false}>
              <ul className="divide-y divide-black/[0.05]">
                {MEMBERS.filter((m) => m.loan).map((m, i) => (
                  <li key={m.no}>
                    <button type="button" onClick={() => setSel(m)} className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-black/[0.02]">
                      <span className="min-w-0 flex-1">
                        <MemberCell m={m} />
                      </span>
                      <span className="hidden text-[13px] text-black/55 sm:block">{['22', '23', '23', '24', '26'][i]} {lang === 'id' ? 'Des' : 'Dec'}</span>
                      <span className="text-right text-[14px] font-bold tabular-nums">{rp(inst(m.loan, m.tenor))}</span>
                      <Badge tone={m.st === 'telat' ? 'red' : 'green'}>{t.st[m.st]}</Badge>
                    </button>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}

        {view === 'members' && (
          <Card pad={false}>
            <div className="px-5 pb-3 pt-5">
              <Tabs accent={T.accent} value={f} onChange={setF} items={[{ id: 'all' as const, label: t.all }, { id: 'lancar' as const, label: t.filters.lancar }, { id: 'telat' as const, label: t.filters.telat }]} />
            </div>
            <DataTable
              rows={MEMBERS.filter((m) => f === 'all' || m.st === f)}
              keyOf={(m) => m.no}
              onRow={setSel}
              title={(m) => <MemberCell m={m} />}
              cols={[
                { h: t.cols[0], hideSm: true, r: (m) => <MemberCell m={m} /> },
                { h: t.cols[1], r: (m) => m.job[lang] },
                { h: t.cols[2], r: (m) => <span className="font-semibold tabular-nums">{rp(totalSav(m))}</span> },
                { h: t.cols[3], r: (m) => (m.loan ? <span className="tabular-nums">{rp(m.loan)}</span> : <span className="text-black/35">—</span>) },
                { h: t.cols[4], r: (m) => <Badge tone={m.st === 'telat' ? 'red' : m.st === 'lancar' ? 'green' : 'gray'}>{t.st[m.st]}</Badge> },
              ]}
            />
          </Card>
        )}

        {view === 'apps' && (
          <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
            <div className="grid content-start gap-4">
              {apps.map((a) => {
                const m = MEMBERS[a.m];
                return (
                  <Card key={a.id}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <MemberCell m={m} />
                      {a.st === 'review' ? <Badge tone="amber">{t.review}</Badge> : <Badge tone={a.st === 'ok' ? 'green' : 'red'}>{a.st === 'ok' ? t.ok : t.no}</Badge>}
                    </div>
                    <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        [t.amount, rp(a.amt)],
                        [t.tenor, `${a.tenor} ${t.months}`],
                        [t.perMonth, rp(inst(a.amt, a.tenor))],
                        [t.since, String(m.since)],
                      ].map(([x, y]) => (
                        <div key={x}>
                          <dt className="text-[12px] text-black/45">{x}</dt>
                          <dd className="text-[15px] font-bold tabular-nums">{y}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-3 text-[14px] text-black/65">
                      <span className="text-black/45">{t.purpose}: </span>
                      {a.purpose[lang]}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <span className="flex min-w-[200px] flex-1 items-center gap-3">
                        <span className="text-[12.5px] text-black/50">{t.score}</span>
                        <Progress value={a.score} color={a.score >= 75 ? T.accent : '#f59e0b'} />
                        <span className="text-[14px] font-bold">{a.score}</span>
                      </span>
                      {a.st === 'review' && (
                        <span className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setApps((x) => x.map((y) => (y.id === a.id ? { ...y, st: 'no' } : y)));
                              setToast(t.rejected);
                            }}
                            className="h-10 rounded-xl px-4 text-[14px] font-semibold ring-1 ring-black/10"
                          >
                            {t.reject}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setApps((x) => x.map((y) => (y.id === a.id ? { ...y, st: 'ok' } : y)));
                              setToast(t.approved);
                            }}
                            className="h-10 rounded-xl px-4 text-[14px] font-semibold text-white"
                            style={{ background: T.accent }}
                          >
                            {t.approve}
                          </button>
                        </span>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
            <Card title={t.simTitle} className="self-start">
              <label className="block">
                <span className="flex justify-between text-[14px]">
                  <span className="text-black/55">{t.amount}</span>
                  <span className="font-bold tabular-nums">{rp(amt)}</span>
                </span>
                <input type="range" min={2000000} max={50000000} step={1000000} value={amt} onChange={(e) => setAmt(Number(e.target.value))} className="mt-2 w-full accent-[#0f7a4f]" />
              </label>
              <div className="mt-5">
                <span className="text-[14px] text-black/55">{t.tenor}</span>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {[6, 12, 24, 36].map((n) => (
                    <button key={n} type="button" onClick={() => setTen(n)} className={`h-10 rounded-xl text-[14px] font-semibold ${ten === n ? 'text-white' : 'bg-black/[0.04]'}`} style={ten === n ? { background: T.accent } : undefined}>
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-6 rounded-2xl p-5 text-white" style={{ background: T.side }}>
                <p className="text-[13px] text-white/60">{t.perMonth}</p>
                <p className="mt-1 text-[32px] font-bold tabular-nums">{rp(inst(amt, ten))}</p>
                <p className="mt-3 flex justify-between border-t border-white/15 pt-3 text-[13.5px] text-white/70">
                  {t.total}
                  <span className="font-semibold text-white">{rp(inst(amt, ten) * ten)}</span>
                </p>
              </div>
              <p className="mt-3 text-[12.5px] text-black/45">{t.rate}</p>
            </Card>
          </div>
        )}
      </SysShell>

      <Sheet open={!!sel} onClose={() => setSel(null)} title={sel?.n ?? ''}>
        {sel && (
          <div className="grid gap-5">
            <div className="flex items-center gap-4">
              <Face k={sel.k} size={64} />
              <div>
                <p className="text-[13px] text-black/50">
                  {sel.no} · {sel.job[lang]}
                </p>
                <p className="text-[13px] text-black/50">
                  {t.since} {sel.since}
                </p>
                <div className="mt-1.5">
                  <Badge tone={sel.st === 'telat' ? 'red' : sel.st === 'lancar' ? 'green' : 'gray'}>{t.st[sel.st]}</Badge>
                </div>
              </div>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-black/45">{t.savings}</p>
              <ul className="mt-2 divide-y divide-black/[0.06] rounded-xl border border-black/[0.08]">
                {[
                  [t.pokok, sel.pokok],
                  [t.wajib, sel.wajib],
                  [t.sukarela, sel.sukarela],
                ].map(([a, b]) => (
                  <li key={a as string} className="flex justify-between px-3 py-2.5 text-[14.5px]">
                    {a as string}
                    <span className="font-semibold tabular-nums">{rp(b as number)}</span>
                  </li>
                ))}
                <li className="flex justify-between px-3 py-2.5 text-[15px] font-bold">
                  Total
                  <span className="tabular-nums" style={{ color: T.accent }}>
                    {rp(totalSav(sel))}
                  </span>
                </li>
              </ul>
            </div>
            {sel.loan > 0 && (
              <div className="rounded-2xl bg-black/[0.03] p-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-black/45">{t.loanTitle}</p>
                <p className="mt-1 text-[22px] font-bold tabular-nums">{rp(sel.loan)}</p>
                <div className="mt-3 flex items-center gap-3">
                  <Progress value={(sel.paid / sel.tenor) * 100} color={sel.st === 'telat' ? '#e11d48' : T.accent} />
                  <span className="shrink-0 text-[13px] font-semibold tabular-nums">
                    {sel.paid}/{sel.tenor}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] text-black/50">{t.paid}</p>
                <p className="mt-3 flex justify-between text-[14px]">
                  {t.perMonth}
                  <span className="font-bold tabular-nums">{rp(inst(sel.loan, sel.tenor))}</span>
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setSel(null);
                setToast(t.deposited);
              }}
              className="h-12 rounded-xl text-[15px] font-semibold text-white"
              style={{ background: T.accent }}
            >
              {t.deposit}
            </button>
          </div>
        )}
      </Sheet>
      <Toast show={!!toast} accent={T.accent}>
        {toast}
      </Toast>
    </>
  );
}
