import Link from 'next/link';
import { ARTICLES } from '@/lib/articles';
import { ArticleCard } from './ArticleCard';
import { Reveal } from './Reveal';
import { SectionHead } from './ui';

/** Tiga artikel terbaru di beranda, sekaligus jalur internal ke blog untuk Google. */
export function LatestArticles() {
  const latest = [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 3);
  return (
    <section className="section bg-cream">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead label="Artikel" title="Panduan untuk" accent="pemilik bisnis" />
          <Link href="/artikel" className="text-[15px] font-semibold text-forest hover:underline">
            Semua artikel
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.06} className="h-full">
              <ArticleCard a={a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
