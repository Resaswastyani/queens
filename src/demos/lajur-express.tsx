'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, type PhotoKey } from '@/components/portfolio/kit';
import { Badge, Bars, Btn, Card, DataTable, Kpi, Progress, Sheet, SysShell, Tabs, Toast, useToast, type Theme } from '@/components/portfolio/system-kit';

/* Demo: sistem armada dan pengiriman kurir. Perusahaan, pengemudi, dan resi ilustrasi. Peta: OpenStreetMap. */

const T: Theme = { accent: '#f97316', side: '#101418', sideInk: '#e9f0f5', bg: '#f3f4f6' };

// area peta: Jabodetabek
const BOX = { w: 106.66, e: 107.06, s: -6.42, n: -6.1 };
const MAP_SRC = `https://www.openstreetmap.org/export/embed.html?bbox=${BOX.w}%2C${BOX.s}%2C${BOX.e}%2C${BOX.n}&layer=mapnik`;

type VStatus = 'move' | 'stop' | 'idle' | 'late';
type Veh = { plate: string; type: string; driver: string; face: PhotoKey; lon: number; lat: number; st: VStatus; load: number; stops: [number, number]; eta: string; area: string };
const VEH: Veh[] = [
  { plate: 'B 9481 KXT', type: 'CDE Box', driver: 'Bagus Hartanto', face: 'pBagus', lon: 106.82, lat: -6.22, st: 'move', load: 78, stops: [7, 12], eta: '14.20', area: 'Jakarta Selatan' },
  { plate: 'B 9127 PRX', type: 'Blind van', driver: 'Fajar Ramadhan', face: 'pFajar', lon: 106.9, lat: -6.17, st: 'stop', load: 52, stops: [4, 9], eta: '15.05', area: 'Jakarta Timur' },
  { plate: 'B 9910 KDA', type: 'CDD Box', driver: 'Yoga Prasetyo', face: 'pYoga', lon: 107.0, lat: -6.27, st: 'move', load: 91, stops: [3, 6], eta: '13.40', area: 'Bekasi' },
  { plate: 'F 8803 LJ', type: 'Blind van', driver: 'Reza Mahendra', face: 'pReza', lon: 106.79, lat: -6.37, st: 'late', load: 64, stops: [5, 11], eta: '16.30', area: 'Depok' },
  { plate: 'B 9044 TRK', type: 'Motor box', driver: 'Andi Wirawan', face: 'pAndi', lon: 106.72, lat: -6.2, st: 'move', load: 40, stops: [14, 20], eta: '12.55', area: 'Tangerang' },
  { plate: 'B 9375 UAX', type: 'CDE Box', driver: 'Dimas Saputra', face: 'pDimas', lon: 106.86, lat: -6.13, st: 'idle', load: 0, stops: [0, 0], eta: '—', area: 'Hub Cakung' },
];

type ShipSt = 'pickup' | 'transit' | 'out' | 'delivered' | 'failed';
type Ship = { awb: string; to: string; city: string; svc: string; st: ShipSt; plate: string; w: number };
const SHIPS: Ship[] = [
  { awb: 'LJR2612210047', to: 'Citra Maharani', city: 'Kebayoran Baru', svc: 'Same day', st: 'out', plate: 'B 9481 KXT', w: 2.4 },
  { awb: 'LJR2612210052', to: 'PT Nusa Agro', city: 'Cakung', svc: 'Reguler', st: 'transit', plate: 'B 9127 PRX', w: 48 },
  { awb: 'LJR2612210061', to: 'Dewi Kartika', city: 'Bekasi Barat', svc: 'Next day', st: 'delivered', plate: 'B 9910 KDA', w: 1.1 },
  { awb: 'LJR2612210066', to: 'Toko Sinar Jaya', city: 'Margonda', svc: 'Reguler', st: 'failed', plate: 'F 8803 LJ', w: 12.5 },
  { awb: 'LJR2612210071', to: 'Raka Aditya', city: 'BSD', svc: 'Same day', st: 'out', plate: 'B 9044 TRK', w: 0.8 },
  { awb: 'LJR2612210078', to: 'Kalang Supply', city: 'Kemang', svc: 'Pickup', st: 'pickup', plate: 'B 9481 KXT', w: 15 },
];

