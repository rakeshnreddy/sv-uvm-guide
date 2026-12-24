import type { Metadata } from 'next';
import dynamic from 'next/dynamic';

import LearnInLesson from '@/components/practice/LearnInLesson';
import { PracticeInfoPage } from '@/components/practice/PracticeInfoPage';
import { pageMetadata } from '@/lib/page-metadata';
import { requirePracticePage } from '@/lib/practice-links';

const StateMachineDesigner = dynamic(
  () => import('@/components/animations/StateMachineDesigner'),
  {
    ssr: false,
    loading: () => <div className="flex h-64 items-center justify-center">Loading visualization...</div>,
  },
);

const HREF = '/practice/visualizations/state-machine-designer';
const practice = requirePracticePage(HREF);

export const metadata: Metadata = pageMetadata({ title: practice.title, description: practice.description, path: HREF });

const StateMachineDesignerPage = () => {
  return (
    <PracticeInfoPage href={HREF} title={practice.title} description={practice.description} diagrams={[<StateMachineDesigner key="state-machine" />]}>
      <LearnInLesson item={practice} />
    </PracticeInfoPage>
  );
};

export default StateMachineDesignerPage;
