import Image from 'next/image';

/*
 * Tampilan layar contoh di dalam perangkat. Semua ukuran memakai cqw
 * (persen lebar layar perangkat), jadi skala tetap pas di semua ukuran.
 * Nama brand di sini hanya ilustrasi.
 */

function Bar({ url, dark = false }: { url: string; dark?: boolean }) {
  return (
    <div className={`flex h-[3cqw] shrink-0 items-center gap-[0.6cqw] px-[1.4cqw] ${dark ? 'bg-[#0f1411]' : 'bg-[#eceee8]'}`}>
      <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#ff5f57]" />
      <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#febc2e]" />
      <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#28c840]" />
      <span
        className={`mx-auto flex h-[1.8cqw] w-[34cqw] items-center justify-center rounded-[0.6cqw] text-[0.9cqw] ${
          dark ? 'bg-white/10 text-white/60' : 'bg-white text-black/45'
        }`}
      >
        {url}
      </span>
      <span className="w-[3cqw]" />
    </div>
  );
}

function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div className={`flex h-[12cqw] shrink-0 items-center justify-between px-[7cqw] pt-[2cqw] text-[3.4cqw] font-semibold ${light ? 'text-white' : 'text-black'}`}>
      <span>9:41</span>
      <span className="flex items-center gap-[1.2cqw]">
        <span className="flex items-end gap-[0.5cqw]">
          {[1.4, 2, 2.6, 3.2].map((h) => (
            <span key={h} className="w-[0.8cqw] rounded-[0.3cqw] bg-current" style={{ height: `${h}cqw` }} />
          ))}
        </span>
        <span className="h-[2.8cqw] w-[5.6cqw] rounded-[0.9cqw] border-[0.4cqw] border-current p-[0.35cqw]">
          <span className="block h-full w-[70%] rounded-[0.3cqw] bg-current" />
        </span>
      </span>
    </div>
  );
}

/* ---------- foto nyata (Unsplash, bebas dipakai komersial) ---------- */
const PHOTOS = {
  latte: '1541167760496-1628856ab772',
  coffeeCheers: '1495474472287-4d71bcdd2085',
  house: '1600585154340-be6161a56a0c',
  tower: '1486406146926-c627a92ad1ab',
  plans: '1503387762-592deb58ef4e',
  kitchen: '1507089947368-19c1da9775ae',
  interior: '1600607687939-ce8a6c25118c',
  livingRoom: '1618221195710-dd6b41faaea6',
  lamp: '1513506003901-1e6a229e2d15',
  sofa: '1555041469-a586c61ea9bc',
  chair: '1592078615290-033ee584e267',
  pillow: '1584100936595-c0654b55a2e2',
} as const;

function Photo({ name, className = '', sizes = '40vw', alt = '' }: { name: keyof typeof PHOTOS; className?: string; sizes?: string; alt?: string }) {
  return (
    <Image
      src={`https://images.unsplash.com/photo-${PHOTOS[name]}?auto=format&fit=crop&w=1200&q=75`}
      alt={alt}
      fill
      sizes={sizes}
      className={`object-cover ${className}`}
    />
  );
}

const PRODUCTS: { name: string; price: string; photo: keyof typeof PHOTOS }[] = [
  { name: 'Lampu Gantung Nordik', price: 'Rp 389.000', photo: 'lamp' },
  { name: 'Sofa Velvet Hijau', price: 'Rp 4.590.000', photo: 'sofa' },
  { name: 'Kursi Scandi Hitam', price: 'Rp 459.000', photo: 'chair' },
  { name: 'Bantal Bulu Angsa', price: 'Rp 189.000', photo: 'pillow' },
];

