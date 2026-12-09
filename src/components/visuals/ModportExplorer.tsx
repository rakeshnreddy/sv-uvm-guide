"use client";

import React, { useMemo, useState } from "react";

import { CodeTrace } from "@/components/visual-system/CodeTrace";
import { PredictionPrompt } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import {
  SIMPLE_BUS_IF,
  TRY_STATEMENTS,
  checkAccess,
  interfaceToSource,
  moduleHeader,
  viewOf,
  type ViewSignal,
} from "@/lib/sv-interface-model";
import { cn } from "@/lib/utils";

const ASSUMPTIONS = [
  "Signals are logic variables; clk is the interface's input port.",
  "Direction rules follow §25.5 (modports), §23.3.3.2 (input ports), §14.3/§14.16 (clockvars).",
  "Errors are classified, not quoted: every tool words them differently.",
  "For nets, §23.3.3.1 port coercion can turn a driven input into an inout with a warning; not modelled.",
];

const VIEWS = [
  { value: "master", label: "master" },
  { value: "slave", label: "slave" },
  { value: "monitor", label: "monitor" },
  { value: "drv", label: "drv (clocking cb)" },
];

const flowText: Record<ViewSignal["flow"], string> = {
  "into-module": "flows from the interface into the module",
  "out-of-module": "flows out of the module into the interface",
  both: "flows both ways",
};

// Figure look (DESIGN.md section 14). The lesson's own picture of the cable marks what a stencil drives (a filled
// dot) and what it only reads (a hollow dot), with no hue. Here the same split: what the module drives (output) is
// the kit's drive tone, amber (the ◆ of the clocking-block timeline); what it only reads (input) is neutral glass.
// The focal part is the signal the statement under test touches: its row is raised, with the cyan selection outline,
// a glow and a lit trace under its arrow. Every other row rests.
const rim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The focal part sits higher (shadow offset 7 instead of 3) and glows in the selection hue. */
const focalRim =
  "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow)),0_0_14px_-2px_hsl(var(--fig-cyan)/var(--fig-glow))]";
const quietBody = "bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** A part at rest takes 40% of its hue's body alphas. */
const amberRest = "bg-[linear-gradient(180deg,hsl(var(--fig-amber-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-amber-body)/calc(var(--fig-obj-bottom)*0.4)))]";
const amberFull = "bg-[linear-gradient(180deg,hsl(var(--fig-amber-body)/var(--fig-obj-top)),hsl(var(--fig-amber-body)/var(--fig-obj-bottom)))]";
const emeraldFull = "bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/var(--fig-obj-top)),hsl(var(--fig-emerald-body)/var(--fig-obj-bottom)))]";
const roseFull = "bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/var(--fig-obj-top)),hsl(var(--fig-rose-body)/var(--fig-obj-bottom)))]";
/** The module's view is a container: a recessed well on the card. */
const well =
  "bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),inset_0_1px_4px_hsl(var(--fig-obj-shadow)/0.3)]";

function FlowArrow({ flow, focal }: { flow: ViewSignal["flow"]; focal: boolean }) {
  // Module on the left, interface on the right: input points left, output points right.
  const left = flow === "into-module" || flow === "both";
  const right = flow === "out-of-module" || flow === "both";
  const tone = flow === "into-module" ? "stroke-fig-generic" : "stroke-fig-amber";
  return (
    <svg viewBox="0 0 64 14" className="h-3.5 w-16 shrink-0" aria-hidden>
      {focal ? <line x1={left ? 9 : 2} x2={right ? 55 : 62} y1="7" y2="7" strokeWidth="6" className="fig-fx fig-trace stroke-fig-cyan" /> : null}
      <line x1={left ? 8 : 2} x2={right ? 56 : 62} y1="7" y2="7" strokeWidth="2" className={tone} />
      {left ? <polygon points="0,7 9,2 9,12" className="fill-fig-generic" /> : null}
      {right ? <polygon points="64,7 55,2 55,12" className="fill-fig-amber" /> : null}
    </svg>
  );
}

const OPTIONS = (legal: boolean, rule: string, clause: string) => [
  {
    id: "legal",
    label: "It compiles: this module is allowed to do that through the modport.",
    correct: legal,
    feedback: legal ? `${rule} (${clause})` : `Not allowed: ${rule} (${clause})`,
  },
  {
    id: "compile",
    label: "The tool rejects it before simulation starts (compile or elaboration error).",
    correct: !legal,
    feedback: legal ? `Nothing in the modport forbids it. ${rule} (${clause})` : `${rule} (${clause})`,
  },
  {
    id: "runtime",
    label: "It compiles, then fails or produces X when the statement runs.",
    correct: false,
    feedback: "Direction rules are static. They are checked when the design is compiled and elaborated, before time 0, not when the line executes.",
  },
];

