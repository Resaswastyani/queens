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

Semua teks, harga paket, layanan tambahan, komponen, ketentuan, FAQ, dan nomor WhatsApp ada di satu file: `src/lib/site.ts`.

| Yang diubah | Lokasi |
| --- | --- |
| Nomor WhatsApp | `SITE.whatsapp` dan `SITE.waDisplay` |
| Slide hero (warna, judul, perangkat) | `SLIDES` |
| Paket harga | `PLANS` dan `ADDONS` |
| Komponen website dan aplikasi | `COMPONENTS` |
| Proses kerja | `STEPS` |
| Ketentuan | `TERMS` |
| FAQ | `FAQ` |

Logo ada di `public/brand/`, ikon tab di `src/app/icon.png` dan `src/app/apple-icon.png`, dan screenshot portofolio KASIRA di `public/work/`.

## Deploy

Siap di-deploy ke Vercel. Untuk tautan pratinjau media sosial, isi variabel lingkungan `NEXT_PUBLIC_SITE_URL` dengan alamat domain Anda, misalnya `https://queensdev.id`.
