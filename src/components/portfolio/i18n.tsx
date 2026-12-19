'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect } from 'react';
import { switchPath } from '@/lib/i18n';

/*
 * Dua bahasa untuk halaman portofolio dan semua karyanya.
 * Bahasa mengikuti alamat halaman: /portofolio/... untuk Indonesia, /en/portfolio/... untuk Inggris.
 * Link lama dengan ?lang=en atau ?lang=id diarahkan ke alamat bahasa yang sesuai.
 */

export type Lang = 'id' | 'en';
/** Teks yang punya versi Indonesia dan Inggris. */
export type Bi<T = string> = { id: T; en: T };

const LangContext = createContext<{ lang: Lang }>({ lang: 'id' });

export function LangProvider({ lang = 'id', children }: { lang?: Lang; children: React.ReactNode }) {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('lang');
    if ((q === 'en' || q === 'id') && q !== lang) window.location.replace(switchPath(window.location.pathname, q) + window.location.hash);
  }, [lang]);

  return <LangContext.Provider value={{ lang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Ambil versi bahasa aktif dari objek { id, en }. */
export function useT<T>(copy: Bi<T>): T {
  return copy[useContext(LangContext).lang];
}

/** Tombol ganti bahasa ID / EN: membuka halaman yang sama dalam bahasa lain. */
export function LangSwitch({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  const { lang } = useLang();
  const pathname = usePathname();
  const base = tone === 'dark' ? 'bg-white/10 text-white/70' : 'bg-black/[0.06] text-black/55';
  const on = tone === 'dark' ? 'bg-white text-[#111]' : 'bg-[#111] text-white';
  return (
    <div role="group" aria-label="Bahasa / Language" className={`inline-flex rounded-full p-1 text-[12px] font-bold ${base} ${className}`}>
      {(['id', 'en'] as const).map((l) => (
        <Link
          key={l}
          href={switchPath(pathname, l)}
          hrefLang={l}
          scroll={false}
          aria-current={lang === l ? 'true' : undefined}
          className={`grid h-7 min-w-9 place-items-center rounded-full px-2.5 uppercase tracking-wide transition-colors ${lang === l ? on : 'hover:text-current'}`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
