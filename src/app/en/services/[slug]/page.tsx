import { SERVICE_PAGES } from '@/lib/services';
import { ServiceView, serviceMeta } from '@/views/ServiceView';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  return serviceMeta('en', (await params).slug);
}

export default async function ServicePage({ params }: Props) {
  return <ServiceView lang="en" slug={(await params).slug} />;
}
