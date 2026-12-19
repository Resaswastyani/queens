'use client';

import { useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, type PhotoKey } from '@/components/portfolio/kit';
import { Area, Badge, Btn, Card, DataTable, Kpi, Progress, Sheet, SysShell, Tabs, Toast, useToast, type Theme } from '@/components/portfolio/system-kit';

/* Demo: WMS gudang 3PL di Cikarang. Perusahaan, klien, SKU, dan angka ilustrasi. */

const T: Theme = { accent: '#f2b707', onAccent: '#1d1a12', side: '#1d1a12', sideInk: '#f6f1df', bg: '#f5f4ef' };
const INK = '#1d1a12';

type Sku = { sku: string; n: { id: string; en: string }; client: string; k: PhotoKey; loc: string; qty: number; min: number; unit: string; moved: string };
const SKUS: Sku[] = [
  { sku: 'KPI-ARB-1000', n: { id: 'Kopi arabika biji 1 kg', en: 'Arabica beans 1 kg' }, client: 'Kopi Lereng', k: 'beansDark', loc: 'A-03-2', qty: 1240, min: 400, unit: 'pak', moved: '2 jam' },
  { sku: 'HND-HTL-70', n: { id: 'Handuk hotel 70×140', en: 'Hotel towel 70×140' }, client: 'Svarna Spa', k: 'towels', loc: 'B-11-1', qty: 312, min: 350, unit: 'pcs', moved: '1 hari' },
  { sku: 'MNY-ESS-30', n: { id: 'Minyak esensial 30 ml', en: 'Essential oil 30 ml' }, client: 'Svarna Spa', k: 'oilDrop', loc: 'C-02-4', qty: 86, min: 200, unit: 'btl', moved: '3 jam' },
  { sku: 'KOS-HVY-L', n: { id: 'Kaos heavy 260 gsm · L', en: 'Heavy tee 260 gsm · L' }, client: 'Kalang Supply', k: 'teeWhite', loc: 'D-07-3', qty: 2180, min: 600, unit: 'pcs', moved: '20 mnt' },
  { sku: 'HOD-FLD-M', n: { id: 'Hoodie field · M', en: 'Field hoodie · M' }, client: 'Kalang Supply', k: 'hoodie', loc: 'D-08-1', qty: 412, min: 300, unit: 'pcs', moved: '1 jam' },
  { sku: 'DMB-5KG', n: { id: 'Dumbbell 5 kg', en: 'Dumbbell 5 kg' }, client: 'Gerak Fitness', k: 'dumbbells', loc: 'E-01-1', qty: 64, min: 80, unit: 'pcs', moved: '2 hari' },
  { sku: 'KRJ-LDY-45', n: { id: 'Keranjang laundry 45 L', en: 'Laundry basket 45 L' }, client: 'Bersih.in', k: 'basket', loc: 'E-04-2', qty: 530, min: 150, unit: 'pcs', moved: '5 jam' },
];

type Pick = { id: string; dest: string; picker: PhotoKey; pname: string; lines: number; done: number; due: string; courier: string };
const PICKS: Pick[] = [
  { id: 'SO-26-48211', dest: 'Jakarta Selatan', picker: 'pBagus', pname: 'Bagus', lines: 12, done: 9, due: '11.00', courier: 'Lajur Express' },
  { id: 'SO-26-48212', dest: 'Bandung', picker: 'pFajar', pname: 'Fajar', lines: 6, done: 6, due: '11.00', courier: 'Lajur Express' },
  { id: 'SO-26-48215', dest: 'Surabaya', picker: 'pYoga', pname: 'Yoga', lines: 18, done: 4, due: '13.00', courier: 'Kargo Laut' },
  { id: 'SO-26-48219', dest: 'Denpasar', picker: 'pReza', pname: 'Reza', lines: 9, done: 0, due: '14.00', courier: 'Lajur Express' },
  { id: 'SO-26-48220', dest: 'Medan', picker: 'pRaka', pname: 'Raka', lines: 22, done: 15, due: '15.00', courier: 'Kargo Udara' },
];

