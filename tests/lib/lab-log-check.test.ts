/**
 * The log checks of lab.json against logs from real runs.
 *
 * tests/fixtures/lab-logs/<lab id>/<step id>.<run id>.log is the output of
 * Verilator 5.052 (with uvm-core 2020.3.1 for the UVM labs), 24 December 2026,
 * with the path of the UVM library replaced by $UVM_HOME. The clean and mutant
 * runs use the lab's reference solution.
 *
 * One exception: in axi-scoreboard-lab, `simulate` and `mutants` come from a
 * copy of testbench.sv with two changes. Its item draws its fields with
 * $urandom_range, because randomize() needs a solver that the machine did not
 * have. Its two drivers use plain nonblocking assignments, because Verilator
 * 5.052 drove some clocking block outputs one clock late and the run never
 * ended. The monitor, scoreboard and every message are the lab's own. The
 * mutant logs use +verilator+seed+1.
 */
import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { checkLabLog, LOG_MAX_CHARS, normalizeLog } from "@/lib/lab-log-check";
import { labManifestSchema } from "@/lib/lab-manifest";

const labsRoot = path.join(process.cwd(), "content/curriculum/labs");
const logsRoot = path.join(process.cwd(), "tests/fixtures/lab-logs");
const LAB_FOLDERS = ["fifo", "arbiter", "dma", "multi_agent", "axi_scoreboard/lab1_out_of_order"];

const labs = LAB_FOLDERS.map((folder) => labManifestSchema.parse(JSON.parse(fs.readFileSync(path.join(labsRoot, folder, "lab.json"), "utf8"))));
const readLog = (labId: string, stepId: string, runId: string) =>
  fs.readFileSync(path.join(logsRoot, labId, `${stepId}.${runId}.log`), "utf8");
const cases = labs.flatMap((lab) =>
  lab.steps.flatMap((step) =>
    (step.logCheck?.runs ?? []).map((run) => ({ lab, step, check: step.logCheck!, run, log: readLog(lab.id, step.id, run.id) }))),
);
const find = (labId: string, stepId: string, runId: string) => {
  const found = cases.find((item) => item.lab.id === labId && item.step.id === stepId && item.run.id === runId);
  if (!found) throw new Error(`no log run ${labId}/${stepId}/${runId}`);
  return found;
};
/** Checks a log against a run. */
const check = (labId: string, stepId: string, runId: string, log: string) => {
  const item = find(labId, stepId, runId);
  return checkLabLog(item.check, item.lab.logMarks, runId, log);
};

describe("log checks against captured logs", () => {
  it("covers the five labs, clean runs and mutants", () => {
    expect(new Set(cases.map((item) => item.lab.id)).size).toBe(5);
    for (const lab of labs) expect(lab.steps.filter((step) => step.logCheck).length, lab.id).toBeGreaterThanOrEqual(3);
  });

  it.each(cases.map((item) => [`${item.lab.id} ${item.step.id} ${item.run.id}`, item] as const))("%s: passes the log of its own run", (_name, item) => {
    const result = checkLabLog(item.check, item.lab.logMarks, item.run.id, item.log);
    expect(result).toMatchObject({ status: "pass" });
    expect(result.details.length).toBeGreaterThan(0);
  });

  it("passes no log of another run, in any lab", () => {
    // The clean multi-agent, DMA and FIFO logs each belong to one run only, so any second match is a loose pattern.
    const loose = cases.flatMap((item) =>
      cases
        .filter((other) => other !== item && other.log !== item.log)
        .filter((other) => checkLabLog(item.check, item.lab.logMarks, item.run.id, other.log).status === "pass")
        .map((other) => `${item.lab.id}/${item.step.id}/${item.run.id} accepts ${other.lab.id}/${other.step.id}/${other.run.id}`));
    expect(loose).toEqual([]);
  });

  it("calls a log from another lab a wrong-lab log", () => {
    const wrong = cases.flatMap((item) =>
      cases
        .filter((other) => other.lab.id !== item.lab.id)
        .map((other) => ({ name: `${item.run.id} <- ${other.lab.id}/${other.run.id}`, status: checkLabLog(item.check, item.lab.logMarks, item.run.id, other.log).status }))
        .filter(({ status }) => status !== "wrong-lab"));
    expect(wrong).toEqual([]);
  });

  it("calls every log truncated when its end is cut off", () => {
    for (const item of cases) {
      const marks = item.check.marks ?? item.lab.logMarks!;
      const lines = item.log.split("\n");
      const end = lines.findIndex((line) => new RegExp(marks.end.pattern).test(normalizeLog(line)[0] ?? ""));
      const result = checkLabLog(item.check, item.lab.logMarks, item.run.id, lines.slice(0, end).join("\n"));
      expect(result.status, `${item.lab.id} ${item.run.id}`).toBe("truncated");
      expect(result.message).toContain("The log is not complete");
    }
  });
});

