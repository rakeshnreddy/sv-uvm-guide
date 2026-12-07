"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

import { CodeTrace } from "@/components/visual-system/CodeTrace";
import { PredictionPrompt } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { classifyValue, valueStyles } from "@/components/visual-system/visual-language";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import {
  ARRAY_METHODS,
  createMethodArray,
  evaluateMethod,
  formatMethodResult,
  methodArrayDeclaration,
  methodDataPreset,
  predictMethod,
  WITH_CLAUSES,
  withChoicesFor,
  type ArrayMethodName,
  type MethodArray,
  type MethodArrayKind,
  type MethodElemTypeId,
  type MethodFamily,
  type WithClauseId,
} from "@/lib/sv-array-methods-model";
import { SV_ELEM_TYPES, wrapToWidth } from "@/lib/systemverilog-array-model";
import { cn } from "@/lib/utils";

const FAMILY_METHODS: Record<MethodFamily, ArrayMethodName[]> = {
  locator: ["find", "find_index", "find_first", "find_first_index", "find_last", "find_last_index", "min", "max", "unique", "unique_index"],
  ordering: ["sort", "rsort", "reverse", "shuffle"],
  reduction: ["sum", "product", "and", "or", "xor"],
};

const familyOptions = [
  { value: "locator" as const, label: "Locate (returns a queue)" },
  { value: "ordering" as const, label: "Reorder (void, in place)" },
  { value: "reduction" as const, label: "Reduce (one value)" },
];

const ASSUMPTIONS = [
  "Implements IEEE 1800-2023 §7.12.1 (locator), §7.12.2 (ordering) and §7.12.3 (reduction) methods, including return types and result widths.",
  "Where the LRM leaves something unspecified (unique() order, which tied element min/max returns, sort stability, shuffle randomness) the model makes a fixed choice and says so.",
  "Integer elements only; struct elements and iterator/index arguments are not modelled.",
];

/*
 * Figure paint (DESIGN.md sections 13 and 14). Before the reveal the picture is the array: its elements are
 * multi-bit values, so lit indigo objects in a recessed well. After the reveal the focal part is the result: the
 * value is the lit, raised, glowing indigo plate and the return type sits beside it on neutral glass (a type name
 * has no protected colour). The elements the method selected are raised with a neutral ring in the foreground colour
 * (DESIGN.md section 13, "Selection and focus"): the cyan ring is kept for a value a step just wrote, and nothing is
 * written here. Rose marks the silent overflow
 * and the compile error, and the ✓ line of a result that fits is emerald (ok). Everything else rests at 40%.
 */
const RIM = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
const RAISED = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow))]";
const INDIGO_FULL =
  "border-fig-indigo text-fig-indigo-text bg-[linear-gradient(180deg,hsl(var(--fig-indigo-body)/var(--fig-obj-top)),hsl(var(--fig-indigo-body)/var(--fig-obj-bottom)))]";
/** A part at rest keeps its hue at 40% (DESIGN.md section 14, rule 1). */
const INDIGO_REST =
  "border-fig-indigo text-fig-indigo-text bg-[linear-gradient(180deg,hsl(var(--fig-indigo-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-indigo-body)/calc(var(--fig-obj-bottom)*0.4)))]";
const ROSE_FULL =
  "border-fig-rose text-fig-rose-text bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/var(--fig-obj-top)),hsl(var(--fig-rose-body)/var(--fig-obj-bottom)))]";
/** Neutral glass for a part with no protected meaning (the return type). */
const QUIET_GLASS =
  "border-fig-generic bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** The focal result: raised (7 px), with a soft glow in its own hue. */
const FOCAL_INDIGO =
  "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow)),0_0_14px_-2px_hsl(var(--fig-indigo)/var(--fig-glow))]";
const FOCAL_ROSE =
  "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow)),0_0_14px_-2px_hsl(var(--fig-rose)/var(--fig-glow))]";