export const ModportExplorer = () => {
  const decl = SIMPLE_BUS_IF;
  const [view, setView] = useState("master");
  const [tryIndex, setTryIndex] = useState(0);

  const modport = decl.modports.find((m) => m.name === view) ?? decl.modports[0];
  const signals = useMemo(() => viewOf(decl, view), [decl, view]);
  const source = useMemo(() => interfaceToSource(decl), [decl]);
  const attempts = TRY_STATEMENTS[view] ?? [];
  const attempt = attempts[Math.min(tryIndex, attempts.length - 1)];
  const verdict = checkAccess(decl, view, attempt.path, attempt.op);
  const legal = verdict.outcome === "legal";
  // The focal part: the row of the signal the statement under test touches (none when that signal is not in this view).
  const focalPath = `bus.${attempt.path}`;

  const changeView = (next: string) => {
    setView(next);
    setTryIndex(0);
  };

  return (
    <VisualFrame
      label="Modport explorer"
      eyebrow="Mental picture"
      title="One bundle, four views"
      summary={
        <>
          An interface is the cable; a modport is the view one module gets of it. Pick a view and read the arrows from that module&apos;s side: ◀ input flows{" "}
          <em>into</em> the module, ▶ output flows <em>out</em>.
        </>
      }
      fidelity="model"
      assumptions={ASSUMPTIONS}
      className="fig-panel"
    >
      <SegmentedControl label="Modport view" mono options={VIEWS} value={view} onChange={changeView} />

      <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]">
        <div className={cn("min-w-0 space-y-2 self-start rounded-xl border border-fig-generic p-3", well)}>
          <p className="break-words font-mono text-xs text-foreground [font-variant-ligatures:none]">{moduleHeader(decl, modport)}</p>
          <div className="flex items-center justify-between text-label text-muted-foreground">
            <span>{modport.user}</span>
            <span className="text-fig-indigo-text">{decl.name}</span>
          </div>
          <ul className="space-y-1.5" aria-label={`Signals visible through modport ${view}`}>
            {signals.map((s) => {
              const focal = s.path === focalPath;
              const drives = s.dir !== "input";
              return (
                <li
                  key={s.path}
                  aria-label={`${s.path}: ${s.dir}, ${flowText[s.flow]}`}
                  data-fig-focus={focal ? "statement-signal" : undefined}
                  className={cn(
                    "flex min-w-0 items-center gap-2 rounded-md bg-card",
                    focal
                      ? ["border-2 border-fig-cyan bg-clip-padding px-[7px] py-[5px]", drives ? amberFull : quietBody, focalRim]
                      : ["border border-border/60 px-2 py-1.5", drives ? amberRest : quietBody, rim],
                  )}
                >
                  <span
                    className={cn(
                      "w-14 shrink-0 rounded px-1.5 py-0.5 text-center font-mono text-xs font-semibold",
                      drives ? "bg-fig-amber-fill text-fig-amber-text" : "bg-muted text-foreground",
                    )}
                  >
                    {s.dir}
                  </span>
                  <FlowArrow flow={s.flow} focal={focal} />
                  <code className={cn("min-w-0 break-all font-mono text-xs text-foreground [font-variant-ligatures:none]", focal && "font-semibold")}>{s.path}</code>
                </li>
              );
            })}
          </ul>
          <p className="text-xs text-muted-foreground">
            {view === "drv"
              ? "Through drv the module sees only the clocking block: it samples ready and drives the request signals with the clocking block's timing (§25.5.5)."
              : view === "monitor"
                ? "Every arrow points into the monitor: it can observe the bus but cannot drive it."
                : "Not listed here means not reachable through this port at all."}
          </p>
        </div>
        <CodeTrace
          label={`Interface source · modport ${view} highlighted`}
          lines={source.map((l) => ({ text: l.text, key: l.key }))}
          contextKeys={[`mp-${view}`, ...(view === "drv" ? ["cb"] : [])]}
        />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold text-foreground">Try a statement inside {modport.user}</p>
        <SegmentedControl
          label="Statement to try"
          mono
          options={attempts.map((a, i) => ({ value: String(i), label: checkAccess(decl, view, a.path, a.op).statement }))}
          value={String(Math.min(tryIndex, attempts.length - 1))}
          onChange={(v) => setTryIndex(Number(v))}
        />
        <PredictionPrompt
          resetKey={`${view}:${tryIndex}`}
          question={
            <>
              Inside <code className="font-mono [font-variant-ligatures:none]">{moduleHeader(decl, modport)}</code>, what happens with{" "}
              <code className="font-mono [font-variant-ligatures:none]">{verdict.statement}</code>?
            </>
          }
          options={OPTIONS(legal, verdict.rule, verdict.clause)}
        >
          <div
            aria-live="polite"
            className={cn(
              "rounded-lg border bg-card px-3 py-2 text-sm text-foreground",
              rim,
              legal ? ["border-fig-emerald", emeraldFull] : ["border-fig-rose", roseFull],
            )}
          >
            <p className={cn("font-semibold", legal ? "text-fig-emerald-text" : "text-fig-rose-text")}>
              {legal ? "✓ Legal" : "✕ Compile-time error"}: <code className="font-mono [font-variant-ligatures:none]">{verdict.statement}</code>
            </p>
            <p className="mt-1">
              {verdict.rule} <span className="text-xs text-muted-foreground">({verdict.clause})</span>
            </p>
          </div>
        </PredictionPrompt>
      </div>

      <p className="text-xs text-muted-foreground">
        Limits: a modport restricts what a module can do <em>through that port</em>. It does not stop two modules on the same <code className="font-mono">master</code>{" "}
        view from both driving, and a hierarchical reference such as <code className="font-mono">top.bus_if.ready</code> bypasses it.
      </p>
    </VisualFrame>
  );
};
