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
