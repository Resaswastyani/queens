import Image from 'next/image';
import type { Lang } from '@/lib/i18n';
import { SITE } from '@/lib/site';
import { PillLink, waConsult } from './ui';

/** Ajakan konsultasi di akhir halaman layanan. */
const T = {
  id: { title: 'Siap mulai? Konsultasi dulu, gratis.', text: 'Ceritakan kebutuhan Anda lewat WhatsApp. Kami bantu pilih paket yang paling pas, tanpa komitmen.', cta: 'Konsultasi gratis' },
  en: { title: 'Ready to start? Talk to us first, for free.', text: 'Tell us what you need on WhatsApp. We will help you pick the plan that fits best, with no commitment.', cta: 'Free consultation' },
};

export function CtaBand({ topic, title, lang = 'id' }: { topic?: string; title?: string; lang?: Lang }) {
  const t = T[lang];
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[32px] bg-forest px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <Image src="/brand/crown.webp" alt="" width={240} height={150} className="mx-auto h-auto w-[56px]" />
          <h2 className="t-h2 mx-auto mt-5 max-w-[680px] text-white">{title ?? t.title}</h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-relaxed text-white/70">
            {t.text}
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <PillLink href={waConsult(topic, lang)} external tone="lime">
              {t.cta}
            </PillLink>
            <span className="text-[13.5px] text-white/50">WhatsApp {SITE.waDisplay}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
