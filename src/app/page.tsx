import { pageMeta } from '@/lib/meta';
import { SEO_TITLE } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { HomeView } from '@/views/HomeView';

export const metadata = pageMeta({ lang: 'id', path: '/', title: `${SEO_TITLE} | ${SITE.name}`, description: SITE.description, absolute: true });

export default function Home() {
  return <HomeView lang="id" />;
}
