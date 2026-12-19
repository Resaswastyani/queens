import { pageMeta } from '@/lib/meta';
import { PORTFOLIO_META, PortfolioIndexView } from '@/views/PortfolioIndexView';

export const metadata = pageMeta({ lang: 'id', path: '/portofolio', ...PORTFOLIO_META.id });

export default function PortfolioPage() {
  return <PortfolioIndexView lang="id" />;
}
