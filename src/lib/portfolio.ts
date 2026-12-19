import type { Bi } from '@/components/portfolio/i18n';
import type { PhotoKey } from '@/components/portfolio/kit';

/*
 * 20 karya portofolio Queensdev: landing page, sistem, dan aplikasi dari berbagai bidang.
 * Setiap karya punya demo langsung di /portofolio/<slug>, dalam bahasa Indonesia dan Inggris.
 * Nama brand, orang, dan angka di dalam demo adalah ilustrasi desain.
 */

export type Category = 'landing' | 'sistem' | 'aplikasi';

export const CATEGORIES: { id: Category; label: Bi }[] = [
  { id: 'landing', label: { id: 'Landing page & website', en: 'Landing pages & websites' } },
  { id: 'sistem', label: { id: 'Sistem & dashboard', en: 'Systems & dashboards' } },
  { id: 'aplikasi', label: { id: 'Aplikasi mobile', en: 'Mobile apps' } },
];

export const CATEGORY_SHORT: Record<Category, Bi> = {
  landing: { id: 'Landing page', en: 'Landing page' },
  sistem: { id: 'Sistem', en: 'System' },
  aplikasi: { id: 'Aplikasi', en: 'App' },
};

export type Project = {
  slug: string;
  name: string;
  category: Category;
  field: Bi;
  title: Bi;
  summary: Bi;
  features: Bi<string[]>;
  stack: string[];
  year: number;
  /** warna kartu: latar dan teks */
  bg: string;
  ink: string;
  cover: PhotoKey;
};

