import type { Metadata } from 'next';

import AnimatedUvmTestbenchDiagram from '@/components/diagrams/AnimatedUvmTestbenchDiagram';
import LearnInLesson from '@/components/practice/LearnInLesson';
import { PracticeInfoPage } from '@/components/practice/PracticeInfoPage';
import { pageMetadata } from '@/lib/page-metadata';
import { requirePracticePage } from '@/lib/practice-links';

const HREF = '/practice/visualizations/uvm-component-relationships';
const practice = requirePracticePage(HREF);

export const metadata: Metadata = pageMetadata({ title: practice.title, description: practice.description, path: HREF });

const UvmComponentRelationshipVisualizerPage = () => {
  return (
    <PracticeInfoPage href={HREF}
      title={practice.title}
      description={practice.description}
      diagrams={[<AnimatedUvmTestbenchDiagram key="uvm-agent-topology" />]}
    >
      <LearnInLesson item={practice} />
    </PracticeInfoPage>
  );
};

export default UvmComponentRelationshipVisualizerPage;
