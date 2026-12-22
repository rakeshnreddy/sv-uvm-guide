"use strict";

const fs = require("node:fs");

const releasedRoutes = new Set([
  "T1_Foundational/F1A_The_Cost_of_Bugs/index",
  "T1_Foundational/F1B_The_Verification_Mindset/index",
  "T1_Foundational/F1C_Why_SystemVerilog/index",
  "T1_Foundational/F2A_Core_Data_Types/index",
  "T1_Foundational/F2A_Core_Data_Types/structs-unions-enums",
  "T1_Foundational/F2A_Core_Data_Types/operators-and-expressions",
]);

const key = ({ gate, visual, label, width, theme }) => JSON.stringify([gate, visual, label, width, theme]);

function releasedFindings(gates, crops = new Map()) {
  const findings = new Map();
  for (const [gate, outcome] of Object.entries(gates)) {
    if (outcome.status !== "FAIL") continue;
    const entries = gate === "G5" ? [...outcome.details?.bad || [], ...outcome.details?.unmeasured || []]
      : /^G(?:6|1[1-7])$/.test(gate) && Array.isArray(outcome.details) ? outcome.details : [];
    for (const { figure, line, label, width, theme, value, ratio, size } of entries) {
      if (!(figure && line && label && width && theme)) continue;
      const images = crops.get(JSON.stringify([line, width, theme]));
      const finding = { gate, visual: `${figure}@${line}`, label, width, theme,
        value: value ?? (gate === "G6" ? `${size.toFixed(2)} px` : ratio == null ? "unmeasured" : `${ratio.toFixed(2)}:1`),
        ...(images ? { crops: images } : {}),
      };
      findings.set(key(finding), finding);
    }
  }
  return [...findings.values()];
}

// The exception that acknowledges a finding: the same gate, lesson, visual,
// element, view and value, recorded at one of `bases` (the run's base, and for
// a released lesson the base its released baseline was recorded at).
function matchException(exceptions, { gate, lesson, bases, finding, value }) {
  return exceptions.find(
    (e) =>
      e.gate === gate &&
      e.lesson === lesson &&
      bases.includes(e.base) &&
      e.element === (finding.label ?? finding.token) &&
      e.figure === finding.figure &&
      e.file === finding.file &&
      (e.line === finding.line || (e.line == null && (gate === "G5" || gate === "G6"))) &&
      e.width === finding.width &&
      e.theme === finding.theme &&
      (typeof value === "number"
        ? Math.abs(e.value - value) < 0.025
        : e.value === value),
  ) || null;
}

// G1's old-look visuals as "name @line", once each. `acknowledged(row)` is asked
// once per visual: a reviewer's G1 exception (gate, lesson, base, figure,
// line, value "old") removes that one visual and no other.
/**
 * @param {(row: { name: string, line: number }) => boolean} [acknowledged]
 */
function oldLooks(matrix, acknowledged = () => false) {
  const rows = new Map();
  for (const view of matrix)
    for (const row of view.rows)
      if (row.look === "old") rows.set(row.name + " @" + (row.line || "DOM"), row);
  return [...rows].filter(([, row]) => !acknowledged(row)).map(([name]) => name);
}

// True when two captures of one embed's words differ only in accessible-name
// values that a reviewer accepted (for example a region renamed so that two
// embeds of one component stop sharing a name). `accepted(attribute, value)`
// answers for one changed attribute. Any other difference still fails G2.
function onlyAcceptedNames(now, was, accepted) {
  if (!now || !was || now.name !== was.name ||
    JSON.stringify(now.strings) !== JSON.stringify(was.strings) ||
    now.aria?.length !== was.aria?.length) return false;
  return now.aria.every((attributes, index) => {
    const before = was.aria[index];
    return attributes.length === before.length && attributes.every(([attribute, value], at) =>
      attribute === before[at][0] && (value === before[at][1] || accepted(attribute, value)));
  });
}

// The console line for one acknowledged finding. A G1 exception names only a
// figure and its line (no element, theme or width), so absent fields are left
// out instead of printed as "undefined".
/**
 * @param {{ gate: string, figure?: string, file?: string, line?: number, width?: number,
 *   theme?: string, element?: string, measured?: unknown }} entry
 */
function knownLine({ gate, figure, file, line, width, theme, element, measured }) {
  const where = [figure ?? file, line == null ? null : "@" + line, theme, width, element]
    .filter((part) => part != null && part !== "").join(" ");
  return `KNOWN ${gate} ${where}: ${measured} (reviewer)`;
}

function releaseStatus(gates, findings, baseline, visual) {
  const byKey = new Map(baseline.map(finding => [key(finding), finding]));
  const seen = new Set(findings.map(key));
  const newFindings = findings.filter(finding => !byKey.has(key(finding)));
  const cleared = baseline.filter(finding => !seen.has(key(finding)) &&
    (!visual || finding.visual === visual) && gates[finding.gate] && gates[finding.gate].status !== "SKIPPED");
  const retained = findings.length - newFindings.length;
  for (const [gate, outcome] of Object.entries(gates)) {
    const total = findings.filter(finding => finding.gate === gate).length;
    if (!total) continue;
    const added = newFindings.filter(finding => finding.gate === gate).length;
    const unmeasured = gate === "G5" && outcome.details?.unmeasured?.some(finding => !finding.figure);
    gates[gate] = { ...outcome, status: added || unmeasured ? "FAIL" : "PASS",
      summary: `(${total - added} baseline, ${added} new) ${outcome.summary}` };
  }
  return { retained, newFindings, cleared };
}

function writeReleasedBaseline(file, { lesson, base, head, gates, findings, decisions, kitNotes, incomplete }) {
  if (incomplete || Object.entries(gates).some(([gate, outcome]) =>
    outcome.status === "FAIL" && gate !== "G9" && !findings.some(finding => finding.gate === gate))) return false;
  // The baseline locks visual measurements. Test infrastructure can fail an
  // otherwise complete run, but relaunching it never replaces those readings.
  const pendingChecks = gates.G9.status === "FAIL" ? [{ gate: "G9", summary: gates.G9.summary }] : [];
  fs.writeFileSync(file, JSON.stringify({ lesson, base, head, findings, decisions,
    kitNotes: kitNotes.length, ...(pendingChecks.length ? { pendingChecks } : {}) }, null, 2) + "\n", { flag: "wx" });
  return true;
}

module.exports = { knownLine, matchException, oldLooks, onlyAcceptedNames, releaseStatus, releasedFindings, releasedRoutes, writeReleasedBaseline };
