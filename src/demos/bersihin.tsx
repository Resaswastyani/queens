'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, rp, type PhotoKey } from '@/components/portfolio/kit';
import { AppBody, PhoneStage, PhoneToast, StatusBar, TabBar } from '@/components/portfolio/app-kit';
import { F } from './fonts';

/* Demo: aplikasi laundry antar jemput. Brand, outlet, dan harga ilustrasi. */

const ACC = '#1f6feb';
const BG = '#cfe5ff';
const INK = '#08305e';

type Svc = { id: string; n: { id: string; en: string }; unit: 'kg' | 'pcs'; p: number; k: PhotoKey; hrs: number };
const SVCS: Svc[] = [
  { id: 's1', n: { id: 'Cuci & setrika', en: 'Wash & iron' }, unit: 'kg', p: 9000, k: 'folded', hrs: 48 },
  { id: 's2', n: { id: 'Cuci kering lipat', en: 'Wash & fold' }, unit: 'kg', p: 7000, k: 'basket', hrs: 24 },
  { id: 's3', n: { id: 'Express 6 jam', en: '6-hour express' }, unit: 'kg', p: 15000, k: 'washers', hrs: 6 },
  { id: 's4', n: { id: 'Bed cover & selimut', en: 'Duvets & blankets' }, unit: 'pcs', p: 35000, k: 'bedroom', hrs: 72 },
];

const C = {
  id: {
    kicker: 'Aplikasi laundry · iOS & Android',
    title: (
      <>
        Cucian dijemput, <span style={{ color: ACC }}>kembali wangi.</span>
      </>
    ),
    lead: 'Pelanggan pesan jemput dari ponsel, kurir menimbang di depan pintu, dan status cucian bisa dipantau sampai diantar lagi.',
    points: ['Jadwal jemput dan antar pilihan sendiri', 'Timbangan digital dengan foto bukti', 'Status cucian langsung dari outlet', 'Langganan bulanan dengan kuota kg'],
    stores: '4,8 · 6 outlet di Bandung',
    screens: ['Beranda', 'Jemput', 'Pesanan', 'Langganan'],
    hi: 'Halo, Putri',
    active: 'Pesanan aktif',
    status: 'Sedang disetrika',
    ready: 'Diantar besok, 10.00 – 12.00',
    services: 'Layanan',
    per: '/',
    hours: 'jam',
    promoT: 'Gratis jemput & antar',
    promoS: 'untuk cucian di atas 5 kg',
    pickTitle: 'Jadwalkan jemput',
    service: 'Layanan',
    weight: 'Perkiraan berat',
    date: 'Hari jemput',
    slot: 'Jam jemput',
    addr: 'Alamat',
    addrV: 'Apartemen Gateway, Tower B lt. 11 no. 08, Cicadas',
    est: 'Perkiraan biaya',
    estNote: 'Biaya final mengikuti timbangan kurir',
    confirm: 'Pesan jemput',
    confirmed: 'Kurir dijadwalkan. Kamu akan dapat notifikasi saat kurir berangkat',
    days: ['Hari ini', 'Besok', 'Rab 23'],
    order: 'Pesanan #BRS-20931',
    steps: [
      ['Dijemput kurir', 'Sen 21 Des · 08.12', 'Ditimbang 6,4 kg'],
      ['Dicuci', 'Sen 21 Des · 10.40', 'Deterjen hipoalergenik'],
      ['Disetrika & dilipat', 'Sedang berjalan', 'Outlet Dago'],
      ['Diantar', 'Sel 22 Des · 10.00 – 12.00', ''],
    ],
    proof: 'Foto timbangan',
    items: 'Rincian',
    total: 'Total',
    paid: 'Lunas · QRIS',
    plans: 'Paket langganan',
    plansSub: 'Hemat sampai 25% dibanding harga satuan',
    pl: [
      ['Lajang', '20 kg / bulan', 149000, false],
      ['Keluarga', '45 kg / bulan', 299000, true],
      ['Kos & usaha', '100 kg / bulan', 590000, false],
    ] as [string, string, number, boolean][],
    choose: 'Pilih paket',
    chosen: 'Paket aktif mulai hari ini',
    month: '/bln',
    best: 'Paling hemat',
  },
  en: {
    kicker: 'Laundry app · iOS & Android',
    title: (
      <>
        Laundry picked up, <span style={{ color: ACC }}>back fresh.</span>
      </>
    ),
    lead: 'Customers book a pickup on their phone, the courier weighs at the door, and the laundry status can be followed until it comes back.',
    points: ['Choose your own pickup and delivery slot', 'Digital scale with photo proof', 'Live laundry status from the outlet', 'Monthly plans with a kg allowance'],
    stores: '4.8 · 6 outlets in Bandung',
    screens: ['Home', 'Pickup', 'Orders', 'Plans'],
    hi: 'Hi, Putri',
    active: 'Active order',
    status: 'Being ironed',
    ready: 'Delivered tomorrow, 10:00 – 12:00',
    services: 'Services',
    per: '/',
    hours: 'h',
    promoT: 'Free pickup & delivery',
    promoS: 'for loads over 5 kg',
    pickTitle: 'Schedule a pickup',
    service: 'Service',
    weight: 'Estimated weight',
    date: 'Pickup day',
    slot: 'Pickup time',
    addr: 'Address',
    addrV: 'Gateway Apartment, Tower B fl. 11 no. 08, Cicadas',
    est: 'Estimated cost',
    estNote: 'Final cost follows the courier’s scale',
    confirm: 'Book pickup',
    confirmed: 'Courier scheduled. You will be notified when they head out',
    days: ['Today', 'Tomorrow', 'Wed 23'],
    order: 'Order #BRS-20931',
    steps: [
      ['Picked up', 'Mon 21 Dec · 08:12', 'Weighed 6.4 kg'],
      ['Washed', 'Mon 21 Dec · 10:40', 'Hypoallergenic detergent'],
      ['Ironed & folded', 'In progress', 'Dago outlet'],
      ['Delivered', 'Tue 22 Dec · 10:00 – 12:00', ''],
    ],
    proof: 'Scale photo',
    items: 'Details',
    total: 'Total',
    paid: 'Paid · QRIS',
    plans: 'Monthly plans',
    plansSub: 'Save up to 25% compared with pay-per-kg',
    pl: [
      ['Single', '20 kg / month', 149000, false],
      ['Family', '45 kg / month', 299000, true],
      ['Boarding & business', '100 kg / month', 590000, false],
    ] as [string, string, number, boolean][],
    choose: 'Choose plan',
    chosen: 'Plan active from today',
    month: '/mo',
    best: 'Best value',
  },
};

