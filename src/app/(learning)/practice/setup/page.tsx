import type { Metadata } from 'next';
import React from 'react';

import { Section } from '@/components/layout/Section';
import LearnInLesson from '@/components/practice/LearnInLesson';
import { PracticeInfoPage } from '@/components/practice/PracticeInfoPage';
import {
  COUNTER_BUG_OUTPUT,
  COUNTER_OUTPUT,
  COUNTER_RUN,
  COUNTER_SV,
  COUNTER_TB_SV,
  HELLO_UVM_SV,
  INSTALL_LINUX,
  INSTALL_MACOS,
  INSTALL_WSL,
  PLAYGROUND_UVM_VERSIONS,
  PLAYGROUND_VERILATOR,
  RAND_NO_SOLVER_OUTPUT,
  RAND_OUTPUT,
  RAND_RUN,
  RAND_TB_SV,
  SETUP_DOCS,
  SETUP_TESTED,
  SETUP_TESTED_SOLVER,
  UVM_GET,
  UVM_OUTPUT,
  UVM_RUN,
} from '@/components/practice/simulator-setup';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { Prose } from '@/components/ui/Prose';
import { pageMetadata } from '@/lib/page-metadata';
import { requirePracticePage } from '@/lib/practice-links';

const HREF = '/practice/setup';
const practice = requirePracticePage(HREF);

export const metadata: Metadata = pageMetadata({
  title: practice.title,
  description: practice.description,
  path: HREF,
});

const linkClass =
  'rounded-sm font-medium text-primary underline underline-offset-2 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background';

/** A link inside this page. */
function Jump({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <a href={`#${to}`} className={linkClass}>
      {children}
    </a>
  );
}

