/*
 * Artikel blog Queensdev. Setiap artikel menjawab satu pertanyaan yang sering
 * dicari calon klien di Google, lalu mengarahkan ke halaman layanan yang relevan.
 *
 * Teks paragraf mendukung dua format sederhana:
 *   [teks link](/alamat)   dan   **teks tebal**
 *
 * Harga dan durasi mengikuti PLANS di site.ts. Jika paket berubah, perbarui juga di sini.
 */

import type { Lang } from './i18n';
import { ARTICLE_TEXT_EN } from './articles-en';

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'note'; text: string };

export type Article = {
  slug: string;
  category: 'Biaya' | 'Panduan' | 'Aplikasi bisnis';
  /** Judul untuk Google, maksimal sekitar 60 karakter. */
  title: string;
  /** Deskripsi untuk Google, sekitar 150 karakter. */
  description: string;
  h1: string;
  lead: string;
  published: string;
  updated: string;
  minutes: number;
  keywords: string[];
  body: Block[];
  faq: { q: string; a: string }[];
  /** Slug halaman layanan yang relevan. */
  services: string[];
};

export const ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'biaya-pembuatan-website',
    category: 'Biaya',
    title: 'Biaya Pembuatan Website 2026: Rincian Harga Lengkap',
    description:
      'Berapa biaya pembuatan website di 2026? Rincian harga landing page, company profile, toko online, dan aplikasi, plus biaya tahunan yang sering terlupa.',
    h1: 'Biaya pembuatan website di 2026: rincian lengkap dan cara menghitungnya',
    lead:
      'Harga jasa pembuatan website bisa mulai dari satu juta sampai puluhan juta rupiah. Selisihnya bukan kebetulan. Artikel ini menjelaskan dari mana angka itu datang, supaya Anda bisa menyusun anggaran yang masuk akal dan tidak kaget di tengah jalan.',
    published: '2026-12-18',
    updated: '2026-12-18',
    minutes: 7,
    keywords: ['biaya pembuatan website', 'harga pembuatan website', 'harga jasa website', 'biaya website company profile', 'biaya toko online'],
    body: [
      { type: 'h2', text: 'Kisaran biaya berdasarkan jenis website' },
      {
        type: 'p',
        text: 'Faktor terbesar yang menentukan harga adalah jenis website yang Anda butuhkan. Semakin banyak halaman dan fitur yang harus dibangun, semakin lama pengerjaannya, dan semakin tinggi biayanya. Berikut kisaran umum di pasar Indonesia untuk website yang dibuat oleh jasa profesional, bukan template jadi.',
      },
      {
        type: 'table',
        head: ['Jenis website', 'Kisaran umum', 'Waktu pengerjaan', 'Cocok untuk'],
        rows: [
          ['Landing page', 'Rp 1,5 juta sampai 5 juta', '1 sampai 2 minggu', 'Promosi satu produk, iklan, peluncuran'],
          ['Company profile', 'Rp 3 juta sampai 10 juta', '2 sampai 3 minggu', 'Perusahaan, jasa profesional, UMKM yang ingin terlihat kredibel'],
          ['Toko online', 'Rp 6 juta sampai 25 juta', '4 sampai 6 minggu', 'Bisnis yang ingin menerima pesanan dan pembayaran sendiri'],
          ['Aplikasi web atau sistem', 'Mulai Rp 12 juta', '1 sampai 3 bulan', 'Kasir, HRIS, CRM, dashboard, dan proses internal'],
        ],
      },
      {
        type: 'p',
        text: 'Di Queensdev, paket [landing page](/layanan/jasa-pembuatan-landing-page) mulai Rp 1,5 juta, [company profile](/layanan/jasa-pembuatan-website-company-profile) Rp 3,5 juta, [toko online](/layanan/jasa-pembuatan-toko-online) Rp 6,5 juta, dan aplikasi bisnis mulai Rp 12 juta. Semua paket website sudah termasuk domain dan hosting untuk tahun pertama.',
      },

      { type: 'h2', text: 'Komponen yang membentuk harga website' },
      { type: 'p', text: 'Satu angka penawaran biasanya terdiri dari beberapa komponen. Mengetahuinya membantu Anda membandingkan penawaran dari beberapa jasa secara adil.' },
      {
        type: 'list',
        items: [
          '**Domain**, yaitu alamat website seperti namabisnis.com atau namabisnis.id. Dibayar per tahun, umumnya ratusan ribu rupiah.',
          '**Hosting**, yaitu server tempat website disimpan. Untuk website bisnis kecil, biayanya sekitar beberapa ratus ribu sampai satu jutaan per tahun.',
          '**Desain**, mulai dari struktur halaman, tampilan di HP dan laptop, sampai detail warna dan tipografi yang sesuai merek Anda.',
          '**Pengembangan**, yaitu proses membangun website agar cepat, aman, dan bisa dikelola. Bagian ini paling besar porsinya pada toko online dan aplikasi.',
          '**Konten**, berupa teks, foto, dan video. Jika Anda belum punya, penulisan konten bisa menjadi biaya tambahan.',
          '**Perawatan**, seperti update, backup, dan perbaikan setelah website online.',
        ],
      },

      { type: 'h2', text: 'Faktor yang membuat harga naik atau turun' },
      { type: 'h3', text: '1. Jumlah halaman' },
      {
        type: 'p',
        text: 'Landing page hanya satu halaman panjang, sementara company profile biasanya berisi beranda, tentang kami, layanan, portofolio, artikel, dan kontak. Setiap halaman tambahan berarti desain dan konten tambahan.',
      },
      { type: 'h3', text: '2. Fitur khusus' },
      {
        type: 'p',
        text: 'Formulir sederhana tidak menambah banyak biaya. Lain halnya dengan pembayaran online, cek ongkir otomatis, login member, atau integrasi ke sistem lain. Fitur seperti ini membutuhkan pengembangan dan pengujian yang lebih lama.',
      },
      { type: 'h3', text: '3. Desain custom atau template' },
      {
        type: 'p',
        text: 'Template lebih murah karena tampilannya sudah jadi, tetapi bisa jadi mirip dengan ratusan website lain. Desain custom dibuat khusus untuk merek Anda sehingga lebih mudah dikenali dan dipercaya calon pelanggan.',
      },
      { type: 'h3', text: '4. Siapa yang menyiapkan konten' },
      {
        type: 'p',
        text: 'Proyek paling sering mundur karena menunggu teks dan foto dari klien. Jika jasa website ikut menulis konten yang jelas dan ramah SEO, biaya memang bertambah, tetapi website bisa online lebih cepat dan lebih mudah ditemukan di Google.',
      },

      { type: 'h2', text: 'Biaya tahunan setelah website online' },
      {
        type: 'p',
        text: 'Banyak pemilik bisnis hanya menghitung biaya pembuatan, lalu terkejut saat tagihan tahun kedua datang. Siapkan anggaran untuk:',
      },
      {
        type: 'list',
        items: [
          'Perpanjangan domain setiap tahun.',
          'Perpanjangan hosting setiap tahun.',
          'Perawatan bulanan jika Anda tidak punya tim teknis sendiri. Di Queensdev biayanya Rp 350 ribu per bulan untuk update konten, backup, monitoring, dan perbaikan kecil.',
        ],
      },
      {
        type: 'note',
        text: 'Pastikan domain terdaftar atas nama bisnis Anda, bukan atas nama jasa pembuatnya. Dengan begitu Anda tetap memegang kendali penuh jika suatu hari ingin pindah vendor.',
      },

      { type: 'h2', text: 'Cara menghemat tanpa mengorbankan kualitas' },
      {
        type: 'list',
        items: [
          'Mulai dari kebutuhan inti. Banyak bisnis cukup memulai dengan landing page, lalu naik ke company profile saat sudah jelas apa yang paling dicari pelanggan.',
          'Siapkan konten sejak awal: logo, foto produk, daftar layanan, dan kontak. Proyek jadi lebih cepat dan revisi lebih sedikit.',
          'Minta rincian ruang lingkup tertulis. Penawaran yang jelas mencegah biaya tambahan yang tidak terduga.',
          'Bandingkan isi paket, bukan hanya harga. Garansi, revisi, domain, hosting, dan pelatihan admin semuanya bernilai.',
        ],
      },

      { type: 'h2', text: 'Kesimpulan' },
      {
        type: 'p',
        text: 'Biaya pembuatan website ditentukan oleh jenis website, jumlah halaman, fitur, desain, dan konten. Hitung juga biaya tahunannya agar anggaran tidak meleset. Jika Anda ingin angka yang pasti untuk kebutuhan Anda, lihat [paket harga Queensdev](/#harga) atau ceritakan kebutuhan Anda lewat konsultasi gratis.',
      },
    ],
    faq: [
      {
        q: 'Berapa biaya membuat website sederhana?',
        a: 'Website sederhana seperti landing page umumnya mulai dari Rp 1,5 juta. Di Queensdev, harga tersebut sudah termasuk domain dan hosting tahun pertama.',
      },
      {
        q: 'Kenapa harga jasa website bisa berbeda jauh?',
        a: 'Perbedaannya datang dari jumlah halaman, fitur, desain custom atau template, siapa yang menyiapkan konten, dan layanan setelah website online seperti garansi dan perawatan.',
      },
      {
        q: 'Biaya apa saja yang perlu dibayar setiap tahun?',
        a: 'Perpanjangan domain dan hosting. Jika ingin website selalu diperbarui tanpa repot, tambahkan biaya perawatan bulanan.',
      },
    ],
    services: ['jasa-pembuatan-landing-page', 'jasa-pembuatan-website-company-profile', 'jasa-pembuatan-toko-online'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'cara-memilih-jasa-pembuatan-website',
    category: 'Panduan',
    title: 'Cara Memilih Jasa Pembuatan Website: 9 Hal Wajib Dicek',
    description:
      'Panduan memilih jasa pembuatan website yang tepat: cek portofolio, kejelasan harga, kepemilikan domain, garansi, dan tanda bahaya yang perlu dihindari.',
    h1: 'Cara memilih jasa pembuatan website: 9 hal yang wajib dicek sebelum membayar',
    lead:
      'Memilih jasa website yang salah bisa membuat uang, waktu, dan reputasi bisnis terbuang. Gunakan sembilan poin berikut sebagai daftar periksa sebelum Anda menandatangani penawaran atau membayar uang muka.',
    published: '2026-12-18',
    updated: '2026-12-18',
    minutes: 6,
    keywords: ['jasa pembuatan website', 'cara memilih jasa website', 'jasa website terpercaya', 'tips memilih web developer'],
    body: [
      { type: 'h2', text: '1. Portofolio yang bisa dibuka, bukan hanya gambar' },
      {
        type: 'p',
        text: 'Minta contoh proyek yang benar-benar dibangun oleh jasa tersebut. Lebih baik lagi jika Anda bisa melihat tampilan aplikasinya secara langsung, seperti [studi kasus KASIRA](/portofolio/kasira) yang kami bangun dari nol. Perhatikan apakah gayanya cocok dengan bisnis Anda dan apakah websitenya tetap rapi saat dibuka di HP.',
      },
      { type: 'h2', text: '2. Harga dan ruang lingkup tertulis' },
      {
        type: 'p',
        text: 'Penawaran yang baik menjelaskan jumlah halaman, fitur, jumlah revisi, durasi, dan apa saja yang tidak termasuk. Hindari kesepakatan yang hanya lewat obrolan tanpa rincian, karena di situlah biaya tambahan sering muncul.',
      },
      { type: 'h2', text: '3. Domain dan akses milik Anda' },
      {
        type: 'p',
        text: 'Domain sebaiknya terdaftar atas nama bisnis Anda. Pastikan juga Anda mendapat akses admin dan, untuk website custom, salinan kode sumbernya. Ini melindungi Anda jika suatu saat ingin pindah vendor.',
      },
      { type: 'h2', text: '4. Tampilan di HP dan kecepatan' },
      {
        type: 'p',
        text: 'Sebagian besar pengunjung website bisnis di Indonesia datang dari HP. Website yang lambat atau berantakan di layar kecil akan ditinggalkan sebelum pengunjung membaca penawaran Anda. Tanyakan bagaimana jasa tersebut menguji kecepatan dan tampilan di berbagai perangkat.',
      },
      { type: 'h2', text: '5. SEO dasar sudah termasuk' },
      {
        type: 'p',
        text: 'Website yang bagus tetapi tidak muncul di Google kehilangan banyak calon pelanggan. Minimal, jasa website harus menyiapkan judul dan deskripsi halaman, struktur heading yang benar, sitemap, data terstruktur, dan pendaftaran ke Google Search Console.',
      },
      { type: 'h2', text: '6. Garansi dan revisi yang jelas' },
      {
        type: 'p',
        text: 'Tanyakan berapa kali revisi yang termasuk dan berapa lama garansi perbaikan bug setelah serah terima. Di Queensdev, garansi perbaikan bug berlaku 30 hari untuk website dan 3 bulan untuk aplikasi.',
      },
      { type: 'h2', text: '7. Komunikasi yang cepat dan jelas' },
      {
        type: 'p',
        text: 'Perhatikan cara mereka membalas pesan pertama Anda. Jasa yang menjelaskan dengan bahasa sederhana, memberi jadwal yang jelas, dan melaporkan progres secara rutin biasanya juga lebih rapi saat mengerjakan proyek.',
      },
      { type: 'h2', text: '8. Skema pembayaran yang wajar' },
      {
        type: 'p',
        text: 'Skema umum adalah uang muka di awal dan pelunasan setelah website selesai dan Anda setujui. Berhati-hatilah jika diminta membayar penuh di depan sebelum melihat desain atau progres apa pun.',
      },
      { type: 'h2', text: '9. Dukungan setelah website online' },
      {
        type: 'p',
        text: 'Website perlu diperbarui seiring bisnis berkembang. Tanyakan apakah tersedia perawatan bulanan, pelatihan admin, dan berapa biaya jika Anda ingin menambah halaman atau fitur di kemudian hari.',
      },

      { type: 'h2', text: 'Tanda bahaya yang sebaiknya dihindari' },
      {
        type: 'list',
        items: [
          'Harga sangat murah tanpa rincian apa saja yang didapat.',
          'Menjanjikan halaman pertama Google dalam hitungan hari.',
          'Tidak bersedia mendaftarkan domain atas nama Anda.',
          'Tidak punya portofolio yang bisa diperiksa.',
          'Tidak ada kontrak atau penawaran tertulis.',
        ],
      },

      { type: 'h2', text: 'Pertanyaan yang bisa Anda kirim ke calon vendor' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Apa saja yang termasuk dalam harga ini, dan apa yang tidak?',
          'Berapa lama pengerjaannya dan berapa kali revisi?',
          'Atas nama siapa domain akan didaftarkan?',
          'Apakah website sudah termasuk SEO dasar dan pendaftaran ke Google?',
          'Berapa lama garansinya dan bagaimana jika ada bug setelah itu?',
        ],
      },
      {
        type: 'p',
        text: 'Anda juga bisa mengajukan semua pertanyaan di atas kepada kami. Lihat [paket dan isi layanan Queensdev](/#harga), atau mulai dari [daftar layanan](/layanan) untuk melihat mana yang paling cocok.',
      },
    ],
    faq: [
      {
        q: 'Lebih baik pakai jasa website atau buat sendiri dengan template?',
        a: 'Template cocok untuk mencoba atau kebutuhan pribadi. Untuk bisnis yang ingin terlihat kredibel, mudah ditemukan di Google, dan siap berkembang, jasa website profesional biasanya lebih hemat waktu dan hasilnya lebih rapi.',
      },
      {
        q: 'Apakah jasa website bisa menjamin halaman pertama Google?',
        a: 'Tidak ada yang bisa menjamin peringkat tertentu di Google. Yang bisa dijamin adalah fondasi SEO yang benar: struktur halaman, kecepatan, konten yang relevan, dan pendaftaran ke Google Search Console.',
      },
    ],
    services: ['jasa-pembuatan-website-company-profile', 'jasa-pembuatan-landing-page', 'jasa-pembuatan-aplikasi-custom'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'landing-page-vs-company-profile',
    category: 'Panduan',
    title: 'Landing Page vs Company Profile: Mana yang Anda Butuhkan?',
    description:
      'Apa beda landing page dan website company profile? Bandingkan tujuan, jumlah halaman, harga, dan waktu pengerjaan, lalu pilih yang paling cocok untuk bisnis Anda.',
    h1: 'Landing page vs website company profile: bedanya dan mana yang Anda butuhkan',
    lead:
      'Dua jenis website ini paling sering ditanyakan pemilik bisnis yang baru mulai online. Keduanya sama-sama penting, tetapi tujuannya berbeda. Memilih yang tepat sejak awal membuat anggaran lebih efektif.',
    published: '2026-12-18',
    updated: '2026-12-18',
    minutes: 5,
    keywords: ['landing page adalah', 'perbedaan landing page dan website', 'website company profile', 'landing page vs company profile'],
    body: [
      { type: 'h2', text: 'Apa itu landing page?' },
      {
        type: 'p',
        text: 'Landing page adalah satu halaman yang dirancang untuk satu tujuan, misalnya membuat pengunjung menghubungi Anda lewat WhatsApp, mendaftar acara, atau membeli satu produk. Semua isi halaman mengarah ke satu tombol aksi, sehingga sangat cocok untuk iklan dan kampanye promosi.',
      },
      { type: 'h2', text: 'Apa itu website company profile?' },
      {
        type: 'p',
        text: 'Website company profile adalah website beberapa halaman yang memperkenalkan bisnis secara utuh: siapa Anda, layanan apa yang ditawarkan, bukti pekerjaan, artikel, dan cara menghubungi. Tujuannya membangun kepercayaan, terutama bagi calon klien yang membandingkan beberapa penyedia sebelum memutuskan.',
      },
      { type: 'h2', text: 'Perbandingan singkat' },
      {
        type: 'table',
        head: ['', 'Landing page', 'Company profile'],
        rows: [
          ['Tujuan utama', 'Satu aksi: chat, daftar, atau beli', 'Membangun kepercayaan dan menjelaskan bisnis'],
          ['Jumlah halaman', 'Satu halaman panjang', 'Beberapa halaman, biasanya 5 sampai 8'],
          ['Cocok untuk', 'Iklan, promo, peluncuran produk', 'Perusahaan, jasa profesional, tender, kerja sama'],
          ['Peluang di Google', 'Terbatas pada satu topik', 'Lebih luas karena banyak halaman dan artikel'],
          ['Harga di Queensdev', 'Rp 1,5 juta', 'Rp 3,5 juta'],
          ['Waktu pengerjaan', '5 sampai 7 hari kerja', '10 sampai 14 hari kerja'],
        ],
      },
      { type: 'h2', text: 'Kapan sebaiknya memilih landing page' },
      {
        type: 'list',
        items: [
          'Anda akan menjalankan iklan Meta, TikTok, atau Google untuk satu produk atau promo.',
          'Bisnis Anda baru mulai dan ingin segera online dengan anggaran terbatas.',
          'Anda butuh halaman pendaftaran acara, kelas, atau pre-order.',
        ],
      },
      { type: 'h2', text: 'Kapan sebaiknya memilih company profile' },
      {
        type: 'list',
        items: [
          'Calon klien Anda adalah perusahaan yang akan memeriksa kredibilitas sebelum bekerja sama.',
          'Anda menawarkan beberapa layanan yang masing-masing perlu dijelaskan.',
          'Anda ingin mendapat pengunjung dari Google lewat artikel dan halaman layanan.',
          'Anda perlu menampilkan portofolio, sertifikat, atau daftar klien.',
        ],
      },
      { type: 'note', text: 'Tidak harus memilih selamanya. Banyak klien kami memulai dengan landing page, lalu menambah halaman lain saat bisnisnya tumbuh.' },
      { type: 'h2', text: 'Kesimpulan' },
      {
        type: 'p',
        text: 'Pilih landing page jika Anda butuh hasil cepat dari satu penawaran. Pilih company profile jika Anda ingin dipercaya dan ditemukan dalam jangka panjang. Detail fitur masing-masing ada di halaman [jasa pembuatan landing page](/layanan/jasa-pembuatan-landing-page) dan [jasa pembuatan website company profile](/layanan/jasa-pembuatan-website-company-profile).',
      },
    ],
    faq: [
      {
        q: 'Apakah landing page bisa muncul di Google?',
        a: 'Bisa, terutama untuk kata kunci yang sangat spesifik sesuai isi halamannya. Untuk menjangkau lebih banyak pencarian, website dengan beberapa halaman dan artikel biasanya lebih efektif.',
      },
      {
        q: 'Apakah landing page bisa diubah menjadi company profile nanti?',
        a: 'Bisa. Desain dan domain yang sama tetap dipakai, lalu halaman baru ditambahkan sesuai kebutuhan.',
      },
    ],
    services: ['jasa-pembuatan-landing-page', 'jasa-pembuatan-website-company-profile'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'aplikasi-kasir-untuk-umkm',
    category: 'Aplikasi bisnis',
    title: 'Aplikasi Kasir untuk UMKM: Fitur Wajib dan Biayanya',
    description:
      'Fitur wajib aplikasi kasir untuk UMKM, perbandingan aplikasi langganan dan aplikasi custom, serta kapan bisnis Anda sebaiknya membuat aplikasi kasir sendiri.',
    h1: 'Aplikasi kasir untuk UMKM: fitur wajib, pilihan, dan kisaran biayanya',
    lead:
      'Mencatat penjualan di buku atau spreadsheet masih bisa berjalan saat toko masih kecil. Begitu transaksi bertambah, selisih kas, stok yang tidak cocok, dan laporan yang terlambat mulai menghabiskan waktu. Di sinilah aplikasi kasir membantu.',
    published: '2026-12-18',
    updated: '2026-12-18',
    minutes: 6,
    keywords: ['aplikasi kasir umkm', 'aplikasi kasir online', 'aplikasi pos', 'jasa pembuatan aplikasi kasir', 'harga aplikasi kasir'],
    body: [
      { type: 'h2', text: 'Kenapa UMKM butuh aplikasi kasir' },
      {
        type: 'list',
        items: [
          '**Transaksi lebih cepat.** Barang cukup di-scan, total dan kembalian dihitung otomatis.',
          '**Stok selalu terbaru.** Setiap penjualan langsung mengurangi stok, jadi Anda tahu kapan harus belanja lagi.',
          '**Laporan tanpa rekap manual.** Omzet harian, produk terlaris, dan laba kotor tersedia kapan saja.',
          '**Lebih aman.** Setiap transaksi tercatat atas nama kasir yang melayani, sehingga selisih kas mudah ditelusuri.',
        ],
      },
      { type: 'h2', text: 'Fitur wajib aplikasi kasir' },
      {
        type: 'list',
        items: [
          'Scan barcode atau QR produk, serta pencarian cepat berdasarkan nama atau SKU.',
          'Cetak struk ke printer thermal dan kirim struk digital.',
          'Berbagai metode bayar: tunai, QRIS, transfer, dan kartu.',
          'Manajemen produk dengan kategori, varian, harga, dan stok.',
          'Riwayat transaksi yang bisa dicari dan difilter.',
          'Laporan penjualan harian, mingguan, dan bulanan yang bisa diekspor.',
          'Hak akses berbeda untuk pemilik, admin, dan kasir.',
          'Tetap nyaman dipakai di HP dan tablet, bukan hanya komputer.',
        ],
      },
      { type: 'h2', text: 'Aplikasi langganan atau aplikasi custom?' },
      {
        type: 'table',
        head: ['', 'Aplikasi langganan', 'Aplikasi custom'],
        rows: [
          ['Biaya awal', 'Rendah', 'Lebih tinggi, mulai Rp 12 juta di Queensdev'],
          ['Biaya bulanan', 'Ada, sering per kasir atau per outlet', 'Hanya server dan perawatan'],
          ['Alur kerja', 'Mengikuti aplikasi', 'Mengikuti cara kerja toko Anda'],
          ['Tampilan dan merek', 'Merek penyedia aplikasi', 'Merek bisnis Anda sendiri'],
          ['Integrasi', 'Terbatas pada yang disediakan', 'Bisa dihubungkan ke sistem lain sesuai kebutuhan'],
          ['Kepemilikan data', 'Tersimpan di penyedia', 'Sepenuhnya milik Anda'],
        ],
      },
      { type: 'h2', text: 'Kapan aplikasi kasir custom masuk akal' },
      {
        type: 'list',
        items: [
          'Bisnis Anda punya alur khusus, misalnya harga grosir bertingkat, paket bundling, atau sistem titip jual.',
          'Anda punya beberapa cabang dan ingin laporan tergabung dalam satu dashboard.',
          'Biaya langganan per kasir atau per outlet sudah terasa berat.',
          'Anda ingin aplikasi kasir terhubung dengan toko online, gudang, atau akuntansi.',
        ],
      },
      { type: 'h2', text: 'Contoh nyata: KASIRA' },
      {
        type: 'p',
        text: 'KASIRA adalah aplikasi kasir yang kami rancang dan bangun dari nol untuk toko modern. Ada layar kasir dengan scan barcode, keranjang, struk thermal, manajemen produk, riwayat transaksi, dan dashboard ringkasan penjualan. Lihat tampilannya di [studi kasus KASIRA](/portofolio/kasira).',
      },
      { type: 'h2', text: 'Kesimpulan' },
      {
        type: 'p',
        text: 'Untuk toko yang baru mulai, aplikasi langganan sering sudah cukup. Saat transaksi, cabang, dan kebutuhan laporan bertambah, aplikasi kasir custom memberi kendali penuh atas alur kerja, data, dan biaya jangka panjang. Jika Anda sedang mempertimbangkannya, pelajari [jasa pembuatan aplikasi kasir](/layanan/jasa-pembuatan-aplikasi-kasir) kami.',
      },
    ],
    faq: [
      {
        q: 'Apakah aplikasi kasir bisa dipakai di HP?',
        a: 'Bisa. Aplikasi kasir berbasis web dapat dibuka di HP, tablet, dan laptop tanpa perlu instal, selama ada koneksi internet.',
      },
      {
        q: 'Berapa biaya membuat aplikasi kasir sendiri?',
        a: 'Di Queensdev, aplikasi bisnis termasuk aplikasi kasir dimulai dari Rp 12 juta. Harga akhir bergantung pada jumlah modul, seperti multi cabang, gudang, atau integrasi ke toko online.',
      },
    ],
    services: ['jasa-pembuatan-aplikasi-kasir', 'jasa-pembuatan-dashboard', 'jasa-pembuatan-sistem-erp'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'berapa-lama-membuat-website',
    category: 'Panduan',
    title: 'Berapa Lama Membuat Website? Tahapan dan Estimasinya',
    description:
      'Estimasi waktu membuat landing page, company profile, toko online, dan aplikasi, lengkap dengan tahapan pengerjaan dan tips agar website Anda cepat online.',
    h1: 'Berapa lama membuat website? Tahapan dan estimasi waktunya',
    lead:
      'Jawabannya bisa satu minggu, bisa juga dua bulan. Semua bergantung pada jenis website, kesiapan konten, dan seberapa cepat keputusan diambil. Berikut gambaran realistis supaya Anda bisa merencanakan peluncuran dengan tenang.',
    published: '2026-12-18',
    updated: '2026-12-18',
    minutes: 5,
    keywords: ['berapa lama membuat website', 'lama pembuatan website', 'tahapan membuat website', 'proses pembuatan website'],
    body: [
      { type: 'h2', text: 'Estimasi waktu berdasarkan jenis website' },
      {
        type: 'table',
        head: ['Jenis website', 'Estimasi di Queensdev'],
        rows: [
          ['Landing page', '5 sampai 7 hari kerja'],
          ['Company profile', '10 sampai 14 hari kerja'],
          ['Toko online', '21 sampai 30 hari kerja'],
          ['Aplikasi bisnis', '30 sampai 60 hari kerja, tergantung jumlah modul'],
        ],
      },
      {
        type: 'p',
        text: 'Waktu di atas dihitung sejak brief disepakati dan konten utama sudah tersedia. Hari libur nasional tidak termasuk hari kerja.',
      },
      { type: 'h2', text: 'Tahapan pembuatan website' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Konsultasi dan brief.** Kami memahami tujuan, target pelanggan, dan contoh website yang Anda sukai.',
          '**Struktur dan desain.** Susunan halaman dan tampilan dibuat lebih dulu agar Anda bisa memberi masukan sebelum masuk ke pengembangan.',
          '**Pengembangan.** Desain yang disetujui dibangun menjadi website yang cepat dan rapi di HP maupun laptop.',
          '**Konten dan SEO.** Teks, foto, judul halaman, dan data terstruktur dipasang agar mudah ditemukan di Google.',
          '**Revisi dan pengujian.** Anda mencoba website, kami perbaiki, lalu diuji di berbagai perangkat dan browser.',
          '**Online dan serah terima.** Website dihubungkan ke domain, didaftarkan ke Google Search Console, dan Anda mendapat akses serta panduan admin.',
        ],
      },
      { type: 'h2', text: 'Hal yang paling sering membuat proyek mundur' },
      {
        type: 'list',
        items: [
          'Konten seperti teks layanan, foto produk, atau logo belum siap.',
          'Masukan dikumpulkan dari terlalu banyak orang sehingga keputusan lambat.',
          'Perubahan besar di tengah jalan, misalnya menambah fitur pembayaran setelah desain disetujui.',
          'Akses domain lama atau akun pihak ketiga yang sulit didapat.',
        ],
      },
      { type: 'h2', text: 'Tips supaya website cepat online' },
      {
        type: 'list',
        items: [
          'Tunjuk satu orang sebagai penanggung jawab keputusan dari sisi Anda.',
          'Kumpulkan logo, foto, daftar layanan, dan kontak sebelum proyek dimulai.',
          'Kirim dua atau tiga contoh website yang Anda sukai sebagai acuan gaya.',
          'Fokus pada versi pertama yang solid, lalu tambah fitur di tahap berikutnya.',
        ],
      },
      {
        type: 'note',
        text: 'Setelah website online, Google biasanya butuh beberapa hari sampai beberapa minggu untuk menampilkannya di hasil pencarian. Mendaftarkan sitemap ke Google Search Console membantu proses ini lebih cepat.',
      },
      { type: 'h2', text: 'Kesimpulan' },
      {
        type: 'p',
        text: 'Landing page bisa online dalam seminggu, company profile dalam dua sampai tiga minggu, dan aplikasi bisnis dalam satu sampai tiga bulan. Kesiapan konten adalah kunci terbesar. Lihat [proses kerja kami](/#proses) atau langsung pilih [paket yang sesuai](/#harga).',
      },
    ],
    faq: [
      {
        q: 'Apakah website bisa jadi dalam 3 hari?',
        a: 'Untuk landing page sederhana dengan konten yang sudah lengkap, bisa dipercepat. Namun kami tetap menyisakan waktu untuk revisi dan pengujian agar hasilnya rapi.',
      },
      {
        q: 'Kapan website saya muncul di Google?',
        a: 'Biasanya beberapa hari sampai beberapa minggu setelah online. Kami mendaftarkan sitemap ke Google Search Console agar website lebih cepat dikenali.',
      },
    ],
    services: ['jasa-pembuatan-landing-page', 'jasa-pembuatan-website-company-profile', 'jasa-pembuatan-toko-online'],
  },
];

export const articleHref = (slug: string) => `/artikel/${slug}`;
export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
export const articlesFor = (serviceSlug: string) => ARTICLES.filter((a) => a.services.includes(serviceSlug));

/** Tanggal dalam format Indonesia, misalnya 18 Desember 2026. */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00+07:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });
}

/* ---------- Dua bahasa ---------- */

/** Artikel dengan label kategori yang sudah diterjemahkan. */
export type LocalArticle = Omit<Article, 'category'> & { category: string };

const ARTICLES_EN: LocalArticle[] = ARTICLES.map((a) => ({ ...a, ...ARTICLE_TEXT_EN[a.slug] }));

export function articlesIn(lang: Lang): LocalArticle[] {
  return lang === 'en' ? ARTICLES_EN : ARTICLES;
}

export function getArticleIn(lang: Lang, slug: string) {
  return articlesIn(lang).find((a) => a.slug === slug);
}

/** Tanggal sesuai bahasa: 18 Desember 2026 atau 18 December 2026. */
export function formatDateIn(lang: Lang, iso: string) {
  return new Date(`${iso}T00:00:00+07:00`).toLocaleDateString(lang === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });
}