const SLOTS = ['08.00', '10.00', '13.00', '15.00', '18.00'];

export default function Bersihin() {
  const { lang } = useLang();
  const t = C[lang];
  const [scr, setScr] = useState('home');
  const [svc, setSvc] = useState('s1');
  const [kg, setKg] = useState(6);
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState('10.00');
  const [plan, setPlan] = useState(1);
  const [toast, setToast] = useState<string | null>(null);
  const ids = ['home', 'pickup', 'orders', 'plans'];
  const screens = t.screens.map((label, i) => ({ id: ids[i], label, icon: ['home', 'truck', 'file', 'star'][i] }));
  const s = SVCS.find((x) => x.id === svc)!;
  const est = s.p * kg;

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <PhoneStage
      bg={BG}
      ink={INK}
      accent={ACC}
      font={F.nunito}
      brand="Bersih.in"
      logo={
        <span className="grid h-11 w-11 place-items-center rounded-2xl text-white" style={{ background: ACC }}>
          <Ic n="drop" size={22} stroke={2.2} />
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
      <PhoneToast show={!!toast} accent="#cfe5ff">
        {toast}
      </PhoneToast>
      <AppBody id={scr} className="bg-[#f4f8ff]">
        <div style={{ fontFamily: F.nunito }}>
          {scr === 'home' && (
            <div className="px-5 pb-6">
              <div className="flex items-center justify-between pt-1">
                <p className="text-[24px] font-extrabold tracking-[-0.01em]">{t.hi}</p>
                <Face k="pPutri" size={40} />
              </div>
              <button type="button" onClick={() => setScr('orders')} className="mt-4 w-full overflow-hidden rounded-[24px] text-left text-white" style={{ background: ACC }}>
                <div className="flex items-center gap-3 p-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20">
                    <Ic n="shirt" size={24} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[12px] font-semibold opacity-75">{t.active} · #BRS-20931</span>
                    <span className="block text-[17px] font-extrabold">{t.status}</span>
                    <span className="text-[12.5px] opacity-80">{t.ready}</span>
                  </span>
                  <Ic n="chevR" size={18} />
                </div>
                <div className="flex gap-1 px-4 pb-4">
                  {[1, 1, 0.6, 0].map((v, i) => (
                    <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
                      <span className="block h-full rounded-full bg-white" style={{ width: `${v * 100}%` }} />
                    </span>
                  ))}
                </div>
              </button>
              <p className="mt-5 text-[17px] font-extrabold">{t.services}</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {SVCS.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => {
                      setSvc(x.id);
                      setScr('pickup');
                    }}
                    className="overflow-hidden rounded-[20px] bg-white text-left shadow-sm"
                  >
                    <span className="relative block aspect-[4/3]">
                      <Pic k={x.k} sizes="180px" max={480} />
                      <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[10.5px] font-bold" style={{ color: ACC }}>
                        {x.hrs} {t.hours}
                      </span>
                    </span>
                    <span className="block p-2.5">
                      <span className="block text-[13.5px] font-bold leading-tight">{x.n[lang]}</span>
                      <span className="mt-0.5 block text-[12.5px] font-semibold" style={{ color: ACC }}>
                        {rp(x.p)}
                        {t.per}
                        {x.unit}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-[20px] bg-white p-3.5 shadow-sm">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#e6f0ff]" style={{ color: ACC }}>
                  <Ic n="truck" size={20} />
                </span>
                <span>
                  <span className="block text-[14px] font-extrabold">{t.promoT}</span>
                  <span className="text-[12.5px] text-black/50">{t.promoS}</span>
                </span>
              </div>
            </div>
          )}

          {scr === 'pickup' && (
            <div className="px-5 pb-6">
              <p className="text-[24px] font-extrabold">{t.pickTitle}</p>
              <p className="mt-4 text-[12.5px] font-bold uppercase tracking-[0.08em] text-black/45">{t.service}</p>
              <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto">
                {SVCS.map((x) => (
                  <button key={x.id} type="button" onClick={() => setSvc(x.id)} className={`shrink-0 rounded-2xl px-3.5 py-2.5 text-[13px] font-bold ${svc === x.id ? 'text-white' : 'bg-white'}`} style={svc === x.id ? { background: ACC } : undefined}>
                    {x.n[lang]}
                  </button>
                ))}
              </div>
              <div className="mt-4 rounded-[20px] bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-black/45">{t.weight}</span>
                  <span className="flex items-center gap-3">
                    <button type="button" onClick={() => setKg((k) => Math.max(1, k - 1))} className="grid h-8 w-8 place-items-center rounded-full bg-[#e6f0ff]" aria-label="-">
                      <Ic n="minus" size={15} />
                    </button>
                    <span className="w-14 text-center text-[20px] font-extrabold tabular-nums">
                      {kg} {s.unit}
                    </span>
                    <button type="button" onClick={() => setKg((k) => Math.min(30, k + 1))} className="grid h-8 w-8 place-items-center rounded-full text-white" style={{ background: ACC }} aria-label="+">
                      <Ic n="plus" size={15} />
                    </button>
                  </span>
                </div>
              </div>
              <p className="mt-4 text-[12.5px] font-bold uppercase tracking-[0.08em] text-black/45">{t.date}</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {t.days.map((d, i) => (
                  <button key={d} type="button" onClick={() => setDay(i)} className={`h-11 rounded-2xl text-[13.5px] font-bold ${day === i ? 'text-white' : 'bg-white'}`} style={day === i ? { background: INK } : undefined}>
                    {d}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[12.5px] font-bold uppercase tracking-[0.08em] text-black/45">{t.slot}</p>
              <div className="mt-2 grid grid-cols-5 gap-1.5">
                {SLOTS.map((x, i) => {
                  const off = day === 0 && i < 2;
                  return (
                    <button key={x} type="button" disabled={off} onClick={() => setSlot(x)} className={`h-10 rounded-xl text-[12.5px] font-bold tabular-nums ${off ? 'text-black/25 line-through' : slot === x ? 'text-white' : 'bg-white'}`} style={!off && slot === x ? { background: ACC } : undefined}>
                      {x}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex items-start gap-3 rounded-[20px] bg-white p-3.5 shadow-sm">
                <Ic n="pin" size={18} className="mt-0.5 shrink-0" style={{ color: ACC }} />
                <span>
                  <span className="block text-[12px] font-bold uppercase tracking-[0.08em] text-black/45">{t.addr}</span>
                  <span className="text-[13.5px] font-semibold">{t.addrV}</span>
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <span>
                  <span className="block text-[12.5px] text-black/50">{t.est}</span>
                  <span className="text-[24px] font-extrabold tabular-nums">{rp(est)}</span>
                </span>
                <span className="max-w-[130px] text-right text-[11.5px] text-black/45">{t.estNote}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setToast(t.confirmed);
                  setScr('orders');
                }}
                className="mt-3 h-13 w-full rounded-2xl py-3.5 text-[15px] font-extrabold text-white"
                style={{ background: ACC }}
              >
                {t.confirm} · {t.days[day]}, {slot}
              </button>
            </div>
          )}

          {scr === 'orders' && (
            <div className="px-5 pb-6">
              <p className="text-[13px] font-semibold text-black/50">{t.order}</p>
              <p className="text-[24px] font-extrabold">{t.status}</p>
              <ol className="mt-4 grid gap-0">
                {t.steps.map(([a, b, c], i) => {
                  const done = i < 2;
                  const now = i === 2;
                  return (
                    <li key={a} className="relative flex gap-3 pb-5 last:pb-0">
                      {i < t.steps.length - 1 && <span className={`absolute left-[15px] top-8 h-[calc(100%-28px)] w-[2px] ${done ? '' : 'bg-black/10'}`} style={done ? { background: ACC } : undefined} />}
                      <span className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full ${done || now ? 'text-white' : 'bg-black/[0.06] text-black/35'}`} style={done || now ? { background: ACC } : undefined}>
                        {done ? <Ic n="check" size={15} stroke={3} /> : now ? <span className="demo-pulse h-2.5 w-2.5 rounded-full bg-white" /> : <span className="text-[12px] font-bold">{i + 1}</span>}
                      </span>
                      <span className="pt-0.5">
                        <span className={`block text-[15px] font-extrabold ${!done && !now ? 'text-black/40' : ''}`}>{a}</span>
                        <span className="block text-[12.5px] text-black/50">{b}</span>
                        {c && <span className="mt-0.5 block text-[12.5px] font-semibold" style={{ color: ACC }}>{c}</span>}
                      </span>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-black/45">{t.proof}</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(['basket', 'folded'] as PhotoKey[]).map((k) => (
                  <div key={k} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Pic k={k} sizes="170px" max={480} />
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-[20px] bg-white p-4 shadow-sm">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-black/45">{t.items}</p>
                <p className="mt-2 flex justify-between text-[14px]">
                  {SVCS[0].n[lang]} · 6,4 kg
                  <span className="font-bold tabular-nums">{rp(57600)}</span>
                </p>
                <p className="mt-1 flex justify-between text-[14px]">
                  {lang === 'id' ? 'Pewangi premium' : 'Premium fragrance'}
                  <span className="font-bold tabular-nums">{rp(5000)}</span>
                </p>
                <p className="mt-3 flex justify-between border-t border-dashed border-black/15 pt-3 text-[16px] font-extrabold">
                  {t.total}
                  <span className="tabular-nums">{rp(62600)}</span>
                </p>
                <p className="mt-1 text-right text-[12px] font-bold text-emerald-600">{t.paid}</p>
              </div>
            </div>
          )}

          {scr === 'plans' && (
            <div className="px-5 pb-6">
              <p className="text-[24px] font-extrabold">{t.plans}</p>
              <p className="text-[13.5px] text-black/55">{t.plansSub}</p>
              <ul className="mt-4 grid gap-3">
                {t.pl.map(([n, q, p, best], i) => (
                  <li key={n}>
                    <button type="button" onClick={() => setPlan(i)} className={`relative w-full rounded-[22px] p-4 text-left transition-colors ${plan === i ? 'text-white' : 'bg-white shadow-sm'}`} style={plan === i ? { background: INK } : undefined}>
                      {best && (
                        <span className="absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white" style={{ background: ACC }}>
                          {t.best}
                        </span>
                      )}
                      <span className="block text-[17px] font-extrabold">{n}</span>
                      <span className={`text-[13px] ${plan === i ? 'text-white/70' : 'text-black/50'}`}>{q}</span>
                      <span className="mt-3 flex items-baseline gap-1">
                        <span className="text-[26px] font-extrabold tabular-nums">{rp(p)}</span>
                        <span className={`text-[13px] ${plan === i ? 'text-white/60' : 'text-black/45'}`}>{t.month}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="relative mt-4 h-28 overflow-hidden rounded-[22px]">
                <Pic k="washers" sizes="370px" max={800} />
              </div>
              <button type="button" onClick={() => setToast(t.chosen)} className="mt-4 h-13 w-full rounded-2xl py-3.5 text-[15px] font-extrabold text-white" style={{ background: ACC }}>
                {t.choose} · {t.pl[plan][0]}
              </button>
            </div>
          )}
        </div>
      </AppBody>
      <TabBar items={screens} active={scr} onChange={setScr} accent={ACC} />
    </PhoneStage>
  );
}
