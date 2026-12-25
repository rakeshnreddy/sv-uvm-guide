import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import UvmPhasingDiagram from "@/components/diagrams/UvmPhasingDiagram";

const lockIn = (label: RegExp) => {
  fireEvent.click(screen.getByLabelText(label));
  fireEvent.click(screen.getByRole("button", { name: /lock in prediction/i }));
};

const timeline = () => screen.queryByRole("img", { name: /run_phase objection count/ });
const scenario = (name: string) => within(screen.getByRole("radiogroup", { name: "Scenario" })).getByRole("radio", { name });

describe("UvmPhasingDiagram (objections and end of test)", () => {
  it("hides the timeline until a prediction is locked in; drain time holds run_phase open to 450 ns", () => {
    render(<UvmPhasingDiagram />);
    expect(timeline()).not.toBeInTheDocument();
    lockIn(/It ends after 400 ns/);
    expect(screen.getByText(/^Correct\./)).toBeInTheDocument();
    expect(timeline()?.getAttribute("aria-label")).toMatch(/Drain from 400 ns to 450 ns\. run_phase ends at 450 ns\. Last response at 430 ns checked\./);
    expect(screen.getByText(/The 50 ns drain held the phase open until 450 ns/)).toBeInTheDocument();
  });

  it("'test ends at 0 ns' bug: no objection means run_phase is skipped and the test passes vacuously", () => {
    render(<UvmPhasingDiagram />);
    fireEvent.click(scenario("Ends at 0 ns"));
    lockIn(/^run_phase ends at 0 ns\./);
    expect(screen.getByText(/^Correct\./)).toBeInTheDocument();
    expect(screen.getByText(/passes without sending any traffic/)).toBeInTheDocument();
  });

  it("raise after #10ns is too late", () => {
    render(<UvmPhasingDiagram />);
    fireEvent.click(scenario("Raise too late"));
    lockIn(/It ends at 400 ns, when the objection drops/);
    expect(screen.getByText(/Not quite\./)).toBeInTheDocument();
    expect(screen.getByText(/killed the thread before the delay elapsed/)).toBeInTheDocument();
  });

  it("drain time is not a hang safety net: a missing drop ends with PH_TIMEOUT", () => {
    render(<UvmPhasingDiagram />);
    fireEvent.click(scenario("Never dropped"));
    lockIn(/It ends after 400 ns/);
    expect(screen.getByText(/Not quite\./)).toBeInTheDocument();
    expect(screen.getByText(/A drain time cannot help, because it starts only when the count reaches 0/)).toBeInTheDocument();
    expect(screen.getByText(/UVM_FATAL @ 2 us \[PH_TIMEOUT\] Explicit timeout of 2 us hit/)).toBeInTheDocument();
  });

  it("without drain or phase_ready_to_end, the last response is lost", () => {
    render(<UvmPhasingDiagram />);
    fireEvent.click(scenario("Lost response"));
    lockIn(/It ends at 400 ns, when the objection drops/);
    expect(screen.getByText(/^Correct\./)).toBeInTheDocument();
    expect(screen.getByText(/1 expected response never arrived/)).toBeInTheDocument();
  });

  it("phase_ready_to_end re-raises until the response arrives", () => {
    render(<UvmPhasingDiagram />);
    fireEvent.click(scenario("phase_ready_to_end"));
    lockIn(/It ends after 400 ns/);
    expect(screen.getByText(/phase_ready_to_end was called 2 times/)).toBeInTheDocument();
    expect(screen.getByText(/run_phase ended at 430 ns/)).toBeInTheDocument();
  });

  it("code-line controls change the scenario and reset the prediction", () => {
    render(<UvmPhasingDiagram />);
    lockIn(/It ends after 400 ns/);
    expect(timeline()).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove the drop_objection call" }));
    expect(timeline()).not.toBeInTheDocument();
    expect(screen.getByText(/edited: your own variant/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Switch to the default/ }));
    lockIn(/never ends by itself/);
    expect(screen.getByText(/^Correct\./)).toBeInTheDocument();
    expect(screen.getByText(/UVM_FATAL @ 9200 s \[PH_TIMEOUT\] Default timeout of 9200 s hit/)).toBeInTheDocument();
  });

  it("scenarios are keyboard operable", () => {
    render(<UvmPhasingDiagram />);
    const healthy = scenario("Healthy test");
    healthy.focus();
    fireEvent.keyDown(healthy, { key: "ArrowRight" });
    expect(scenario("Ends at 0 ns")).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText(/Bug: nobody raises an objection/)).toBeInTheDocument();
  });
});

describe("UvmPhasingDiagram timeline layout", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  /** Reveals a scenario's timeline in a scroll box of the given width (null: not measured, the wide drawing). */
  const reveal = (name: string, answer: RegExp, box: number | null) => {
    if (box !== null) {
      vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
      vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(box);
    }
    render(<UvmPhasingDiagram />);
    fireEvent.click(scenario(name));
    lockIn(answer);
    const svg = timeline() as HTMLElement;
    const num = (e: Element | null, a: string) => Number(e?.getAttribute(a));
    const text = (re: RegExp) => Array.from(svg.querySelectorAll("text")).filter((t) => re.test(t.textContent ?? ""));
    return { svg, num, text, ring: svg.querySelector("circle"), line: svg.querySelector("[data-fig-focus] line:not(.fig-fx)") };
  };

  it.each([250, 280])("Healthy test in a %i px box: the end label caps its line, the response label stays on the ring's row", (box) => {
    const { num, text, ring, line } = reveal("Healthy test", /It ends after 400 ns/, box);
    const [end] = text(/run_phase ends/);
    const [response] = text(/response/);
    expect(num(end, "x")).toBeGreaterThan(num(line, "x1"));
    expect(num(end, "x") - num(response, "x")).toBeGreaterThan(40);
    expect(num(line, "y1") - num(end, "y")).toBeGreaterThanOrEqual(7);
    expect(num(ring, "cx") - num(response, "x")).toBeCloseTo(10);
  });

  it.each([null, 618])("Lost response (box %s): the label stands beside its ring, 4 units clear of it", (box) => {
    const { num, text, ring } = reveal("Lost response", /It ends at 400 ns/, box);
    const [response] = text(/response lost/);
    expect(num(response, "x") - num(ring, "cx")).toBeCloseTo(10);
    expect(num(response, "y") - num(ring, "cy")).toBe(4);
  });

  it.each([250, 280])("phase_ready_to_end in a %i px box: the re-raise sits on its step and the glow gives way beside it", (box) => {
    const { svg, num, text, line } = reveal("phase_ready_to_end", /It ends after 400 ns/, box);
    const raise = text(/^▲$/)[1];
    const tick = text(/^400 ns$/)[0];
    expect(num(raise, "x")).toBeCloseTo(num(tick, "x"));
    const tip = num(raise, "y");
    const beside = Array.from(svg.querySelectorAll(".fig-glow")).filter((g) => num(g, "y1") < tip && num(g, "y2") > tip - 8);
    expect(beside.length).toBeGreaterThan(0);
    for (const g of beside) expect(num(g, "x1") - num(g, "stroke-width") / 2).toBeGreaterThanOrEqual(num(line, "x1"));
  });
});
