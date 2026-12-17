import Image from 'next/image';
import { SITE } from '@/lib/site';
import { PillLink, waConsult } from './ui';

/** Ajakan konsultasi di akhir halaman layanan. */
export function CtaBand({ topic, title = 'Siap mulai? Konsultasi dulu, gratis.' }: { topic?: string; title?: string }) {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[32px] bg-forest px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <Image src="/brand/crown.webp" alt="" width={240} height={150} className="mx-auto h-auto w-[56px]" />
          <h2 className="t-h2 mx-auto mt-5 max-w-[680px] text-white">{title}</h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-relaxed text-white/70">
            Ceritakan kebutuhan Anda lewat WhatsApp. Kami bantu pilih paket yang paling pas, tanpa komitmen.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <PillLink href={waConsult(topic)} external tone="lime">
              Konsultasi gratis
            </PillLink>
            <span className="text-[13.5px] text-white/50">WhatsApp {SITE.waDisplay}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
