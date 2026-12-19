import { CaseStudy } from '@/components/CaseStudy';
import { Faq } from '@/components/Faq';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Includes } from '@/components/Includes';
import { JsonLd } from '@/components/JsonLd';
import { LatestArticles } from '@/components/LatestArticles';
import { LaptopStory } from '@/components/LaptopStory';
import { Marquee } from '@/components/Marquee';
import { Nav } from '@/components/Nav';
import { Pricing } from '@/components/Pricing';
import { Process } from '@/components/Process';
import { Services } from '@/components/Services';
import { Statement } from '@/components/Statement';
import { Terms } from '@/components/Terms';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { Why } from '@/components/Why';
import type { Lang } from '@/lib/i18n';
import { homeJsonLd } from '@/lib/seo';

/** Isi beranda, dipakai oleh / (Indonesia) dan /en (Inggris). */
export function HomeView({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd data={homeJsonLd(lang)} />
      <Nav />
      <main>
        <Hero lang={lang} />
        <Marquee lang={lang} />
        <Statement lang={lang} />
        <LaptopStory lang={lang} />
        <div className="h-24 bg-cream sm:h-32" />
        <Services lang={lang} />
        <Why lang={lang} />
        <CaseStudy lang={lang} />
        <Pricing lang={lang} />
        <Includes lang={lang} />
        <Process lang={lang} />
        <Terms lang={lang} />
        <Faq lang={lang} />
        <LatestArticles lang={lang} />
        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
      <WhatsAppFloat />
    </>
  );
}
