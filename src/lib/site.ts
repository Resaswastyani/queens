// Semua teks, harga, dan kontak Queensdev ada di satu tempat agar mudah diubah.

import type { Lang } from './i18n';
import { ADDONS_EN, COMPONENTS_EN, FAQ_EN, NAV_EN, PLANS_EN, SITE_EN, SLIDES_EN, STEPS_EN, TERMS_EN } from './site-en';

export const SITE = {
  name: 'Queensdev',
  /** nama lain yang dipakai di domain dan logo, untuk data terstruktur */
  alternateNames: ['Queendev', 'queendev.my.id'],
  tagline: 'Jasa pembuatan website dan aplikasi bisnis',
  description:
    'Jasa pembuatan website profesional: landing page, company profile, toko online, sampai aplikasi kasir, HRIS, absensi, dan CRM. Mulai Rp 1,5 juta, gratis domain dan hosting.',
  /** nomor WhatsApp format internasional tanpa tanda + */
  whatsapp: '6285640524736',
  waDisplay: '0856 4052 4736',
};

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Menu utama. "Layanan" punya dropdown sendiri di Nav. */
export const NAV = [
  { href: '/portofolio', label: 'Portofolio' },
  { href: '/#harga', label: 'Harga' },
  { href: '/#proses', label: 'Proses' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/artikel', label: 'Artikel' },
];

/* ---------- Hero: satu slide per jenis layanan (gaya carousel warna) ---------- */
export type Slide = {
  id: string;
  words: [string, string];
  title: [string, string];
  text: string;
  bg: string;
  ink: string;
  accent: string;
  badge: string;
  device: 'laptop' | 'phone' | 'duo';
  screen: string;
};

export const SLIDES: Slide[] = [
  {
    id: 'landing',
    words: ['LANDING', 'PAGE'],
    title: ['Jualan lebih cepat,', 'mulai hari ini.'],
    text: 'Satu halaman yang fokus mengubah pengunjung jadi pembeli. Rapi, cepat dibuka, dan langsung terhubung ke WhatsApp Anda.',
    bg: '#cfe86a',
    ink: '#13230f',
    accent: '#12301f',
    badge: 'Rp 1,5 jt',
    device: 'duo',
    screen: 'landing',
  },
  {
    id: 'company',
    words: ['COMPANY', 'PROFILE'],
    title: ['Tampil meyakinkan', 'di mata klien.'],
    text: 'Website perusahaan yang menjelaskan siapa Anda, apa yang Anda kerjakan, dan kenapa klien harus memilih Anda.',
    bg: '#f3eadb',
    ink: '#1d1a14',
    accent: '#7cb518',
    badge: 'Rp 3,5 jt',
    device: 'laptop',
    screen: 'company',
  },
  {
    id: 'shop',
    words: ['TOKO', 'ONLINE'],
    title: ['Toko Anda buka', '24 jam penuh.'],
    text: 'Katalog, keranjang, ongkir, dan pembayaran QRIS atau transfer. Pesanan masuk rapi, stok ikut terpotong otomatis.',
    bg: '#ffd84d',
    ink: '#2a1f00',
    accent: '#12301f',
    badge: 'Rp 6,5 jt',
    device: 'laptop',
    screen: 'shop',
  },
  {
    id: 'kasir',
    words: ['APLIKASI', 'KASIR'],
    title: ['Struk rapi,', 'stok selalu aman.'],
    text: 'Aplikasi kasir dengan scan barcode, cetak struk, laporan harian, dan akses per peran. Contoh nyata: KASIRA.',
    bg: '#f26b3a',
    ink: '#fff7f0',
    accent: '#ffd000',
    badge: 'Sistem',
    device: 'duo',
    screen: 'kasira',
  },
  {
    id: 'hris',
    words: ['HRIS &', 'ABSENSI'],
    title: ['Tim lebih tertib,', 'gaji tanpa drama.'],
    text: 'Absensi dengan lokasi dan foto, cuti, lembur, sampai slip gaji. Semua data karyawan tersimpan di satu tempat.',
    bg: '#1f5a43',
    ink: '#f2f7ec',
    accent: '#c4e538',
    badge: 'Sistem',
    device: 'phone',
    screen: 'hris',
  },
  {
    id: 'dashboard',
    words: ['DASH', 'BOARD'],
    title: ['Angka jelas,', 'keputusan cepat.'],
    text: 'Dashboard, CRM, dan sistem manajemen perusahaan yang merangkum penjualan, pelanggan, dan operasional dalam satu layar.',
    bg: '#14231b',
    ink: '#eef5e6',
    accent: '#ffd000',
    badge: 'Sistem',
    device: 'laptop',
    screen: 'dashboard',
  },
];

/* ---------- Harga ---------- */
export type Plan = {
  id: string;
  name: string;
  for: string;
  price: string;
  prefix?: string;
  unit: string;
  featured?: boolean;
  time: string;
  items: string[];
};

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    for: 'Landing Page',
    price: '1.500.000',
    unit: 'sekali bayar',
    time: '5 sampai 7 hari kerja',
    items: [
      '1 halaman, hingga 7 section',
      'Desain custom sesuai brand',
      'Responsif di HP, tablet, dan laptop',
      'Tombol WhatsApp dan form kontak',
      'SEO dasar dan Google Analytics',
      'Gratis domain .com dan hosting 1 tahun',
      'Sertifikat SSL (https)',
      '2 kali revisi',
    ],
  },
  {
    id: 'bisnis',
    name: 'Bisnis',
    for: 'Company Profile',
    price: '3.500.000',
    unit: 'sekali bayar',
    featured: true,
    time: '10 sampai 14 hari kerja',
    items: [
      'Semua fitur Starter',
      'Hingga 6 halaman',
      'Panel admin untuk ubah konten dan artikel',
      'Email bisnis dengan domain sendiri',
      'Integrasi Google Maps dan media sosial',
      'SEO on page di setiap halaman',
      'Kecepatan dan keamanan dioptimalkan',
      '3 kali revisi',
    ],
  },
  {
    id: 'commerce',
    name: 'Commerce',
    for: 'Toko Online',
    price: '6.500.000',
    unit: 'sekali bayar',
    time: '21 sampai 30 hari kerja',
    items: [
      'Semua fitur Bisnis',
      'Katalog produk, varian, dan stok',
      'Keranjang dan checkout',
      'Payment gateway QRIS, VA, dan dompet digital',
      'Cek ongkir otomatis',
      'Dashboard admin dan laporan penjualan',
      'Notifikasi pesanan',
      '3 kali revisi',
    ],
  },
  {
    id: 'sistem',
    name: 'Sistem',
    for: 'Aplikasi Bisnis',
    prefix: 'mulai',
    price: '12.000.000',
    unit: 'sesuai modul',
    time: '30 sampai 60 hari kerja',
    items: [
      'Kasir, HRIS, absensi, CRM, atau ERP',
      'Modul mengikuti alur kerja bisnis',
      'Multi user dan hak akses per peran',
      'Laporan, export Excel dan PDF',
      'Dashboard analitik',
      'Nyaman dipakai di HP dan tablet',
      'Pelatihan untuk tim Anda',
      'Garansi perbaikan bug 3 bulan',
    ],
  },
];

