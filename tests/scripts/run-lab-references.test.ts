// @vitest-environment node
/**
 * scripts/run-lab-references.mjs: every lab is run or left out with a reason,
 * and the script fails on a broken solution and on a mutant that does nothing.
 *
 * The last block builds a real lab, so it needs Verilator on the PATH or
 * SV_RUN_SHELL. The rest needs no simulator: it judges the captured logs in
 * tests/fixtures/lab-logs.
 */
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { applyEdit, judge, readPlan, signatureProblems } from "../../scripts/run-lab-references.mjs";

const labsRoot = path.join(process.cwd(), "content/curriculum/labs");
const plan = readPlan(labsRoot);
const lab = (id: string) => plan.find((candidate) => candidate.id === id)!;
const fixture = (id: string, name: string) =>
  fs.readFileSync(path.join(process.cwd(), "tests/fixtures/lab-logs", id, `${name}.log`), "utf8");
const canRun = Boolean(process.env.SV_RUN_SHELL) || spawnSync("verilator", ["--version"]).status === 0;

describe("the plan", () => {
  it("runs a clean solution and a mutant of every lab, or says why not", () => {
    const problems = plan.filter(({ manifest }) => manifest.status === "available").flatMap(({ id, runs, leftOut }) => {
      const silent = leftOut.filter(({ name, reason }) => !name || !(reason.length >= 40)).map(({ name }) => `${id}: no reason for ${name}`);
      const whole = leftOut.some(({ name }) => name === "solution");
      const kinds = new Set(runs.map((run) => run.kind));
      if (whole) return silent;
      if (!kinds.has("clean")) silent.push(`${id}: no clean run`);
      if (!kinds.has("mutant") && !leftOut.some(({ name }) => name === "mutants")) silent.push(`${id}: no mutant, and no reason`);
      return silent;
    });
    expect(problems).toEqual([]);
  });

  it("runs every compile unit and every log check of a lab it supports, or says why not", () => {
    const problems = plan.flatMap(({ id, manifest, units, runs, leftOut }) => {
      const named = new Set(leftOut.map(({ name }) => name));
      // The starter is the learner's own files; run-lab-commands.mjs runs it.
      if (named.has("solution")) return [];
      const missingUnits = units.map((unit) => unit.name)
        .filter((name) => !/starter/.test(name) && !named.has(name) && !runs.some((run) => run.unit === name));
      const missingChecks = manifest.steps
        .flatMap((step) => (step.logCheck?.runs ?? []).map((run) => `${step.id}.${run.id}`))
        .filter((name) => !name.startsWith("run-starter.") && !named.has(name) && !runs.some((run) => run.logCheck === name));
      return [...missingUnits, ...missingChecks].map((name) => `${id}: ${name}`);
    });
    expect(problems).toEqual([]);
  });

  it("has a signature for every run, unique names, and edits that still fit the files", () => {
    for (const { id, folder, manifest, units, runs } of plan) {
      expect(new Set(runs.map((run) => run.name)).size, id).toBe(runs.length);
      const assets = manifest.assets.map((asset) => asset.path);
      for (const run of runs) {
        const name = `${id} ${run.name}`;
        expect(["clean", "mutant"], name).toContain(run.kind);
        expect(run.top, name).toBeTruthy();
        expect(units.find((unit) => unit.name === run.unit)?.files.filter((file) => !assets.includes(file)), name).toEqual([]);
        expect(signatureProblems(run, "", manifest), name).not.toEqual([]);
        expect(signatureProblems(run, "", manifest).join(), name).not.toMatch(/no signature on file|no log check/);
        const files = new Map<string, string>();
        for (const edit of run.edits ?? []) {
          const source = files.get(edit.file) ?? fs.readFileSync(path.join(labsRoot, folder, edit.file), "utf8");
          files.set(edit.file, applyEdit(source, edit));
          expect(files.get(edit.file), name).not.toBe(source);
        }
      }
    }
  });
});