const C = {
  id: {
    nav: ['Peta armada', 'Pengiriman', 'Pengemudi', 'Rute', 'Perawatan', 'BBM', 'Laporan'],
    titles: ['Peta armada langsung', 'Pengiriman hari ini', 'Pengemudi'],
    sub: 'Senin, 21 Des 2026 · posisi GPS diperbarui setiap 15 detik',
    search: 'Cari resi, plat nomor, atau pengemudi',
    kpi: ['Kendaraan aktif', 'Paket terkirim', 'Tepat waktu', 'Biaya BBM / km'],
    vst: { move: 'Berjalan', stop: 'Berhenti', idle: 'Di hub', late: 'Terlambat' },
    stops: 'titik',
    load: 'Muatan',
    eta: 'Selesai',
    assign: 'Tugaskan rute',
    assigned: 'Rute baru dikirim ke aplikasi pengemudi',
    sst: { pickup: 'Penjemputan', transit: 'Transit hub', out: 'Diantar', delivered: 'Terkirim', failed: 'Gagal kirim' },
    cols: ['Resi', 'Penerima', 'Layanan', 'Kendaraan', 'Berat', 'Status'],
    all: 'Semua',
    track: 'Lacak paket',
    timeline: [
      ['Paket diterima di hub Cakung', '06.12'],
      ['Disortir ke rute Jakarta Selatan', '06.48'],
      ['Dibawa kurir', '08.05'],
      ['Menuju alamat penerima', '13.31'],
    ],
    pod: 'Bukti terima akan muncul setelah paket diserahkan.',
    call: 'Hubungi pengemudi',
    trips: 'perjalanan bulan ini',
    rating: 'rating',
    ontime: 'tepat waktu',
    weekly: 'Paket terkirim per hari',
    mapNote: 'Peta © kontributor OpenStreetMap',
  },
  en: {
    nav: ['Fleet map', 'Shipments', 'Drivers', 'Routes', 'Maintenance', 'Fuel', 'Reports'],
    titles: ['Live fleet map', 'Today’s shipments', 'Drivers'],
    sub: 'Monday, 21 Dec 2026 · GPS positions refresh every 15 seconds',
    search: 'Search waybill, plate number, or driver',
    kpi: ['Active vehicles', 'Parcels delivered', 'On time', 'Fuel cost / km'],
    vst: { move: 'Moving', stop: 'Stopped', idle: 'At hub', late: 'Delayed' },
    stops: 'stops',
    load: 'Load',
    eta: 'Finish',
    assign: 'Assign route',
    assigned: 'New route sent to the driver app',
    sst: { pickup: 'Pickup', transit: 'Hub transit', out: 'Out for delivery', delivered: 'Delivered', failed: 'Failed' },
    cols: ['Waybill', 'Recipient', 'Service', 'Vehicle', 'Weight', 'Status'],
    all: 'All',
    track: 'Track parcel',
    timeline: [
      ['Parcel received at Cakung hub', '06:12'],
      ['Sorted to the South Jakarta route', '06:48'],
      ['Picked up by courier', '08:05'],
      ['On the way to the recipient', '13:31'],
    ],
    pod: 'Proof of delivery appears once the parcel is handed over.',
    call: 'Call driver',
    trips: 'trips this month',
    rating: 'rating',
    ontime: 'on time',
    weekly: 'Parcels delivered per day',
    mapNote: 'Map © OpenStreetMap contributors',
  },
};

