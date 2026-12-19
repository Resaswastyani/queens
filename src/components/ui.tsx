import Image from 'next/image';
import { SITE, waLink } from '@/lib/site';

/* Ikon garis 24×24. Satu set kecil supaya gaya konsisten di seluruh halaman. */
const PATHS: Record<string, string> = {
  rocket: 'M5 15c-1.5 1.3-2 4-2 6 2 0 4.7-.5 6-2M9 18l-3-3M14.5 4.5C17 2 21 3 21 3s1 4-1.5 6.5L13 16l-5-5zM15 9h.01',
  building: 'M4 21V5l8-3v19M12 8h8v13M8 7h.01M8 11h.01M8 15h.01M16 12h.01M16 16h.01M2 21h20',
  cart: 'M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L21 8H6.2M9 20.5h.01M18 20.5h.01',
  chart: 'M4 20V10M10 20V4M16 20v-7M21 20H3',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c.8-4 3.6-6 7-6s6.2 2 7 6M16 3.5a4 4 0 0 1 0 7M18.5 15c1.8.8 3 2.7 3.5 6',
  pin: 'M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  handshake: 'M11 17l2 2a1.4 1.4 0 0 0 2-2M14 14l2.5 2.5a1.4 1.4 0 0 0 2-2L15 11M3 13l4-4 3 1 3-3 2 1 3-1 3 4-3 3M7 9l-4 4 6 6a1.4 1.4 0 0 0 2-2',
  layers: 'M12 3 2 8l10 5 10-5zM2 13l10 5 10-5M2 17.5 12 22l10-4.5',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  plus: 'M12 5v14M5 12h14',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  arrowUpRight: 'M7 17 17 7M8 7h9v9',
  menu: 'M4 7h16M4 12h16M4 17h10',
  close: 'M6 6l12 12M18 6 6 18',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  shield: 'M12 3 4 6v6c0 5 3.4 8.4 8 9.5 4.6-1.1 8-4.5 8-9.5V6z M9 12l2 2 4-4',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  device: 'M3 5h13v10H3zM1 18h17M19 8h3v11h-3z',
  key: 'M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM11 11h10M17 11v3M20 11v2',
  lifebuoy: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  chevron: 'M6 9l6 6 6-6',
  chevronRight: 'M9 6l6 6-6 6',
  minus: 'M5 12h14',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
};

export function Icon({ name, size = 20, stroke = 1.7, className = '' }: { name: string; size?: number; stroke?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={PATHS[name] ?? PATHS.code} />
    </svg>
  );
}

export function WhatsAppGlyph({ size = 22, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.04 3C9 3 3.3 8.68 3.3 15.7c0 2.24.6 4.43 1.72 6.36L3.2 28.8l6.92-1.8a12.7 12.7 0 0 0 5.92 1.5h.01c7.03 0 12.74-5.68 12.75-12.7A12.72 12.72 0 0 0 16.04 3zm0 23.33h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.1 1.07 1.1-4-.26-.41a10.5 10.5 0 0 1-1.62-5.6C5.36 9.86 10.15 5.1 16.05 5.1a10.6 10.6 0 0 1 10.63 10.6c0 5.86-4.79 10.63-10.64 10.63zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.89-1.78-2.2-.19-.32-.02-.5.14-.65.14-.15.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.53-.72-.54h-.61c-.21 0-.56.08-.85.4-.29.31-1.12 1.09-1.12 2.66 0 1.57 1.14 3.08 1.3 3.3.16.2 2.25 3.43 5.45 4.8.76.33 1.36.53 1.82.67.77.25 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.51.27-.75.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z" />
    </svg>
  );
}

export function Logo({ className = '', priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image src="/brand/logo.webp" alt={SITE.name} width={900} height={324} priority={priority} className={`h-auto ${className}`} />
  );
}

/** Tombol pil dengan lingkaran ikon di kanan (gaya "Book a call"). */
export function PillLink({
  href,
  children,
  tone = 'dark',
  className = '',
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  tone?: 'dark' | 'lime' | 'light' | 'outline';
  className?: string;
  external?: boolean;
}) {
  const tones = {
    dark: 'bg-forest text-white hover:bg-forest-2',
    lime: 'bg-lime text-forest hover:bg-[#d2ef55]',
    light: 'bg-white text-ink hover:bg-paper',
    outline: 'border border-current/20 text-current hover:bg-current/5',
  };
  const dot = {
    dark: 'bg-lime text-forest',
    lime: 'bg-forest text-lime',
    light: 'bg-forest text-lime',
    outline: 'bg-current/10',
  };
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex h-12 items-center gap-3 rounded-full pl-5 pr-1.5 text-[14px] font-semibold transition-colors duration-300 ${tones[tone]} ${className}`}
    >
      <span className="whitespace-nowrap">{children}</span>
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-rotate-45 ${dot[tone]}`}>
        <Icon name="arrow" size={16} stroke={2} />
      </span>
    </a>
  );
}

