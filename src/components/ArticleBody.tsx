import Link from 'next/link';
import { href, type Lang } from '@/lib/i18n';
import type { ReactNode } from 'react';
import type { Block } from '@/lib/articles';

/** Mengubah [teks](/alamat) menjadi link dan **teks** menjadi tebal. */
export function Rich({ text, lang = 'id' }: { text: string; lang?: Lang }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      out.push(
        <Link key={k++} href={href(lang, m[2])} className="font-semibold text-forest underline decoration-lime decoration-2 underline-offset-[3px] hover:decoration-forest">
          {m[1]}
        </Link>,
      );
    } else {
      out.push(
        <strong key={k++} className="font-semibold text-ink">
          {m[3]}
        </strong>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** Isi artikel dengan tipografi yang nyaman dibaca. */
export function ArticleBody({ blocks, lang = 'id' }: { blocks: Block[]; lang?: Lang }) {
  return (
    <div className="text-[17px] leading-[1.8] text-ink-2">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2':
            return (
              <h2 key={i} className="mt-12 text-[clamp(24px,2.6vw,30px)] font-bold leading-tight tracking-[-0.02em] text-ink first:mt-0">
                {b.text}
              </h2>
            );
          case 'h3':
            return (
              <h3 key={i} className="mt-8 text-[19px] font-semibold leading-snug text-ink">
                {b.text}
              </h3>
            );
          case 'p':
            return (
              <p key={i} className="mt-4">
                <Rich text={b.text} lang={lang} />
              </p>
            );
          case 'list': {
            const Tag = b.ordered ? 'ol' : 'ul';
            return (
              <Tag key={i} className={`mt-5 space-y-3 ${b.ordered ? 'list-decimal pl-6 marker:font-semibold marker:text-leaf-ink' : ''}`}>
                {b.items.map((it) => (
                  <li key={it} className={b.ordered ? 'pl-1.5' : 'relative pl-7'}>
                    {!b.ordered && <span aria-hidden="true" className="absolute left-1 top-[0.72em] h-2 w-2 rounded-full bg-lime ring-[3px] ring-lime/25" />}
                    <Rich text={it} lang={lang} />
                  </li>
                ))}
              </Tag>
            );
          }
          case 'table':
            return (
              <div key={i} className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
                <table className="w-full min-w-[560px] border-collapse text-left text-[15px] leading-relaxed">
                  <thead>
                    <tr className="bg-forest text-white">
                      {b.head.map((h, j) => (
                        <th key={j} scope="col" className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-t border-line align-top even:bg-cream/50">
                        {r.map((c, n) => (
                          <td key={n} className={`px-4 py-3 ${n === 0 ? 'font-semibold text-ink' : ''}`}>
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'note':
            return (
              <p key={i} className="mt-7 rounded-2xl border-l-4 border-lime bg-lime/15 px-5 py-4 text-[16px] text-ink">
                <Rich text={b.text} lang={lang} />
              </p>
            );
        }
      })}
    </div>
  );
}
