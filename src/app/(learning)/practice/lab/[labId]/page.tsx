import type { Metadata } from "next";
import { notFound } from "next/navigation";
import React from "react";

import { PageShell } from "@/components/layout/PageShell";
import { PracticePager } from "@/components/practice/PracticePager";
import { readLabFilesForBuild } from "@/lib/lab-assets";
import { toLabPolicyInput } from "@/lib/lab-progress-policy";
import { getAllLabs, getLabById, toLearnerLabDto } from "@/lib/lab-registry";
import { getLabRunInfo } from "@/lib/lab-run-commands";
import { pageMetadata } from "@/lib/page-metadata";
import {
  getLabBackLink,
  getLabLessons,
  getLabPrerequisites,
  practiceBreadcrumbs,
  requirePracticePager,
} from "@/lib/practice-links";

import LabClientPage from "./LabClientPage";
import { renderLabGuide } from "./LabGuide";
import { LabRunCommands } from "./LabRunCommands";

type LabPageProps = { params: { labId: string } };

/*
 * Every available lab is prerendered at build time and served as a static
 * page, like the lessons. The page needs no session: steps, editing, checks
 * and progress run in the browser (LabClientPage). The lab files are read
 * here, at build time only, and travel as props. dynamic = "error" makes the
 * build fail if anything would turn the route into a per-request render, and
 * dynamicParams = false answers 404 for unknown and coming-soon lab ids.
 */
export const dynamic = "error";
export const dynamicParams = false;

export function generateStaticParams(): Array<LabPageProps["params"]> {
  return getAllLabs()
    .filter((lab) => lab.status === "available")
    .map((lab) => ({ labId: lab.id }));
}

export function generateMetadata({ params }: LabPageProps): Metadata {
  const lab = getLabById(params.labId);
  if (!lab) return {};
  return pageMetadata({
    title: lab.title,
    description: lab.description,
    path: `/practice/lab/${encodeURIComponent(lab.id)}`,
  });
}

export default async function LabPage({ params }: LabPageProps) {
  const lab = getLabById(params.labId);
  if (!lab || lab.status !== "available") notFound();

  // Guide, starter and reference files, plus the solutions the client lists once the lab is complete.
  const { files, solutions } = await readLabFilesForBuild(lab);

  // Orientation comes from the practice map and the manifest order (src/lib/practice-links.ts):
  // the launching lesson for "Back to module", prerequisites, and "do this lab after" for forward ones.
  const { items, doAfter } = getLabPrerequisites(lab);

  // The guide as a page, rendered here so the Markdown compiler stays out of the browser bundle.
  const guideFile = files.find((file) => file.role === "guide");
  const guide = guideFile ? await renderLabGuide(guideFile.content) : null;

  const runInfo = getLabRunInfo(lab);

  const href = `/practice/lab/${lab.id}`;

  return (
    // A dense tool: the wide width (1280 px) from the page frame's left edge.
    <PageShell width="wide">
      {/* Practice › Labs › <lab> above the title, and the pager to the labs before and after this one in curriculum order. */}
      <LabClientPage
        breadcrumbs={practiceBreadcrumbs({ title: lab.title.replace(/\s+/g, " ").trim(), kind: "lab" })}
        lab={toLearnerLabDto(lab)}
        policy={toLabPolicyInput(lab)}
        files={files}
        solutions={solutions}
        backLink={getLabBackLink(lab)}
        lessons={getLabLessons(lab)}
        prerequisites={{ items, doAfter }}
        guide={guide}
        runCommands={runInfo ? <LabRunCommands info={runInfo} /> : null}
      />
      <PracticePager pager={requirePracticePager(href)} className="mt-12" />
    </PageShell>
  );
}
