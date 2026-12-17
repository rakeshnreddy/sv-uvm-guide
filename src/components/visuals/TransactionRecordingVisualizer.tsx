"use client";

import React, { useMemo, useState } from "react";

import { PredictionPrompt } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import {
  DRIVE_NS,
  driverSource,
  enableSource,
  implSource,
  recordingItems,
  recordingPredictionOptions,
  runRecording,
  type RecordImpl,
  type RecordingEnable,
  type RecordingSetup,
} from "@/lib/uvm-recording-model";
import { cn } from "@/lib/utils";

export const RECORDING_MODEL_ASSUMPTIONS = [
  "Follows uvm-core 2020.3.1: recording_detail defaults to UVM_NONE, so get_recording_enabled() is 0 until set_recording_enabled(1) (IEEE 1800.2 13.1.6.13) or a non-zero recording_detail config value read at construction/build (library behaviour).",
  "With recording off, begin_tr() opens nothing and returns handle 0. With it on, end_tr() calls tr.record() (field macros + do_record) and closes the recorder (13.1.7).",
  "The default database is uvm_text_tr_database (tr_db.log); simulators substitute their own uvm_tr_database (Clause 7). Handle numbers are invented.",
  "Each item takes 20 ns to drive; the READ's rdata is filled in during drive().",
];

const enableChoices: { value: RecordingEnable; label: string }[] = [
  { value: "default", label: "nothing (default)" },
  { value: "set_recording_enabled", label: "set_recording_enabled(1)" },
  { value: "config-before-build", label: "config_db in test build" },
  { value: "config-in-run-phase", label: "config_db in run_phase" },
];

const implChoices: { value: RecordImpl; label: string }[] = [
  { value: "none", label: "no record code" },
  { value: "field-macros", label: "field macros" },
  { value: "do_record", label: "do_record()" },
];

const well =
  "border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_2px_5px_-2px_hsl(var(--fig-obj-shadow))]";
const transaction =
  "bg-card bg-[linear-gradient(180deg,hsl(var(--fig-indigo-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-indigo-body)/calc(var(--fig-obj-bottom)*0.4)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
const openTransaction =
  "bg-card bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-rose-body)/calc(var(--fig-obj-bottom)*0.4)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";

function CodePanel({ label, lines, highlight }: { label: string; lines: string[]; highlight?: (line: string) => boolean }) {
  return (
    <figure aria-label={label} className="min-w-0 overflow-hidden rounded-xl border border-code-border bg-code-surface sm:last:col-span-full text-code-foreground">
      <figcaption className="border-b border-code-border px-3 py-2 text-label text-code-muted">{label}</figcaption>
      <pre className="overflow-x-auto p-3 font-mono text-[12px] leading-5 [font-variant-ligatures:none]">
        {lines.map((l, i) => (
          <span key={i} className={cn("block", highlight?.(l) && "bg-code-foreground/10 font-semibold")}>
            {l || " "}
          </span>
        ))}
      </pre>
    </figure>
  );
}

