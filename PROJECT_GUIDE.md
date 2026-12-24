# SV/UVM Project Guidebook

This guide consolidates the strategic, instructional, and visual references used across the SystemVerilog & UVM learning platform. Treat it as the single reference for product context, authoring standards, and supporting resources.

## 1. Product Vision & Outcomes
- **Purpose:** Deliver the definitive, open-source learning journey that takes engineers from no verification background to confident SystemVerilog/UVM practitioners.
- **North-star results:**
  - Every learner finishes each tier with runnable labs, self-assessment artifacts, and durable understanding.
  - Contributors can extend curriculum and features without reinventing structure, tone, or visuals.
  - The experience earns industry credibility—accurate content, inclusive design, disciplined QA.
- **Guiding principles:**
  1. **Learning retention loop** – every module supports *Learn → Apply → Solidify → Collaborate*.
  2. **Progressive disclosure** – reveal complexity in layers across tiers and inside each page.
  3. **Context before mechanics** – explain “why” before syntax; ground examples in real verification problems.
  4. **Code-first accuracy** – include compilable SV/UVM samples and labs with tooling instructions.
  5. **Active engagement** – reinforce with quizzes, flashcards, exercises, or AI prompts.
  6. **Digital Blueprint aesthetic** – consistent color, depth, and motion language.
  7. **Accessibility by default** – meet WCAG AA, support theming, keyboard flows, and responsive layouts.

## 2. Experience Pillars
- **Information architecture:** Four-tier curriculum (see §3) with persistent navigation, breadcrumbs, and related-topic cross-links.
- **Learning surfaces:** Hero assessment CTA, personalized recommendations, curriculum quick links (interactive diagram optional), labs, flashcards/quizzes, diagnostics.
- **Visual system:** Navy foundations, cyan accents, warm CTAs, glassmorphism cards, purposeful motion using Framer Motion.
- **Quality bar:** Responsive on all breakpoints, keyboard accessible, linted/tested, telemetry-ready where relevant.

## 3. Curriculum Outline
The order, tracks, prerequisites and milestones of every module come from `content/curriculum/curriculum.manifest.json`. `npm run generate:curriculum` reads it, rejects a folder or lesson the manifest does not list, and writes `src/lib/curriculum-data.tsx`, then the search index (`src/generated/search-index.json`). Old module paths redirect to their new homes through `content/curriculum/redirects.json`.

Today the curriculum has 4 tiers, 74 modules and 114 lessons. Each module is a folder of lessons (`index.mdx` plus any extra lessons). Modules are **core** unless marked *elective*.

