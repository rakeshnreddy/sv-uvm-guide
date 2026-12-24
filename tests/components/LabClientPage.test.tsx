import fs from "node:fs";
import path from "node:path";

import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import LabPage from "@/app/(learning)/practice/lab/[labId]/page";
import LabClientPage, { LOAD_ERROR_MESSAGE } from "@/app/(learning)/practice/lab/[labId]/LabClientPage";
import { findRunSectionHeading, labWorkspaceEntries } from "@/app/(learning)/practice/lab/[labId]/LabRunLocally";
import { LAB_AUTOSAVE_DELAY_MS } from "@/app/(learning)/practice/lab/[labId]/useLabWorkspace";
import {
  __resetRecordsForTests,
  __resetStorageForTests,
  LAB_FILE_MAX_CHARS,
  labProgressRecords,
} from "@/lib/learner-store";
import { getLabById } from "@/lib/lab-registry";
import { SUBMISSION_FILE_MAX_CHARS } from "@/lib/lab-progress-policy";
import { labErrorMessage } from "@/lib/lab-progress-store";
import { EDITOR_FALLBACK_NOTE } from "@/components/ui/CodeEditor";

const mocks = vi.hoisted(() => ({
  simulation: false,
  /** When true, the Monaco loader rejects (CDN blocked or offline) and Monaco never mounts. */
  monacoBlocked: false,
  target: "local" as "local" | "server",
}));

// next/dynamic resolves its loader through React.lazy, so Monaco and the simulation panel load as they would in the app.
vi.mock("next/dynamic", async () => {
  const ReactModule = await import("react");
  return {
    default: (loader: () => Promise<unknown>) => {
      const Lazy = ReactModule.lazy(async () => {
        const loaded = (await loader()) as React.ComponentType<Record<string, unknown>> | { default: React.ComponentType<Record<string, unknown>> };
        return { default: typeof loaded === "function" ? loaded : loaded.default };
      });
      return function DynamicComponent(props: Record<string, unknown>) {
        return ReactModule.createElement(ReactModule.Suspense, { fallback: null }, ReactModule.createElement(Lazy, props));
      };
    },
  };
});

// Monaco as a textarea with the editor's accessible name; it mounts unless the loader is blocked.
vi.mock("@monaco-editor/react", async () => {
  const ReactModule = await import("react");
  function MockMonaco({ value, onChange, onMount, loading, options }: {
    value: string;
    onChange?: (value: string | undefined) => void;
    onMount?: (editor: unknown, monaco: unknown) => void;
    loading?: React.ReactNode;
    options?: { readOnly?: boolean; ariaLabel?: string };
  }) {
    ReactModule.useEffect(() => {
      if (!mocks.monacoBlocked) onMount?.({ focus: () => undefined }, {});
      // eslint-disable-next-line react-hooks/exhaustive-deps -- mounts once, as Monaco does
    }, []);
    if (mocks.monacoBlocked) return ReactModule.createElement("div", null, loading);
    return ReactModule.createElement("textarea", {
      "data-editor-kind": "monaco",
      "aria-label": options?.ariaLabel ?? "Code editor",
      value,
      readOnly: options?.readOnly,
      onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => onChange?.(event.target.value),
    });
  }
  return {
    default: MockMonaco,
    loader: {
      init: () => (mocks.monacoBlocked ? Promise.reject(new Error("blocked")) : Promise.resolve({})),
    },
  };
});

vi.mock("@/components/ui/CodeExecutionEnvironment", async () => {
  const ReactModule = await import("react");
  return {
    CodeExecutionEnvironment: () => ReactModule.createElement("div", { "data-testid": "simulation-panel" }, "Simulation panel"),
  };
});

vi.mock("@/lib/persistence/target", () => ({
  useAccountSession: () => ({ status: "disabled", userId: null }),
  usePersistenceTarget: () => ({ target: mocks.target, ready: true }),
  useServerFeature: (feature: string) => (feature === "simulation" ? mocks.simulation : false),
}));

type LabProps = React.ComponentProps<typeof LabClientPage>;