/** A recessed well on the panel: the screen the array sits on. */
const WELL = "border border-fig-generic bg-[hsl(var(--fig-well))] shadow-[inset_0_2px_6px_hsl(var(--fig-obj-shadow))]";
/** The same well inside the tinted prediction box: an opaque card floor, so the amber does not show through. */
const WELL_ON_CARD = "border border-fig-generic bg-card shadow-[inset_0_2px_6px_hsl(var(--fig-obj-shadow))]";

type CellPaint = "lit" | "rest" | "selected";

/**
 * One element. It draws the kit's ValueChip box (same padding, font, text and aria-label) as a multi-bit value:
 * the kit chip would draw an element that holds 0 or 1 as a slate or cyan logic bit.
 */
function ElementCell({ name, value, paint }: { name: string; value: number; paint: CellPaint }) {
  const kind = classifyValue(value);
  const shown = String(value);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-sm tabular-nums",
        paint === "rest" ? INDIGO_REST : INDIGO_FULL,
        paint === "selected" ? cn(RAISED, "ring-2 ring-foreground ring-offset-2 ring-offset-card") : RIM,
      )}
      aria-label={`${name} = ${shown}${kind === "unknown" || kind === "highz" ? `, ${valueStyles[kind].cue}` : ""}`}
    >
      <span className="text-xs">{name}</span>
      <span className="font-semibold">{shown}</span>
    </span>
  );
}

function DataStrip({
  array,
  highlight,
  label,
  paint = "lit",
  focus,
}: {
  array: MethodArray;
  highlight: number[];
  label: string;
  /** How the elements that the method did not select are drawn. */
  paint?: Exclude<CellPaint, "selected">;
  /** Declares this strip the focal part of the current state (data-fig-focus). */
  focus?: string;
}) {
  return (
    <div
      role="group"
      aria-label={`${label}: ${array.values.map((v, i) => `${array.kind === "assoc" ? `"${array.keys[i]}"` : `[${i}]`} ${v}`).join(", ")}`}
      data-fig-focus={focus}
      className="flex min-w-0 flex-wrap items-center gap-1.5"
    >
      <span className="mr-1 text-label text-muted-foreground">{label}</span>
      {array.values.map((v, i) => (
        <span key={i} className="rounded-md">
          <ElementCell name={array.kind === "assoc" ? `"${array.keys[i]}"` : `[${i}]`} value={v} paint={highlight.includes(i) ? "selected" : paint} />
          {highlight.includes(i) ? <span className="sr-only"> (selected by the method)</span> : null}
        </span>
      ))}
    </div>
  );
}

/** Mounted only inside the revealed content of the prediction: tells the explorer that the result is on screen. */
function RevealSignal({ onReveal }: { onReveal: () => void }) {
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    onReveal();
  }, [onReveal]);
  return null;
}

