import { pageMeta } from '@/lib/meta';
import { PORTFOLIO_META, PortfolioIndexView } from '@/views/PortfolioIndexView';

export const metadata = pageMeta({ lang: 'en', path: '/portofolio', ...PORTFOLIO_META.en });

export default function PortfolioPage() {
  return <PortfolioIndexView lang="en" />;
}
