import React from 'react';
import type { Metadata } from 'next';

import PracticeHub from '@/components/practice/PracticeHub';
import { siteLabel } from '@/lib/nav-labels';
import { pageMetadata } from '@/lib/page-metadata';
import { PRACTICE_HREF } from '@/lib/site-links';

export const metadata: Metadata = pageMetadata({
  title: siteLabel(PRACTICE_HREF),
  description:
    'Labs, exercises, interactive models, tools and interview questions for SystemVerilog and UVM, in curriculum order, each linked to the lesson that teaches it.',
  path: PRACTICE_HREF,
});

export default function PracticePage() {
  return <PracticeHub />;
}
