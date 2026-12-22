"use client";

import React, { useMemo, useState } from "react";

import { PredictionPrompt } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import {
  crcInjectMessages,
  DEFAULT_KNOBS,
  errorCountOptions,
  formatAction,
  generatedCode,
  knobsToConfig,
  reportPresets,
  runReports,
  type MessageFate,
  type MessageOutcome,
  type ReportKnobs,
  type ReportMessage,
  REAL_BUG_INDEX,
} from "@/lib/uvm-report-model";
import { cn } from "@/lib/utils";

export const REPORT_MODEL_ASSUMPTIONS = [
  "Follows uvm-core 2020.3.1 (IEEE 1800.2-2020 Clause 6): uvm_report_object filters only UVM_INFO by verbosity; the handler applies severity overrides and looks up the action ((severity,id) > id > severity); the server runs catchers, drops CAUGHT and UVM_NO_ACTION messages, then counts every message it executes.",
  "Default actions: INFO and WARNING display; ERROR display + count; FATAL display + exit. Default verbosity UVM_MEDIUM; default max quit count 0 (never quit on count).",
  "A catcher that changes the severity without set_action() switches to the new severity's default action.",
  "$error is a SystemVerilog severity task (IEEE 1800-2023 §20.10): the simulator prints it, UVM never sees it.",
  "Pass/fail here uses the common convention UVM_ERROR + UVM_FATAL = 0. Your regression script decides what counts.",
  "Message text, file names and line numbers are invented; the line layout follows uvm_report_server::compose_report_message.",
];

// ---------------------------------------------------------------------------
// Figure look (DESIGN.md sections 13 and 14). The point, in all three lessons: whether the real DUT bug (the SCB
// error on packet 5) is still counted once reporting is configured. Focal part: that report. After the reveal its row
// in the fate table is the declared focal part; before it, the pkt 5 line in the issued log carries an outline in the
// code screen's ink (hidden once the row exists, so only one part is ringed at a time). Rose is an error lost to UVM's count, emerald a report that reached it; the
// rest is neutral. Everything on the prediction card is opaque; code and logs stay the code screen.
// ---------------------------------------------------------------------------

/** The lit rim and the soft shadow of an object at rest (offset 3). */
const AT_REST = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** Neutral glass: a part with no protected meaning, opaque. */
const READOUT = cn(
  "border-border bg-card bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]",
  AT_REST,
);
/** A recessed, opaque tray; its border is the parts' own hairline. */
const WELL = "border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]";
/** A verdict in a state: ok (a clean, honest fail) or error (the bug escapes), body at rest strength. */
const VERDICT_OK = cn(
  "border-fig-emerald bg-card bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-emerald-body)/calc(var(--fig-obj-bottom)*0.4)))]",
  AT_REST,
);
const VERDICT_ERROR = cn(
  "border-fig-rose bg-card bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-rose-body)/calc(var(--fig-obj-bottom)*0.4)))]",
  AT_REST,
);

/**
 * The figure's focal part after the reveal is the real bug's table row (the <tr> carries data-fig-focus). Its outline
 * is drawn as one segment per cell: an empty overlay inside a `relative` <td>, with a 2.5 px outline in the secondary
 * neutral (fig-generic, the strongest outline in the figure) on its outer sides and a soft glow clipped at the seams, so
 * the three segments read as one ring. It takes no layout and holds no text. The ring is anchored to the cells, not
 * the row, because WebKit (Safari, every iOS browser) does not make a relatively positioned <tr> a containing block:
 * an overlay inside the row resolved against the figure panel there (WebKit bugs 240961, 291407).
 */
// The start and middle segments reach one pixel past their right seam, under the next cell's segment, so two clip edges
// overlap instead of meeting on a fractional pixel, where Chromium left a nick in the ring.
const RING_SEGMENT: Record<"start" | "middle" | "end", { ring: string; glow: string }> = {
  start: { ring: "-right-px border-l-[2.5px] [clip-path:inset(-24px_0_-24px_-24px)]", glow: "-left-[2.5px] -right-6" },
  middle: { ring: "-right-px [clip-path:inset(-24px_0)]", glow: "-left-6 -right-6" },
  end: { ring: "border-r-[2.5px] [clip-path:inset(-24px_-24px_-24px_0)]", glow: "-left-6 -right-[2.5px]" },
};

