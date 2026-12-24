/**
 * Checks a simulator log that a learner pastes on a lab page, in the browser.
 *
 * It looks for the lines the lab's own testbench prints (lab.json: logMarks
 * and a step's logCheck). It is feedback on a log, not proof: a text can be
 * edited, and a right log does not show how the bench got there.
 *
 * Pure and client-safe.
 */
import { findLine, normalizeLog, runMismatches } from "@/lib/lab-log-lines.mjs";
import type { LabLogCheck, LabLogMarks, LabLogRun } from "@/lib/lab-log-schema.mjs";

export { normalizeLog };

/** Longest paste that is checked, in characters. The logs of these labs stay far below it. */
export const LOG_MAX_CHARS = 2_000_000;
const QUOTE_MAX_CHARS = 200;

export type LabLogStatus =
  | "pass"
  | "empty"
  | "too-long"
  | "wrong-lab"
  | "truncated"
  | "several-runs"
  | "wrong-run"
  | "mismatch";

export interface LabLogResult {
  status: LabLogStatus;
  message: string;
  /** On a pass, the lines that were found; otherwise one entry per problem. */
  details: string[];
}

/** A log line as inline code; a backtick would end the code span. */
const quote = (line: string) =>
  `\`${(line.length > QUOTE_MAX_CHARS ? `${line.slice(0, QUOTE_MAX_CHARS)}…` : line).replace(/`/g, "'")}\``;

/** The first sentence for a missing line, with the log's own version of it when there is one. */
function missingLine(lines: readonly string[], line: LabLogRun["must"][number]): string {
  const near = line.near ? findLine(lines, line.near) : undefined;
  const found = near ? `Your log has ${quote(near)}.` : "Your log has no such line.";
  return [`Expected ${quote(line.text)}.`, found, line.hint].filter(Boolean).join(" ");
}

const matchesRun = (lines: readonly string[], run: LabLogRun): boolean => runMismatches(lines, run).length === 0;

/** Checks `log` against one run of a step. `labMarks` are the lab's; the step's own marks win. */
export function checkLabLog(check: LabLogCheck, labMarks: LabLogMarks | undefined, runId: string, log: string): LabLogResult {
  const run = check.runs.find((candidate) => candidate.id === runId);
  const marks = check.marks ?? labMarks;
  if (!run || !marks) throw new Error(`No log check for the run ${runId}`);
  const fail = (status: LabLogStatus, message: string, details: string[] = []): LabLogResult => ({ status, message, details });

  if (log.trim() === "") return fail("empty", "Paste the log of your run first.");
  if (log.length > LOG_MAX_CHARS) {
    return fail("too-long", "This paste is too long to check. Paste the output of the run only, without the build.");
  }

  const lines = normalizeLog(log);
  const ends = lines.filter((line) => new RegExp(marks.end.pattern).test(line)).length;
  if (findLine(lines, marks.lab.pattern) === undefined) {
    const toolErrors = lines.some((line) => /^(?:%Error|\*\* Error|Error-\[)/.test(line));
    return fail(
      "wrong-lab",
      [
        `This does not look like a log of this lab's run: it has no ${marks.lab.text}.`,
        toolErrors
          ? "It does have error messages from the tool. If the build failed, fix the first error, run again and paste the log of the run."
          : "Check that you copied the output of the simulation, not of the build, and that it is from this lab.",
      ].join(" "),
    );
  }
  if (ends === 0) {
    return fail(
      "truncated",
      [`The log is not complete: it has no ${marks.end.text}, which a finished run prints near its end.`, marks.end.hint ?? "Paste it through to the last line."].join(" "),
    );
  }
  if (ends > 1) {
    return fail("several-runs", `This paste holds the end of ${ends} runs. Paste the log of one run at a time.`);
  }

  if (matchesRun(lines, run)) {
    const found = run.must.map((line) => quote(findLine(lines, line.pattern) ?? ""));
    return { status: "pass", message: `This log has the lines expected from this run: ${run.label}.`, details: [...new Set(found)] };
  }

  const other = check.runs.find((candidate) => candidate !== run && matchesRun(lines, candidate));
  if (other) {
    return fail("wrong-run", `This is not the log of this run: ${run.label}. It matches another run of this step: ${other.label}. Choose that run, or paste the other log.`);
  }
  const notThisRun = run.is.find((line) => findLine(lines, line.pattern) === undefined);
  if (notThisRun) {
    return fail("wrong-run", `This is not a complete log of this run: ${run.label}. Paste it from the first line, and check how you started the run.`, [
      missingLine(lines, notThisRun),
    ]);
  }
  const problems = [
    ...run.mustNot.filter((line) => findLine(lines, line.pattern) !== undefined).map((line) => line.message),
    ...run.must.filter((line) => findLine(lines, line.pattern) === undefined).map((line) => missingLine(lines, line)),
  ];
  return fail("mismatch", `The log is complete, but it is not what this run should print: ${run.label}.`, problems);
}
