/*
 * Dua bahasa untuk seluruh situs.
 *
 * Bahasa Indonesia memakai alamat asli (/, /layanan, /artikel, /portofolio).
 * Bahasa Inggris ada di bawah /en dengan nama bagian berbahasa Inggris:
 *   /            -> /en
 *   /#harga      -> /en#harga
 *   /layanan/x   -> /en/services/x
 *   /artikel/x   -> /en/articles/x
 *   /portofolio  -> /en/portfolio
 *
 * Di dalam kode, alamat selalu ditulis dalam versi Indonesia, lalu diterjemahkan
 * dengan href(lang, path) saat ditampilkan.
 */

export type Lang = 'id' | 'en';
export const LANGS: Lang[] = ['id', 'en'];

const SECTIONS: [string, string][] = [
  ['/layanan', '/services'],
  ['/artikel', '/articles'],
  ['/portofolio', '/portfolio'],
];

/** Alamat Indonesia ke alamat dalam bahasa yang diminta. Link luar dibiarkan apa adanya. */
export function href(lang: Lang, path: string): string {
  if (lang === 'id' || !path.startsWith('/')) return path;
  if (path === '/') return '/en';
  if (path.startsWith('/#')) return `/en${path.slice(1)}`;
  for (const [id, en] of SECTIONS) {
    if (path === id || path.startsWith(`${id}/`) || path.startsWith(`${id}#`) || path.startsWith(`${id}?`)) return `/en${en}${path.slice(id.length)}`;
  }
  return `/en${path}`;
}

/** Bahasa dari sebuah pathname. */
export function langOf(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'id';
}

/** Alamat Inggris kembali ke alamat Indonesia. */
export function toIdPath(pathname: string): string {
  if (langOf(pathname) === 'id') return pathname;
  const rest = pathname.slice(3) || '/';
  for (const [id, en] of SECTIONS) {
    if (rest === en || rest.startsWith(`${en}/`)) return `${id}${rest.slice(en.length)}`;
  }
  return rest;
}

/** Alamat halaman yang sama dalam bahasa lain. */
export function switchPath(pathname: string, to: Lang): string {
  return href(to, toIdPath(pathname));
}

/** Pasangan alamat ID dan EN untuk metadata hreflang. */
export function languageAlternates(idPath: string) {
  return { 'id-ID': idPath, en: href('en', idPath), 'x-default': idPath };
}

export const OG_LOCALE: Record<Lang, string> = { id: 'id_ID', en: 'en_US' };
