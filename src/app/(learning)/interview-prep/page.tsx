import React from 'react';
import type { Metadata } from 'next';

import { BankRows } from '@/components/interview/BankNav';
import { InterviewPageController } from '@/components/interview/InterviewPageController';
import { LevelCount, LevelFilter, LevelFilterSetup } from '@/components/interview/LevelFilter';
import { PractisedCount, PractisedSetup } from '@/components/interview/PractisedMarkup';
import { PractisedController } from '@/components/interview/PractisedController';
import { ALL_BANKS } from '@/components/interview/practised-marks';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageShell } from '@/components/layout/PageShell';
import { Section } from '@/components/layout/Section';
import { siteLabel } from '@/lib/nav-labels';
import { pageMetadata } from '@/lib/page-metadata';
import { INTERVIEW_PREP_HREF } from '@/lib/site-links';

import { interviewLevelOptions, loadInterviewBanks, questionPages, totalLevelCounts } from './interview-banks';

export const metadata: Metadata = pageMetadata({
  title: siteLabel(INTERVIEW_PREP_HREF),
  description:
    'Interview questions on SystemVerilog, SVA and formal, UVM, AMBA, debug and SoC verification, from junior to senior staff, with model answers and links to the lessons that teach each topic.',
  path: INTERVIEW_PREP_HREF,
});

/**
 * The day of the last accuracy review. The six banks passed theirs in October
 * 2026 (docs/curriculum-quality/reviews/G29-B-*.accuracy.*.md); the 15 questions
 * added in December passed theirs on this day. Change it only when every
 * question in the banks has had a second review.
 */
const BANKS_REVIEWED_ON = { iso: '2026-12-24', label: '24 December 2026' };

/**
 * The interview prep index: the level filter and one row per bank. The
 * questions themselves are on one static page per bank
 * (/interview-prep/<bank>), so this page stays small.
 */
export default function InterviewPrepPage() {
  const banks = loadInterviewBanks();
  const levels = interviewLevelOptions(banks);
  const counts = totalLevelCounts(banks);
  const labels = Object.fromEntries(levels.map((level) => [level.value, level.label]));

  return (
    <PageShell width="reading">
      <LevelFilterSetup levels={levels} />
      <PractisedSetup levels={levels} scope={ALL_BANKS} />
      <PageHeader
        title={siteLabel(INTERVIEW_PREP_HREF)}
        lead="Questions from junior to senior staff, with model answers and the lessons that teach each topic. Answer each one first, typed or out loud, then open the model answer and tick the points you covered. What you type stays in this browser."
        meta={
          <>
            <span>
              <LevelCount counts={counts} levels={levels} /> in {banks.length} banks
            </span>
            <PractisedCount scope={ALL_BANKS} counts={counts} levels={levels} />
          </>
        }
      >
        <p className="mt-4 max-w-[30em] text-ui text-muted-foreground">
          The last review of the question banks was on{' '}
          <time dateTime={BANKS_REVIEWED_ON.iso}>{BANKS_REVIEWED_ON.label}</time>. Every question in all six banks has now had a
          second review against its sources. Where a model answer disagrees with a lesson, follow the lesson and the clause
          it cites.
        </p>
        <LevelFilter levels={levels} className="mt-6" />
      </PageHeader>

      <Section
        id="question-banks"
        title="Question banks"
        description="Each bank opens on its own page. The tag names the lesson that teaches it."
      >
        <BankRows banks={banks} levels={levels} />
      </Section>

      <PractisedController scope={ALL_BANKS} />
      <InterviewPageController counts={counts} labels={labels} elsewhere={questionPages(banks)} />
    </PageShell>
  );
}