| Tier | Module | Focus |
| ---- | ------ | ----- |
| **Tier 1 – Foundational** (14 modules, 19 lessons) | F1A The Cost of Bugs | Verification purpose and landscape: why a bug costs more at every stage it survives. |
|  | F1B The Verification Mindset | Planning a block's verification; directed, constrained-random and formal methods; coverage. |
|  | F1C Why SystemVerilog? | How Verilog, SystemVerilog and UVM relate; which language features solve which verification problems. |
|  | F2A Core Data Types | SystemVerilog scalar and aggregate types; structs, unions and enums; operators and expressions. |
|  | F2B Dynamic Data Structures | Dynamic arrays, queues and associative arrays for testbench data. |
|  | F2C Procedural Code and Flow Control | Procedural blocks and flow control. |
|  | F2D System Tasks and File I/O | System tasks and file I/O; tasks/functions; process control and interprocess communication. |
|  | F2E Your First Self-Checking Testbench | A directed testbench that checks its own results. |
|  | F3A Simulation Semantics | How a simulator advances time and runs processes. |
|  | F3B Scheduling Regions | The event regions of a time slot. |
|  | F3C Delta Cycles and Race Conditions | Delta cycles, races and how to avoid them. |
|  | F4A Modules and Packages | Structuring designs with modules and packages. |
|  | F4B Interfaces and Modports | Bundling signals with interfaces and modports. |
|  | F4C Clocking and Program Blocks | Clocking/program blocks and race-free sampling and driving. |
| **Tier 2 – Intermediate** (26 modules, 53 lessons) | I-SV-1 OOP for Verification | Classes, inheritance, polymorphism; constructors, copying, parameterized and abstract classes. |
|  | I-SV-2A Constrained Randomization Fundamentals | Random variables, constraint blocks, `soft` and `solve…before`. |
|  | I-SV-2B Advanced Constrained Randomization | Conditional and array constraints, randomization control, seeds and stability, solver debug. |
|  | I-SV-3A Functional Coverage Fundamentals | Covergroups, coverpoints, bins, options and sampling. |
|  | I-SV-3B Advanced Functional Coverage | Linking coverage to the plan, coverage APIs, the closure loop. |
|  | I-SV-4A SVA Fundamentals | Assertions, assumptions, immediate vs. concurrent, properties. |
|  | I-SV-4B Advanced Temporal Logic | Sequences, local variables, implication, multiclock assertions. |
|  | I-SV-4C Checkers & Bind | IEEE Clause 17 checkers and attaching SVA via the bind directive. |
|  | I-SV-5 Synchronization & IPC | Semaphores, mailboxes, events, and deadlock debugging. |
|  | I-SV-6 Compiler Directives & Generates | Macros, conditional builds and generate constructs. |
|  | I-SV-7 DPI & Foreign Language Interfaces | Calling C reference models through DPI-C: type mapping, memory ownership, building the shared library. |
|  | I-SV-9 Why UVM? | From a layered SystemVerilog testbench to UVM. |
|  | I-UVM-1A Objects and Components | UVM component taxonomy; objects vs. components. |
|  | I-UVM-1B The UVM Factory | `::type_id::create`, type and instance overrides, factory diagnostics. |
|  | I-UVM-1C Phasing and Synchronization | Phase flow, objections, synchronization. |
|  | I-UVM-1D Reporting and Run Control | Reporting, run control and the pass/fail verdict. |
|  | I-UVM-2A Component Roles | Agents, drivers, sequencers, monitors in the testbench hierarchy. |
|  | I-UVM-2B TLM Connections | TLM ports, analysis ports and FIFOs. |
|  | I-UVM-2C Configuration and Resources | Configuration DB and resources. |
|  | I-UVM-3A Sequences and Items | Basic sequences and sequence items. |
|  | I-UVM-3C Your First Complete UVM Testbench | Putting the pieces together into one runnable environment. |
|  | I-UVM-3B Advanced Sequencing and Layering | Sequencer-driver handshake, arbitration, sequence libraries, layering, virtual sequencers, interrupts (9 lessons). |
|  | I-UVM-4 Policy Classes | What print, compare, copy and pack do; field-macro flags, `do_*` hooks and policy knobs. |
|  | I-UVM-5 Container Classes | `uvm_pool`/`uvm_queue` vs. native containers; shared events and barriers. |
|  | I-UVM-6 Recording Classes | Recording transactions into a transaction database next to the waveforms. |
|  | I-SV-8 Power Intent and UPF *(elective)* | Power intent and UPF fundamentals. |
| **Tier 3 – Advanced** (22 modules, 25 lessons) | A-UVM-6 Scoreboards and Reference Models | Reference-model scoreboards and end-of-test accounting. |
|  | A-UVM-7 VIP Construction | Building reusable verification IP. |
|  | A-UVM-5 UVM Callbacks | Registration, lifecycle, add/delete ordering, factory comparison. |
|  | A-UVM-8 Multi-Agent Topologies | Several agents in one environment, coordinated by virtual sequences. |
|  | A-UVM-9 Reset and Error Injection | Reset handling mid-test and error injection. |
|  | A-UVM-4A RAL Fundamentals | Register models, backdoor/frontdoor access, mirroring. |
|  | A-UVM-4B Advanced RAL Techniques | Explicit vs. implicit prediction, frontdoor vs. backdoor, built-in register sequences. |
|  | B-AMBA-1, B-AMBA-2 AMBA Families and Intuition | Comparing APB, AHB-Lite, AXI4, AXI4-Lite, AXI4-Stream, ACE and CHI; analogies for AHB and AXI. |
|  | B-APB-1 APB Protocol & Verification | APB transfers and how to verify them. |
|  | B-AHB-1 to B-AHB-3 AHB | Design and timing, pitfalls, verification methodology. |
|  | B-AXI-1 to B-AXI-6 AXI | Channels and handshake, burst math, ordering and IDs, expert features, interconnect deadlocks, verification and performance. |
|  | B-AMBA-F1 to B-AMBA-F3 AMBA Finishers | AHB↔AXI bridges, ACE/CHI coherency, an interview and debug clinic. |
| **Tier 4 – Expert** (12 modules, 17 lessons) | E-DBG-1 Advanced Debug | Transaction tracing, waveform strategy, failure triage, hang triage. |
|  | E-CUST-1 Methodology Customization | Scaling teams, guidelines, custom phases. |
|  | E-PERF-1 Performance | Optimization tactics, parallel regressions. |
|  | E-INT-1 UVM + Formal | Hybrid flows, assumptions/assertions alignment. |
|  | E-PSS-1 Portable Stimulus Standard | One PSS 3.0 scenario model turned by a tool into a UVM virtual sequence and a C test. |
|  | E-PWR-1 Power-Aware Verification | Power-aware UVM verification strategy. |
|  | E-SOC-1 SoC Verification | Multi-IP integration, environment reuse, firmware and testbench, system scenarios, sign-off. |
|  | E-EMU-1 Emulation-Aware Verification *(elective)* | Splitting an agent into an HDL-side BFM and an HVL-side proxy so the bench runs on an emulator. |
|  | E-PYUVM-1 Python-Based Verification *(elective)* | cocotb tests and pyuvm environments in Python. |
|  | E-UVM-ML-1 Multi-Language Verification *(elective)* | Connecting C++ or SystemC models to UVM: DPI, TLM-2 bridges, co-simulation. |
|  | E-RISCV-1 RISC-V Verification *(elective)* | Random instruction programs, ISA coverage, trace and lock-step compare against an ISS, formal checks. |
|  | E-AI-1 AI-Driven Verification *(elective)* | Machine-learning and LLM techniques for stimulus, closure and triage; reviewing AI-generated code. |

