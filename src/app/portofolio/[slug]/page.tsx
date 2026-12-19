import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DemoBar } from '@/components/portfolio/DemoBar';
import { LangProvider } from '@/components/portfolio/i18n';
import { DEMOS } from '@/demos';
import { PROJECTS, getProject, portfolioHref } from '@/lib/portfolio';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.name}: ${p.title.id} (demo portofolio)`;
  return {
    title,
    description: p.summary.id,
    alternates: { canonical: portfolioHref(p.slug) },
    // Demo berisi bisnis dan data ilustrasi, jadi tidak diindeks sebagai halaman bisnis sungguhan.
    robots: { index: false, follow: true },
    openGraph: { title, description: p.summary.id, url: portfolioHref(p.slug), type: 'website', locale: 'id_ID' },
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
