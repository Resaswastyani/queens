import { pageMeta } from '@/lib/meta';
import { ARTICLES_INDEX_META, ArticlesIndexView } from '@/views/ArticlesIndexView';

export const metadata = {
  ...pageMeta({ lang: 'id', path: '/artikel', ...ARTICLES_INDEX_META.id }),
  twitter: { card: 'summary_large_image', ...ARTICLES_INDEX_META.id },
};

export default function ArticlesPage() {
  return <ArticlesIndexView lang="id" />;
}
