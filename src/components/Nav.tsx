'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { href, langOf, switchPath, toIdPath, type Lang } from '@/lib/i18n';
import { serviceGroups, serviceHref, servicesInLang } from '@/lib/services';
import { NAV, SITE, content } from '@/lib/site';
import { Button, Icon, Logo, PillLink, WhatsAppGlyph, waConsult } from './ui';

const EASE = [0.16, 1, 0.3, 1] as const;
const SECTION_IDS = ['layanan', ...NAV.map((n) => n.href.split('#')[1]).filter(Boolean)];

const T = {
  id: { main: 'Navigasi utama', home: 'beranda', services: 'Layanan', unsure: 'Belum yakin butuh yang mana? Ceritakan kebutuhan Anda, kami bantu pilihkan.', all: 'Semua layanan', seeAll: 'Lihat semua layanan', consult: 'Konsultasi gratis', open: 'Buka menu', close: 'Tutup menu', terms: 'Ketentuan', lang: 'Bahasa' },
  en: { main: 'Main navigation', home: 'home', services: 'Services', unsure: 'Not sure which one you need? Tell us about your business and we will help you choose.', all: 'All services', seeAll: 'See all services', consult: 'Free consultation', open: 'Open menu', close: 'Close menu', terms: 'Terms', lang: 'Language' },
};