const ZONES = [
  { z: 'A', n: { id: 'Makanan kering', en: 'Dry food' }, pct: 72 },
  { z: 'B', n: { id: 'Tekstil rumah', en: 'Home textiles' }, pct: 88 },
  { z: 'C', n: { id: 'Kosmetik', en: 'Cosmetics' }, pct: 54 },
  { z: 'D', n: { id: 'Fashion', en: 'Fashion' }, pct: 93 },
  { z: 'E', n: { id: 'Barang besar', en: 'Bulky goods' }, pct: 41 },
  { z: 'F', n: { id: 'Retur & karantina', en: 'Returns & quarantine' }, pct: 26 },
];

const C = {
  id: {
    nav: ['Ringkasan', 'Inventori', 'Picking', 'Penerimaan', 'Pengiriman', 'Klien', 'Laporan'],
    titles: ['Gudang Cikarang 2', 'Inventori', 'Antrean picking'],
    sub: 'Senin, 21 Des 2026 · shift pagi 06.00 – 14.00',
    search: 'Cari SKU, lokasi rak, atau nomor order',
    kpi: ['Order keluar hari ini', 'Akurasi stok', 'Rata-rata waktu picking', 'Kapasitas terpakai'],
    flow: 'Barang masuk vs keluar (koli)',
    inb: 'Masuk',
    outb: 'Keluar',
    zones: 'Kapasitas per zona',
    low: 'Stok di bawah minimum',
    reorder: 'Minta restock',
    reordered: (s: string) => `Permintaan restock ${s} dikirim ke klien`,
    cols: ['Produk', 'Klien', 'Lokasi', 'Stok', 'Status', 'Gerak terakhir'],
    ok: 'Aman',
    lowS: 'Menipis',
    tabs: { all: 'Semua', low: 'Menipis' },
    pcols: ['Order', 'Tujuan', 'Picker', 'Progres', 'Kurir', 'Batas'],
    scan: 'Pindai item',
    scanned: 'Item terpindai',
    stockCard: 'Kartu stok',
    move: 'Riwayat pergerakan',
    moves: [['Keluar', 'SO-26-48207', '−24'], ['Masuk', 'PO-KL-1182', '+600'], ['Keluar', 'SO-26-48163', '−36'], ['Penyesuaian', 'Stock opname', '−2']],
    print: 'Cetak label rak',
    min: 'Minimum',
    dock: 'Dok bongkar',
    docks: [['Dok 1', 'Truk 8 ton · PO-KL-1190', 'unload'], ['Dok 2', 'Kosong', 'free'], ['Dok 3', 'Muat · SO batch 11.00', 'load']],
    ago: 'lalu',
  },
  en: {
    nav: ['Overview', 'Inventory', 'Picking', 'Receiving', 'Shipping', 'Clients', 'Reports'],
    titles: ['Cikarang Warehouse 2', 'Inventory', 'Picking queue'],
    sub: 'Monday, 21 Dec 2026 · morning shift 6am – 2pm',
    search: 'Search SKU, rack location, or order number',
    kpi: ['Orders shipped today', 'Stock accuracy', 'Average pick time', 'Capacity used'],
    flow: 'Inbound vs outbound (cartons)',
    inb: 'Inbound',
    outb: 'Outbound',
    zones: 'Capacity by zone',
    low: 'Below minimum stock',
    reorder: 'Request restock',
    reordered: (s: string) => `Restock request for ${s} sent to the client`,
    cols: ['Product', 'Client', 'Location', 'Stock', 'Status', 'Last movement'],
    ok: 'Healthy',
    lowS: 'Low',
    tabs: { all: 'All', low: 'Low' },
    pcols: ['Order', 'Destination', 'Picker', 'Progress', 'Courier', 'Cut-off'],
    scan: 'Scan item',
    scanned: 'Item scanned',
    stockCard: 'Stock card',
    move: 'Movement history',
    moves: [['Out', 'SO-26-48207', '−24'], ['In', 'PO-KL-1182', '+600'], ['Out', 'SO-26-48163', '−36'], ['Adjustment', 'Stock count', '−2']],
    print: 'Print rack labels',
    min: 'Minimum',
    dock: 'Loading docks',
    docks: [['Dock 1', '8-ton truck · PO-KL-1190', 'unload'], ['Dock 2', 'Empty', 'free'], ['Dock 3', 'Loading · 11:00 batch', 'load']],
    ago: 'ago',
  },
};

