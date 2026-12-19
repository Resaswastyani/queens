import type { Metadata, Viewport } from 'next';
import { Anton, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { HtmlLang } from '@/components/HtmlLang';
import { SEO_KEYWORDS, SEO_TITLE, SITE_URL, VERIFICATION } from '@/lib/seo';
import { SITE } from '@/lib/site';
import './globals.css';

// Plus Jakarta Sans (dirancang di Indonesia) untuk semua teks bacaan: lega dan tetap jelas
// di ukuran kecil. Anton hanya untuk kata raksasa dan angka besar khas Queendev.
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });
const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton', display: 'swap' });

const title = `${SEO_TITLE} | ${SITE.name}`;

const otherVerification: Record<string, string> = {};
if (VERIFICATION.bing) otherVerification['msvalidate.01'] = VERIFICATION.bing;
if (VERIFICATION.ahrefs) otherVerification['ahrefs-site-verification'] = VERIFICATION.ahrefs;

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
    // Bing dan mesin pencari lain membaca aturan umum di atas; Google membaca yang ini.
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
    google: VERIFICATION.google,
    ...(Object.keys(otherVerification).length ? { other: otherVerification } : {}),
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#12301f',
};

const AHREFS_KEY = process.env.NEXT_PUBLIC_AHREFS_ANALYTICS_KEY;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${anton.variable}`}>
      <head>
        {/* Ahrefs Web Analytics: aktif jika NEXT_PUBLIC_AHREFS_ANALYTICS_KEY diisi. Ringan dan tanpa cookie. */}
        {AHREFS_KEY && <script src="https://analytics.ahrefs.com/analytics.js" data-key={AHREFS_KEY} async />}
      </head>
      <body>
        {children}
        <Analytics />
        <HtmlLang />
      </body>
    </html>
  );
}
