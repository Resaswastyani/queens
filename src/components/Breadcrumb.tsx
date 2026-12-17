import Link from 'next/link';
import { Icon } from './ui';

/** Jejak halaman, membantu pengunjung dan mesin pencari memahami struktur situs. */
export function Breadcrumb({ items, dark = false }: { items: { name: string; href?: string }[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1.5 text-[14px] ${dark ? 'text-white/60' : 'text-muted'}`}>
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-1.5">
            {i > 0 && <Icon name="chevronRight" size={14} stroke={2} className="opacity-60" />}
            {it.href ? (
              <Link href={it.href} className={`transition-colors ${dark ? 'hover:text-white' : 'hover:text-ink'}`}>
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className={`font-medium ${dark ? 'text-white' : 'text-ink'}`}>
                {it.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
