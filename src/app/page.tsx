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
import { homeJsonLd } from '@/lib/seo';

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Statement />
        <LaptopStory />
        <div className="h-24 bg-cream sm:h-32" />
        <Services />
        <Why />
        <CaseStudy />
        <Pricing />
        <Includes />
        <Process />
        <Terms />
        <Faq />
        <LatestArticles />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
