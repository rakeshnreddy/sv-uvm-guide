import fs from "node:fs";
import path from "node:path";

import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import LabClientPage from "@/app/(learning)/practice/lab/[labId]/LabClientPage";
import { LOG_CHECK_NOTE } from "@/app/(learning)/practice/lab/[labId]/LabLogCheck";
import { labManifestSchema } from "@/lib/lab-manifest";
import { toLabPolicyInput } from "@/lib/lab-progress-policy";
import { toLearnerLabDto } from "@/lib/lab-registry";
import { __resetRecordsForTests, __resetStorageForTests, labProgressRecords } from "@/lib/learner-store";

vi.mock("@/components/ui/CodeEditor", () => ({ CodeEditor: () => null }));

const root = process.cwd();
// Read from lab.json, not from the generated registry.
const lab = {
  ...labManifestSchema.parse(JSON.parse(fs.readFileSync(path.join(root, "content/curriculum/labs/fifo/lab.json"), "utf8"))),
  assetLocation: "content/curriculum/labs/fifo",
};
const log = (name: string) => fs.readFileSync(path.join(root, "tests/fixtures/lab-logs/fifo-1", `${name}.log`), "utf8");
const recordId = `${lab.id}@${lab.version}`;

async function open(completed: string[] = []) {
  if (completed.length > 0) {
    labProgressRecords.set(recordId, {
      labId: lab.id,
      labVersion: lab.version,
      currentStepId: lab.steps[completed.length].id,
      completedSteps: completed,
      stepEvidence: {},
      fileBuffers: {},
      status: "in_progress",
      startedAt: 1,
      updatedAt: 1,
    });
  }
  render(
    <LabClientPage
      lab={toLearnerLabDto(lab)}
      policy={toLabPolicyInput(lab)}
      files={[]}
      solutions={[]}
      backLink={{ href: "/practice#labs", label: "Back to the Practice hub" }}
      lessons={[]}
      prerequisites={{ items: [], doAfter: undefined }}
    />,
  );
  await waitFor(() => expect(screen.getByRole("button", { name: /^Mark (step|lab)/ })).toBeEnabled());
}

const box = () => screen.getByRole("textbox", { name: "Log of the run, from the first line to the last" });
async function paste(text: string) {
  fireEvent.change(box(), { target: { value: text } });
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "Check log" }));
  });
  return screen.getByTestId("lab-check-result");
}
const stepIds = lab.steps.map((step) => step.id);

beforeEach(() => {
  cleanup();
  window.localStorage.clear();
  __resetStorageForTests();
  __resetRecordsForTests();
});

describe("the log check on a lab page", () => {
  it("says what the check is, and completes the step on a good log", async () => {
    await open();
    expect(screen.getByText(LOG_CHECK_NOTE)).toBeInTheDocument();
    expect(LOG_CHECK_NOTE).toContain("not proof");
    expect(screen.queryByRole("radio")).not.toBeInTheDocument();

    const result = await paste(log("run-starter.starter"));
    expect(result).toHaveAttribute("role", "status");
    expect(result).toHaveTextContent("Log check passed");
    expect(result).toHaveTextContent("Step completed. Continue when ready.");
    expect(within(result).getByRole("list", { name: "Lines found in your log" })).toHaveTextContent("PASS=0 FAIL=2");
    expect(labProgressRecords.get(recordId)).toMatchObject({
      completedSteps: ["run-starter"],
      currentStepId: "transactions",
      stepEvidence: { "run-starter": { kind: "log_checked", runs: ["starter"] } },
    });
    // The next step has no log check; the pasted log itself is not stored.
    expect(screen.queryByTestId("lab-log-check")).not.toBeInTheDocument();
    expect(JSON.stringify(labProgressRecords.get(recordId))).not.toContain("cycles of stimulus");
  });

  it("explains a bad log, keeps the paste and leaves the step open", async () => {
    await open();
    const result = await paste(log("regression.all"));
    expect(result).toHaveTextContent("Log check failed");
    expect(result).toHaveTextContent("Your log has PASS=155 FAIL=0.");
    expect(box()).toHaveValue(log("regression.all").replace(/\r\n/g, "\n"));
    expect(labProgressRecords.get(recordId)?.completedSteps ?? []).toEqual([]);
  });

  it("walks through the runs of a mutant step, and completes the lab with the last one", async () => {
    await open(stepIds.slice(0, -1));
    expect(screen.getAllByRole("radio")).toHaveLength(4);
    expect(screen.getByRole("group", { name: "Which run is this log from? 0 of 4 checked." })).toBeInTheDocument();

    const wrongRun = await paste(log("prove-it-fails.bug-2"));
    expect(wrongRun).toHaveTextContent("It matches another run of this step: DUT bug 2");
    fireEvent.click(screen.getByRole("radio", { name: /DUT bug 2/ }));
    await paste(log("prove-it-fails.bug-2"));
    expect(screen.getByRole("group", { name: /1 of 4 checked/ })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /DUT bug 2.*\(log checked\)/ })).not.toBeChecked();
    expect(screen.getByRole("radio", { name: /DUT bug 1/ })).toBeChecked();
    expect(box()).toHaveValue("");

    await paste(log("prove-it-fails.bug-1"));
    await paste(log("prove-it-fails.one-object"));
    const last = await paste(log("prove-it-fails.blueprint"));
    expect(last).toHaveTextContent("Lab completed.");
    expect(labProgressRecords.get(recordId)?.status).toBe("completed");
  });

  it("still lets the learner mark the step complete without a log", async () => {
    await open();
    expect(screen.getByText(/Without a log you can still mark it complete yourself/)).toBeInTheDocument();
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Mark step complete & continue" }));
    });
    expect(labProgressRecords.get(recordId)?.stepEvidence["run-starter"]).toMatchObject({ kind: "self_attested" });
  });

  it("shows no log check on a step without one", async () => {
    await open(["run-starter"]);
    expect(screen.queryByTestId("lab-log-check")).not.toBeInTheDocument();
  });
});
