'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { langOf } from '@/lib/i18n';

/** Menjaga atribut lang di <html> tetap sesuai bahasa halaman saat berpindah halaman. */
export function HtmlLang() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = langOf(pathname);
  }, [pathname]);
  return null;
}