const originalStorage = window.localStorage;
const basicsDir = path.join(process.cwd(), getLabById("basics-1")!.assetLocation);
const SOLUTION_TB = fs.readFileSync(path.join(basicsDir, "solution/tb_counter_refactored.sv"), "utf8");
const labKey = (labId: string, version: string) => labProgressRecords.keyFor(`${labId}@${version}`);

/** The props the lab page passes to LabClientPage (the page wraps it with the breadcrumb trail and the practice pager). */
async function propsFor(labId: string): Promise<LabProps> {
  const page = (await LabPage({ params: { labId } })) as React.ReactElement<{ children?: React.ReactNode }>;
  const client = React.Children.toArray(page.props.children).find(
    (child): child is React.ReactElement<LabProps> => React.isValidElement(child) && child.type === LabClientPage,
  );
  if (!client) throw new Error(`The lab page for ${labId} renders no LabClientPage`);
  return client.props;
}

async function renderLab(labId: string) {
  const props = await propsFor(labId);
  const view = render(<LabClientPage {...props} />);
  // Loaded once the first step's action is enabled.
  await waitFor(() => {
    const action = screen.getAllByRole("button").find((button) =>
      /^(Mark step complete & continue|Mark lab complete|Check solution)$/.test(button.textContent ?? ""),
    );
    expect(action).toBeDefined();
    expect(action).toBeEnabled();
  });
  return { props, ...view };
}

function wait(ms: number) {
  return act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));
}

async function click(button: HTMLElement) {
  await act(async () => {
    fireEvent.click(button);
  });
}

async function editor(name: string | RegExp) {
  return (await screen.findByRole("textbox", { name })) as HTMLTextAreaElement;
}

function storedRecord(labId: string, version: string) {
  const raw = window.localStorage.getItem(labKey(labId, version));
  return raw ? JSON.parse(raw).data : null;
}

function throwingStorage(error: () => Error): Storage {
  return {
    get length(): number {
      throw error();
    },
    clear: () => {
      throw error();
    },
    key: () => {
      throw error();
    },
    getItem: () => {
      throw error();
    },
    setItem: () => {
      throw error();
    },
    removeItem: () => {
      throw error();
    },
  };
}

function useStorage(storage: Storage) {
  Object.defineProperty(window, "localStorage", { value: storage, configurable: true, writable: true });
  __resetStorageForTests();
}

