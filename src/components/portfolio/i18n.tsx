'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';

/*
 * Dua bahasa untuk halaman portofolio dan semua demonya.
 * Bahasa default Indonesia (yang dirender server). Pilihan pengunjung disimpan
 * di localStorage, dan link bisa memaksa bahasa lewat ?lang=en atau ?lang=id.
 */

export type Lang = 'id' | 'en';
/** Teks yang punya versi Indonesia dan Inggris. */
export type Bi<T = string> = { id: T; en: T };

const KEY = 'qd-lang';

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx>({ lang: 'id', setLang: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('id');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('lang');
    const saved = window.localStorage.getItem(KEY);
    const next = q === 'en' || q === 'id' ? q : saved === 'en' ? 'en' : 'id';
    if (next !== 'id') setLangState(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(KEY, l);
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', l);
      window.history.replaceState(null, '', url);
    }
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Ambil versi bahasa aktif dari objek { id, en }. */
export function useT<T>(copy: Bi<T>): T {
  return copy[useContext(LangContext).lang];
}

/** Tombol ganti bahasa ID / EN. */
export function LangSwitch({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  const { lang, setLang } = useLang();
  const base = tone === 'dark' ? 'bg-white/10 text-white/70' : 'bg-black/[0.06] text-black/55';
  const on = tone === 'dark' ? 'bg-white text-[#111]' : 'bg-[#111] text-white';
  return (
    <div role="group" aria-label="Bahasa / Language" className={`inline-flex rounded-full p-1 text-[12px] font-bold ${base} ${className}`}>
      {(['id', 'en'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`h-7 min-w-9 rounded-full px-2.5 uppercase tracking-wide transition-colors ${lang === l ? on : 'hover:text-current'}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
