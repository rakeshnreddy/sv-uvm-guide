import { beforeEach, describe, expect, it } from "vitest";

import { createAccountLabProgressStore, createBrowserLabProgressStore } from "@/lib/lab-progress-store";
import { __resetRecordsForTests, __resetStorageForTests, labProgressRecords } from "@/lib/learner-store";
import { mergeLabProgress, parseLabProgressRecord, type LabProgressRecord } from "@/lib/learner-store/repositories/labs";
import type { LabPolicyInput } from "@/types/lab";

const NOW = 1_700_000_000_000;
const policy: LabPolicyInput = {
  id: "demo",
  version: "2",
  steps: [
    { id: "one", version: "1", completion: "self_attested", logRuns: ["clean"] },
    { id: "two", version: "1", completion: "self_attested", logRuns: ["bug-1", "bug-2"] },
    { id: "three", version: "1", completion: "self_attested" },
  ],
  editablePaths: ["a.sv"],
};
const stored = () => labProgressRecords.get("demo@2");
/** A record as the site wrote it before log checks. */
const oldRecord: LabProgressRecord = {
  labId: "demo",
  labVersion: "2",
  currentStepId: "three",
  completedSteps: ["one", "two"],
  stepEvidence: {
    one: { kind: "self_attested", stepVersion: "1", recordedAt: 1 },
    two: { kind: "self_attested", stepVersion: "1", recordedAt: 2 },
  },
  fileBuffers: { "a.sv": "mine" },
  status: "in_progress",
  startedAt: 1,
  updatedAt: 2,
};

beforeEach(() => {
  window.localStorage.clear();
  __resetStorageForTests();
  __resetRecordsForTests();
});

describe("recordLogRun in this browser", () => {
  it("completes a one-run step and keeps what completed it", async () => {
    const store = createBrowserLabProgressStore(policy, { now: () => NOW });
    const result = await store.recordLogRun("one", "clean");
    expect(result).toMatchObject({ ok: true, stepCompleted: true, progress: { completedSteps: ["one"], currentStepId: "two" } });
    expect(stored()?.stepEvidence.one).toEqual({ kind: "log_checked", runs: ["clean"], stepVersion: "1", recordedAt: NOW });
  });

  it("keeps a partly checked step across a reload and completes it with the last run", async () => {
    const first = createBrowserLabProgressStore(policy, { now: () => NOW });
    await first.recordLogRun("one", "clean");
    expect(await first.recordLogRun("two", "bug-2")).toMatchObject({ ok: true, stepCompleted: false, progress: { currentStepId: "two" } });

    const second = createBrowserLabProgressStore(policy, { now: () => NOW + 5 });
    const { progress } = await second.load();
    expect(progress.completedSteps).toEqual(["one"]);
    expect(progress.logChecks).toEqual({ one: ["clean"], two: ["bug-2"] });
    expect(await second.recordLogRun("two", "bug-1")).toMatchObject({ ok: true, stepCompleted: true });
    expect(stored()?.stepEvidence.two).toMatchObject({ kind: "log_checked", runs: ["bug-1", "bug-2"] });
  });

  it("still lets the learner mark the step complete without a log", async () => {
    const store = createBrowserLabProgressStore(policy, { now: () => NOW });
    expect(await store.completeSelfAttestedStep("one")).toMatchObject({ ok: true });
    expect(stored()?.stepEvidence.one).toMatchObject({ kind: "self_attested" });
  });

  it("refuses a locked step, an unknown run and a step without a log check, and writes nothing", async () => {
    const store = createBrowserLabProgressStore(policy);
    expect(await store.recordLogRun("two", "bug-1")).toEqual({ ok: false, code: "LAB_PREVIOUS_STEP_INCOMPLETE" });
    expect(await store.recordLogRun("one", "nope")).toEqual({ ok: false, code: "LAB_COMPLETION_POLICY_MISMATCH" });
    expect(await store.recordLogRun("three", "clean")).toEqual({ ok: false, code: "LAB_COMPLETION_POLICY_MISMATCH" });
    expect(stored()).toBeNull();
  });

  it("loads a record saved before log checks, and adds evidence without moving the learner or the files", async () => {
    window.localStorage.setItem(labProgressRecords.keyFor("demo@2"), JSON.stringify({ v: 1, data: oldRecord }));
    const store = createBrowserLabProgressStore(policy, { now: () => NOW });
    const { progress } = await store.load();
    expect(progress.completedSteps).toEqual(["one", "two"]);
    expect(progress).not.toHaveProperty("logChecks");

    expect(await store.recordLogRun("one", "clean")).toMatchObject({ ok: true, stepCompleted: false, progress: { currentStepId: "three" } });
    expect(stored()).toMatchObject({ currentStepId: "three", fileBuffers: { "a.sv": "mine" }, stepEvidence: { one: { kind: "log_checked" } } });
  });
});

describe("the stored record", () => {
  it("drops malformed log runs and keeps the rest", () => {
    const parsed = parseLabProgressRecord({ ...oldRecord, logChecks: { one: ["clean", 3], two: [], three: "x" } });
    expect(parsed?.logChecks).toEqual({ one: ["clean"] });
    expect(parseLabProgressRecord(oldRecord)).not.toHaveProperty("logChecks");
  });

  it("merges the runs of two browsers, and a checked log outranks a later own mark", () => {
    const checked: LabProgressRecord = {
      ...oldRecord,
      stepEvidence: { ...oldRecord.stepEvidence, one: { kind: "log_checked", runs: ["clean"], stepVersion: "1", recordedAt: 1 } },
      logChecks: { one: ["clean"], two: ["bug-1"] },
    };
    const other: LabProgressRecord = {
      ...oldRecord,
      stepEvidence: { ...oldRecord.stepEvidence, one: { kind: "self_attested", stepVersion: "1", recordedAt: 9 } },
      logChecks: { two: ["bug-2"] },
    };
    const merged = mergeLabProgress(checked, other);
    expect(merged.logChecks).toEqual({ one: ["clean"], two: ["bug-1", "bug-2"] });
    expect(merged.stepEvidence.one.kind).toBe("log_checked");
    expect(mergeLabProgress(oldRecord, oldRecord)).not.toHaveProperty("logChecks");
  });
});

describe("recordLogRun on an account", () => {
  it("stores the step as self-attested once every run passed", async () => {
    const posts: unknown[] = [];
    const store = createAccountLabProgressStore(policy, async (_url, init) => {
      posts.push(JSON.parse(String(init?.body)));
      return new Response(JSON.stringify({ currentStepId: "three", completedSteps: ["one", "two"], fileBuffers: {} }), { status: 200 });
    });
    expect(await store.recordLogRun("two", "bug-1")).toMatchObject({ ok: true, progress: null, stepCompleted: false });
    expect(posts).toEqual([]);
    expect(await store.recordLogRun("two", "bug-2")).toMatchObject({ ok: true, stepCompleted: true });
    expect(posts).toEqual([{ labVersion: "2", stepId: "two", stepVersion: "1", completion: "self_attested" }]);
  });

  it("forgets the runs that passed before a reset", async () => {
    const methods: unknown[] = [];
    const store = createAccountLabProgressStore(policy, async (_url, init) => {
      methods.push(init?.method);
      return new Response(JSON.stringify({ currentStepId: "one", completedSteps: [], fileBuffers: {} }), { status: 200 });
    });
    await store.recordLogRun("two", "bug-1");
    expect(await store.reset()).toBe("saved");
    expect(await store.recordLogRun("two", "bug-2")).toMatchObject({ ok: true, stepCompleted: false });
    expect(methods).toEqual(["PATCH"]);
  });
});
