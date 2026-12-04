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

Today the curriculum has 4 tiers, 74 modules and 112 lessons. Each module is a folder of lessons (`index.mdx` plus any extra lessons). Modules are **core** unless marked *elective*.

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
| **Tier 4 – Expert** (12 modules, 15 lessons) | E-DBG-1 Advanced Debug | Transaction tracing, waveform strategy, failure triage, hang triage. |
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

## 4. Learning Blueprint & Recommended Resources
- **SystemVerilog fundamentals:**
  - *SystemVerilog for Verification* (Spear & Tumbush) – definitive language primer.
  - Siemens Verification Academy SV track – free vendor-backed video curriculum.
  - Doulos tutorials & Sunburst Design papers – focused guidance on interfaces, CDC, assertions.
- **UVM methodology:**
  - *UVM Cookbook* and Accellera user guide – canonical library behaviors.
  - Verification Academy UVM courses & DVCon papers – advanced factory, phasing, and register techniques.
  - Blogs/podcasts (Verification Gentleman, AgileSoC) – applied tips and war stories.
- **Deliberate practice:**
  - Scaffold labs with simulation tool checklists.
  - Blend constrained-random and directed tests; tie coverage bins back to verification plan items.
  - Maintain a personal debugging log (issue → hypothesis → fix) to reinforce lessons.

## 5. Authoring Standards
Use this structure for each curriculum topic (H2 order is mandatory):
1. **Quick Take** – crisp definition, why it matters, analogy (`**The Analogy:**`).
2. **Build Your Mental Model** – mechanics, visuals, common pitfalls with `###` subsections.
3. **Make It Work** – runnable walkthrough, step-by-step checklist.
4. **Push Further** – advanced patterns, methodology insights.
5. **Practice & Reinforce** – quizzes, flashcards, labs, AI prompts (bullet list).
6. **References & Next Topics** – cite primary sources, link prerequisites/follow-ups.

Additional rules:
- Do not add explicit `#` H1 in MDX (provided by layout).
- Bold the first appearance of key terms and UI labels; use inline code for keywords/commands.
- Embed runnable examples (` ```systemverilog`) and mark partial snippets (`// snippet`).
- Provide at least one visual per major section (diagram, chart, animation). If pending, leave `*Visual coming soon*` placeholder.
- Required front matter keys: `title`, `description`, `flashcards`; add `tags` when useful.
- Definition of Done: template followed, runnable example + practice element included, checklist present, references mapped to blueprint resources, lint/tests run, SME review requested.

## 6. Visual & Interaction Guidelines
- **Palette:** navy base (`#050B1A`), glass surfaces (`rgba(20,33,61,0.65)` with blur), neon cyan accent (`#64FFDA`), warm CTA accent (`#FFCA86`), gradient hero (`linear-gradient(120deg, #64FFDA 0%, #7C4DFF 100%)`).
- **Typography:** `Cal Sans` (display), `Inter` (body), `JetBrains Mono` (code). Cap body line length at ~70 characters.
- **Glass cards:** 24px radius, 1px translucent border, `backdrop-filter: blur(18px)`, shadow `0 20px 45px rgba(15,24,45,0.45)`.
- **Content density:** Max 3–4 sentences per paragraph; break long sections with callouts, diagrams, or accordions.
- **Motion:** Subtle translateY(-4px) hover, fade/slide reveals (0.4s ease-out). Respect reduced motion preferences.
- **Utilities:** Provide shared Tailwind tokens/utilities for colors, shadows, blur, and gradient dividers.
- **Assets:** Store SVGs/backgrounds under `public/visuals/`; maintain design token parity with Figma or JSON exports.

## 7. Data & Security Snapshot
- User documents are keyed by Firebase Auth UID; learners may read/write only their own profile and sub-collections (`progress`, `flashcardProgress`, `exerciseScores`).
- Topic/resource collections are read-only from the client; writes occur via admin tooling.
- Default rule stance is deny-unless-allowed. Incorporate validation checks on `request.resource.data` in production.
- Introduce admin custom claims for elevated access and test rules with the Firebase emulator before deploying.

## 8. Testing & Quality Expectations
- Automated coverage evolves with features: add/update unit, integration, and E2E specs as part of each change (`TASKS.md` → `QA-4`).
- Focused Playwright suites: `tests/e2e/curriculum-links.spec.ts`, `tests/e2e/curriculum-nav.spec.ts`, `tests/e2e/exercise-feedback.spec.ts`.
- Full health check before release: `npm run lint && npm run test && npm run build && npm run test:e2e`.

## 9. Contribution Workflow
- Day-to-day contribution process lives in `CONTRIBUTING.md` (branching, review, Definition of Done).
- `TASKS.md` tracks active engineering/content work; update status as part of each PR.
- `prompt_to_resume.txt` captures handoff notes between sessions.
- `SESSION_HANDOFF.txt` captures session handoff state for multi-session workstreams.

## 10. Reference Summary
- **Code:** curriculum content under `content/curriculum`, layouts/components in `src/components` and `src/app`.
- **Data/config:** `src/lib/curriculum-data.tsx`, `next.config.mjs`, `tailwind.config.ts`.
- **Testing:** `tests/e2e`, `vitest.config.mts`.
- **Assets:** `public/visuals/`, `public/diagrams/`.

## 11. Changelog
- **2025-10-10:** Consolidated planning, style, blueprint, and visual guides into this handbook; migrated outstanding work to `TASKS.md`.
- **2025-10-07:** Homepage personalization sourced from `/api/engagement/:userId`; navigation polish added placement quiz, privacy, terms, settings, notifications routes.
- **2025-09-17:** Adopted Quick Take → References structure; refreshed style and visual guidelines.
