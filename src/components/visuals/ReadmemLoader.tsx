"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";

import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import { comparisonStyles } from "@/components/visual-system/visual-language";
import {
  ARG_MODES,
  ARG_MODE_NAMES,
  ADDRESS_DIGITS_NOTE,
  QUESTION_MARK_NOTE,
  READMEM_PRESETS,
  START_ONLY_RANGE_NOTE,
  VERDICT_TEXT,
  argModeLabel,
  callText,
  declarationText,
  getReadmemPreset,
  gradePrediction,
  hexAddress,
  memorySummary,
  runPreset,
  whyItLands,
  type CellVerdict,
  type FileToken,
  type MemoryCell,
  type ReadmemArgMode,
  type ReadmemDiagnostic,
  type ReadmemRun,
} from "@/lib/sv-readmem-model";
import { cn } from "@/lib/utils";

export interface ReadmemLoaderProps {
  /** Preset id: rom-hex, at4, at10, data-hex, short, sized or out-of-range. */
  preset?: string;
  /** Start and finish arguments to begin with; defaults to the preset's own. */
  mode?: ReadmemArgMode;
  /** Show the file picker so the learner can try the other presets. */
  showPresetPicker?: boolean;
}

export const READMEM_ASSUMPTIONS = [
  "Every placement is computed by the sv-readmem-model from IEEE 1800-2023 §21.4 (loading memory array data from a file), with §5.7.1 for the digits of a number and §6.8, Table 6-7 for the x that a logic word holds before anything writes it.",
  "The memory is a one-dimensional unpacked array of logic words indexed from 0, and the call is $readmemh. Multidimensional arrays (§21.4.3), 2-state words (§21.4.2), dynamic and associative arrays (§21.4.1) and $readmemb are not modelled.",
  "Where the file breaks the format (a sized or based number, a bad @ line, any other character), §21.4 says the file shall not hold it but not how a tool reacts. The model stops loading at that token, so later cells keep their old values.",
  "Where loading runs past the highest address or past the finish address, or an @ address lies outside the memory with no range in the call, §21.4 does not say what a tool does with the words left over. The model stops and marks the note as the model's, not the standard's.",
  START_ONLY_RANGE_NOTE,
  ADDRESS_DIGITS_NOTE,
  QUESTION_MARK_NOTE,
  "When an @ outside the call's range terminates the load, §21.4 does not say whether the words already loaded stay; the model keeps them.",
  "Padding a short number and dropping extra digits follow the sized-literal rule of §5.7.1; §21.4 only says x, z and _ work as in source text, so this is the model's reading.",
];

// ---------------------------------------------------------------------------
// Figure look (DESIGN.md section 14): quiet glass around the lab, lit objects inside it, one focal part: the cell
// under the load pointer. Paint only: no class here adds a border, padding, margin or text size, so no box changes
// size (the memory well's padding is paid back by an equal negative margin).
// ---------------------------------------------------------------------------

/** An object at rest: the lit rim and a soft shadow (offset 3). */
const rim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** Neutral glass: the primary colour over the card, no hue. */
const quietBody = "bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** A panel with no role (the prediction, the verdict, the stepper, the report): neutral glass with a lit rim, no rise. */
const readout = cn("border-border bg-card", quietBody, "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight))]");
/** The dark code screens (the call and the file) stay the code screen in both themes; they rest on the stage. */
const codeScreen = "rounded-xl border border-code-border bg-code-surface shadow-[0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";

/**
 * The memory cells. The background stops inside the outline (bg-clip-padding), so each outline reads against the
 * well behind it. X keeps the rose hatch on a neutral glass outline, so sixteen cells nothing has written do not
 * make a wall of rose; a known number is a multi-bit value, an indigo object at rest; Z keeps the amber dash.
 */