function StreamView({ setup }: { setup: RecordingSetup }) {
  const run = runRecording(setup);
  const span = recordingItems.length * DRIVE_NS;
  return (
    <div className="space-y-3">
      <p className="font-mono text-xs [font-variant-ligatures:none]">
        begin_tr() returned: {run.beginTrHandles.join(", ")}
        {run.enabled ? "" : "  (0 = nothing opened)"}
      </p>
      <figure aria-label="Transaction stream" className={cn("overflow-x-auto rounded-xl border px-1 py-3 sm:px-3", well)}>
        <figcaption className="mb-2 px-1 text-label text-foreground">
          Transaction stream {run.streamName ? <span className="normal-case tracking-normal">“{run.streamName}”</span> : null} · x-axis: simulation time, t = 0 … {span} ns
        </figcaption>
        <div
          data-fig-focus="transaction-stream"
          className="relative min-w-[282px] rounded-lg border border-fig-generic bg-card shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_0_0_1.5px_hsl(var(--foreground)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_14px_-3px_hsl(var(--muted-foreground)/calc(var(--fig-glow)*0.6))]"
        >
          {/* Register the three lanes and the tick labels against the same time divisions. */}
          <div className="fig-fx pointer-events-none absolute inset-x-1 top-1 bottom-5 grid grid-cols-3 divide-x divide-dashed divide-muted-foreground">
            {recordingItems.map((_, i) => <span key={i} />)}
          </div>
          {run.transactions.length === 0 ? (
            <p className="relative flex h-14 items-center justify-center rounded-md bg-card text-sm text-muted-foreground">⊘ empty stream — nothing was recorded</p>
          ) : (
            <div className="space-y-1 px-1">
              {run.transactions.map((t) => {
                const left = (t.begin / span) * 100;
                const width = (((t.end ?? span) - t.begin) / span) * 100;
                return (
                  <div key={t.handle} className="relative h-[5.375rem] rounded-md odd:bg-muted/40">
                    <div
                      className={cn(
                        "absolute inset-y-1 flex flex-col justify-center rounded-md border px-0.5 font-mono text-[11px] leading-[12px] tabular-nums [font-variant-ligatures:none] sm:px-1.5 sm:text-xs sm:leading-[14px]",
                        t.end === null ? openTransaction : transaction,
                        t.end === null
                          ? "rounded-r-none border-dashed border-fig-rose"
                          : t.attributes.length ? "border-fig-indigo" : "border-fig-generic",
                      )}
                      style={{ left: `${left}%`, width: `${width}%` }}
                    >
                      <span className="font-bold text-foreground">
                        #{t.handle} {t.end === null ? "▶ never closed" : `${t.begin}–${t.end} ns`}
                      </span>
                      {t.attributes.length ? (
                        t.attributes.map(([k, v]) => (
                          <span key={k} className="block text-fig-indigo-text">
                            {k}={v}
                          </span>
                        ))
                      ) : (
                        <span className="block text-muted-foreground">no fields</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <div className="mt-1 flex justify-between px-1 font-mono text-xs text-muted-foreground" aria-hidden>
            {Array.from({ length: recordingItems.length + 1 }, (_, i) => (
              <span key={i}>{i * DRIVE_NS}</span>
            ))}
          </div>
        </div>
        <ul className="sr-only">
          {run.transactions.map((t) => (
            <li key={t.handle}>
              Transaction {t.handle} from {t.begin} ns to {t.end === null ? "never closed" : `${t.end} ns`}; {t.attributes.length ? t.attributes.map(([k, v]) => `${k} ${v}`).join(", ") : "no fields"}.
            </li>
          ))}
        </ul>
      </figure>
      <p aria-live="polite" className="rounded-xl border border-border bg-card p-3 text-sm">
        <strong className={cn(run.transactions[0]?.attributes.length && "text-fig-emerald-text")}>{run.enabled ? "Recording on. " : "Recording off. "}</strong>
        {run.enableWhy} {run.verdict}
      </p>
    </div>
  );
}

/** Transaction recording explorer: what must be true for a driver's transactions to appear in the waveform database. */
export default function TransactionRecordingVisualizer() {
  const [setup, setSetup] = useState<RecordingSetup>({ enable: "default", impl: "do_record", callEndTr: true });
  const options = useMemo(() => recordingPredictionOptions(setup), [setup]);
  const update = (patch: Partial<RecordingSetup>) => setSetup((s) => ({ ...s, ...patch }));

  return (
    <VisualFrame
      className={cn(
        "fig-panel grid grid-cols-1 content-between sm:p-3 sm:space-y-2 md:p-3",
        setup.enable === "default" && setup.impl === "do_record" && setup.callEndTr &&
          "min-h-[1647px] sm:min-h-[1163px] lg:min-h-[1183px] xl:min-h-[1139px] has-[[aria-live]]:min-h-0",
      )}
      label="UVM transaction recording explorer"
      eyebrow="Experiment"
      title="Why is my transaction stream empty?"
      summary="A driver brackets each item with begin_tr()/end_tr(). Three things decide what reaches the database: whether recording is enabled, what record() writes, and whether end_tr() runs."
      fidelity="model"
      assumptions={RECORDING_MODEL_ASSUMPTIONS}
    >
      <div className={cn("space-y-2 rounded-xl border px-1.5 py-[3px]", well)}>
        <div>
          <p className="mb-1 text-xs text-muted-foreground">1. Enable recording on the driver</p>
          <SegmentedControl label="How recording is enabled" mono options={enableChoices} value={setup.enable} onChange={(enable) => update({ enable })} />
        </div>
        <div>
          <p className="mb-1 text-xs text-muted-foreground">2. What record() writes for bus_item</p>
          <SegmentedControl label="Recording implementation" mono options={implChoices} value={setup.impl} onChange={(impl) => update({ impl })} />
        </div>
        <label className="flex w-fit cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={setup.callEndTr} onChange={(e) => update({ callEndTr: e.target.checked })} className="size-5 shrink-0 accent-primary" />
          3. The driver calls <span className="font-mono [font-variant-ligatures:none]">end_tr(req)</span>
        </label>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <CodePanel label="Enable" lines={enableSource[setup.enable]} />
        <CodePanel label="bus_item" lines={implSource[setup.impl]} />
        <CodePanel label="pkt_driver" lines={driverSource(setup.callEndTr)} highlight={(l) => l.includes("begin_tr") || l.includes("end_tr")} />
      </div>

      <PredictionPrompt question="After three items (WRITE, READ, WRITE), what does the transaction stream show?" resetKey={JSON.stringify(setup)} options={options}>
        <StreamView setup={setup} />
      </PredictionPrompt>
    </VisualFrame>
  );
}
