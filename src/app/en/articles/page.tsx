import { pageMeta } from '@/lib/meta';
import { ARTICLES_INDEX_META, ArticlesIndexView } from '@/views/ArticlesIndexView';

export const metadata = {
  ...pageMeta({ lang: 'en', path: '/artikel', ...ARTICLES_INDEX_META.en }),
  twitter: { card: 'summary_large_image', ...ARTICLES_INDEX_META.en },
};

export default function ArticlesPage() {
  return <ArticlesIndexView lang="en" />;
}
