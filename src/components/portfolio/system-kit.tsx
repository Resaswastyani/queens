'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Face, Ic, type PhotoKey } from './kit';

/*
 * Kerangka dashboard bersama untuk demo sistem.
 * Desktop: sidebar tetap. Tablet dan HP: top bar dengan laci menu.
 * Tabel berubah jadi kartu di layar kecil.
 */

export type NavItem = { id: string; label: string; icon: string; badge?: string | number };

export type Theme = {
  accent: string;
  /** teks di atas warna aksen */
  onAccent?: string;
  side: string;
  sideInk: string;
  bg: string;
  font?: string;
};

export function SysShell({
  brand,
  brandIcon,
  theme,
  nav,
  active,
  onNav,
  user,
  title,
  subtitle,
  actions,
  search,
  children,
}: {
  brand: string;
  brandIcon: string;
  theme: Theme;
  nav: NavItem[];
  active: string;
  onNav: (id: string) => void;
  user: { name: string; role: string; face: PhotoKey };
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  search?: string;
  children: ReactNode;
}) {
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawer]);

  const Side = ({ onPick }: { onPick?: () => void }) => (
    <div className="flex h-full flex-col" style={{ background: theme.side, color: theme.sideInk }}>
      <div className="flex items-center gap-2.5 px-5 py-5">
        <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: theme.accent, color: theme.onAccent ?? '#fff' }}>
          <Ic n={brandIcon} size={19} stroke={2.1} />
        </span>
        <span className="text-[16px] font-bold leading-tight tracking-[-0.01em]">{brand}</span>
      </div>
      <nav className="mt-2 flex-1 space-y-0.5 overflow-y-auto px-3">
        {nav.map((n) => {
          const on = n.id === active;
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                onNav(n.id);
                onPick?.();
              }}
              aria-current={on ? 'page' : undefined}
              className="relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14.5px] font-medium transition-colors"
              style={on ? { background: 'color-mix(in srgb, currentColor 12%, transparent)' } : { opacity: 0.72 }}
            >
              {on && <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full" style={{ background: theme.accent }} />}
              <Ic n={n.icon} size={18} />
              <span className="flex-1">{n.label}</span>
              {n.badge !== undefined && (
                <span className="rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ background: theme.accent, color: theme.onAccent ?? '#fff' }}>
                  {n.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
      <div className="m-3 flex items-center gap-3 rounded-2xl p-3" style={{ background: 'color-mix(in srgb, currentColor 8%, transparent)' }}>
        <Face k={user.face} size={38} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-semibold">{user.name}</span>
          <span className="block truncate text-[12px] opacity-60">{user.role}</span>
        </span>
        <Ic n="logout" size={17} className="opacity-60" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lg:pl-[248px]" style={{ background: theme.bg, fontFamily: theme.font }}>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] lg:block">
        <Side />
      </aside>

      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-[140] bg-black/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)}>
            <motion.aside
              className="h-full w-[min(84vw,300px)]"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Side onPick={() => setDrawer(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="sticky top-0 z-20 border-b border-black/[0.06] backdrop-blur-md" style={{ background: `color-mix(in srgb, ${theme.bg} 88%, transparent)` }}>
        <div className="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <button type="button" onClick={() => setDrawer(true)} className="grid h-10 w-10 place-items-center rounded-xl bg-white shadow-sm lg:hidden" aria-label="Menu">
            <Ic n="menu" size={19} />
          </button>
          <label className="hidden h-10 max-w-[420px] flex-1 items-center gap-2.5 rounded-xl bg-white px-3.5 text-[14px] text-black/45 shadow-sm md:flex">
            <Ic n="search" size={17} />
            <input className="w-full bg-transparent text-black placeholder:text-black/40 focus:outline-none" placeholder={search ?? 'Search'} />
            <kbd className="rounded-md bg-black/5 px-1.5 py-0.5 text-[11px] font-semibold">⌘K</kbd>
          </label>
          <span className="flex-1 truncate text-[15px] font-bold md:hidden">{brand}</span>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" className="relative grid h-10 w-10 place-items-center rounded-xl bg-white shadow-sm" aria-label="Notifications">
              <Ic n="bell" size={18} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full ring-2 ring-white" style={{ background: theme.accent }} />
            </button>
            <Face k={user.face} size={40} className="hidden sm:block" />
          </div>
        </div>
      </header>

      <main className="px-4 pb-32 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.025em]">{title}</h1>
            {subtitle && <p className="mt-1 text-[14.5px] text-black/55">{subtitle}</p>}
          </div>
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }} className="mt-6">
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

/* ---------- kartu dan angka ---------- */

export function Card({ title, action, children, className = '', pad = true }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string; pad?: boolean }) {
  return (
    <section className={`rounded-[20px] bg-white shadow-[0_1px_2px_rgba(0,0,0,.04),0_8px_24px_-12px_rgba(0,0,0,.08)] ${pad ? 'p-5' : ''} ${className}`}>
      {(title || action) && (
        <div className={`flex items-center justify-between gap-3 ${pad ? 'mb-4' : 'px-5 pb-3 pt-5'}`}>
          {title && <h2 className="text-[16px] font-bold tracking-[-0.01em]">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Kpi({ label, value, delta, icon, accent, up = true, note }: { label: string; value: string; delta?: string; icon: string; accent: string; up?: boolean; note?: string }) {
  return (
    <div className="rounded-[20px] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.04),0_8px_24px_-12px_rgba(0,0,0,.08)]">
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] font-medium text-black/55">{label}</span>
        <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `color-mix(in srgb, ${accent} 14%, white)`, color: accent }}>
          <Ic n={icon} size={18} />
        </span>
      </div>
      <p className="mt-3 text-[clamp(22px,2.2vw,28px)] font-bold tracking-[-0.025em] tabular-nums">{value}</p>
      {(delta || note) && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[13px]">
          {delta && (
            <span className={`rounded-md px-1.5 py-0.5 font-semibold ${up ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
              {up ? '↑' : '↓'} {delta}
            </span>
          )}
          {note && <span className="text-black/45">{note}</span>}
        </p>
      )}
    </div>
  );
}

const TONES: Record<string, string> = {
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  amber: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  red: 'bg-rose-50 text-rose-700 ring-rose-600/15',
  blue: 'bg-sky-50 text-sky-700 ring-sky-600/15',
  violet: 'bg-violet-50 text-violet-700 ring-violet-600/15',
  gray: 'bg-zinc-100 text-zinc-600 ring-zinc-500/15',
};

export function Badge({ tone = 'gray', children }: { tone?: keyof typeof TONES | string; children: ReactNode }) {
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-semibold ring-1 ring-inset ${TONES[tone] ?? TONES.gray}`}>{children}</span>;
}

export function Progress({ value, color, h = 8 }: { value: number; color: string; h?: number }) {
  return (
    <div className="w-full overflow-hidden rounded-full bg-black/[0.06]" style={{ height: h }}>
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: color }} />
    </div>
  );
}

export function Btn({ children, onClick, primary, accent, icon, onAccent }: { children: ReactNode; onClick?: () => void; primary?: boolean; accent: string; icon?: string; onAccent?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-10 items-center gap-2 rounded-xl px-4 text-[14px] font-semibold transition-transform active:scale-[0.98] ${primary ? '' : 'bg-white shadow-sm ring-1 ring-black/[0.06] hover:bg-zinc-50'}`}
      style={primary ? { background: accent, color: onAccent ?? '#fff' } : undefined}
    >
      {icon && <Ic n={icon} size={16} />}
      {children}
    </button>
  );
}

export function Tabs<T extends string>({ items, value, onChange, accent }: { items: { id: T; label: string }[]; value: T; onChange: (v: T) => void; accent: string }) {
  return (
    <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-xl bg-black/[0.04] p-1">
      {items.map((i) => (
        <button
          key={i.id}
          type="button"
          onClick={() => onChange(i.id)}
          aria-pressed={value === i.id}
          className={`shrink-0 rounded-lg px-3.5 py-1.5 text-[13.5px] font-semibold transition-colors ${value === i.id ? 'bg-white shadow-sm' : 'text-black/55 hover:text-black'}`}
          style={value === i.id ? { color: accent } : undefined}
        >
          {i.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- grafik ---------- */

/** Grafik area halus; data dalam angka mentah, skala otomatis. */
export function Area({ data, color, labels, h = 200, second, secondColor = '#c7cbd1', fmt }: { data: number[]; color: string; labels?: string[]; h?: number; second?: number[]; secondColor?: string; fmt?: (n: number) => string }) {
  const max = Math.max(...data, ...(second ?? [])) * 1.12;
  const W = 600;
  const pts = (d: number[]) => d.map((v, i) => [(i / (d.length - 1)) * W, h - (v / max) * h] as const);
  const path = (p: readonly (readonly [number, number])[]) =>
    p.reduce((s, [x, y], i, a) => {
      if (i === 0) return `M${x},${y}`;
      const [px, py] = a[i - 1];
      const cx = (px + x) / 2;
      return `${s} C${cx},${py} ${cx},${y} ${x},${y}`;
    }, '');
  const p1 = pts(data);
  const id = `g${color.replace(/[^a-z0-9]/gi, '')}`;
  return (
    <div>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" className="block w-full" style={{ height: h }} aria-hidden="true">
          <defs>
            <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity=".22" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1="0" x2={W} y1={h * g} y2={h * g} stroke="#000" strokeOpacity=".06" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
          ))}
          {second && <path d={path(pts(second))} fill="none" stroke={secondColor} strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />}
          <path d={`${path(p1)} L${W},${h} L0,${h}Z`} fill={`url(#${id})`} />
          <path d={path(p1)} fill="none" stroke={color} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
        {fmt && (
          <span className="absolute right-0 top-0 rounded-lg bg-white/90 px-2 py-1 text-[12px] font-semibold shadow-sm">
            {fmt(data[data.length - 1])}
          </span>
        )}
      </div>
      {labels && (
        <div className="mt-2 flex justify-between text-[11.5px] text-black/40">
          {labels.map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Grafik batang vertikal berbasis flex supaya tajam di semua ukuran. */
export function Bars({ data, labels, color, h = 180, highlight, fmt }: { data: number[]; labels: string[]; color: string; h?: number; highlight?: number; fmt?: (n: number) => string }) {
  const max = Math.max(...data);
  return (
    <div>
      <div className="flex items-end gap-[3%]" style={{ height: h }}>
        {data.map((v, i) => (
          <div key={i} className="group relative flex h-full flex-1 flex-col justify-end">
            <div
              className="w-full rounded-t-[6px] transition-all duration-500"
              style={{ height: `${(v / max) * 100}%`, background: highlight === undefined || highlight === i ? color : `color-mix(in srgb, ${color} 28%, white)` }}
            />
            {fmt && (
              <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black px-1.5 py-0.5 text-[11px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                {fmt(v)}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-[3%] text-center text-[11.5px] text-black/40">
        {labels.map((l, i) => (
          <span key={i} className="flex-1 truncate">
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Donut({ parts, size = 150, stroke = 18, center }: { parts: { v: number; c: string }[]; size?: number; stroke?: number; center?: ReactNode }) {
  const total = parts.reduce((s, p) => s + p.v, 0);
  const r = (size - stroke) / 2;
  const L = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#000" strokeOpacity=".05" strokeWidth={stroke} />
        {parts.map((p, i) => {
          const len = (p.v / total) * L;
          const el = <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={p.c} strokeWidth={stroke} strokeDasharray={`${Math.max(0, len - 3)} ${L}`} strokeDashoffset={-acc} strokeLinecap="round" />;
          acc += len;
          return el;
        })}
      </svg>
      {center && <div className="absolute inset-0 grid place-items-center text-center">{center}</div>}
    </div>
  );
}

/* ---------- tabel responsif ---------- */

export type Col<R> = { h: string; r: (row: R) => ReactNode; className?: string; hideSm?: boolean };

/** Tabel di layar lebar, daftar kartu di HP. */
export function DataTable<R>({ cols, rows, keyOf, onRow, title }: { cols: Col<R>[]; rows: R[]; keyOf: (r: R) => string; onRow?: (r: R) => void; title?: (r: R) => ReactNode }) {
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[640px] text-left text-[14px]">
          <thead>
            <tr className="border-b border-black/[0.06] text-[12px] uppercase tracking-[0.06em] text-black/45">
              {cols.map((c) => (
                <th key={c.h} className={`px-5 py-3 font-semibold ${c.className ?? ''}`}>
                  {c.h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={keyOf(r)} onClick={() => onRow?.(r)} className={`border-b border-black/[0.05] last:border-0 ${onRow ? 'cursor-pointer hover:bg-black/[0.02]' : ''}`}>
                {cols.map((c) => (
                  <td key={c.h} className={`px-5 py-3.5 align-middle ${c.className ?? ''}`}>
                    {c.r(r)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="divide-y divide-black/[0.06] md:hidden">
        {rows.map((r) => (
          <li key={keyOf(r)}>
            <button type="button" onClick={() => onRow?.(r)} className="w-full px-4 py-3.5 text-left">
              {title && <div className="mb-2">{title(r)}</div>}
              <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13px]">
                {cols
                  .filter((c) => !c.hideSm)
                  .map((c) => (
                    <div key={c.h} className="min-w-0">
                      <dt className="text-[11px] uppercase tracking-[0.06em] text-black/40">{c.h}</dt>
                      <dd className="mt-0.5 truncate">{c.r(r)}</dd>
                    </div>
                  ))}
              </dl>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Panel samping untuk detail baris (laci dari kanan, penuh di HP). */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: ReactNode; children: ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[140] flex justify-end bg-black/35" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.aside
            role="dialog"
            aria-modal="true"
            className="flex h-full w-full max-w-[460px] flex-col bg-white"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-black/[0.06] px-5 py-4">
              <div className="min-w-0 text-[17px] font-bold">{title}</div>
              <button type="button" onClick={onClose} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-black/[0.04]" aria-label="Close">
                <Ic n="close" size={17} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 pb-32">{children}</div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Toast({ show, children, accent }: { show: boolean; children: ReactNode; accent: string }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed left-1/2 top-5 z-[160] flex -translate-x-1/2 items-center gap-2.5 rounded-2xl bg-[#111] px-4 py-3 text-[14px] font-medium text-white shadow-xl"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
        >
          <span className="grid h-6 w-6 place-items-center rounded-full" style={{ background: accent }}>
            <Ic n="check" size={14} stroke={2.6} />
          </span>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function useToast(ms = 2200) {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    if (!msg) return;
    const id = setTimeout(() => setMsg(null), ms);
    return () => clearTimeout(id);
  }, [msg, ms]);
  return [msg, setMsg] as const;
}