const agoEn = (s: string) => s.replace('jam', 'h').replace('hari', 'd').replace('mnt', 'min');

export default function LumbungLogistik() {
  const { lang } = useLang();
  const t = C[lang];
  const [view, setView] = useState('dash');
  const [tab, setTab] = useState<'all' | 'low'>('all');
  const [sel, setSel] = useState<Sku | null>(null);
  const [picks, setPicks] = useState(PICKS);
  const [toast, setToast] = useToast();
  const views = ['dash', 'inv', 'pick'];
  const vi = Math.max(0, views.indexOf(view));
  const lowList = SKUS.filter((s) => s.qty < s.min);
  const rows = tab === 'low' ? lowList : SKUS;
  const ago = (s: string) => (lang === 'id' ? `${s} ${t.ago}` : `${agoEn(s)} ${t.ago}`);

  const SkuCell = ({ s }: { s: Sku }) => (
    <span className="flex items-center gap-3">
      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-black/5">
        <Pic k={s.k} sizes="88px" max={480} />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-semibold">{s.n[lang]}</span>
        <span className="font-mono text-[12px] text-black/45">{s.sku}</span>
      </span>
    </span>
  );

  return (
    <>
      <SysShell
        brand="Lumbung Logistik"
        brandIcon="box"
        theme={T}
        nav={t.nav.map((label, i) => ({ id: views[i] ?? `x${i}`, label, icon: ['grid', 'layers', 'scan', 'download', 'truck', 'brief', 'chart'][i], badge: i === 2 ? picks.filter((p) => p.done < p.lines).length : undefined }))}
        active={view}
        onNav={(id) => views.includes(id) && setView(id)}
        user={{ name: 'Rina Kusuma', role: lang === 'id' ? 'Supervisor gudang' : 'Warehouse supervisor', face: 'pRina' }}
        title={t.titles[vi]}
        subtitle={t.sub}
        search={t.search}
        actions={
          <Btn accent={T.accent} onAccent={INK} primary icon="scan" onClick={() => setToast(t.scanned)}>
            {t.scan}
          </Btn>
        }
      >
        {view === 'dash' && (
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
              <Kpi label={t.kpi[0]} value="1.284" delta="11%" icon="truck" accent="#b8860b" />
              <Kpi label={t.kpi[1]} value="99,6%" delta="0,3%" icon="check" accent="#16a34a" />
              <Kpi label={t.kpi[2]} value={lang === 'id' ? '2,4 mnt' : '2.4 min'} delta="0,5" icon="clock" accent="#0ea5e9" note={lang === 'id' ? 'per baris' : 'per line'} />
              <Kpi label={t.kpi[3]} value="71%" icon="box" accent="#7c3aed" note="14.200 / 20.000 m³" />
            </div>
            <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
              <Card
                title={t.flow}
                action={
                  <span className="flex gap-4 text-[12.5px] text-black/55">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: '#b8860b' }} />
                      {t.outb}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-zinc-400" />
                      {t.inb}
                    </span>
                  </span>
                }
              >
                <Area data={[820, 940, 1010, 980, 1120, 1240, 1284]} second={[900, 760, 1150, 880, 1020, 960, 1100]} secondColor="#a1a1aa" color="#d4a106" labels={['15', '16', '17', '18', '19', '20', '21']} h={220} />
              </Card>
              <Card pad={false} className="overflow-hidden">
                <div className="relative h-40">
                  <Pic k="warehouse" sizes="(max-width: 1280px) 92vw, 36vw" />
                  <span className="absolute bottom-3 left-3 rounded-lg bg-black/70 px-2.5 py-1 text-[12px] font-semibold text-white backdrop-blur">CCTV · Zona D</span>
                </div>
                <div className="p-5">
                  <p className="text-[16px] font-bold">{t.dock}</p>
                  <ul className="mt-3 grid gap-2">
                    {t.docks.map(([d, s, st]) => (
                      <li key={d} className="flex items-center gap-3 rounded-xl bg-black/[0.03] px-3 py-2.5 text-[14px]">
                        <span className="w-14 font-bold">{d}</span>
                        <span className="min-w-0 flex-1 truncate text-black/60">{s}</span>
                        <Badge tone={st === 'free' ? 'gray' : st === 'load' ? 'amber' : 'blue'}>{st === 'free' ? '—' : st === 'load' ? '↑' : '↓'}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </div>
            <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
              <Card title={t.zones}>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {ZONES.map((z) => (
                    <div key={z.z} className="rounded-2xl p-3.5" style={{ background: z.pct > 85 ? '#fef3c7' : 'rgba(0,0,0,.03)' }}>
                      <div className="flex items-baseline justify-between">
                        <span className="text-[24px] font-black">{z.z}</span>
                        <span className={`text-[14px] font-bold tabular-nums ${z.pct > 85 ? 'text-amber-700' : ''}`}>{z.pct}%</span>
                      </div>
                      <p className="mb-2 truncate text-[12.5px] text-black/55">{z.n[lang]}</p>
                      <Progress value={z.pct} color={z.pct > 85 ? '#d97706' : INK} h={6} />
                    </div>
                  ))}
                </div>
              </Card>
              <Card title={t.low} action={<Badge tone="red">{lowList.length}</Badge>}>
                <ul className="grid gap-3">
                  {lowList.map((s) => (
                    <li key={s.sku} className="flex items-center gap-3">
                      <span className="min-w-0 flex-1">
                        <SkuCell s={s} />
                      </span>
                      <span className="text-right text-[13px]">
                        <span className="block font-bold tabular-nums text-rose-600">
                          {s.qty} {s.unit}
                        </span>
                        <span className="text-black/45">
                          {t.min} {s.min}
                        </span>
                      </span>
                      <button type="button" onClick={() => setToast(t.reordered(s.sku))} className="hidden rounded-lg px-3 py-1.5 text-[12.5px] font-bold sm:block" style={{ background: T.accent, color: INK }}>
                        {t.reorder}
                      </button>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        )}

        {view === 'inv' && (
          <Card pad={false}>
            <div className="px-5 pb-3 pt-5">
              <Tabs accent={INK} value={tab} onChange={setTab} items={[{ id: 'all' as const, label: `${t.tabs.all} (${SKUS.length})` }, { id: 'low' as const, label: `${t.tabs.low} (${lowList.length})` }]} />
            </div>
            <DataTable
              rows={rows}
              keyOf={(s) => s.sku}
              onRow={setSel}
              title={(s) => <SkuCell s={s} />}
              cols={[
                { h: t.cols[0], r: (s) => <SkuCell s={s} />, hideSm: true },
                { h: t.cols[1], r: (s) => s.client },
                { h: t.cols[2], r: (s) => <span className="rounded-md bg-black/[0.05] px-2 py-1 font-mono text-[12.5px] font-semibold">{s.loc}</span> },
                {
                  h: t.cols[3],
                  r: (s) => (
                    <span className="block w-full max-w-[140px]">
                      <span className="text-[14px] font-bold tabular-nums">
                        {s.qty.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')} <span className="font-normal text-black/45">{s.unit}</span>
                      </span>
                      <span className="mt-1 block">
                        <Progress value={Math.min(100, (s.qty / (s.min * 3)) * 100)} color={s.qty < s.min ? '#e11d48' : INK} h={5} />
                      </span>
                    </span>
                  ),
                },
                { h: t.cols[4], r: (s) => (s.qty < s.min ? <Badge tone="red">{t.lowS}</Badge> : <Badge tone="green">{t.ok}</Badge>) },
                { h: t.cols[5], r: (s) => <span className="text-black/55">{ago(s.moved)}</span> },
              ]}
            />
          </Card>
        )}

        {view === 'pick' && (
          <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
            {picks.map((p) => {
              const pct = Math.round((p.done / p.lines) * 100);
              const done = p.done >= p.lines;
              return (
                <Card key={p.id}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[14px] font-bold">{p.id}</p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[13.5px] text-black/55">
                        <Ic n="pin" size={14} />
                        {p.dest} · {p.courier}
                      </p>
                    </div>
                    {done ? <Badge tone="green">{lang === 'id' ? 'Siap kirim' : 'Ready'}</Badge> : <Badge tone="amber">{t.pcols[5]} {p.due}</Badge>}
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <Face k={p.picker} size={36} />
                    <span className="flex-1">
                      <span className="flex justify-between text-[13px]">
                        <span className="font-semibold">{p.pname}</span>
                        <span className="tabular-nums text-black/55">
                          {p.done}/{p.lines}
                        </span>
                      </span>
                      <span className="mt-1.5 block">
                        <Progress value={pct} color={done ? '#16a34a' : '#d4a106'} />
                      </span>
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={done}
                    onClick={() => {
                      setPicks((x) => x.map((y) => (y.id === p.id ? { ...y, done: Math.min(y.lines, y.done + 1) } : y)));
                      setToast(t.scanned);
                    }}
                    className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-bold disabled:bg-emerald-50 disabled:text-emerald-700"
                    style={done ? undefined : { background: T.accent, color: INK }}
                  >
                    <Ic n={done ? 'check' : 'scan'} size={17} />
                    {done ? (lang === 'id' ? 'Selesai dipick' : 'Picked') : t.scan}
                  </button>
                </Card>
              );
            })}
          </div>
        )}
      </SysShell>

      <Sheet open={!!sel} onClose={() => setSel(null)} title={t.stockCard}>
        {sel && (
          <div className="grid gap-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-black/5">
              <Pic k={sel.k} sizes="440px" max={1200} />
            </div>
            <div>
              <p className="text-[20px] font-bold">{sel.n[lang]}</p>
              <p className="font-mono text-[13px] text-black/50">
                {sel.sku} · {sel.client}
              </p>
            </div>
            <dl className="grid grid-cols-3 gap-2">
              {[
                [t.cols[3], `${sel.qty}`],
                [t.min, `${sel.min}`],
                [t.cols[2], sel.loc],
              ].map(([a, b]) => (
                <div key={a} className="rounded-xl bg-black/[0.03] p-3">
                  <dt className="text-[12px] text-black/50">{a}</dt>
                  <dd className="text-[17px] font-bold tabular-nums">{b}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-black/45">{t.move}</p>
              <ul className="mt-2 divide-y divide-black/[0.06] rounded-xl border border-black/[0.08]">
                {t.moves.map(([a, b, c]) => (
                  <li key={b} className="flex items-center justify-between px-3 py-2.5 text-[14px]">
                    <span>
                      <span className="block font-semibold">{a}</span>
                      <span className="font-mono text-[12px] text-black/45">{b}</span>
                    </span>
                    <span className={`font-bold tabular-nums ${c.startsWith('+') ? 'text-emerald-600' : 'text-black/70'}`}>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button type="button" onClick={() => setToast(t.print)} className="flex h-12 items-center justify-center gap-2 rounded-xl text-[15px] font-bold" style={{ background: T.accent, color: INK }}>
              <Ic n="qr" size={18} />
              {t.print}
            </button>
          </div>
        )}
      </Sheet>
      <Toast show={!!toast} accent="#d4a106">
        {toast}
      </Toast>
    </>
  );
}
