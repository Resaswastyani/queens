'use client';

import Script from 'next/script';
import { useEffect } from 'react';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/**
 * Google Analytics 4. Aktif hanya jika NEXT_PUBLIC_GA_ID diisi (contoh: G-XXXXXXX).
 * Setiap klik tombol WhatsApp dikirim sebagai event `generate_lead`, lengkap dengan
 * nama tombol dan section asalnya, agar terlihat tombol mana yang paling banyak mendatangkan chat.
 */
export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a');
      if (!a || !window.gtag) return;
      const href = a.getAttribute('href') ?? '';
      if (href.includes('wa.me/')) {
        window.gtag('event', 'generate_lead', {
          method: 'whatsapp',
          link_text: (a.textContent ?? '').trim().slice(0, 80) || a.getAttribute('aria-label') || 'whatsapp',
          section: a.closest('section[id]')?.id ?? (a.closest('footer') ? 'footer' : a.closest('nav, header') ? 'nav' : 'floating'),
        });
      } else if (href.startsWith('#') || href.startsWith('/#') || href.startsWith('/layanan')) {
        window.gtag('event', 'select_content', { content_type: 'nav', item_id: href });
      }
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
