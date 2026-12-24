/**
 * How the patterns of a lab's log check (lab.json, logCheck) are tried on a log.
 *
 * Plain JavaScript because two callers share it: src/lib/lab-log-check.ts, for
 * the log a learner pastes, and scripts/run-lab-references.mjs, which holds the
 * same patterns against a fresh run of the reference solution and its mutants.
 */

/**
 * The lines of a log as the patterns see them: no colour codes, no "# " prefix,
 * single spaces, no blank lines.
 *
 * @param {string} log
 * @returns {string[]}
 */
export function normalizeLog(log) {
  return log
    // eslint-disable-next-line no-control-regex -- terminal colour codes start with ESC
    .replace(/\u001b\[[0-9;]*[A-Za-z]/g, "")
    .split(/\r\n|\r|\n/)
    .map((line) => line.replace(/\s+/g, " ").trim().replace(/^# ?/, ""))
    .filter((line) => line !== "");
}

/**
 * @param {readonly string[]} lines
 * @param {string} pattern
 * @returns {string | undefined}
 */
export function findLine(lines, pattern) {
  const expression = new RegExp(pattern);
  return lines.find((line) => expression.test(line));
}

/**
 * What keeps a log from being the log of `run`, in words; empty when it is one.
 *
 * @param {readonly string[]} lines
 * @param {{ is?: { pattern: string }[], must: { pattern: string }[], mustNot?: { pattern: string }[] }} run
 * @returns {string[]}
 */
export function runMismatches(lines, run) {
  return [
    ...[...(run.is ?? []), ...run.must]
      .filter((line) => findLine(lines, line.pattern) === undefined)
      .map((line) => `no line matches /${line.pattern}/`),
    ...(run.mustNot ?? [])
      .filter((line) => findLine(lines, line.pattern) !== undefined)
      .map((line) => `a line matches /${line.pattern}/`),
  ];
}
