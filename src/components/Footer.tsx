import { NAV, SERVICES, SITE } from '@/lib/site';
import { Logo, WhatsAppGlyph, waConsult } from './ui';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0a0c0a] pb-10 text-white">
      <div className="container-x">
        <div className="grid gap-12 border-t border-white/10 pt-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo className="w-[150px]" />
            <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-white/55">{SITE.description}</p>
          </div>
          <div>
            <p className="eyebrow text-white/40">Menu</p>
            <ul className="mt-5 space-y-3 text-[14.5px] text-white/75">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-lime">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-white/40">Layanan</p>
            <ul className="mt-5 space-y-3 text-[14.5px] text-white/75">
              {[...SERVICES.website.slice(0, 3), ...SERVICES.apps.slice(0, 3)].map((s) => (
                <li key={s.title}>
                  <a href="#layanan" className="transition-colors hover:text-lime">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-white/40">Kontak</p>
            <a
              href={waConsult()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] py-2 pl-2 pr-4 text-[14.5px] font-semibold transition-colors hover:bg-white/10"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25d366]">
                <WhatsAppGlyph size={17} />
              </span>
              {SITE.waDisplay}
            </a>
            <p className="mt-4 text-[13.5px] leading-relaxed text-white/45">Konsultasi gratis, tanpa komitmen.</p>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 text-[13px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. Semua hak dilindungi.
          </p>
          <a href="#top" className="transition-colors hover:text-white">
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
