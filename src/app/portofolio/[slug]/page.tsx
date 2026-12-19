import { PROJECTS } from '@/lib/portfolio';
import { ProjectView, projectMeta } from '@/views/ProjectView';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  return projectMeta('id', (await params).slug);
}

export default async function ProjectPage({ params }: Props) {
  return <ProjectView lang="id" slug={(await params).slug} />;
}