export const ADDONS = [
  { name: 'Perawatan bulanan', price: 'Rp 350 rb / bulan', text: 'Update konten, backup, monitoring, dan perbaikan kecil.' },
  { name: 'Halaman tambahan', price: 'Rp 300 rb / halaman', text: 'Untuk paket Starter dan Bisnis.' },
  { name: 'Penulisan konten', price: 'Rp 150 rb / halaman', text: 'Copywriting yang jelas dan ramah SEO.' },
  { name: 'Multi bahasa', price: 'mulai Rp 750 rb', text: 'Versi Indonesia dan Inggris dalam satu website.' },
];

/* ---------- Komponen ---------- */
export const COMPONENTS = {
  website: [
    'Hero dan banner promo',
    'Profil dan cerita brand',
    'Layanan atau katalog produk',
    'Portofolio dan galeri',
    'Testimoni klien',
    'Blog dan artikel',
    'FAQ',
    'Form kontak dan peta lokasi',
    'Tombol chat WhatsApp',
    'Integrasi media sosial',
  ],
  apps: [
    'Login dan hak akses per peran',
    'Master data',
    'Transaksi dan approval',
    'Laporan dan grafik',
    'Export Excel dan PDF',
    'Scan barcode dan QR',
    'Notifikasi WhatsApp dan email',
    'Cetak struk dan invoice',
    'Log aktivitas pengguna',
    'Integrasi API pihak ketiga',
  ],
  always: [
    { title: 'Desain responsif', text: 'Tampil rapi di HP, tablet, laptop, dan desktop.' },
    { title: 'Kecepatan', text: 'Dioptimalkan agar halaman cepat dibuka.' },
    { title: 'Keamanan', text: 'SSL, proteksi form, dan praktik keamanan standar.' },
    { title: 'Siap SEO', text: 'Struktur halaman dan meta tag yang ramah Google.' },
    { title: 'Serah terima lengkap', text: 'Akses admin, source code, dan panduan penggunaan.' },
    { title: 'Garansi bug', text: 'Perbaikan gratis setelah serah terima.' },
  ],
};

