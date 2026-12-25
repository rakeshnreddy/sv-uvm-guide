/**
 * Builds and runs the reference solution of every lab, and the mutants planted
 * in it, and holds each log against the signature on file.
 *
 *   node scripts/run-lab-references.mjs                  every lab
 *   node scripts/run-lab-references.mjs fifo-1 dma-1     these labs only
 *   options: --plain        only the labs that need no UVM library
 *            --list         print the runs and what is left out; run nothing
 *            --logs <dir>   keep every build and run log here
 *            --labs-root <dir>  another copy of content/curriculum/labs
 *
 * Where the runs come from:
 * - run-commands.json: the solution run that the lab page prints, and the
 *   starter run where the starter holds the bug;
 * - reference-runs.json: more clean runs, the mutants, and what is left out
 *   with the reason. A mutant is a plusarg, a compile unit, or a text edit.
 * A signature is a list of lines (`output`, in order), lines that must be
 * `absent`, or the patterns of a log check in lab.json (`logCheck`), so the
 * patterns that judge a learner's paste are held against real runs too.
 *
 * A clean run must print its signature, and so must a mutant. A mutant's
 * signature must also not match a clean run of the same lab: a mutant that
 * changes nothing, or a signature that a clean run has as well, fails.
 *
 * A lab whose testedWith names a solver is left out, because the pinned Verilator
 * image has none: run it with run-lab-commands.mjs on a machine that has it.
 *
 * Needs verilator on the PATH, or SV_RUN_SHELL (scripts/run-lab-commands.mjs),
 * and UVM_HOME pointing at uvm-core for the UVM labs (see /practice/setup).
 * Two runs of the same files and defines share one build. C++ is compiled
 * without optimisation: these runs are short, and most of the time is the build.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";

import { buildLabCommands } from "../src/lib/lab-run-command.mjs";
import { normalizeLog, runMismatches } from "../src/lib/lab-log-lines.mjs";
import { copyWorkspace, missingLines, readLabs, shell } from "./run-lab-commands.mjs";

const FAST_BUILD = 'verilator --binary -MAKEFLAGS "OPT_FAST=-O0 OPT_SLOW=-O0 OPT_GLOBAL=-O0"';
const BUILD_TIMEOUT = 30 * 60_000;
const RUN_TIMEOUT = 5 * 60_000;
const oneSpace = (text) => text.replace(/\s+/g, " ").trim();

/**
 * @typedef {{ file: string, find: string, replace: string }} Edit
 * @typedef {{
 *   name: string, kind: "clean" | "mutant", unit?: string, top?: string, uvm?: boolean, args?: string[],
 *   edits?: Edit[], exit?: number, output?: string[], absent?: string[], logCheck?: string,
 * }} ReferenceRun
 * @typedef {{ is?: { pattern: string }[], must: { pattern: string }[], mustNot?: { pattern: string }[] }} LogPatterns
 * @typedef {{
 *   id: string, version: number, status: string, assets: { path: string }[],
 *   steps: { id: string, logCheck?: { runs: ({ id: string } & LogPatterns)[] } }[],
 * }} Manifest
 * @typedef {{
 *   id: string, folder: string, manifest: Manifest, units: import("../src/lib/lab-run-command.mjs").CompileUnit[],
 *   runs: ReferenceRun[], leftOut: { name: string, reason: string }[],
 * }} LabPlan
 */

/**
 * The patterns of a log check, named "<step id>.<run id>" in lab.json.
 *
 * @param {Manifest} manifest
 * @param {string} name
 */
export function findLogCheck(manifest, name) {
  const [stepId, runId] = name.split(".");
  return manifest.steps.find((step) => step.id === stepId)?.logCheck?.runs.find((run) => run.id === runId);
}

/**
 * What the lab runs and why it leaves something out.
 *
 * @param {string} root the labs folder
 * @returns {LabPlan[]}
 */
