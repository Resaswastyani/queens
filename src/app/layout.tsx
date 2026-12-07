import type { Metadata, Viewport } from 'next';
import { Anton, Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import { SITE } from '@/lib/site';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });
const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton', display: 'swap' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['italic', 'normal'], variable: '--font-instrument', display: 'swap' });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${SITE.name} | Jasa Pembuatan Website dan Aplikasi`,
  description: SITE.description,
  keywords: [
    'jasa pembuatan website',
    'jasa landing page',
    'company profile',
    'toko online',
    'aplikasi kasir',
    'HRIS',
    'aplikasi absensi',
    'CRM',
    'sistem manajemen perusahaan',
  ],
  openGraph: {
    title: `${SITE.name} | Jasa Pembuatan Website dan Aplikasi`,
    description: SITE.description,
    type: 'website',
    locale: 'id_ID',
    images: [{ url: '/brand/logo.png', width: 900, height: 324, alt: SITE.name }],
  },
};

export const viewport: Viewport = {
  themeColor: '#12301f',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${anton.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
