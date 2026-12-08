import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import VIPReuseVisualizer, { WIDE_FROM, agentDiagramLayout, shapeClass } from "@/components/visuals/VIPReuseVisualizer";
import {
  containerOverlapWarnings,
  edgeLabelWarnings,
  edgeThroughNodeWarnings,
  nodeTextWarnings,
  phoneMinWidth,
  placeEdgeLabels,
  routeEdges,
  smallestBlockText,
} from "@/components/visual-system/diagram-layout";
import { buildAgent, type AgentBuildConfig } from "@/lib/vip-agent-model";

const lockIn = (label: string | RegExp) => {
  fireEvent.click(screen.getByLabelText(label));
  fireEvent.click(screen.getByRole("button", { name: /lock in prediction/i }));
};

describe("VIPReuseVisualizer", () => {
  it("asks which components exist in passive mode before showing the agent", () => {
    render(<VIPReuseVisualizer />);
    expect(screen.queryByRole("radiogroup", { name: "Integration level" })).not.toBeInTheDocument();
    lockIn("All four are built; the driver is just switched off");
    expect(screen.getByText(/^Not quite\./)).toBeInTheDocument();
    expect(screen.getByText(/Passive does not mean built-but-idle/)).toBeInTheDocument();

    const parts = screen.getByRole("list", { name: "Components after build_phase" });
    expect(within(parts).getByText("driver").closest("li")).toHaveTextContent("null.");
    expect(within(parts).getByText("monitor").closest("li")).toHaveTextContent("exists.");
    expect(screen.getByText(/UVM_PASSIVE\);/)).toBeInTheDocument();
  });

  it("switches to block level from the keyboard: driver and sequencer exist", () => {
    render(<VIPReuseVisualizer />);
    lockIn("Monitor and coverage only; driver and sequencer are never created");
    expect(screen.getByText(/^Correct\./)).toBeInTheDocument();
    const level = screen.getByRole("radiogroup", { name: "Integration level" });
    fireEvent.keyDown(within(level).getByRole("radio", { name: /SoC level/ }), { key: "ArrowLeft" });
    expect(within(level).getByRole("radio", { name: /Block level/ })).toHaveAttribute("aria-checked", "true");
    const parts = screen.getByRole("list", { name: "Components after build_phase" });
    expect(within(parts).getByText("driver").closest("li")).toHaveTextContent("exists.");
    expect(screen.getByText(/UVM_ACTIVE\);/)).toBeInTheDocument();
  });

  it("break it: without super.build_phase the SoC agent stays active and fights the CPU", () => {
    render(<VIPReuseVisualizer />);
    lockIn("Monitor and coverage only; driver and sequencer are never created");
    fireEvent.click(screen.getByRole("button", { name: /break the agent/ }));
    fireEvent.click(screen.getByLabelText("Forget super.build_phase(phase)"));
    expect(screen.getByText(/both the UVM driver and the CPU \(contention\)/)).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Forget super.build_phase(phase)"));
    fireEvent.click(screen.getByLabelText("Drop the is_active guard in connect_phase"));
    expect(screen.getByText(/Null object access in connect_phase/)).toBeInTheDocument();
  });

  it("renders both drawings and lets the drawing column's own width choose one, with no measuring", () => {
    const { container } = render(<VIPReuseVisualizer />);
    lockIn("Monitor and coverage only; driver and sequencer are never created");
    const frame = container.querySelector("[data-agent-diagram]") as HTMLElement;
    // The column is an inline-size container: its width cannot depend on the drawing it shows.
    expect(frame.className).toContain("[container-type:inline-size]");
    const shapes = [...frame.children].filter((c): c is HTMLElement => c instanceof HTMLElement && c.dataset.diagramShape !== undefined);
    expect(shapes.map((c) => c.dataset.diagramShape)).toEqual(["wide", "tall"]);
    const [wide, tall] = shapes;
    expect(wide.className).toBe(shapeClass.wide);
    expect(tall.className).toBe(shapeClass.tall);
    // Exactly one is displayed at any column width: hidden below WIDE_FROM px and shown from it, and the reverse.
    expect(shapeClass.wide).toBe(`hidden [@container(min-width:${WIDE_FROM}px)]:block`);
    expect(shapeClass.tall).toBe(`block [@container(min-width:${WIDE_FROM}px)]:hidden`);
    expect(wide.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 640 240");
    expect(tall.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 220 358");
    // Same words in both, and the note about null handles is said once, outside both drawings.
    const texts = (el: Element) => [...el.querySelectorAll("svg text")].map((t) => t.textContent).sort();
    expect(texts(tall)).toEqual(texts(wide));
    expect(screen.getAllByText(/Not drawn because they do not exist/)).toHaveLength(1);
  });

  describe("the tall drawing for a phone", () => {
    const configs: AgentBuildConfig[] = [
      { level: "block", callsSuperBuild: true, guardedConnect: true },
      { level: "soc", callsSuperBuild: true, guardedConnect: true },
      { level: "soc", callsSuperBuild: false, guardedConnect: true },
      { level: "soc", callsSuperBuild: true, guardedConnect: false },
    ];
    it.each(configs)("has the wide drawing's parts and words, and no layout warnings (%o)", (config) => {
      const result = buildAgent(config);
      const tall = agentDiagramLayout(result, "tall");
      const wide = agentDiagramLayout(result, "wide");
      const words = (l: typeof tall) => [...l.nodes.map((n) => `${n.id}:${n.label}:${n.badge ?? ""}:${n.state ?? ""}`), ...l.edges.map((e) => `${e.id}:${e.label}:${e.state ?? ""}`)].sort();
      expect(words(tall)).toEqual(words(wide));
      const routes = routeEdges(tall.nodes, tall.ports, tall.edges, { spreadAnchors: true });
      const placed = placeEdgeLabels(tall.nodes, tall.ports, tall.edges, routes);
      expect([
        ...edgeLabelWarnings(tall.nodes, tall.ports, tall.edges, routes, placed),
        ...edgeThroughNodeWarnings(tall.nodes, tall.ports, tall.edges, routes),
        ...nodeTextWarnings(tall.nodes),
        ...containerOverlapWarnings(tall.nodes),
      ]).toEqual([]);
      // Every line is drawn square: no diagonal segment.
      for (const route of routes) for (let i = 1; i < route.length; i += 1) expect(route[i][0] === route[i - 1][0] || route[i][1] === route[i - 1][1]).toBe(true);
      // At the 11 px phone text floor the drawing needs under 280 px, the drawing column of a 390 px phone.
      expect(phoneMinWidth(tall.width, smallestBlockText(tall.nodes, tall.ports, tall.edges), tall.width)).toBeLessThan(280);
    });
  });
});

