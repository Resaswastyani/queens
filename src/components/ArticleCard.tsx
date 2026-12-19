import Link from 'next/link';
import { articleHref, formatDateIn, type LocalArticle } from '@/lib/articles';
import { href, type Lang } from '@/lib/i18n';
import { Icon } from './ui';

/** Kartu ringkas artikel untuk daftar artikel dan artikel terkait. */
export function ArticleCard({ a, dark = false, lang = 'id' }: { a: LocalArticle; dark?: boolean; lang?: Lang }) {
  return (
    <Link
      href={href(lang, articleHref(a.slug))}
      className={`group flex h-full flex-col rounded-[24px] border p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 sm:p-7 ${
        dark
          ? 'border-white/10 bg-white/[0.04] text-white hover:border-white/25'
          : 'border-line bg-white hover:border-forest/25 hover:shadow-[0_24px_50px_-30px_rgba(16,20,15,.45)]'
      }`}
    >
      <span className={`inline-flex w-fit rounded-full px-3 py-1 text-[12.5px] font-semibold ${dark ? 'bg-lime/15 text-lime' : 'bg-lime/30 text-leaf-ink'}`}>
        {a.category}
      </span>
      <h3 className={`mt-4 text-[19px] font-semibold leading-snug tracking-[-0.01em] ${dark ? 'text-white' : 'text-ink'}`}>{a.h1}</h3>
      <p className={`mt-3 line-clamp-3 text-[15px] leading-relaxed ${dark ? 'text-white/65' : 'text-muted'}`}>{a.description}</p>
      <span className={`mt-auto flex items-center justify-between pt-6 text-[13.5px] ${dark ? 'text-white/55' : 'text-muted'}`}>
        <span>
          {formatDateIn(lang, a.published)} · {a.minutes} {lang === 'en' ? 'min read' : 'menit baca'}
        </span>
        <span
          className={`grid h-9 w-9 place-items-center rounded-full transition-colors ${
            dark ? 'bg-white/10 text-white group-hover:bg-lime group-hover:text-forest' : 'bg-cream text-forest group-hover:bg-forest group-hover:text-lime'
          }`}
        >
          <Icon name="arrowUpRight" size={16} stroke={2} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  );
}
