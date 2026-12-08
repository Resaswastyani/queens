import type { Metadata, Viewport } from 'next';
import { Anton, Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { SEO_KEYWORDS, SEO_TITLE, SITE_URL } from '@/lib/seo';
import { SITE } from '@/lib/site';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });
const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton', display: 'swap' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['italic', 'normal'], variable: '--font-instrument', display: 'swap' });

const title = `${SITE.name} | ${SEO_TITLE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: SEO_KEYWORDS,
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  category: 'technology',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    title,
    description: SITE.description,
    url: '/',
    siteName: SITE.name,
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: SITE.description,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? 'rPcTRsFX7mfQgOHqf1O2AFrKReG1FqbW-U-zsxAhjv0',
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#12301f',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${anton.variable} ${instrument.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