/** A link to a tool's own documentation. */
function Doc({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Install steps, a first run with its captured output, and the browser route. Static; the text of every command is in simulator-setup.ts. */
export default function SimulatorSetupPage() {
  return (
    <PracticeInfoPage
      href={HREF}
      prose={false}
      title={practice.title}
      description="This site does not run your code. Set up a free simulator on your computer, or use one in your browser, and check it with a short testbench."
    >
      <LearnInLesson item={practice} />

      <Section id="choose" title="Choose a route">
        <Prose>
          <ul>
            <li>
              <strong>On your computer:</strong> <Jump to="install">install Verilator</Jump>, then do the{' '}
              <Jump to="first-run">first run</Jump>. It is free, needs no account and works offline. Add the{' '}
              <Jump to="solver">solver</Jump> and <Jump to="uvm">UVM</Jump> when you need them.
            </li>
            <li>
              <strong>In your browser:</strong> <Jump to="eda-playground">use EDA Playground</Jump>. There is nothing to
              install, but running code needs a sign-in there.
            </li>
            <li>
              <strong>With a commercial simulator</strong> from your employer or university: use it. It runs more of the
              language than Verilator does. See <Jump to="commercial">what needs one</Jump>.
            </li>
          </ul>
          <h3>What was tested</h3>
          <p>
            Except for <Jump to="solver">one run with Z3</Jump>, the output on this page was captured on {SETUP_TESTED.date} with Verilator {SETUP_TESTED.verilator} and
            uvm-core {SETUP_TESTED.uvmCore}, on {SETUP_TESTED.platform}. The install commands come from each tool’s
            official documentation and were not run for this page. That includes every Linux and Windows step. Nothing
            was run on EDA Playground.
          </p>
        </Prose>
      </Section>

      <Section id="install" title="Install Verilator 5">
        <Prose>
          <h3 id="macos" className="scroll-mt-24">macOS</h3>
          <p>
            Install <Doc href={SETUP_DOCS.homebrew}>Homebrew</Doc> first if you do not have it. Verilator turns your code
            into C++ and compiles it, so you also need a C++ compiler: <code>xcode-select --install</code> adds
            Apple’s command line tools. Then:
          </p>
          <CodeBlock language="bash" code={INSTALL_MACOS} />
          <p>
            Homebrew listed <Doc href={SETUP_DOCS.brewVerilator}>Verilator</Doc> 5.054 on {SETUP_TESTED.date}, a later
            release than the one tested here. <Doc href={SETUP_DOCS.brewZ3}>Z3</Doc> is a separate package, and{' '}
            <Jump to="solver">randomize() needs it</Jump>.
          </p>

          <h3 id="linux" className="scroll-mt-24">Linux (not tested here)</h3>
          <p>
            <code>sudo apt-get install verilator</code> is the shortest way on Ubuntu, but the{' '}
            <Doc href={SETUP_DOCS.verilatorInstall}>Verilator guide</Doc> warns that packages are rarely up to date.{' '}
            <Doc href={SETUP_DOCS.ubuntuVerilator}>Ubuntu’s package list</Doc> has 5.020 for 24.04 and 5.032 for 26.04.
            This project’s own check compiles the lab code and the lesson examples marked for it with{' '}
            {SETUP_TESTED.verilator}, and keeps a list of the ones that version rejects. Short snippets in the lessons are
            not compiled. An older package may reject more.
          </p>
          <p>
            To get {SETUP_TESTED.verilator}, build it from source. These are the guide’s steps for Ubuntu, with that
            release selected. One line differs: the guide also names the packages <code>zlibc</code> and{' '}
            <code>liblz4</code>, which <Doc href={SETUP_DOCS.ubuntuPackages}>Ubuntu’s package search</Doc> does not list
            for 24.04 or 26.04.
          </p>
          <CodeBlock language="bash" code={INSTALL_LINUX} />

          <h3 id="windows" className="scroll-mt-24">Windows (not tested here)</h3>
          <p>
            Use the Windows Subsystem for Linux (WSL). Verilator’s guide lists WSL2 among the platforms it has been built
            on. Microsoft’s <Doc href={SETUP_DOCS.wsl}>WSL instructions</Doc> need Windows 11, or Windows 10 version 2004
            or later. Open PowerShell as administrator, run this command, then restart:
          </p>
          <CodeBlock language="text" code={INSTALL_WSL} />
          <p>
            This installs Ubuntu by default. Open Ubuntu from the Start menu and follow the <Jump to="linux">Linux</Jump>{' '}
            steps inside it.
          </p>
        </Prose>
      </Section>

      <Section id="first-run" title="First run: a counter and its testbench">
        <Prose>
          <p>Make an empty folder and save these two files in it.</p>
          <CodeBlock fileName="counter.sv" code={COUNTER_SV} />
          <CodeBlock fileName="tb.sv" code={COUNTER_TB_SV} />
          <p>
            Build the simulation, then run it. <code>--binary</code> makes a program you can run, and{' '}
            <code>--top-module</code> names the testbench.
          </p>
          <CodeBlock language="bash" code={COUNTER_RUN} />
          <p>The build prints many compiler lines. The run then prints this, followed by a few lines of run statistics:</p>
          <CodeBlock language="text" fileName="Output" code={COUNTER_OUTPUT} />
          <p>
            The time is 70 ns. It shows as 70000 because <code>%0t</code> prints in the smallest time precision of the
            design, 1 ps here.
          </p>
          <h3>Check that it can fail</h3>
          <p>
            In <code>counter.sv</code>, change <code>4&apos;d1</code> to <code>4&apos;d2</code>. Build and run again:
          </p>
          <CodeBlock language="text" fileName="Output with the bug" code={COUNTER_BUG_OUTPUT} />
          <p>If you see both results, your simulator works. Change the line back.</p>
        </Prose>
      </Section>

      <Section id="solver" title="Add the solver that randomize() needs">
        <Prose>
          <p>
            Verilator passes constraints to a separate program, a solver. Its{' '}
            <Doc href={SETUP_DOCS.verilatorInstall}>guide</Doc> says Z3 must be installed for constrained randomization.
            The install commands above include it. Check with <code>z3 --version</code>, then run this file:
          </p>
          <CodeBlock fileName="rand_tb.sv" code={RAND_TB_SV} />
          <CodeBlock language="bash" code={RAND_RUN} />
          <p>
            This run was made on {SETUP_TESTED_SOLVER.date} with {SETUP_TESTED_SOLVER.solver}, on{' '}
            {SETUP_TESTED_SOLVER.platform}. Your length may be any value from 1 to 16:
          </p>
          <CodeBlock language="text" fileName="Output with Z3" code={RAND_OUTPUT} />
          <p>
            Without a solver the code still builds, and <code>randomize()</code> fails when it runs. This is the start
            of that output:
          </p>
          <CodeBlock language="text" fileName="Output without Z3" code={RAND_NO_SOLVER_OUTPUT} />
          <p>
            If you see it, install Z3 or make sure <code>z3</code> is on your <code>PATH</code>. To use another solver
            command, set <Doc href={SETUP_DOCS.verilatorEnvironment}>VERILATOR_SOLVER</Doc>.
          </p>
        </Prose>
      </Section>

      <Section id="uvm" title="Add UVM">
        <Prose>
          <p>
            UVM is a library of SystemVerilog source files, and you compile it with your testbench. The course uses{' '}
            <Doc href={SETUP_DOCS.uvmCore}>uvm-core {SETUP_TESTED.uvmCore}</Doc>, Accellera’s implementation of IEEE
            1800.2-2020. Download it once, and set <code>UVM_HOME</code> in each new terminal:
          </p>
          <CodeBlock language="bash" code={UVM_GET} />
          <p>Go to an empty folder and save this test:</p>
          <CodeBlock fileName="hello_uvm.sv" code={HELLO_UVM_SV} />
          <CodeBlock language="bash" code={UVM_RUN} />
          <p>
            The build took two minutes on the test machine and used about 240 MB in <code>obj_dir</code>. Look for these
            lines in the run. The rest of the log is cut here:
          </p>
          <CodeBlock language="text" fileName="Output (cut)" code={UVM_OUTPUT} />
          <p>
            The two warnings are expected. <code>UVM_NO_DPI</code> builds UVM without its C code, and the library reports
            that. <code>-Wno-lint</code> and <code>-Wno-style</code> hide style warnings, and <code>-Wno-fatal</code>{' '}
            stops the remaining warnings from ending the build. The{' '}
            <Doc href={SETUP_DOCS.verilatorOptions}>option list</Doc> explains each one.
          </p>
        </Prose>
      </Section>

      <Section id="eda-playground" title="Use EDA Playground instead">
        <Prose>
          <p>
            <Doc href={SETUP_DOCS.playground}>EDA Playground</Doc> runs your code on its own servers. You can type without
            an account, but you must log in to run.
          </p>
          <ol>
            <li>
              Log in. A Google account gives you the free simulators and some commercial ones. Siemens, Cadence and
              Synopsys tools need a <Doc href={SETUP_DOCS.playgroundLogin}>validated account</Doc>, which asks for a
              company or institutional email address.
            </li>
            <li>
              Put the design in the right pane and the testbench in the left pane. For the first run, that is{' '}
              <code>counter.sv</code> on the right and <code>tb.sv</code> on the left.
            </li>
            <li>
              Choose a simulator under <strong>Tools &amp; Simulators</strong>. For a UVM testbench, also choose a version
              under <strong>UVM / OVM</strong>.
            </li>
            <li>
              Click <strong>Run</strong> and read the log at the bottom.
            </li>
            <li>
              To see waves, call <code>$dumpfile</code> and <code>$dumpvars</code> in your code and tick{' '}
              <strong>Open EPWave after run</strong>, as the{' '}
              <Doc href={SETUP_DOCS.playgroundTutorial}>tutorial</Doc> shows.
            </li>
          </ol>
          <p>
            On {SETUP_TESTED.date} the UVM menu listed {PLAYGROUND_UVM_VERSIONS.slice(0, -1).join(', ')} and{' '}
            {PLAYGROUND_UVM_VERSIONS.at(-1)}. It did not list 1800.2-2020, the version this course uses, so choose
            1800.2-2017 as the closest one. The two differ in places. The Verilator there was {PLAYGROUND_VERILATOR}.
          </p>
        </Prose>
      </Section>

      <Section id="commercial" title="What still needs a commercial simulator">
        <Prose>
          <p>
            Verilator does not compile all of the code in this course. Use a commercial simulator, for example on EDA
            Playground, for these:
          </p>
          <ul>
            <li>
              <strong>Checks that depend on X or Z.</strong> Verilator is{' '}
              <Doc href={SETUP_DOCS.verilatorLanguages}>mostly a two-state simulator</Doc>, so a testbench check for an
              unknown value does not fire. Icarus Verilog is a free four-state simulator, but not one for class-based or UVM
              testbenches.
            </li>
            <li>
              <strong>Some coverage code.</strong> Verilator {SETUP_TESTED.verilator} rejects coverage methods called on
              one coverpoint or cross, such as <code>cg.cp_op.get_inst_coverage()</code>. The first error says{' '}
              <code>Member &apos;cp_op&apos; not found in covergroup</code>. That reads like a mistake in your code, but
              it is a limit of the tool too.
            </li>
            <li>
              <strong>Some less common constructs.</strong> The same version rejects <code>wait_order</code>, a{' '}
              <code>program</code> inside a module, and <code>$past</code> with a gating expression.
            </li>
          </ul>
          <p>
            All of this is legal SystemVerilog. If Verilator says <code>Unsupported</code>, the limit is in the tool, not
            necessarily in your code. Formal, power-intent and emulation work needs its own tools. Each lab’s guide says
            how to run that lab.
          </p>
        </Prose>
      </Section>
    </PracticeInfoPage>
  );
}