export function readPlan(root) {
  const readJson = (file) => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
  const units = readJson("compile-units.json").labs;
  const pages = readJson("run-commands.json").labs;
  const references = readJson("reference-runs.json").labs;
  const labs = readLabs(root).map(({ folder, manifest }) => {
    const page = pages[manifest.id] ?? {};
    const reference = references[manifest.id] ?? {};
    /** The page's own runs; their args already include the lab's. */
    const pageRuns = (page.testedWith?.solver ? [] : Object.entries(reference.pageRuns ?? { solution: "clean" })).flatMap(([unit, kind]) => {
      const run = page.runs?.find((candidate) => candidate.unit === unit);
      if (!run && reference.pageRuns) throw new Error(`${manifest.id}: run-commands.json has no run ${unit}`);
      return run ? [{ ...page, args: page.args ?? [], ...run, name: unit, kind }] : [];
    });
    const own = (reference.runs ?? []).map((run) => {
      const unit = run.unit ?? "solution";
      const top = page.runs?.find((candidate) => candidate.unit === unit)?.top ?? page.top;
      return { top, uvm: page.uvm, flags: page.flags, ...run, unit, args: [...(run.args ?? []), ...(page.args ?? [])] };
    });
    /** @type {ReferenceRun[]} */
    const runs = [...pageRuns, ...own];
    return {
      id: manifest.id,
      folder,
      manifest,
      units: units[folder] ?? [],
      runs,
      leftOut: [
        ...(reference.leftOut ?? []),
        ...(page.reason ? [{ name: "solution", reason: page.reason }] : []),
        ...(page.testedWith?.solver ? [{ name: "solution", reason: `Its randomize() calls need the solver ${page.testedWith.solver}, which the pinned Verilator image does not have.` }] : []),
      ],
    };
  });
  const unknown = Object.keys(references).filter((id) => !labs.some((lab) => lab.id === id));
  if (unknown.length) throw new Error(`reference-runs.json names labs that do not exist: ${unknown.join(", ")}`);
  return labs;
}

/**
 * `source` with one edit made. The text must be there exactly once, or the mutant is not what it was.
 *
 * @param {string} source
 * @param {Edit} edit
 */
export function applyEdit(source, edit) {
  const count = source.split(edit.find).length - 1;
  if (count !== 1) throw new Error(`${edit.file} holds the text to change ${count} times, not once: ${edit.find.trim()}`);
  return source.replace(edit.find, () => edit.replace);
}

/**
 * What keeps `log` from being the log of `run`; empty when it is one.
 *
 * @param {ReferenceRun} run
 * @param {string} log
 * @param {Manifest} manifest
 */
export function signatureProblems(run, log, manifest) {
  const text = oneSpace(log);
  const check = run.logCheck ? findLogCheck(manifest, run.logCheck) : undefined;
  if (run.logCheck && !check) return [`lab.json has no log check ${run.logCheck}`];
  if (!check && !run.output?.length) return ["no signature on file"];
  return [
    ...missingLines(log, run.output ?? []).map((line) => `did not print, in this order: ${line}`),
    ...(run.absent ?? []).filter((line) => text.includes(oneSpace(line))).map((line) => `printed: ${line}`),
    ...(check ? runMismatches(normalizeLog(log), check).map((problem) => `${problem} (lab.json, ${run.logCheck})`) : []),
  ];
}

/**
 * Judges the finished runs of one lab.
 *
 * @param {{ run: ReferenceRun, status: number | null, output: string }[]} results
 * @param {Manifest} manifest
 * @returns {{ name: string, problems: string[] }[]}
 */
export function judge(results, manifest) {
  const clean = results.filter(({ run }) => run.kind === "clean");
  return results.map(({ run, status, output }) => {
    const problems = signatureProblems(run, output, manifest);
    if (status !== (run.exit ?? 0)) problems.unshift(`ended with exit status ${status}, expected ${run.exit ?? 0}`);
    if (run.kind === "mutant") {
      for (const other of clean) {
        if (signatureProblems(run, other.output, manifest).length === 0) {
          problems.push(`the signature of this mutant also matches the clean run ${other.run.name}, so it proves nothing`);
        }
      }
    }
    return { name: run.name, problems };
  });
}

