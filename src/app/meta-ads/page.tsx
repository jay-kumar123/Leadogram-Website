import type { Metadata } from 'next';
import { MetaAdsPage } from '@/components/MetaAdsPage';

export const metadata: Metadata = {
  title: 'Meta Ads Management Platform for Facebook & Instagram | Leadogram',
  description:
    'Create and manage Facebook and Instagram campaigns in Leadogram. Use templates, build audiences, control placements, compare ad sets, and understand results in a clearer dashboard.',
};

export default function Page() {
  return <MetaAdsPage />;
}
