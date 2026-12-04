export interface LabSubmissionFile {
  path: string;
  content: string;
}

export interface LabSubmission {
  labId: string;
  labVersion: string;
  stepId: string;
  stepVersion: string;
  files: LabSubmissionFile[];
}

export interface GraderDiagnostic {
  code: string;
  file?: string;
  line?: number;
  message: string;
}

export interface GraderResult {
  success: boolean;
  hint?: string;
  diagnostics: GraderDiagnostic[];
}

export interface LabGrader {
  id: string;
  version: string;
  requiresSandbox: boolean;
  grade(submission: LabSubmission): Promise<GraderResult>;
}

function tokenizeSystemVerilog(source: string): string[] {
  const withoutComments = source
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\/\/.*$/gm, " ")
    .replace(/"(?:\\.|[^"\\])*"/g, " ");
  return withoutComments.match(/[A-Za-z_$][\w$]*|\d+|==|<=|>=|[;=]/g) ?? [];
}

function containsSequence(tokens: readonly string[], expected: readonly string[]): boolean {
  return tokens.some((_, start) => expected.every((token, offset) => tokens[start + offset] === token));
}

const basicsGrader: LabGrader = {
  id: "sv-basics-v1",
  version: "1",
  requiresSandbox: false,
  async grade(submission) {
    const source = submission.files.map((file) => file.content).join("\n");
    const tokens = tokenizeSystemVerilog(source);
    const expected = submission.stepId === "1" ? ["int", "myVar", ";"] : ["myVar", "=", "10", ";"];
    const success = containsSequence(tokens, expected);
    return {
      success,
      hint: success
        ? "Static syntax check passed."
        : submission.stepId === "1"
          ? "Declare myVar as an int in executable SystemVerilog source."
          : "Assign the decimal value 10 to myVar in executable SystemVerilog source.",
      diagnostics: success ? [] : [{ code: "EXPECTED_SYNTAX_NOT_FOUND", message: `Expected: ${expected.join(" ")}` }],
    };
  },
};

/** Comments removed, string literals kept (the self-check step looks for a PASS= summary string). */
function stripComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/.*$/gm, " ");
}

/** The header (argument list) and body of `task automatic drive_sequence`, if declared. */
function findDriveSequenceTask(source: string): { header: string; body: string } | null {
  const match = /\btask\s+automatic\s+drive_sequence\s*\(([\s\S]*?)\)\s*;([\s\S]*?)\bendtask\b/.exec(source);
  return match ? { header: match[1], body: match[2] } : null;
}

function fail(code: string, hint: string): GraderResult {
  return { success: false, hint, diagnostics: [{ code, message: hint }] };
}

/**
 * basics-1 (v2, "Refactor Repeated Stimulus into a Task"): static structural
 * checks on the learner's testbench, with comments ignored. They confirm the
 * shape the README asks for; the simulation itself proves the counts.
 */
