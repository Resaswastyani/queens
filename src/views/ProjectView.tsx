import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DemoBar } from '@/components/portfolio/DemoBar';
import { LangProvider } from '@/components/portfolio/i18n';
import { DEMOS } from '@/demos';
import type { Lang } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getProject, portfolioHref, shotSrc } from '@/lib/portfolio';

/** Metadata satu karya portofolio dalam bahasa yang diminta. */
export function projectMeta(lang: Lang, slug: string): Metadata {
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.name}: ${p.title[lang]}`;
  const image = shotSrc(p.slug, lang);
  return {
    ...pageMeta({
      lang,
      path: portfolioHref(p.slug),
      title,
      description: p.summary[lang],
      openGraph: { images: [{ url: image, width: 1280, height: 880, alt: title }] },
    }),
    // Karya konsep berisi bisnis dan data contoh, jadi tidak diindeks sebagai halaman bisnis sungguhan.
    robots: { index: false, follow: true },
    twitter: { card: 'summary_large_image', title, description: p.summary[lang], images: [image] },
  };
}

export function ProjectView({ lang, slug }: { lang: Lang; slug: string }) {
  const project = getProject(slug);
  const Demo = DEMOS[slug];
  if (!project || !Demo) notFound();
  return (
    <LangProvider lang={lang}>
      <Demo />
      <DemoBar project={project} />
    </LangProvider>
  );
}
