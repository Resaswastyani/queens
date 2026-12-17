import { TERMS } from '@/lib/site';
import { Reveal } from './Reveal';
import { SectionHead } from './ui';

export function Terms() {
  return (
    <section id="ketentuan" className="section bg-cream">
      <div className="container-x">
        <SectionHead
          label="Ketentuan"
          title="Ketentuan kerja sama yang adil"
          text="Kami tulis di depan supaya tidak ada salah paham di tengah jalan. Detail final tercantum di surat penawaran."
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
