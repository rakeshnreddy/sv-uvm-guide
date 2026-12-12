"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";

import { bitClassName } from "@/components/visual-system/BitStrip";
import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { PlaybackControls } from "@/components/visual-system/PlaybackControls";
import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { usePlayback } from "@/components/visual-system/usePlayback";
import { ValueChip } from "@/components/visual-system/ValueChip";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import {
  BOUND_MAX,
  BOUND_MIN,
  COUNT_TYPE_DECL,
  INPUT_NOTES,
  INT_INPUT_MAX,
  INT_INPUT_MIN,
  LOOP_ASSUMPTIONS,
  LOOP_PRESETS,
  predictionQuestionFor,
  buildProgram,
  inputKey,
  parseCountBits,
  predictionOptions,
  presetById,
  presetInputs,
  runLoop,
  summarizeRun,
  testPlacementText,
  type CountType,
  type LoopInputs,
  type LoopPresetId,
  type FlowBox,
  type LoopProgram,
  type LoopRun,
  type LoopStep,
  type LoopVar,
} from "@/lib/sv-loop-model";
import { parseBits, type Bit4 } from "@/lib/sv-four-state-model";
import { cn } from "@/lib/utils";

export interface LoopTracerProps {
  /** The preset the tracer opens on. */
  preset?: LoopPresetId;
  /** The presets offered in the picker (default: all). The opening preset is always included. */
  presets?: LoopPresetId[];
}

const selectClass =
  "h-10 min-w-0 rounded-md border border-border bg-card px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const inputClass =
  "h-10 w-full min-w-0 rounded-md border border-input bg-card px-2 font-mono text-sm text-foreground [font-variant-ligatures:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const mono = "font-mono [font-variant-ligatures:none]";

/* ========================================================================= */
/* Figure look (DESIGN.md section 14)                                         */
/* ========================================================================= */

// Quiet glass around the tracer, lit objects inside it, one focal part. Depth is drawn with gradients and shadows
// only, and the focal part's heavier outline is a ring, so no box grows. The two trays stand on the edges of their
// column, in line with the screens above and below them, and reach past it nowhere: their border and padding take room
// from the gaps above and below them, and at the sides from inside the column (see each tray). Everything that sits on
// the amber prediction card is opaque (bg-card under its tint), so the card's hue never shows through it. Code and the
// console stay the dark code screen in both themes.
/** The lit rim and the soft shadow of an object at rest (offset 3). */
const AT_REST = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** Neutral glass: a part with no role, the foreground over the card at the quiet alphas. */
const QUIET_BODY = "bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/**
 * A tray that sits lower than the parts on it (the inputs, the flowchart): opaque, the well tint, an inset shade. Its
 * border is the parts' own hairline, never brighter than a part's rim.
 */
const TRAY =
  "border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]";
/**
 * A neutral part that is the figure's focal part (the pass counter): raised glass (offset 7), a 2.5 px outline (the
 * 1 px border and a 1.5 px ring) and a soft glow. The ring is the foreground, the strongest neutral, so the focal part's
 * outline is the strongest in the figure: the box executing now may stay cyan beside it (S3), and the trays' borders
 * are the secondary neutral.
 */
const FOCAL_GLASS =
  "border-fig-generic bg-card bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_0_0_1.5px_hsl(var(--foreground)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_14px_-3px_hsl(var(--muted-foreground)/calc(var(--fig-glow)*0.6))]";
/**
 * The loop variables as the focal part: raised glass round the label and the chips, the same 2.5 px outline in the
 * foreground drawn inside the tray (the 1 px border and a 1.5 px inset ring), so the tray stands on the column's edges
 * and its outline reaches into no gap.
 */
const FOCAL_TRAY =
  "border-fig-generic bg-card bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))] shadow-[inset_0_0_0_1.5px_hsl(var(--foreground)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_14px_-3px_hsl(var(--muted-foreground)/calc(var(--fig-glow)*0.6))]";
