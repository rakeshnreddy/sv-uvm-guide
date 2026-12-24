import type { Metadata } from 'next';

import ProceduralBlocksSimulator from '@/components/animations/ProceduralBlocksSimulator';
import LearnInLesson from '@/components/practice/LearnInLesson';
import { PracticeInfoPage } from '@/components/practice/PracticeInfoPage';
import { pageMetadata } from '@/lib/page-metadata';
import { requirePracticePage } from '@/lib/practice-links';

const HREF = '/practice/visualizations/procedural-blocks';
const practice = requirePracticePage(HREF);

export const metadata: Metadata = pageMetadata({ title: practice.title, description: practice.description, path: HREF });

// Runs on the deterministic process model (src/lib/sv-process-model.ts); no browser-only APIs are needed at render time.
const ProceduralBlocksPage = () => {
  return (
    <PracticeInfoPage href={HREF}
      title={practice.title}
      description="initial, always and final procedures over simulation time, with the region each update lands in."
      diagrams={[<ProceduralBlocksSimulator key="proc-blocks" />]}
    >
      <LearnInLesson item={practice} />
    </PracticeInfoPage>
  );
};

export default ProceduralBlocksPage;
