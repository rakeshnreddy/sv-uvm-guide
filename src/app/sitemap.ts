import type { MetadataRoute } from "next";

import { loadInterviewBanks } from "@/app/(learning)/interview-prep/interview-banks";
import { curriculumData } from "@/lib/curriculum-data";
import { env } from "@/lib/env";
import { getAllLabs } from "@/lib/lab-registry";
import { getPracticePages } from "@/lib/practice-links";
import { checkpointHref } from "@/lib/site-links";

/**
 * Public pages that render without sign-in or a database. Lessons, available
 * labs and the practice pages (exercises, visualizations and tools) are public
 * static pages too and are listed separately (lessonPaths, labPaths,
 * practicePaths). Left out on purpose:
 * - learner pages (/dashboard, its review and notebook pages, /settings,
 *   /assessment): they show data kept in the visitor's browser, and robots.txt
 *   disallows /dashboard, /settings and /assessment;
 * - hidden pages, which answer 404 unless a switch turns them on
 *   (/notifications; /community);
 * - URLs that redirect: the index pages that became sections of /practice
 *   (/exercises and the rest, PRACTICE_INDEX_REDIRECTS in src/middleware.ts)
 *   and the tier URLs, which became sections of /curriculum.
 */
export const PUBLIC_PAGES = [
  "/",
  "/curriculum",
  "/curriculum/expert-index",
  "/quiz/placement",
  "/practice",
  "/interview-prep",
  "/learning-strategies",
  "/knowledge-hub",
  "/resources",
  "/history",
  "/projects",
  "/privacy-policy",
  "/terms-of-service",
] as const;

/** Every lesson, from the same data as the lesson route's generateStaticParams. */
export function lessonPaths(): string[] {
  return curriculumData.flatMap((tier) =>
    tier.sections.flatMap((section) =>
      section.topics.map((topic) => `/curriculum/${[tier.slug, section.slug, topic.slug].map(encodeURIComponent).join("/")}`),
    ),
  );
}

/** Every available lab, as the lab route's generateStaticParams prerenders them. Coming-soon labs answer 404. */
export function labPaths(): string[] {
  return getAllLabs()
    .filter((lab) => lab.status === "available")
    .map((lab) => `/practice/lab/${encodeURIComponent(lab.id)}`);
}

/**
 * Every exercise, practice visualization and tool page (such as
 * /practice/waveform-studio), from the practice map the Practice Hub and
 * /exercises list (src/lib/practice-links.ts).
 */
export function practicePaths(): string[] {
  return getPracticePages().flatMap((page) => (page.status === "available" && page.href ? [page.href] : []));
}

/** Every interview bank page, as the bank route's generateStaticParams prerenders them. */
export function interviewBankPaths(): string[] {
  return loadInterviewBanks().map((bank) => bank.href);
}

/** The checkpoint of every tier, as the checkpoint route's generateStaticParams prerenders them. */
export function checkpointPaths(): string[] {
  return curriculumData.map((tier) => checkpointHref(tier.slug));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.APP_URL.replace(/\/+$/, "");
  return [...PUBLIC_PAGES, ...practicePaths(), ...interviewBankPaths(), ...checkpointPaths(), ...lessonPaths(), ...labPaths()].map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
    changeFrequency: path.startsWith("/curriculum/") || path.startsWith("/practice/lab/") ? "monthly" : "weekly",
  }));
}
