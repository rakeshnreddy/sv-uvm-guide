import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

import { inlineLink } from '@/components/curriculum/overview-ui';
import { PageShell } from '@/components/layout/PageShell';
import { Section } from '@/components/layout/Section';
import { LearnerPageHeader } from '@/components/learner/LearnerSectionNav';
import { siteLabel } from '@/lib/nav-labels';
import { pageMetadata } from '@/lib/page-metadata';
import { REVIEW_HREF } from '@/lib/site-links';

import { MissedQuestionsLane } from './MissedQuestionsLane';
import ReviewPageClient from './ReviewPageClient';

export const metadata: Metadata = pageMetadata({
  title: siteLabel(REVIEW_HREF),
  description:
    'Review the lesson flashcards that are due today, oldest first, plus a few new cards from decks you have opened, and the lesson quiz questions you missed. Your review queue is stored only in this browser.',
  path: REVIEW_HREF,
});

/**
 * The flashcard review queue, then the lesson quiz questions the learner
 * missed. A static shell: both are built in the browser from the learner's
 * local records, so nothing here reads a session, a database or storage.
 */
export default function FlashcardReviewPage() {
  return (
    // The content width, like every page under the same tab strip; only the reading column below is capped.
    <PageShell width="content">
      <LearnerPageHeader
        current="review"
        title={<>{siteLabel(REVIEW_HREF)} flashcards and missed questions</>}
        lead={
          <>
            Cards you rate in a lesson come back here when they are due, oldest first, then a few new cards from decks you
            have opened. Below them are the{' '}
            <Link href="#missed-questions" className={inlineLink}>
              quiz questions you missed
            </Link>
            .
          </>
        }
      />
      <div className="max-w-3xl">
        <p className="mb-6 max-w-[30em] text-ui text-muted-foreground">
          Flip a card, then rate it: each button shows when the card would come back. Again starts the card over, and
          Hard, Good and Easy keep lengthening the gap.
        </p>
        <ReviewPageClient />
        {/* The lesson quiz links to this anchor. */}
        <Section
          id="missed-questions"
          title="Questions you missed"
          description="Lesson quiz questions you got wrong. Each one leaves the list after you answer it correctly on two different days, here, in the lesson or in a tier checkpoint."
          className="mt-12"
        >
          <MissedQuestionsLane />
        </Section>
      </div>
    </PageShell>
  );
}