const cellTones: Record<ReturnType<typeof cellTone>, string> = {
  unknown:
    "border-fig-generic bg-card bg-clip-padding bg-[repeating-linear-gradient(135deg,hsl(var(--fig-rose)/0.16)_0_4px,transparent_4px_8px)] text-fig-rose-text",
  highz:
    "border-dashed border-fig-amber bg-card bg-clip-padding bg-[linear-gradient(hsl(var(--fig-amber-fill)),hsl(var(--fig-amber-fill)))] text-fig-amber-text",
  known:
    "border-fig-indigo bg-card bg-clip-padding bg-[linear-gradient(180deg,hsl(var(--fig-indigo-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-indigo-body)/calc(var(--fig-obj-bottom)*0.4)))] text-foreground",
};
/** The digits of a known number take the indigo text colour, as a bus value does. */
const digitTones: Record<ReturnType<typeof cellTone>, string> = { unknown: "", highz: "", known: "text-fig-indigo-text" };
/**
 * The load pointer, the focal part once the file is revealed (cyan means active): a cyan outline and a 1.5 px cyan
 * frame inside it (2.5 px in all, drawn as a shadow, so the cell keeps its size), raised (offset 7), with the glow.
 * A known number under it is lit at full strength.
 */
const pointerCell =
  "border-fig-cyan border-l-fig-cyan shadow-[inset_0_0_0_1.5px_hsl(var(--fig-cyan)),inset_0_2px_hsl(var(--fig-obj-highlight)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_14px_-3px_hsl(var(--fig-cyan)/calc(var(--fig-glow)*0.6))]";
const pointerKnownBody =
  "bg-[linear-gradient(180deg,hsl(var(--fig-indigo-body)/var(--fig-obj-top)),hsl(var(--fig-indigo-body)/var(--fig-obj-bottom)))]";
/** A picked cell before the reveal (a pressed toggle, so cyan): the cyan outline and a 1 px frame, at rest, no glow. */
const pickedCell =
  "border-fig-cyan border-l-fig-cyan shadow-[inset_0_0_0_1px_hsl(var(--fig-cyan)),inset_0_2px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The memory sits in a well, the tray the cells rest in; its padding is paid back by the negative margin. */
const memoryWell = "-mx-1.5 -my-1 rounded-xl bg-[hsl(var(--fig-well))] px-1.5 py-1 shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]";

const mono = "font-mono [font-variant-ligatures:none]";
const panel = cn("rounded-xl border p-3", readout);
const buttonClass = cn(
  "inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-disabled:cursor-not-allowed aria-disabled:opacity-40 motion-reduce:transition-none",
  quietBody,
  rim,
);
/** A scroll container a keyboard can reach and scroll (it overflows at 390 px). */
const scrollPre = "overflow-x-auto px-3 py-2 text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring";
/** The one primary action, a lit cyan object; its outline is an inset shadow, so the button keeps the size it had with no border. */
const primaryButtonClass =
  "inline-flex min-h-10 items-center justify-center rounded-lg bg-card bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))] px-3 py-2 text-sm font-medium text-foreground shadow-[inset_0_0_0_1px_hsl(var(--fig-cyan)),inset_0_2px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none";
const selectClass =
  "h-10 min-w-0 max-w-full rounded-md border border-input bg-card px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
/** SegmentedControl and the frame's disclosure size below 40 px: give them a touch target from here. */
const touchTargets = "[@media(pointer:coarse)]:[&_button]:min-h-10 [@media(pointer:coarse)]:[&_summary]:min-h-10 [@media(pointer:coarse)]:[&_summary]:py-3";

const verdictHeadingClass = "rounded-sm text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const SEVERITY_LABEL: Record<ReadmemDiagnostic["severity"], { glyph: string; text: string; className: string }> = {
  error: { glyph: "✕", text: "Error", className: "text-fig-rose-text" },
  warning: { glyph: "▲", text: "Warning", className: "text-fig-amber-text" },
  note: { glyph: "ⓘ", text: "Note", className: "text-muted-foreground" },
};

