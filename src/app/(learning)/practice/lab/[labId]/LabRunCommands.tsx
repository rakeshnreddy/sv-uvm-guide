import Link from "next/link";
import React from "react";

import { CodeBlock } from "@/components/ui/CodeBlock";
import type { LabRunInfo } from "@/lib/lab-run-commands";
import { SIMULATOR_SETUP_HREF } from "@/lib/site-links";

const linkClass =
  "rounded-sm font-medium text-primary underline underline-offset-2 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const bodyClass = "text-sm text-muted-foreground";

/**
 * The free-tool part of a lab's run card: tested Verilator commands with the
 * lines they printed, or the reason there are none. Rendered on the server and
 * handed to the client page, so the command data stays out of the browser bundle.
 */
export function LabRunCommands({ info }: { info: LabRunInfo }) {
  if (info.kind === "none") {
    return (
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-foreground">No tested free-tool command</h3>
        <p className={bodyClass}>{info.reason}</p>
        <p className={bodyClass}>{info.instead}</p>
      </div>
    );
  }

  const { testedWith, starter, solution } = info;
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">Free tool: Verilator</h3>
      <p className={bodyClass}>
        Run these commands in the unzipped folder. They were run on {testedWith.date} with Verilator{" "}
        {testedWith.verilator}
        {info.uvm ? ` and uvm-core ${testedWith.uvmCore}` : ""}
        {testedWith.solver ? ` and the solver ${testedWith.solver}` : ""} on {testedWith.platform}.{" "}
        {testedWith.solver ? (
          <>
            <Link href={`${SIMULATOR_SETUP_HREF}#solver`} className={linkClass}>Add the solver that randomize() needs</Link>{" "}
            first.{" "}
          </>
        ) : null}
        {info.uvm ? (
          <>
            Set <code className="font-mono">UVM_HOME</code> first, and expect the build to take a few minutes.{" "}
          </>
        ) : null}
        <Link href={info.uvm ? `${SIMULATOR_SETUP_HREF}#uvm` : SIMULATOR_SETUP_HREF} className={linkClass}>
          {info.uvm ? "Set up Verilator and UVM" : "Set up a simulator"}
        </Link>
      </p>
      <CodeBlock language="bash" code={`${starter.build}\n${starter.run}`} />
      <p className={bodyClass}>With the files as downloaded, the log includes these lines:</p>
      <CodeBlock language="text" fileName="Output (cut)" code={starter.output.join("\n")} />
      {info.note ? <p className={bodyClass}>{info.note}</p> : null}
      {solution ? (
        <details className="rounded-lg border border-border bg-background px-3 py-2">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Run the reference solution
          </summary>
          <div className="space-y-3 pb-2">
            <p className={bodyClass}>The solution files join the download when you finish the lab.</p>
            <CodeBlock language="bash" code={`${solution.build}\n${solution.run}`} />
            <CodeBlock language="text" fileName="Output (cut)" code={solution.output.join("\n")} />
          </div>
        </details>
      ) : null}
    </div>
  );
}

export default LabRunCommands;