function runLab(lab, root, logs) {
  const results = [];
  const failed = [];
  const builds = new Map();
  for (const run of lab.runs) {
    const key = JSON.stringify([run.unit, run.top, run.uvm, run.edits ?? []]);
    builds.set(key, [...(builds.get(key) ?? []), run]);
  }
  const keep = (name, text) => logs && fs.writeFileSync(path.join(logs, `${lab.id}.${name}.log`), text);

  for (const runs of builds.values()) {
    const [first] = runs;
    const base = fs.mkdtempSync(path.join(os.tmpdir(), "lab-reference-"));
    try {
      const unit = lab.units.find((candidate) => candidate.name === first.unit);
      if (!unit) throw new Error(`compile-units.json has no unit ${first.unit}`);
      copyWorkspace(lab.folder, lab.manifest, base, root);
      for (const edit of first.edits ?? []) {
        const file = path.join(base, edit.file);
        fs.writeFileSync(file, applyEdit(fs.readFileSync(file, "utf8"), edit));
      }
      const build = buildLabCommands(unit, first).build.replace("verilator --binary", FAST_BUILD);
      const built = shell(build, base, BUILD_TIMEOUT);
      keep(`${first.name}.build`, `$ ${build}\n${built.output}`);
      if (built.status !== 0) {
        const error = built.output.split("\n").find((line) => /%Error|error:/.test(line)) ?? built.output.trim().split("\n").pop();
        throw new Error(`the build failed: ${error}`);
      }
      console.log(`     ${lab.id} built ${runs.map((run) => run.name).join(", ")} in ${built.seconds}s`);
      for (const run of runs) {
        const command = buildLabCommands(unit, run).run;
        const ran = shell(command, base, RUN_TIMEOUT);
        keep(run.name, `$ ${command}\n${ran.output}\nexit status ${ran.status}\n`);
        results.push({ run, status: ran.status, output: ran.output });
      }
    } catch (error) {
      failed.push(...runs.map((run) => ({ name: run.name, problems: [error.message] })));
    } finally {
      fs.rmSync(base, { recursive: true, force: true });
    }
  }
  return [...judge(results, lab.manifest), ...failed];
}

function main() {
  const args = process.argv.slice(2);
  const flag = (name) => args.includes(name) && args.splice(args.indexOf(name), 1).length > 0;
  const option = (name) => {
    const at = args.indexOf(name);
    return at < 0 ? null : args.splice(at, 2)[1];
  };
  const plain = flag("--plain");
  const list = flag("--list");
  const logs = option("--logs");
  const root = path.resolve(option("--labs-root") ?? path.join("content", "curriculum", "labs"));
  if (logs) fs.mkdirSync(logs, { recursive: true });

  const plan = readPlan(root);
  const unknown = args.filter((id) => !plan.some((lab) => lab.id === id));
  if (unknown.length) {
    console.error(`No such lab or option: ${unknown.join(", ")}`);
    process.exit(2);
  }
  const labs = plan
    .filter((lab) => args.length === 0 || args.includes(lab.id))
    .map((lab) => (plain ? { ...lab, runs: lab.runs.filter((run) => !run.uvm) } : lab));
  if (!list && !process.env.UVM_HOME && labs.some((lab) => lab.runs.some((run) => run.uvm))) {
    console.error("Set UVM_HOME to your uvm-core folder, or pass --plain for the labs that do not use UVM.");
    process.exit(2);
  }

  const failures = [];
  let passed = 0;
  for (const lab of labs) {
    if (list) {
      for (const run of lab.runs) console.log(`${lab.id}  ${run.kind}  ${run.name}`);
      continue;
    }
    for (const { name, problems } of runLab(lab, root, logs)) {
      console.log(`${problems.length ? "FAIL" : "ok  "} ${lab.id} ${name}${problems.map((problem) => `\n       ${problem}`).join("")}`);
      if (problems.length) failures.push(`${lab.id} ${name}`);
      else passed += 1;
    }
  }

  const leftOut = labs.flatMap((lab) => lab.leftOut.map((item) => `  ${lab.id} ${item.name}: ${item.reason}`));
  if (leftOut.length) console.log(`\nLeft out:\n${leftOut.join("\n")}`);
  if (list) return;
  console.log(`\n${passed} runs match their signature, ${failures.length} do not.`);
  if (passed + failures.length === 0) console.error("Nothing was run.");
  if (failures.length) console.error(failures.map((failure) => `  ${failure}`).join("\n"));
  if (failures.length || passed === 0) process.exit(1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) main();