const VTONE: Record<VStatus, string> = { move: 'green', stop: 'amber', idle: 'gray', late: 'red' };
const VCOL: Record<VStatus, string> = { move: '#16a34a', stop: '#f59e0b', idle: '#71717a', late: '#e11d48' };
const STONE: Record<ShipSt, string> = { pickup: 'violet', transit: 'blue', out: 'amber', delivered: 'green', failed: 'red' };

/** Proyeksi Web Mercator yang sama dengan Leaflet di peta embed OSM, supaya penanda pas di atas jalan. */
function useProjector(ref: React.RefObject<HTMLDivElement | null>) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  const my = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  const spanX = (BOX.e - BOX.w) / 360;
  const spanY = (my(BOX.n) - my(BOX.s)) / (2 * Math.PI);
  let z = 0;
  for (let k = 0; k <= 18; k++) if (256 * 2 ** k * spanX <= size.w && 256 * 2 ** k * spanY <= size.h) z = k;
  const scale = 256 * 2 ** z;
  const cx = (BOX.w + BOX.e) / 2;
  const cy = (my(BOX.n) + my(BOX.s)) / 2;
  return {
    ready: size.w > 0,
    at: (lon: number, lat: number) => ({ left: size.w / 2 + ((lon - cx) / 360) * scale, top: size.h / 2 - ((my(lat) - cy) / (2 * Math.PI)) * scale }),
  };
}