/** The inputs: a tray of controls on the panel's field, recessed like the flowchart's tray but with a soft hairline (it holds controls, not the drawing). */
const inputsTray = cn("rounded-xl border p-3", TRAY);
/** What happened at this step: an opaque readout of neutral glass. */
const readout = cn("rounded-xl border border-border bg-card p-3", QUIET_BODY, AT_REST);
/** A readout chip (passes, time, a variable): neutral glass at rest; it holds its own text, so its outline stays soft. */
const chipBase = "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-sm text-foreground tabular-nums";
const chipClass = cn(chipBase, "border-border bg-card", QUIET_BODY, AT_REST);
/** A flowchart box at rest: neutral glass (no role). */
const BOX_REST = cn("border-border bg-card", QUIET_BODY, AT_REST);
/** The box executing now, when another part is the figure's focal part: cyan (active) at rest, 40% of the body. */
const BOX_ACTIVE =
  "border-fig-cyan bg-card bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-cyan-body)/calc(var(--fig-obj-bottom)*0.4)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The box executing now as the figure's focal part: cyan at full strength, a 2.5 px outline (border and ring), raised (offset 7) and glowing. */
const BOX_ACTIVE_FOCAL =
  "border-fig-cyan bg-card bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_0_0_1.5px_hsl(var(--fig-cyan)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_14px_-3px_hsl(var(--fig-cyan)/calc(var(--fig-glow)*0.6))]";

/**
 * The one part each embed's lesson words point at, keyed by the preset the tracer opens on (F2C flow-control):
 * - for-continue-break (and the default): "step it and watch the flowchart", the box executing now;
 * - foreach-visit-order: "notice that m, the rightmost index, changes fastest", the loop variables;
 * - repeat-1101: "predict the pass count before each run", the pass counter.
 * It is paint only: the words, controls and behaviour are the same for every opening.
 */
type FocalPart = "flow-box" | "loop-vars" | "passes";
const FOCAL_BY_OPENING: Partial<Record<LoopPresetId, FocalPart>> = {
  "foreach-visit-order": "loop-vars",
  "repeat-1101": "passes",
};
/** The shared primitives size some controls below 40 px (segments, summaries, the speed select): size them for touch from here. */
const touchClass =
  "[@media(pointer:coarse)]:[&_button]:min-h-10 [@media(pointer:coarse)]:[&_summary]:min-h-10 [@media(pointer:coarse)]:[&_summary]:py-3 [@media(pointer:coarse)]:[&_select]:min-h-10";

const COUNT_TYPES: CountType[] = ["int", "logic4", "logic4s"];

const intError = `Type a whole number from ${INT_INPUT_MIN} to ${INT_INPUT_MAX}.`;
const parseIntText = (text: string): number | null => {
  if (!/^\s*-?\d+\s*$/.test(text)) return null;
  const v = Number(text);
  return v >= INT_INPUT_MIN && v <= INT_INPUT_MAX ? v : null;
};

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn("flex min-w-0 flex-col gap-1 text-xs font-medium text-muted-foreground", className)}>
      {label}
      {children}
    </label>
  );
}

const BIT_CUE: Record<Bit4, string> = { "0": "0", "1": "1", x: "x, unknown", z: "z, high impedance" };

