import { pageMeta } from '@/lib/meta';
import { SEO_TITLE_EN } from '@/lib/seo';
import { SITE, content } from '@/lib/site';
import { HomeView } from '@/views/HomeView';

const TITLE = `${SEO_TITLE_EN} | ${SITE.name}`;

export const metadata = pageMeta({ lang: 'en', path: '/', title: TITLE, description: content('en').SITE.description, absolute: true });

export default function EnglishHome() {
  return <HomeView lang="en" />;
}