/** One cell's part of the focal ring. The glow sits on a child that runs 24 px past each seam, so the clip at the seam
 * cuts it in its flat middle: the glow is even along the whole row and no sliver of it shows inside the row. */
function FocalRingSegment({ side }: { side: keyof typeof RING_SEGMENT }) {
  return (
    <span
      aria-hidden
      data-fig-ring-segment={side}
      className={cn("pointer-events-none absolute inset-0 border-y-[2.5px] border-fig-generic", RING_SEGMENT[side].ring)}
    >
      <span
        className={cn(
          "absolute -inset-y-[2.5px] shadow-[0_0_16px_-2px_hsl(var(--muted-foreground)/calc(var(--fig-glow)*0.6))]",
          RING_SEGMENT[side].glow,
        )}
      />
    </span>
  );
}

const fateCue: Record<MessageFate, { glyph: string; label: string; className: string }> = {
  displayed: { glyph: "✓", label: "shown + counted", className: "text-fig-emerald-text" },
  "executed-silently": { glyph: "●", label: "counted, not shown", className: "text-foreground" },
  filtered: { glyph: "⊘", label: "filtered by verbosity", className: "text-muted-foreground" },
  caught: { glyph: "✕", label: "caught by a catcher", className: "text-fig-rose-text" },
  "no-action": { glyph: "∅", label: "UVM_NO_ACTION: dropped", className: "text-fig-rose-text" },
  "sv-task": { glyph: "⚠", label: "$error: invisible to UVM", className: "text-fig-rose-text" },
  "not-reached": { glyph: "—", label: "never issued (run ended)", className: "text-muted-foreground" },
};

function messageSource(m: ReportMessage): string {
  if (m.origin === "sv") return `$error("${m.text}");`;
  if (m.severity === "UVM_INFO") return `\`uvm_info("${m.id}", "${m.text}", ${m.verbosity ?? "UVM_MEDIUM"})`;
  const macro = m.severity === "UVM_WARNING" ? "uvm_warning" : m.severity === "UVM_ERROR" ? "uvm_error" : "uvm_fatal";
  return `\`${macro}("${m.id}", "${m.text}")`;
}

const shortSource = (s: string) => s.replace(/^uvm_test_top\./, "");

function knobsEqual(a: ReportKnobs, b: ReportKnobs) {
  return a.verbosity === b.verbosity && a.catcher === b.catcher && a.errorAction === b.errorAction && a.maxQuitCount === b.maxQuitCount;
}

function FateBadge({ outcome }: { outcome: MessageOutcome }) {
  const cue = fateCue[outcome.fate];
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold", cue.className)}>
      <span aria-hidden>{cue.glyph}</span>
      {cue.label}
      {outcome.demoted ? (
        <span className="ml-1 rounded border border-border bg-muted px-1 text-xs text-foreground">↓ demoted to {outcome.finalSeverity}</span>
      ) : null}
    </span>
  );
}

function Verdict({ outcomes, passed, reason }: { outcomes: MessageOutcome[]; passed: boolean; reason: string }) {
  const realBug = outcomes[REAL_BUG_INDEX];
  const injectedCounted = outcomes.filter((o) => o.message.id === "CRC" && o.counted && o.finalSeverity === "UVM_ERROR").length;
  let tone: "good" | "warn" | "bad";
  let headline: string;
  let detail: string;
  if (passed) {
    tone = "bad";
    headline = "▲ Test PASSES — the DUT bug escapes";
    detail = `The real mismatch on pkt 5 was ${realBug.fate === "not-reached" ? "never issued" : "removed from the count"}.`;
  } else if (realBug.fate !== "displayed") {
    tone = "warn";
    headline = "✕ Test FAILS, but not because of the real bug";
    detail = "The run ended before the scoreboard reported pkt 5. Only the expected CRC errors were counted.";
  } else if (injectedCounted > 0) {
    tone = "warn";
    headline = "✕ Test FAILS for the wrong reasons too";
    detail = `The ${injectedCounted} expected CRC error${injectedCounted > 1 ? "s are" : " is"} counted as failures, so this test would fail even on a correct DUT.`;
  } else {
    tone = "good";
    headline = "✓ Test FAILS for exactly the right reason";
    detail = "Only the real scoreboard mismatch is counted as an error.";
  }
  return (
    <p
      aria-live="polite"
      className={cn(
        "rounded-xl border p-3 text-sm",
        tone === "good" && VERDICT_OK,
        tone === "warn" && READOUT,
        tone === "bad" && VERDICT_ERROR,
      )}
    >
      <strong>{headline}. </strong>
      {detail} <span className="text-muted-foreground">({reason})</span>
    </p>
  );
}

