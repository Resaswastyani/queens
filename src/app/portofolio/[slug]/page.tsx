import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DemoBar } from '@/components/portfolio/DemoBar';
import { LangProvider } from '@/components/portfolio/i18n';
import { DEMOS } from '@/demos';
import { PROJECTS, getProject, portfolioHref, shotSrc } from '@/lib/portfolio';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.name}: ${p.title.id}`;
  return {
    title,
    description: p.summary.id,
    alternates: { canonical: portfolioHref(p.slug) },
    // Karya konsep berisi bisnis dan data contoh, jadi tidak diindeks sebagai halaman bisnis sungguhan.
    robots: { index: false, follow: true },
    openGraph: { title, description: p.summary.id, url: portfolioHref(p.slug), type: 'website', locale: 'id_ID', images: [{ url: shotSrc(p.slug), width: 1280, height: 880, alt: title }] },
    twitter: { card: 'summary_large_image', title, description: p.summary.id, images: [shotSrc(p.slug)] },
  };
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  const Demo = DEMOS[slug];
  if (!project || !Demo) notFound();
  return (
    <LangProvider>
      <Demo />
      <DemoBar project={project} />
    </LangProvider>
  );
}
