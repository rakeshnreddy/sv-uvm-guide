"use client";

import React, { useEffect, useMemo, useState } from "react";

import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import { elaborateGenerate, generateBlockNames, type GenerateConstruct } from "@/lib/sv-elaboration-model";
import { cn } from "@/lib/utils";

type ViewMode = "generate" | "runtime";

// ---------------------------------------------------------------------------
// Figure look (DESIGN.md section 14)
// Every outline that marks the focal part is an absolute overlay, so no box changes size. What sits on the amber
// prediction card is opaque (bg-card under its tint), so the card's hue does not become structure behind it.
// ---------------------------------------------------------------------------

/** A recessed, opaque well; its border is the parts' own hairline. */
const WELL =
  "border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]";
/**
 * An elaborated instance: testbench code (every source line carries the TB tag), an opaque object at rest. It rests in
 * full: the body at 40%, the amber rim at 80% (the lowest that keeps 3:1 in light) and the path in the secondary text
 * colour, so the asked path is the one lit part in both themes.
 */
const INSTANCE_REST =
  "border-fig-amber/80 text-muted-foreground bg-card bg-[linear-gradient(180deg,hsl(var(--fig-amber-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-amber-body)/calc(var(--fig-obj-bottom)*0.4)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The checker the question asks about (channel NUM_CH-1): the same object at full strength, raised. */
const INSTANCE_FOCAL =
  "border-fig-amber text-foreground bg-card bg-[linear-gradient(180deg,hsl(var(--fig-amber-body)/var(--fig-obj-top)),hsl(var(--fig-amber-body)/var(--fig-obj-bottom)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-6px_hsl(var(--fig-obj-shadow))]";

/**
 * The figure's focal part: the loop in the source until the answer is revealed (its label, or its place among the
 * generate constructs, names the block), then the path the question asks about. An empty overlay with a 2.5 px
 * outline in the secondary neutral (the strongest outline in the figure), raised with a soft glow; it takes no layout
 * and holds no text.
 */
function FocalRing({ id, placement }: { id: string; placement: "screen" | "chip" | "well" }) {
  return (
    <span
      aria-hidden
      data-fig-focus={id}
      className={cn(
        "pointer-events-none absolute !m-0 border-[2.5px] border-fig-generic shadow-[0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_16px_-2px_hsl(var(--muted-foreground)/calc(var(--fig-glow)*0.6))]",
        // Around the dark code screen (dark in both themes) the ring stands 5 px outside it, on the panel, so it reads
        // in both themes and covers nothing on the screen.
        placement === "screen" && "-inset-[5px] rounded-[16px]",
        // On a path chip the ring stands 3 px out, clear of the chip's amber rim; the list spaces its chips 10 px apart so
        // the ring keeps a 7 px band to the chips above and below.
        placement === "chip" && "-inset-[3px] rounded-[5px]",
        placement === "well" && "inset-0 rounded-xl",
      )}
    />
  );
}

/** Tells the panel that the prediction was revealed (draws nothing), so the focal ring can move to the answer. */
function RevealSignal({ onReveal }: { onReveal: (revealed: boolean) => void }) {
  useEffect(() => {
    onReveal(true);
    return () => onReveal(false);
  }, [onReveal]);
  return null;
}

const MIN_CH = 1;
const MAX_CH = 4;

function constructsFor(numCh: number, labelled: boolean, covFirst: boolean): GenerateConstruct[] {
  const loop: GenerateConstruct = { kind: "loop", label: labelled ? "gen_chk" : undefined, iterations: numCh, items: ["chk_inst"] };
  return covFirst ? [{ kind: "if", label: "gen_cov", condition: true, items: ["u_cov"] }, loop] : [loop];
}

function generateSource(numCh: number, labelled: boolean, covFirst: boolean, loopName: string): CodeTraceLine[] {
  const lines: CodeTraceLine[] = [
    { text: "module tb_top;", owner: "testbench" },
    { text: `  parameter int NUM_CH = ${numCh};`, owner: "testbench", key: "param" },
  ];
  if (covFirst) lines.push({ text: "  parameter bit EN_COV = 1;", owner: "testbench" });
  lines.push(
    { text: "  logic clk;", owner: "testbench" },
    { text: "  logic [7:0] data_bus [NUM_CH];", owner: "testbench" },
    { text: "" },
  );
  if (covFirst) {
    lines.push(
      { text: "  if (EN_COV) begin : gen_cov        // generate construct 1", owner: "testbench", key: "cov" },
      { text: "    bus_cov u_cov (.clk(clk));", owner: "testbench", key: "cov" },
      { text: "  end", owner: "testbench", key: "cov" },
      { text: "" },
    );
  }
  const n = covFirst ? 2 : 1;
  lines.push(
    {
      text: `  for (genvar i = 0; i < NUM_CH; i++) begin${labelled ? " : gen_chk" : ""}   // construct ${n}${labelled ? "" : ` -> ${loopName}`}`,
      owner: "testbench",
      key: "loop",
    },
    { text: "    protocol_checker chk_inst (.clk(clk), .data(data_bus[i]));", owner: "testbench", key: "loop" },
    { text: "  end", owner: "testbench", key: "loop" },
    { text: "endmodule", owner: "testbench" },
  );
  return lines;
}

