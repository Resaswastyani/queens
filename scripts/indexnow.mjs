// Kirim semua URL di sitemap.xml ke IndexNow (dipakai Bing, Yandex, Seznam, Naver)
// supaya halaman baru atau yang berubah cepat di-crawl ulang.
//
// Jalankan SETELAH deploy selesai:
//   npm run indexnow
//   npm run indexnow -- https://queendev.my.id      (domain lain)
//
// Kunci IndexNow adalah file public/<32 karakter hex>.txt. File itu memang
// publik (search engine membacanya untuk memastikan Anda pemilik domain).

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const site = (process.argv[2] ?? process.env.NEXT_PUBLIC_SITE_URL ?? 'https://queendev.my.id').replace(/\/$/, '');
if (site.includes('localhost')) {
  console.error('Domain masih localhost. Jalankan: npm run indexnow -- https://domain-anda.com');
  process.exit(1);
}

const publicDir = join(process.cwd(), 'public');
const keyFile = readdirSync(publicDir).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) {
  console.error('File kunci IndexNow tidak ditemukan di public/.');
  process.exit(1);
}
const key = readFileSync(join(publicDir, keyFile), 'utf8').trim();

const res = await fetch(`${site}/sitemap.xml`);
if (!res.ok) {
  console.error(`Gagal membaca ${site}/sitemap.xml (HTTP ${res.status}). Pastikan versi terbaru sudah ter-deploy.`);
  process.exit(1);
}
const xml = await res.text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => u.startsWith(site));
if (urlList.length === 0) {
  console.error('Sitemap tidak berisi URL untuk domain ini.');
  process.exit(1);
}

const body = { host: new URL(site).host, key, keyLocation: `${site}/${keyFile}`, urlList };
const submit = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});

const messages = {
  200: 'Berhasil, URL diterima.',
  202: 'Diterima. Kunci sedang diverifikasi oleh search engine.',
  400: 'Format permintaan salah.',
  403: 'Kunci tidak valid: file kunci belum bisa diakses di domain. Deploy dulu, lalu ulangi.',
  422: 'URL tidak cocok dengan domain atau kunci.',
  429: 'Terlalu sering. Coba lagi nanti.',
};
console.log(`${submit.status}: ${messages[submit.status] ?? 'Respon tidak dikenal.'}`);
console.log(`${urlList.length} URL dikirim:`);
for (const u of urlList) console.log(`  ${u}`);
if (submit.status >= 400) process.exit(1);