describe("the verdict, on captured logs", () => {
  const { manifest, runs } = lab("dma-1");
  const run = (name: string) => runs.find((candidate) => candidate.name === name)!;
  const result = (name: string, log: string, status = 0) => ({ run: run(name), status, output: fixture("dma-1", log) });
  const problemsOf = (results: ReturnType<typeof result>[]) =>
    Object.fromEntries(judge(results, manifest).map(({ name, problems }) => [name, problems]));

  it("accepts a clean solution and the mutants it catches", () => {
    expect(problemsOf([
      result("smoke", "scoreboard.smoke"),
      result("busy", "busy-vseq.busy"),
      result("bug-1-smoke", "prove-it-fails.bug-1-smoke"),
      result("bug-1-busy", "prove-it-fails.bug-1-busy"),
      result("bug-2-busy", "prove-it-fails.bug-2-busy"),
    ])).toEqual({ smoke: [], busy: [], "bug-1-smoke": [], "bug-1-busy": [], "bug-2-busy": [] });
  });

  it("fails a solution that reports an error, and one that checks nothing", () => {
    expect(problemsOf([result("smoke", "prove-it-fails.bug-1-smoke")]).smoke).not.toEqual([]);
    expect(problemsOf([result("smoke", "run-starter.starter")]).smoke).not.toEqual([]);
  });

  it("fails a mutant whose log is the clean log", () => {
    expect(problemsOf([result("smoke", "scoreboard.smoke"), result("bug-1-smoke", "scoreboard.smoke")])).toEqual({
      smoke: [],
      "bug-1-smoke": expect.arrayContaining([expect.stringContaining("no line matches")]),
    });
  });

  it("fails a mutant whose signature a clean run has too", () => {
    const weak = { ...run("bug-1-smoke"), logCheck: undefined, output: ["Running test dma_smoke_test"] };
    const [, verdict] = judge([result("smoke", "scoreboard.smoke"), { ...result("bug-1-smoke", "prove-it-fails.bug-1-smoke"), run: weak }], manifest);
    expect(verdict.problems).toEqual([expect.stringContaining("also matches the clean run smoke")]);
  });

  it("fails on the wrong exit status, on an absent line that is there, and on an edit that does not fit once", () => {
    expect(problemsOf([result("smoke", "scoreboard.smoke", 1)]).smoke).toEqual(["ended with exit status 1, expected 0"]);
    expect(signatureProblems({ name: "x", kind: "clean", output: ["a"], absent: ["TIME  OUT"] }, "a\nTIME OUT\n", manifest)).toEqual(["printed: TIME  OUT"]);
    expect(applyEdit("a $& b", { file: "f", find: "b", replace: "$&" })).toBe("a $& $&");
    for (const source of ["", "b b"]) expect(() => applyEdit(source, { file: "f", find: "b", replace: "c" })).toThrow(/not once/);
  });
});

if (!canRun) console.warn("::warning::run-lab-references: no Verilator on the PATH, so the tests that run a real lab were skipped");

describe.skipIf(!canRun)("the script, on a real lab", () => {
  let root: string;
  beforeAll(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "labs-"));
    fs.cpSync(labsRoot, root, { recursive: true });
  }, 60_000);
  afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

  const change = (file: string, find: string, replace: string) => {
    const target = path.join(root, "simple_dut", file);
    const before = fs.readFileSync(target, "utf8");
    fs.writeFileSync(target, applyEdit(before, { file, find, replace }));
    return () => fs.writeFileSync(target, before);
  };
  /** Not spawnSync: building and running the lab would block the Vitest worker for up to minutes. */
  const runScript = async () => {
    const child = spawn(process.execPath, ["scripts/run-lab-references.mjs", "simple-dut-1", "--labs-root", root], {
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8").on("data", (text: string) => (stdout += text));
    child.stderr.setEncoding("utf8").on("data", (text: string) => (stderr += text));
    const status = await new Promise<number | null>((resolve, reject) => {
      child.on("error", reject);
      child.on("close", resolve);
    });
    return { status, failed: [...stdout.matchAll(/^FAIL simple-dut-1 (\S+)/gm)].map((match) => match[1]), text: stdout + stderr };
  };

  it("passes on the lab as it is", async () => {
    const { status, failed, text } = await runScript();
    expect({ status, failed }, text).toEqual({ status: 0, failed: [] });
  }, 300_000);

  it("fails when the reference solution is broken", async () => {
    // The model forgets to saturate, so the bench rejects the correct DUT.
    const undo = change("solution/tb_top.sv", "if (total > MAX_SUM) return MAX_SUM[W-1:0];", "if (total > MAX_SUM) return total[W-1:0];");
    const { status, failed, text } = await runScript();
    undo();
    expect(status, text).toBe(1);
    expect(failed, text).toContain("solution");
  }, 300_000);

  it("fails when a mutant no longer changes the DUT", async () => {
    const undo = change("work/sat_adder_reg.sv", "if (BUG == 1) next_sum = a + b;", "if (BUG == 9) next_sum = a + b;");
    const { status, failed, text } = await runScript();
    undo();
    expect(status, text).toBe(1);
    expect(failed, text).toEqual(["bug-1"]);
  }, 300_000);
});
