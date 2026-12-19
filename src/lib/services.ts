// Isi halaman /layanan/[slug]. Setiap halaman menargetkan satu kata kunci utama
// ("jasa pembuatan ...") supaya Google punya halaman yang tepat untuk setiap pencarian.

import type { Lang } from './i18n';
import { SERVICE_GROUPS_EN, SERVICE_TEXT_EN } from './services-en';

export type ServiceGroup = 'website' | 'aplikasi';

export type ServicePage = {
  slug: string;
  group: ServiceGroup;
  icon: string;
  /** nama pendek untuk menu dan kartu */
  name: string;
  /** satu kalimat untuk kartu dan menu */
  short: string;
  /** judul halaman di hasil Google, tanpa nama brand (maks. sekitar 60 karakter) */
  title: string;
  /** deskripsi di hasil Google (sekitar 150 karakter) */
  description: string;
  h1: string;
  lead: string;
  intro: [string, string];
  audience: string[];
  features: { title: string; text: string }[];
  /** id paket di PLANS, atau 'custom' */
  plan: 'starter' | 'bisnis' | 'commerce' | 'sistem' | 'custom';
  /** kunci mockup di SCREENS */
  screen: 'landing' | 'company' | 'shop' | 'kasira' | 'hris' | 'dashboard' | 'clinic' | 'crm' | 'inventory';
  faq: { q: string; a: string }[];
  related: string[];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'jasa-pembuatan-landing-page',
    group: 'website',
    icon: 'rocket',
    name: 'Landing Page',
    short: 'Halaman promosi produk atau jasa yang fokus pada konversi dan tombol WhatsApp.',
    title: 'Jasa Pembuatan Landing Page Mulai Rp 1,5 Juta',
    description:
      'Jasa pembuatan landing page untuk promosi produk dan jasa. Desain custom, cepat dibuka di HP, terhubung ke WhatsApp, gratis domain dan hosting 1 tahun.',
    h1: 'Jasa Pembuatan Landing Page',
    lead: 'Satu halaman yang fokus mengubah pengunjung menjadi chat WhatsApp, pesanan, atau pendaftaran.',
    intro: [
      'Landing page adalah halaman tunggal yang dibuat untuk satu tujuan: membuat pengunjung mengambil tindakan. Bisa chat WhatsApp, membeli produk, mendaftar acara, atau mengisi formulir. Karena tidak ada menu yang mengalihkan perhatian, landing page cocok dipasangkan dengan iklan Meta, Google Ads, TikTok, atau link di bio Instagram.',
      'Kami menyusun urutan isi halaman dari masalah pelanggan, penawaran, bukti, sampai tombol aksi. Desain dibuat sesuai brand Anda, bukan template pasaran, dan diuji agar tetap cepat dibuka di HP dengan sinyal yang pas pasan.',
    ],
    audience: [
      'Peluncuran produk atau jasa baru',
      'Kampanye iklan Meta, Google, dan TikTok',
      'Pendaftaran event, kelas, atau webinar',
      'UMKM yang butuh website pertama dengan cepat',
    ],
    features: [
      { title: 'Desain custom sesuai brand', text: 'Warna, huruf, dan foto mengikuti identitas bisnis Anda.' },
      { title: 'Hingga 7 section', text: 'Hero, keunggulan, produk, testimoni, FAQ, dan ajakan bertindak.' },
      { title: 'Tombol WhatsApp siap chat', text: 'Pengunjung langsung chat dengan pesan pembuka yang sudah terisi.' },
      { title: 'Cepat dibuka di HP', text: 'Gambar dikompres dan kode dibuat ringan agar halaman cepat tampil.' },
      { title: 'SEO dasar dan analitik', text: 'Judul, deskripsi, dan pelacakan klik tombol untuk mengukur hasil iklan.' },
      { title: 'Domain, hosting, dan SSL', text: 'Gratis domain .com, hosting, dan https selama tahun pertama.' },
    ],
    plan: 'starter',
    screen: 'landing',
    faq: [
      {
        q: 'Apa bedanya landing page dengan website company profile?',
        a: 'Landing page hanya satu halaman dengan satu tujuan, misalnya chat WhatsApp atau pembelian. Company profile terdiri dari beberapa halaman yang menjelaskan perusahaan secara lengkap. Untuk promosi lewat iklan, landing page biasanya lebih efektif.',
      },
      {
        q: 'Apakah bisa dipasang Meta Pixel atau tag Google Ads?',
        a: 'Bisa. Kami pasang Meta Pixel, tag Google Ads, TikTok Pixel, atau Google Analytics sesuai kebutuhan supaya hasil iklan bisa diukur.',
      },
      {
        q: 'Berapa lama landing page selesai?',
        a: 'Biasanya 5 sampai 7 hari kerja sejak DP diterima dan materi seperti logo, teks, dan foto sudah lengkap.',
      },
      {
        q: 'Kalau nanti mau menambah halaman, bisa?',
        a: 'Bisa. Halaman tambahan dikenakan Rp 300 ribu per halaman, atau Anda bisa naik ke paket Bisnis.',
      },
    ],
    related: ['jasa-pembuatan-website-company-profile', 'jasa-pembuatan-toko-online', 'jasa-pembuatan-crm'],
  },
  {
    slug: 'jasa-pembuatan-website-company-profile',
    group: 'website',
    icon: 'building',
    name: 'Company Profile',
    short: 'Website perusahaan lengkap dengan halaman layanan, portofolio, artikel, dan kontak.',
    title: 'Jasa Pembuatan Website Company Profile Profesional',
    description:
      'Jasa pembuatan website company profile dengan panel admin, email bisnis, SEO on page, dan desain custom. Mulai Rp 3,5 juta, gratis domain dan hosting 1 tahun.',
    h1: 'Jasa Pembuatan Website Company Profile',
    lead: 'Website perusahaan yang menjelaskan siapa Anda, apa yang Anda kerjakan, dan kenapa klien harus memilih Anda.',
    intro: [
      'Sebelum menghubungi, calon klien hampir selalu mencari nama perusahaan Anda di Google. Website company profile yang rapi membuat bisnis terlihat serius dan memudahkan mereka menemukan informasi layanan, portofolio, dan kontak tanpa harus bertanya dulu.',
      'Kami membangun website hingga 6 halaman lengkap dengan panel admin, jadi tim Anda bisa memperbarui artikel, portofolio, dan lowongan kerja sendiri tanpa coding. Setiap halaman disiapkan dengan struktur SEO on page agar mudah ditemukan di Google.',
    ],
    audience: [
      'Perusahaan jasa, kontraktor, dan konsultan',
      'Pabrik, distributor, dan supplier B2B',
      'Klinik, sekolah, dan lembaga',
      'Startup yang butuh kredibilitas di mata investor',
    ],
    features: [
      { title: 'Hingga 6 halaman', text: 'Beranda, tentang kami, layanan, portofolio, artikel, dan kontak.' },
      { title: 'Panel admin', text: 'Ubah teks, gambar, artikel, dan portofolio sendiri tanpa coding.' },
      { title: 'Email bisnis', text: 'Alamat email dengan domain perusahaan, misalnya nama@perusahaan.com.' },
      { title: 'SEO on page', text: 'Judul, deskripsi, heading, dan data terstruktur di setiap halaman.' },
      { title: 'Google Maps dan media sosial', text: 'Lokasi kantor dan akun media sosial terhubung langsung.' },
      { title: 'Cepat dan aman', text: 'SSL, proteksi form, dan optimasi gambar sejak awal.' },
    ],
    plan: 'bisnis',
    screen: 'company',
    faq: [
      {
        q: 'Apakah saya bisa menulis artikel sendiri di website?',
        a: 'Bisa. Panel admin dilengkapi editor artikel, jadi Anda bisa menulis berita atau tips yang menarik pengunjung dari Google.',
      },
      {
        q: 'Apakah sudah termasuk email perusahaan?',
        a: 'Ya. Paket Bisnis sudah termasuk email bisnis dengan domain Anda sendiri.',
      },
      {
        q: 'Bisa dibuat dalam dua bahasa?',
        a: 'Bisa, dengan tambahan layanan multi bahasa mulai Rp 750 ribu untuk versi Indonesia dan Inggris.',
      },
      {
        q: 'Berapa lama pengerjaannya?',
        a: 'Sekitar 10 sampai 14 hari kerja setelah DP diterima dan materi lengkap.',
      },
    ],
    related: ['jasa-pembuatan-landing-page', 'jasa-pembuatan-toko-online', 'jasa-pembuatan-aplikasi-custom'],
  },
  {
    slug: 'jasa-pembuatan-toko-online',
    group: 'website',
    icon: 'cart',
    name: 'Toko Online',
    short: 'Toko online dengan katalog, keranjang, ongkir otomatis, dan payment gateway.',
    title: 'Jasa Pembuatan Toko Online dan Website E Commerce',
    description:
      'Jasa pembuatan toko online dengan katalog produk, keranjang, cek ongkir otomatis, serta pembayaran QRIS, VA, dan dompet digital. Mulai Rp 6,5 juta.',
    h1: 'Jasa Pembuatan Toko Online',
    lead: 'Toko milik sendiri yang buka 24 jam, tanpa potongan komisi marketplace.',
    intro: [
      'Marketplace memang ramai, tetapi Anda bersaing harga dengan ribuan penjual dan membayar potongan di setiap transaksi. Toko online sendiri memberi Anda kendali penuh atas tampilan, harga, dan data pelanggan, sehingga pembeli bisa kembali belanja langsung ke Anda.',
      'Kami membangun toko online lengkap, dari katalog produk dengan varian, keranjang, checkout, cek ongkir otomatis, sampai pembayaran QRIS, virtual account, dan dompet digital. Setiap pesanan tercatat di dashboard admin dan stok berkurang otomatis.',
    ],
    audience: [
      'Brand fashion, kosmetik, dan makanan',
      'Toko yang ingin lepas dari potongan marketplace',
      'Reseller dan distributor dengan banyak produk',
      'Bisnis yang ingin menyimpan data pelanggan sendiri',
    ],
    features: [
      { title: 'Katalog dan varian', text: 'Ukuran, warna, harga, dan stok diatur per varian produk.' },
      { title: 'Keranjang dan checkout', text: 'Alur belanja singkat agar pembeli tidak batal di tengah jalan.' },
      { title: 'Payment gateway', text: 'QRIS, virtual account, dan dompet digital dengan konfirmasi otomatis.' },
      { title: 'Cek ongkir otomatis', text: 'Ongkos kirim dihitung sesuai alamat tujuan dan berat paket.' },
      { title: 'Dashboard admin', text: 'Pesanan, stok, pelanggan, dan laporan penjualan di satu tempat.' },
      { title: 'Notifikasi pesanan', text: 'Kabar pesanan baru langsung masuk ke admin.' },
    ],
    plan: 'commerce',
    screen: 'shop',
    faq: [
      {
        q: 'Apakah biaya payment gateway sudah termasuk?',
        a: 'Belum. Payment gateway mengenakan biaya per transaksi sesuai tarif penyedia. Kami bantu proses pendaftaran dan integrasinya.',
      },
      {
        q: 'Berapa banyak produk yang bisa dimasukkan?',
        a: 'Tidak ada batas jumlah produk dari sisi aplikasi. Anda bisa menambah produk sendiri lewat dashboard admin.',
      },
      {
        q: 'Apakah pembeli tetap bisa bertanya lewat WhatsApp?',
        a: 'Bisa. Selain checkout otomatis, setiap halaman produk bisa diberi tombol WhatsApp untuk bertanya.',
      },
      {
        q: 'Berapa lama pengerjaannya?',
        a: 'Sekitar 21 sampai 30 hari kerja, tergantung jumlah fitur dan kesiapan data produk.',
      },
    ],
    related: ['jasa-pembuatan-aplikasi-kasir', 'jasa-pembuatan-dashboard', 'jasa-pembuatan-landing-page'],
  },
  {
    slug: 'jasa-pembuatan-dashboard',
    group: 'website',
    icon: 'chart',
    name: 'Dashboard',
    short: 'Panel admin dan laporan visual untuk memantau data bisnis secara langsung.',
    title: 'Jasa Pembuatan Dashboard Bisnis dan Panel Admin',
    description:
      'Jasa pembuatan dashboard dan panel admin untuk memantau penjualan, stok, pelanggan, dan kinerja tim secara langsung. Grafik jelas, export Excel dan PDF.',
    h1: 'Jasa Pembuatan Dashboard Bisnis',
    lead: 'Angka penjualan, stok, dan kinerja tim dalam satu layar yang mudah dibaca.',
    intro: [
      'Banyak bisnis masih merekap laporan dari beberapa file Excel setiap akhir bulan. Prosesnya lama, rawan salah ketik, dan keputusan sering terlambat. Dashboard mengambil data langsung dari sistem Anda lalu menampilkannya dalam grafik dan tabel yang selalu terbaru.',
      'Kami merancang dashboard berdasarkan pertanyaan yang paling sering Anda ajukan, misalnya produk apa yang paling laku, cabang mana yang menurun, atau sales siapa yang paling aktif. Hak akses diatur per peran sehingga setiap orang hanya melihat data yang relevan.',
    ],
    audience: [
      'Pemilik bisnis dengan beberapa cabang',
      'Manajer penjualan dan operasional',
      'Perusahaan yang masih merekap laporan manual di Excel',
      'Tim yang butuh panel admin untuk aplikasi yang sudah ada',
    ],
    features: [
      { title: 'Grafik dan ringkasan', text: 'Penjualan, laba, stok, dan target dalam satu tampilan.' },
      { title: 'Filter periode dan cabang', text: 'Bandingkan hari, minggu, bulan, atau lokasi.' },
      { title: 'Hak akses per peran', text: 'Pemilik, manajer, dan staf melihat data sesuai wewenang.' },
      { title: 'Export Excel dan PDF', text: 'Laporan siap dikirim atau dicetak kapan saja.' },
      { title: 'Integrasi data', text: 'Terhubung ke database, aplikasi kasir, atau API sistem lain.' },
      { title: 'Nyaman di HP', text: 'Pantau angka penting dari mana saja tanpa install.' },
    ],
    plan: 'sistem',
    screen: 'dashboard',
    faq: [
      {
        q: 'Data dashboard diambil dari mana?',
        a: 'Dari database aplikasi Anda, file Excel yang diimpor, atau API sistem lain seperti aplikasi kasir. Sumber data kami petakan bersama saat konsultasi.',
      },
      {
        q: 'Apakah bisa dibuka lewat HP?',
        a: 'Bisa. Dashboard berbasis web dan responsif, jadi bisa dibuka di HP, tablet, dan laptop tanpa install.',
      },
      {
        q: 'Berapa biaya pembuatan dashboard?',
        a: 'Dashboard masuk kategori aplikasi bisnis dengan harga mulai Rp 12 juta. Harga final mengikuti jumlah modul dan sumber data.',
      },
    ],
    related: ['jasa-pembuatan-sistem-erp', 'jasa-pembuatan-crm', 'jasa-pembuatan-aplikasi-kasir'],
  },
  {
    slug: 'jasa-pembuatan-aplikasi-kasir',
    group: 'aplikasi',
    icon: 'receipt',
    name: 'Aplikasi Kasir',
    short: 'Point of sale dengan scan barcode, struk thermal, stok, dan laporan penjualan.',
    title: 'Jasa Pembuatan Aplikasi Kasir (POS) untuk Toko dan Resto',
    description:
      'Jasa pembuatan aplikasi kasir online dengan scan barcode, cetak struk thermal, stok otomatis, dan laporan penjualan. Contoh nyata: KASIRA buatan Queensdev.',
    h1: 'Jasa Pembuatan Aplikasi Kasir',
    lead: 'Aplikasi point of sale yang mempercepat transaksi dan menjaga stok tetap akurat.',
    intro: [
      'Aplikasi kasir yang tepat membuat antrean lebih cepat, uang kas lebih mudah dicocokkan, dan stok tidak lagi selisih di akhir bulan. Berbeda dengan aplikasi kasir siap pakai, aplikasi yang dibuat khusus bisa mengikuti alur kerja toko Anda, termasuk aturan diskon, satuan barang, dan format struk.',
      'Kami sudah merancang dan membangun KASIRA, aplikasi kasir untuk toko modern dengan scan barcode, struk thermal, manajemen produk, riwayat transaksi, dan laporan penjualan. Pengalaman itu kami pakai untuk membangun aplikasi kasir sesuai kebutuhan bisnis Anda.',
    ],
    audience: ['Toko retail dan minimarket', 'Kafe, resto, dan kedai', 'Apotek dan toko bangunan', 'Bisnis dengan beberapa cabang dan gudang'],
    features: [
      { title: 'Scan barcode', text: 'Pakai scanner USB atau kamera HP untuk input barang.' },
      { title: 'Cetak struk thermal', text: 'Struk rapi dengan logo dan informasi toko Anda.' },
      { title: 'Stok otomatis', text: 'Stok berkurang setiap transaksi, dengan peringatan stok menipis.' },
      { title: 'Laporan penjualan', text: 'Harian, mingguan, per produk, dan per kasir.' },
      { title: 'Akses admin dan kasir', text: 'Kasir hanya bertransaksi, pemilik melihat semua laporan.' },
      { title: 'Jalan di HP dan tablet', text: 'Berbasis web, bisa dipakai tanpa install.' },
    ],
    plan: 'sistem',
    screen: 'kasira',
    faq: [
      {
        q: 'Apakah bisa dipakai tanpa internet?',
        a: 'Aplikasi berbasis web membutuhkan koneksi internet. Jika toko Anda sering terkendala sinyal, mode offline bisa didiskusikan saat konsultasi.',
      },
      {
        q: 'Printer dan scanner apa yang didukung?',
        a: 'Umumnya printer thermal 58 mm atau 80 mm dan scanner barcode USB atau Bluetooth. Kami cek kecocokan perangkat Anda sebelum pengerjaan.',
      },
      {
        q: 'Apakah bisa untuk banyak cabang?',
        a: 'Bisa. Setiap cabang punya stok dan kasir sendiri, dan pemilik bisa melihat laporan gabungan.',
      },
      {
        q: 'Bisa lihat contoh aplikasinya?',
        a: 'Bisa. Lihat preview KASIRA di bagian portofolio halaman utama.',
      },
    ],
    related: ['jasa-pembuatan-toko-online', 'jasa-pembuatan-sistem-erp', 'jasa-pembuatan-dashboard'],
  },
  {
    slug: 'jasa-pembuatan-aplikasi-hris-payroll',
    group: 'aplikasi',
    icon: 'users',
    name: 'HRIS & Payroll',
    short: 'Data karyawan, cuti, lembur, penggajian, dan slip gaji otomatis.',
    title: 'Jasa Pembuatan Aplikasi HRIS dan Payroll Karyawan',
    description:
      'Jasa pembuatan aplikasi HRIS dan payroll untuk data karyawan, cuti, lembur, penggajian, dan slip gaji otomatis. Dibuat sesuai aturan perusahaan Anda.',
    h1: 'Jasa Pembuatan Aplikasi HRIS dan Payroll',
    lead: 'Data karyawan, cuti, lembur, dan gaji tersimpan rapi di satu sistem.',
    intro: [
      'Mengelola karyawan dengan spreadsheet dan chat membuat HRD sibuk mengurus hal administratif. Pengajuan cuti tercecer, rekap lembur memakan waktu, dan hitung gaji di akhir bulan rawan salah. Aplikasi HRIS merapikan semua proses itu dalam satu alur yang jelas.',
      'Kami membangun HRIS yang mengikuti aturan perusahaan Anda, mulai dari jenis cuti, rumus lembur, tunjangan, potongan, sampai format slip gaji. Karyawan mengajukan cuti dari HP, atasan menyetujui dengan satu klik, dan payroll dihitung otomatis dari data absensi.',
    ],
    audience: [
      'Perusahaan dengan puluhan sampai ratusan karyawan',
      'Bisnis dengan karyawan shift dan lembur',
      'Perusahaan multi cabang',
      'HRD yang masih menghitung gaji manual',
    ],
    features: [
      { title: 'Database karyawan', text: 'Profil, kontrak, jabatan, dan dokumen dalam satu tempat.' },
      { title: 'Cuti dan izin', text: 'Pengajuan dari HP dengan persetujuan atasan berjenjang.' },
      { title: 'Lembur', text: 'Pengajuan dan rekap lembur langsung masuk ke perhitungan gaji.' },
      { title: 'Payroll otomatis', text: 'Gaji pokok, tunjangan, dan potongan dihitung sesuai aturan perusahaan.' },
      { title: 'Slip gaji digital', text: 'Karyawan mengunduh slip gaji sendiri dari akunnya.' },
      { title: 'Laporan HR', text: 'Kehadiran, biaya gaji per divisi, dan data karyawan siap diekspor.' },
    ],
    plan: 'sistem',
    screen: 'hris',
    faq: [
      {
        q: 'Apakah bisa digabung dengan aplikasi absensi?',
        a: 'Bisa, dan memang disarankan. Data kehadiran dari absensi langsung dipakai untuk menghitung lembur dan potongan gaji.',
      },
      {
        q: 'Apakah perhitungan BPJS dan PPh 21 bisa dimasukkan?',
        a: 'Bisa disesuaikan dengan skema yang dipakai perusahaan Anda. Rumus perhitungan kami konfirmasi bersama tim HR atau konsultan pajak Anda.',
      },
      {
        q: 'Apakah data karyawan aman?',
        a: 'Akses dibatasi per peran, kata sandi dienkripsi, dan setiap perubahan data penting tercatat di log aktivitas.',
      },
    ],
    related: ['jasa-pembuatan-aplikasi-absensi', 'jasa-pembuatan-sistem-erp', 'jasa-pembuatan-dashboard'],
  },
  {
    slug: 'jasa-pembuatan-aplikasi-absensi',
    group: 'aplikasi',
    icon: 'pin',
    name: 'Absensi Online',
    short: 'Absen lewat HP dengan validasi lokasi kantor dan foto wajah.',
    title: 'Jasa Pembuatan Aplikasi Absensi Online Lewat HP',
    description:
      'Jasa pembuatan aplikasi absensi online lewat HP dengan validasi lokasi kantor dan foto. Rekap kehadiran otomatis dan siap terhubung ke payroll.',
    h1: 'Jasa Pembuatan Aplikasi Absensi Online',
    lead: 'Absen lewat HP dengan validasi lokasi dan foto, rekap kehadiran langsung jadi.',
    intro: [
      'Mesin fingerprint hanya bisa dipakai di satu titik, sulit untuk karyawan lapangan, dan rekapnya tetap harus dipindahkan manual. Aplikasi absensi online memungkinkan karyawan absen dari HP masing masing, dengan lokasi dan foto sebagai bukti.',
      'Sistem mencatat jam masuk, jam pulang, keterlambatan, dan lokasi setiap absen. HRD tidak perlu lagi merekap dari kertas atau mesin, karena laporan kehadiran bisa diunduh kapan saja dan langsung dipakai untuk perhitungan gaji.',
    ],
    audience: [
      'Perusahaan dengan karyawan lapangan atau sales',
      'Bisnis multi cabang atau berbasis proyek',
      'Kantor yang ingin mengganti mesin fingerprint',
      'Tim dengan jadwal shift',
    ],
    features: [
      { title: 'Validasi lokasi', text: 'Absen hanya bisa dilakukan di radius lokasi kantor atau proyek.' },
      { title: 'Foto saat absen', text: 'Foto selfie tersimpan sebagai bukti kehadiran.' },
      { title: 'Jadwal shift', text: 'Atur shift pagi, siang, dan malam untuk setiap karyawan.' },
      { title: 'Rekap otomatis', text: 'Keterlambatan, ketidakhadiran, dan jam kerja terhitung sendiri.' },
      { title: 'Izin dari HP', text: 'Izin sakit atau cuti langsung tercatat di sistem.' },
      { title: 'Terhubung ke payroll', text: 'Data kehadiran dipakai untuk menghitung gaji.' },
    ],
    plan: 'sistem',
    screen: 'hris',
    faq: [
      {
        q: 'Apakah karyawan bisa memalsukan lokasi?',
        a: 'Kami memakai validasi radius dan foto saat absen. Pengecekan aplikasi lokasi palsu juga bisa ditambahkan untuk mempersempit celah kecurangan.',
      },
      {
        q: 'Apakah karyawan perlu install aplikasi?',
        a: 'Tidak wajib. Aplikasi berbasis web bisa dibuka dari browser HP. Versi Android bisa didiskusikan jika dibutuhkan.',
      },
      {
        q: 'Bisa untuk banyak lokasi kantor?',
        a: 'Bisa. Setiap karyawan dapat dihubungkan ke satu atau beberapa lokasi absen.',
      },
    ],
    related: ['jasa-pembuatan-aplikasi-hris-payroll', 'jasa-pembuatan-dashboard', 'jasa-pembuatan-aplikasi-custom'],
  },
  {
    slug: 'jasa-pembuatan-crm',
    group: 'aplikasi',
    icon: 'handshake',
    name: 'CRM',
    short: 'Kelola prospek, pelanggan, follow up, dan pipeline penjualan tim.',
    title: 'Jasa Pembuatan Aplikasi CRM untuk Tim Sales',
    description:
      'Jasa pembuatan aplikasi CRM untuk mengelola prospek, pelanggan, follow up, dan pipeline penjualan. Dibuat sesuai alur penjualan bisnis Anda.',
    h1: 'Jasa Pembuatan Aplikasi CRM',
    lead: 'Setiap prospek tercatat, setiap follow up terjadwal, dan pipeline penjualan terlihat jelas.',
    intro: [
      'Ketika data prospek tersebar di chat WhatsApp dan catatan pribadi sales, peluang mudah terlewat. Saat sales berhenti bekerja, kontak pelanggan ikut hilang. CRM menyimpan semua prospek dan riwayat komunikasi di satu sistem milik perusahaan.',
      'Kami membangun CRM sesuai tahapan penjualan Anda, misalnya prospek baru, penawaran, negosiasi, sampai closing. Manajer bisa melihat nilai pipeline, target per sales, dan prospek yang belum di follow up hari ini.',
    ],
    audience: ['Tim sales B2B', 'Properti, otomotif, dan asuransi', 'Agensi dan perusahaan jasa', 'Bisnis dengan banyak leads dari iklan'],
    features: [
      { title: 'Database prospek', text: 'Kontak, perusahaan, dan riwayat interaksi tersimpan rapi.' },
      { title: 'Pipeline penjualan', text: 'Tahapan deal dalam tampilan kanban yang mudah digeser.' },
      { title: 'Pengingat follow up', text: 'Jadwal telepon, meeting, dan kunjungan tidak terlewat.' },
      { title: 'Penawaran dan invoice', text: 'Buat dokumen penawaran langsung dari sistem.' },
      { title: 'Target dan kinerja', text: 'Pencapaian per sales dan per periode.' },
      { title: 'WhatsApp dan email', text: 'Notifikasi dan pesan terhubung dari dalam CRM.' },
    ],
    plan: 'sistem',
    screen: 'crm',
    faq: [
      {
        q: 'Apa bedanya CRM custom dengan CRM berlangganan?',
        a: 'CRM berlangganan dibayar per pengguna setiap bulan dan fiturnya umum. CRM custom dibayar sekali, mengikuti alur penjualan Anda, dan datanya sepenuhnya milik perusahaan.',
      },
      {
        q: 'Bisa impor data pelanggan dari Excel?',
        a: 'Bisa. Data lama dari Excel atau Google Sheets kami bantu impor saat serah terima.',
      },
      {
        q: 'Apakah leads dari website bisa masuk otomatis?',
        a: 'Bisa. Leads dari formulir website atau landing page dapat masuk otomatis ke CRM.',
      },
    ],
    related: ['jasa-pembuatan-dashboard', 'jasa-pembuatan-landing-page', 'jasa-pembuatan-sistem-erp'],
  },
  {
    slug: 'jasa-pembuatan-sistem-erp',
    group: 'aplikasi',
    icon: 'layers',
    name: 'Sistem Manajemen (ERP)',
    short: 'ERP ringan untuk pembelian, gudang, produksi, dan keuangan perusahaan.',
    title: 'Jasa Pembuatan Sistem ERP dan Manajemen Perusahaan',
    description:
      'Jasa pembuatan sistem manajemen perusahaan dan ERP ringan untuk pembelian, gudang, produksi, dan keuangan. Modul dibangun bertahap sesuai kebutuhan.',
    h1: 'Jasa Pembuatan Sistem Manajemen Perusahaan (ERP)',
    lead: 'Pembelian, gudang, produksi, dan keuangan terhubung dalam satu sistem.',
    intro: [
      'Saat bisnis tumbuh, data mulai tersebar di banyak file dan aplikasi yang tidak saling terhubung. Bagian pembelian tidak tahu stok gudang, gudang tidak tahu jadwal produksi, dan keuangan menunggu rekap dari semua divisi. ERP menyatukan alur itu sehingga setiap divisi bekerja dari data yang sama.',
      'Kami membangun ERP ringan secara bertahap, dimulai dari modul yang paling mendesak. Tim bisa langsung merasakan manfaatnya, investasi lebih terkendali, dan modul berikutnya dibangun di atas fondasi yang sudah teruji.',
    ],
    audience: [
      'Distributor dan grosir',
      'Pabrik dan usaha produksi',
      'Perusahaan dengan beberapa gudang',
      'Bisnis yang ingin mengganti rekap manual antar divisi',
    ],
    features: [
      { title: 'Pembelian', text: 'Permintaan barang, purchase order, dan penerimaan dari supplier.' },
      { title: 'Gudang dan inventori', text: 'Stok masuk keluar, transfer antar gudang, dan stock opname dengan barcode.' },
      { title: 'Penjualan', text: 'Sales order, surat jalan, dan invoice.' },
      { title: 'Produksi', text: 'Bahan baku, perintah kerja, dan hasil produksi.' },
      { title: 'Keuangan', text: 'Hutang, piutang, kas, dan laporan laba rugi sederhana.' },
      { title: 'Approval berjenjang', text: 'Dokumen penting disetujui sesuai wewenang masing masing.' },
    ],
    plan: 'sistem',
    screen: 'inventory',
    faq: [
      {
        q: 'Apakah semua modul harus dibangun sekaligus?',
        a: 'Tidak. Kami sarankan mulai dari satu atau dua modul paling penting, lalu menambah modul lain secara bertahap.',
      },
      {
        q: 'Bisa terhubung dengan aplikasi akuntansi yang sudah dipakai?',
        a: 'Bisa jika aplikasi tersebut menyediakan API atau fitur impor data. Kami cek kemungkinan integrasinya saat konsultasi.',
      },
      {
        q: 'Berapa lama pengerjaannya?',
        a: 'Satu modul biasanya 30 sampai 60 hari kerja, tergantung kompleksitas alur dan jumlah pengguna.',
      },
    ],
    related: ['jasa-pembuatan-dashboard', 'jasa-pembuatan-aplikasi-kasir', 'jasa-pembuatan-aplikasi-hris-payroll'],
  },
  {
    slug: 'jasa-pembuatan-aplikasi-custom',
    group: 'aplikasi',
    icon: 'code',
    name: 'Aplikasi Custom',
    short: 'Punya alur kerja unik? Kami bangun sistem yang mengikuti cara kerja Anda.',
    title: 'Jasa Pembuatan Aplikasi Web Custom Sesuai Alur Kerja',
    description:
      'Jasa pembuatan aplikasi web custom untuk alur kerja unik: reservasi, portal member, approval, sampai integrasi API. Konsultasi gratis sebelum pengerjaan.',
    h1: 'Jasa Pembuatan Aplikasi Web Custom',
    lead: 'Sistem yang mengikuti cara kerja bisnis Anda, bukan sebaliknya.',
    intro: [
      'Aplikasi siap pakai sering memaksa bisnis mengubah cara kerja yang sudah berjalan baik. Jika alur Anda unik, misalnya sistem reservasi dengan aturan khusus, portal member, atau proses approval berlapis, aplikasi custom adalah pilihan yang lebih masuk akal untuk jangka panjang.',
      'Prosesnya dimulai dari memetakan alur kerja bersama tim Anda, lalu tampilan dirancang dan disetujui sebelum masuk ke tahap coding. Aplikasi dibangun dengan teknologi modern seperti Next.js, Laravel, dan PostgreSQL, sehingga mudah dikembangkan lagi nanti.',
    ],
    audience: [
      'Klinik, salon, dan bengkel dengan sistem booking',
      'Komunitas dan lembaga dengan portal member',
      'Perusahaan dengan proses approval khusus',
      'Bisnis yang ingin menghubungkan beberapa sistem lama',
    ],
    features: [
      { title: 'Reservasi dan jadwal', text: 'Booking online dengan slot waktu dan pengingat otomatis.' },
      { title: 'Portal pelanggan', text: 'Login, riwayat transaksi, dan dokumen untuk setiap member.' },
      { title: 'Alur approval', text: 'Pengajuan dan persetujuan sesuai struktur organisasi.' },
      { title: 'Integrasi API', text: 'Payment gateway, WhatsApp API, ekspedisi, atau sistem lama.' },
      { title: 'Notifikasi', text: 'WhatsApp, email, dan notifikasi di dalam aplikasi.' },
      { title: 'Versi Android', text: 'Bisa didiskusikan jika aplikasi perlu dipasang di HP.' },
    ],
    plan: 'custom',
    screen: 'clinic',
    faq: [
      {
        q: 'Bagaimana harga aplikasi custom ditentukan?',
        a: 'Setelah konsultasi, kami susun ruang lingkup fitur, timeline, dan harga. Anda menyetujui penawaran sebelum pengerjaan dimulai.',
      },
      {
        q: 'Apakah source code menjadi milik saya?',
        a: 'Ya. Source code, akses admin, dan dokumentasi diserahkan setelah pelunasan.',
      },
      {
        q: 'Bisa mengembangkan aplikasi yang sudah ada?',
        a: 'Bisa, setelah kami meninjau kode dan dokumentasinya. Hasil tinjauan menentukan apakah aplikasi lebih baik dikembangkan atau dibangun ulang.',
      },
    ],
    related: ['jasa-pembuatan-sistem-erp', 'jasa-pembuatan-crm', 'jasa-pembuatan-website-company-profile'],
  },
];

