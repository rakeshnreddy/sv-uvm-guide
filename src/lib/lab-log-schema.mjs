/**
 * The log-check part of a lab manifest (lab.json). Plain JavaScript because
 * two callers share it: labManifestSchema in src/lib/lab-manifest.ts, and
 * scripts/generate-lab-registry.mjs, which validates every lab.json.
 *
 * A pattern is a JavaScript regular expression, tried on one line of the log
 * at a time after normalizeLog() in src/lib/lab-log-lines.mjs: runs of spaces
 * are one space, and the "# " that some tools put before each line is gone.
 */
import { z } from "zod";

const patternSchema = z.string().min(1).refine((value) => {
  try {
    new RegExp(value);
    return true;
  } catch {
    return false;
  }
}, "not a valid regular expression");

/** A line that shows which lab a log comes from, or that the run reached its end. */
const logMarkSchema = z.object({
  pattern: patternSchema,
  /** The line in words, for "it has no <text>". */
  text: z.string().min(1),
  /** What to do when the line is missing. */
  hint: z.string().min(1).optional(),
}).strict();

export const logMarksSchema = z.object({
  /** Printed by every run of this lab and by no other lab. */
  lab: logMarkSchema,
  /** Printed exactly once, at the end of every run. */
  end: logMarkSchema,
}).strict();

/** A line the log must hold. */
const logLineSchema = z.object({
  pattern: patternSchema,
  /** The expected line, shown when it is missing. */
  text: z.string().min(1),
  /** Finds the line to quote beside the expected one. */
  near: patternSchema.optional(),
  hint: z.string().min(1).optional(),
}).strict();

const logRunSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  /** The run in words: "Starvation bug, the regression". */
  label: z.string().min(1),
  /** What to change or pass for this run: a plusarg, a define, an edit. */
  setup: z.string().min(1).optional(),
  /** Lines that identify the run; the check stops at the first one missing. */
  is: z.array(logLineSchema).default([]),
  must: z.array(logLineSchema).min(1),
  mustNot: z.array(z.object({ pattern: patternSchema, message: z.string().min(1) }).strict()).default([]),
}).strict();

export const logCheckSchema = z.object({
  /** For a step that runs another bench than the rest of the lab; else the lab's logMarks. */
  marks: logMarksSchema.optional(),
  /** Every run is needed to complete the step by log check. */
  runs: z.array(logRunSchema).min(1),
}).strict();

/**
 * What the schemas cannot see: the marks exist, run ids are unique, and the
 * check sits on a self-attested step.
 *
 * @param {{ id: string, logMarks?: unknown, steps: { id: string, completion: string, logCheck?: { marks?: unknown, runs: { id: string }[] } }[] }} lab
 * @returns {string[]}
 */
export function logCheckProblems(lab) {
  return lab.steps.flatMap((step) => {
    if (!step.logCheck) return [];
    const problems = [];
    const ids = step.logCheck.runs.map((run) => run.id);
    if (new Set(ids).size !== ids.length) problems.push(`${lab.id}/${step.id}: duplicate log run id`);
    if (!step.logCheck.marks && !lab.logMarks) problems.push(`${lab.id}/${step.id}: a log check needs logMarks`);
    if (step.completion !== "self_attested") problems.push(`${lab.id}/${step.id}: only a self_attested step takes a log check`);
    return problems;
  });
}

/**
 * @typedef {import("zod").infer<typeof logMarksSchema>} LabLogMarks
 * @typedef {import("zod").infer<typeof logCheckSchema>} LabLogCheck
 * @typedef {LabLogCheck["runs"][number]} LabLogRun
 */
