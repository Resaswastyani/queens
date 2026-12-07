'use client';

import { motion } from 'motion/react';
import { SITE } from '@/lib/site';
import { Laptop, Phone } from './devices';
import { CompanyDesktop, KasiraMobile, LandingMobile } from './screens';
import { WhatsAppGlyph, waConsult } from './ui';

const EASE = [0.16, 1, 0.3, 1] as const;

function Line({ text, gray, delay }: { text: string; gray?: boolean; delay: number }) {
  return (
    <motion.span
      className="block overflow-hidden pb-[0.02em] pt-[0.05em]"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      <motion.span
        className={`block ${gray ? 'text-white/35' : ''}`}
        variants={{ hidden: { y: '105%' }, show: { y: '0%', transition: { duration: 1, delay, ease: EASE } } }}
      >
        {text}
      </motion.span>
    </motion.span>
  );
}

export function FinalCta() {
  return (
    <section id="kontak" className="relative overflow-hidden bg-[#0a0c0a] pt-24 text-white sm:pt-32">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(55%_60%_at_50%_100%,rgba(196,229,56,.14),transparent_70%)]" />
      <div className="container-x relative text-center">
        <p className="eyebrow mb-6 inline-flex items-center gap-2 text-lime">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          Siap mulai?
        </p>
        <h2 className="display text-[clamp(52px,11vw,180px)]">
          <Line text="Ayo bangun" delay={0} />
          <Line text="website Anda." gray delay={0.08} />
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="mx-auto mt-7 max-w-xl text-[16px] leading-relaxed text-white/65 sm:text-[17px]"
        >
          Ceritakan kebutuhan Anda, kami bantu pilih paket yang paling pas. Konsultasi gratis dan tanpa komitmen.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          className="mt-9 flex flex-col items-center gap-3"
        >
          <a
            href={waConsult()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-16 items-center gap-3 rounded-full bg-lime pl-2 pr-8 text-[16px] font-bold uppercase tracking-[0.08em] text-forest transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:scale-[1.04]"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-forest text-lime transition-transform duration-500 group-hover:rotate-12">
              <WhatsAppGlyph size={24} />
            </span>
            Ngobrol yuk
          </a>
          <span className="text-[13px] text-white/45">WhatsApp {SITE.waDisplay}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 120 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.3, ease: EASE }}
          className="relative mx-auto mt-16 w-[min(94vw,880px)] sm:mt-20"
        >
          <Laptop shadow={false}>
            <CompanyDesktop />
          </Laptop>
          <Phone className="absolute -left-[4%] bottom-[-4%] w-[21%] -rotate-[5deg] sm:-left-[8%]">
            <LandingMobile />
          </Phone>
          <Phone className="absolute -right-[4%] bottom-[-4%] w-[21%] rotate-[5deg] sm:-right-[8%]">
            <KasiraMobile />
          </Phone>
        </motion.div>
      </div>
      <div className="relative -mt-10 h-24 bg-gradient-to-b from-transparent to-[#0a0c0a] sm:-mt-16" />
    </section>
  );
}
