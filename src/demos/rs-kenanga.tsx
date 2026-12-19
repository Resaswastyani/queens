'use client';

import { useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { Area, Badge, Bars, Btn, Card, DataTable, Donut, Kpi, Progress, Sheet, SysShell, Tabs, Toast, useToast, type Theme } from '@/components/portfolio/system-kit';

/* Demo: SIMRS rumah sakit tipe C. Nama rumah sakit, pasien, dan angka ilustrasi. */

const T: Theme = { accent: '#0e7490', side: '#0b3346', sideInk: '#e6f4fa', bg: '#f2f6f8' };

type Status = 'wait' | 'exam' | 'pharm' | 'done';
type Pt = { rm: string; n: string; k: PhotoKey; age: number; sex: 'L' | 'P'; poli: number; doc: number; q: string; status: Status; pay: 'bpjs' | 'umum' | 'asuransi'; time: string; dx: { id: string; en: string } };

const PATIENTS: Pt[] = [
  { rm: 'RM-24-08812', n: 'Siti Rahmawati', k: 'pSari', age: 34, sex: 'P', poli: 0, doc: 0, q: 'A-014', status: 'exam', pay: 'bpjs', time: '08.42', dx: { id: 'Hipertensi esensial, kontrol bulanan', en: 'Essential hypertension, monthly check' } },
  { rm: 'RM-23-11204', n: 'Budi Hartono', k: 'pBudi', age: 58, sex: 'L', poli: 1, doc: 1, q: 'B-006', status: 'wait', pay: 'umum', time: '08.55', dx: { id: 'Nyeri dada atipikal, rujukan EKG', en: 'Atypical chest pain, ECG referral' } },
  { rm: 'RM-25-00318', n: 'Ayu Lestari', k: 'pAyu', age: 27, sex: 'P', poli: 2, doc: 2, q: 'C-011', status: 'pharm', pay: 'asuransi', time: '09.03', dx: { id: 'Kehamilan 28 minggu, ANC rutin', en: '28-week pregnancy, routine antenatal care' } },
  { rm: 'RM-22-07761', n: 'Fajar Nugroho', k: 'pFajar', age: 41, sex: 'L', poli: 0, doc: 0, q: 'A-015', status: 'wait', pay: 'bpjs', time: '09.10', dx: { id: 'Diabetes tipe 2, cek HbA1c', en: 'Type 2 diabetes, HbA1c check' } },
  { rm: 'RM-25-01942', n: 'Tasya Amelia', k: 'pTasya', age: 9, sex: 'P', poli: 3, doc: 3, q: 'D-004', status: 'exam', pay: 'bpjs', time: '09.14', dx: { id: 'ISPA, demam hari kedua', en: 'Upper respiratory infection, day two fever' } },
  { rm: 'RM-21-05530', n: 'Dimas Saputra', k: 'pDimas', age: 36, sex: 'L', poli: 1, doc: 1, q: 'B-007', status: 'done', pay: 'asuransi', time: '08.20', dx: { id: 'Kontrol pasca kateterisasi', en: 'Post-catheterisation follow-up' } },
  { rm: 'RM-24-03317', n: 'Dewi Kartika', k: 'pDewi', age: 45, sex: 'P', poli: 2, doc: 2, q: 'C-012', status: 'wait', pay: 'umum', time: '09.21', dx: { id: 'Pemeriksaan pap smear', en: 'Pap smear screening' } },
];

const DOCS: { n: string; k: PhotoKey; sp: { id: string; en: string }; room: string; seen: number; quota: number }[] = [
  { n: 'dr. Arief Wicaksono, Sp.PD', k: 'doctorGlasses', sp: { id: 'Penyakit dalam', en: 'Internal medicine' }, room: 'Poli 1', seen: 18, quota: 30 },
  { n: 'dr. Andi Pratama, Sp.JP', k: 'doctorScrubs', sp: { id: 'Jantung', en: 'Cardiology' }, room: 'Poli 4', seen: 9, quota: 20 },
  { n: 'dr. Maya Anggraini, Sp.OG', k: 'doctorGarden', sp: { id: 'Kandungan', en: 'Obstetrics' }, room: 'Poli 6', seen: 14, quota: 25 },
  { n: 'dr. Reza Mahendra, Sp.A', k: 'doctorPhone', sp: { id: 'Anak', en: 'Paediatrics' }, room: 'Poli 2', seen: 21, quota: 30 },
];

const WARDS = [
  { n: 'Melati', cls: 'VIP', beds: 8, used: [0, 1, 2, 4, 5, 7], clean: [3] },
  { n: 'Anggrek', cls: 'Kelas 1', beds: 12, used: [0, 1, 2, 3, 5, 6, 7, 8, 10, 11], clean: [4] },
  { n: 'Dahlia', cls: 'Kelas 2', beds: 16, used: [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 14, 15], clean: [7] },
  { n: 'ICU', cls: 'ICU', beds: 6, used: [0, 1, 2, 3, 5], clean: [] },
];

const C = {
  id: {
    nav: ['Dasbor', 'Antrean rawat jalan', 'Rawat inap', 'Jadwal dokter', 'Farmasi', 'Kasir & BPJS', 'Laporan'],
    search: 'Cari pasien, no. RM, atau NIK',
    titles: ['Selamat pagi, Admisi', 'Antrean rawat jalan', 'Ketersediaan tempat tidur', 'Jadwal dokter hari ini'],
    sub: 'Senin, 21 Desember 2026 · data diperbarui setiap 30 detik',
    newPt: 'Daftarkan pasien',
    export: 'Ekspor',
    kpi: ['Kunjungan hari ini', 'BOR rawat inap', 'Rata-rata tunggu', 'Klaim BPJS bulan ini'],
    vs: 'vs minggu lalu',
    visits: 'Kunjungan per jam',
    today: 'Hari ini',
    lastWeek: 'Minggu lalu',
    poliLoad: 'Beban poli',
    polis: ['Penyakit dalam', 'Jantung', 'Kandungan', 'Anak'],
    payMix: 'Jenis pembayaran',
    pays: { bpjs: 'BPJS', umum: 'Umum', asuransi: 'Asuransi' },
    queueNow: 'Antrean berjalan',
    all: 'Semua',
    st: { wait: 'Menunggu', exam: 'Diperiksa', pharm: 'Farmasi', done: 'Selesai' },
    cols: ['Pasien', 'No. antrean', 'Poli', 'Dokter', 'Bayar', 'Status'],
    call: 'Panggil',
    called: (q: string) => `Antrean ${q} dipanggil ke layar poli`,
    record: 'Rekam medis',
    age: 'Usia',
    yrs: 'th',
    vitals: 'Tanda vital',
    vit: [['Tekanan darah', '138/86'], ['Nadi', '82/mnt'], ['Suhu', '36,8 °C'], ['SpO₂', '98%']],
    dx: 'Keluhan / diagnosis kerja',
    history: 'Riwayat kunjungan',
    hist: [['12 Nov 2026', 'Kontrol rutin'], ['15 Okt 2026', 'Laboratorium darah'], ['9 Sep 2026', 'Kunjungan pertama']],
    move: 'Kirim ke farmasi',
    moved: 'Resep dikirim ke farmasi',
    legend: [['Terisi', '#0e7490'], ['Kosong', '#e2e8f0'], ['Dibersihkan', '#f59e0b']],
    free: 'kosong',
    bed: 'Bed',
    seen: 'pasien dilayani',
    of: 'dari',
    open: 'Praktik',
    room: 'Ruang',
    income: 'Pendapatan rawat jalan',
  },
  en: {
    nav: ['Dashboard', 'Outpatient queue', 'Inpatient beds', 'Doctor schedule', 'Pharmacy', 'Billing & BPJS', 'Reports'],
    search: 'Search patients, MRN, or ID number',
    titles: ['Good morning, Admissions', 'Outpatient queue', 'Bed availability', 'Today’s doctor schedule'],
    sub: 'Monday, 21 December 2026 · data refreshes every 30 seconds',
    newPt: 'Register patient',
    export: 'Export',
    kpi: ['Visits today', 'Bed occupancy', 'Average wait', 'BPJS claims this month'],
    vs: 'vs last week',
    visits: 'Visits per hour',
    today: 'Today',
    lastWeek: 'Last week',
    poliLoad: 'Clinic load',
    polis: ['Internal medicine', 'Cardiology', 'Obstetrics', 'Paediatrics'],
    payMix: 'Payment type',
    pays: { bpjs: 'BPJS', umum: 'Self-pay', asuransi: 'Insurance' },
    queueNow: 'Live queue',
    all: 'All',
    st: { wait: 'Waiting', exam: 'In exam', pharm: 'Pharmacy', done: 'Done' },
    cols: ['Patient', 'Queue no.', 'Clinic', 'Doctor', 'Payment', 'Status'],
    call: 'Call',
    called: (q: string) => `Queue ${q} called to the clinic screen`,
    record: 'Medical record',
    age: 'Age',
    yrs: 'y',
    vitals: 'Vital signs',
    vit: [['Blood pressure', '138/86'], ['Pulse', '82/min'], ['Temperature', '36.8 °C'], ['SpO₂', '98%']],
    dx: 'Complaint / working diagnosis',
    history: 'Visit history',
    hist: [['12 Nov 2026', 'Routine check'], ['15 Oct 2026', 'Blood tests'], ['9 Sep 2026', 'First visit']],
    move: 'Send to pharmacy',
    moved: 'Prescription sent to pharmacy',
    legend: [['Occupied', '#0e7490'], ['Free', '#e2e8f0'], ['Cleaning', '#f59e0b']],
    free: 'free',
    bed: 'Bed',
    seen: 'patients seen',
    of: 'of',
    open: 'Clinic hours',
    room: 'Room',
    income: 'Outpatient revenue',
  },
};

const VIEWS = ['dash', 'queue', 'beds', 'docs'] as const;
const TONE: Record<Status, string> = { wait: 'amber', exam: 'blue', pharm: 'violet', done: 'green' };

export default function RsKenanga() {
  const { lang } = useLang();
  const t = C[lang];
  const [view, setView] = useState<string>('dash');
  const [filter, setFilter] = useState<'all' | Status>('all');
  const [pts, setPts] = useState(PATIENTS);
  const [sel, setSel] = useState<Pt | null>(null);
  const [ward, setWard] = useState(0);
  const [toast, setToast] = useToast();
  const vi = Math.max(0, VIEWS.indexOf(view as (typeof VIEWS)[number]));
  const rows = pts.filter((p) => filter === 'all' || p.status === filter);
  const nav = t.nav.map((label, i) => ({
    id: VIEWS[i] ?? `x${i}`,
    label,
    icon: ['grid', 'users', 'bed', 'cal', 'pill', 'cash', 'chart'][i],
    badge: i === 1 ? pts.filter((p) => p.status === 'wait').length : undefined,
  }));

  const PtCell = ({ p }: { p: Pt }) => (
    <span className="flex items-center gap-3">
      <Face k={p.k} size={36} />
      <span className="min-w-0">
        <span className="block truncate font-semibold">{p.n}</span>
        <span className="text-[12px] text-black/45">
          {p.rm} · {p.sex}, {p.age} {t.yrs}
        </span>
      </span>
    </span>
  );

  return (
    <>
      <SysShell
        brand="RS Kenanga Medika"
        brandIcon="plus"
        theme={T}
        nav={nav}
        active={view}
        onNav={(id) => VIEWS.includes(id as (typeof VIEWS)[number]) && setView(id)}
        user={{ name: 'Larasati Putri', role: lang === 'id' ? 'Kepala admisi' : 'Head of admissions', face: 'pLaras' }}
        title={t.titles[vi]}
        subtitle={t.sub}
        search={t.search}
        actions={
          <>
            <Btn accent={T.accent} icon="download">
              {t.export}
            </Btn>
            <Btn accent={T.accent} icon="plus" primary onClick={() => setToast(lang === 'id' ? 'Formulir pendaftaran dibuka' : 'Registration form opened')}>
              {t.newPt}
            </Btn>
          </>
        }
      >
        {view === 'dash' && (
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
              <Kpi label={t.kpi[0]} value="412" delta="8,4%" icon="users" accent={T.accent} note={t.vs} />
              <Kpi label={t.kpi[1]} value="81%" delta="3,1%" icon="bed" accent="#7c3aed" note={t.vs} />
              <Kpi label={t.kpi[2]} value={lang === 'id' ? '23 mnt' : '23 min'} delta="6 mnt" up={false} icon="clock" accent="#f59e0b" note={t.vs} />
              <Kpi label={t.kpi[3]} value="Rp 1,86 M" delta="12%" icon="shield" accent="#16a34a" note={t.vs} />
            </div>
            <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
              <Card
                title={t.visits}
                action={
                  <span className="flex items-center gap-4 text-[12.5px] text-black/55">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: T.accent }} />
                      {t.today}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-zinc-300" />
                      {t.lastWeek}
                    </span>
                  </span>
                }
              >
                <Area data={[12, 38, 66, 74, 61, 48, 52, 44, 31, 18]} second={[10, 30, 58, 70, 64, 40, 45, 41, 28, 15]} color={T.accent} labels={['07', '08', '09', '10', '11', '12', '13', '14', '15', '16']} h={220} />
              </Card>
              <Card title={t.payMix}>
                <div className="flex flex-col items-center gap-5 sm:flex-row xl:flex-col 2xl:flex-row">
                  <Donut
                    parts={[
                      { v: 64, c: T.accent },
                      { v: 22, c: '#7dd3fc' },
                      { v: 14, c: '#f59e0b' },
                    ]}
                    center={
                      <span>
                        <span className="block text-[26px] font-bold">412</span>
                        <span className="text-[12px] text-black/45">{lang === 'id' ? 'pasien' : 'patients'}</span>
                      </span>
                    }
                  />
                  <ul className="grid w-full gap-3 text-[14px]">
                    {(
                      [
                        ['bpjs', 64, T.accent],
                        ['umum', 22, '#7dd3fc'],
                        ['asuransi', 14, '#f59e0b'],
                      ] as const
                    ).map(([k, v, c]) => (
                      <li key={k} className="flex items-center gap-3">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
                        <span className="flex-1">{t.pays[k]}</span>
                        <span className="font-semibold tabular-nums">{v}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </div>
            <div className="grid gap-4 xl:grid-cols-[1fr_1.6fr]">
              <Card title={t.poliLoad}>
                <ul className="grid gap-4">
                  {t.polis.map((p, i) => {
                    const d = DOCS[i];
                    return (
                      <li key={p}>
                        <div className="mb-1.5 flex justify-between text-[14px]">
                          <span className="font-medium">{p}</span>
                          <span className="tabular-nums text-black/55">
                            {d.seen}/{d.quota}
                          </span>
                        </div>
                        <Progress value={(d.seen / d.quota) * 100} color={i === 3 ? '#f59e0b' : T.accent} />
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-6 border-t border-black/[0.06] pt-5">
                  <p className="text-[13px] text-black/50">{t.income}</p>
                  <p className="mt-1 text-[24px] font-bold tabular-nums">{rp(84350000)}</p>
                  <div className="mt-3">
                    <Bars data={[52, 61, 58, 70, 66, 74, 84]} labels={['S', 'S', 'R', 'K', 'J', 'S', 'M']} color={T.accent} h={70} highlight={6} />
                  </div>
                </div>
              </Card>
              <Card title={t.queueNow} pad={false} action={<button type="button" onClick={() => setView('queue')} className="text-[13px] font-semibold" style={{ color: T.accent }}>{lang === 'id' ? 'Lihat semua' : 'View all'} →</button>}>
                <ul className="divide-y divide-black/[0.05]">
                  {pts.slice(0, 5).map((p) => (
                    <li key={p.rm}>
                      <button type="button" onClick={() => setSel(p)} className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-black/[0.02]">
                        <span className="w-14 shrink-0 rounded-lg bg-black/[0.04] py-1 text-center text-[13px] font-bold tabular-nums">{p.q}</span>
                        <span className="min-w-0 flex-1">
                          <PtCell p={p} />
                        </span>
                        <span className="hidden text-[13px] text-black/55 sm:block">{t.polis[p.poli]}</span>
                        <Badge tone={TONE[p.status]}>{t.st[p.status]}</Badge>
                      </button>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        )}

        {view === 'queue' && (
          <Card pad={false}>
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-3 pt-5">
              <Tabs
                accent={T.accent}
                value={filter}
                onChange={setFilter}
                items={[{ id: 'all' as const, label: `${t.all} (${pts.length})` }, ...(['wait', 'exam', 'pharm', 'done'] as Status[]).map((s) => ({ id: s, label: `${t.st[s]} (${pts.filter((p) => p.status === s).length})` }))]}
              />
              <Badge tone="blue">
                <span className="demo-pulse h-1.5 w-1.5 rounded-full bg-sky-500" /> Live
              </Badge>
            </div>
            <DataTable
              rows={rows}
              keyOf={(p) => p.rm}
              onRow={setSel}
              title={(p) => <PtCell p={p} />}
              cols={[
                { h: t.cols[0], r: (p) => <PtCell p={p} />, hideSm: true },
                { h: t.cols[1], r: (p) => <span className="font-bold tabular-nums">{p.q}</span> },
                { h: t.cols[2], r: (p) => t.polis[p.poli] },
                { h: t.cols[3], r: (p) => <span className="text-black/65">{DOCS[p.doc].n}</span> },
                { h: t.cols[4], r: (p) => t.pays[p.pay] },
                { h: t.cols[5], r: (p) => <Badge tone={TONE[p.status]}>{t.st[p.status]}</Badge> },
                {
                  h: '',
                  hideSm: true,
                  className: 'text-right',
                  r: (p) =>
                    p.status === 'wait' ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPts((x) => x.map((y) => (y.rm === p.rm ? { ...y, status: 'exam' } : y)));
                          setToast(t.called(p.q));
                        }}
                        className="rounded-lg px-3 py-1.5 text-[13px] font-semibold text-white"
                        style={{ background: T.accent }}
                      >
                        {t.call}
                      </button>
                    ) : null,
                },
              ]}
            />
          </Card>
        )}

        {view === 'beds' && (
          <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Tabs accent={T.accent} value={String(ward)} onChange={(v) => setWard(Number(v))} items={WARDS.map((w, i) => ({ id: String(i), label: w.n }))} />
                <div className="flex flex-wrap gap-3 text-[12.5px] text-black/60">
                  {t.legend.map(([l, c]) => (
                    <span key={l} className="flex items-center gap-1.5">
                      <span className="h-3 w-3 rounded" style={{ background: c }} />
                      {l}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {Array.from({ length: WARDS[ward].beds }, (_, b) => {
                  const w = WARDS[ward];
                  const used = w.used.includes(b);
                  const clean = w.clean.includes(b);
                  const p = PATIENTS[(b + ward * 3) % PATIENTS.length];
                  return (
                    <div
                      key={b}
                      className={`rounded-2xl border p-3 ${used ? 'border-transparent text-white' : clean ? 'border-amber-300 bg-amber-50' : 'border-dashed border-black/15'}`}
                      style={used ? { background: T.accent } : undefined}
                    >
                      <div className="flex items-center justify-between text-[12px] font-semibold opacity-80">
                        <span>
                          {t.bed} {String(b + 1).padStart(2, '0')}
                        </span>
                        <Ic n="bed" size={15} />
                      </div>
                      {used ? (
                        <div className="mt-3 flex items-center gap-2">
                          <Face k={p.k} size={28} className="ring-2 ring-white/40" />
                          <span className="min-w-0">
                            <span className="block truncate text-[13px] font-semibold">{p.n}</span>
                            <span className="text-[11px] opacity-75">H+{(b % 5) + 1}</span>
                          </span>
                        </div>
                      ) : (
                        <p className={`mt-3 text-[13px] font-semibold ${clean ? 'text-amber-700' : 'text-black/40'}`}>{clean ? t.legend[2][0] : t.legend[1][0]}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
            <div className="grid content-start gap-4">
              {WARDS.map((w, i) => {
                const pct = Math.round((w.used.length / w.beds) * 100);
                return (
                  <button key={w.n} type="button" onClick={() => setWard(i)} className={`rounded-[20px] bg-white p-4 text-left shadow-sm ${ward === i ? 'ring-2' : ''}`} style={ward === i ? { ['--tw-ring-color' as string]: T.accent } : undefined}>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[16px] font-bold">{w.n}</span>
                      <span className="text-[12.5px] text-black/50">{w.cls}</span>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <Progress value={pct} color={pct > 85 ? '#e11d48' : T.accent} />
                      <span className="text-[13px] font-semibold tabular-nums">{pct}%</span>
                    </div>
                    <p className="mt-2 text-[12.5px] text-black/50">
                      {w.beds - w.used.length} {t.free} · {w.beds} {t.bed.toLowerCase()}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {view === 'docs' && (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {DOCS.map((d, i) => (
              <Card key={d.n} pad={false} className="overflow-hidden">
                <div className="relative aspect-[4/3] bg-sky-50">
                  <Pic k={d.k} sizes="(max-width: 640px) 92vw, (max-width: 1280px) 46vw, 23vw" max={1200} className="object-[50%_25%]" />
                  <span className="absolute left-3 top-3">
                    <Badge tone="green">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {t.open}
                    </Badge>
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[15.5px] font-bold leading-snug">{d.n}</p>
                  <p className="mt-0.5 text-[13.5px] text-black/55">
                    {d.sp[lang]} · {t.room} {d.room.replace('Poli ', '')}
                  </p>
                  <p className="mt-4 text-[13px] text-black/55">
                    <span className="text-[20px] font-bold text-black tabular-nums">{d.seen}</span> {t.of} {d.quota} {t.seen}
                  </p>
                  <div className="mt-2">
                    <Progress value={(d.seen / d.quota) * 100} color={T.accent} />
                  </div>
                  <p className="mt-3 text-[12.5px] text-black/45">{['08.00 – 14.00', '13.00 – 17.00', '09.00 – 15.00', '08.00 – 13.00'][i]}</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </SysShell>

      <Sheet open={!!sel} onClose={() => setSel(null)} title={t.record}>
        {sel && (
          <div className="grid gap-5">
            <div className="flex items-center gap-4">
              <Face k={sel.k} size={64} />
              <div>
                <p className="text-[19px] font-bold">{sel.n}</p>
                <p className="text-[13px] text-black/50">
                  {sel.rm} · {t.age} {sel.age} {t.yrs} · {t.pays[sel.pay]}
                </p>
                <div className="mt-1.5">
                  <Badge tone={TONE[sel.status]}>{t.st[sel.status]}</Badge>
                </div>
              </div>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-black/45">{t.vitals}</p>
              <dl className="mt-2 grid grid-cols-2 gap-2">
                {t.vit.map(([a, b]) => (
                  <div key={a} className="rounded-xl bg-black/[0.03] p-3">
                    <dt className="text-[12px] text-black/50">{a}</dt>
                    <dd className="text-[17px] font-bold tabular-nums">{b}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-black/45">{t.dx}</p>
              <p className="mt-2 rounded-xl border border-black/[0.08] p-3 text-[14.5px]">{sel.dx[lang]}</p>
              <p className="mt-2 flex items-center gap-2 text-[13px] text-black/55">
                <Ic n="steth" size={15} />
                {DOCS[sel.doc].n} · {t.polis[sel.poli]}
              </p>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-black/45">{t.history}</p>
              <ol className="mt-2 grid gap-3 border-l-2 border-black/[0.08] pl-4">
                {t.hist.map(([d, n]) => (
                  <li key={d} className="relative text-[14px]">
                    <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full ring-2 ring-white" style={{ background: T.accent }} />
                    <span className="font-semibold">{n}</span>
                    <span className="block text-[12.5px] text-black/45">{d}</span>
                  </li>
                ))}
              </ol>
            </div>
            <button
              type="button"
              onClick={() => {
                setPts((x) => x.map((y) => (y.rm === sel.rm ? { ...y, status: 'pharm' } : y)));
                setSel(null);
                setToast(t.moved);
              }}
              className="h-12 rounded-xl text-[15px] font-semibold text-white"
              style={{ background: T.accent }}
            >
              {t.move}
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
