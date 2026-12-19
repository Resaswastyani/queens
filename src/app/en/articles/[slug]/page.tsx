import { ARTICLES } from '@/lib/articles';
import { ArticleView, articleMeta } from '@/views/ArticleView';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  return articleMeta('en', (await params).slug);
}

export default async function ArticlePage({ params }: Props) {
  return <ArticleView lang="en" slug={(await params).slug} />;
}
