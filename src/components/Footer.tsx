import Link from 'next/link';
import { SERVICE_GROUPS, serviceHref, servicesIn } from '@/lib/services';
import { NAV, SITE } from '@/lib/site';
import { Logo, WhatsAppGlyph, waConsult } from './ui';

const COMPANY = [...NAV, { href: '/#ketentuan', label: 'Ketentuan' }, { href: '/layanan', label: 'Semua layanan' }, { href: '/portofolio/kasira', label: 'Studi kasus KASIRA' }];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0a0c0a] pb-10 text-white">
      <div className="container-x">
        <div className="grid gap-12 border-t border-white/10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <span className="inline-block rounded-2xl bg-white px-4 py-3">
              <Logo className="w-[132px]" />
            </span>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/60">
              Jasa pembuatan website dan aplikasi bisnis untuk UMKM dan perusahaan di seluruh Indonesia.
            </p>
            <a
              href={waConsult()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] py-2 pl-2 pr-4 text-[15px] font-semibold transition-colors hover:bg-white/10"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25d366]">
                <WhatsAppGlyph size={17} />
              </span>
              {SITE.waDisplay}
            </a>
            <p className="mt-3 text-[14px] text-white/50">Konsultasi gratis, tanpa komitmen.</p>
          </div>

          {SERVICE_GROUPS.map((g) => (
            <div key={g.id}>
              <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-white/45">{g.id === 'website' ? 'Jasa website' : 'Aplikasi bisnis'}</p>
              <ul className="mt-5 space-y-3 text-[15px] text-white/75">
                {servicesIn(g.id).map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s.slug)} className="transition-colors hover:text-lime">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-white/45">Queensdev</p>
            <ul className="mt-5 space-y-3 text-[15px] text-white/75">
              {COMPANY.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition-colors hover:text-lime">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13.5px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. Semua hak dilindungi.
          </p>
          <Link href="/#top" className="transition-colors hover:text-white">
            Kembali ke atas
          </Link>
        </div>
      </div>
    </footer>
  );
}