function DiagnosticLine({ diagnostic }: { diagnostic: ReadmemDiagnostic }) {
  const s = SEVERITY_LABEL[diagnostic.severity];
  return (
    <p className="text-sm text-foreground">
      <span className={cn("mr-1.5 font-medium", s.className)}>
        <span aria-hidden>{s.glyph} </span>
        {s.text}
        {diagnostic.basis === "model" ? " (the model's reading: the standard does not settle this)" : ""}:
      </span>
      {diagnostic.message} <span className="text-muted-foreground">({diagnostic.clause})</span>
    </p>
  );
}

/** X is the rose hatch and Z the amber dash of the visual language; a word holding both reads as X. */
export function cellTone(cell: MemoryCell): "known" | "unknown" | "highz" {
  if (!cell.written || /[xX]/.test(cell.digits)) return "unknown";
  if (/[zZ]/.test(cell.digits)) return "highz";
  return "known";
}

/** Match is emerald and mismatch rose, in the figure text colours (the glyphs ✓ and ✕ carry them too). */
const MATCH_TEXT = "text-fig-emerald-text";
const MISMATCH_TEXT = "text-fig-rose-text";
const VERDICT_CLASS: Record<CellVerdict, string> = {
  hit: MATCH_TEXT,
  missed: MISMATCH_TEXT,
  extra: MISMATCH_TEXT,
  quiet: "",
};

function FilePane({ run, text, fileName, currentToken, revealed, reachedTokens }: { run: ReadmemRun; text: string; fileName: string; currentToken: number | null; revealed: boolean; reachedTokens: number }) {
  const file = useMemo(() => {
    const parts: React.ReactNode[] = [];
    let at = 0;
    run.tokens.forEach((t: FileToken) => {
      if (t.from > at) parts.push(text.slice(at, t.from));
      const isCurrent = revealed && currentToken === t.index;
      const notReached = revealed && t.index >= reachedTokens && !isCurrent;
      parts.push(
        <span
          key={t.index}
          data-token={t.index}
          data-current={isCurrent ? "true" : undefined}
          className={cn(
            "rounded-sm",
            t.kind === "comment" || notReached ? "text-code-muted" : "text-code-foreground",
            isCurrent && "bg-code-border underline decoration-2 underline-offset-4",
          )}
        >
          {t.text}
        </span>,
      );
      at = t.to;
    });
    if (at < text.length) parts.push(text.slice(at));
    return parts;
  }, [run, text, currentToken, revealed, reachedTokens]);

  return (
    <div className={cn("min-w-0", codeScreen)}>
      <p className="border-b border-code-border px-3 py-1.5 text-xs text-code-muted">{fileName}</p>
      <pre role="region" tabIndex={0} className={cn(scrollPre, mono)} aria-label={`Contents of ${fileName}`} data-testid="readmem-file">
        {file}
      </pre>
    </div>
  );
}

