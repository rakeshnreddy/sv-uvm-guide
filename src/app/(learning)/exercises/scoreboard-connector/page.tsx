import React from 'react';
import ScoreboardConnectorExercise from '@/components/exercises/ScoreboardConnectorExercise';
import { PracticeInfoPage } from '@/components/practice/PracticeInfoPage';
import LearnInLesson from '@/components/practice/LearnInLesson';
import { pageMetadata } from '@/lib/page-metadata';
import { requirePracticePage } from '@/lib/practice-links';

// The back link and lesson list come from the practice map (src/lib/practice-links.ts).
const HREF = '/exercises/scoreboard-connector';
const practice = requirePracticePage(HREF);

const ScoreboardConnectorPage: React.FC = () => {
  const pageTitle = practice.title;

  const content = (
    <>
      <LearnInLesson item={practice} variant="row" />
      <section className="mb-6 max-w-[30em]">
        <h2 className="text-h2 mb-2 text-foreground">Wire the checking side of an agent environment</h2>
        <p className="text-muted-foreground mb-1">
          The env holds an agent, a predictor, a scoreboard with an expected and an actual analysis FIFO, and a coverage subscriber.
          Write the env&apos;s connect_phase so the monitor&apos;s stream and the predictor&apos;s output each reach the right place.
        </p>
        <p className="text-muted-foreground">
          Every connect() you make is checked with the same rules uvm-core applies, and the generated code updates as you go.
          Some mistakes are UVM errors; others are legal UVM that silently breaks the checker.
        </p>
      </section>

      <div className="not-prose my-8">
        <ScoreboardConnectorExercise />
      </div>

      <section className="mt-6 max-w-[30em]">
        <h3 className="text-h3 mb-2 text-foreground">Learning objectives</h3>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Choose the caller and the argument of connect() for analysis connections, including imps named &quot;analysis_export&quot;.</li>
          <li>Explain why a missing analysis connection passes elaboration silently, and what it does to the scoreboard.</li>
          <li>Predict the order of analysis write() calls and explain why the scoreboard reads its inputs through analysis FIFOs.</li>
        </ul>
        <p className="text-muted-foreground mt-4">Use Check wiring to grade your connect_phase and Reset board to start over.</p>
      </section>
    </>
  );

  return (
    <PracticeInfoPage href={HREF} title={pageTitle}>
      {content}
    </PracticeInfoPage>
  );
};

export default ScoreboardConnectorPage;

export async function generateMetadata() {
  return pageMetadata({
    title: practice.title,
    description: "Wire a monitor, predictor, scoreboard FIFOs and coverage in a UVM env's connect_phase, graded by a model of uvm-core's connection rules.",
    path: HREF,
  });
}