/** A 4-bit literal such as 4'bxx01, drawn bit by bit with the four-state encoding (x hatched, z dashed). */
function LiteralBits({ value }: { value: string }) {
  const match = /^(\d+'b)([01xz]+)$/.exec(value);
  if (!match) return <span className="font-semibold">{value}</span>;
  const bits = parseBits(match[2]);
  return (
    <span className="inline-flex items-center gap-0.5 font-semibold" data-testid="literal-bits">
      <span>{match[1]}</span>
      {bits.map((b, i) => (
        <span key={i} data-bit={b} className={cn("inline-flex h-5 w-4 items-center justify-center rounded-sm border text-xs", bitClassName(b))}>
          {b}
        </span>
      ))}
    </span>
  );
}

function VarChip({ v }: { v: LoopVar }) {
  if (v.kind === "logic1") return <ValueChip name={v.name} value={v.value} changed={v.changed} />;
  const literal = v.kind === "logic4" ? /^\d+'b([01xz]+)$/.exec(v.value) : null;
  const unknown = literal !== null && /[xz]/.test(literal[1]);
  const bitsText = literal ? `, bits ${parseBits(literal[1]).map((b) => BIT_CUE[b]).join("; ")}` : "";
  return (
    <span
      role="img"
      className={cn(chipClass, mono, v.changed && "ring-2 ring-fig-cyan ring-offset-1 ring-offset-background")}
      aria-label={`${v.name} = ${v.value}${unknown ? `, has x or z bits${bitsText}` : ""}${v.changed ? ", just changed" : ""}`}
    >
      <span className="text-xs text-muted-foreground">{v.name}</span>
      {literal ? <LiteralBits value={v.value} /> : <span className="font-semibold">{v.value}</span>}
      {v.changed ? (
        <span aria-hidden className="text-xs text-fig-cyan-text">
          ▲
        </span>
      ) : null}
    </span>
  );
}

function Flowchart({ program, step, focal }: { program: LoopProgram; step: LoopStep; focal: FocalPart }) {
  const { edges } = program;
  const exitBox = program.boxes.find((b) => b.id === "exit");
  // Boxes before the exit: init (outside the loop, when present) and the in-loop boxes.
  const flow = program.boxes.filter((b) => b.id !== "exit");
  const renderBox = (box: FlowBox) => {
    const active = box.id === step.box;
    return (
      <div
        aria-current={active ? "step" : undefined}
        data-testid={`flow-${box.id}`}
        data-fig-focus={active && focal === "flow-box" ? "flow-box" : undefined}
        className={cn(
          "rounded-lg border px-3 py-2 transition-colors duration-200 motion-reduce:transition-none",
          active ? cn("border-l-2", focal === "flow-box" ? BOX_ACTIVE_FOCAL : BOX_ACTIVE) : BOX_REST,
        )}
      >
        <div className="flex flex-wrap items-center gap-2">
          <code className={cn(mono, "text-sm font-medium text-foreground")}>{box.code}</code>
          {active ? <span className="text-xs font-medium text-fig-cyan-text">Now</span> : null}
          {active && step.jump ? (
            <span className={cn(chipClass, "text-xs")} data-testid="jump-tag">
              <span aria-hidden>{step.jump === "continue" ? "↪" : "⇥"}</span>
              {step.jump}
            </span>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground">{box.role}</p>
        {box.next ? <p className="text-xs text-muted-foreground">{box.next}</p> : null}
      </div>
    );
  };
  return (
    // The drawing of the tracer: a recessed, opaque tray on the column's edges, in line with the screens above and
    // below. Its 1 px border and 5 px padding take 6 px of the gaps above and below it (a 6 px negative margin at the
    // top and bottom only), so the grid row keeps its height. At the sides the border and a 3 px padding sit inside
    // the column; the grid's column gap is 10 px (it was 16), which gives 3 px back to each column, so no flowchart
    // line wraps where it did not.
    <div data-fig-art="flowchart" className={cn("-my-1.5 space-y-2 rounded-xl border px-[3px] py-[5px]", TRAY)}>
      <p className="text-label text-muted-foreground">Flowchart</p>
      <ol className="space-y-1.5" aria-label="Loop flowchart">
        {flow.map((box, i) => {
          const nextBox = flow[i + 1];
          return (
            <li key={box.id} className="space-y-1.5">
              {renderBox(box)}
              {nextBox ? (
                <p aria-hidden className="pl-4 text-xs text-muted-foreground" data-testid={`flow-arrow-${box.id}-${nextBox.id}`}>
                  ↓
                </p>
              ) : (
                <p
                  className="flex items-center gap-1.5 rounded-md border border-dashed border-fig-generic px-2 py-1 text-xs text-muted-foreground"
                  data-testid="flow-loopback"
                  data-to={edges.loopBackTo}
                >
                  <span aria-hidden className="text-sm text-foreground">
                    ↑
                  </span>
                  {edges.loopBackLabel}
                </p>
              )}
            </li>
          );
        })}
        {exitBox ? (
          <li key="exit" className="space-y-1.5 pt-1">
            <div className="ml-4 space-y-0.5 border-l-2 border-dashed border-fig-generic pl-2" data-testid="flow-exit-branch">
              {edges.exitFrom.map((from) => (
                <p key={from} className="flex gap-1.5 text-xs text-muted-foreground">
                  <span aria-hidden className="text-foreground">
                    ⤷
                  </span>
                  <span>Exit from {from}</span>
                </p>
              ))}
            </div>
            <div className="ml-4">{renderBox(exitBox)}</div>
          </li>
        ) : null}
      </ol>
      <p className="text-xs text-muted-foreground" data-testid="test-placement">
        {testPlacementText(program)}
      </p>
    </div>
  );
}

function Trace({ run, stepKey, focal }: { run: LoopRun; stepKey: string; focal: FocalPart }) {
  const playback = usePlayback(run.steps.length, stepKey);
  const step = run.steps[Math.min(playback.index, run.steps.length - 1)];
  const consoleRef = useRef<HTMLDivElement>(null);
  const isLast = playback.index >= run.steps.length - 1;

  useEffect(() => {
    const el = consoleRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [playback.index]);

  const lineText = run.program.code[step.line] ?? "";

  return (
    <div className="space-y-4" data-testid="loop-trace">
      <PlaybackControls playback={playback} stepCount={run.steps.length} stepNoun="Loop step" describeStep={(i) => run.steps[i]?.what ?? ""} />

      <div className="overflow-hidden rounded-xl border border-code-border bg-code-surface text-code-foreground">
        <p className="border-b border-code-border px-3 py-1.5 text-label text-code-muted">Current line</p>
        <p className={cn(mono, "flex gap-2 px-3 py-2 text-sm")} data-testid="current-line">
          <span className="shrink-0 text-code-muted">Line {step.line + 1}</span>
          <code className="min-w-0 whitespace-pre-wrap break-words">{lineText.trim()}</code>
        </p>
      </div>

      <div className="grid gap-x-2.5 gap-y-4 grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))]">
        <Flowchart program={run.program} step={step} focal={focal} />

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2" aria-label="Loop state" role="group">
            <span
              className={focal === "passes" ? cn(chipBase, FOCAL_GLASS) : chipClass}
              data-testid="pass-counter"
              data-fig-focus={focal === "passes" ? "passes" : undefined}
            >
              <span className="text-xs text-muted-foreground">Passes</span>
              <span className="font-semibold">{step.passes}</span>
            </span>
            <span className={chipClass} data-testid="sim-time">
              <span className="text-xs text-muted-foreground">Sim time</span>
              <span className={cn(mono, "font-semibold")}>t = {step.time}</span>
            </span>
            <span className={chipClass} data-testid="statement-count">
              <span className="text-xs text-muted-foreground">Statements at t = {step.time}</span>
              <span className="font-semibold">{step.statementsAtThisTime}</span>
            </span>
          </div>

          <div
            data-fig-focus={focal === "loop-vars" ? "loop-vars" : undefined}
            className={cn(
              "space-y-1",
              // As the focal part: a tray of raised glass round the label and the chips, on the column's edges (no
              // negative margin). Its 1 px border and 5 px padding take 6 px of the 12 px gap above (the column's
              // space-y-3 sets the top margin, so it is marked important) and 6 px of the gap below (the console's top
              // margin is 6 px then), so the column keeps its height.
              focal === "loop-vars" && cn("!mt-1.5 rounded-xl border p-[5px]", FOCAL_TRAY),
            )}
          >
            <p className="text-label text-muted-foreground">Loop variables</p>
            <div className="flex flex-wrap gap-2" data-testid="loop-vars">
              {step.vars.map((v) => (
                <VarChip key={v.name} v={v} />
              ))}
            </div>
          </div>

          <div className={cn("overflow-hidden rounded-xl border border-code-border bg-code-surface text-code-foreground", focal === "loop-vars" && "!mt-1.5")}>
            <p className="border-b border-code-border px-3 py-1.5 text-label text-code-muted">Console</p>
            {/* Not live: the status line below already reads each step, including what $display prints. Focusable, so keyboard users can scroll it. */}
            <div
              ref={consoleRef}
              role="log"
              aria-live="off"
              aria-label="Console output"
              tabIndex={0}
              className={cn(mono, "max-h-40 overflow-y-auto px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}
              data-testid="console"
            >
              {step.console.length === 0 ? (
                <p className="text-code-muted">Nothing printed yet</p>
              ) : (
                step.console.map((line, i) => <p key={`${i}-${line}`}>{line}</p>)
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={readout}>
        <p className="text-sm text-foreground" data-testid="step-what">
          {step.what}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">Rule: {step.clause}, IEEE 1800-2023</p>
        {isLast ? (
          <p className="mt-2 text-sm font-medium text-foreground" data-testid="loop-result">
            Result: {summarizeRun(run)}.
          </p>
        ) : null}
      </div>

      <p role="status" aria-live="polite" className="sr-only" data-testid="trace-live">
        {`Step ${playback.index + 1} of ${run.steps.length}. ${step.what} Passes: ${step.passes}. Sim time t = ${step.time}.`}
      </p>
    </div>
  );
}

export default function LoopTracer({ preset = "for-continue-break", presets }: LoopTracerProps) {
  const offered = useMemo(() => {
    const list = presets && presets.length > 0 ? presets : LOOP_PRESETS.map((p) => p.id);
    return list.includes(preset) ? list : [preset, ...list];
  }, [preset, presets]);

  const errorId = useId();
  const focal: FocalPart = FOCAL_BY_OPENING[preset] ?? "flow-box";
  const [presetId, setPresetId] = useState<LoopPresetId>(preset);
  const [inputs, setInputs] = useState<LoopInputs>(() => presetInputs(presetById(preset)));
  const [bitsText, setBitsText] = useState(inputs.countBits);
  const [intText, setIntText] = useState(String(inputs.countInt));

  const current = presetById(presetId);
  const programId = current.program;
  const program = buildProgram(programId, inputs);

  const choosePreset = (id: LoopPresetId) => {
    const next = presetInputs(presetById(id));
    setPresetId(id);
    setInputs(next);
    setBitsText(next.countBits);
    setIntText(String(next.countInt));
  };

  const usesCount = program.inputs.includes("count");
  const usesInt = program.inputs.includes("countInt") || (usesCount && inputs.countType === "int");
  const usesBits = usesCount && inputs.countType !== "int";
  const bitsParse = parseCountBits(bitsText);
  const intValue = parseIntText(intText);
  const inputError = usesBits && !bitsParse.ok ? bitsParse.error : usesInt && intValue === null ? intError : null;

  const run = useMemo(() => (inputError ? null : runLoop(programId, inputs)), [inputError, programId, inputs]);
  const options: PredictionOption[] = useMemo(
    () => (run ? predictionOptions(programId, inputs, run).map((o) => ({ id: o.id, label: o.label, correct: o.correct, feedback: o.feedback })) : []),
    [run, programId, inputs],
  );
  const resetKey = `${presetId}|${inputKey(programId, inputs)}`;
  const codeLines: CodeTraceLine[] = program.code.map((text, i) => ({ text, key: `l${i}` }));

  return (
    <VisualFrame
      label="Loop tracer: counting loop passes"
      eyebrow="Experiment"
      title="Loop tracer"
      summary="Pick a loop and set its inputs, predict how many passes it makes and what it prints, then step through it."
      fidelity="model"
      assumptions={LOOP_ASSUMPTIONS}
      className={cn("fig-panel", touchClass)}
    >
      <div className={cn(inputsTray, "space-y-3")}>
        {offered.length > 1 ? (
          <Field label="Loop">
            <select className={selectClass} value={presetId} onChange={(e) => choosePreset(e.target.value as LoopPresetId)}>
              {offered.map((id) => (
                <option key={id} value={id}>
                  {presetById(id).label}
                </option>
              ))}
            </select>
          </Field>
        ) : (
          <p className="text-sm text-foreground">{current.label}</p>
        )}

        {usesCount ? (
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">Type of n</p>
            <SegmentedControl
              label="Type of n"
              mono
              value={inputs.countType}
              options={COUNT_TYPES.map((t) => ({ value: t, label: COUNT_TYPE_DECL[t] }))}
              onChange={(t) => setInputs((prev) => ({ ...prev, countType: t }))}
            />
          </div>
        ) : null}

        {usesBits ? (
          <Field label="Bits of n, most significant first (0, 1, x or z)">
            <input
              className={inputClass}
              value={bitsText}
              maxLength={6}
              spellCheck={false}
              autoComplete="off"
              aria-invalid={!bitsParse.ok || undefined}
              aria-describedby={!bitsParse.ok ? errorId : undefined}
              onChange={(e) => {
                const text = e.target.value;
                setBitsText(text);
                const parsed = parseCountBits(text);
                if (parsed.ok) setInputs((prev) => ({ ...prev, countBits: parsed.bits.join("") }));
              }}
            />
          </Field>
        ) : null}

        {usesInt ? (
          <Field label={`Value of int n (${INT_INPUT_MIN} to ${INT_INPUT_MAX})`}>
            <input
              className={inputClass}
              type="number"
              inputMode="numeric"
              min={INT_INPUT_MIN}
              max={INT_INPUT_MAX}
              step={1}
              value={intText}
              aria-invalid={intValue === null || undefined}
              aria-describedby={intValue === null ? errorId : undefined}
              onChange={(e) => {
                const text = e.target.value;
                setIntText(text);
                const v = parseIntText(text);
                if (v !== null) setInputs((prev) => ({ ...prev, countInt: v }));
              }}
            />
          </Field>
        ) : null}
        {usesInt ? <p className="text-xs text-muted-foreground">{INPUT_NOTES.int}</p> : null}

        {program.inputs.includes("cond") && program.condChoices ? (
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">Value of c</p>
            <SegmentedControl
              label="Value of c"
              mono
              value={program.condChoices.includes(inputs.cond) ? inputs.cond : "0"}
              options={program.condChoices.map((b) => ({ value: b, label: `1'b${b}` }))}
              onChange={(b: Bit4) => setInputs((prev) => ({ ...prev, cond: b }))}
            />
            {programId === "do-while" ? <p className="text-xs text-muted-foreground">{INPUT_NOTES.doWhileCond}</p> : null}
          </div>
        ) : null}

        {program.inputs.includes("bound") ? (
          <Field label="N in i < N">
            <select className={cn(selectClass, mono)} value={inputs.bound} onChange={(e) => setInputs((prev) => ({ ...prev, bound: Number(e.target.value) }))}>
              {Array.from({ length: BOUND_MAX - BOUND_MIN + 1 }, (_, i) => BOUND_MIN + i).map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </Field>
        ) : null}
      </div>

      <CodeTrace lines={codeLines} label="The loop" />

      {inputError ? (
        <p
          id={errorId}
          role="alert"
          className="rounded-lg border border-fig-rose bg-card bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-rose-body)/calc(var(--fig-obj-bottom)*0.4)))] px-3 py-2 text-sm text-danger shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]"
          data-testid="input-error"
        >
          {inputError}
        </p>
      ) : run ? (
        <PredictionPrompt question={predictionQuestionFor(program)} options={options} resetKey={resetKey}>
          {() => <Trace key={resetKey} run={run} stepKey={resetKey} focal={focal} />}
        </PredictionPrompt>
      ) : null}
    </VisualFrame>
  );
}