export default function ReadmemLoader({ preset: presetProp, mode: modeProp, showPresetPicker = true }: ReadmemLoaderProps) {
  const headingId = useId();
  const initial = getReadmemPreset(presetProp);
  const [presetId, setPresetId] = useState(initial.id);
  const [mode, setMode] = useState<ReadmemArgMode>(modeProp ?? initial.defaultMode);
  const [picks, setPicks] = useState<Set<number>>(() => new Set());
  const [phase, setPhase] = useState<"predict" | "checked" | "skipped">("predict");
  const [stepIndex, setStepIndex] = useState(0);
  /**
   * Set by the buttons that swap the prediction area for the verdict or back.
   * The button that had the focus unmounts, so the focus moves to what replaces it
   * instead of falling to the page. Changing the file or the arguments leaves the
   * focus where it is, on a control that stays mounted.
   */
  const pendingFocus = useRef<"verdict" | "prompt" | null>(null);
  const verdictRef = useRef<HTMLParagraphElement>(null);
  const promptRef = useRef<HTMLParagraphElement>(null);

  const preset = getReadmemPreset(presetId);
  const run = useMemo(() => runPreset(preset, mode), [preset, mode]);
  const revealed = phase !== "predict";
  const grade = useMemo(() => gradePrediction(run, picks), [run, picks]);
  const step = run.steps[Math.min(stepIndex, run.steps.length - 1)];
  const lastStep = run.steps.length - 1;
  const reachedTokens = step.tokenIndex !== null ? step.tokenIndex : step.kind === "start" ? 0 : run.tokens.length;

  useEffect(() => {
    const target = pendingFocus.current;
    pendingFocus.current = null;
    if (target === "verdict" && phase !== "predict") verdictRef.current?.focus();
    if (target === "prompt" && phase === "predict") promptRef.current?.focus();
  }, [phase]);

  const resetPrediction = () => {
    setPicks(new Set());
    setPhase("predict");
    setStepIndex(0);
  };

  const reveal = (next: "checked" | "skipped") => {
    pendingFocus.current = "verdict";
    setPhase(next);
  };

  const predictAgain = () => {
    pendingFocus.current = "prompt";
    resetPrediction();
  };

  /** A step button at the end of its range stays focusable and does nothing, so the focus never drops out of the frame. */
  const stepTo = (target: number) => () => setStepIndex(Math.max(0, Math.min(lastStep, target)));

  const choosePreset = (id: string) => {
    const next = getReadmemPreset(id);
    setPresetId(next.id);
    setMode(next.defaultMode);
    resetPrediction();
  };

  const chooseMode = (m: ReadmemArgMode) => {
    setMode(m);
    resetPrediction();
  };

  const togglePick = (address: number) => {
    setPicks((prev) => {
      const next = new Set(prev);
      if (next.has(address)) next.delete(address);
      else next.add(address);
      return next;
    });
  };

  const pickedList = [...picks].sort((a, b) => a - b);
  const call = callText(preset.fileName, preset.memory, run.call);
  const pointerText =
    step.pointer >= 0 && step.pointer < run.memory.depth
      ? `Pointer: address ${step.pointer} (@${hexAddress(step.pointer)})`
      : `Pointer: ${step.pointer}, outside ${run.memory.name} [0:${run.memory.depth - 1}]`;

  const liveText = !revealed
    ? `${picks.size === 0 ? "No cells picked" : `Picked: ${pickedList.join(", ")}`}.`
    : // The focused verdict heading already reads the verdict, so the live region carries only the step.
      `Step ${stepIndex + 1} of ${run.steps.length}: ${step.message}`;

  return (
    <VisualFrame
      label="Readmem loader: where $readmemh puts each number"
      eyebrow="Experiment · predict then reveal"
      title="Where $readmemh puts each number"
      summary="The call's start and finish set where the load pointer begins and which way it moves, and an @ line in the file moves the pointer without changing that direction (IEEE 1800-2023 §21.4). Click the cells you think the file will write, then step through the file one token at a time."
      fidelity="model"
      assumptions={READMEM_ASSUMPTIONS}
      className={cn("fig-panel", touchTargets)}
    >
      <p role="status" aria-live="polite" className="sr-only" data-testid="readmem-live">
        {liveText}
      </p>

      <div className="grid gap-3">
        {showPresetPicker ? (
          <label className="flex flex-wrap items-center gap-2 text-sm text-foreground">
            <span className="font-medium">File</span>
            <select className={selectClass} value={presetId} onChange={(e) => choosePreset(e.target.value)}>
              {READMEM_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <div className="grid gap-1.5">
          <p className="text-sm font-medium text-foreground">Start and finish arguments</p>
          <SegmentedControl
            label="Start and finish arguments"
            value={mode}
            onChange={chooseMode}
            options={ARG_MODES.map((m) => ({
              value: m,
              label: (
                <span>
                  {ARG_MODE_NAMES[m]} <span className={mono}>({argModeLabel(preset, m)})</span>
                </span>
              ),
              ariaLabel: `${ARG_MODE_NAMES[m]}: ${argModeLabel(preset, m)}`,
            }))}
          />
        </div>
      </div>

      <div className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="grid min-w-0 content-start gap-3">
          <div className={cn("min-w-0", codeScreen)}>
            <p className="border-b border-code-border px-3 py-1.5 text-xs text-code-muted">The call</p>
            <pre role="region" tabIndex={0} aria-label="The call" className={cn(scrollPre, "text-code-foreground", mono)} data-testid="readmem-call">
              {declarationText(preset.memory)}
              {"\n"}
              {call}
            </pre>
          </div>
          <FilePane run={run} text={preset.file} fileName={preset.fileName} currentToken={step.tokenIndex} revealed={revealed} reachedTokens={reachedTokens} />
        </div>

        <div className="grid min-w-0 content-start gap-2">
          <h4 id={headingId} className="text-sm font-semibold text-foreground">
            {preset.memory.name} [0:{preset.memory.depth - 1}]
            {revealed ? ` after step ${stepIndex + 1} of ${run.steps.length}` : ": click where values will land"}
          </h4>
          <ul aria-labelledby={headingId} className={cn("grid grid-cols-4 gap-1.5 sm:grid-cols-8", memoryWell)} data-fig-art="">
            {step.cells.map((cell: MemoryCell) => {
              const a = cell.address;
              const picked = picks.has(a);
              const isPointer = revealed && step.pointer === a;
              // Only a checked prediction is graded: a reveal without predicting shows no verdict marks.
              const verdict = phase === "checked" ? grade.verdicts[a] : "quiet";
              const tone = cellTone(cell);
              const cellBody = (
                <>
                  <span className={cn("block text-xs text-muted-foreground", mono)}>
                    {isPointer ? <span aria-hidden className="text-fig-cyan-text">▸ </span> : null}[{a}] @{hexAddress(a)}
                  </span>
                  <span className={cn("block text-sm", mono, digitTones[tone])}>{cell.digits}</span>
                  {!revealed && picked ? <span className="block text-xs font-medium text-fig-cyan-text">● Picked</span> : null}
                  {verdict !== "quiet" ? <span className={cn("block text-xs font-medium", VERDICT_CLASS[verdict])}>{VERDICT_TEXT[verdict]}</span> : null}
                </>
              );
              const cellClass = cn(
                "block w-full min-h-10 rounded-md border px-1.5 py-1 text-left",
                cellTones[tone],
                rim,
                (isPointer || (!revealed && picked)) && "border-l-2",
                !revealed && picked && pickedCell,
                isPointer && pointerCell,
                isPointer && tone === "known" && pointerKnownBody,
              );
              const describe = `Address ${a}, @${hexAddress(a)}: ${cell.written ? `written, ${cell.digits}` : `not written, ${cell.digits}`}${isPointer ? ", load pointer here" : ""}${verdict !== "quiet" ? `, ${VERDICT_TEXT[verdict].slice(2)}` : ""}`;
              return (
                <li key={a} className="min-w-0">
                  {!revealed ? (
                    <button
                      type="button"
                      aria-pressed={picked}
                      aria-label={`Address ${a}, @${hexAddress(a)}`}
                      onClick={() => togglePick(a)}
                      className={cn(cellClass, "transition-colors hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none")}
                    >
                      {cellBody}
                    </button>
                  ) : (
                    <div className={cellClass} aria-label={describe} role="group" data-testid={`cell-${a}`} data-fig-focus={isPointer ? "load-pointer" : undefined}>
                      {cellBody}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="text-xs text-muted-foreground" data-testid="readmem-legend">
            Hatched cells hold x bits: {run.steps[0].cells[0].digits} for a logic word that nothing has written (IEEE 1800-2023 §6.8, Table 6-7), or a number written from the file with x digits (IEEE 1800-2023 §21.4). Dashed cells hold a number from the file with z digits and no x. Solid cells hold a fully known number from the file.
          </p>
          {revealed ? (
            <p className="text-sm text-foreground" data-testid="readmem-memory-summary">
              In words: {memorySummary(run, stepIndex)}
            </p>
          ) : null}
        </div>
      </div>

      {!revealed ? (
        <div className={cn(panel, "grid gap-2")}>
          <p ref={promptRef} tabIndex={-1} className="rounded-sm text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" data-testid="readmem-prompt">
            Predict: which cells will the file write? Click each one ({picks.size === 0 ? "none picked; that is a valid answer" : `picked: ${pickedList.join(", ")}`}).
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={primaryButtonClass} onClick={() => reveal("checked")}>
              Check my prediction
            </button>
            <button type="button" className={buttonClass} onClick={() => setPicks(new Set())} aria-disabled={picks.size === 0}>
              Clear picks
            </button>
            <button type="button" className={buttonClass} onClick={() => reveal("skipped")}>
              Reveal without predicting
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className={cn(panel, "grid gap-2")} data-testid="readmem-verdict">
            {phase === "checked" ? (
              <>
                <p ref={verdictRef} tabIndex={-1} className={verdictHeadingClass} data-testid="readmem-verdict-heading">
                  <span aria-hidden className={grade.correct ? MATCH_TEXT : MISMATCH_TEXT}>
                    {grade.correct ? comparisonStyles.match.glyph : comparisonStyles.mismatch.glyph}{" "}
                  </span>
                  {grade.headline}
                </p>
                <ul className="grid gap-1 text-sm text-foreground">
                  {grade.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <p ref={verdictRef} tabIndex={-1} className={verdictHeadingClass} data-testid="readmem-verdict-heading">
                  Revealed without a prediction.
                </p>
                <p className="text-sm text-foreground">{whyItLands(run)}</p>
              </>
            )}
            <div>
              <button type="button" className={buttonClass} onClick={predictAgain}>
                Predict again
              </button>
            </div>
          </div>

          <div className={cn(panel, "grid gap-3")}>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Step through the file">
              <button type="button" className={buttonClass} onClick={stepTo(0)} aria-disabled={stepIndex === 0}>
                Back to the start
              </button>
              <button type="button" className={buttonClass} onClick={stepTo(stepIndex - 1)} aria-disabled={stepIndex === 0}>
                Previous token
              </button>
              <button type="button" className={buttonClass} onClick={stepTo(stepIndex + 1)} aria-disabled={stepIndex === lastStep}>
                Next token
              </button>
              <button type="button" className={buttonClass} onClick={stepTo(lastStep)} aria-disabled={stepIndex === lastStep}>
                Jump to the end
              </button>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={lastStep}
                value={stepIndex}
                onChange={(e) => setStepIndex(Number(e.target.value))}
                aria-label="Load step"
                aria-valuetext={`Step ${stepIndex + 1} of ${run.steps.length}`}
                className="h-10 min-w-0 flex-1 cursor-pointer accent-[hsl(var(--fig-cyan))]"
              />
              <span className={cn("whitespace-nowrap text-xs tabular-nums text-muted-foreground", mono)} aria-hidden>
                {stepIndex + 1}/{run.steps.length}
              </span>
            </div>
            <div className="grid gap-1" data-testid="readmem-step">
              <p className="text-xs text-muted-foreground">
                Step {stepIndex + 1} of {run.steps.length} · {pointerText}
              </p>
              <p className="text-sm text-foreground">{step.message}</p>
              {step.diagnostics.map((d, i) => (
                <DiagnosticLine key={`${i}-${d.basis}`} diagnostic={d} />
              ))}
            </div>
          </div>

          <div className={cn(panel, "grid gap-1.5")} data-testid="readmem-diagnostics">
            <p className="text-sm font-semibold text-foreground">What the load reports</p>
            {run.diagnostics.length === 0 ? (
              <p className="text-sm text-muted-foreground">No error, warning or note for this file and call.</p>
            ) : (
              run.diagnostics.map((d, i) => <DiagnosticLine key={`${i}-${d.basis}`} diagnostic={d} />)
            )}
          </div>
        </>
      )}
    </VisualFrame>
  );
}