export const PROJECTS: Project[] = [
  /* ---------------- Landing page & website ---------------- */
  {
    slug: 'kopi-lereng',
    name: 'Kopi Lereng',
    category: 'landing',
    field: { id: 'Kopi & F&B', en: 'Coffee & F&B' },
    title: { id: 'Landing page roastery kopi spesialti', en: 'Specialty coffee roastery landing page' },
    summary: {
      id: 'Toko online roastery kopi dengan pemilih origin yang mengubah warna, catatan rasa, dan harga secara langsung. Pengunjung bisa langganan biji kopi mingguan atau pesan lewat WhatsApp.',
      en: 'An online store for a coffee roastery with an origin picker that changes the colours, tasting notes, and price on the spot. Visitors can subscribe to weekly beans or order on WhatsApp.',
    },
    features: {
      id: ['Pemilih origin interaktif', 'Paket langganan mingguan', 'Panduan seduh', 'Lokasi kedai dan jam buka'],
      en: ['Interactive origin picker', 'Weekly subscription plans', 'Brew guides', 'Café locations and hours'],
    },
    stack: ['Next.js', 'Tailwind CSS', 'Midtrans'],
    year: 2026,
    bg: '#e8572a',
    ink: '#fff6ec',
    cover: 'coffeeFlat',
  },
  {
    slug: 'svarna-spa',
    name: 'Svarna Spa',
    category: 'landing',
    field: { id: 'Spa & wellness', en: 'Spa & wellness' },
    title: { id: 'Website spa dan hammam di Ubud', en: 'Spa and hammam website in Ubud' },
    summary: {
      id: 'Website yang tenang dan mewah untuk spa di Ubud: ritual perawatan, suhu tiap ruang, paket untuk pasangan, dan reservasi dengan pilihan jam.',
      en: 'A calm, upscale website for a spa in Ubud: treatment rituals, the temperature of each room, couples packages, and booking by time slot.',
    },
    features: {
      id: ['Menu ritual dan durasi', 'Reservasi dengan pilihan jam', 'Paket pasangan dan voucher hadiah', 'Galeri suasana'],
      en: ['Ritual menu with durations', 'Booking by time slot', 'Couples packages and gift vouchers', 'Ambience gallery'],
    },
    stack: ['Next.js', 'Sanity CMS', 'Tailwind CSS'],
    year: 2026,
    bg: '#efe6d8',
    ink: '#3b2e22',
    cover: 'oilMassage',
  },
  {
    slug: 'arunika-villas',
    name: 'Arunika Villas',
    category: 'landing',
    field: { id: 'Hotel & villa', en: 'Hotels & villas' },
    title: { id: 'Website pemesanan villa tebing di Uluwatu', en: 'Booking website for clifftop villas in Uluwatu' },
    summary: {
      id: 'Website villa dengan pemesanan langsung tanpa komisi OTA: cek tanggal, tipe villa, pengalaman lokal, dan ulasan tamu dalam satu alur.',
      en: 'A villa website with direct, commission-free booking: date search, villa types, local experiences, and guest reviews in one flow.',
    },
    features: {
      id: ['Pencarian tanggal dan tamu', 'Tipe villa dengan fasilitas', 'Paket pengalaman lokal', 'Ulasan tamu'],
      en: ['Date and guest search', 'Villa types with amenities', 'Local experience packages', 'Guest reviews'],
    },
    stack: ['Next.js', 'Channel manager API', 'Xendit'],
    year: 2026,
    bg: '#0f3b46',
    ink: '#f4efe6',
    cover: 'cliffPool',
  },
  {
    slug: 'atelier-nara',
    name: 'Atelier Nara',
    category: 'landing',
    field: { id: 'Arsitektur & interior', en: 'Architecture & interiors' },
    title: { id: 'Company profile studio arsitektur', en: 'Architecture studio company profile' },
    summary: {
      id: 'Company profile bergaya editorial untuk studio arsitektur dan interior: proyek pilihan dengan filter, proses kerja, tim, dan form brief proyek.',
      en: 'An editorial-style company profile for an architecture and interiors studio: filterable selected projects, process, team, and a project brief form.',
    },
    features: {
      id: ['Portofolio proyek dengan filter', 'Halaman proses kerja', 'Profil tim', 'Form brief proyek'],
      en: ['Filterable project portfolio', 'Process page', 'Team profiles', 'Project brief form'],
    },
    stack: ['Next.js', 'Payload CMS', 'Motion'],
    year: 2025,
    bg: '#d9d4ca',
    ink: '#1c1b19',
    cover: 'openLiving',
  },
  {
    slug: 'senyum-dental',
    name: 'Senyum Dental',
    category: 'landing',
    field: { id: 'Klinik gigi', en: 'Dental clinic' },
    title: { id: 'Website klinik gigi dengan booking online', en: 'Dental clinic website with online booking' },
    summary: {
      id: 'Website klinik gigi yang ramah dan meyakinkan: layanan dengan kisaran harga, jadwal dokter, booking online, dan pengingat lewat WhatsApp.',
      en: 'A friendly, reassuring dental clinic website: services with price ranges, doctor schedules, online booking, and WhatsApp reminders.',
    },
    features: {
      id: ['Daftar layanan dan kisaran harga', 'Jadwal dokter per hari', 'Booking online', 'Pengingat WhatsApp otomatis'],
      en: ['Services and price ranges', 'Daily doctor schedules', 'Online booking', 'Automatic WhatsApp reminders'],
    },
    stack: ['Next.js', 'Laravel API', 'WhatsApp Cloud API'],
    year: 2026,
    bg: '#dff1ee',
    ink: '#0b3b3a',
    cover: 'dentalRoom',
  },
  {
    slug: 'hadiwijaya-rekan',
    name: 'Hadiwijaya & Rekan',
    category: 'landing',
    field: { id: 'Firma hukum', en: 'Law firm' },
    title: { id: 'Company profile firma hukum korporat', en: 'Corporate law firm company profile' },
    summary: {
      id: 'Company profile firma hukum yang berwibawa: bidang praktik, profil partner, wawasan hukum, dan form konsultasi awal yang terenkripsi.',
      en: 'An authoritative company profile for a law firm: practice areas, partner profiles, legal insights, and an encrypted initial consultation form.',
    },
    features: {
      id: ['Bidang praktik', 'Profil partner', 'Artikel wawasan hukum', 'Form konsultasi awal'],
      en: ['Practice areas', 'Partner profiles', 'Legal insight articles', 'Initial consultation form'],
    },
    stack: ['Next.js', 'Strapi', 'Tailwind CSS'],
    year: 2025,
    bg: '#16302a',
    ink: '#efe9dc',
    cover: 'justice',
  },
  {
    slug: 'griya-asri',
    name: 'Griya Asri Residence',
    category: 'landing',
    field: { id: 'Properti', en: 'Property' },
    title: { id: 'Landing page perumahan dengan simulasi KPR', en: 'Housing landing page with mortgage calculator' },
    summary: {
      id: 'Landing page penjualan rumah: tipe unit dengan denah, simulasi KPR yang langsung menghitung cicilan, fasilitas kawasan, dan jadwal kunjungan.',
      en: 'A landing page for selling homes: unit types with floor plans, a mortgage calculator that works out instalments instantly, estate amenities, and site visit booking.',
    },
    features: {
      id: ['Tipe unit dan spesifikasi', 'Simulasi KPR interaktif', 'Fasilitas dan akses lokasi', 'Jadwal kunjungan'],
      en: ['Unit types and specs', 'Interactive mortgage calculator', 'Amenities and access', 'Site visit booking'],
    },
    stack: ['Next.js', 'Tailwind CSS', 'Google Maps'],
    year: 2026,
    bg: '#2f4a32',
    ink: '#f3f0e6',
    cover: 'palmHouse',
  },
  {
    slug: 'kalang-supply',
    name: 'Kalang Supply',
    category: 'landing',
    field: { id: 'Fashion', en: 'Fashion' },
    title: { id: 'Toko online streetwear dan arsip', en: 'Streetwear and archive online store' },
    summary: {
      id: 'Toko online streetwear dengan tampilan katalog yang tersebar seperti lookbook, panel detail produk, pilihan ukuran, dan keranjang yang langsung menghitung total.',
      en: 'A streetwear store with a scattered, lookbook-style catalogue, a product detail panel, size selection, and a cart that totals instantly.',
    },
    features: {
      id: ['Katalog gaya lookbook', 'Panel detail produk', 'Pilihan ukuran dan stok', 'Keranjang dan checkout'],
      en: ['Lookbook-style catalogue', 'Product detail panel', 'Sizes and stock', 'Cart and checkout'],
    },
    stack: ['Next.js', 'Shopify Storefront API', 'Motion'],
    year: 2026,
    bg: '#e4e4e2',
    ink: '#111111',
    cover: 'hoodie',
  },

  /* ---------------- Sistem & dashboard ---------------- */
  {
    slug: 'rs-kenanga',
    name: 'RS Kenanga Medika',
    category: 'sistem',
    field: { id: 'Rumah sakit', en: 'Hospital' },
    title: { id: 'Sistem informasi rumah sakit (SIMRS)', en: 'Hospital information system' },
    summary: {
      id: 'SIMRS untuk antrean poli, rekam medis, ketersediaan kamar, dan farmasi. Petugas melihat kondisi rumah sakit hari ini dalam satu layar.',
      en: 'A hospital system for outpatient queues, medical records, bed availability, and pharmacy. Staff see the state of the hospital today on one screen.',
    },
    features: {
      id: ['Antrean poli real-time', 'Rekam medis pasien', 'Ketersediaan kamar rawat inap', 'Stok farmasi'],
      en: ['Real-time clinic queues', 'Patient medical records', 'Inpatient bed availability', 'Pharmacy stock'],
    },
    stack: ['Laravel', 'React', 'PostgreSQL'],
    year: 2026,
    bg: '#0e4f6e',
    ink: '#eaf6fb',
    cover: 'ward',
  },
  {
    slug: 'sma-pelita-nusa',
    name: 'SMA Pelita Nusa',
    category: 'sistem',
    field: { id: 'Sekolah', en: 'School' },
    title: { id: 'Sistem informasi akademik sekolah', en: 'School academic information system' },
    summary: {
      id: 'Sistem akademik untuk presensi, nilai, jadwal, dan pembayaran SPP. Guru, wali kelas, dan tata usaha bekerja dari data yang sama.',
      en: 'An academic system for attendance, grades, timetables, and tuition payments. Teachers, homeroom teachers, and admin staff work from the same data.',
    },
    features: {
      id: ['Presensi harian per kelas', 'Input nilai dan rapor', 'Jadwal pelajaran', 'Tagihan dan pembayaran SPP'],
      en: ['Daily class attendance', 'Grades and report cards', 'Timetables', 'Tuition billing and payments'],
    },
    stack: ['Next.js', 'NestJS', 'MySQL'],
    year: 2025,
    bg: '#3b2a7a',
    ink: '#f1eeff',
    cover: 'classActive',
  },
  {
    slug: 'lumbung-logistik',
    name: 'Lumbung Logistik',
    category: 'sistem',
    field: { id: 'Gudang & distribusi', en: 'Warehousing & distribution' },
    title: { id: 'Warehouse management system (WMS)', en: 'Warehouse management system' },
    summary: {
      id: 'WMS untuk gudang distribusi: stok per rak, barang masuk dan keluar, daftar picking, dan peringatan stok minimum.',
      en: 'A WMS for a distribution warehouse: stock by rack, inbound and outbound goods, picking lists, and minimum stock alerts.',
    },
    features: {
      id: ['Stok per lokasi rak', 'Barang masuk dan keluar', 'Daftar picking', 'Peringatan stok minimum'],
      en: ['Stock by rack location', 'Inbound and outbound', 'Picking lists', 'Minimum stock alerts'],
    },
    stack: ['Laravel', 'Vue', 'MySQL'],
    year: 2026,
    bg: '#f2b707',
    ink: '#1d1a12',
    cover: 'aisle',
  },
  {
    slug: 'lajur-express',
    name: 'Lajur Express',
    category: 'sistem',
    field: { id: 'Ekspedisi & armada', en: 'Courier & fleet' },
    title: { id: 'Sistem manajemen armada dan pengiriman', en: 'Fleet and delivery management system' },
    summary: {
      id: 'Dashboard armada untuk ekspedisi: posisi truk di peta, status pengiriman, jadwal servis, dan performa pengemudi.',
      en: 'A fleet dashboard for a courier: truck positions on a map, delivery status, service schedules, and driver performance.',
    },
    features: {
      id: ['Pelacakan armada di peta', 'Status pengiriman', 'Jadwal servis kendaraan', 'Performa pengemudi'],
      en: ['Fleet tracking on a map', 'Delivery status', 'Vehicle service schedules', 'Driver performance'],
    },
    stack: ['Next.js', 'Go', 'PostGIS'],
    year: 2026,
    bg: '#101418',
    ink: '#e9f0f5',
    cover: 'truckRoad',
  },
  {
    slug: 'koperasi-tunas-makmur',
    name: 'Koperasi Tunas Makmur',
    category: 'sistem',
    field: { id: 'Koperasi & keuangan', en: 'Cooperative & finance' },
    title: { id: 'Sistem koperasi simpan pinjam', en: 'Savings and loan cooperative system' },
    summary: {
      id: 'Sistem koperasi untuk data anggota, simpanan, pinjaman, angsuran, dan pembagian SHU. Laporan keuangan tersusun otomatis.',
      en: 'A cooperative system for members, savings, loans, instalments, and year-end surplus sharing. Financial reports are produced automatically.',
    },
    features: {
      id: ['Data anggota', 'Simpanan pokok, wajib, dan sukarela', 'Pinjaman dan jadwal angsuran', 'Laporan keuangan dan SHU'],
      en: ['Member records', 'Principal, mandatory, and voluntary savings', 'Loans and instalment schedules', 'Financial reports and surplus sharing'],
    },
    stack: ['Laravel', 'Livewire', 'MySQL'],
    year: 2025,
    bg: '#0f5a3c',
    ink: '#ecf8ef',
    cover: 'coinsPlant',
  },
  {
    slug: 'pilar-konstruksi',
    name: 'Pilar Konstruksi',
    category: 'sistem',
    field: { id: 'Konstruksi', en: 'Construction' },
    title: { id: 'Sistem manajemen proyek konstruksi', en: 'Construction project management system' },
    summary: {
      id: 'Sistem untuk kontraktor: progres tiap proyek, anggaran terhadap realisasi, jadwal pekerjaan, dan laporan harian dari lapangan.',
      en: 'A system for contractors: progress on each project, budget against actual spend, work schedules, and daily reports from site.',
    },
    features: {
      id: ['Progres proyek', 'Anggaran (RAB) dan realisasi', 'Jadwal pekerjaan', 'Laporan harian lapangan'],
      en: ['Project progress', 'Budget versus actual', 'Work schedule', 'Daily site reports'],
    },
    stack: ['Next.js', 'Laravel API', 'PostgreSQL'],
    year: 2026,
    bg: '#ff6a13',
    ink: '#1b1410',
    cover: 'siteAerial',
  },

  /* ---------------- Aplikasi mobile ---------------- */
  {
    slug: 'dapur-rasa',
    name: 'Dapur Rasa',
    category: 'aplikasi',
    field: { id: 'Restoran', en: 'Restaurant' },
    title: { id: 'Aplikasi pesan makanan restoran', en: 'Restaurant food ordering app' },
    summary: {
      id: 'Aplikasi pesan antar dan ambil sendiri untuk restoran dengan banyak cabang: menu bergambar, keranjang, poin loyalitas, dan pelacakan pesanan.',
      en: 'A delivery and pick-up app for a multi-branch restaurant: photo menu, cart, loyalty points, and order tracking.',
    },
    features: {
      id: ['Menu bergambar per kategori', 'Keranjang dan catatan pesanan', 'Poin loyalitas', 'Pelacakan pesanan'],
      en: ['Photo menu by category', 'Cart and order notes', 'Loyalty points', 'Order tracking'],
    },
    stack: ['React Native', 'Node.js', 'Midtrans'],
    year: 2026,
    bg: '#ffd8c2',
    ink: '#3a1306',
    cover: 'pokeBowl',
  },
  {
    slug: 'gerak-fitness',
    name: 'Gerak Fitness',
    category: 'aplikasi',
    field: { id: 'Gym & kebugaran', en: 'Gym & fitness' },
    title: { id: 'Aplikasi member gym', en: 'Gym membership app' },
    summary: {
      id: 'Aplikasi member gym untuk check-in dengan QR, booking kelas, jadwal personal trainer, dan catatan progres latihan.',
      en: 'A gym member app for QR check-in, class booking, personal trainer sessions, and workout progress tracking.',
    },
    features: {
      id: ['Check-in dengan QR', 'Booking kelas', 'Jadwal personal trainer', 'Progres latihan'],
      en: ['QR check-in', 'Class booking', 'Personal trainer sessions', 'Workout progress'],
    },
    stack: ['Flutter', 'Laravel API', 'Firebase'],
    year: 2026,
    bg: '#0b0b0c',
    ink: '#d6ff3f',
    cover: 'barbell',
  },
  {
    slug: 'bersihin',
    name: 'Bersih.in',
    category: 'aplikasi',
    field: { id: 'Laundry', en: 'Laundry' },
    title: { id: 'Aplikasi laundry antar jemput', en: 'Laundry pick-up and delivery app' },
    summary: {
      id: 'Aplikasi laundry dengan jadwal jemput, pilihan layanan per kilo atau satuan, status cucian real-time, dan pembayaran di aplikasi.',
      en: 'A laundry app with pick-up scheduling, per-kilo or per-item services, real-time washing status, and in-app payment.',
    },
    features: {
      id: ['Jadwal jemput dan antar', 'Layanan kiloan dan satuan', 'Status cucian real-time', 'Pembayaran di aplikasi'],
      en: ['Pick-up and delivery slots', 'Per-kilo and per-item services', 'Real-time status', 'In-app payment'],
    },
    stack: ['Flutter', 'Firebase', 'Xendit'],
    year: 2025,
    bg: '#cfe5ff',
    ink: '#08305e',
    cover: 'folded',
  },
  {
    slug: 'tabung',
    name: 'Tabung',
    category: 'aplikasi',
    field: { id: 'Keuangan pribadi', en: 'Personal finance' },
    title: { id: 'Aplikasi pencatat keuangan pribadi', en: 'Personal finance tracker app' },
    summary: {
      id: 'Aplikasi pencatat keuangan dengan anggaran per kategori, target tabungan, dan ringkasan pengeluaran bulanan yang mudah dipahami.',
      en: 'A personal finance app with category budgets, savings goals, and a monthly spending summary that is easy to understand.',
    },
    features: {
      id: ['Catat pemasukan dan pengeluaran', 'Anggaran per kategori', 'Target tabungan', 'Ringkasan bulanan'],
      en: ['Income and expense tracking', 'Category budgets', 'Savings goals', 'Monthly summary'],
    },
    stack: ['React Native', 'Supabase', 'TypeScript'],
    year: 2026,
    bg: '#1e2a78',
    ink: '#e7ecff',
    cover: 'cardPay',
  },
  {
    slug: 'medira',
    name: 'Medira',
    category: 'aplikasi',
    field: { id: 'Telemedis', en: 'Telemedicine' },
    title: { id: 'Aplikasi konsultasi dokter online', en: 'Online doctor consultation app' },
    summary: {
      id: 'Aplikasi telemedis untuk mencari dokter, chat atau video call, resep digital, dan pengiriman obat dari apotek terdekat.',
      en: 'A telemedicine app to find doctors, chat or video call, receive digital prescriptions, and get medicine delivered from a nearby pharmacy.',
    },
    features: {
      id: ['Cari dokter per spesialis', 'Chat dan video call', 'Resep digital', 'Pengiriman obat'],
      en: ['Find doctors by specialty', 'Chat and video call', 'Digital prescriptions', 'Medicine delivery'],
    },
    stack: ['Flutter', 'NestJS', 'Agora'],
    year: 2026,
    bg: '#e9f3ff',
    ink: '#0a2a52',
    cover: 'doctorPhone',
  },
  {
    slug: 'pangkas',
    name: 'Pangkas',
    category: 'aplikasi',
    field: { id: 'Barbershop', en: 'Barbershop' },
    title: { id: 'Aplikasi booking barbershop', en: 'Barbershop booking app' },
    summary: {
      id: 'Aplikasi booking barbershop: pilih kapster, gaya rambut, dan jam yang kosong, lalu dapat pengingat dan stempel loyalitas digital.',
      en: 'A barbershop booking app: choose a barber, a style, and a free slot, then get reminders and a digital loyalty card.',
    },
    features: {
      id: ['Pilih kapster dan jam', 'Katalog gaya rambut', 'Pengingat jadwal', 'Kartu stempel digital'],
      en: ['Choose barber and time', 'Haircut catalogue', 'Appointment reminders', 'Digital stamp card'],
    },
    stack: ['React Native', 'Laravel API', 'OneSignal'],
    year: 2025,
    bg: '#1a1410',
    ink: '#f0d9b5',
    cover: 'barberChair',
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export const portfolioHref = (slug: string) => `/portofolio/${slug}`;

/** Screenshot karya untuk thumbnail kartu dan gambar share (1280x880, ada versi ID dan EN). */
export const shotSrc = (slug: string, lang: 'id' | 'en' = 'id') => `/work/portfolio/${slug}${lang === 'en' ? '-en' : ''}.webp`;