describe("what the learner reads", () => {
  it("names the lines found on a pass", () => {
    expect(check("fifo-1", "regression", "all", readLog("fifo-1", "regression", "all"))).toEqual({
      status: "pass",
      message: "This log has the lines expected from this run: every test, back to back.",
      details: [
        "`0 TEST all: 102 cycles of stimulus`",
        "`CORNERS writes=50 reads=50 full=15 wr_full=16 rd_empty=5 rw_empty=1 rw_mid=17 rw_full=13`",
        "`PASS=155 FAIL=0`",
      ],
    });
  });

  it("puts the expected line beside the line in a bad log", () => {
    const bad = readLog("fifo-1", "regression", "all").replace("PASS=155 FAIL=0", "PASS=152 FAIL=3");
    const result = check("fifo-1", "regression", "all", bad);
    expect(result.status).toBe("mismatch");
    expect(result.details).toHaveLength(1);
    expect(result.details[0]).toContain("Expected `PASS=155 FAIL=0`. Your log has `PASS=152 FAIL=3`.");
  });

  it("says that a mutant escaped", () => {
    const result = check("arbiter-1", "prove-it-fails", "bug-1", readLog("arbiter-1", "clean-run", "regress"));
    expect(result.status).toBe("mismatch");
    expect(result.details[0]).toContain("`ARB_BUG` is a compile option");
    expect(check("fifo-1", "prove-it-fails", "bug-2", readLog("fifo-1", "regression", "all")).details[0]).toContain("did not catch this bug");
  });

  it("names the run that a log of the same step belongs to", () => {
    const result = check("dma-1", "prove-it-fails", "bug-1-smoke", readLog("dma-1", "prove-it-fails", "bug-2-busy"));
    expect(result.status).toBe("wrong-run");
    expect(result.message).toContain("It matches another run of this step: DUT bug 2, dma_busy_test.");
  });

  it("says when the start of the log, which names the test, is missing", () => {
    const log = readLog("multi-agent-vseq", "scoreboard", "clean");
    const result = check("multi-agent-vseq", "scoreboard", "clean", log.slice(log.indexOf("[TEST]")));
    expect(result.status).toBe("wrong-run");
    expect(result.message).toContain("Paste it from the first line");
    expect(result.details).toEqual(["Expected `Running test mx_reconfig_test...`. Your log has no such line."]);
  });

  it("tells a wrong lab from a failed build", () => {
    const wrong = check("dma-1", "scoreboard", "smoke", readLog("arbiter-1", "clean-run", "regress"));
    expect(wrong.message).toContain("does not look like a log of this lab's run");
    expect(wrong.message).toContain("not of the build");
    const build = check("dma-1", "scoreboard", "smoke", "%Error: work/dma_tb_pkg.sv:12:3: syntax error, unexpected end\n%Error: Exiting due to 1 error(s)");
    expect(build.status).toBe("wrong-lab");
    expect(build.message).toContain("If the build failed, fix the first error");
  });

  it("explains the early stop of a Verilator run without the error limit", () => {
    // Captured: DUT bug 1 without +verilator+error+limit+1000.
    const stopped = [
      "0 TEST all: 102 cycles of stimulus",
      "[155000] %Error: fifo_tb_pkg.sv:222: Assertion failed in fifo_tb_pkg.fifo_sb.write: CHK cycle 14: full=0 empty=0, expected full=1 empty=0 (4 held)",
      "%Error: solution/fifo_tb_pkg.sv:222: Verilog $stop",
      "Aborting...",
    ].join("\n");
    const result = check("fifo-1", "prove-it-fails", "bug-1", stopped);
    expect(result.status).toBe("truncated");
    expect(result.message).toContain("+verilator+error+limit+1000");
  });

  it("asks for one run at a time, for a log, and for a shorter paste", () => {
    const log = readLog("fifo-1", "regression", "all");
    expect(check("fifo-1", "regression", "all", `${log}\n${log}`)).toMatchObject({ status: "several-runs", message: expect.stringContaining("the end of 2 runs") });
    expect(check("fifo-1", "regression", "all", " \n ").status).toBe("empty");
    expect(check("fifo-1", "regression", "all", "x".repeat(LOG_MAX_CHARS + 1)).status).toBe("too-long");
  });

  it("reads a log with Windows line ends, a '# ' before every line, colours and other spacing", () => {
    const log = readLog("dma-1", "scoreboard", "smoke");
    expect(check("dma-1", "scoreboard", "smoke", log.split("\n").map((line) => `# ${line}`).join("\r\n")).status).toBe("pass");
    expect(normalizeLog("\u001b[31mUVM_ERROR :    0\u001b[0m\r\n\r\n#   a\tb ")).toEqual(["UVM_ERROR : 0", "a b"]);
  });

  it("quotes a long or backticked log line safely", () => {
    const bad = readLog("fifo-1", "regression", "all").replace(/^CORNERS .*$/m, `CORNERS \`${"x".repeat(500)}`);
    const quoted = check("fifo-1", "regression", "all", bad).details[0];
    expect(quoted.length).toBeLessThan(500);
    expect(quoted.match(/`/g)).toHaveLength(4);
  });
});

describe("the manifest schema", () => {
  const lab = labs[0];
  const withCheck = (change: (step: Record<string, unknown>) => void) => {
    const copy = JSON.parse(JSON.stringify(lab));
    change(copy.steps[0]);
    return labManifestSchema.safeParse(copy);
  };

  it("refuses a broken pattern, a repeated run and a log check on a graded step", () => {
    expect(withCheck(() => undefined).success).toBe(true);
    expect(withCheck((step) => { (step.logCheck as { runs: { must: { pattern: string }[] }[] }).runs[0].must[0].pattern = "("; }).success).toBe(false);
    expect(withCheck((step) => { const check = step.logCheck as { runs: unknown[] }; check.runs.push(check.runs[0]); }).success).toBe(false);
    expect(withCheck((step) => { step.completion = "graded"; }).success).toBe(false);
    const { logMarks: _marks, ...unmarked } = lab;
    expect(labManifestSchema.safeParse(unmarked).success).toBe(false);
  });
});
