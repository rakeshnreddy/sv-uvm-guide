/**
 * What a learner can type to run a lab with free tools, or why there is
 * nothing to type. Read at build time by the lab page only: the two JSON files
 * must not reach the browser bundle.
 *
 * A command is built from the lab's compile unit, so it cannot drift from the
 * files CI compiles. The entry in run-commands.json records the result of
 * running it (scripts/run-lab-commands.mjs repeats the run and compares).
 */
import { z } from "zod";

import compileUnits from "../../content/curriculum/labs/compile-units.json";
import runCommands from "../../content/curriculum/labs/run-commands.json";
import type { LabManifest } from "@/lib/lab-manifest";
import { buildLabCommands } from "@/lib/lab-run-command.mjs";

const LABS_ROOT = "content/curriculum/labs/";

const testedWithSchema = z.object({
  date: z.string().min(1),
  platform: z.string().min(1),
  verilator: z.string().min(1),
  uvmCore: z.string().min(1),
}).strict();

/** What a lab's own runs used, where that differs from the file's testedWith. */
const labTestedWithSchema = testedWithSchema.partial().extend({
  /** The constraint solver, with its version, for a lab whose randomize() calls need one. */
  solver: z.string().min(1).optional(),
}).strict();

const labRunSchema = z.object({
  /** The compile unit in compile-units.json; the first run is the learner's own files. */
  unit: z.string().min(1),
  top: z.string().min(1).optional(),
  args: z.array(z.string().min(1)).optional(),
  /** Exit status of the run; 0 when left out. */
  exit: z.number().int().optional(),
  /** Lines copied from the captured run, in order. */
  output: z.array(z.string().min(1)).min(1),
}).strict();

const testedLabSchema = z.object({
  top: z.string().min(1).optional(),
  uvm: z.boolean(),
  flags: z.array(z.string().min(1)).optional(),
  args: z.array(z.string().min(1)).optional(),
  testedWith: labTestedWithSchema.optional(),
  /** What differs on this tool, or what a run cannot show. */
  note: z.string().min(1).optional(),
  runs: z.array(labRunSchema).min(1),
}).strict();

const untestedLabSchema = z.object({
  /** Why the page prints no command. */
  reason: z.string().min(1),
  /** What to use instead. */
  instead: z.string().min(1),
}).strict();

export const labRunCommandsSchema = z.object({
  $comment: z.string(),
  testedWith: testedWithSchema,
  labs: z.record(z.string(), z.union([testedLabSchema, untestedLabSchema])),
}).strict();

export interface LabRun {
  build: string;
  run: string;
  output: string[];
}

export type LabRunInfo =
  | {
    kind: "tested";
    testedWith: z.infer<typeof testedWithSchema> & { solver?: string };
    uvm: boolean;
    note?: string;
    /** The learner's files as downloaded. */
    starter: LabRun;
    solution: LabRun | null;
  }
  | { kind: "none"; reason: string; instead: string };

interface CompileUnit {
  name: string;
  files: string[];
  defines?: string[];
  includeDirs?: string[];
}

const data = labRunCommandsSchema.parse(runCommands);
const units = compileUnits.labs as Record<string, CompileUnit[]>;

/** The lab ids run-commands.json has an entry for. */
export const LAB_RUN_IDS: readonly string[] = Object.keys(data.labs);

/** The free-tool entry of a lab, or null when none was written (the lab audit fails on that). */
export function getLabRunInfo(lab: Pick<LabManifest, "id" | "assetLocation">): LabRunInfo | null {
  const entry = data.labs[lab.id];
  if (!entry) return null;
  if (!("runs" in entry)) {
    return { kind: "none", reason: entry.reason, instead: entry.instead };
  }

  const labUnits = units[lab.assetLocation.replace(LABS_ROOT, "")] ?? [];
  const toRun = (run: z.infer<typeof labRunSchema>): LabRun => {
    const unit = labUnits.find((candidate) => candidate.name === run.unit);
    const top = run.top ?? entry.top;
    if (!unit || !top) throw new Error(`${lab.id}: run-commands.json names the unit ${run.unit} with top ${top}, which cannot be built`);
    return {
      ...buildLabCommands(unit, { top, uvm: entry.uvm, flags: entry.flags, args: run.args ?? entry.args }),
      output: run.output,
    };
  };
  const solution = entry.runs.find((run) => run.unit === "solution");
  return {
    kind: "tested",
    testedWith: { ...data.testedWith, ...entry.testedWith },
    uvm: entry.uvm,
    note: entry.note,
    starter: toRun(entry.runs[0]),
    solution: solution ? toRun(solution) : null,
  };
}
