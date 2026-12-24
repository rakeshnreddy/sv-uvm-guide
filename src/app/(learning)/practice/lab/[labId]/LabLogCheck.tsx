import { Check } from "lucide-react";
import React, { useId, useState } from "react";

import { checkLabLog, type LabLogResult } from "@/lib/lab-log-check";
import type { LabLogCheck as LabLogCheckSpec, LabLogMarks } from "@/lib/lab-log-schema.mjs";

import { InlineCodeText } from "./LabCheckResult";

export const LOG_CHECK_NOTE =
  "This is a log check, not proof. It looks in the text you paste for the lines this lab prints. It does not read or run your code. The check runs in your browser: the log is not sent anywhere and not saved.";

interface LabLogCheckProps {
  check: LabLogCheckSpec;
  marks?: LabLogMarks;
  /** Ids of the runs whose log already passed. */
  passedRuns: readonly string[];
  /** True once the step is complete, by log check or by the learner's own mark. */
  stepDone: boolean;
  disabled: boolean;
  buttonClassName: string;
  /** Gets every result; records a pass. Resolves to true when the pass was recorded. */
  onResult: (runId: string, result: LabLogResult) => Promise<boolean>;
}

/** The paste box of a step with a log check. Give it the step id as key, so another step starts empty. */
export function LabLogCheck({ check, marks, passedRuns, stepDone, disabled, buttonClassName, onResult }: LabLogCheckProps) {
  const id = useId();
  const [log, setLog] = useState("");
  const [chosen, setChosen] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { runs } = check;
  const selected = chosen ?? (runs.find((run) => !passedRuns.includes(run.id)) ?? runs[0]).id;
  const several = runs.length > 1;
  const passedCount = runs.filter((run) => passedRuns.includes(run.id)).length;

  const submit = async () => {
    if (busy || disabled) return;
    setBusy(true);
    try {
      if (await onResult(selected, checkLabLog(check, marks, selected, log))) {
        setLog("");
        setChosen(null);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-labelledby={`${id}-title`} data-testid="lab-log-check" className="mb-4 max-w-3xl">
      <h3 id={`${id}-title`} className="text-h4 text-foreground">Check your log</h3>
      <p id={`${id}-note`} className="mt-1 text-sm text-muted-foreground">{LOG_CHECK_NOTE}</p>

      {several ? (
        <fieldset className="mt-3">
          <legend className="text-sm font-medium text-foreground">
            Which run is this log from? {passedCount} of {runs.length} checked.
          </legend>
          <div className="mt-1 space-y-1">
            {runs.map((run) => (
              <label key={run.id} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted">
                <input
                  type="radio"
                  name={`${id}-run`}
                  value={run.id}
                  checked={selected === run.id}
                  onChange={() => setChosen(run.id)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                />
                <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                  <span className="text-foreground">{run.label}</span>
                  {run.setup ? <span className="block text-xs text-muted-foreground"><InlineCodeText text={run.setup} /></span> : null}
                </span>
                {passedRuns.includes(run.id) ? (
                  <>
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span className="sr-only">(log checked)</span>
                  </>
                ) : null}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <p className="mt-2 text-sm text-foreground">
          Run: {runs[0].label}.{runs[0].setup ? <> <InlineCodeText text={runs[0].setup} /></> : null}
          {passedCount > 0 ? <span className="font-medium text-success"> Log checked.</span> : null}
        </p>
      )}

      <label htmlFor={`${id}-log`} className="mt-3 block text-sm font-medium text-foreground">
        Log of the run, from the first line to the last
      </label>
      <textarea
        id={`${id}-log`}
        value={log}
        onChange={(event) => setLog(event.target.value)}
        aria-describedby={`${id}-note`}
        rows={6}
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="off"
        className="mt-1 block w-full rounded-lg border border-input bg-background px-3 py-2 font-mono text-base text-foreground [font-variant-ligatures:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
      />
      <button type="button" onClick={submit} disabled={disabled || busy} className={buttonClassName}>
        {busy ? "Checking…" : "Check log"}
      </button>
      {stepDone ? null : (
        <p className="text-sm text-muted-foreground">
          {several ? "The step completes when every run has a checked log. " : "The step completes when the log passes. "}
          Without a log you can still mark it complete yourself.
        </p>
      )}
    </section>
  );
}

export default LabLogCheck;
