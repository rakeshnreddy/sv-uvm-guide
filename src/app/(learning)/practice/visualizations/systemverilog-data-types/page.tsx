import type { Metadata } from 'next';
import dynamic from 'next/dynamic';

import LearnInLesson from '@/components/practice/LearnInLesson';
import { PracticeInfoPage } from '@/components/practice/PracticeInfoPage';
import { pageMetadata } from '@/lib/page-metadata';
import { requirePracticePage } from '@/lib/practice-links';

const SystemVerilogDataTypesAnimation = dynamic(
  () => import('@/components/animations/SystemVerilogDataTypesAnimation'),
  {
    ssr: false,
    loading: () => <div className="flex h-64 items-center justify-center">Loading visualization...</div>,
  },
);

const HREF = '/practice/visualizations/systemverilog-data-types';
const practice = requirePracticePage(HREF);

export const metadata: Metadata = pageMetadata({ title: practice.title, description: practice.description, path: HREF });

const SystemVerilogDataTypesPage = () => {
  return (
    <PracticeInfoPage href={HREF}
      title={practice.title}
      description={practice.description}
      diagrams={[<SystemVerilogDataTypesAnimation key="sv-data" />]}
    >
      <LearnInLesson item={practice} />
    </PracticeInfoPage>
  );
};

export default SystemVerilogDataTypesPage;
