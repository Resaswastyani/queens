import type { Lang } from '@/lib/i18n';
import { content } from '@/lib/site';
import { Reveal } from './Reveal';
import { SectionHead } from './ui';

const COPY = {
  id: { label: 'Ketentuan', title: 'Ketentuan kerja sama yang adil', text: 'Kami tulis di depan supaya tidak ada salah paham di tengah jalan. Detail final tercantum di surat penawaran.' },
  en: { label: 'Terms', title: 'Fair terms of working together', text: 'We put them up front so there are no misunderstandings along the way. Final details are in the written quote.' },
};

export function Terms({ lang = 'id' }: { lang?: Lang }) {
  const c = COPY[lang];
  const TERMS = content(lang).TERMS;
  return (
    <section id="ketentuan" className="section bg-cream">
      <div className="container-x">
        <SectionHead
          label={c.label}
          title={c.title}
          text={c.text}
        />
        <ol className="mt-10 grid gap-x-12 md:grid-cols-2">
          {TERMS.map((t, i) => (
            <Reveal as="li" key={i} delay={(i % 2) * 0.05} className="flex gap-5 border-t border-line py-5 sm:py-6">
              <span className="tabular w-8 shrink-0 pt-[2px] text-[15px] font-bold text-leaf-ink">{String(i + 1).padStart(2, '0')}</span>
              <p className="text-[15.5px] leading-relaxed text-ink-2">{t}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