/**
 * Report pipeline explorer (kept under its historical name so lessons keep working):
 * an error-injection test's messages flow through verbosity filtering, severity
 * overrides, actions, report catchers and the report server.
 */
export default function TelemetryEventBusVisualizer() {
  const [knobs, setKnobs] = useState<ReportKnobs>(DEFAULT_KNOBS);
  const run = useMemo(() => runReports(crcInjectMessages, knobsToConfig(knobs)), [knobs]);
  const options = useMemo(() => errorCountOptions(knobs), [knobs]);
  const code = useMemo(() => generatedCode(knobs), [knobs]);
  const preset = reportPresets.find((p) => knobsEqual(p.knobs, knobs));
  const resetKey = JSON.stringify(knobs);
  const set = <K extends keyof ReportKnobs>(key: K, value: ReportKnobs[K]) => setKnobs((k) => ({ ...k, [key]: value }));

  return (
    <VisualFrame
      label="UVM report pipeline explorer"
      eyebrow="Experiment"
      title="Where does a `uvm_error go?"
      summary={
        <>
          <span className="font-mono [font-variant-ligatures:none]">crc_inject_test</span> corrupts the CRC of packets 2 and 4 on purpose, so the monitor
          reports two <em>expected</em> errors. Packet 5 exposes a <em>real</em> DUT bug. Configure reporting, predict the error count, then follow each message.
        </>
      }
      fidelity="model"
      assumptions={REPORT_MODEL_ASSUMPTIONS}
      className="fig-panel group/tele"
    >
      <div className="space-y-3">
        <div>
          <p className="mb-1.5 text-label text-muted-foreground">Start from a preset</p>
          <SegmentedControl
            label="Report configuration preset"
            options={reportPresets.map((p) => ({ value: p.id, label: p.title }))}
            value={preset?.id ?? "custom"}
            onChange={(id) => {
              const p = reportPresets.find((x) => x.id === id);
              if (p) setKnobs(p.knobs);
            }}
          />
          <p className="mt-1.5 text-xs text-muted-foreground">{preset ? preset.summary : "Custom combination."}</p>
        </div>

        {/* The legend is placed absolutely inside the tray's top padding, so it is not drawn on the tray's border: it sits
            on its own band inside the tray, and the tray's rim and inset shadow do not run behind its word. (A floated
            legend in a grid fieldset is still drawn on the border in WebKit.) The 28 px top padding is the band, and keeps
            the tray's outer height as it was with the legend on the border. */}
        <fieldset className={cn("relative grid gap-3 rounded-xl border p-3 pt-7 grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))]", WELL)}>
          <legend className="absolute left-3 top-1.5 text-xs font-semibold text-foreground">Knobs</legend>
          <div>
            <p className="mb-1 font-mono text-xs text-muted-foreground [font-variant-ligatures:none]">+UVM_VERBOSITY</p>
            <SegmentedControl
              label="Global verbosity"
              mono
              value={knobs.verbosity}
              onChange={(v) => set("verbosity", v)}
              options={[
                { value: "UVM_LOW", label: "LOW" },
                { value: "UVM_MEDIUM", label: "MEDIUM" },
                { value: "UVM_HIGH", label: "HIGH" },
              ]}
            />
          </div>
          <div>
            <p className="mb-1 text-xs text-muted-foreground">Report catcher</p>
            <SegmentedControl
              label="Report catcher"
              mono
              value={knobs.catcher}
              onChange={(v) => set("catcher", v)}
              options={[
                { value: "none", label: "none" },
                { value: "demote-crc", label: "crc_demoter" },
                { value: "catch-all-errors", label: "error_swallower" },
              ]}
            />
          </div>
          <div>
            <p className="mb-1 text-xs text-muted-foreground">UVM_ERROR action under env</p>
            <SegmentedControl
              label="UVM_ERROR action"
              mono
              value={knobs.errorAction}
              onChange={(v) => set("errorAction", v)}
              options={[
                { value: "default", label: "default" },
                { value: "display-only", label: "UVM_DISPLAY" },
                { value: "no-action", label: "UVM_NO_ACTION" },
              ]}
            />
          </div>
          <div>
            <p className="mb-1 font-mono text-xs text-muted-foreground [font-variant-ligatures:none]">+UVM_MAX_QUIT_COUNT</p>
            <SegmentedControl
              label="Max quit count"
              mono
              value={String(knobs.maxQuitCount) as "0" | "2"}
              onChange={(v) => set("maxQuitCount", Number(v) as 0 | 2)}
              options={[
                { value: "0", label: "0 (default)" },
                { value: "2", label: "2" },
              ]}
            />
          </div>
        </fieldset>

        <figure className="overflow-hidden rounded-xl border border-border/70 bg-code-surface text-code-foreground">
          <figcaption className="border-b border-code-border px-3 py-2 text-label text-code-muted">
            Reports issued, in time order (t in ns)
          </figcaption>
          <ol className="overflow-x-auto py-2 font-mono text-[12px] leading-6 [font-variant-ligatures:none]">
            {crcInjectMessages.map((m, i) => (
              <li key={i} className={cn("flex gap-3 px-3", i === REAL_BUG_INDEX && "relative w-max min-w-full")}>
                <span className="w-10 shrink-0 text-right text-code-muted">{m.time}</span>
                <span className="w-24 shrink-0 truncate text-code-muted">{m.origin === "sv" ? "bus_if" : shortSource(m.source) || "test"}</span>
                <code className="whitespace-pre">{messageSource(m)}</code>
                {/* The real bug's report before the reveal: an outline in the code screen's own ink that takes no layout and wraps
                    the whole line (the row is as wide as its code, so on a phone the ring's end scrolls with it). It is not a
                    declared focal part: no figure token holds 3:1 on the code screen in both themes, so the gate could not
                    measure it. It hides once the fate table's focal row exists. */}
                {i === REAL_BUG_INDEX ? (
                  <span
                    aria-hidden
                    data-fig-ring=""
                    className="pointer-events-none absolute inset-y-0 left-1 right-1 rounded-md border-2 border-code-foreground group-has-[[data-fig-focus=real-bug-row]]/tele:hidden"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </figure>
      </div>

      <PredictionPrompt
        question="How many UVM_ERRORs will the report summary count?"
        resetKey={resetKey}
        options={options.map((o) => ({ id: String(o.value), label: `${o.value} UVM_ERROR${o.value === 1 ? "" : "s"}`, correct: o.correct, feedback: o.feedback }))}
      >
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[300px] text-left text-sm">
              <caption className="sr-only">What happened to each report</caption>
              <thead className="bg-muted/40 text-label text-muted-foreground">
                <tr>
                  <th scope="col" className="px-3 py-2">t</th>
                  <th scope="col" className="px-3 py-2">Report</th>
                  <th scope="col" className="px-3 py-2">Fate and why</th>
                </tr>
              </thead>
              <tbody>
                {run.outcomes.map((o, i) => (
                  <tr
                    key={i}
                    data-fig-focus={i === REAL_BUG_INDEX ? "real-bug-row" : undefined}
                    className={cn("border-t border-border/60 align-top", i === REAL_BUG_INDEX && "bg-fig-rose-fill")}
                  >
                    <td className={cn("px-3 py-2 font-mono text-xs tabular-nums", i === REAL_BUG_INDEX && "relative")}>
                      {o.message.time}
                      {i === REAL_BUG_INDEX ? <FocalRingSegment side="start" /> : null}
                    </td>
                    <td className={cn("px-3 py-2", i === REAL_BUG_INDEX && "relative")}>
                      <span className="font-mono text-xs [font-variant-ligatures:none]">
                        {o.message.origin === "sv" ? "$error" : o.originalSeverity} [{o.message.id}]
                      </span>
                      <span className="block text-xs text-muted-foreground">{o.message.text}</span>
                      {i === REAL_BUG_INDEX ? <span className="mt-0.5 inline-block rounded bg-fig-rose-fill px-1 text-label text-fig-rose-text">Real bug</span> : null}
                      {i === REAL_BUG_INDEX ? <FocalRingSegment side="middle" /> : null}
                    </td>
                    <td className={cn("px-3 py-2", i === REAL_BUG_INDEX && "relative")}>
                      <FateBadge outcome={o} />
                      <p className="mt-1 text-xs text-foreground/90">{o.why}</p>
                      {o.stages.length > 1 ? (
                        <details className="mt-1 text-xs text-muted-foreground">
                          <summary className="cursor-pointer">Pipeline steps</summary>
                          <ol className="mt-1 list-decimal space-y-0.5 pl-5">
                            {o.stages.map((s, j) => (
                              <li key={j}>
                                <span aria-hidden>{s.ok ? "→ " : "■ "}</span>
                                {s.text}
                              </li>
                            ))}
                          </ol>
                        </details>
                      ) : null}
                      {/* The focal part after the reveal: the real bug's row. One outline over the row, drawn per cell, that takes no layout. */}
                      {i === REAL_BUG_INDEX ? <FocalRingSegment side="end" /> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]">
            <figure className="min-w-0 overflow-hidden rounded-xl border border-border/70 bg-code-surface text-code-foreground">
              <figcaption className="border-b border-code-border px-3 py-2 text-label text-code-muted">Simulator log</figcaption>
              <pre className="overflow-x-auto p-3 font-mono text-xs leading-5 [font-variant-ligatures:none]">
                {run.outcomes
                  .filter((o) => o.line && (o.fate === "displayed" || o.fate === "sv-task"))
                  .map((o) => o.line)
                  .join("\n") || "(nothing displayed)"}
                {run.exitedAt ? "\n-- UVM_EXIT: uvm_root::die() prints the summary and ends the run --" : ""}
              </pre>
            </figure>
            <figure className="min-w-0 overflow-hidden rounded-xl border border-border/70 bg-code-surface text-code-foreground">
              <figcaption className="border-b border-code-border px-3 py-2 text-label text-code-muted">Report summary</figcaption>
              <pre className="overflow-x-auto p-3 font-mono text-xs leading-5 [font-variant-ligatures:none]">{run.summaryLines.join("\n")}</pre>
            </figure>
          </div>

          <Verdict outcomes={run.outcomes} passed={run.verdict.passed} reason={run.verdict.reason} />

          <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]">
            {code.classes.length ? (
              <figure className="min-w-0 overflow-hidden rounded-xl border border-border/70 bg-code-surface text-code-foreground">
                <figcaption className="border-b border-code-border px-3 py-2 text-label text-code-muted">The catcher</figcaption>
                <pre className="overflow-x-auto p-3 font-mono text-[12px] leading-5 [font-variant-ligatures:none]">{code.classes.join("\n")}</pre>
              </figure>
            ) : null}
            <figure className="min-w-0 overflow-hidden rounded-xl border border-border/70 bg-code-surface text-code-foreground">
              <figcaption className="border-b border-code-border px-3 py-2 text-label text-code-muted">The test and command line</figcaption>
              <pre className="overflow-x-auto p-3 font-mono text-[12px] leading-5 [font-variant-ligatures:none]">
                {code.test.join("\n")}
                {code.plusargs.length ? `\n\n// simulator command line\n${code.plusargs.join("\n")}` : ""}
              </pre>
            </figure>
          </div>
          <p className="text-xs text-muted-foreground">
            Current UVM_ERROR action under env: <span className="font-mono [font-variant-ligatures:none]">{formatAction(knobsToConfig(knobs).settings.find((s) => s.kind === "severity_action")?.action ?? ["UVM_DISPLAY", "UVM_COUNT"])}</span>.
            Change a knob to predict again.
          </p>
        </div>
      </PredictionPrompt>
    </VisualFrame>
  );
}