type Tone = 'primary' | 'secondary' | 'lime' | 'light' | 'ghost-dark';

const TONES: Record<Tone, string> = {
  primary: 'bg-forest text-white hover:bg-forest-2',
  secondary: 'border border-ink/15 bg-white text-ink hover:border-ink/35 hover:bg-paper',
  lime: 'bg-lime text-forest hover:bg-[#d3ef5a]',
  light: 'bg-white text-forest hover:bg-cream',
  'ghost-dark': 'border border-white/25 text-white hover:border-white/50 hover:bg-white/5',
};

/** Tombol standar. Satu bentuk untuk semua ajakan bertindak di situs. */
export function Button({
  href,
  children,
  tone = 'primary',
  size = 'md',
  className = '',
  external = false,
  icon,
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  external?: boolean;
  /** 'wa' untuk logo WhatsApp di kiri, 'arrow' untuk panah di kanan */
  icon?: 'wa' | 'arrow';
}) {
  const sizes = { sm: 'h-10 px-4 text-[14px]', md: 'h-12 px-5 text-[15px]', lg: 'h-14 px-7 text-[16px]' };
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold transition-colors duration-200 ${sizes[size]} ${TONES[tone]} ${className}`}
    >
      {icon === 'wa' && <WhatsAppGlyph size={size === 'sm' ? 17 : 19} />}
      {children}
      {icon === 'arrow' && <Icon name="arrow" size={17} stroke={2} className="transition-transform duration-200 group-hover:translate-x-0.5" />}
    </a>
  );
}

export function waConsult(topic?: string, lang: 'id' | 'en' = 'id') {
  if (lang === 'en')
    return waLink(
      topic ? `Hi ${SITE.name}, I'm interested in ${topic}. Could we talk it through first?` : `Hi ${SITE.name}, I'd like to talk about building a website or app.`,
    );
  return waLink(
    topic
      ? `Halo ${SITE.name}, saya tertarik dengan ${topic}. Boleh konsultasi dulu?`
      : `Halo ${SITE.name}, saya mau konsultasi pembuatan website atau aplikasi.`,
  );
}

/** Judul section: label kecil, judul (bagian `accent` diberi sorotan lime), dan paragraf pendukung. */
export function SectionHead({
  label,
  eyebrow,
  title,
  accent,
  text,
  dark = false,
  center = false,
  as: Tag = 'h2',
  className = '',
}: {
  label?: string;
  /** nama lama untuk label */
  eyebrow?: string;
  title: React.ReactNode;
  accent?: string;
  text?: React.ReactNode;
  dark?: boolean;
  center?: boolean;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  const kicker = label ?? eyebrow;
  return (
    <div
      className={`flex flex-col gap-5 ${center ? 'mx-auto max-w-[760px] items-center text-center' : 'md:flex-row md:items-end md:justify-between'} ${className}`}
    >
      <div className={center ? '' : 'max-w-[760px]'}>
        {kicker && <p className={`t-label mb-3 ${dark ? '!text-lime' : ''}`}>{kicker}</p>}
        <Tag className={`${Tag === 'h1' ? 't-h1' : 't-h2'} ${dark ? 'text-white' : 'text-ink'}`}>
          {title}
          {accent && (
            <>
              {' '}
              <span className={dark ? 'text-lime' : 'hl'}>{accent}</span>
            </>
          )}
        </Tag>
        {center && text && <p className={`mt-4 t-lead ${dark ? '!text-white/70' : ''}`}>{text}</p>}
      </div>
      {!center && text && <p className={`max-w-sm text-[15.5px] leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}>{text}</p>}
    </div>
  );
}

export function Check({ className = '' }: { className?: string }) {
  return (
    <span className={`mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-forest/[0.07] text-forest ${className}`}>
      <Icon name="check" size={12} stroke={2.6} />
    </span>
  );
}
