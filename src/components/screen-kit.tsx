import Image from 'next/image';

/*
 * Bagian kecil yang dipakai bersama oleh semua tampilan layar contoh.
 * Semua ukuran memakai cqw (persen lebar layar perangkat).
 */

export function Bar({ url, dark = false }: { url: string; dark?: boolean }) {
  return (
    <div className={`flex h-[3cqw] shrink-0 items-center gap-[0.6cqw] px-[1.4cqw] ${dark ? 'bg-[#0f1411]' : 'bg-[#eceee8]'}`}>
      <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#ff5f57]" />
      <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#febc2e]" />
      <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#28c840]" />
      <span
        className={`mx-auto flex h-[1.8cqw] w-[34cqw] items-center justify-center rounded-[0.6cqw] text-[0.9cqw] ${
          dark ? 'bg-white/10 text-white/60' : 'bg-white text-black/45'
        }`}
      >
        {url}
      </span>
      <span className="w-[3cqw]" />
    </div>
  );
}

export function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div className={`flex h-[12cqw] shrink-0 items-center justify-between px-[7cqw] pt-[2cqw] text-[3.4cqw] font-semibold ${light ? 'text-white' : 'text-black'}`}>
      <span>9:41</span>
      <span className="flex items-center gap-[1.2cqw]">
        <span className="flex items-end gap-[0.5cqw]">
          {[1.4, 2, 2.6, 3.2].map((h) => (
            <span key={h} className="w-[0.8cqw] rounded-[0.3cqw] bg-current" style={{ height: `${h}cqw` }} />
          ))}
        </span>
        <span className="h-[2.8cqw] w-[5.6cqw] rounded-[0.9cqw] border-[0.4cqw] border-current p-[0.35cqw]">
          <span className="block h-full w-[70%] rounded-[0.3cqw] bg-current" />
        </span>
      </span>
    </div>
  );
}

/* ---------- foto nyata (Unsplash, bebas dipakai komersial) ---------- */
export const PHOTOS = {
  latte: '1541167760496-1628856ab772',
  coffeeCheers: '1495474472287-4d71bcdd2085',
  house: '1600585154340-be6161a56a0c',
  tower: '1486406146926-c627a92ad1ab',
  plans: '1503387762-592deb58ef4e',
  kitchen: '1507089947368-19c1da9775ae',
  interior: '1600607687939-ce8a6c25118c',
  livingRoom: '1618221195710-dd6b41faaea6',
  lamp: '1513506003901-1e6a229e2d15',
  sofa: '1555041469-a586c61ea9bc',
  chair: '1592078615290-033ee584e267',
  pillow: '1584100936595-c0654b55a2e2',
  clinic: '1519494026892-80bbd2d6fd0d',
  dental: '1629909613654-28e377c37b09',
  warehouse: '1586528116311-ad8dd3c8310d',
  // potret untuk avatar pengguna
  rina: '1494790108377-be9c29b29330',
  dimas: '1507003211169-0a1dd7228f2d',
  andi: '1500648767791-00dcc994a43e',
  sari: '1580489944761-15a19d654956',
  budi: '1472099645785-5658abf4ff4e',
  maya: '1534528741775-53994a69daeb',
} as const;

export type PhotoName = keyof typeof PHOTOS;

export function Photo({ name, className = '', sizes = '40vw', alt = '', w = 1200 }: { name: PhotoName; className?: string; sizes?: string; alt?: string; w?: number }) {
  return (
    <Image
      src={`https://images.unsplash.com/photo-${PHOTOS[name]}?auto=format&fit=crop&w=${w}&q=75`}
      alt={alt}
      fill
      sizes={sizes}
      className={`object-cover ${className}`}
    />
  );
}

/** Foto profil bulat. size dalam cqw. */
export function Avatar({ name, size, ring = false }: { name: PhotoName; size: number; ring?: boolean }) {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-full bg-black/10 ${ring ? 'ring-[0.2cqw] ring-white' : ''}`}
      style={{ width: `${size}cqw`, height: `${size}cqw` }}
    >
      <Photo name={name} sizes="64px" w={160} className="object-[50%_25%]" />
    </span>
  );
}

/* ---------- ikon garis kecil ---------- */
const ICO: Record<string, string> = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  chart: 'M4 20V10M10 20V4M16 20v-7M21 20H3',
  box: 'M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c.8-4 3.6-6 7-6s6.2 2 7 6M16 3.5a4 4 0 0 1 0 7M18.5 15c1.8.8 3 2.7 3.5 6',
  file: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .3-1.4-1.4L17 5l-3-1-1 2h-2L10 4 7 5l.4 2L6 8.3 4 8 3 11l2 1v0l-2 1 1 3 2-.3 1.4 1.4L7 19l3 1 1-2h2l1 2 3-1-.4-2 1.4-1.4 2 .4 1-3z',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  cash: 'M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  bell: 'M6 17v-6a6 6 0 1 1 12 0v6l2 2H4zM10 21h4',
  scan: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16',
  cart: 'M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L21 8H6.2',
  pin: 'M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  chat: 'M4 5h16v11H8l-4 4z',
  truck: 'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  plus: 'M12 5v14M5 12h14',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  down: 'M12 5v14M6 13l6 6 6-6',
  up: 'M12 19V5M6 11l6-6 6 6',
};

export function Ico({ name, className = '', stroke = 2 }: { name: string; className?: string; stroke?: number }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICO[name] ?? ICO.box} />
    </svg>
  );
}

/** Garis tren kecil di kartu angka. */
export function Spark({ data, color, className = '' }: { data: number[]; color: string; className?: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${22 - ((v - min) / (max - min || 1)) * 20}`).join(' ');
  return (
    <svg viewBox="0 0 100 24" preserveAspectRatio="none" className={className} aria-hidden="true">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}