/* ---------- Proses ---------- */
export const STEPS = [
  { title: 'Konsultasi', text: 'Ceritakan kebutuhan dan target bisnis Anda lewat WhatsApp atau meeting online. Gratis, tanpa komitmen.' },
  { title: 'Penawaran & DP', text: 'Kami kirim ruang lingkup, timeline, dan harga final. Pengerjaan dimulai setelah DP 50%.' },
  { title: 'Desain', text: 'Tampilan dirancang lebih dulu dan Anda bisa memberi masukan sebelum masuk ke tahap coding.' },
  { title: 'Development', text: 'Website atau aplikasi dibangun, lalu diuji di HP, tablet, laptop, dan desktop.' },
  { title: 'Go live & pendampingan', text: 'Online di domain Anda, akses diserahkan, dan kami tetap mendampingi selama masa garansi.' },
];

/* ---------- Ketentuan ---------- */
export const TERMS = [
  'Pembayaran DP 50% di awal. Pelunasan 50% dilakukan sebelum website atau aplikasi go live.',
  'Waktu pengerjaan dihitung sejak DP diterima dan materi seperti logo, teks, dan foto sudah lengkap.',
  'Jumlah revisi mengikuti paket. Perubahan di luar brief awal atau penambahan fitur dihitung terpisah.',
  'Materi konten disiapkan oleh klien. Jasa penulisan konten tersedia dengan biaya tambahan.',
  'Gratis domain dan hosting berlaku untuk tahun pertama. Perpanjangan tahun berikutnya mengikuti harga yang berlaku.',
  'Harga belum termasuk biaya pihak ketiga seperti payment gateway, WhatsApp API, SMS, atau server khusus.',
  'Garansi perbaikan bug gratis 30 hari untuk website dan 3 bulan untuk aplikasi, dihitung sejak serah terima.',
  'Source code, akses admin, dan dokumentasi diserahkan setelah pelunasan.',
  'Jika proyek dibatalkan setelah pengerjaan berjalan, DP tidak dapat dikembalikan.',
  'Proyek tanpa respon dari klien selama lebih dari 30 hari dianggap selesai sesuai progres terakhir.',
];

/* ---------- FAQ ---------- */
export const FAQ = [
  { q: 'Berapa biaya jasa pembuatan website di Queensdev?', a: 'Mulai Rp 1,5 juta untuk landing page, Rp 3,5 juta untuk company profile, dan Rp 6,5 juta untuk toko online. Semua paket website sudah termasuk domain .com, hosting, dan SSL untuk tahun pertama. Aplikasi bisnis seperti kasir, HRIS, dan CRM mulai Rp 12 juta.' },
  { q: 'Apakah Queensdev melayani klien di luar kota?', a: 'Ya. Seluruh proses, dari konsultasi, presentasi desain, sampai serah terima, bisa dilakukan online lewat WhatsApp dan meeting video, jadi kami melayani klien di seluruh Indonesia.' },
  { q: 'Berapa lama website saya selesai?', a: 'Landing page biasanya 5 sampai 7 hari kerja, company profile 10 sampai 14 hari kerja, dan toko online 21 sampai 30 hari kerja. Aplikasi bisnis tergantung jumlah modul.' },
  { q: 'Apakah harga sudah termasuk domain dan hosting?', a: 'Ya, paket website sudah termasuk domain .com dan hosting untuk tahun pertama. Tahun berikutnya Anda cukup membayar perpanjangan.' },
  { q: 'Apakah saya bisa mengubah konten sendiri?', a: 'Bisa. Mulai paket Bisnis, Anda mendapat panel admin untuk mengubah teks, gambar, produk, dan artikel tanpa perlu coding.' },
  { q: 'Saya punya contoh desain sendiri, bisa dibuatkan?', a: 'Tentu. Kirimkan referensi yang Anda suka, kami sesuaikan dengan brand dan kebutuhan bisnis Anda.' },
  { q: 'Apakah aplikasinya bisa dipakai di HP?', a: 'Semua aplikasi kami berbasis web dan responsif, jadi bisa dibuka di HP, tablet, dan laptop tanpa install. Versi Android bisa didiskusikan.' },
  { q: 'Bagaimana kalau ada error setelah selesai?', a: 'Selama masa garansi, perbaikan bug gratis. Setelah itu Anda bisa memilih paket perawatan bulanan.' },
];

/* ---------- Dua bahasa ---------- */

const ID = { SITE, NAV, SLIDES, PLANS, ADDONS, COMPONENTS, STEPS, TERMS, FAQ };
const EN = { SITE: { ...SITE, ...SITE_EN }, NAV: NAV_EN, SLIDES: SLIDES_EN, PLANS: PLANS_EN, ADDONS: ADDONS_EN, COMPONENTS: COMPONENTS_EN, STEPS: STEPS_EN, TERMS: TERMS_EN, FAQ: FAQ_EN };

/** Semua isi situs dalam bahasa yang diminta. Alamat di NAV tetap versi Indonesia, terjemahkan dengan href(). */
export function content(lang: Lang) {
  return lang === 'en' ? EN : ID;
}