describe("LabClientPage (local mode)", () => {
  let fetchSpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mocks.simulation = false;
    mocks.monacoBlocked = false;
    mocks.target = "local";
    useStorage(originalStorage);
    __resetRecordsForTests();
    originalStorage.clear();
    fetchSpy = vi.fn(() => Promise.reject(new Error("no network in local mode")));
    vi.stubGlobal("fetch", fetchSpy);
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    useStorage(originalStorage);
  });

  it("renders the steps and lab files from props without any request", async () => {
    await renderLab("basics-1");

    expect(screen.getByRole("heading", { level: 1, name: "Refactor Repeated Stimulus into a Task" })).toBeInTheDocument();
    const steps = within(screen.getByRole("list", { name: "Steps" })).getAllByRole("button");
    expect(steps.map((step) => step.textContent)).toEqual([
      "Step 1: Run the starter and record the counts",
      "Step 2: Write task automatic drive_sequence",
      "Step 3: Replace the three blocks with calls",
      "Step 4: Make the bench check itself",
    ]);
    expect(steps[1]).toBeDisabled();
    for (const file of ["README.md", "work/dut_counter.sv", "work/tb_counter_unrefactored.sv"]) {
      expect(screen.getByRole("button", { name: new RegExp(file.replace(/[.]/g, "\\.")) })).toBeInTheDocument();
    }
    expect(screen.queryByRole("button", { name: /solution\/tb_counter_refactored\.sv/ })).not.toBeInTheDocument();
    expect((await editor("work/dut_counter.sv (editable)")).value).toContain("module dut_counter");
    expect(screen.getByText("Your progress is saved in this browser.")).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("renders backticked spans in step titles and instructions as inline code, as text only", async () => {
    await renderLab("ahb-axi-bridge-debug");
    const instructions = screen.getByTestId("lab-step-instructions");
    expect(instructions.textContent).not.toContain("`");
    expect([...instructions.querySelectorAll("code")].map((code) => code.textContent)).toEqual(
      expect.arrayContaining(["bridge_split_checker.sv", "testbench.sv", "tb_top"]),
    );
    cleanup();

    const props = await propsFor("basics-1");
    const [first, ...rest] = props.lab.steps;
    const lab = {
      ...props.lab,
      steps: [
        { ...first, title: "Step 1: Run `tb_top` once", instructions: "Run <b>it</b> with `+define+X` and a lone ` tick." },
        ...rest,
      ],
    };
    render(<LabClientPage {...props} lab={lab} />);
    const shown = await screen.findByTestId("lab-step-instructions");
    expect(shown.textContent).toBe("Run <b>it</b> with +define+X and a lone ` tick.");
    expect(shown.querySelector("b")).toBeNull();
    expect([...shown.querySelectorAll("code")].map((code) => code.textContent)).toEqual(["+define+X"]);
    const stepButton = within(screen.getByRole("list", { name: "Steps" })).getAllByRole("button")[0];
    expect(stepButton.textContent).toBe("Step 1: Run tb_top once");
    expect(stepButton.querySelector("code")?.textContent).toBe("tb_top");
  });

  it("gives the editor a definite height below lg and the step buttons a 40 px tap target", async () => {
    await renderLab("basics-1");
    // Below lg the page is one column, so the frame needs its own height or the editor collapses.
    expect(screen.getByTestId("lab-editor-frame")).toHaveClass("h-[60vh]", "min-h-[420px]", "lg:h-auto", "lg:min-h-[520px]", "lg:flex-1");
    for (const step of within(screen.getByRole("list", { name: "Steps" })).getAllByRole("button")) {
      expect(step).toHaveClass("min-h-10");
    }
  });

  it("saves nothing before a learner edit, then autosaves the edit", async () => {
    await renderLab("basics-1");
    await wait(LAB_AUTOSAVE_DELAY_MS + 150);
    expect(window.localStorage.getItem(labKey("basics-1", "2"))).toBeNull();

    const tb = screen.getByRole("button", { name: /work\/tb_counter_unrefactored\.sv/ });
    fireEvent.click(tb);
    const textarea = await editor("work/tb_counter_unrefactored.sv (editable)");
    fireEvent.change(textarea, { target: { value: "// my edit\n" } });
    expect(window.localStorage.getItem(labKey("basics-1", "2"))).toBeNull();
    await wait(LAB_AUTOSAVE_DELAY_MS + 150);

    expect(storedRecord("basics-1", "2")).toMatchObject({
      currentStepId: "run-starter",
      completedSteps: [],
      fileBuffers: { "work/tb_counter_unrefactored.sv": "// my edit\n" },
    });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("advances on self-attested completion and restores the step and edits after a remount", async () => {
    const first = await renderLab("basics-1");
    fireEvent.click(screen.getByRole("button", { name: /work\/tb_counter_unrefactored\.sv/ }));
    fireEvent.change(await editor(/tb_counter_unrefactored/), { target: { value: "// kept across remounts\n" } });

    await click(screen.getByRole("button", { name: "Mark step complete & continue" }));
    expect(await screen.findByRole("heading", { name: "Step 2: Write task automatic drive_sequence" })).toBeInTheDocument();
    expect(screen.getByText("Step completed. Continue when ready.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Check solution" })).toBeInTheDocument();
    first.unmount();

    await renderLab("basics-1");
    expect(await screen.findByRole("heading", { name: "Step 2: Write task automatic drive_sequence" })).toBeInTheDocument();
    expect(within(screen.getByRole("list", { name: "Steps" })).getAllByRole("button")[0]).toHaveTextContent("(completed)");
    fireEvent.click(screen.getByRole("button", { name: /work\/tb_counter_unrefactored\.sv/ }));
    expect((await editor(/tb_counter_unrefactored/)).value).toBe("// kept across remounts\n");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("follows another tab: its steps always, its files only while this tab has no unsaved edits", async () => {
    await renderLab("basics-1");
    const key = labKey("basics-1", "2");
    const otherTab = {
      v: 1,
      data: {
        labId: "basics-1",
        labVersion: "2",
        currentStepId: "write-task",
        completedSteps: ["run-starter"],
        stepEvidence: { "run-starter": { kind: "self_attested", stepVersion: "1", recordedAt: 1 } },
        fileBuffers: { "work/dut_counter.sv": "// other tab" },
        status: "in_progress",
        startedAt: 1,
        updatedAt: 2,
      },
    };
    const writeFromOtherTab = () => act(async () => {
      window.localStorage.setItem(key, JSON.stringify(otherTab));
      window.dispatchEvent(new StorageEvent("storage", { key, newValue: JSON.stringify(otherTab) }));
    });

    await writeFromOtherTab();
    expect(await screen.findByRole("heading", { name: /^Step 2:/ })).toBeInTheDocument();
    expect((await editor("work/dut_counter.sv (editable)")).value).toBe("// other tab");

    fireEvent.change(await editor("work/dut_counter.sv (editable)"), { target: { value: "// this tab" } });
    otherTab.data = {
      ...otherTab.data,
      currentStepId: "call-task",
      completedSteps: ["run-starter", "write-task"],
      fileBuffers: { "work/dut_counter.sv": "// other tab again" },
      updatedAt: 3,
    };
    await writeFromOtherTab();
    expect(await screen.findByRole("heading", { name: /^Step 3:/ })).toBeInTheDocument();
    expect((await editor("work/dut_counter.sv (editable)")).value).toBe("// this tab");

    await wait(LAB_AUTOSAVE_DELAY_MS + 150);
    expect(storedRecord("basics-1", "2")).toMatchObject({
      currentStepId: "call-task",
      completedSteps: ["run-starter", "write-task"],
      fileBuffers: { "work/dut_counter.sv": "// this tab" },
    });
  });

  it("checks the basics-1 graded step in the browser: the starter fails, the reference passes", async () => {
    await renderLab("basics-1");
    await click(screen.getByRole("button", { name: "Mark step complete & continue" }));
    const check = await screen.findByRole("button", { name: "Check solution" });
    expect(screen.getByText("Structural check in your browser: it does not compile or simulate.")).toBeInTheDocument();

    await click(check);
    await waitFor(() => expect(screen.getByRole("button", { name: "Check solution" })).toBeEnabled());
    expect(screen.getByTestId("lab-check-message").textContent).toContain("task automatic drive_sequence");
    // A failure is a status box with an icon and a label, not colour alone, and it stays in the live region.
    const result = screen.getByTestId("lab-check-result");
    expect(result).toHaveAttribute("aria-live", "polite");
    expect(result).toHaveAttribute("role", "status");
    expect(within(result).getByTestId("lab-check-label")).toHaveTextContent("Check failed");
    // The label uses the readable danger token, not the destructive fill (1.46:1 on muted in dark themes).
    expect(within(result).getByTestId("lab-check-label")).toHaveClass("text-danger");
    expect(within(result).getByTestId("lab-check-box")).toHaveClass("bg-danger-subtle");
    expect(within(result).getByTestId("lab-check-box")).not.toHaveClass("text-destructive");
    // Backticked spans in the message render as inline code, without the raw backticks.
    expect(screen.getByTestId("lab-check-message").textContent).not.toContain("`");
    expect(screen.getByRole("heading", { name: "Step 2: Write task automatic drive_sequence" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /work\/tb_counter_unrefactored\.sv/ }));
    fireEvent.change(await editor(/tb_counter_unrefactored/), { target: { value: SOLUTION_TB } });
    await click(screen.getByRole("button", { name: "Check solution" }));

    expect(await screen.findByRole("heading", { name: "Step 3: Replace the three blocks with calls" })).toBeInTheDocument();
    expect(screen.getByTestId("lab-check-message").textContent).toBe("Task shape check passed.");
    expect(screen.getByTestId("lab-check-label")).toHaveTextContent("Check passed");
    expect(screen.getByTestId("lab-check-box")).toHaveClass("bg-success-subtle");
    expect(storedRecord("basics-1", "2")?.stepEvidence["write-task"]).toMatchObject({ kind: "graded", origin: "browser" });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("keeps solutions hidden until the lab is complete, then lists them and says so", async () => {
    const first = await renderLab("pss-portable-intent");
    expect(screen.getByRole("button", { name: /starter\/mem_test\.pss/ })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /solution\/generated_uvm_sequence\.sv/ })).not.toBeInTheDocument();
    expect(screen.queryByText(/Solutions unlocked/)).not.toBeInTheDocument();

    await click(screen.getByRole("button", { name: "Mark step complete & continue" }));
    await click(await screen.findByRole("button", { name: "Mark step complete & continue" }));
    expect(screen.queryByRole("button", { name: /solution\// })).not.toBeInTheDocument();
    await click(await screen.findByRole("button", { name: "Mark lab complete" }));

    expect(await screen.findByText("Lab completed.")).toBeInTheDocument();
    expect(screen.getByText(/Solutions unlocked/)).toBeInTheDocument();
    for (const file of ["generated_baremetal_test.c", "generated_uvm_sequence.sv", "mem_test.pss"]) {
      expect(screen.getByRole("button", { name: new RegExp(`solution/${file.replace(/[.]/g, "\\.")}`) })).toBeInTheDocument();
    }
    expect(screen.getByText("This step is complete. Your progress and workspace edits are saved in this browser.")).toBeInTheDocument();
    first.unmount();

    await act(async () => {
      render(<LabClientPage {...(await propsFor("pss-portable-intent"))} />);
    });
    const solution = await screen.findByRole("button", { name: /solution\/generated_uvm_sequence\.sv/ });
    fireEvent.click(solution);
    expect(solution).toHaveAttribute("aria-pressed", "true");
    expect((await editor("solution/generated_uvm_sequence.sv (read-only)")).readOnly).toBe(true);
  });

  it("shows 'Run it on your simulator' instead of the simulation panel without the simulation feature", async () => {
    await renderLab("basics-1");
    expect(screen.getByRole("heading", { name: "Run it on your simulator" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Download workspace (.zip)" })).toBeInTheDocument();
    expect(screen.getByText(/“Running the lab”/)).toBeInTheDocument();
    expect(screen.queryByTestId("simulation-panel")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Open the guide" }));
    const guide = screen.getByRole("region", { name: "README.md (read-only)" });
    expect(within(guide).getByRole("heading", { name: "Running the lab" })).toBeInTheDocument();
    await waitFor(() => expect(guide).toHaveFocus());
    expect(screen.queryByRole("textbox", { name: /README\.md/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /work\/dut_counter\.sv/ }));
    expect(await editor("work/dut_counter.sv (editable)")).toBeInTheDocument();
    expect(guide).not.toBeInTheDocument();
  });

  it("opens the guide with its answers closed", async () => {
    await renderLab("dma-capstone-1");
    expect(screen.queryByText(/Mutant key/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open the guide" }));
    const guide = screen.getByRole("region", { name: "README.md (read-only)" });
    const key = within(guide).getByText(/^Mutant key/).closest("details") as HTMLDetailsElement;
    expect(key.open).toBe(false);
    expect(within(key).getAllByRole("table", { hidden: true }).length).toBeGreaterThan(0);
  });

  it("shows the simulation panel only when useServerFeature('simulation') is true", async () => {
    mocks.simulation = true;
    await renderLab("basics-1");
    expect(await screen.findByTestId("simulation-panel")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Run it on your simulator" })).not.toBeInTheDocument();
  });

  it("shows neither panel for a lab without editable SystemVerilog files", async () => {
    await renderLab("pss-portable-intent");
    expect(screen.queryByRole("heading", { name: "Run it on your simulator" })).not.toBeInTheDocument();
    expect(screen.queryByTestId("simulation-panel")).not.toBeInTheDocument();
  });

  it("warns when this browser blocks storage", async () => {
    useStorage(throwingStorage(() => new DOMException("blocked", "SecurityError")));
    await renderLab("basics-1");
    expect(await screen.findByText(/This browser isn't saving your progress/)).toBeInTheDocument();
  });

  it("says when edits are kept only for this visit (storage full)", async () => {
    const values = new Map<string, string>();
    useStorage({
      get length() {
        return values.size;
      },
      clear: () => values.clear(),
      key: (index) => [...values.keys()][index] ?? null,
      getItem: (name) => values.get(name) ?? null,
      setItem: () => {
        throw new DOMException("full", "QuotaExceededError");
      },
      removeItem: (name) => void values.delete(name),
    });
    await renderLab("basics-1");
    fireEvent.change(await editor("work/dut_counter.sv (editable)"), { target: { value: "// edit" } });
    await wait(LAB_AUTOSAVE_DELAY_MS + 150);
    expect(await screen.findByText(/Kept for this visit only/)).toBeInTheDocument();
  });

  it("says when a file is too large to save, and writes nothing", async () => {
    await renderLab("basics-1");
    fireEvent.change(await editor("work/dut_counter.sv (editable)"), { target: { value: "x".repeat(LAB_FILE_MAX_CHARS + 1) } });
    await wait(LAB_AUTOSAVE_DELAY_MS + 150);
    expect(await screen.findByText(/Not saved: these files are too large/)).toBeInTheDocument();
    expect(window.localStorage.getItem(labKey("basics-1", "2"))).toBeNull();
  });

  it("keeps the step open and says so when a completion cannot be stored", async () => {
    // Saved work within a few characters of the per-lab cap: the step's evidence would overflow it.
    const data = {
      labId: "basics-1",
      labVersion: "2",
      currentStepId: "run-starter",
      completedSteps: [],
      stepEvidence: {},
      fileBuffers: { "work/dut_counter.sv": "a".repeat(127_950), "work/tb_counter_unrefactored.sv": "" },
      status: "in_progress",
      startedAt: 1,
      updatedAt: 1,
    };
    const overhead = JSON.stringify({ v: 1, data }).length;
    data.fileBuffers["work/tb_counter_unrefactored.sv"] = "b".repeat(256_000 - 10 - overhead);
    const raw = JSON.stringify({ v: 1, data });
    window.localStorage.setItem(labKey("basics-1", "2"), raw);

    await renderLab("basics-1");
    await click(screen.getByRole("button", { name: "Mark step complete & continue" }));
    expect(await screen.findByText("Your completion was not saved.")).toBeInTheDocument();
    expect(screen.getByText(/Not saved: these files are too large/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Step 1: Run the starter and record the counts" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mark step complete & continue" })).toBeEnabled();
    expect(window.localStorage.getItem(labKey("basics-1", "2"))).toBe(raw);
  });

  it("resets the lab after a two-step inline confirm", async () => {
    await renderLab("basics-1");
    await click(screen.getByRole("button", { name: "Mark step complete & continue" }));
    await screen.findByRole("heading", { name: /^Step 2:/ });
    expect(storedRecord("basics-1", "2")).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Reset lab" }));
    const group = screen.getByRole("group", { name: /Reset this lab\?/ });
    expect(within(group).getByRole("button", { name: "Cancel" })).toHaveFocus();
    fireEvent.click(within(group).getByRole("button", { name: "Cancel" }));
    expect(storedRecord("basics-1", "2")).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Reset lab" }));
    await click(screen.getByRole("button", { name: "Yes, reset lab" }));
    expect(await screen.findByRole("heading", { name: /^Step 1:/ })).toBeInTheDocument();
    expect(screen.getByText("Lab reset. The starter files are back.")).toBeInTheDocument();
    expect(storedRecord("basics-1", "2")).toBeNull();
  });

  it("offers saved work from an older lab version as a download, and deletes it after confirming", async () => {
    window.localStorage.setItem(labKey("basics-1", "1"), JSON.stringify({
      v: 1,
      data: {
        labId: "basics-1",
        labVersion: "1",
        currentStepId: "1",
        completedSteps: ["1"],
        stepEvidence: {},
        fileBuffers: { "basics.sv": "int myVar;" },
        status: "in_progress",
        startedAt: 1,
        updatedAt: Date.UTC(2026, 0, 2),
      },
    }));
    const createObjectURL = vi.fn(() => "blob:lab");
    vi.stubGlobal("URL", Object.assign(URL, { createObjectURL, revokeObjectURL: vi.fn() }));
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);

    await renderLab("basics-1");
    const notice = await screen.findByRole("group", { name: "Saved work from version 1" });
    expect(within(notice).getByText(/You have saved work from version 1 of this lab/)).toBeInTheDocument();

    fireEvent.click(within(notice).getByRole("button", { name: "Download old files" }));
    expect(createObjectURL).toHaveBeenCalledWith(expect.any(Blob));
    expect(within(notice).getByText("Downloaded basics-1-v1-workspace.zip.")).toBeInTheDocument();

    fireEvent.click(within(notice).getByRole("button", { name: "Delete old version" }));
    fireEvent.click(within(notice).getByRole("button", { name: "Yes, delete it" }));
    await waitFor(() => expect(screen.queryByRole("group", { name: "Saved work from version 1" })).not.toBeInTheDocument());
    expect(screen.getByText("Deleted the saved work from version 1.")).toBeInTheDocument();
    expect(window.localStorage.getItem(labKey("basics-1", "1"))).toBeNull();
  });

  it("uses the full editor when it loads", async () => {
    await renderLab("basics-1");
    expect(await editor("work/dut_counter.sv (editable)")).toHaveAttribute("data-editor-kind", "monaco");
    expect(screen.queryByText(EDITOR_FALLBACK_NOTE)).not.toBeInTheDocument();
  });

  it("falls back to a plain text editor when the full editor cannot load, and the lab still works", async () => {
    mocks.monacoBlocked = true;
    await renderLab("basics-1");
    const textarea = await editor("work/dut_counter.sv (editable)");
    expect(textarea).not.toHaveAttribute("data-editor-kind");
    expect(textarea.value).toContain("module dut_counter");
    expect(screen.getByText(EDITOR_FALLBACK_NOTE)).toBeInTheDocument();
    expect(screen.queryByText("Loading editor…")).not.toBeInTheDocument();

    fireEvent.change(textarea, { target: { value: "// edited in the plain editor\n" } });
    await wait(LAB_AUTOSAVE_DELAY_MS + 150);
    expect(storedRecord("basics-1", "2")?.fileBuffers).toMatchObject({ "work/dut_counter.sv": "// edited in the plain editor\n" });

    fireEvent.click(screen.getByRole("button", { name: "Open the guide" }));
    expect(screen.getByRole("region", { name: "README.md (read-only)" })).toBeInTheDocument();

    await click(screen.getByRole("button", { name: "Mark step complete & continue" }));
    expect(await screen.findByRole("heading", { level: 2, name: /^Step 2:/ })).toBeInTheDocument();
    expect(screen.getByText("Step completed. Continue when ready.")).toBeInTheDocument();
  });

  it("explains a file too large to check in plain words, not as a code", async () => {
    await renderLab("basics-1");
    await click(screen.getByRole("button", { name: "Mark step complete & continue" }));
    await screen.findByRole("heading", { name: /^Step 2:/ });
    fireEvent.click(screen.getByRole("button", { name: /work\/tb_counter_unrefactored\.sv/ }));
    fireEvent.change(await editor(/tb_counter_unrefactored/), { target: { value: "x".repeat(SUBMISSION_FILE_MAX_CHARS + 1) } });

    await click(screen.getByRole("button", { name: "Check solution" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Check solution" })).toBeEnabled());
    const output = screen.getByTestId("lab-check-message").textContent ?? "";
    expect(output).toBe(labErrorMessage("INVALID_SUBMISSION_FILE"));
    expect(output).toMatch(/too large to check/);
    expect(document.body.textContent).not.toContain("INVALID_SUBMISSION_FILE");
  });

  it("explains a refused completion in plain words, not as a code", async () => {
    await renderLab("pss-portable-intent");
    await click(screen.getByRole("button", { name: "Mark step complete & continue" }));
    await screen.findByRole("heading", { name: /^Step 2:/ });
    // Another tab cleared the completed steps without this tab hearing about it.
    const key = labKey("pss-portable-intent", getLabById("pss-portable-intent")!.version);
    const raw = JSON.parse(window.localStorage.getItem(key)!);
    raw.data.completedSteps = [];
    raw.data.stepEvidence = {};
    window.localStorage.setItem(key, JSON.stringify(raw));

    await click(screen.getByRole("button", { name: "Mark step complete & continue" }));
    expect(await screen.findByText("Finish the earlier steps first.")).toBeInTheDocument();
    expect(document.body.textContent).not.toContain("LAB_PREVIOUS_STEP_INCOMPLETE");
  });

  it("explains an account progress load failure without showing its code", async () => {
    mocks.target = "server";
    await renderLab("basics-1");
    expect(await screen.findByText(LOAD_ERROR_MESSAGE)).toHaveClass("text-danger");
    expect(document.body.textContent).not.toContain("LAB_PROGRESS_UNAVAILABLE");
  });

  it("downloads the workspace with the current edits", async () => {
    const createObjectURL = vi.fn(() => "blob:lab");
    vi.stubGlobal("URL", Object.assign(URL, { createObjectURL, revokeObjectURL: vi.fn() }));
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
    await renderLab("basics-1");
    fireEvent.click(screen.getByRole("button", { name: "Download files" }));
    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Downloaded basics-1-v2-workspace.zip.")).toBeInTheDocument();
  });
});

describe("free-tool commands in the run card", () => {
  const card = (name: string) => within(screen.getByRole("region", { name }));

  it("prints the tested command, what it printed and a link to the setup page", async () => {
    await renderLab("basics-1");
    const region = card("Run it on your simulator");
    expect(region.getByRole("heading", { name: "Free tool: Verilator" })).toBeInTheDocument();
    const text = screen.getByRole("region", { name: "Run it on your simulator" }).textContent ?? "";
    expect(text).toContain("work/dut_counter.sv work/tb_counter_unrefactored.sv --top-module tb_counter_unrefactored");
    expect(text).toContain("./obj_dir/Vtb_counter_unrefactored");
    expect(text).toContain("[Scenario 3] count=159");
    expect(region.getByRole("link", { name: "Set up a simulator" })).toHaveAttribute("href", "/practice/setup");
    expect(region.getByText("Run the reference solution")).toBeInTheDocument();
  });

  it("points a UVM lab at the UVM part of the setup page", async () => {
    await renderLab("config-debug");
    expect(card("Run it on your simulator").getByRole("link", { name: "Set up Verilator and UVM" })).toHaveAttribute("href", "/practice/setup#uvm");
  });

  it("gives the reason instead of a command when Verilator cannot build the lab", async () => {
    await renderLab("ahb-checker-lab");
    const region = screen.getByRole("region", { name: "Run it on your simulator" });
    expect(within(region).getByRole("heading", { name: "No tested free-tool command" })).toBeInTheDocument();
    expect(region.textContent).toContain("Verilator 5.052 stops the build");
    expect(region.textContent).not.toContain("verilator --binary");
  });

  it("does not ask for a simulator where the lab has none to run", async () => {
    await renderLab("soc-strategy-capstone");
    const region = screen.getByRole("region", { name: "Work on it outside this page" });
    expect(region.textContent).toContain("There is nothing to run.");
    expect(region.textContent).not.toContain("SystemVerilog simulator");
  });
});

describe("LabRunLocally helpers", () => {
  it("puts editable buffers over read-only files, adds solutions only when given, in one folder", () => {
    const entries = labWorkspaceEntries({
      labId: "basics-1",
      version: "2",
      editableBuffers: { "work/tb.sv": "edited" },
      readOnlyFiles: [{ path: "README.md", content: "# Guide" }],
    });
    expect(entries).toEqual([
      { path: "basics-1-v2/README.md", content: "# Guide" },
      { path: "basics-1-v2/work/tb.sv", content: "edited" },
    ]);
    expect(labWorkspaceEntries({
      labId: "basics-1",
      version: "2",
      editableBuffers: {},
      readOnlyFiles: [],
      solutions: [{ path: "solution/tb.sv", content: "answer" }],
    })).toEqual([{ path: "basics-1-v2/solution/tb.sv", content: "answer" }]);
  });

  it("finds the guide's run section and skips step headings", () => {
    expect(findRunSectionHeading("# Lab\n## Step 1: Run the starter\n## Running the lab\n")).toBe("Running the lab");
    // multi_agent: a captured log comes before the section with the commands.
    expect(findRunSectionHeading("### Expected log, clean run\n## Running the lab\n")).toBe("Running the lab");
    expect(findRunSectionHeading("## Files and how to run\n")).toBe("Files and how to run");
    expect(findRunSectionHeading("## Overview\n")).toBeNull();
  });
});
