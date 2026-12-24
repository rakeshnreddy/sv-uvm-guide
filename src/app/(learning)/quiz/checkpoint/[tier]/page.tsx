import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';

import { CheckpointQuiz } from '@/components/assessment/CheckpointQuiz';
import { inlineLink, textLink } from '@/components/curriculum/overview-ui';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageShell } from '@/components/layout/PageShell';
import { Section } from '@/components/layout/Section';
import { curriculumData } from '@/lib/curriculum-data';
import { buildCurriculumTotals, type StaticTier } from '@/lib/learner-stats';
import { siteLabel, siteLink } from '@/lib/nav-labels';
import { pageMetadata } from '@/lib/page-metadata';
import { listQuizModules } from '@/lib/quiz-bank';
import { CURRICULUM_HREF, SELF_ASSESSMENT_HREF, checkpointHref, tierSectionHref, tierSectionId } from '@/lib/site-links';
import { checkpointSize } from '@/lib/tier-checkpoint';

interface CheckpointPageProps {
  params: { tier: string };
}

/** One static page per tier; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams(): { tier: string }[] {
  return curriculumData.map((tier) => ({ tier: tierSectionId(tier.slug) }));
}

/** Every tier with the modules a checkpoint can ask about: those with a lesson quiz. */
function checkpointTiers(): StaticTier[] {
  const withQuiz = new Set(listQuizModules());
  return buildCurriculumTotals(curriculumData).map((tier) => ({
    ...tier,
    modules: tier.modules.filter((mod) => withQuiz.has(mod.id)),
  }));
}

export function generateMetadata({ params }: CheckpointPageProps): Metadata {
  const tier = checkpointTiers().find((candidate) => tierSectionId(candidate.id) === params.tier);
  if (!tier) return {};
  return pageMetadata({
    title: `${tier.label} checkpoint`,
    description: `${checkpointSize(tier.modules.length)} mixed questions from all ${tier.modules.length} modules of ${tier.label}, with a score per module and the lessons to reread. The result stays in this browser.`,
    path: checkpointHref(tier.id),
  });
}

export default function CheckpointPage({ params }: CheckpointPageProps) {
  const tiers = checkpointTiers();
  const tier = tiers.find((candidate) => tierSectionId(candidate.id) === params.tier);
  if (!tier) notFound();

  return (
    <PageShell width="content">
      <PageHeader
        breadcrumbs={[siteLink(CURRICULUM_HREF), { label: tier.label, href: tierSectionHref(tier.id) }, { label: 'Checkpoint' }]}
        title={`${tier.label} checkpoint`}
        lead={`${checkpointSize(tier.modules.length)} questions drawn from the lesson quizzes of all ${tier.modules.length} modules in this tier, mixed, to find the lessons worth rereading.`}
      />
      <div className="max-w-3xl">
        <CheckpointQuiz key={tier.id} tier={tier} />
        <Section
          id="other-checkpoints"
          title="Checkpoints for the other tiers"
          description={
            <>
              Your latest result for each tier is on the{' '}
              <Link href={SELF_ASSESSMENT_HREF} className={inlineLink}>
                {siteLabel(SELF_ASSESSMENT_HREF)}
              </Link>{' '}
              page.
            </>
          }
          className="mt-12"
        >
          <ul className="text-ui">
            {tiers
              .filter((other) => other.id !== tier.id)
              .map((other) => (
                <li key={other.id}>
                  <Link href={checkpointHref(other.id)} className={`${textLink} inline-flex min-h-10 items-center`}>
                    {other.label} checkpoint
                  </Link>
                </li>
              ))}
          </ul>
        </Section>
      </div>
    </PageShell>
  );
}
