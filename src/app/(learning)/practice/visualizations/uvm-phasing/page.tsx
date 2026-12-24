import type { Metadata } from 'next';

import LearnInLesson from '@/components/practice/LearnInLesson';
import UvmPhasingDiagram from '@/components/diagrams/UvmPhasingDiagram';
import { UvmPhaseTimelineVisualizer } from '@/components/visualizers/UvmPhaseTimelineVisualizer';
import { PracticeInfoPage } from '@/components/practice/PracticeInfoPage';
import { pageMetadata } from '@/lib/page-metadata';
import { requirePracticePage } from '@/lib/practice-links';

const HREF = '/practice/visualizations/uvm-phasing';
const practice = requirePracticePage(HREF);

export const metadata: Metadata = pageMetadata({ title: practice.title, description: practice.description, path: HREF });

const UvmPhasingDiagramPage = () => {
  return (
    <PracticeInfoPage href={HREF}
      title={practice.title}
      description={practice.description}
      diagrams={[<UvmPhaseTimelineVisualizer key="uvm-phase-map" />, <UvmPhasingDiagram key="uvm-phasing" />]}
    >
      <LearnInLesson item={practice} />
    </PracticeInfoPage>
  );
};

export default UvmPhasingDiagramPage;