export const SERVICE_GROUPS: { id: ServiceGroup; label: string; text: string }[] = [
  { id: 'website', label: 'Website', text: 'Untuk tampil dan berjualan di internet' },
  { id: 'aplikasi', label: 'Aplikasi bisnis', text: 'Untuk operasional yang lebih rapi' },
];

export const serviceHref = (slug: string) => `/layanan/${slug}`;

export function getService(slug: string) {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}

export function servicesIn(group: ServiceGroup) {
  return SERVICE_PAGES.filter((s) => s.group === group);
}

/* ---------- Dua bahasa ---------- */

const SERVICE_PAGES_EN: ServicePage[] = SERVICE_PAGES.map((s) => ({ ...s, ...SERVICE_TEXT_EN[s.slug] }));

export function servicesFor(lang: Lang) {
  return lang === 'en' ? SERVICE_PAGES_EN : SERVICE_PAGES;
}

export function getServiceIn(lang: Lang, slug: string) {
  return servicesFor(lang).find((s) => s.slug === slug);
}

export function servicesInLang(lang: Lang, group: ServiceGroup) {
  return servicesFor(lang).filter((s) => s.group === group);
}

export function serviceGroups(lang: Lang) {
  return lang === 'en' ? SERVICE_GROUPS.map((g) => ({ ...g, ...SERVICE_GROUPS_EN[g.id] })) : SERVICE_GROUPS;
}
