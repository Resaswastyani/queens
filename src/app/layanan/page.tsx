import { pageMeta } from '@/lib/meta';
import { SERVICES_INDEX_META, ServicesIndexView } from '@/views/ServicesIndexView';

export const metadata = pageMeta({ lang: 'id', path: '/layanan', ...SERVICES_INDEX_META.id });

export default function LayananPage() {
  return <ServicesIndexView lang="id" />;
}