const basicsTaskGrader: LabGrader = {
  id: "sv-basics-v2",
  version: "1",
  requiresSandbox: false,
  async grade(submission) {
    const source = stripComments(submission.files.map((file) => file.content).join("\n"));
    const task = findDriveSequenceTask(source);
    if (submission.stepId === "write-task") {
      if (!task) return fail("TASK_NOT_FOUND", "Declare `task automatic drive_sequence(...)` and close it with `endtask`.");
      for (const arg of ["start_value", "repeat_count", "step"]) {
        if (!new RegExp(`\\b${arg}\\b`).test(task.header)) return fail("TASK_ARGUMENT_MISSING", `drive_sequence needs an argument named ${arg}.`);
      }
      if (!/\bstep\b\s*=/.test(task.header)) return fail("TASK_DEFAULT_MISSING", "Give the step argument a default value (step = 8'h01).");
      if (/\b(enable|data)\s*=(?!=)/.test(task.body)) return fail("BLOCKING_DRIVE", "Drive enable and data with nonblocking assignments (<=) inside the task, or the drive races with the DUT's always_ff.");
      if (!/\b(enable|data)\s*<=/.test(task.body)) return fail("NO_DRIVE", "The task must drive enable and data with <= on the clock edge.");
      return { success: true, hint: "Task shape check passed.", diagnostics: [] };
    }
    if (submission.stepId === "call-task") {
      if (!task) return fail("TASK_NOT_FOUND", "Keep the drive_sequence task from step 2 in the file you submit.");
      const outside = source.replace(/\btask\s+automatic\s+drive_sequence[\s\S]*?\bendtask\b/, " ");
      const calls = outside.match(/\bdrive_sequence\s*\(/g) ?? [];
      if (calls.length < 3) return fail("TOO_FEW_CALLS", `Replace the three copied blocks with three drive_sequence calls (found ${calls.length}).`);
      if (!/\bdrive_sequence\s*\(\s*\.\w+\s*\(/.test(outside)) return fail("NO_NAMED_BINDING", "Bind the arguments of one call by name, for example .start_value(8'h20).");
      return { success: true, hint: "Call check passed.", diagnostics: [] };
    }
    if (submission.stepId === "self-check") {
      if (!/!==/.test(source)) return fail("NO_CASE_INEQUALITY", "Compare the DUT count with the expected count using !== so x or z counts as a mismatch.");
      if (!/PASS=/.test(source)) return fail("NO_SUMMARY", "Print a summary line such as PASS=<n> FAIL=<m> at the end of the test.");
      return { success: true, hint: "Self-check shape passed.", diagnostics: [] };
    }
    return fail("UNKNOWN_STEP", `Step ${submission.stepId} is not graded automatically.`);
  },
};

// ---------------------------------------------------------------------------
// simple-dut-1 (v2, milestone M0): the self-checking directed bench of F2E
// ---------------------------------------------------------------------------

/** Comments removed and string-literal contents blanked, so code checks never match message text. */
function codeOnly(source: string): string {
  return stripComments(source).replace(/"(?:\\.|[^"\\])*"/g, '""');
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** The argument list and body of the task or function `name`, if declared. */
function findSubroutine(code: string, kind: "task" | "function", name: string): { header: string; body: string } | null {
  const pattern = new RegExp(
    `\\b${kind}\\b[^;]*?\\b${escapeRegExp(name)}\\s*(?:\\(([\\s\\S]*?)\\))?\\s*;([\\s\\S]*?)\\bend${kind}\\b`,
  );
  const match = pattern.exec(code);
  return match ? { header: match[1] ?? "", body: match[2] } : null;
}

/** The statement at the start of `text`: a begin-end block (nesting counted) or everything up to the first `;`. */
function takeStatement(text: string): string {
  if (!/^\s*begin\b/.test(text)) {
    const semicolon = text.indexOf(";");
    return semicolon < 0 ? text : text.slice(0, semicolon + 1);
  }
  const words = /\b(begin|end)\b/g;
  let depth = 0;
  for (let word = words.exec(text); word; word = words.exec(text)) {
    depth += word[1] === "begin" ? 1 : -1;
    if (depth === 0) return text.slice(0, word.index + word[0].length);
  }
  return text;
}

interface AlwaysProcedure {
  keyword: string;
  /** The event expression after `@`, normalised (`posedge clk`, `sum`, `*`), or null when there is none. */
  event: string | null;
  body: string;
}

function findAlwaysProcedures(code: string): AlwaysProcedure[] {
  const procedures: AlwaysProcedure[] = [];
  const keywords = /\b(always(?:_ff|_comb|_latch)?)\b/g;
  for (let match = keywords.exec(code); match; match = keywords.exec(code)) {
    let rest = code.slice(match.index + match[0].length);
    let event: string | null = null;
    const control = /^\s*@\s*(?:\(([^()]*)\)|(\*)|([\w$.]+))/.exec(rest);
    if (control) {
      event = (control[1] ?? control[2] ?? control[3]).trim().replace(/\s+/g, " ");
      rest = rest.slice(control[0].length);
    }
    procedures.push({ keyword: match[1], event, body: takeStatement(rest) });
  }
  return procedures;
}

/** Top-level statements of a subroutine body, trimmed, empty ones dropped. */
function statementsOf(body: string): string[] {
  return body.split(";").map((statement) => statement.trim()).filter(Boolean);
}

/** The value of an integer literal such as 200, 8'd200, 8'hC8 or 'b1100_1000; null for anything else. */
function parseIntegerLiteral(text: string): number | null {
  const literal = text.replace(/_/g, "").trim();
  if (/^\d+$/.test(literal)) return Number.parseInt(literal, 10);
  const based = /^(?:\d+)?'[sS]?([dDhHbBoO])([0-9a-fA-F]+)$/.exec(literal);
  if (!based) return null;
  const bases = { d: [10, /^[0-9]+$/], h: [16, /^[0-9a-fA-F]+$/], b: [2, /^[01]+$/], o: [8, /^[0-7]+$/] } as const;
  const [radix, digits] = bases[based[1].toLowerCase() as keyof typeof bases];
  return digits.test(based[2]) ? Number.parseInt(based[2], radix) : null;
}

/** Operand pairs of the `send(x, y)` statements whose arguments are both integer literals. */
function literalSendPairs(statements: readonly string[]): Array<[number, number]> {
  return statements.flatMap((statement) => {
    const call = /^send\s*\(([^,()]+),([^,()]+)\)$/.exec(statement);
    if (!call) return [];
    const first = parseIntegerLiteral(call[1]);
    const second = parseIntegerLiteral(call[2]);
    return first === null || second === null ? [] : [[first, second] as [number, number]];
  });
}

const DUT_INPUTS = ["in_valid", "a", "b", "rst_n"] as const;

/**
 * F2E's drive rule for one task body: after `@(posedge clk)`, DUT inputs are
 * driven with `<=` only. Returns the input driven with `=`, if any. A body that
 * waits only on the falling edge may use `=` (F2E's opposite-edge style).
 */
function blockingDriveAfterPosedge(body: string): string | null {
  const edge = /@\s*\(\s*posedge\s+clk\s*\)/.exec(body);
  if (!edge) return null;
  const afterEdge = body.slice(edge.index);
  return DUT_INPUTS.find((name) => new RegExp(`\\b${name}\\s*=(?!=)`).test(afterEdge)) ?? null;
}

function blockingDriveHint(task: string, signal: string): string {
  return `${task} drives ${signal} with a blocking assignment (=) after @(posedge clk). The DUT's always_ff reads it on the same edge, so the value it sees depends on which process the simulator runs first (a race). Drive DUT inputs with nonblocking assignments (<=).`;
}

const passed = (hint: string): GraderResult => ({ success: true, hint, diagnostics: [] });

function gradeClockReset(code: string): GraderResult {
  const toggles = /\b(?:always|forever)\s*#\s*\(?\s*[\w.]+\s*\)?\s*(?:begin\s*)?clk\s*<?=\s*(?:~|!)\s*clk\b/.test(code);
  if (!toggles) return fail("NO_CLOCK", "Generate the clock with a toggle on a delay, for example always #5 clk = ~clk; (a 10 ns period).");
  const startsKnown =
    /\b(?:logic|bit|reg)\s+clk\s*=\s*[^;]+;/.test(code) ||
    /\bbit\s+clk\s*;/.test(code) ||
    /\binitial\b[\s\S]*?\bclk\s*=\s*(?:1'b[01]|'[01]|[01])\s*;/.test(code);
  if (!startsKnown) {
    return fail("CLOCK_STARTS_X", "clk starts at x: a logic variable without an initializer is x, and ~x is x, so the clock never toggles and nothing clocked ever runs. Declare it as logic clk = 1'b0;");
  }
  const reset = findSubroutine(code, "task", "reset_dut");
  if (!reset) return fail("RESET_TASK_NOT_FOUND", "Keep the task reset_dut and give it a body.");
  if (!/@\s*\(\s*posedge\s+clk\s*\)/.test(reset.body)) return fail("RESET_NO_EDGES", "reset_dut must hold rst_n low for `cycles` rising edges: repeat (cycles) @(posedge clk);");
  if (!/\brst_n\s*<=\s*(?:1'b0|'0|0)\s*;/.test(reset.body)) return fail("RESET_NOT_ASSERTED", "reset_dut must first drive rst_n low: rst_n <= 1'b0;");
  if (!/\bin_valid\s*<=/.test(reset.body)) return fail("RESET_INPUTS_UNKNOWN", "reset_dut must also give in_valid (and a and b) known values, or the DUT samples x on its first edges.");
  const blocking = blockingDriveAfterPosedge(reset.body);
  if (blocking) return fail("BLOCKING_DRIVE", blockingDriveHint("reset_dut", blocking));
  const released = /@\s*\(\s*posedge\s+clk\s*\)[\s\S]*\brst_n\s*<=\s*(?:1'b1|'1|1)\s*;/.test(reset.body);
  if (!released) return fail("RESET_NOT_RELEASED", "After the reset edges, release reset with rst_n <= 1'b1; just after an edge, so the DUT sees it on the next one.");
  return passed("Clock and reset shape passed.");
}

function gradeDrivePredict(code: string): GraderResult {
  const model = findSubroutine(code, "function", "model_sat_add");
  if (!model) return fail("MODEL_NOT_FOUND", "Keep the function model_sat_add(op_a, op_b) and write its body.");
  if (/\breturn\s*'[xX]\s*;/.test(model.body)) return fail("MODEL_IS_STUB", "model_sat_add still returns 'x. Compute the saturated sum from the specification.");
  const parameters = model.header.split(",").map((part) => /([A-Za-z_]\w*)\s*(?:=[^,]*)?$/.exec(part.trim())?.[1]).filter(Boolean) as string[];
  if (parameters.length < 2 || parameters.some((name) => !new RegExp(`\\b${name}\\b`).test(model.body))) {
    return fail("MODEL_IGNORES_INPUT", "model_sat_add must compute its answer from both operands.");
  }
  if (!/\breturn\b/.test(model.body) && !/\bmodel_sat_add\s*=/.test(model.body)) return fail("MODEL_NO_RESULT", "model_sat_add must return its answer.");

  const send = findSubroutine(code, "task", "send");
  if (!send) return fail("SEND_NOT_FOUND", "Keep the task send(a_val, b_val) and write its body.");
  if (!/@\s*\(\s*(?:posedge|negedge)\s+clk\s*\)/.test(send.body)) return fail("SEND_NO_EDGE", "send must wait for a clock edge before it drives: @(posedge clk);");
  const blocking = blockingDriveAfterPosedge(send.body);
  if (blocking) return fail("BLOCKING_DRIVE", blockingDriveHint("send", blocking));
  for (const signal of ["in_valid", "a", "b"]) {
    if (!new RegExp(`\\b${signal}\\s*<?=(?!=)`).test(send.body)) return fail("SEND_MISSING_DRIVE", `send must drive ${signal} (with <=, right after the edge).`);
  }
  if (!/\bexp_q\s*\.\s*push_back\s*\(/.test(send.body)) {
    return fail("NO_EXPECTATION", "send must record what the DUT has to answer: exp_q.push_back(...) with an exp_t that holds the inputs and model_sat_add(a_val, b_val).");
  }
  if (!/\bmodel_sat_add\s*\(/.test(send.body)) return fail("MODEL_NOT_USED", "The expectation send pushes must come from model_sat_add(a_val, b_val), not from the DUT's outputs.");

  const idle = findSubroutine(code, "task", "idle");
  if (!idle) return fail("IDLE_NOT_FOUND", "Keep the task idle(n) and write its body.");
  if (!/@\s*\(\s*(?:posedge|negedge)\s+clk\s*\)/.test(idle.body) || !/\b(?:repeat|for|while)\b/.test(idle.body)) {
    return fail("IDLE_NO_CYCLES", "idle(n) must wait n clock edges: repeat (n) begin @(posedge clk); ... end");
  }
  const idleBlocking = blockingDriveAfterPosedge(idle.body);
  if (idleBlocking) return fail("BLOCKING_DRIVE", blockingDriveHint("idle", idleBlocking));
  if (!/\bin_valid\s*<?=\s*(?:1'b0|'0|0)\s*;/.test(idle.body)) return fail("IDLE_NO_DRIVE", "idle must drive in_valid low on each cycle: in_valid <= 1'b0;");
  return passed("Model and drive shape passed.");
}

const onRisingClock = (procedure: AlwaysProcedure): boolean => procedure.event !== null && /^posedge clk\b/.test(procedure.event);

const USES_CHECK = /\bcheck_result\s*\(|!==|\b(?:pass_cnt|fail_cnt)\b/;

function gradeChecker(code: string): GraderResult {
  const check = findSubroutine(code, "function", "check_result");
  if (!check) return fail("CHECK_NOT_FOUND", "Keep the function check_result(actual) and write its body.");
  if (!/!==/.test(check.body)) {
    return /!=/.test(check.body)
      ? fail("NOT_CASE_INEQUALITY", "Compare with !==, not !=. With != an x or z bit can make the condition x, and if (x) takes the else branch, so an unknown result is counted as a pass.")
      : fail("NO_COMPARE", "check_result must compare the actual result with the expectation using !==.");
  }
  const pop = check.body.search(/\.\s*pop_front\s*\(/);
  if (pop < 0) return fail("NO_POP", "check_result must take the oldest expectation with exp_q.pop_front().");
  const guard = check.body.search(/\bexp_q\s*\.\s*size\s*\(\s*\)/);
  if (guard < 0 || guard > pop) {
    return fail("NO_EMPTY_GUARD", "Test exp_q.size() before pop_front: popping an empty queue returns an all-x default and may only warn. A result nobody expected is a failure.");
  }
  if (!/\bfail_cnt\s*(?:\+\+|\+=|=\s*fail_cnt\s*\+)/.test(check.body) || !/\bpass_cnt\s*(?:\+\+|\+=|=\s*pass_cnt\s*\+)/.test(check.body)) {
    return fail("NO_COUNT", "check_result must count every compare: pass_cnt++ on a match, fail_cnt++ (and $error) on a mismatch.");
  }
  if (!/\$error\b/.test(check.body)) return fail("NO_ERROR_MESSAGE", "Report each mismatch with $error, naming the inputs, the actual and the expected sum.");

  const procedures = findAlwaysProcedures(code);
  if (procedures.some((procedure) => procedure.keyword === "always_ff" && USES_CHECK.test(procedure.body))) {
    return fail("ALWAYS_FF_CHECKER", "The checker writes fail_cnt, which report() also writes, and always_ff forbids any other process from writing its variables. Use always @(posedge clk) for testbench processes.");
  }
  const offClock = procedures.find((procedure) => procedure.keyword !== "always_ff" && USES_CHECK.test(procedure.body) && !onRisingClock(procedure));
  if (offClock) {
    return fail(
      "CHECK_NOT_ON_CLOCK",
      `A checker on ${offClock.event ? `@(${offClock.event})` : offClock.keyword} wakes only when a value changes: two equal results in a row, or a wrong result that never changes, are never compared, and the run still passes. Sample with always @(posedge clk) and let out_valid say when a result is there.`,
    );
  }
  const checker = procedures.find((procedure) => procedure.keyword === "always" && onRisingClock(procedure) && /\bcheck_result\s*\(/.test(procedure.body));
  if (!checker) return fail("CHECKER_NOT_FOUND", "Add the checker process: always @(posedge clk) that calls check_result(sum) when out_valid is 1.");
  if (!/\brst_n\b/.test(checker.body)) return fail("CHECKS_DURING_RESET", "Compare nothing while the DUT is in reset: guard the checker with if (rst_n).");
  if (!/\$isunknown\s*\(\s*out_valid\s*\)/.test(checker.body)) {
    return fail("NO_X_CHECK", "Test $isunknown(out_valid) before if (out_valid): an x on out_valid makes the if skip the compare silently.");
  }
  if (!/\bout_valid\b[\s\S]*\bcheck_result\s*\(/.test(checker.body)) return fail("NO_VALID_QUALIFIER", "Call check_result only when out_valid is 1.");
  return passed("Checker shape passed.");
}

function gradeDirectedTests(code: string): GraderResult {
  for (const name of ["test_smoke", "test_corners", "test_gaps"]) {
    const test = findSubroutine(code, "task", name);
    if (!test) return fail("TEST_NOT_FOUND", `Keep the task ${name}.`);
    const statements = statementsOf(test.body);
    if (!statements.some((statement) => /^send\s*\(/.test(statement))) return fail("EMPTY_TEST", `${name} sends nothing: a test that sends nothing checks nothing.`);
    if (!/^idle\s*\(/.test(statements[statements.length - 1])) {
      return fail("TEST_LEAVES_VALID_HIGH", `End ${name} with idle(1), or in_valid stays 1 and the DUT keeps producing results nobody sent.`);
    }
  }
  const corners = literalSendPairs(statementsOf(findSubroutine(code, "task", "test_corners")!.body));
  const sums = new Set(corners.map(([x, y]) => x + y));
  if (!sums.has(255) || !sums.has(256)) {
    return fail(
      "NO_SATURATION_BOUNDARY",
      "test_corners must straddle the saturation boundary with literal operands: one pair whose true sum is exactly 255 (the largest that fits, such as send(8'd200, 8'd55)) and one whose true sum is exactly 256 (the smallest that saturates).",
    );
  }
  if (![...sums].some((total) => total > 256)) return fail("NO_LARGE_SUM", "Add a pair that saturates by far, such as send(8'd255, 8'd255).");

  const gaps = statementsOf(findSubroutine(code, "task", "test_gaps")!.body);
  const isSend = (statement: string | undefined) => statement !== undefined && /^send\s*\(/.test(statement);
  const lastSend = gaps.map(isSend).lastIndexOf(true);
  if (!gaps.slice(0, lastSend).some((statement) => /^idle\s*\(/.test(statement))) {
    return fail("NO_GAP", "test_gaps needs idle cycles between valid inputs, so that a result appearing on an idle cycle is caught.");
  }
  if (!gaps.some((statement, index) => isSend(statement) && isSend(gaps[index + 1]))) {
    return fail("NO_BACK_TO_BACK", "test_gaps needs two send calls in a row, so that two results are in flight at once.");
  }
  const runOne = findSubroutine(code, "task", "run_one");
  if (!runOne || !/\btest_corners\s*\(/.test(runOne.body) || !/\btest_gaps\s*\(/.test(runOne.body) || !/\bdefault\b[\s\S]*\$fatal\b/.test(runOne.body)) {
    return fail("RUN_ONE_CHANGED", "Keep run_one: it must call every test and end an unknown test name with $fatal.");
  }
  return passed("Directed-test shape passed.");
}

function gradeVerdict(code: string, withStrings: string): GraderResult {
  const report = findSubroutine(code, "function", "report");
  const reportText = findSubroutine(withStrings, "function", "report");
  if (!report || !reportText) return fail("REPORT_NOT_FOUND", "Keep the function report().");
  if (!/PASS=%0d FAIL=%0d/.test(reportText.body)) return fail("NO_SUMMARY", "report() must print exactly one line in the format PASS=%0d FAIL=%0d.");
  if (!/\bfail_cnt\s*\+=\s*exp_q\s*\.\s*size\s*\(\s*\)/.test(report.body) && !/\bfail_cnt\s*=\s*fail_cnt\s*\+\s*exp_q\s*\.\s*size/.test(report.body)) {
    return fail("LEFTOVERS_NOT_COUNTED", "Expectations still in exp_q are results that never arrived: add exp_q.size() to fail_cnt before printing.");
  }
  if (!/\bpass_cnt\s*==\s*0\b/.test(report.body) || !/\bfail_cnt\s*==\s*0\b/.test(report.body)) {
    return fail("VACUOUS_PASS", "A run that checked nothing must fail: if pass_cnt == 0 && fail_cnt == 0, count a failure. Otherwise PASS=0 FAIL=0 looks like a pass.");
  }

  const drain = findSubroutine(code, "task", "drain");
  if (!drain) return fail("DRAIN_NOT_FOUND", "Keep the task drain().");
  if (/\bwhile\s*\([^;]*\)\s*;/.test(drain.body)) {
    return fail("ZERO_DELAY_LOOP", "A loop with an empty body never lets time advance, so not even the watchdog can stop it. Wait for a clock edge inside the loop.");
  }
  if (!/\bexp_q\s*\.\s*size\s*\(\s*\)/.test(drain.body) || !/@\s*\(\s*(?:posedge|negedge)\s+clk\s*\)/.test(drain.body)) {
    return fail("DRAIN_DOES_NOT_WAIT", "drain must wait, edge by edge and for a bounded number of cycles, until exp_q is empty, then watch two more edges.");
  }

  return checkWatchdog(code) ?? passed("Verdict and watchdog shape passed.");
}

/** F2E's watchdog: fork ... join_any, a #(TIMEOUT) branch ending in $fatal, disable fork, report() and $finish. Null when it is all there. */
function checkWatchdog(code: string): GraderResult | null {
  const fork = /\bfork\b([\s\S]*?)\b(join_any|join_none|join)\b([\s\S]*)/.exec(code);
  if (!fork) return fail("NO_WATCHDOG", "Run the test in one branch of a fork and a watchdog in another: begin #(TIMEOUT); ... $fatal(...); end.");
  if (fork[2] === "join") return fail("JOIN_WAITS_FOR_WATCHDOG", "With join, main waits for both branches, so every run waits for the watchdog and ends in its $fatal. Use join_any.");
  if (fork[2] === "join_none") return fail("JOIN_NONE", "With join_none, main does not wait for the test at all. Use join_any, which resumes when either branch ends.");
  if (!/#\s*\(?\s*[\w.]+/.test(fork[1]) || !/\$fatal\b/.test(fork[1])) {
    return fail("NO_WATCHDOG", "The watchdog branch must wait #(TIMEOUT), count the hang as a failure, call report() and end the run with $fatal.");
  }
  if (!/\bdisable\s+fork\s*;/.test(fork[3])) return fail("NO_DISABLE_FORK", "After join_any, stop the branch that is still running (the watchdog) with disable fork.");
  const afterJoin = fork[3];
  const reportCall = afterJoin.search(/\breport\s*\(/);
  const finish = afterJoin.search(/\$finish\b/);
  if (reportCall < 0 || finish < 0 || finish < reportCall) {
    return fail("NO_FINISH", "After disable fork, call report() and then $finish: the free-running clock keeps the simulation alive forever otherwise.");
  }
  return null;
}

/**
 * simple-dut-1 (v2, "Your First Self-Checking Testbench", milestone M0):
 * static structural checks of the learner's tb_top against F2E's loop, with
 * comments ignored. They do not compile or simulate anything; the README's
 * simulator run is the real check.
 */
const selfCheckGrader: LabGrader = {
  id: "sv-selfcheck-v1",
  version: "1",
  requiresSandbox: false,
  async grade(submission) {
    const withStrings = stripComments(submission.files.map((file) => file.content).join("\n"));
    const code = codeOnly(withStrings);
    switch (submission.stepId) {
      case "clock-reset":
        return gradeClockReset(code);
      case "drive-predict":
        return gradeDrivePredict(code);
      case "checker":
        return gradeChecker(code);
      case "directed-tests":
        return gradeDirectedTests(code);
      case "verdict":
        return gradeVerdict(code, withStrings);
      default:
        return fail("UNKNOWN_STEP", `Step ${submission.stepId} is not graded automatically.`);
    }
  },
};

// ---------------------------------------------------------------------------
// constructs-1 (v2, milestone M1): the race-aware interface bench of F4C
// ---------------------------------------------------------------------------

interface ClockingBlock {
  isDefault: boolean;
  /** The clocking event, normalised (`posedge clk`). */
  event: string;
  /** The clocking items between the header and `endclocking`. */
  body: string;
}

function findClockingBlock(code: string, name: string): ClockingBlock | null {
  const match = new RegExp(`(\\bdefault\\s+)?\\bclocking\\s+${escapeRegExp(name)}\\s*@\\s*\\(([^()]*)\\)\\s*;([\\s\\S]*?)\\bendclocking\\b`).exec(code);
  return match ? { isDefault: Boolean(match[1]), event: match[2].trim().replace(/\s+/g, " "), body: match[3] } : null;
}

/** The signal names a clocking block lists under each direction, from its `input`, `output` and `inout` items. */
function clockingSignals(body: string): Record<"input" | "output" | "inout", string[]> {
  const signals = { input: [] as string[], output: [] as string[], inout: [] as string[] };
  for (const item of statementsOf(body)) {
    if (/^default\b/.test(item)) continue;
    const declaration = /^(input|output|inout)\b\s*(?:#\s*[\w.]+\s*|(?:posedge|negedge|edge)\s*)?([\s\S]*)$/.exec(item);
    if (!declaration) continue;
    const names = declaration[2].split(",").map((part) => /^\s*([A-Za-z_]\w*)/.exec(part)?.[1]).filter(Boolean) as string[];
    signals[declaration[1] as keyof typeof signals].push(...names);
  }
  return signals;
}

/** The interface declaration `pipe_if`, if present. */
function findPipeInterface(code: string): string | null {
  return /\binterface\s+pipe_if\b[\s\S]*?\bendinterface\b/.exec(code)?.[0] ?? null;
}

/** The body of `initial begin : main`, begin-end nesting counted. */
function findMainBlock(code: string): string | null {
  const match = /\binitial\s+(begin\s*:\s*main\b)/.exec(code);
  return match ? takeStatement(code.slice(match.index + match[0].length - match[1].length)) : null;
}

const ON_CLOCK_EDGE = /@\s*\(\s*(?:posedge|negedge)\b|@\s*\(\s*(?:bus\s*\.\s*)?clk\s*\)/;
const WAIT_CB = /@\s*\(\s*bus\s*\.\s*cb\s*\)/;
const WAIT_MON_CB = /@\s*\(\s*bus\s*\.\s*mon_cb\s*\)/;
const RESET_HINT = "rst_n is asynchronous: drive it directly, between edges, never through cb. A drive through cb would wait for the next clock edge and land in Re-NBA, after the flops had already taken one more normal edge (1800-2023 14.16).";

function gradeClockingBlocks(code: string): GraderResult {
  const iface = findPipeInterface(code);
  if (!iface) return fail("INTERFACE_NOT_FOUND", "Keep interface pipe_if (input logic clk) in pipe_if.sv and add the clocking blocks inside it.");
  const cb = findClockingBlock(iface, "cb");
  if (!cb) return fail("CB_NOT_FOUND", "Declare the driver's clocking block inside pipe_if: default clocking cb @(posedge clk); ... endclocking");
  if (cb.event !== "posedge clk") return fail("CB_WRONG_EVENT", `cb is clocked on @(${cb.event}). The DUT's flops capture on the rising edge, so cb must use @(posedge clk).`);
  if (!cb.isDefault) {
    return fail("CB_NOT_DEFAULT", "Declare cb as the default clocking (default clocking cb @(posedge clk);). The ## in wait_cycles counts cycles of the default clocking, and without one it does not compile (1800-2023 14.11, 14.12).");
  }
  const skews = statementsOf(cb.body).find((item) => /^default\b/.test(item)) ?? "";
  if (!/\binput\s*#\s*1step\b/.test(skews) || !/\boutput\s*#\s*0\b(?!\s*\.)/.test(skews)) {
    return fail("CB_SKEWS", "Write the skews out in cb: default input #1step output #0; Inputs are then sampled in the Preponed region and drives land in Re-NBA of the edge's own time slot (1800-2023 14.3, 14.13, 14.16).");
  }
  const cbSignals = clockingSignals(cb.body);
  if ([...cbSignals.output, ...cbSignals.inout].includes("rst_n")) return fail("CB_DRIVES_RESET", RESET_HINT);
  for (const signal of ["in_vld", "in_data"]) {
    if (!cbSignals.output.includes(signal)) return fail("CB_OUTPUT_MISSING", `List ${signal} as an output of cb: the driver writes it through cb.${signal} <= ...`);
  }
  for (const signal of ["out_vld", "out_data"]) {
    if (!cbSignals.input.includes(signal)) return fail("CB_INPUT_MISSING", `List ${signal} as an input of cb, so a driver that must react to the DUT can read its #1step sample.`);
  }
  const mon = findClockingBlock(iface, "mon_cb");
  if (!mon) return fail("MON_CB_NOT_FOUND", "Declare the monitor's clocking block inside pipe_if: clocking mon_cb @(posedge clk); input ...; endclocking");
  if (mon.event !== "posedge clk") return fail("MON_CB_WRONG_EVENT", `mon_cb is clocked on @(${mon.event}); sample on the same edge as cb: @(posedge clk).`);
  const monSignals = clockingSignals(mon.body);
  if (monSignals.output.length > 0 || monSignals.inout.length > 0) {
    return fail("MON_CB_CAN_DRIVE", "mon_cb must have inputs only. A monitor that cannot drive can never disturb the DUT, even by mistake.");
  }
  for (const signal of ["rst_n", "in_vld", "in_data", "out_vld", "out_data"]) {
    if (!monSignals.input.includes(signal)) return fail("MON_CB_INPUT_MISSING", `List ${signal} as an input of mon_cb: the monitor reads every signal it checks through mon_cb, reset included.`);
  }
  const wait = findSubroutine(iface, "task", "wait_cycles");
  if (!wait) return fail("WAIT_CYCLES_NOT_FOUND", "Add task automatic wait_cycles(input int n) inside pipe_if.");
  if (!/##/.test(wait.body)) return fail("WAIT_CYCLES_NO_CYCLE_DELAY", "wait_cycles must count cycles of cb with a cycle delay, for example repeat (n) ##1; (1800-2023 14.11).");
  return passed("Clocking-block shape passed.");
}

/** Code of the testbench: everything except the interface declaration, so that `##` inside pipe_if is not mistaken for a bench line. */
function benchCode(code: string): string {
  return code.replace(/\binterface\s+pipe_if\b[\s\S]*?\bendinterface\b/, " ");
}

function cycleDelayOutsideInterface(body: string, where: string): GraderResult | null {
  return /##/.test(body)
    ? fail("CYCLE_DELAY_OUTSIDE", `${where} uses ##, but the default clocking of pipe_if does not reach tb_top, so ## there does not compile (1800-2023 14.12). Wait with @(bus.cb), or call bus.wait_cycles(n).`)
    : null;
}

function gradeClockingDriver(code: string): GraderResult {
  const bench = benchCode(code);
  const send = findSubroutine(bench, "task", "send");
  if (!send) return fail("SEND_NOT_FOUND", "Keep the task send(data) and write its body.");
  if (ON_CLOCK_EDGE.test(send.body)) {
    return fail("SEND_WAITS_ON_CLOCK", "send waits on the clock itself. Wait on the clocking block event, @(bus.cb), of the block you drive: never on @(posedge clk) before touching a clockvar.");
  }
  if (/\bbus\s*\.\s*(?:in_vld|in_data)\s*<?=(?!=)/.test(send.body)) {
    return fail("RAW_DRIVE", "send writes bus.in_vld or bus.in_data directly. Drive the DUT's inputs only through the clocking block: bus.cb.in_vld <= 1'b1;");
  }
  if (/\bbus\s*\.\s*cb\s*\.\s*(?:in_vld|in_data)\s*=(?!=)/.test(send.body)) {
    return fail("BLOCKING_CLOCKVAR", "A synchronous drive is written with <=: clockvar <= expression is its only form (1800-2023 14.16).");
  }
  for (const signal of ["in_vld", "in_data"]) {
    if (!new RegExp(`\\bbus\\s*\\.\\s*cb\\s*\\.\\s*${signal}\\s*<=`).test(send.body)) return fail("SEND_MISSING_DRIVE", `send must drive ${signal} through cb: bus.cb.${signal} <= ...;`);
  }
  const push = /\bexp_q\s*\.\s*push_back\s*\(([^;]*)\)\s*;/.exec(send.body);
  if (!push) return fail("NO_EXPECTATION", "send must record what the DUT has to answer: exp_q.push_back(exp_t'{din: ..., dout: model_rotl(data), due: ...});");
  if (!/\bmodel_rotl\s*\(/.test(push[1])) return fail("MODEL_NOT_USED", "The expected result must come from model_rotl(data), the specification, not from the DUT.");
  if (!/\$time\b/.test(push[1])) {
    return fail("NO_DUE_TIME", "Record when the result must arrive: due: $time + SAMPLE_EDGES * CLK_PERIOD. A check of the value alone misses a result in the wrong cycle, which is how this bench's race shows up.");
  }
  const lastDrive = Math.max(send.body.search(/\bcb\s*\.\s*in_data\s*<=/), send.body.search(/\bcb\s*\.\s*in_vld\s*<=/));
  if (!WAIT_CB.test(send.body.slice(lastDrive))) {
    return fail("SEND_NO_WAIT", "After the drives, wait for the next clocking block event with @(bus.cb), so that the next send drives one cycle later.");
  }
  const sendDelay = cycleDelayOutsideInterface(send.body, "send");
  if (sendDelay) return sendDelay;

  const idle = findSubroutine(bench, "task", "idle");
  if (!idle) return fail("IDLE_NOT_FOUND", "Keep the task idle(n) and write its body.");
  if (ON_CLOCK_EDGE.test(idle.body)) return fail("IDLE_WAITS_ON_CLOCK", "idle must wait on @(bus.cb), not on the clock itself.");
  if (/\bbus\s*\.\s*in_vld\s*<?=(?!=)/.test(idle.body)) return fail("RAW_DRIVE", "idle writes bus.in_vld directly. Drive it through cb: bus.cb.in_vld <= 1'b0;");
  if (!/\bbus\s*\.\s*cb\s*\.\s*in_vld\s*<=\s*(?:1'b0|'0|0)\s*;/.test(idle.body)) return fail("IDLE_NO_DRIVE", "idle must drive in_vld low through cb: bus.cb.in_vld <= 1'b0;");
  const idleDelay = cycleDelayOutsideInterface(idle.body, "idle");
  if (idleDelay) return idleDelay;
  if (!(/\b(?:repeat|for|while)\b/.test(idle.body) && WAIT_CB.test(idle.body)) && !/\bbus\s*\.\s*wait_cycles\s*\(/.test(idle.body)) {
    return fail("IDLE_NO_CYCLES", "idle(n) must wait n clocking block events: repeat (n) @(bus.cb);");
  }
  return passed("Driver shape passed.");
}

function gradeClockingMonitor(code: string): GraderResult {
  const monitor = findSubroutine(benchCode(code), "task", "monitor");
  if (!monitor) return fail("MONITOR_NOT_FOUND", "Keep the task monitor() and write its body.");
  if (ON_CLOCK_EDGE.test(monitor.body)) {
    return fail(
      "MONITOR_WAITS_ON_CLOCK",
      "The monitor waits on the clock itself. A process woken by @(posedge clk) runs with the edge, before or after mon_cb stores its new samples, so a read of mon_cb there races (1800-2023 14.13). Wait on @(bus.mon_cb).",
    );
  }
  if (!WAIT_MON_CB.test(monitor.body)) return fail("MONITOR_NO_WAIT", "The monitor must wait for the clocking block event of the block it reads: forever begin @(bus.mon_cb); ... end");
  if (/\bbus\s*\.\s*cb\s*\./.test(monitor.body)) return fail("MONITOR_USES_CB", "The monitor reads only mon_cb. cb belongs to the driver.");
  const raw = /\bbus\s*\.\s*(rst_n|in_vld|in_data|out_vld|out_data)\b/.exec(monitor.body);
  if (raw) return fail("RAW_READ", `The monitor reads bus.${raw[1]} directly. Read the sample instead: bus.mon_cb.${raw[1]}, the value from just before the edge.`);
  if (!/\bmon_cb\s*\.\s*rst_n\b/.test(monitor.body)) return fail("CHECKS_DURING_RESET", "Skip samples taken in reset: if (bus.mon_cb.rst_n !== 1'b1) continue;");
  if (!/\$isunknown\s*\(\s*bus\s*\.\s*mon_cb\s*\.\s*out_vld\s*\)/.test(monitor.body)) {
    return fail("NO_X_CHECK", "Test $isunknown(bus.mon_cb.out_vld) before testing out_vld: an x on out_vld makes if (out_vld) skip the check silently.");
  }
  const pop = monitor.body.search(/\.\s*pop_front\s*\(/);
  if (pop < 0) return fail("NO_POP", "Take the oldest expectation with exp_q.pop_front() when out_vld is 1.");
  const guard = monitor.body.search(/\bexp_q\s*\.\s*size\s*\(\s*\)/);
  if (guard < 0 || guard > pop) return fail("NO_EMPTY_GUARD", "Test exp_q.size() before pop_front: a result nobody sent is a failure, and popping an empty queue returns a default value.");
  if (!/\$time\s*!==?\s*[\w.]+\s*\.\s*due\b|\b\w+\s*\.\s*due\s*!==?\s*\$time\b/.test(monitor.body)) {
    return fail(
      "NO_TIME_CHECK",
      "Compare the arrival time with the expectation's due time: if ($time != e.due) is a failure. Without it, a result one cycle late (BUG=2) or one cycle early (the race in step 7) still passes.",
    );
  }
  if (/\bout_data\s*!=(?!=)|!=(?!=)\s*bus\s*\.\s*mon_cb\s*\.\s*out_data\b/.test(monitor.body)) {
    return fail("NOT_CASE_INEQUALITY", "Compare out_data with !==, not !=. With != an x or z bit makes the condition x, and the if takes the else branch.");
  }
  if (!/\bout_data\s*!==|!==\s*bus\s*\.\s*mon_cb\s*\.\s*out_data\b/.test(monitor.body)) return fail("NO_COMPARE", "Compare bus.mon_cb.out_data with the expected value using !==.");
  if (!/\bfail_cnt\s*(?:\+\+|\+=)/.test(monitor.body) || !/\bpass_cnt\s*(?:\+\+|\+=)/.test(monitor.body)) {
    return fail("NO_COUNT", "Count every check: pass_cnt++ on a match, fail_cnt++ with an $error on every failure.");
  }
  if (!/\$error\b/.test(monitor.body)) return fail("NO_ERROR_MESSAGE", "Report each failure with $error, naming the input, the actual and the expected value or time.");
  return passed("Monitor shape passed.");
}

function gradeClockingVerdict(code: string, withStrings: string): GraderResult {
  const bench = benchCode(code);
  const report = findSubroutine(bench, "function", "report");
  const reportText = findSubroutine(benchCode(withStrings), "function", "report");
  if (!report || !reportText) return fail("REPORT_NOT_FOUND", "Keep the function report().");
  if (!/PASS=%0d FAIL=%0d/.test(reportText.body)) return fail("NO_SUMMARY", "report() must print exactly one line in the format PASS=%0d FAIL=%0d.");
  if (!/\bfail_cnt\s*\+=\s*exp_q\s*\.\s*size\s*\(\s*\)/.test(report.body) && !/\bfail_cnt\s*=\s*fail_cnt\s*\+\s*exp_q\s*\.\s*size/.test(report.body)) {
    return fail("LEFTOVERS_NOT_COUNTED", "Expectations still in exp_q are results that never arrived: add exp_q.size() to fail_cnt before printing.");
  }
  const bothZero = /\bpass_cnt\s*==\s*0\b/.test(report.body) && /\bfail_cnt\s*==\s*0\b/.test(report.body);
  if (!bothZero && !/\bpass_cnt\s*\+\s*fail_cnt\s*==\s*0\b/.test(report.body)) {
    return fail("VACUOUS_PASS", "A run that checked nothing must fail: if pass_cnt == 0 && fail_cnt == 0, count a failure. Otherwise PASS=0 FAIL=0 looks like a pass.");
  }

  const main = findMainBlock(bench);
  if (!main) return fail("MAIN_NOT_FOUND", "Keep the block initial begin : main ... end.");
  if (/\bcb\s*\.\s*rst_n\b/.test(bench)) return fail("RESET_THROUGH_CB", RESET_HINT);
  if (!/\bbus\s*\.\s*cb\s*\.\s*in_vld\s*<=\s*(?:1'b0|'0|0)\s*;/.test(main)) {
    return fail("NO_INITIAL_DRIVE", "Start main with bus.cb.in_vld <= 1'b0; so the DUT sees a known in_vld from the first edge. With no clocking event yet, it lands at 5 ns (1800-2023 14.16).");
  }
  if (!/#\s*\(?\s*[\w.]+\s*\)?\s*bus\s*\.\s*rst_n\s*=\s*(?:1'b1|'1|1)\s*;/.test(main) && !/#\s*\(?\s*[\w.]+\s*\)?\s*;\s*bus\s*\.\s*rst_n\s*=\s*(?:1'b1|'1|1)\s*;/.test(main)) {
    return fail("RESET_NOT_RELEASED", "Release reset directly and between edges, after a delay: #12 bus.rst_n = 1'b1;");
  }
  if (ON_CLOCK_EDGE.test(main)) return fail("MAIN_WAITS_ON_CLOCK", "main waits on the clock itself. Testbench code waits on @(bus.cb), the event of the block it drives.");
  const delay = cycleDelayOutsideInterface(main, "main");
  if (delay) return delay;
  const runCall = main.search(/\brun_test\s*\(/);
  if (runCall < 0) return fail("NO_TEST", "main must call run_test().");
  if (!WAIT_CB.test(main.slice(0, runCall))) return fail("NO_FIRST_EDGE", "Wait for the first edge after reset with @(bus.cb) before run_test(): send expects to be called right after a clocking block event.");
  if (!/\bbus\s*\.\s*wait_cycles\s*\(/.test(main.slice(runCall))) {
    return fail("NO_DRAIN", "After run_test(), drain: bus.wait_cycles(SAMPLE_EDGES + 2); lets the last result arrive and two quiet edges pass before the verdict.");
  }
  return checkWatchdog(main) ?? passed("Verdict and main shape passed.");
}

/**
 * constructs-1 (v2, "Race-Aware Interface Testbench with Clocking Blocks",
 * milestone M1): static structural checks of the learner's pipe_if and tb_top
 * against F4C's M1 bench, with comments ignored. They do not compile or
 * simulate anything; the README's simulator runs are the real check.
 */
const clockingGrader: LabGrader = {
  id: "sv-clocking-v1",
  version: "1",
  requiresSandbox: false,
  async grade(submission) {
    const withStrings = stripComments(submission.files.map((file) => file.content).join("\n"));
    const code = codeOnly(withStrings);
    switch (submission.stepId) {
      case "clocking-blocks":
        return gradeClockingBlocks(code);
      case "driver":
        return gradeClockingDriver(code);
      case "monitor":
        return gradeClockingMonitor(code);
      case "verdict":
        return gradeClockingVerdict(code, withStrings);
      default:
        return fail("UNKNOWN_STEP", `Step ${submission.stepId} is not graded automatically.`);
    }
  },
};

// ---------------------------------------------------------------------------
// uvm-mini-capstone (milestone M2): the same FIFO agent, reused passively
// ---------------------------------------------------------------------------

/** The body of `class <name> ... ;` up to its `endclass`, if declared (`typedef class` forward declarations are skipped). */
function findClass(code: string, name: string): string | null {
  const declarations = code.replace(/\btypedef\s+class\s+\w+\s*;/g, " ");
  const match = new RegExp(`\\bclass\\s+${escapeRegExp(name)}\\b[^;]*;([\\s\\S]*?)\\bendclass\\b`).exec(declarations);
  return match ? match[1] : null;
}

/** The text inside the parentheses that open at `open` (nesting counted), and the index just past the closing one. */
function balancedParens(text: string, open: number): { inner: string; end: number } | null {
  let depth = 0;
  for (let index = open; index < text.length; index += 1) {
    if (text[index] === "(") depth += 1;
    else if (text[index] === ")") {
      depth -= 1;
      if (depth === 0) return { inner: text.slice(open + 1, index), end: index + 1 };
    }
  }
  return null;
}

type AgentMode = "active" | "passive" | "implicit";

/**
 * What an `if` condition says about the agent's mode: "active" for
 * `get_is_active() == UVM_ACTIVE` (or `!= UVM_PASSIVE`), "passive" for the
 * opposite, "implicit" for a test of the mode that names neither value, and
 * null when the condition does not test the mode at all.
 */
function modeTest(condition: string, handleGuards: boolean): AgentMode | null {
  // After build_phase, a test that the driver or the sequencer exists holds
  // only in an active agent: the agent half of step 5 checks that they are
  // built only then. During build both handles are still null, so the test
  // says nothing about the mode there and counts only when `handleGuards`.
  if (handleGuards && /^\s*(?:(?:driver|sequencer)\s*(?:!==?\s*null)?|null\s*!==?\s*(?:driver|sequencer))\s*$/.test(condition)) return "active";
  if (!/is_active/.test(condition)) return null;
  // (?<![!=]) keeps "==" and "===" from matching inside "!=" or "!==".
  if (/(?<![!=])===?\s*UVM_ACTIVE\b|\bUVM_ACTIVE\s*===?|!==?\s*UVM_PASSIVE\b|\bUVM_PASSIVE\s*!==?/.test(condition)) return "active";
  if (/(?<![!=])===?\s*UVM_PASSIVE\b|\bUVM_PASSIVE\s*===?|!==?\s*UVM_ACTIVE\b|\bUVM_ACTIVE\s*!==?/.test(condition)) return "passive";
  return "implicit";
}

interface ModeRegion {
  mode: AgentMode;
  start: number;
  end: number;
}

/**
 * The stretches of `body` that run in one mode only: the branches of every
 * `if` that tests get_is_active() (its else branch runs in the other mode),
 * and the rest of a routine after `if (... == UVM_PASSIVE) return;`. With
 * `handleGuards`, an `if` on the driver or sequencer handle counts as an
 * active test too; use that only for code that runs after build_phase.
 */
function modeRegions(body: string, handleGuards = false): ModeRegion[] {
  const regions: ModeRegion[] = [];
  const ifs = /\bif\s*\(/g;
  for (let match = ifs.exec(body); match; match = ifs.exec(body)) {
    const condition = balancedParens(body, match.index + match[0].length - 1);
    if (!condition) continue;
    const mode = modeTest(condition.inner, handleGuards);
    if (!mode) continue;
    const thenText = takeStatement(body.slice(condition.end));
    const thenEnd = condition.end + thenText.length;
    regions.push({ mode, start: condition.end, end: thenEnd });
    const elseKeyword = /^\s*else\b/.exec(body.slice(thenEnd));
    if (elseKeyword) {
      const elseStart = thenEnd + elseKeyword[0].length;
      const opposite: AgentMode = mode === "active" ? "passive" : mode === "passive" ? "active" : "implicit";
      regions.push({ mode: opposite, start: elseStart, end: elseStart + takeStatement(body.slice(elseStart)).length });
    } else if (mode === "passive" && /^\s*(?:begin\s*)?return\s*;/.test(thenText)) {
      const routineEnd = body.slice(thenEnd).search(/\bend(?:function|task)\b/);
      regions.push({ mode: "active", start: thenEnd, end: routineEnd < 0 ? body.length : thenEnd + routineEnd });
    }
  }
  return regions;
}

/** The mode in which the code at `index` runs: that of the innermost mode test around it, or "always". */
function modeAt(regions: readonly ModeRegion[], index: number): AgentMode | "always" {
  const around = regions.filter((region) => region.start <= index && index < region.end);
  if (around.length === 0) return "always";
  return around.reduce((inner, region) => (region.start >= inner.start ? region : inner)).mode;
}

/** The mode of every match of `pattern` (a global RegExp) in `body`. */
function modesOf(body: string, regions: readonly ModeRegion[], pattern: RegExp): Array<AgentMode | "always"> {
  return [...body.matchAll(pattern)].map((match) => modeAt(regions, match.index ?? 0));
}

const CREATES_DRIVER = /\bfifo_driver\s*::\s*type_id\s*::\s*create\s*\(|\bdriver\s*=\s*new\s*\(/g;
const CREATES_SEQUENCER =
  /\bfifo_sequencer\s*::\s*type_id\s*::\s*create\s*\(|\buvm_sequencer\s*#\s*\(\s*fifo_txn\s*\)\s*::\s*type_id\s*::\s*create\s*\(|\bsequencer\s*=\s*new\s*\(/g;
const CREATES_MONITOR = /\bfifo_monitor\s*::\s*type_id\s*::\s*create\s*\(|\bmonitor\s*=\s*new\s*\(/g;
const CONNECTS_SEQ_ITEM = /\bseq_item_port\s*\.\s*connect\s*\(/g;
const PROMOTES_MONITOR_AP = /\bmonitor\s*\.\s*ap\s*\.\s*connect\s*\(/g;

const IMPLICIT_MODE_HINT =
  "Compare the mode with a named value: if (get_is_active() == UVM_ACTIVE). IEEE 1800.2-2020 F.2.1.7 names UVM_ACTIVE and UVM_PASSIVE but gives no numbers, so if (get_is_active()) relies on one library's encoding.";

/**
 * The agent half of step 5: fifo_agent, as the learner wrote it in
 * testbench.sv, must build its monitor in both modes and its driver and
 * sequencer only when active. Null when it does.
 */
function checkAgentModes(code: string): GraderResult | null {
  const agent = findClass(code, "fifo_agent");
  if (!agent) return fail("AGENT_NOT_FOUND", "Keep class fifo_agent in testbench.sv: the passive bench reuses it unchanged.");
  const build = findSubroutine(agent, "function", "build_phase");
  if (!build) return fail("AGENT_BUILD_NOT_FOUND", "fifo_agent needs its build_phase: the monitor always, the sequencer and driver only when active.");
  const superCall = build.body.search(/\bsuper\s*\.\s*build_phase\s*\(/);
  const firstModeTest = build.body.search(/is_active/);
  if (superCall < 0 || (firstModeTest >= 0 && firstModeTest < superCall)) {
    return fail(
      "NO_SUPER_BUILD",
      "Call super.build_phase(phase) first in fifo_agent's build_phase. In the reference implementation, uvm_agent's own build_phase is where the is_active setting from uvm_config_db is read. Without it, get_is_active() returns UVM_ACTIVE, and the passive agent builds a driver and a sequencer anyway.",
    );
  }

  const regions = modeRegions(agent);
  const drivers = modesOf(agent, regions, CREATES_DRIVER);
  const sequencers = modesOf(agent, regions, CREATES_SEQUENCER);
  const monitors = modesOf(agent, regions, CREATES_MONITOR);
  // The seq_item connect runs in connect_phase, after build, where a null
  // driver or sequencer handle does mean a passive agent.
  const connects = modesOf(agent, modeRegions(agent, true), CONNECTS_SEQ_ITEM);
  const promotions = modesOf(agent, regions, PROMOTES_MONITOR_AP);
  if ([...drivers, ...sequencers, ...monitors, ...connects, ...promotions].includes("implicit")) {
    return fail("IMPLICIT_ACTIVE_TEST", IMPLICIT_MODE_HINT);
  }

  if (monitors.length === 0) return fail("MONITOR_NOT_BUILT", "fifo_agent must create its monitor: monitor = fifo_monitor::type_id::create(\"monitor\", this);");
  if (!monitors.some((mode) => mode === "always" || mode === "passive")) {
    return fail("MONITOR_ONLY_WHEN_ACTIVE", "Create the monitor outside the get_is_active() guard. A passive agent is its monitor: it must be built in both modes.");
  }
  for (const [part, modes] of [["driver", drivers], ["sequencer", sequencers]] as const) {
    const prefix = part === "driver" ? "DRIVER" : "SEQUENCER";
    if (modes.length === 0) {
      return fail(`${prefix}_NOT_BUILT`, `fifo_agent must still create its ${part} when active, inside if (get_is_active() == UVM_ACTIVE): the same class serves the active bench and the passive one.`);
    }
    if (modes.some((mode) => mode !== "active")) {
      return fail(
        `${prefix}_BUILT_WHEN_PASSIVE`,
        `fifo_agent creates its ${part} outside if (get_is_active() == UVM_ACTIVE), so a passive agent builds one too. A passive agent builds only its monitor: a driver there would fight the RTL that already drives the bus.`,
      );
    }
  }
  if (connects.length === 0) {
    return fail("NO_SEQ_ITEM_CONNECT", "When active, connect driver.seq_item_port to sequencer.seq_item_export in connect_phase, or the driver never gets an item.");
  }
  if (connects.some((mode) => mode !== "active")) {
    return fail(
      "CONNECT_NOT_GUARDED",
      "Guard driver.seq_item_port.connect(...) with if (get_is_active() == UVM_ACTIVE) as well. In a passive agent driver is null, so the connect dereferences a null handle and the run stops in connect_phase.",
    );
  }
  if (promotions.length === 0) return fail("AP_NOT_PROMOTED", "Promote the monitor's port in connect_phase: monitor.ap.connect(ap); the env connects only to the agent's ap.");
  if (!promotions.some((mode) => mode === "always" || mode === "passive")) {
    return fail("AP_ONLY_WHEN_ACTIVE", "Connect monitor.ap to ap outside the get_is_active() guard. Otherwise a passive agent's ap carries nothing, and the scoreboard reports SCB_NO_TRAFFIC.");
  }
  return null;
}

/** fifo_if's push, pop and din must be nets, so that the RTL of the passive bench can drive them. Null when they are. */
function checkBusNets(code: string): GraderResult | null {
  const iface = /\binterface\s+fifo_if\b[\s\S]*?\bendinterface\b/.exec(code)?.[0];
  if (!iface) return null;
  const declarations = iface.replace(/\bclocking\b[\s\S]*?\bendclocking\b/g, " ");
  const variable = ["push", "pop", "din"].find((name) =>
    new RegExp(`;\\s*(?:var\\s+)?(?:logic|bit|reg)\\b[^;]*\\b${name}\\b`).test(declarations),
  );
  if (!variable) return null;
  return fail(
    "BUS_VARIABLES_NOT_NETS",
    `In fifo_if, declare push, pop and din as nets (wire), as the starter now does; ${variable} is a variable. In the passive bench an RTL block drives them through ports while driver_cb still lists them as outputs. A variable can be written by one port or by procedural code, not both (IEEE 1800-2023 6.5), and a clocking block drive is procedural. A net can have several drivers, and a clocking block output to a net stays at z until it is driven (14.16).`,
  );
}

/** A uvm_config_db path as a RegExp: `*` matches any text and `?` one character. Null for a /regular expression/ path. */
function globToRegExp(glob: string): RegExp | null {
  if (/^\/.*\/$/.test(glob)) return null;
  return new RegExp(`^${glob.split("").map((char) => (char === "*" ? ".*" : char === "?" ? "." : escapeRegExp(char))).join("")}$`);
}

/** The passive bench half of step 5, read from passive_testbench.sv. Null when it is all there. */
function checkPassiveBench(code: string, withStrings: string): GraderResult | null {
  const copied = /\bclass\s+(\w+)\s+extends\s+uvm_(?:agent|driver|monitor|sequencer)\b/.exec(code);
  if (copied) {
    return fail(
      "AGENT_COPIED",
      `passive_testbench.sv declares its own ${copied[1]}. Reuse fifo_agent from testbench.sv, unchanged: M2 is one agent class, active in one bench and passive in another, changed only through its configuration.`,
    );
  }
  const env = findClass(code, "fifo_passive_env");
  const envText = findClass(withStrings, "fifo_passive_env");
  if (!env || !envText) return fail("ENV_NOT_FOUND", "Keep class fifo_passive_env in passive_testbench.sv.");
  if (!/\bfifo_agent\s*::\s*type_id\s*::\s*create\s*\(/.test(env)) {
    return fail("AGENT_NOT_REUSED", "fifo_passive_env must create the same agent class: agent = fifo_agent::type_id::create(\"agent\", this);");
  }
  if (!/\.\s*ap\s*\.\s*connect\s*\(\s*\w+\s*\.\s*observed_export\s*\)/.test(env)) {
    return fail("AP_NOT_CONNECTED", "Connect agent.ap to scoreboard.observed_export in fifo_passive_env's connect_phase, so the scoreboard checks what the passive monitor sees.");
  }

  const test = findClass(code, "fifo_passive_test");
  const testText = findClass(withStrings, "fifo_passive_test");
  if (!test || !testText) return fail("TEST_NOT_FOUND", "Keep class fifo_passive_test in passive_testbench.sv.");
  const setting = /::\s*set\s*\(\s*([^,]*?)\s*,\s*"([^"]*)"\s*,\s*"is_active"\s*,\s*UVM_PASSIVE\s*\)/.exec(testText);
  if (!setting) {
    return fail(
      "NOT_PASSIVE",
      "In fifo_passive_test's build_phase, make the agent passive: uvm_config_db#(uvm_active_passive_enum)::set(this, \"env.agent\", \"is_active\", UVM_PASSIVE); It is the only setting that changes from the active bench.",
    );
  }
  const envName = /\bfifo_passive_env\s*::\s*type_id\s*::\s*create\s*\(\s*"([^"]*)"/.exec(testText)?.[1];
  const agentName = /\bfifo_agent\s*::\s*type_id\s*::\s*create\s*\(\s*"([^"]*)"/.exec(envText)?.[1];
  const context = setting[1];
  const pattern = globToRegExp(setting[2]);
  if (envName !== undefined && agentName !== undefined && pattern && /^(?:this|null)$/.test(context)) {
    const target = context === "this" ? `${envName}.${agentName}` : `uvm_test_top.${envName}.${agentName}`;
    if (!pattern.test(target)) {
      return fail(
        "PASSIVE_PATH_MISMATCH",
        `The is_active setting targets "${setting[2]}" from ${context}, but the agent is ${context === "this" ? `"${target}" below the test` : `"${target}"`}. A setting that names no component is simply never read, so the agent stays active and builds its driver (IEEE 1800.2-2020 C.4.2.2.1).`,
      );
    }
  }

  if (/\.\s*start\s*\(/.test(code)) {
    return fail("STARTS_SEQUENCE", "Start no sequence in the passive bench: a passive agent has no sequencer, so env.agent.sequencer is null. The RTL is the stimulus; the test only watches it.");
  }
  // Only an assignment to a driver_cb signal drives; waiting on @(vif.driver_cb) does not.
  if (/\bdriver_cb\s*\.\s*\w+(?:\s*\[[^\]]*\])*\s*<?=(?!=)/.test(code)) {
    return fail("DRIVES_DRIVER_CB", "Nothing in the passive bench drives through driver_cb: the RTL traffic generator drives push, pop and din.");
  }
  if (!/\bprint_topology\s*\(/.test(test)) {
    return fail("NO_TOPOLOGY", "Print the topology at the end of elaboration, uvm_root::get().print_topology(), and check that the agent shows a monitor and no sequencer or driver.");
  }
  const run = findSubroutine(test, "task", "run_phase");
  if (!run || !/\braise_objection\s*\(/.test(run.body) || !/\bdrop_objection\s*\(/.test(run.body)) {
    return fail("NO_OBJECTION", "In run_phase, raise an objection, wait until the RTL's traffic is over (the bus idle again after the first request), then drop it. Without one the run ends at time 0 and nothing is checked.");
  }
  return null;
}

const PASSIVE_BENCH_PATH = /(?:^|\/)passive_testbench\.sv$/;

/**
 * uvm-mini-capstone (v2, "Mini UVM FIFO Environment Capstone", milestone M2):
 * step 5 reuses the learner's fifo_agent as a passive agent in a second
 * bench. Static structural checks of testbench.sv's agent and of
 * passive_testbench.sv, with comments ignored. They do not compile or
 * simulate anything; the README's simulator run is the real check.
 */
const capstoneGrader: LabGrader = {
  id: "uvm-capstone-v1",
  version: "1",
  requiresSandbox: false,
  async grade(submission) {
    if (submission.stepId !== "5") return fail("UNKNOWN_STEP", `Step ${submission.stepId} is not graded automatically.`);
    const passive = submission.files.find((file) => PASSIVE_BENCH_PATH.test(file.path));
    const agentSource = stripComments(submission.files.filter((file) => file !== passive).map((file) => file.content).join("\n"));
    const agentCode = codeOnly(agentSource);
    const agentProblem = checkAgentModes(agentCode) ?? checkBusNets(agentCode);
    if (agentProblem) return agentProblem;
    if (!passive) return fail("PASSIVE_BENCH_NOT_FOUND", "Submit passive_testbench.sv, the second bench, with testbench.sv.");
    const passiveText = stripComments(passive.content);
    return checkPassiveBench(codeOnly(passiveText), passiveText) ?? passed("Passive reuse shape passed: the agent builds only its monitor when passive.");
  },
};

class LabGraderRegistry {
  private readonly graders = new Map<string, LabGrader>();

  register(grader: LabGrader): void {
    if (this.graders.has(grader.id)) throw new Error(`Duplicate lab grader: ${grader.id}`);
    this.graders.set(grader.id, grader);
  }

  get(id: string): LabGrader | undefined {
    return this.graders.get(id);
  }

  has(id: string): boolean {
    return this.graders.has(id);
  }
}

export const graderRegistry = new LabGraderRegistry();
graderRegistry.register(basicsGrader);
graderRegistry.register(basicsTaskGrader);
graderRegistry.register(selfCheckGrader);
graderRegistry.register(clockingGrader);
graderRegistry.register(capstoneGrader);