export default function ArrayMethodExplorer() {
  const [kind, setKind] = useState<MethodArrayKind>("queue");
  const [elemType, setElemType] = useState<MethodElemTypeId>("bit8");
  const [values, setValues] = useState<number[]>(methodDataPreset("bit8"));
  const [family, setFamily] = useState<MethodFamily>("reduction");
  const [method, setMethod] = useState<ArrayMethodName>("sum");
  const [withId, setWithId] = useState<WithClauseId>("none");
  const [seed, setSeed] = useState(1);
  const [draft, setDraft] = useState(values.join(", "));
  const [draftError, setDraftError] = useState<string | null>(null);

  const array = useMemo(() => createMethodArray(kind, elemType, values), [kind, elemType, values]);
  const outcome = useMemo(() => evaluateMethod(array, method, withId, seed), [array, method, withId, seed]);
  const prediction = useMemo(() => predictMethod(array, method, withId, seed), [array, method, withId, seed]);
  const resetKey = `${kind}|${elemType}|${values.join(",")}|${method}|${withId}|${seed}`;
  /** The resetKey whose result is on screen. Before the reveal the array is the focal part; after it, the result. */
  const [revealedKey, setRevealedKey] = useState<string | null>(null);
  const revealed = revealedKey === resetKey;
  const onReveal = React.useCallback(() => setRevealedKey(resetKey), [resetKey]);

  const chooseType = (t: MethodElemTypeId) => {
    const preset = methodDataPreset(t);
    setElemType(t);
    setValues(preset);
    setDraft(preset.join(", "));
    setDraftError(null);
  };

  const chooseFamily = (f: MethodFamily) => {
    setFamily(f);
    const m = FAMILY_METHODS[f][0];
    setMethod(m);
    setWithId(withChoicesFor(m)[0]);
  };

  const chooseMethod = (m: ArrayMethodName) => {
    setMethod(m);
    if (!withChoicesFor(m).includes(withId)) setWithId(withChoicesFor(m)[0]);
  };

  const applyDraft = () => {
    const parts = draft.split(/[\s,]+/).filter(Boolean).map(Number);
    if (parts.length < 2 || parts.length > 8 || parts.some((n) => !Number.isInteger(n))) {
      setDraftError("Enter 2 to 8 integers separated by commas.");
      return;
    }
    const t = SV_ELEM_TYPES[elemType];
    const wrapped = parts.map((n) => wrapToWidth(n, t.width, t.signed));
    setValues(wrapped);
    setDraft(wrapped.join(", "));
    setDraftError(wrapped.some((v, i) => v !== parts[i]) ? `Values were wrapped to fit ${t.decl}.` : null);
  };

  const withOptions = withChoicesFor(method).map((w) => ({
    value: w,
    label: w === "none" ? "no with clause" : `with (${WITH_CLAUSES[w].text})`,
  }));

  const scalar = outcome.scalar;

  return (
    <VisualFrame
      label="Array method explorer"
      eyebrow="Experiment"
      title="Array method explorer: return types and result widths"
      summary="Pick an array, a method and a with clause. Predict the result before you see it: most bugs here are a wrong return type or a sum that silently wraps."
      fidelity="model"
      assumptions={ASSUMPTIONS}
      className="fig-panel"
    >
      <div className="space-y-4" data-testid="array-method-explorer">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <SegmentedControl
            label="Array kind"
            mono
            options={[
              { value: "queue", label: "data[$]" },
              { value: "assoc", label: "data[string]" },
            ]}
            value={kind}
            onChange={setKind}
          />
          <SegmentedControl
            label="Element type"
            mono
            options={(["int", "byte", "bit8"] as const).map((t) => ({ value: t, label: SV_ELEM_TYPES[t].decl }))}
            value={elemType}
            onChange={chooseType}
          />
        </div>

        <div className="flex flex-wrap items-end gap-2">
          <label className="flex min-w-0 flex-col gap-1 text-xs text-muted-foreground">
            Values (2–8 integers)
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-invalid={draftError !== null && !draftError.startsWith("Values were")}
              className="h-10 w-64 max-w-full rounded-md border border-border bg-background px-2 font-mono text-sm text-foreground [font-variant-ligatures:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <button type="button" onClick={applyDraft} className="min-h-10 rounded-lg border border-border/70 px-3 text-xs hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Use these values
          </button>
          {draftError ? <p className="w-full text-xs text-warning">⚠ {draftError}</p> : null}
        </div>

        <SegmentedControl label="Method family" options={familyOptions} value={family} onChange={chooseFamily} />
        <SegmentedControl
          label="Method"
          mono
          options={FAMILY_METHODS[family].map((m) => ({ value: m, label: `${m}()` }))}
          value={method}
          onChange={chooseMethod}
        />
        <SegmentedControl label="With clause" mono options={withOptions} value={withId} onChange={setWithId} />

        <CodeTrace
          label="Declaration and call"
          lines={[
            { text: methodArrayDeclaration(array), key: "decl" },
            { text: outcome.statement, key: "call" },
          ]}
          activeKey="call"
        />
        {/* The well's padding and border hang into the gaps around it (negative margins in a flow root), so the
            explorer keeps its reserved height. */}
        <div className="flow-root">
          <div className={cn("-my-[7px] rounded-lg px-2 py-1.5", WELL)} data-fig-art="">
            <DataStrip array={array} highlight={[]} label="data" paint={revealed ? "rest" : "lit"} focus={revealed ? undefined : "data"} />
          </div>
        </div>

        <PredictionPrompt
          resetKey={resetKey}
          question={<span className="[font-variant-ligatures:none]">{prediction.question.replace(/`/g, "")}</span>}
          options={prediction.options}
        >
          <div className={cn("space-y-3 rounded-xl p-3 text-sm", WELL_ON_CARD)} aria-live="polite" data-fig-art="">
            <RevealSignal onReveal={onReveal} />
            <div className="space-y-2.5" data-fig-focus="result">
              <p className="flex flex-wrap items-center gap-2">
                <span className="text-label text-muted-foreground">Returns</span>
                <code className={cn("rounded-md border px-2 py-0.5 font-mono text-sm text-foreground [font-variant-ligatures:none]", QUIET_GLASS, RIM)}>
                  {outcome.returnType}
                </code>
              </p>
              {outcome.kind === "error" ? (
                <p className={cn("w-fit max-w-full rounded-xl border-2 px-3 py-1.5 text-sm", ROSE_FULL, FOCAL_ROSE)}>
                  <span aria-hidden>✕</span> {outcome.error?.text} <span>{outcome.error?.clause}</span>
                </p>
              ) : (
                <p
                  className={cn("w-fit max-w-full rounded-lg border-2 px-3 py-1 font-mono text-lg font-semibold [font-variant-ligatures:none] [overflow-wrap:anywhere]", INDIGO_FULL, FOCAL_INDIGO)}
                  data-testid="array-method-result"
                >
                  {formatMethodResult(outcome)}
                </p>
              )}
              {scalar ? (
                <p className={cn("text-xs", scalar.overflow ? cn("w-fit max-w-full rounded-lg border border-fig-rose bg-fig-rose-fill px-2.5 py-1 text-fig-rose-text", RIM) : "text-fig-emerald-text")}>
                  {scalar.overflow ? "✕ Overflow, silently: " : "✓ "}exact value {scalar.exact}, result type {scalar.typeText} ({scalar.width} bit{scalar.width === 1 ? "" : "s"}
                  {scalar.signed ? ", signed" : ", unsigned"}){scalar.overflow ? ` → ${scalar.value}. No warning is issued.` : "."}
                </p>
              ) : null}
            </div>
            {outcome.kind === "void" ? <DataStrip array={{ ...array, values: outcome.after }} highlight={[]} label="data after" /> : null}
            {outcome.kind === "queue" || outcome.kind === "scalar" ? <DataStrip array={array} highlight={outcome.highlight} label="selected" paint="rest" /> : null}
            <p className="text-foreground">
              <strong>Why: </strong>
              {outcome.why} <span className="text-xs text-muted-foreground">({outcome.clause})</span>
            </p>
            {outcome.notes.length > 0 ? (
              <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
                {outcome.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            ) : null}
            <div className="flex flex-wrap gap-2">
              {outcome.kind === "void" ? (
                <button
                  type="button"
                  onClick={() => {
                    setValues(outcome.after);
                    setDraft(outcome.after.join(", "));
                  }}
                  className="min-h-10 rounded-lg border border-border/70 px-3 text-xs hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Keep this order in data
                </button>
              ) : null}
              {method === "shuffle" && outcome.kind === "void" ? (
                <button type="button" onClick={() => setSeed((s) => s + 1)} className="min-h-10 rounded-lg border border-border/70 px-3 text-xs hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  Next seed ({seed + 1})
                </button>
              ) : null}
            </div>
          </div>
        </PredictionPrompt>
        <p className="text-xs text-muted-foreground">
          Rule of thumb: {ARRAY_METHODS[method].family === "locator" ? "capture locator results in a queue, e.g. int r[$] = data.max();" : ARRAY_METHODS[method].family === "ordering" ? "ordering methods return nothing; call them as statements." : "cast inside the with clause, e.g. data.sum() with (int'(item)), whenever the total can outgrow the element type."}
        </p>
      </div>
    </VisualFrame>
  );
}
