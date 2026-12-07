import { TERMS } from '@/lib/site';
import { Reveal } from './Reveal';
import { SectionHead } from './ui';

export function Terms() {
  return (
    <section id="ketentuan" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          eyebrow="Ketentuan"
          title="Ketentuan kerja sama"
          accent="yang adil."
          text="Kami tulis di depan supaya tidak ada salah paham di tengah jalan. Detail final tercantum di surat penawaran."
        />
        <ol className="mt-14 grid gap-x-10 sm:mt-20 md:grid-cols-2">
          {TERMS.map((t, i) => (
            <Reveal as="li" key={i} delay={(i % 2) * 0.06} className="flex gap-5 border-t border-line py-6 sm:gap-7 sm:py-7">
              <span className="display w-12 shrink-0 text-[34px] text-leaf sm:w-14 sm:text-[40px]">{String(i + 1).padStart(2, '0')}</span>
              <p className="pt-1 text-[15.5px] leading-relaxed text-ink-2 sm:text-[16.5px]">{t}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