/** Tombol ID / EN: membuka halaman yang sama dalam bahasa lain. */
export function LangToggle({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  const pathname = usePathname();
  const lang = langOf(pathname);
  return (
    <div role="group" aria-label={T[lang].lang} className={`inline-flex h-10 items-center rounded-full p-1 text-[13px] font-bold ${dark ? 'bg-white/10' : 'bg-cream'} ${className}`}>
      {(['id', 'en'] as Lang[]).map((l) => (
        <Link
          key={l}
          href={switchPath(pathname, l)}
          hrefLang={l}
          aria-current={l === lang ? 'true' : undefined}
          className={`grid h-8 min-w-[38px] place-items-center rounded-full px-2 uppercase transition-colors ${
            l === lang ? (dark ? 'bg-lime text-forest' : 'bg-forest text-white') : dark ? 'text-white/70 hover:text-white' : 'text-ink-2 hover:text-ink'
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}

/** Menandai section yang sedang terlihat di beranda, untuk menyorot menu yang aktif. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!enabled) return;
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 400 && setActive('');
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, [enabled]);
  return enabled ? active : '';
}

/** Isi dropdown "Layanan" di desktop. */
function ServicesMenu({ onNavigate, lang }: { onNavigate: () => void; lang: Lang }) {
  return (
    <div className="grid gap-x-2 gap-y-6 p-3 lg:grid-cols-[1fr_2fr]">
      {serviceGroups(lang).map((g) => (
        <div key={g.id}>
          <p className="px-3 pb-2 pt-1 text-[12px] font-bold uppercase tracking-[0.1em] text-muted">{g.label}</p>
          <ul className={`grid gap-0.5 ${g.id === 'aplikasi' ? 'lg:grid-cols-2' : ''}`}>
            {servicesInLang(lang, g.id).map((s) => (
              <li key={s.slug}>
                <Link href={href(lang, serviceHref(s.slug))} onClick={onNavigate} className="group flex gap-3 rounded-2xl p-3 transition-colors hover:bg-cream">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream text-forest transition-colors group-hover:bg-lime">
                    <Icon name={s.icon} size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14.5px] font-semibold leading-snug text-ink">{s.name}</span>
                    <span className="mt-0.5 line-clamp-2 block text-[13px] leading-snug text-muted">{s.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Nav() {
  const pathname = usePathname();
  const lang = langOf(pathname);
  const t = T[lang];
  const idPath = toIdPath(pathname);
  const isHome = idPath === '/';
  const active = useActiveSection(isHome);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const menuRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const { scrollY } = useScroll();

  // Sembunyi saat scroll ke bawah, muncul lagi saat scroll ke atas (gerak asli Queendev).
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 640 && y > prev + 4 && !open && !menu);
    if (y < prev - 4) setHidden(false);
  });

  // Tutup semua menu saat pindah halaman.
  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setMenu(false);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [open]);

  const openMenu = () => {
    window.clearTimeout(closeTimer.current);
    setMenu(true);
  };
  const closeMenuSoon = () => {
    closeTimer.current = window.setTimeout(() => setMenu(false), 140);
  };
  const closeAll = useCallback(() => {
    setMenu(false);
    setOpen(false);
  }, []);

  const servicesActive = idPath.startsWith('/layanan') || active === 'layanan';
  const linkClass = (on: boolean) =>
    `inline-flex h-10 items-center gap-1 rounded-full px-4 text-[14.5px] font-medium transition-colors ${
      on ? 'bg-forest text-white' : 'text-ink-2 hover:bg-cream hover:text-ink'
    }`;

  const mobileLinks = [...content(lang).NAV, { href: '/#ketentuan', label: t.terms }];

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-[border-color,box-shadow] duration-500 ${
          scrolled ? 'border-line shadow-[0_10px_30px_-18px_rgba(16,20,15,.35)]' : 'border-transparent'
        }`}
      >
        <div className="container-x relative">
          <nav aria-label={t.main} className="flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
            <Link
              href={href(lang, '/')}
              aria-label={`${SITE.name}, ${t.home}`}
              className="shrink-0"
              onClick={() => isHome && window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <Logo priority className="w-[108px] sm:w-[118px]" />
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              <li ref={menuRef} onMouseEnter={openMenu} onMouseLeave={closeMenuSoon}>
                <button
                  type="button"
                  aria-expanded={menu}
                  aria-controls="menu-layanan"
                  onClick={(e) => {
                    // Dengan mouse, menu sudah terbuka karena hover: klik jangan sampai menutupnya lagi.
                    // Keyboard (detail 0) dan layar sentuh tetap buka/tutup seperti biasa.
                    const mouse = e.detail > 0 && window.matchMedia('(hover: hover)').matches;
                    setMenu((v) => (mouse ? true : !v));
                  }}
                  className={linkClass(servicesActive)}
                >
                  {t.services}
                  <Icon name="chevron" size={16} stroke={2} className={`transition-transform duration-300 ${menu ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {menu && (
                    <motion.div
                      id="menu-layanan"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="absolute inset-x-5 top-full pt-2 sm:inset-x-8 lg:inset-x-12"
                    >
                      <div className="overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_30px_70px_-30px_rgba(16,20,15,.4)]">
                        <ServicesMenu onNavigate={closeAll} lang={lang} />
                        <div className="flex items-center justify-between gap-4 border-t border-line bg-cream/60 px-6 py-4">
                          <p className="text-[14px] text-muted">{t.unsure}</p>
                          <div className="flex shrink-0 items-center gap-5">
                            <Link href={href(lang, '/layanan')} onClick={closeAll} className="text-[14px] font-semibold text-forest hover:underline">
                              {t.all}
                            </Link>
                            <Button href={waConsult(undefined, lang)} external size="sm" icon="wa">
                              {t.consult}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
              {content(lang).NAV.map((n) => {
                const id = n.href.split('#')[1];
                const on = id ? active === id : idPath.startsWith(n.href);
                return (
                  <li key={n.href}>
                    <Link href={href(lang, n.href)} className={linkClass(on)} aria-current={on ? 'true' : undefined}>
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-3">
              <LangToggle className="hidden sm:inline-flex" />
              <a
                href={waConsult(undefined, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-2 text-[14px] font-semibold text-ink-2 transition-colors hover:text-forest xl:inline-flex"
              >
                <WhatsAppGlyph size={18} className="text-wa" />
                {SITE.waDisplay}
              </a>
              <span className="hidden sm:block">
                <PillLink href={waConsult(undefined, lang)} external>
                  {t.consult}
                </PillLink>
              </span>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label={t.open}
                aria-expanded={open}
                aria-controls="menu-mobile"
                className="grid h-11 w-11 place-items-center rounded-full bg-cream text-ink transition-colors hover:bg-[#ece8dc] lg:hidden"
              >
                <Icon name="menu" size={20} stroke={2} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button aria-label={t.close} className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              id="menu-mobile"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ y: '-104%' }}
              animate={{ y: 0 }}
              exit={{ y: '-104%' }}
              transition={{ duration: 0.6, ease: EASE }}
              className="absolute inset-x-3 top-3 flex max-h-[calc(100svh-24px)] flex-col overflow-hidden rounded-[28px] bg-forest text-white shadow-2xl sm:inset-x-4 sm:top-4"
            >
              <div className="flex h-[64px] shrink-0 items-center justify-between pl-5 pr-2.5 sm:pl-6">
                <span className="rounded-full bg-white px-3 py-1.5">
                  <Logo className="w-[92px]" />
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t.close}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/15"
                >
                  <Icon name="close" size={20} stroke={2} />
                </button>
              </div>

              <ul className="min-h-0 flex-1 overflow-y-auto px-5 pb-2 pt-2 sm:px-6">
                <motion.li
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.5, ease: EASE }}
                  className="border-b border-white/10"
                >
                  <button
                    type="button"
                    onClick={() => setMobileServices((v) => !v)}
                    aria-expanded={mobileServices}
                    className="flex w-full items-center justify-between py-4 text-left text-[22px] font-semibold tracking-[-0.02em]"
                  >
                    {t.services}
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-lime">
                      <Icon name="chevron" size={17} stroke={2} className={`transition-transform duration-300 ${mobileServices ? 'rotate-180' : ''}`} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileServices && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-4 pb-4 sm:grid-cols-2">
                          {serviceGroups(lang).map((g) => (
                            <div key={g.id}>
                              <p className="pb-1 text-[11.5px] font-bold uppercase tracking-[0.12em] text-lime/80">{g.label}</p>
                              {servicesInLang(lang, g.id).map((s) => (
                                <Link
                                  key={s.slug}
                                  href={href(lang, serviceHref(s.slug))}
                                  onClick={closeAll}
                                  className="flex items-center gap-3 rounded-xl py-2 text-[15.5px] text-white/85 hover:text-white"
                                >
                                  <Icon name={s.icon} size={17} className="text-lime" />
                                  {s.name}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                        <Link href={href(lang, '/layanan')} onClick={closeAll} className="mb-4 inline-block text-[14.5px] font-semibold text-lime">
                          {t.seeAll}
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
                {mobileLinks.map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.17 + i * 0.05, duration: 0.5, ease: EASE }}
                  >
                    <Link
                      href={href(lang, n.href)}
                      onClick={closeAll}
                      className="group flex items-center justify-between border-b border-white/10 py-4 text-[22px] font-semibold tracking-[-0.02em]"
                    >
                      {n.label}
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-lime transition-transform duration-500 group-hover:-rotate-45">
                        <Icon name="arrow" size={16} stroke={2} />
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="grid shrink-0 gap-3 p-5 sm:p-6">
                <LangToggle dark className="mx-auto" />
                <a
                  href={waConsult(undefined, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-14 items-center justify-center gap-2.5 rounded-full bg-lime text-[15px] font-bold text-forest"
                >
                  <WhatsAppGlyph size={20} />
                  {t.consult}
                </a>
                <p className="text-center text-[13px] text-white/60">WhatsApp {SITE.waDisplay}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