/* ---------- Landing page ---------- */
export function LandingDesktop() {
  return (
    <div className="flex h-full flex-col bg-[#f7f1e6] text-[#2b1d12]">
      <Bar url="seduh.id" />
      <div className="flex items-center justify-between px-[4cqw] py-[2cqw]">
        <span className="text-[1.6cqw] font-extrabold tracking-tight">
          seduh<span className="text-[#c46a2b]">.</span>
        </span>
        <div className="flex gap-[2.4cqw] text-[0.95cqw] text-[#2b1d12]/65">
          <span>Menu</span>
          <span>Cerita</span>
          <span>Lokasi</span>
        </div>
        <span className="rounded-full bg-[#2b1d12] px-[1.6cqw] py-[0.7cqw] text-[0.95cqw] font-semibold text-[#f7f1e6]">Pesan</span>
      </div>
      <div className="grid flex-1 grid-cols-[1.15fr_1fr] items-center gap-[3cqw] px-[4cqw] pb-[3.4cqw]">
        <div>
          <span className="inline-block rounded-full bg-[#c46a2b]/15 px-[1.2cqw] py-[0.5cqw] text-[0.85cqw] font-bold text-[#c46a2b]">Diskon 20% minggu ini</span>
          <p className="mt-[1.6cqw] text-[4.4cqw] font-extrabold leading-[0.98] tracking-[-0.04em]">
            Kopi segar,
            <br />
            diantar hari ini.
          </p>
          <p className="mt-[1.4cqw] max-w-[32cqw] text-[1.1cqw] leading-[1.6] text-[#2b1d12]/65">
            Biji pilihan dari petani lokal, disangrai setiap pagi dan dikirim ke rumah Anda.
          </p>
          <div className="mt-[2cqw] flex gap-[1cqw]">
            <span className="rounded-full bg-[#25d366] px-[1.8cqw] py-[0.9cqw] text-[1cqw] font-bold text-white">Pesan via WhatsApp</span>
            <span className="rounded-full border border-[#2b1d12]/20 px-[1.8cqw] py-[0.9cqw] text-[1cqw] font-semibold">Lihat menu</span>
          </div>
          <div className="mt-[2.4cqw] flex items-center gap-[1cqw] text-[0.9cqw] text-[#2b1d12]/60">
            <span className="flex -space-x-[0.6cqw]">
              {['#c46a2b', '#7a3d16', '#e2a36b'].map((c) => (
                <span key={c} className="h-[2cqw] w-[2cqw] rounded-full border-[0.2cqw] border-[#f7f1e6]" style={{ background: c }} />
              ))}
            </span>
            Dipesan ulang setiap minggu
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[2.4cqw] bg-[#c46a2b]">
          <Photo name="latte" sizes="(max-width: 768px) 40vw, 360px" />
          <span className="absolute bottom-[1.6cqw] left-[1.6cqw] rounded-[1cqw] bg-white px-[1.2cqw] py-[0.8cqw] text-[0.9cqw] font-bold shadow-sm">
            Kopi Susu Aren
            <span className="block text-[0.85cqw] font-medium text-[#c46a2b]">Rp 22.000</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function LandingMobile() {
  return (
    <div className="flex h-full flex-col bg-[#f7f1e6] text-[#2b1d12]">
      <StatusBar />
      <div className="flex items-center justify-between px-[6cqw] py-[3cqw]">
        <span className="text-[5.4cqw] font-extrabold tracking-tight">
          seduh<span className="text-[#c46a2b]">.</span>
        </span>
        <span className="flex flex-col gap-[1.2cqw]">
          <span className="h-[0.7cqw] w-[6cqw] rounded-full bg-current" />
          <span className="h-[0.7cqw] w-[4cqw] rounded-full bg-current" />
        </span>
      </div>
      <div className="px-[6cqw]">
        <span className="inline-block rounded-full bg-[#c46a2b]/15 px-[3cqw] py-[1.2cqw] text-[3cqw] font-bold text-[#c46a2b]">Diskon 20%</span>
        <p className="mt-[3cqw] text-[10.5cqw] font-extrabold leading-[0.98] tracking-[-0.04em]">
          Kopi segar, diantar hari ini.
        </p>
        <p className="mt-[3cqw] text-[3.6cqw] leading-[1.55] text-[#2b1d12]/65">Disangrai setiap pagi, dikirim ke rumah Anda.</p>
        <span className="mt-[4cqw] flex h-[11cqw] items-center justify-center rounded-full bg-[#25d366] text-[3.8cqw] font-bold text-white">
          Pesan via WhatsApp
        </span>
      </div>
      <div className="relative mx-[6cqw] mt-[5cqw] flex-1 overflow-hidden rounded-[6cqw] bg-[#c46a2b]">
        <Photo name="coffeeCheers" sizes="200px" />
      </div>
      <div className="h-[7cqw]" />
    </div>
  );
}

/* ---------- Company profile ---------- */
export function CompanyDesktop() {
  return (
    <div className="flex h-full flex-col bg-[#f4f3ee] text-[#1b221d]">
      <Bar url="arsana.co.id" />
      <div className="relative flex-[1.35] overflow-hidden bg-[#1b241f] text-white">
        <Photo name="house" sizes="(max-width: 768px) 90vw, 760px" className="object-[50%_60%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,24,20,.92)_0%,rgba(17,24,20,.7)_45%,rgba(17,24,20,.15)_100%)]" />
        <div className="relative flex items-center justify-between px-[4cqw] py-[1.8cqw]">
          <span className="flex items-center gap-[0.7cqw] text-[1.4cqw] font-extrabold tracking-tight">
            <span className="grid h-[2cqw] w-[2cqw] place-items-center rounded-[0.5cqw] bg-[#7cb518] text-[1.1cqw] text-[#1b241f]">A</span>
            ARSANA
          </span>
          <div className="flex gap-[2.2cqw] text-[0.9cqw] text-white/65">
            <span>Tentang</span>
            <span>Layanan</span>
            <span>Proyek</span>
            <span>Karier</span>
          </div>
          <span className="rounded-full border border-white/25 px-[1.4cqw] py-[0.6cqw] text-[0.9cqw] font-semibold">Hubungi kami</span>
        </div>
        <div className="relative max-w-[46cqw] px-[4cqw] pt-[2.4cqw]">
          <p className="text-[0.85cqw] font-bold uppercase tracking-[0.16em] text-[#a7d34a]">Arsitek dan kontraktor</p>
          <p className="mt-[1cqw] text-[3.7cqw] font-semibold leading-[1.02] tracking-[-0.035em]">Membangun ruang yang bertahan puluhan tahun.</p>
          <div className="mt-[1.8cqw] flex gap-[0.9cqw]">
            <span className="rounded-full bg-[#7cb518] px-[1.6cqw] py-[0.8cqw] text-[0.95cqw] font-bold text-[#1b241f]">Lihat proyek</span>
            <span className="rounded-full bg-white/10 px-[1.6cqw] py-[0.8cqw] text-[0.95cqw] font-semibold">Profil perusahaan</span>
          </div>
        </div>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-[1.4cqw] px-[4cqw] py-[2cqw]">
        {(
          [
            ['Desain dan bangun', 'Perencanaan sampai serah terima kunci.', 'plans'],
            ['Renovasi', 'Perbaikan rumah, kantor, dan ruko.', 'kitchen'],
            ['Interior', 'Ruang kerja yang nyaman dan rapi.', 'interior'],
          ] as const
        ).map(([t, d, ph]) => (
          <div key={t} className="flex flex-col overflow-hidden rounded-[1.2cqw] bg-white shadow-[0_1px_0_rgba(0,0,0,.04)]">
            <div className="relative flex-1">
              <Photo name={ph} sizes="(max-width: 768px) 30vw, 240px" />
            </div>
            <div className="p-[1.1cqw]">
              <p className="text-[1.1cqw] font-bold">{t}</p>
              <p className="mt-[0.2cqw] text-[0.8cqw] leading-[1.4] text-black/55">{d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CompanyMobile() {
  return (
    <div className="flex h-full flex-col bg-[#1b241f] text-white">
      <StatusBar light />
      <div className="flex items-center justify-between px-[6cqw] py-[3cqw]">
        <span className="flex items-center gap-[2cqw] text-[4.6cqw] font-extrabold">
          <span className="grid h-[6.4cqw] w-[6.4cqw] place-items-center rounded-[1.6cqw] bg-[#7cb518] text-[3.6cqw] text-[#1b241f]">A</span>
          ARSANA
        </span>
        <span className="flex flex-col gap-[1.2cqw]">
          <span className="h-[0.7cqw] w-[6cqw] rounded-full bg-white" />
          <span className="h-[0.7cqw] w-[4cqw] rounded-full bg-white" />
        </span>
      </div>
      <div className="px-[6cqw] pt-[4cqw]">
        <p className="text-[2.8cqw] font-bold uppercase tracking-[0.16em] text-[#a7d34a]">Arsitek dan kontraktor</p>
        <p className="mt-[2.4cqw] text-[9cqw] font-semibold leading-[1.02] tracking-[-0.035em]">Membangun ruang yang bertahan lama.</p>
        <span className="mt-[5cqw] inline-flex rounded-full bg-[#7cb518] px-[5cqw] py-[2.6cqw] text-[3.6cqw] font-bold text-[#1b241f]">Lihat proyek</span>
      </div>
      <div className="relative mx-[5cqw] mb-[6cqw] mt-[6cqw] flex-1 overflow-hidden rounded-[6cqw]">
        <Photo name="tower" sizes="200px" />
      </div>
    </div>
  );
}

/* ---------- Toko online ---------- */
export function ShopDesktop() {
  return (
    <div className="flex h-full flex-col bg-white text-[#1d1a14]">
      <Bar url="teduhliving.com" />
      <div className="bg-[#1d1a14] py-[0.5cqw] text-center text-[0.8cqw] font-semibold text-[#ffd84d]">Gratis ongkir untuk pesanan di atas Rp 300.000</div>
      <div className="flex items-center gap-[2cqw] px-[3cqw] py-[1.4cqw]">
        <span className="text-[1.6cqw] font-extrabold tracking-[-0.04em]">teduh</span>
        <span className="flex h-[2.6cqw] flex-1 items-center rounded-full bg-[#f3f1ec] px-[1.2cqw] text-[0.9cqw] text-black/40">Cari lampu, sofa, kursi</span>
        <span className="relative grid h-[2.6cqw] w-[2.6cqw] place-items-center rounded-full bg-[#f3f1ec]">
          <svg viewBox="0 0 24 24" className="w-[1.3cqw]" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L21 8H6.2" />
          </svg>
          <span className="absolute -right-[0.3cqw] -top-[0.3cqw] grid h-[1.3cqw] w-[1.3cqw] place-items-center rounded-full bg-[#12301f] text-[0.7cqw] font-bold text-white">2</span>
        </span>
      </div>
      <div className="flex gap-[0.7cqw] px-[3cqw]">
        {['Semua', 'Lampu', 'Sofa', 'Kursi', 'Tekstil'].map((c, i) => (
          <span key={c} className={`rounded-full px-[1.2cqw] py-[0.5cqw] text-[0.85cqw] font-semibold ${i === 0 ? 'bg-[#1d1a14] text-white' : 'bg-[#f3f1ec] text-black/60'}`}>
            {c}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-4 items-start gap-[1.2cqw] px-[3cqw] py-[1.6cqw]">
        {PRODUCTS.map((p) => (
          <div key={p.name} className="flex flex-col">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2cqw] bg-[#f3f1ec]">
              <Photo name={p.photo} sizes="(max-width: 768px) 22vw, 180px" />
            </div>
            <p className="mt-[0.8cqw] text-[0.95cqw] font-semibold">{p.name}</p>
            <div className="mt-[0.2cqw] flex items-center justify-between">
              <span className="text-[0.9cqw] text-black/55">{p.price}</span>
              <span className="grid h-[1.8cqw] w-[1.8cqw] place-items-center rounded-full bg-[#ffd84d] text-[1.2cqw] font-bold leading-none">+</span>
            </div>
          </div>
        ))}
      </div>
      <div className="relative mx-[3cqw] mb-[2.4cqw] flex flex-1 items-center justify-between overflow-hidden rounded-[1.2cqw] bg-[#1d1a14] px-[2.6cqw] text-white">
        <Photo name="livingRoom" sizes="(max-width: 768px) 90vw, 760px" className="object-[50%_70%] opacity-70" />
        <span className="relative">
          <span className="block text-[0.85cqw] font-bold uppercase tracking-[0.14em] text-[#ffd84d]">Koleksi akhir tahun</span>
          <span className="block text-[1.9cqw] font-extrabold tracking-[-0.03em]">Diskon hingga 30%</span>
        </span>
        <span className="relative rounded-full bg-[#ffd84d] px-[1.6cqw] py-[0.8cqw] text-[0.95cqw] font-bold text-[#1d1a14]">Belanja sekarang</span>
      </div>
    </div>
  );
}

export function ShopMobile() {
  return (
    <div className="flex h-full flex-col bg-white text-[#1d1a14]">
      <StatusBar />
      <div className="flex items-center justify-between px-[6cqw] py-[2cqw]">
        <span className="text-[5.6cqw] font-extrabold tracking-[-0.04em]">teduh</span>
        <span className="relative grid h-[9cqw] w-[9cqw] place-items-center rounded-full bg-[#f3f1ec] text-[3cqw]">
          <svg viewBox="0 0 24 24" className="w-[4.4cqw]" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L21 8H6.2" />
          </svg>
          <span className="absolute -right-[0.6cqw] -top-[0.6cqw] grid h-[4.4cqw] w-[4.4cqw] place-items-center rounded-full bg-[#12301f] text-[2.4cqw] font-bold text-white">2</span>
        </span>
      </div>
      <div className="mx-[6cqw] rounded-[5cqw] bg-[#ffd84d] p-[5cqw]">
        <p className="text-[3cqw] font-bold uppercase tracking-[0.12em] text-black/55">Koleksi baru</p>
        <p className="mt-[1.4cqw] text-[7cqw] font-extrabold leading-[1] tracking-[-0.03em]">Rumah lebih teduh.</p>
      </div>
      <div className="grid grid-cols-2 gap-[3.4cqw] px-[6cqw] pt-[4cqw]">
        {PRODUCTS.map((p) => (
          <div key={p.name}>
            <div className="relative aspect-square overflow-hidden rounded-[4cqw] bg-[#f3f1ec]">
              <Photo name={p.photo} sizes="120px" />
            </div>
            <p className="mt-[1.6cqw] text-[3.2cqw] font-semibold leading-tight">{p.name}</p>
            <p className="text-[3cqw] text-black/55">{p.price}</p>
          </div>
        ))}
      </div>
      <div className="mt-auto px-[5cqw] pb-[6cqw]">
        <div className="flex h-[12cqw] items-center justify-between rounded-full bg-[#12301f] pl-[5cqw] pr-[1.6cqw] text-white">
          <span className="text-[3.4cqw] font-semibold">Keranjang (2)</span>
          <span className="rounded-full bg-[#c4e538] px-[3.6cqw] py-[2cqw] text-[3.2cqw] font-bold text-[#12301f]">Checkout</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Pembayaran berhasil ---------- */
export function PaidDesktop() {
  return (
    <div className="flex h-full flex-col bg-[#f5f6f1] text-[#14231b]">
      <Bar url="teduhliving.com/pesanan" />
      <div className="relative grid flex-1 grid-cols-[1.05fr_1fr] items-center gap-[3cqw] px-[4.5cqw]">
        <div>
          <span className="grid h-[7.8cqw] w-[7.8cqw] place-items-center rounded-full bg-[#c4e538]">
            <svg viewBox="0 0 24 24" className="w-[3.9cqw]" fill="none" stroke="#12301f" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <p className="mt-[2.6cqw] text-[4.68cqw] font-extrabold leading-[1] tracking-[-0.04em]">Pembayaran berhasil.</p>
          <p className="mt-[1.56cqw] max-w-[41.6cqw] text-[1.37cqw] leading-[1.6] text-black/55">
            Terima kasih! Pesanan INV 2412 0081 sedang dikemas dan akan dikirim hari ini.
          </p>
          <div className="mt-[2.6cqw] flex gap-[1.04cqw]">
            <span className="rounded-full bg-[#12301f] px-[2.08cqw] py-[1.04cqw] text-[1.23cqw] font-bold text-white">Lacak pesanan</span>
            <span className="rounded-full border border-black/15 px-[2.08cqw] py-[1.04cqw] text-[1.23cqw] font-semibold">Belanja lagi</span>
          </div>
        </div>
        <div className="rounded-[2.08cqw] bg-white p-[2.6cqw] shadow-[0_2cqw_4cqw_-2cqw_rgba(0,0,0,.12)]">
          <div className="flex items-center justify-between text-[1.17cqw]">
            <span className="font-bold">Ringkasan pesanan</span>
            <span className="rounded-full bg-[#eef7d6] px-[1.17cqw] py-[0.39cqw] font-bold text-[#4d7a0c]">Lunas</span>
          </div>
          {PRODUCTS.slice(0, 2).map((p) => (
            <div key={p.name} className="mt-[1.56cqw] flex items-center gap-[1.3cqw]">
              <span className="relative h-[4.68cqw] w-[4.68cqw] shrink-0 overflow-hidden rounded-[1.04cqw] bg-[#f3f1ec]">
                <Photo name={p.photo} sizes="80px" />
              </span>
              <span className="flex-1 text-[1.23cqw] font-semibold">{p.name}</span>
              <span className="text-[1.17cqw] text-black/55">{p.price}</span>
            </div>
          ))}
          <div className="mt-[1.82cqw] space-y-[0.5cqw] border-t border-dashed border-black/10 pt-[1.56cqw] text-[1.17cqw] text-black/55">
            <div className="flex justify-between">
              <span>Ongkir</span>
              <span>Gratis</span>
            </div>
            <div className="flex justify-between">
              <span>Metode</span>
              <span>QRIS</span>
            </div>
          </div>
          <div className="mt-[1.3cqw] flex justify-between text-[1.56cqw] font-extrabold">
            <span>Total</span>
            <span>Rp 4.979.000</span>
          </div>
        </div>
        <div className="absolute right-[3.12cqw] top-[2.6cqw] flex items-center gap-[1.17cqw] rounded-[1.3cqw] bg-[#12301f] px-[1.56cqw] py-[1.17cqw] text-white shadow-lg">
          <span className="grid h-[2.86cqw] w-[2.86cqw] place-items-center rounded-full bg-[#c4e538] text-[1.3cqw] font-bold text-[#12301f]">Rp</span>
          <span className="text-[1.1cqw] leading-[1.3]">
            <b className="block text-[1.23cqw]">Pesanan baru masuk</b>
            Rp 4.979.000 lewat QRIS
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Aplikasi kasir (screenshot asli KASIRA) ---------- */
export function KasiraDesktop({ src = '/work/kasira1.webp' }: { src?: string }) {
  return (
    <div className="relative h-full w-full bg-[#f6f5f1]">
      <Image src={src} alt="Tampilan aplikasi kasir KASIRA" fill sizes="(max-width: 768px) 90vw, 60vw" className="object-cover object-top" />
    </div>
  );
}

export function KasiraMobile({ src = '/work/kasira-m-kasir.webp' }: { src?: string }) {
  return (
    <div className="relative h-full w-full bg-[#f6f5f1]">
      <Image src={src} alt="KASIRA di layar HP" fill sizes="(max-width: 768px) 40vw, 18vw" className="object-cover object-top" />
    </div>
  );
}

/* ---------- HRIS dan absensi ---------- */
export function HrisMobile() {
  return (
    <div className="flex h-full flex-col bg-[#f2f5ee] text-[#12301f]">
      <StatusBar />
      <div className="flex items-center gap-[3cqw] px-[6cqw] py-[3cqw]">
        <span className="grid h-[10cqw] w-[10cqw] place-items-center rounded-full bg-[#c4e538] text-[4cqw] font-extrabold">D</span>
        <div className="flex-1">
          <p className="text-[3cqw] text-black/50">Selamat pagi,</p>
          <p className="text-[4.4cqw] font-bold leading-tight">Dimas Pratama</p>
        </div>
        <span className="h-[9cqw] w-[9cqw] rounded-full border border-black/10 bg-white" />
      </div>
      <div className="mx-[5cqw] rounded-[6cqw] bg-[#12301f] p-[5.5cqw] text-white">
        <div className="flex items-center justify-between text-[3cqw] text-white/60">
          <span>Senin, 7 Des</span>
          <span className="rounded-full bg-white/10 px-[2.4cqw] py-[0.8cqw]">Shift pagi</span>
        </div>
        <p className="mt-[3cqw] text-[15cqw] font-extrabold leading-none tracking-[-0.04em] tabular">07.52</p>
        <p className="mt-[1.6cqw] flex items-center gap-[1.6cqw] text-[3.1cqw] text-white/70">
          <svg viewBox="0 0 24 24" className="w-[3.6cqw]" fill="none" stroke="#c4e538" strokeWidth="2">
            <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          Kantor pusat, dalam radius
        </p>
        <span className="mt-[5cqw] flex h-[12cqw] items-center justify-center rounded-full bg-[#c4e538] text-[4cqw] font-extrabold text-[#12301f]">Absen masuk</span>
      </div>
      <div className="mx-[5cqw] mt-[4cqw] grid grid-cols-3 gap-[2.6cqw]">
        {[
          ['21', 'Hadir'],
          ['2', 'Cuti'],
          ['6j', 'Lembur'],
        ].map(([n, l]) => (
          <div key={l} className="rounded-[4cqw] bg-white p-[3.4cqw] text-center">
            <p className="text-[6cqw] font-extrabold leading-none">{n}</p>
            <p className="mt-[1cqw] text-[2.8cqw] text-black/50">{l}</p>
          </div>
        ))}
      </div>
      <div className="mx-[5cqw] mt-[4cqw] space-y-[2.4cqw]">
        {[
          ['Jumat', '07.58', '17.04'],
          ['Kamis', '07.49', '17.10'],
        ].map(([d, a, b]) => (
          <div key={d} className="flex items-center justify-between rounded-[4cqw] bg-white px-[4cqw] py-[3cqw] text-[3.2cqw]">
            <span className="font-semibold">{d}</span>
            <span className="text-black/50 tabular">
              {a} sampai {b}
            </span>
          </div>
        ))}
      </div>
      <div className="mx-[5cqw] mt-[4cqw] flex items-center gap-[3cqw] rounded-[4cqw] bg-[#c4e538]/40 px-[4cqw] py-[3.4cqw]">
        <span className="grid h-[8cqw] w-[8cqw] place-items-center rounded-full bg-[#12301f] text-[3cqw] font-bold text-[#c4e538]">Rp</span>
        <span className="flex-1 text-[3cqw] leading-[1.35]">
          <b className="block text-[3.4cqw]">Slip gaji November</b>
          Sudah bisa diunduh
        </span>
      </div>
      <div className="mt-auto flex justify-around border-t border-black/5 bg-white px-[6cqw] pb-[6cqw] pt-[3cqw]">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`h-[5cqw] w-[5cqw] rounded-[1.6cqw] ${i === 0 ? 'bg-[#12301f]' : 'bg-black/10'}`} />
        ))}
      </div>
    </div>
  );
}

/* ---------- Dashboard ---------- */
export function DashboardDesktop() {
  const area = [22, 30, 26, 38, 34, 46, 42, 55, 50, 63, 58, 72];
  const max = 80;
  const pts = area.map((v, i) => `${(i / (area.length - 1)) * 100},${40 - (v / max) * 40}`).join(' ');
  return (
    <div className="flex h-full bg-[#f4f6f1] text-[#14231b]">
      <div className="flex w-[6cqw] shrink-0 flex-col items-center gap-[1.4cqw] bg-[#12301f] py-[1.8cqw]">
        <span className="grid h-[2.6cqw] w-[2.6cqw] place-items-center rounded-[0.8cqw] bg-[#ffd000] text-[1.2cqw] font-extrabold text-[#12301f]">Q</span>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`h-[2.4cqw] w-[2.4cqw] rounded-[0.7cqw] ${i === 0 ? 'bg-white/20' : 'bg-white/[0.07]'}`} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-[1.3cqw] p-[2cqw]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[0.85cqw] text-black/45">Senin, 7 Desember</p>
            <p className="text-[1.8cqw] font-extrabold tracking-[-0.03em]">Ringkasan bisnis</p>
          </div>
          <div className="flex gap-[0.6cqw]">
            {['Hari ini', 'Minggu', 'Bulan'].map((t, i) => (
              <span key={t} className={`rounded-full px-[1.1cqw] py-[0.5cqw] text-[0.8cqw] font-semibold ${i === 2 ? 'bg-[#12301f] text-white' : 'bg-white text-black/55'}`}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-4 gap-[1cqw]">
          {[
            ['Pendapatan', 'Rp 248 jt', '+12%'],
            ['Pesanan', '1.284', '+8%'],
            ['Pelanggan baru', '312', '+21%'],
            ['Tiket selesai', '96%', '+3%'],
          ].map(([l, v, d], i) => (
            <div key={l} className={`rounded-[1.1cqw] p-[1.2cqw] ${i === 0 ? 'bg-[#12301f] text-white' : 'bg-white'}`}>
              <p className={`text-[0.8cqw] ${i === 0 ? 'text-white/60' : 'text-black/45'}`}>{l}</p>
              <p className="mt-[0.4cqw] text-[1.6cqw] font-extrabold tracking-[-0.03em]">{v}</p>
              <span className={`mt-[0.4cqw] inline-block rounded-full px-[0.6cqw] py-[0.15cqw] text-[0.7cqw] font-bold ${i === 0 ? 'bg-[#ffd000] text-[#12301f]' : 'bg-[#eef7d6] text-[#4d7a0c]'}`}>
                {d}
              </span>
            </div>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-[1.7fr_1fr] gap-[1cqw]">
          <div className="flex flex-col rounded-[1.1cqw] bg-white p-[1.3cqw]">
            <div className="flex items-center justify-between text-[0.9cqw]">
              <span className="font-bold">Penjualan 12 bulan</span>
              <span className="text-black/40">Rp juta</span>
            </div>
            <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="mt-[0.8cqw] w-full flex-1">
              <defs>
                <linearGradient id="dash-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#7cb518" stopOpacity=".35" />
                  <stop offset="1" stopColor="#7cb518" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[10, 20, 30].map((y) => (
                <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#000" strokeOpacity=".06" strokeWidth=".3" />
              ))}
              <polygon points={`0,40 ${pts} 100,40`} fill="url(#dash-area)" />
              <polyline points={pts} fill="none" stroke="#12301f" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="flex flex-col rounded-[1.1cqw] bg-white p-[1.3cqw]">
            <span className="text-[0.9cqw] font-bold">Pipeline CRM</span>
            <div className="mt-[1cqw] flex flex-1 flex-col justify-around gap-[0.6cqw]">
              {[
                ['Prospek', 86, '#12301f'],
                ['Negosiasi', 58, '#7cb518'],
                ['Deal', 34, '#ffd000'],
              ].map(([l, w, c]) => (
                <div key={l as string}>
                  <div className="flex justify-between text-[0.8cqw] text-black/55">
                    <span>{l}</span>
                    <span>{w}</span>
                  </div>
                  <div className="mt-[0.3cqw] h-[0.8cqw] rounded-full bg-black/5">
                    <div className="h-full rounded-full" style={{ width: `${w}%`, background: c as string }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Layar pembuka di cerita laptop ---------- */
export function WelcomeDesktop() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-[#12301f] text-white">
      <span className="absolute -left-[10cqw] -top-[14cqw] h-[40cqw] w-[40cqw] rounded-full bg-[#c4e538]/10 blur-[2cqw]" />
      <span className="absolute -bottom-[18cqw] -right-[8cqw] h-[44cqw] w-[44cqw] rounded-full bg-[#ffd000]/10 blur-[2cqw]" />
      <Image src="/brand/crown.webp" alt="" width={240} height={150} className="relative h-auto w-[9cqw]" />
      <p className="relative mt-[2cqw] text-[7.4cqw] font-extrabold leading-none tracking-[-0.05em]">
        Website <span className="font-serif font-normal italic text-[#c4e538]">Anda.</span>
      </p>
      <p className="relative mt-[1.6cqw] text-[1.3cqw] text-white/60">Dirancang dan dibangun oleh Queensdev</p>
      <span className="relative mt-[2.4cqw] rounded-full bg-[#c4e538] px-[2cqw] py-[0.9cqw] text-[1.1cqw] font-bold text-[#12301f]">Mulai sekarang</span>
    </div>
  );
}

export const SCREENS = {
  landing: { desktop: LandingDesktop, mobile: LandingMobile },
  company: { desktop: CompanyDesktop, mobile: CompanyMobile },
  shop: { desktop: ShopDesktop, mobile: ShopMobile },
  kasira: { desktop: KasiraDesktop, mobile: KasiraMobile },
  hris: { desktop: DashboardDesktop, mobile: HrisMobile },
  dashboard: { desktop: DashboardDesktop, mobile: HrisMobile },
} as const;