Around the lessons:
- **Milestones M0–M8:** nine testbench milestones, from a self-checking directed testbench (M0) to a subsystem or SoC capstone (M8). Each module lists the milestones it feeds in the manifest; names and the lab that practises each live in `src/lib/learning-paths.ts`. The `/projects` page gives one project brief per milestone.
- **Learning routes:** three routes over the same modules (Junior, Practitioner, Expert), defined in `src/lib/learning-paths.ts` and shown on `/curriculum`. The placement quiz (`/quiz/placement`) suggests where to start.
- **Labs:** 30 labs under `content/curriculum/labs/`, each described by a `lab.json` manifest and opened at `/practice/lab/[labId]`. All 30 are available; three have steps checked in the browser, the rest are self-checked.
- **Other practice:** interactive models and exercises under `/practice` and `/exercises`, flashcards, the expert index (`/curriculum/expert-index`) and interview prep (`/interview-prep`).

## 4. Choosing a route and finding references

A learner can start on [the curriculum page](https://sv-uvm-guide.rakesh-n99.workers.dev/curriculum)
without an account. The three routes in [learning-paths.ts](src/lib/learning-paths.ts) connect lessons
to practice. Use the route that matches the learner's starting point.

| Route | Where to begin | What to do next |
|---|---|---|
| Junior | **Begin the Junior route** opens F1A. | Work through the steps in order. At M0, build a self-checking directed testbench. |
| Practitioner | **Find your level** opens `/quiz/placement`. | Use the recommended starting lesson and revisit gaps before moving on. |
| Expert | **Expert layers** opens `/curriculum/expert-index`. | Jump to a specific topic or choose a project at `/projects`. |

The milestones describe what a learner can build. For example, M3 pairs a reference-model
scoreboard with the `scoreboard-reference-model` lab. Find labs at `/practice#labs`, review
flashcards at `/dashboard/review` and practise explaining design decisions at `/interview-prep`.

Use [the reference library](src/lib/resources.ts) behind `/resources` to check technical claims.
Start with IEEE 1800-2023 for SystemVerilog and IEEE 1800.2-2020 for UVM. For AMBA, follow the
Arm document for the protocol in question, including IHI 0033 for AHB, IHI 0022 for AXI and
IHI 0024 for APB. Separate a standard's requirements from a particular tool's behaviour.

## 5. Authoring a lesson

Start from [the topic template](docs/topic-template.mdx) and follow the
[curriculum rubric](docs/curriculum-quality/README.md). Provide a title, a description of what
the learner will be able to do and the matching flashcard deck. The page supplies the H1.
Use these H2 headings in order, including on sub-lessons.

| Heading | What belongs here |
|---|---|
| Quick Take | Explain the idea, its value and where the analogy breaks. Set three to five measurable objectives and link prerequisites under **Before you start**. |
| Build Your Mental Model | Start with a concrete case. Trace what happens, then show a common mistake and how to recognise it. |
| Make It Work | Give a complete example, expected output, steps to reproduce it and a checklist. |
| Push Further | Explain a corner case, a tool limitation or a design trade-off in an expert subsection. |
| Practice & Reinforce | Test the objectives with at least four quiz questions and explanations, matching flashcards and a hands-on task. |
| References & Next Topics | Cite checked clauses, link related lessons and verify the next destination against the generated navigation. |

Mark compilable SystemVerilog units with `// compile` and fragments with `// snippet`.
[The compiler driver](scripts/compile-sv.mjs) explains how to group multi-file examples. Check one
lesson through its MDX render pipeline before reviewing the full course. For example, run
`node scripts/check-mdx.mjs --render content/curriculum/T1_Foundational/F1A_The_Cost_of_Bugs/index.mdx`.

## 6. Designing a figure or interaction

Start with the question a learner should be able to answer. In a scoreboard diagram, for example,
the important part may be the unmatched transaction. Give that transaction the strongest visual
emphasis and keep the other items readable at rest. Pair colour with a label, shape or line style.

- Follow sections 13 and 14 of [DESIGN.md](docs/planning/site-design-refresh-2026-11-10/DESIGN.md).
  Use figure tokens from [globals.css](src/app/globals.css) for roles and states. Code, logs and
  traces stay on the dark code surface in both themes.
- Use [DiagramKit.tsx](src/components/mdx/DiagramKit.tsx) for MDX architecture, timing and
  sequence diagrams. An `ArchitectureDiagram` uses the grid layout to place its `BlockDiagram`
  nodes. Give the diagram a title and a caption that explains the point.
- Keep behavioural models testable in `src/lib/`. Label assumptions and provide keyboard controls.
  Check the reserved height for lazy content in
  [lazy-mdx-interactives.ts](src/components/mdx/lazy-mdx-interactives.ts).
- Inspect the default and operated states in light and dark at 390 and 1440 px. At phone width
  keep figure text at least 11 px. Aim for at least 4.5:1 contrast for text and 3:1 for marks.
  A wide kit drawing can scroll inside its frame. The lesson page must still fit the viewport.

## 7. Where learner data lives

The public site runs without sign-in. A learner can open a lesson, work in a lab and see progress
at `/dashboard` in the same browser. The notebook at `/dashboard/notebook` and the self-assessment
at `/assessment` also use browser data. Switching devices or browser profiles does not transfer it.

**Before clearing site data or changing browsers**, export a JSON backup at `/settings`. In the
destination browser, preview the import and choose whether to merge or replace the local records.
Reset removes learner records and preserves interface preferences such as the theme.

[The learner store](src/lib/learner-store/keys.ts) tracks progress, route choice, lab workspaces,
notes, reviews and assessments in `localStorage`. [Backup handling](src/lib/learner-store/backup.ts)
validates incoming records and skips invalid entries. When adding a new record, cover export,
import and reset in [the store tests](tests/lib/learner-store/backup.test.ts).

Account support is optional. [Site features](src/lib/site-features.ts) gate community, the AI tutor
and server simulation behind accounts and their respective flags. The
[server gate](src/server/persistence-gate.ts) also checks the database, sign-in provider and
session secret before enabling authentication. [SERVER_SYNC_READY](src/lib/persistence/accounts.ts)
is false, so enabling account UI alone does not move progress to a server. Keep local secrets in
`.env.local` and use a disposable PostgreSQL database for account tests.

## 8. Choosing checks

The scripts in [package.json](package.json) and [the quality workflow](.github/workflows/quality-gates.yml)
define the checks. Run the narrow checks while editing, then the checks for the affected feature.

| Change | Checks |
|---|---|
| TypeScript or React | `npm run type-check`, `npm run lint` and `npm test`. [Vitest](vitest.config.mts) discovers unit and integration tests under `tests/` and excludes `tests/e2e/`. |
| Lessons and decks | `npm run validate:content` checks manifests and the generated search index. `npm run validate:flashcards` checks the cards. [The render smoke test](tests/curriculum/mdx-render-smoke.test.tsx) compiles lessons. |
| Figures | `npx vitest run tests/lib/diagram-kit-content.test.ts tests/lib/block-diagram-overlap.test.ts --maxWorkers 2` checks lesson layouts and container crossings. Review the rendered pages as well. |
| Labs and verification code | `npm run test:labs:strict` runs [the lab audit](tests/qa/labsPlatformAudit.spec.ts). `npm run test:sv` checks tagged examples and lab units with Verilator. Use `npm run audit:uvm-factory` for UVM changes. |
| Public learner flow | `npm run test:e2e:release` runs Chromium on port 3100, including phone emulation. See [the Playwright inventory](docs/curriculum-quality/e2e-specs-2026-12-17.md) for the release and manual suites. |
| Account behaviour | Follow [the local setup](CONTRIBUTING.md#accounts-mode) before `npm run test:e2e:accounts`. This runs `account-preferences.spec.ts` and `navigation.spec.ts` on port 3101. |

[Playwright](playwright.config.ts) normally starts a development server. Run the two modes in
sequence because they share build output. For a local anonymous check against an existing server,
set `E2E_EXTERNAL_BASE_URL` and run the selected specs directly with Playwright. The separate
`npm run test:e2e` wrapper builds first.

CI rehearses the schema migration against PostgreSQL 16. Then `npm run test:ci` runs type, lint,
unit, lab, SystemVerilog, content, build, bundle and prerender checks. CI uses Verilator v5.052
and Accellera `uvm-core` 2020.3.1. The two Playwright commands run in later workflow steps.

## 9. Contributing and releasing

1. Check [TASKS.md](TASKS.md), the assigned brief and [AGENTS.md](AGENTS.md). Start a focused
   branch and keep unrelated edits separate.
2. Change the source files listed below. After a curriculum change, run `npm run generate:curriculum`
   and review the generated differences. After a lab manifest change, run `npm run generate:labs`.
   Record template migrations in [the migration tracker](docs/topic-template-migration.md).
3. Run the relevant checks from section 8. Follow [the PR checklist](docs/pr-checklist.md) and
   [the PR template](.github/PULL_REQUEST_TEMPLATE.md). Include the learner impact, evidence for
   visual changes and the result of each check, including anything blocked.
4. The quality workflow runs on pushes to `curriculum-quality-program` unless all changed files
   are under `docs/`. It also runs on pull requests targeting `main` and on manual dispatch.
   After review and successful checks, the lead releases through `main`. Cloudflare Workers Builds
   deploys that branch. See [the deployment runbook](docs/deploy/cloudflare.md#continuous-deployment-workers-builds).

## 10. Where to make changes

| Task | Source | Related output or check |
|---|---|---|
| Change module order | [Curriculum manifest](content/curriculum/curriculum.manifest.json) and lesson MDX under `content/curriculum/` | `src/lib/curriculum-data.tsx` and `src/generated/search-index.json` |
| Connect a lab | Lab manifests and assets under `content/curriculum/labs/` | `src/generated/lab-registry.ts` |
| Revise a deck | Cards under `content/flashcards/` and [deck mapping](src/lib/flashcard-decks.ts) | `npm run validate:flashcards` |
| Change navigation | [Site links](src/lib/site-links.ts) and [learning routes](src/lib/learning-paths.ts) | [Navigation tests](tests/lib/site-links.test.ts) and [route tests](tests/lib/learning-paths.test.ts) |
| Change deployment behaviour | [OpenNext configuration](open-next.config.ts) and [Worker configuration](wrangler.jsonc) | [Deployment runbook](docs/deploy/cloudflare.md) |

## 11. Guide history

- **2026-12-17** — Updated sections 4–11 with route examples, browser backup and recovery,
  desktop and phone coverage, diagram checks and the release path.
- **2026-12-07** — Documented the no-login site, figure design rules and separate account tests.
- **2025-09-17** — Adopted the six lesson sections from Quick Take through References & Next Topics.