/** Kerangka aplikasi web: bilah browser, sidebar berlabel, area isi. */
export function AppShell({
  url,
  brand,
  letter,
  accent,
  nav,
  active,
  user,
  userName,
  userRole,
  children,
}: {
  url: string;
  brand: string;
  letter: string;
  accent: string;
  /** [label, ikon, angka notifikasi opsional] */
  nav: [string, string, string?][];
  active: number;
  user: PhotoName;
  userName: string;
  userRole: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col bg-[#f4f6f1] text-[#14231b]">
      <Bar url={url} />
      <div className="flex min-h-0 flex-1">
        <aside className="flex w-[15cqw] shrink-0 flex-col bg-[#12301f] px-[1.1cqw] py-[1.4cqw] text-white">
          <span className="flex items-center gap-[0.7cqw] px-[0.5cqw] text-[1.15cqw] font-extrabold tracking-[-0.02em]">
            <span className="grid h-[2.1cqw] w-[2.1cqw] place-items-center rounded-[0.6cqw] text-[1cqw] text-[#12301f]" style={{ background: accent }}>
              {letter}
            </span>
            {brand}
          </span>
          <p className="mt-[1.8cqw] px-[0.5cqw] text-[0.65cqw] font-bold uppercase tracking-[0.14em] text-white/35">Menu</p>
          <nav className="mt-[0.6cqw] space-y-[0.25cqw]">
            {nav.map(([label, icon, badge], i) => (
              <span
                key={label}
                className={`flex items-center gap-[0.7cqw] rounded-[0.6cqw] px-[0.6cqw] py-[0.55cqw] text-[0.85cqw] font-medium ${
                  i === active ? 'bg-white/[0.12] text-white' : 'text-white/55'
                }`}
              >
                <span style={{ color: i === active ? accent : undefined }}>
                  <Ico name={icon} className="h-[1.05cqw] w-[1.05cqw]" />
                </span>
                {label}
                {badge && (
                  <span className="ml-auto rounded-full px-[0.45cqw] py-[0.05cqw] text-[0.62cqw] font-bold text-[#12301f]" style={{ background: accent }}>
                    {badge}
                  </span>
                )}
              </span>
            ))}
          </nav>
          <div className="mt-auto flex items-center gap-[0.6cqw] rounded-[0.8cqw] bg-white/[0.06] p-[0.6cqw]">
            <Avatar name={user} size={2.2} />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[0.8cqw] font-semibold">{userName}</span>
              <span className="block truncate text-[0.65cqw] text-white/45">{userRole}</span>
            </span>
          </div>
        </aside>
        <main className="flex min-w-0 flex-1 flex-col gap-[1cqw] overflow-hidden p-[1.6cqw]">{children}</main>
      </div>
    </div>
  );
}

/** Judul halaman di dalam aplikasi. */
export function AppHeader({ kicker, title, children }: { kicker: React.ReactNode; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-[1cqw]">
      <div>
        <p className="text-[0.75cqw] text-black/45">{kicker}</p>
        <p className="text-[1.6cqw] font-extrabold leading-tight tracking-[-0.03em]">{title}</p>
      </div>
      <div className="flex items-center gap-[0.6cqw]">{children}</div>
    </div>
  );
}

export function SearchPill({ text }: { text: string }) {
  return (
    <span className="flex h-[2.3cqw] w-[16cqw] items-center gap-[0.5cqw] rounded-full bg-white px-[0.9cqw] text-[0.75cqw] text-black/40">
      <Ico name="search" className="h-[0.95cqw] w-[0.95cqw]" />
      {text}
    </span>
  );
}

export function Pill({ children, tone }: { children: React.ReactNode; tone: 'green' | 'yellow' | 'red' | 'grey' | 'blue' }) {
  const t = {
    green: 'bg-[#eaf6d3] text-[#3f6b08]',
    yellow: 'bg-[#fff2c2] text-[#8a6100]',
    red: 'bg-[#fde3dc] text-[#b13a17]',
    grey: 'bg-black/[0.06] text-black/55',
    blue: 'bg-[#e1edff] text-[#2456a6]',
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-[0.6cqw] py-[0.15cqw] text-[0.65cqw] font-bold ${t}`}>{children}</span>;
}
