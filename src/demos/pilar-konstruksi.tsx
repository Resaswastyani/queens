'use client';

import { useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { Badge, Bars, Btn, Card, Kpi, Progress, SysShell, Tabs, Toast, useToast, type Theme } from '@/components/portfolio/system-kit';

/* Demo: sistem manajemen proyek kontraktor. Perusahaan, proyek, dan angka ilustrasi. */

const T: Theme = { accent: '#ff6a13', side: '#1b1410', sideInk: '#fbeee4', bg: '#f6f3ef' };

type Proj = { code: string; n: { id: string; en: string }; city: string; k: PhotoKey; pm: string; face: PhotoKey; prog: number; plan: number; budget: number; spent: number; end: string; health: 'ok' | 'risk' | 'late' };
const PROJ: Proj[] = [
  { code: 'PK-2601', n: { id: 'Gedung kantor 8 lantai', en: '8-storey office building' }, city: 'Semarang', k: 'siteAerial', pm: 'Bagus Hartanto', face: 'pBagus', prog: 64, plan: 60, budget: 48500000000, spent: 29800000000, end: 'Sep 2027', health: 'ok' },
  { code: 'PK-2603', n: { id: 'Gudang logistik 12.000 m²', en: '12,000 m² logistics warehouse' }, city: 'Cikarang', k: 'siteWorkers', pm: 'Reza Mahendra', face: 'pReza', prog: 41, plan: 48, budget: 31200000000, spent: 14900000000, end: 'Jun 2027', health: 'risk' },
  { code: 'PK-2605', n: { id: 'Perumahan 64 unit tahap 2', en: '64-home housing, phase 2' }, city: 'Sleman', k: 'familyHouse', pm: 'Fajar Nugroho', face: 'pFajar', prog: 82, plan: 90, budget: 19800000000, spent: 16700000000, end: 'Mar 2027', health: 'late' },
  { code: 'PK-2606', n: { id: 'Renovasi hotel 120 kamar', en: '120-room hotel renovation' }, city: 'Ubud', k: 'modernVilla', pm: 'Dimas Saputra', face: 'pDimas', prog: 23, plan: 22, budget: 22600000000, spent: 4800000000, end: 'Des 2027', health: 'ok' },
];

const C = {
  id: {
    nav: ['Proyek', 'Jadwal', 'Laporan harian', 'Material', 'Tenaga kerja', 'Keuangan', 'Dokumen'],
    titles: ['Semua proyek', 'Jadwal · Gedung kantor 8 lantai', 'Laporan harian lapangan'],
    sub: 'PT Pilar Konstruksi Utama · 21 Desember 2026',
    search: 'Cari proyek, dokumen, atau material',
    kpi: ['Proyek berjalan', 'Nilai kontrak aktif', 'Rata-rata progres', 'Hari tanpa kecelakaan'],
    prog: 'Progres',
    plan: 'rencana',
    budget: 'Anggaran terpakai',
    health: { ok: 'Sesuai jadwal', risk: 'Perlu perhatian', late: 'Terlambat' },
    pm: 'Manajer proyek',
    finish: 'Target selesai',
    newReport: 'Buat laporan',
    reported: 'Laporan harian dikirim ke owner dan konsultan pengawas',
    tasks: [
      ['Pekerjaan persiapan', 0, 2, 100],
      ['Pondasi bore pile', 1, 3, 100],
      ['Struktur basement', 3, 3, 100],
      ['Struktur lantai 1–4', 5, 4, 100],
      ['Struktur lantai 5–8', 8, 4, 55],
      ['Fasad & curtain wall', 10, 4, 12],
      ['MEP', 9, 6, 20],
      ['Finishing interior', 12, 4, 0],
      ['Testing & serah terima', 15, 2, 0],
    ] as [string, number, number, number][],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei'],
    today: 'Hari ini',
    sCurve: 'Kurva S: realisasi vs rencana (%)',
    weather: 'Cerah berawan · 31°C',
    workers: 'pekerja di lapangan',
    work: 'Pekerjaan hari ini',
    works: ['Pengecoran pelat lantai 6 zona B (64 m³)', 'Pemasangan bekisting kolom lantai 7', 'Instalasi pipa sprinkler lantai 3'],
    issues: 'Kendala',
    issue: 'Pengiriman besi D16 terlambat 1 hari dari pemasok. Pekerjaan kolom zona C digeser ke besok.',
    photos: 'Dokumentasi',
    mat: 'Material masuk',
    mats: [['Beton ready mix K-350', '64 m³'], ['Besi ulir D13', '4,2 ton'], ['Bata ringan', '2.400 pcs']],
    manpower: 'Tenaga kerja per hari',
  },
  en: {
    nav: ['Projects', 'Schedule', 'Daily reports', 'Materials', 'Workforce', 'Finance', 'Documents'],
    titles: ['All projects', 'Schedule · 8-storey office building', 'Daily site report'],
    sub: 'PT Pilar Konstruksi Utama · 21 December 2026',
    search: 'Search projects, documents, or materials',
    kpi: ['Active projects', 'Active contract value', 'Average progress', 'Days without incident'],
    prog: 'Progress',
    plan: 'planned',
    budget: 'Budget used',
    health: { ok: 'On schedule', risk: 'Needs attention', late: 'Behind' },
    pm: 'Project manager',
    finish: 'Target finish',
    newReport: 'New report',
    reported: 'Daily report sent to the owner and supervising consultant',
    tasks: [
      ['Site preparation', 0, 2, 100],
      ['Bored pile foundations', 1, 3, 100],
      ['Basement structure', 3, 3, 100],
      ['Structure floors 1–4', 5, 4, 100],
      ['Structure floors 5–8', 8, 4, 55],
      ['Facade & curtain wall', 10, 4, 12],
      ['MEP', 9, 6, 20],
      ['Interior finishing', 12, 4, 0],
      ['Testing & handover', 15, 2, 0],
    ] as [string, number, number, number][],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
    today: 'Today',
    sCurve: 'S-curve: actual vs planned (%)',
    weather: 'Partly cloudy · 31°C',
    workers: 'workers on site',
    work: 'Work today',
    works: ['Casting the level 6 slab, zone B (64 m³)', 'Column formwork on level 7', 'Sprinkler pipework on level 3'],
    issues: 'Issues',
    issue: 'D16 rebar delivery is one day late from the supplier. Zone C columns moved to tomorrow.',
    photos: 'Site photos',
    mat: 'Materials received',
    mats: [['K-350 ready-mix concrete', '64 m³'], ['D13 deformed rebar', '4.2 t'], ['AAC blocks', '2,400 pcs']],
    manpower: 'Workforce per day',
  },
};

const HTONE = { ok: 'green', risk: 'amber', late: 'red' } as const;
const NOW = 11.7; // posisi "hari ini" pada skala bulan Gantt

export default function PilarKonstruksi() {
  const { lang } = useLang();
  const t = C[lang];
  const [view, setView] = useState('proj');
  const [f, setF] = useState<'all' | 'ok' | 'risk' | 'late'>('all');
  const [toast, setToast] = useToast(2600);
  const views = ['proj', 'gantt', 'report'];
  const vi = Math.max(0, views.indexOf(view));
  const M = t.months.length;
  const bn = (n: number) => `Rp ${(n / 1e9).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { maximumFractionDigits: 1 })} ${lang === 'id' ? 'M' : 'B'}`;

  return (
    <>
      <SysShell
        brand="Pilar Konstruksi"
        brandIcon="helmet"
        theme={T}
        nav={t.nav.map((label, i) => ({ id: views[i] ?? `x${i}`, label, icon: ['layers', 'cal', 'file', 'box', 'users', 'cash', 'book'][i] }))}
        active={view}
        onNav={(id) => views.includes(id) && setView(id)}
        user={{ name: 'Arief Hadiwijaya', role: lang === 'id' ? 'Direktur operasional' : 'Operations director', face: 'pBizman' }}
        title={t.titles[vi]}
        subtitle={t.sub}
        search={t.search}
        actions={
          <Btn accent={T.accent} primary icon="plus" onClick={() => setToast(t.reported)}>
            {t.newReport}
          </Btn>
        }
      >
        {view === 'proj' && (
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
              <Kpi label={t.kpi[0]} value="4" icon="layers" accent={T.accent} note={lang === 'id' ? '2 tender berjalan' : '2 tenders open'} />
              <Kpi label={t.kpi[1]} value={bn(122100000000)} delta="18%" icon="cash" accent="#0ea5e9" />
              <Kpi label={t.kpi[2]} value="52,5%" icon="trend" accent="#16a34a" />
              <Kpi label={t.kpi[3]} value="214" icon="shield" accent="#7c3aed" note="K3" />
            </div>
            <Tabs accent={T.accent} value={f} onChange={setF} items={[{ id: 'all' as const, label: lang === 'id' ? 'Semua' : 'All' }, ...(['ok', 'risk', 'late'] as const).map((h) => ({ id: h, label: t.health[h] }))]} />
            <div className="grid gap-4 md:grid-cols-2">
              {PROJ.filter((p) => f === 'all' || p.health === f).map((p) => (
                <Card key={p.code} pad={false} className="overflow-hidden">
                  <button type="button" onClick={() => p.code === 'PK-2601' && setView('gantt')} className="block w-full text-left">
                    <div className="relative h-44">
                      <Pic k={p.k} sizes="(max-width: 768px) 92vw, 46vw" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <span className="absolute left-3 top-3">
                        <Badge tone={HTONE[p.health]}>{t.health[p.health]}</Badge>
                      </span>
                      <span className="absolute bottom-3 left-4 right-4 text-white">
                        <span className="block text-[12px] font-semibold opacity-80">
                          {p.code} · {p.city}
                        </span>
                        <span className="text-[19px] font-bold leading-tight">{p.n[lang]}</span>
                      </span>
                    </div>
                    <div className="grid gap-4 p-5">
                      <div>
                        <div className="mb-1.5 flex justify-between text-[13.5px]">
                          <span className="font-semibold">
                            {t.prog} {p.prog}%
                          </span>
                          <span className="text-black/50">
                            {t.plan} {p.plan}%
                          </span>
                        </div>
                        <div className="relative">
                          <Progress value={p.prog} color={p.health === 'late' ? '#e11d48' : T.accent} h={10} />
                          <span className="absolute -top-1 h-[18px] w-[2px] rounded bg-black/70" style={{ left: `${p.plan}%` }} />
                        </div>
                      </div>
                      <div>
                        <div className="mb-1.5 flex justify-between text-[13.5px]">
                          <span className="text-black/55">{t.budget}</span>
                          <span className="font-semibold tabular-nums">
                            {bn(p.spent)} / {bn(p.budget)}
                          </span>
                        </div>
                        <Progress value={(p.spent / p.budget) * 100} color="#1b1410" h={6} />
                      </div>
                      <div className="flex items-center justify-between border-t border-black/[0.06] pt-4">
                        <span className="flex items-center gap-2.5">
                          <Face k={p.face} size={32} />
                          <span>
                            <span className="block text-[13.5px] font-semibold">{p.pm}</span>
                            <span className="text-[12px] text-black/45">{t.pm}</span>
                          </span>
                        </span>
                        <span className="text-right">
                          <span className="block text-[12px] text-black/45">{t.finish}</span>
                          <span className="text-[13.5px] font-semibold">{lang === 'en' ? p.end.replace('Des', 'Dec') : p.end}</span>
                        </span>
                      </div>
                    </div>
                  </button>
                </Card>
              ))}
            </div>
          </div>
        )}

        {view === 'gantt' && (
          <div className="grid gap-4">
            <Card pad={false}>
              <div className="overflow-x-auto">
                <div className="min-w-[860px] p-5">
                  <div className="grid grid-cols-[220px_1fr] items-end border-b border-black/[0.08] pb-2">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-black/45">2026 – 2027</span>
                    <div className="grid" style={{ gridTemplateColumns: `repeat(${M}, 1fr)` }}>
                      {t.months.map((m, i) => (
                        <span key={i} className={`text-center text-[11.5px] ${i === 11 ? 'font-bold' : 'text-black/45'}`} style={i === 11 ? { color: T.accent } : undefined}>
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="relative">
                    <span className="pointer-events-none absolute bottom-0 top-0 z-10 w-[2px]" style={{ left: `calc(220px + (100% - 220px) * ${NOW / M})`, background: T.accent }}>
                      <span className="absolute -top-0 left-1 whitespace-nowrap rounded bg-[#ff6a13] px-1.5 py-0.5 text-[10.5px] font-bold text-white">{t.today}</span>
                    </span>
                    {t.tasks.map(([n, s, d, done]) => (
                      <div key={n} className="grid grid-cols-[220px_1fr] items-center border-b border-black/[0.05] py-2.5">
                        <span className="flex items-center gap-2 pr-3 text-[13.5px] font-medium">
                          <span className={`h-2 w-2 shrink-0 rounded-full ${done === 100 ? 'bg-emerald-500' : done > 0 ? 'bg-[#ff6a13]' : 'bg-zinc-300'}`} />
                          <span className="truncate">{n}</span>
                        </span>
                        <div className="relative h-7">
                          <div className="absolute inset-y-0 overflow-hidden rounded-lg bg-black/[0.06]" style={{ left: `${(s / M) * 100}%`, width: `${(d / M) * 100}%` }}>
                            <div className="h-full rounded-lg" style={{ width: `${done}%`, background: done === 100 ? '#1b1410' : T.accent }} />
                            <span className={`absolute inset-y-0 left-2 flex items-center text-[11.5px] font-bold ${done > 30 ? 'text-white' : 'text-black/60'}`}>{done}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
            <div className="grid gap-4 lg:grid-cols-2">
              <Card title={t.sCurve}>
                <svg viewBox="0 0 400 180" className="h-[200px] w-full" preserveAspectRatio="none" aria-hidden="true">
                  {[45, 90, 135].map((y) => (
                    <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#000" strokeOpacity=".06" strokeDasharray="4 6" />
                  ))}
                  <path d="M0 178 C 80 176, 140 150, 200 95 S 320 10, 400 4" fill="none" stroke="#a1a1aa" strokeWidth="2.5" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
                  <path d="M0 178 C 80 175, 140 146, 200 88 S 265 64, 275 62" fill="none" stroke={T.accent} strokeWidth="3" vectorEffect="non-scaling-stroke" />
                  <circle cx="275" cy="62" r="6" fill={T.accent} stroke="#fff" strokeWidth="3" />
                </svg>
                <p className="mt-2 flex gap-5 text-[12.5px] text-black/55">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ background: T.accent }} />
                    {lang === 'id' ? 'Realisasi 64%' : 'Actual 64%'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-zinc-400" />
                    {lang === 'id' ? 'Rencana 60%' : 'Planned 60%'}
                  </span>
                </p>
              </Card>
              <Card title={t.manpower}>
                <Bars data={[96, 112, 118, 104, 126, 88, 131]} labels={lang === 'id' ? ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Sen'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Mon']} color={T.accent} highlight={6} h={180} fmt={(n) => `${n}`} />
              </Card>
            </div>
          </div>
        )}

        {view === 'report' && (
          <div className="grid gap-4 xl:grid-cols-[1.3fr_1fr]">
            <Card>
              <div className="flex flex-wrap items-center gap-3">
                <Face k="pBagus" size={44} />
                <div className="flex-1">
                  <p className="text-[15px] font-bold">Bagus Hartanto</p>
                  <p className="text-[13px] text-black/50">PK-2601 · {lang === 'id' ? 'Senin, 21 Des 2026 · 16.40' : 'Monday, 21 Dec 2026 · 4:40pm'}</p>
                </div>
                <Badge tone="blue">
                  <Ic n="sun" size={13} /> {t.weather}
                </Badge>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {(['siteWorkers', 'engineer', 'siteAerial'] as PhotoKey[]).map((k) => (
                  <div key={k} className="relative aspect-square overflow-hidden rounded-xl">
                    <Pic k={k} sizes="(max-width: 1280px) 30vw, 18vw" max={800} />
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-black/45">{t.work}</p>
              <ul className="mt-2 grid gap-2">
                {t.works.map((w) => (
                  <li key={w} className="flex gap-2.5 text-[14.5px]">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                      <Ic n="check" size={12} stroke={3} />
                    </span>
                    {w}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-black/45">{t.issues}</p>
              <p className="mt-2 flex gap-2.5 rounded-xl bg-amber-50 p-3 text-[14px] text-amber-900">
                <Ic n="alert" size={18} className="shrink-0" />
                {t.issue}
              </p>
            </Card>
            <div className="grid content-start gap-4">
              <Kpi label={t.workers} value="131" delta="12" icon="helmet" accent={T.accent} />
              <Card title={t.mat}>
                <ul className="divide-y divide-black/[0.05]">
                  {t.mats.map(([a, b]) => (
                    <li key={a} className="flex items-center justify-between py-3 text-[14px]">
                      <span className="flex items-center gap-2.5">
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange-50" style={{ color: T.accent }}>
                          <Ic n="box" size={16} />
                        </span>
                        {a}
                      </span>
                      <span className="font-semibold tabular-nums">{b}</span>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card title={t.budget}>
                <p className="text-[26px] font-bold tabular-nums">{rp(29800000000)}</p>
                <p className="text-[13px] text-black/50">{lang === 'id' ? 'dari' : 'of'} {rp(48500000000)}</p>
                <div className="mt-3">
                  <Progress value={61} color={T.accent} h={10} />
                </div>
              </Card>
            </div>
          </div>
        )}
      </SysShell>
      <Toast show={!!toast} accent={T.accent}>
        {toast}
      </Toast>
    </>
  );
}