const RUNTIME_SOURCE: CodeTraceLine[] = [
  { text: "module tb_top;", owner: "testbench" },
  { text: "  always_ff @(posedge clk) begin", owner: "testbench", key: "loop" },
  { text: "    for (int i = 0; i < NUM_CH; i++)   // one process, runs every edge", owner: "testbench", key: "loop" },
  { text: "      if (data_bus[i] !== expected[i])", owner: "testbench", key: "loop" },
  { text: '        $error("Mismatch on ch %0d", i);', owner: "testbench", key: "loop" },
  { text: "  end", owner: "testbench", key: "loop" },
  { text: "endmodule", owner: "testbench" },
];

export default function GenerateElaborationVisualizer() {
  const [mode, setMode] = useState<ViewMode>("generate");
  const [numCh, setNumCh] = useState(2);
  const [labelled, setLabelled] = useState(true);
  const [covFirst, setCovFirst] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const constructs = useMemo(() => constructsFor(numCh, labelled, covFirst), [numCh, labelled, covFirst]);
  const names = useMemo(() => generateBlockNames(["NUM_CH", "EN_COV", "clk", "data_bus"], constructs), [constructs]);
  const loopName = names[names.length - 1];
  const paths = useMemo(() => elaborateGenerate({ path: "tb_top", declared: ["NUM_CH", "EN_COV", "clk", "data_bus"], constructs }), [constructs]);
  const checkerPaths = paths.filter((p) => p.endsWith(".chk_inst"));
  const last = numCh - 1;
  const correctPath = `tb_top.${loopName}[${last}].chk_inst`;

  const candidates = [`tb_top.gen_chk[${last}].chk_inst`, `tb_top.chk_inst[${last}]`, `tb_top.genblk1[${last}].chk_inst`, `tb_top.genblk2[${last}].chk_inst`];
  const feedbackFor = (path: string): string => {
    if (path === correctPath) {
      return labelled
        ? "The loop's label names each generated block, and the block index comes from the genvar: gen_chk[i].chk_inst (§27.4)."
        : `An unnamed generate block is named genblk<n>, where n is the loop's position among all generate constructs in tb_top (§27.6). Here it is construct ${covFirst ? 2 : 1}.`;
    }
    if (path.includes("chk_inst[")) return "The loop makes an array of generate blocks, each holding one instance named chk_inst. The index belongs to the block, not to the instance (§27.4).";
    if (path.includes("gen_chk")) return "The loop has no label in this code, so it has no gen_chk name. The tool assigns genblk<n> (§27.6).";
    if (labelled) return "The block has a label, and a label is its name. genblk<n> is only for unnamed blocks (§27.6).";
    return covFirst
      ? "The numbering counts every generate construct in the scope, named or not. The labelled if (EN_COV) block is construct 1, so the loop is construct 2 (§27.6)."
      : "No generate construct comes before the loop, so it is construct 1 (§27.6).";
  };
  const options: PredictionOption[] = candidates.map((p) => ({
    id: p,
    label: <code className="font-mono text-xs [font-variant-ligatures:none]">{p}</code>,
    correct: p === correctPath,
    feedback: feedbackFor(p),
  }));

  const source = mode === "generate" ? generateSource(numCh, labelled, covFirst, loopName) : RUNTIME_SOURCE;

  return (
    <VisualFrame
      label="Generate versus runtime loop"
      eyebrow="Experiment"
      title="Generate vs Runtime"
      summary={
        <>
          A <code className="font-mono">for (genvar …)</code> loop is unrolled at elaboration, before time 0, into separate named scopes. A runtime{" "}
          <code className="font-mono">for (int …)</code> loop is one process that iterates while the simulation runs. Change the code, then predict the hierarchical
          path you would use in <code className="font-mono">bind</code>, <code className="font-mono">config_db</code> or a waveform.
        </>
      }
      fidelity="model"
      className="fig-panel"
      assumptions={[
        "Block names follow §27.4 (loop index) and §27.6 (genblk<n> numbering, leading zeros on clashes).",
        "generate/endgenerate keywords are optional and do not change any name.",
        "Instance paths are shown from tb_top.",
      ]}
    >
      <div className="flex flex-wrap items-center gap-3">
        <SegmentedControl
          label="View"
          options={[
            { value: "generate", label: "Generate (Elaboration)" },
            { value: "runtime", label: "Runtime Loop" },
          ]}
          value={mode}
          onChange={setMode}
        />
        <div className="flex items-center gap-1 rounded-full border border-border/70 px-1 py-0.5 text-xs">
          <button
            type="button"
            onClick={() => setNumCh((n) => Math.max(MIN_CH, n - 1))}
            disabled={numCh <= MIN_CH}
            aria-label="Decrease channels"
            className="h-9 w-9 rounded-full hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
          >
            −
          </button>
          <span className="min-w-[6.5rem] text-center font-mono" aria-live="polite">
            NUM_CH = <strong>{numCh}</strong>
          </span>
          <button
            type="button"
            onClick={() => setNumCh((n) => Math.min(MAX_CH, n + 1))}
            disabled={numCh >= MAX_CH}
            aria-label="Increase channels"
            className="h-9 w-9 rounded-full hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>

      {mode === "generate" ? (
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="size-5 shrink-0 accent-primary" checked={labelled} onChange={(e) => setLabelled(e.target.checked)} />
            Label the loop block <code className="font-mono">: gen_chk</code>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="size-5 shrink-0 accent-primary" checked={covFirst} onChange={(e) => setCovFirst(e.target.checked)} />
            Put an <code className="font-mono">if (EN_COV)</code> generate block first
          </label>
        </div>
      ) : null}

      <div className="relative">
        <CodeTrace label={mode === "generate" ? "SystemVerilog source (generate)" : "SystemVerilog source (runtime loop)"} lines={source} contextKeys={["loop"]} />
        {mode === "generate" && !revealed ? <FocalRing id="generate-loop" placement="screen" /> : null}
      </div>

      {mode === "generate" ? (
        <PredictionPrompt
          resetKey={`${numCh}:${labelled}:${covFirst}`}
          question={
            <>
              What is the full hierarchical path of the checker for channel {last}?
            </>
          }
          options={options}
        >
          <div className="space-y-2" aria-live="polite">
            <RevealSignal onReveal={setRevealed} />
            <p className="text-label text-muted-foreground">Elaborated hierarchy (built before time 0)</p>
            <ul aria-label="Elaborated instances" className="space-y-2.5">
              {paths.map((p) => (
                <li
                  key={p}
                  className={cn(
                    "relative w-fit max-w-full break-all rounded-sm border px-2 py-1 font-mono text-xs",
                    p === correctPath ? INSTANCE_FOCAL : INSTANCE_REST,
                  )}
                >
                  {p}
                  {p === correctPath ? <FocalRing id="asked-path" placement="chip" /> : null}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">
              {checkerPaths.length} separate <code className="font-mono">protocol_checker</code> instance{checkerPaths.length > 1 ? "s" : ""}, each in its own
              scope, all running concurrently. Inside each block, <code className="font-mono">i</code> is a constant (an implicit localparam, §27.4), so
              procedural code in the block such as <code className="font-mono">always_ff @(posedge clk) q[i] &lt;= d[i];</code> is legal.
            </p>
          </div>
        </PredictionPrompt>
      ) : (
        <div className={cn("relative space-y-2 rounded-xl border p-3 text-sm", WELL)} aria-live="polite">
          <p className="text-label text-muted-foreground">Runtime execution (simulation time)</p>
          <ol className="list-decimal space-y-1 pl-5 font-mono text-xs">
            {Array.from({ length: numCh }, (_, i) => (
              <li key={i}>
                i = {i}: check data_bus[{i}] against expected[{i}]
              </li>
            ))}
          </ol>
          <p className="text-muted-foreground">
            One process repeats these {numCh} steps in order at every clock edge. Nothing new appears in the hierarchy, and a runtime loop cannot instantiate
            modules, interfaces or checkers.
          </p>
          <FocalRing id="runtime-process" placement="well" />
        </div>
      )}
    </VisualFrame>
  );
}
