import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { SITE } from '@/lib/site';

export const alt = `${SITE.name}, jasa pembuatan website dan aplikasi bisnis`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/brand/logo.png'));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;
  const tags = ['Landing Page', 'Company Profile', 'Toko Online', 'Aplikasi Kasir', 'HRIS & Absensi', 'CRM'];

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#12301f', padding: 72, color: '#f2f7ec' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={300} height={108} alt="" />
          <div style={{ display: 'flex', background: '#cfe86a', color: '#12301f', borderRadius: 999, padding: '14px 28px', fontSize: 30, fontWeight: 700 }}>
            Mulai Rp 1,5 juta
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }}>Jasa Pembuatan Website</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2, color: '#cfe86a' }}>& Aplikasi Bisnis</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {tags.map((t) => (
            <div key={t} style={{ display: 'flex', border: '2px solid rgba(242,247,236,.3)', borderRadius: 999, padding: '10px 22px', fontSize: 26 }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
