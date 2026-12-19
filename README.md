# Queensdev

Landing page jasa pembuatan website dan aplikasi: landing page, company profile, toko online, dashboard, aplikasi kasir, HRIS, absensi, CRM, dan sistem manajemen perusahaan.

Dibangun dengan Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, dan Motion.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm run start
```

## Mengubah isi

Teks beranda, harga paket, layanan tambahan, komponen, ketentuan, FAQ, dan nomor WhatsApp ada di `src/lib/site.ts`. Isi 10 halaman layanan (`/layanan/...`) ada di `src/lib/services.ts`.

| Yang diubah | Lokasi |
| --- | --- |
| Nomor WhatsApp | `SITE.whatsapp` dan `SITE.waDisplay` |
| Slide hero (warna, judul, perangkat) | `SLIDES` |
| Paket harga | `PLANS` dan `ADDONS` |
| Komponen website dan aplikasi | `COMPONENTS` |
| Proses kerja | `STEPS` |
| Ketentuan | `TERMS` |
| FAQ | `FAQ` |
| Halaman layanan (judul Google, isi, fitur, FAQ) | `SERVICE_PAGES` di `src/lib/services.ts` |

Logo ada di `public/brand/`, ikon tab di `src/app/icon.png` dan `src/app/apple-icon.png`, dan screenshot portofolio KASIRA di `public/work/`.

## Dua bahasa

Seluruh situs tersedia dalam bahasa Indonesia dan Inggris. Bahasa Indonesia memakai alamat asli, bahasa Inggris ada di bawah `/en` dengan nama bagian berbahasa Inggris. Tombol ID/EN di menu membuka halaman yang sama dalam bahasa lain.

| Indonesia | Inggris |
| --- | --- |
| `/` | `/en` |
| `/layanan/<slug>` | `/en/services/<slug>` |
| `/artikel/<slug>` | `/en/articles/<slug>` |
| `/portofolio`, `/portofolio/kasira`, `/portofolio/<slug>` | `/en/portfolio`, `/en/portfolio/kasira`, `/en/portfolio/<slug>` |

| Yang diubah | Lokasi |
| --- | --- |
| Aturan alamat dan tombol bahasa | `src/lib/i18n.ts` (`href(lang, path)` mengubah alamat Indonesia ke alamat bahasa yang diminta) |
| Teks beranda versi Inggris (slide, paket, komponen, proses, ketentuan, FAQ) | `src/lib/site-en.ts` |
| Halaman layanan versi Inggris | `src/lib/services-en.ts` |
| Artikel versi Inggris | `src/lib/articles-en.ts` |
| Teks kecil di tiap komponen (judul bagian, tombol) | objek `COPY` atau `T` dengan kunci `id` dan `en` di komponen itu |
| Isi halaman (dipakai rute ID dan EN) | `src/views/` |

Tampilan contoh di dalam bingkai laptop dan ponsel (beranda dan halaman layanan) tetap berbahasa Indonesia.

## Portofolio

Halaman `/portofolio` menampilkan KASIRA (proyek nyata) dan 20 demo yang bisa dicoba langsung di `/portofolio/<slug>`: 8 landing page, 6 sistem dashboard, dan 6 aplikasi mobile. Semua karya responsif dan dwibahasa: versi Inggris ada di `/en/portfolio/<slug>` (tombol ID/EN di bilah bawah; link lama dengan `?lang=en` diarahkan ke sana). Nama brand, orang, dan angka di dalam demo adalah ilustrasi, dan halaman demo diberi `noindex`.

| Yang diubah | Lokasi |
| --- | --- |
| Daftar karya (nama, kategori, ringkasan, fitur) | `PROJECTS` di `src/lib/portfolio.ts` |
| Isi tiap demo | `src/demos/<slug>.tsx` (teks ada di objek `C` dengan kunci `id` dan `en`) |
| Kerangka dashboard dan rangka ponsel | `src/components/portfolio/system-kit.tsx` dan `app-kit.tsx` |
| Foto (Unsplash) dan ikon | `src/components/portfolio/kit.tsx` |
| Thumbnail kartu dan gambar share | `public/work/portfolio/<slug>.webp` dan `<slug>-en.webp` (screenshot demo 1280 × 880) |

## Deploy

Siap di-deploy ke Vercel. Isi variabel lingkungan di Vercel (Project > Settings > Environment Variables) sesuai `.env.example`. `NEXT_PUBLIC_SITE_URL` default-nya `https://queendev.my.id`.

## SEO dan alat webmaster

| Alat | Cara menghubungkan |
| --- | --- |
| Google Search Console | Sudah terverifikasi. Kirim `https://queendev.my.id/sitemap.xml` di menu Sitemaps. |
| Bing Webmaster Tools | Paling mudah: Add site > Import from Google Search Console. Atau isi `NEXT_PUBLIC_BING_SITE_VERIFICATION` (meta `msvalidate.01`). |
| IndexNow (Bing, Yandex, dll.) | Setelah setiap deploy: `npm run indexnow`. Kunci ada di `public/<kunci>.txt`. |
| Ahrefs Webmaster Tools | Impor dari Google Search Console, atau isi `NEXT_PUBLIC_AHREFS_SITE_VERIFICATION`. |
| Ahrefs Web Analytics | Isi `NEXT_PUBLIC_AHREFS_ANALYTICS_KEY` (nilai `data-key` dari snippet Ahrefs). |
| Google Analytics 4 | Isi `NEXT_PUBLIC_GA_ID`. Klik tombol WhatsApp tercatat sebagai event `generate_lead`. |

Halaman yang ada di sitemap: beranda, `/layanan`, dan 10 halaman layanan. Setiap halaman punya judul, deskripsi, canonical, dan data terstruktur (Organization, Service, BreadcrumbList, FAQPage) sendiri. Saat menambah atau mengubah isi halaman, perbarui tanggal `UPDATED` di `src/app/sitemap.ts`.
