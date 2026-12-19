import { pageMeta } from '@/lib/meta';
import { SERVICES_INDEX_META, ServicesIndexView } from '@/views/ServicesIndexView';

export const metadata = pageMeta({ lang: 'en', path: '/layanan', ...SERVICES_INDEX_META.en });

export default function ServicesPage() {
  return <ServicesIndexView lang="en" />;
}