export default function LajurExpress() {
  const { lang } = useLang();
  const t = C[lang];
  const [view, setView] = useState('map');
  const [sel, setSel] = useState(0);
  const [ship, setShip] = useState<Ship | null>(null);
  const [f, setF] = useState<'all' | ShipSt>('all');
  const [tick, setTick] = useState(0);
  const [toast, setToast] = useToast();
  const mapRef = useRef<HTMLDivElement>(null);
  const proj = useProjector(mapRef);
  const views = ['map', 'ship', 'drivers'];
  const vi = Math.max(0, views.indexOf(view));

  // gerakan kecil supaya peta terasa hidup
  useEffect(() => {
    const id = setInterval(() => setTick((x) => x + 1), 2000);
    return () => clearInterval(id);
  }, []);
  const pos = (v: Veh, i: number) => (v.st === 'move' ? { lon: v.lon + Math.sin((tick + i) / 3) * 0.006, lat: v.lat + Math.cos((tick + i) / 4) * 0.004 } : { lon: v.lon, lat: v.lat });
  const v = VEH[sel];

  return (
    <>
      <SysShell
        brand="Lajur Express"
        brandIcon="truck"
        theme={T}
        nav={t.nav.map((label, i) => ({ id: views[i] ?? `x${i}`, label, icon: ['route', 'box', 'users', 'pin', 'gear', 'drop', 'chart'][i], badge: i === 1 ? SHIPS.filter((s) => s.st === 'failed').length : undefined }))}
        active={view}
        onNav={(id) => views.includes(id) && setView(id)}
        user={{ name: 'Maya Anggraini', role: lang === 'id' ? 'Dispatcher' : 'Dispatcher', face: 'pMaya' }}
        title={t.titles[vi]}
        subtitle={t.sub}
        search={t.search}
        actions={
          <Btn accent={T.accent} primary icon="route" onClick={() => setToast(t.assigned)}>
            {t.assign}
          </Btn>
        }
      >
        {view === 'map' && (
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
              <Kpi label={t.kpi[0]} value="42 / 48" icon="truck" accent={T.accent} note={lang === 'id' ? '6 di hub' : '6 at hub'} />
              <Kpi label={t.kpi[1]} value="3.918" delta="9,2%" icon="box" accent="#16a34a" />
              <Kpi label={t.kpi[2]} value="96,1%" delta="1,4%" icon="clock" accent="#0ea5e9" />
              <Kpi label={t.kpi[3]} value="Rp 1.840" delta="3%" up={false} icon="drop" accent="#7c3aed" note={lang === 'id' ? 'naik dari minggu lalu' : 'up from last week'} />
            </div>
            <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
              <Card pad={false} className="overflow-hidden">
                <div ref={mapRef} className="relative aspect-[4/5] w-full overflow-hidden bg-[#e8e4da] sm:aspect-[16/11]">
                  <iframe title="OpenStreetMap" src={MAP_SRC} loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full border-0" />
                  {proj.ready &&
                    VEH.map((x, i) => {
                      const p = pos(x, i);
                      const at = proj.at(p.lon, p.lat);
                      return (
                        <button
                          key={x.plate}
                          type="button"
                          onClick={() => setSel(i)}
                          className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-[2000ms] ease-linear"
                          style={{ left: at.left, top: at.top, zIndex: sel === i ? 5 : 1 }}
                          aria-label={x.plate}
                        >
                          <span className={`flex items-center gap-1.5 rounded-full py-1 pl-1 pr-2.5 text-[12px] font-bold text-white shadow-lg ${sel === i ? 'scale-110' : ''}`} style={{ background: sel === i ? '#101418' : VCOL[x.st] }}>
                            <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20">
                              <Ic n="truck" size={13} stroke={2.2} />
                            </span>
                            <span className="hidden sm:inline">{x.plate}</span>
                          </span>
                        </button>
                      );
                    })}
                  <span className="absolute bottom-2 right-2 rounded bg-white/85 px-1.5 py-0.5 text-[10.5px] text-black/60">{t.mapNote}</span>
                </div>
              </Card>
              <Card pad={false}>
                <div className="flex items-center gap-4 border-b border-black/[0.06] p-5">
                  <Face k={v.face} size={52} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[17px] font-bold">{v.driver}</p>
                    <p className="text-[13px] text-black/50">
                      {v.plate} · {v.type}
                    </p>
                  </div>
                  <Badge tone={VTONE[v.st]}>{t.vst[v.st]}</Badge>
                </div>
                <div className="grid grid-cols-3 gap-px bg-black/[0.06]">
                  {[
                    [t.stops, `${v.stops[0]}/${v.stops[1]}`],
                    [t.load, `${v.load}%`],
                    [t.eta, v.eta],
                  ].map(([a, b]) => (
                    <div key={a} className="bg-white px-4 py-3">
                      <p className="text-[12px] capitalize text-black/45">{a}</p>
                      <p className="text-[18px] font-bold tabular-nums">{b}</p>
                    </div>
                  ))}
                </div>
                <ul className="max-h-[340px] divide-y divide-black/[0.05] overflow-y-auto">
                  {VEH.map((x, i) => (
                    <li key={x.plate}>
                      <button type="button" onClick={() => setSel(i)} className={`flex w-full items-center gap-3 px-5 py-3 text-left ${sel === i ? 'bg-orange-50' : 'hover:bg-black/[0.02]'}`}>
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: VCOL[x.st] }} />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[14px] font-semibold">{x.plate}</span>
                          <span className="block truncate text-[12.5px] text-black/50">
                            {x.driver} · {x.area}
                          </span>
                        </span>
                        <span className="w-16">
                          <Progress value={x.stops[1] ? (x.stops[0] / x.stops[1]) * 100 : 0} color={VCOL[x.st]} h={5} />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        )}

        {view === 'ship' && (
          <Card pad={false}>
            <div className="px-5 pb-3 pt-5">
              <Tabs accent={T.accent} value={f} onChange={setF} items={[{ id: 'all' as const, label: t.all }, ...(Object.keys(t.sst) as ShipSt[]).map((s) => ({ id: s, label: t.sst[s] }))]} />
            </div>
            <DataTable
              rows={SHIPS.filter((s) => f === 'all' || s.st === f)}
              keyOf={(s) => s.awb}
              onRow={setShip}
              title={(s) => <span className="font-mono text-[13.5px] font-bold">{s.awb}</span>}
              cols={[
                { h: t.cols[0], hideSm: true, r: (s) => <span className="font-mono text-[13px] font-bold">{s.awb}</span> },
                {
                  h: t.cols[1],
                  r: (s) => (
                    <span>
                      <span className="block font-semibold">{s.to}</span>
                      <span className="text-[12px] text-black/45">{s.city}</span>
                    </span>
                  ),
                },
                { h: t.cols[2], r: (s) => s.svc },
                { h: t.cols[3], r: (s) => <span className="text-black/65">{s.plate}</span> },
                { h: t.cols[4], r: (s) => `${s.w.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')} kg` },
                { h: t.cols[5], r: (s) => <Badge tone={STONE[s.st]}>{t.sst[s.st]}</Badge> },
              ]}
            />
          </Card>
        )}

        {view === 'drivers' && (
          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {VEH.map((x, i) => (
                <Card key={x.plate} pad={false} className="overflow-hidden">
                  <div className="relative h-36">
                    <Pic k={i % 2 ? 'truckRoad' : 'parcel'} sizes="(max-width: 640px) 92vw, 30vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <span className="absolute bottom-3 left-3 flex items-center gap-2 text-white">
                      <Face k={x.face} size={40} className="ring-2 ring-white" />
                      <span>
                        <span className="block text-[15px] font-bold">{x.driver}</span>
                        <span className="text-[12px] opacity-80">{x.plate}</span>
                      </span>
                    </span>
                  </div>
                  <dl className="grid grid-cols-3 p-4 text-center">
                    {[
                      [String(118 - i * 9), t.trips],
                      [(4.9 - i * 0.05).toFixed(2), t.rating],
                      [`${97 - i}%`, t.ontime],
                    ].map(([a, b]) => (
                      <div key={b}>
                        <dt className="text-[19px] font-bold tabular-nums">{a}</dt>
                        <dd className="text-[11.5px] leading-tight text-black/45">{b}</dd>
                      </div>
                    ))}
                  </dl>
                </Card>
              ))}
            </div>
            <Card title={t.weekly}>
              <Bars data={[3120, 3480, 3305, 3650, 3890, 2410, 3918]} labels={lang === 'id' ? ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} color={T.accent} highlight={6} h={160} fmt={(n) => n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')} />
            </Card>
          </div>
        )}
      </SysShell>

      <Sheet open={!!ship} onClose={() => setShip(null)} title={t.track}>
        {ship && (
          <div className="grid gap-5">
            <div className="rounded-2xl bg-[#101418] p-5 text-white">
              <p className="font-mono text-[15px] font-bold">{ship.awb}</p>
              <p className="mt-1 text-[14px] text-white/60">
                {ship.svc} · {ship.w} kg
              </p>
              <p className="mt-4 text-[20px] font-bold">{ship.to}</p>
              <p className="text-[14px] text-white/60">{ship.city}</p>
              <div className="mt-4">
                <Badge tone={STONE[ship.st]}>{t.sst[ship.st]}</Badge>
              </div>
            </div>
            <ol className="grid gap-4 border-l-2 border-black/[0.08] pl-5">
              {t.timeline.map(([a, b], i) => (
                <li key={a} className="relative">
                  <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full ring-4 ring-white" style={{ background: i === t.timeline.length - 1 ? T.accent : '#a1a1aa' }} />
                  <p className="text-[14.5px] font-semibold">{a}</p>
                  <p className="text-[12.5px] text-black/45">{b}</p>
                </li>
              ))}
            </ol>
            <p className="rounded-xl bg-black/[0.03] p-3 text-[13.5px] text-black/60">{t.pod}</p>
            <button type="button" onClick={() => setToast(t.call)} className="flex h-12 items-center justify-center gap-2 rounded-xl text-[15px] font-semibold text-white" style={{ background: T.accent }}>
              <Ic n="phone" size={17} />
              {t.call}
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
