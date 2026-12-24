import type { Metadata } from 'next';
import dynamic from 'next/dynamic';

import LearnInLesson from '@/components/practice/LearnInLesson';
import { PracticeInfoPage } from '@/components/practice/PracticeInfoPage';
import { pageMetadata } from '@/lib/page-metadata';
import { requirePracticePage } from '@/lib/practice-links';

const DataTypeComparisonChart = dynamic(
  () => import('@/components/charts/DataTypeComparisonChart'),
  {
    ssr: false,
    loading: () => <div className="flex h-64 items-center justify-center">Loading visualization...</div>,
  },
);

const HREF = '/practice/visualizations/data-type-comparison';
const practice = requirePracticePage(HREF);

export const metadata: Metadata = pageMetadata({ title: practice.title, description: practice.description, path: HREF });

const DataTypeComparisonChartPage = () => {
  return (
    <PracticeInfoPage href={HREF}
      title={practice.title}
      description={practice.description}
      charts={[<DataTypeComparisonChart key="dt-chart" />]}
    >
      <LearnInLesson item={practice} />
    </PracticeInfoPage>
  );
};

export default DataTypeComparisonChartPage;
