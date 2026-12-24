import type { Metadata } from 'next';

import LearnInLesson from '@/components/practice/LearnInLesson';
import { PracticeInfoPage } from '@/components/practice/PracticeInfoPage';
import { CovergroupBuilder } from '@/components/visuals/CovergroupBuilder';
import { CoverageCrossExplorerVisualizer } from '@/components/visualizers/CoverageCrossExplorerVisualizer';
import { pageMetadata } from '@/lib/page-metadata';
import { requirePracticePage } from '@/lib/practice-links';

const HREF = '/practice/visualizations/coverage-analyzer';
const practice = requirePracticePage(HREF);

export const metadata: Metadata = pageMetadata({ title: practice.title, description: practice.description, path: HREF });

const CoverageAnalyzerPage = () => {
  return (
    <PracticeInfoPage href={HREF}
      title={practice.title}
      description={practice.description}
      diagrams={[<CoverageCrossExplorerVisualizer key="coverage-cross" />, <CovergroupBuilder key="covergroup-bins" />]}
    >
      <LearnInLesson item={practice} />
    </PracticeInfoPage>
  );
};

export default CoverageAnalyzerPage;
