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
- **Primary standards & reference library:** The checked reference list lives in [src/lib/resources.ts](src/lib/resources.ts) and renders at `/resources` (`src/app/(learning)/resources/page.tsx`):
  - **Standards:** IEEE 1800-2023 (SystemVerilog), IEEE 1800.2-2020 (UVM), and Accellera `uvm-core` (`2020.3.1` in CI).
  - **AMBA specifications:** Arm IHI 0022 (AXI), IHI 0033 (AHB), IHI 0024 (APB), IHI 0051 (AXI-Stream), and IHI 0050 (CHI).
  - **Free tools:** Verilator, Icarus Verilog, EDA Playground, cocotb, pyuvm, riscv-dv, GTKWave, Surfer, Verible, and sv-tests.
- **Structured progression:** Three routes (Junior, Practitioner, Expert) in `src/lib/learning-paths.ts` map modules onto the M0–M8 testbench milestone ladder ([tb-mastery-progression.md](docs/audit/2026-10-03-learning-outcomes/tb-mastery-progression.md)) and project briefs on `/projects`.
- **Deliberate practice:** Pair lessons with the 30 manifest-backed labs under `content/curriculum/labs/`, model-backed interactives on `/practice`, spaced-repetition flashcards on `/dashboard/review`, and interview banks on `/interview-prep`.

## 5. Authoring Standards
- **Rubric & depth ladder:** Follow [docs/curriculum-quality/README.md](docs/curriculum-quality/README.md) (rubric R1–R9, severities S1–S4, concept completeness checklist, and Core / Practitioner / Expert layering).
- **Mandatory H2 order** (starter scaffold in [docs/topic-template.mdx](docs/topic-template.mdx)):
  1. **Quick Take** – What it is, Why it matters, **The Analogy** (with limits), 3–5 measurable objectives, and **Before you start** prerequisites.
  2. **Build Your Mental Model** – progressive core-to-practitioner explanation, accurate visuals, and explicit pitfalls.
  3. **Make It Work** – compilable IEEE 1800-2023 / IEEE 1800.2 worked example with expected output, how-to steps, and a checklist.
  4. **Push Further** – expert subsections (`### Expert: ...`) covering LRM corner cases, tool caveats, methodology trade-offs, scale, and interview angles.
  5. **Practice & Reinforce** – retrieval quiz (4+ questions), matching flashcards, and a hands-on element (kata, exercise, lab link, or debug challenge).
  6. **References & Next Topics** – primary sources with verified clause numbers, prerequisites, related lessons, and the generated Next link.
- **Frontmatter & MDX rules:** Omit explicit `#` H1 headings (provided by layout); wrap bare `<` and `<=` in prose in backticks. `scripts/validate-content-manifests.mjs` validates frontmatter (`title`, `description`, `flashcards` or `flashcardId`, plus optional `order`, `tier`, `components`, `conceptLinking`, and `sources`).
- **Code & validation:** Write compilable IEEE 1800-2023 / `uvm-core` units (tagged `// compile` where checked by `scripts/compile-sv.mjs`) or mark partial blocks `// snippet`, using 2-space indentation, `logic`, `always_ff` with `<=`, `always_comb` with `=`, and UVM factory creation (`::type_id::create`). Check edited lessons with `node scripts/check-mdx.mjs` (0 errors), `npm run validate:content`, and `npm run validate:flashcards`.

## 6. Visual & Interaction Guidelines
- **Design contract:** The UI follows "the verification bench" contract in [DESIGN.md](docs/planning/site-design-refresh-2026-11-10/DESIGN.md), implemented with semantic HSL tokens in `src/app/globals.css` and `tailwind.config.ts`.
- **Modes, colour & glass:** Two modes (`light` and `dark`, plus `system` via `src/components/providers/ThemeProvider.tsx`, keyed on `data-theme`), one sky accent (`--primary`), four tier colours (`--tier-1` teal, `--tier-2` blue, `--tier-3` violet, `--tier-4` amber), and always-dark code surfaces (`--code-surface`). Floating chrome uses blurred glass (`glass`), secondary panels use quiet glass (`glass-quiet`), and running lesson prose and code stay on solid surfaces. WCAG AA contrast is enforced by `tests/app/theme-contrast.test.ts`.
- **Typography & signature:** Self-hosted **IBM Plex Sans** (latin + greek, weights 400/500/600; bold mapped to 600) and **JetBrains Mono** (ligatures disabled), loaded by `src/app/fonts.ts` from `public/fonts/`. Module codes and milestone IDs render via `src/components/ui/SignalTag.tsx`.
- **Motion:** Single easing curve `cubic-bezier(0.22, 1, 0.36, 1)` (150–300 ms); surface/colour hover changes only (no lift or scroll-triggered reveals); full `prefers-reduced-motion` support.
- **Instructional visuals & diagram kit:** Follow [visual-language.md](docs/visual-learning/visual-language.md) (see also [rebuild-plan.md](docs/visual-learning/rebuild-plan.md) and [FIGURES-PLAN.md](docs/planning/site-design-refresh-2026-11-10/FIGURES-PLAN.md)). Behavioural visuals run on pure tested models in `src/lib/` (such as `src/lib/sv-scheduler-model.ts`), declare fidelity, pair colour encodings in `src/components/visual-system/visual-language.ts` with non-colour cues, and never autoplay. Static MDX figures use `<ArchitectureDiagram>`, `<TimingDiagram>`, and `<SequenceDiagram>` from `src/components/mdx/DiagramKit.tsx`, validated by `tests/lib/diagram-kit-content.test.ts`.

## 7. Data & Security Snapshot
- **No-login deployment & browser storage:** The Cloudflare Workers deployment (`wrangler.jsonc`, `open-next.config.ts`, [docs/deploy/cloudflare.md](docs/deploy/cloudflare.md)) runs with all build-time feature flags off (`src/tools/featureFlags.ts`, `src/lib/site-features.ts`, `src/lib/persistence/accounts.ts`). Lessons, labs, `/dashboard`, `/dashboard/review`, `/dashboard/notebook`, `/assessment`, and `/settings` are prerendered static shells. Learner progress, lab workspaces, flashcard schedules, notes, quiz/placement results, and practised interview items are stored in browser `localStorage` via `src/lib/learner-store/keys.ts` and `src/lib/learner-store/record.ts`, with validated JSON export, import, and reset in `src/lib/learner-store/backup.ts` (exposed on `/settings`).
- **Dormant server accounts & PostgreSQL schema:** Optional server persistence uses NextAuth (`src/lib/auth.ts`: Google OAuth, or a token-gated `test-credentials` provider outside production when `AUTH_TEST_MODE=true`) and PostgreSQL via Prisma (`prisma/schema.prisma`, lazy client in `src/lib/prisma.ts`, covering `User`, `LessonProgress`, `Flashcard`, `LabAttempt`, `AssessmentAttempt`, `AssessmentResponse`, `Activity`, `Goal`, `Review`, `SimulationJob`, `Certification`, `Lab`, and `Quiz`). `src/app/api/auth/[...nextauth]/route.ts` is guarded by `isServerPersistenceConfigured()` in `src/server/persistence-gate.ts` (requiring `NEXT_PUBLIC_FEATURE_FLAG_ACCOUNT_UI`, `DATABASE_URL`, a sign-in provider, and `NEXTAUTH_SECRET` or `SESSION_SECRET`); while closed, `/api/auth/session` answers `200 {}`, `/api/auth/_log` answers `204`, and other auth paths answer `404`. `SERVER_SYNC_READY` in `src/lib/persistence/accounts.ts` is `false`, and `src/contexts/AuthContext.tsx` returns a signed-out constant when accounts are off so pages make no session requests.
- **Gated legacy Firebase imports:** `src/lib/firebase.ts` (falling back to `src/lib/firebaseConfig.mock.ts` when Firebase public environment variables are unset) is still imported by `src/app/(learning)/community/CommunityPageClient.tsx` (loaded by `src/app/(learning)/community/page.tsx`) and `src/app/(learning)/community/post/[postId]/page.tsx`. Both routes return `404` unless `SITE_FEATURES.community` (requiring both `community` and `accountUI` flags) is enabled.
- **Secrets:** Keep local secrets out of git; manage production Worker secrets with `wrangler secret put` as documented in [docs/deploy/cloudflare.md](docs/deploy/cloudflare.md).

## 8. Testing & Quality Expectations
- **Vitest suites:** Configured in `vitest.config.mts` (jsdom, specs under `tests/` excluding `tests/e2e/`). Key commands and checks: `npm test`, `npm run test:labs:strict` (`tests/qa/labsPlatformAudit.spec.ts`), `tests/topicTemplate.spec.ts`, `tests/app/theme-contrast.test.ts`, and `tests/lib/diagram-kit-content.test.ts`.
- **Content, SystemVerilog & build checks:** `npm run test:ci` executes `npm run type-check`, `npm run lint`, `npm test`, `npm run test:labs:strict`, `npm run test:sv` (Verilator via `scripts/compile-sv.mjs`), `npm run validate:content`, `ANALYZE=true npm run build`, `npm run bundle:check`, and `npm run check:prerender`. Additional scripts include `npm run validate:redirects`, `npm run validate:flashcards`, `npm run audit:uvm-factory`, and `npm run test:migration-rehearsal` (`scripts/rehearse-normalize-user-state-migration.sh` against PostgreSQL 16).
- **Playwright E2E suites:** Configured in `playwright.config.ts` (local build-and-run wrapper in `scripts/run-e2e-tests.cjs` via `npm run test:e2e`) with two isolated modes (setup details in [CONTRIBUTING.md](CONTRIBUTING.md)):
  - **Anonymous release suite** (`npm run test:e2e:release`, port 3100, default deployed mode): `tests/e2e/labs.spec.ts`, `tests/e2e/learner-flow.spec.ts`, `tests/e2e/regression-gates.spec.ts`, `tests/e2e/systemverilog-3d-deep-linking.spec.ts`, `tests/e2e/feature-flags.spec.ts`, `tests/e2e/flashcard-review.spec.ts`, `tests/e2e/teach-back-notebook.spec.ts`, `tests/e2e/learner-dashboard.spec.ts`, `tests/e2e/placement-local.spec.ts`, and `tests/e2e/settings-data.spec.ts`.
  - **Accounts suite** (`npm run test:e2e:accounts`, port 3101, `E2E_ACCOUNTS=true` with disposable PostgreSQL): `tests/e2e/account-preferences.spec.ts` and `tests/e2e/navigation.spec.ts`.
- **CI workflow:** [.github/workflows/quality-gates.yml](.github/workflows/quality-gates.yml) runs on pushes to `curriculum-quality-program` (skipping docs-only changes) and PRs to `main`, executing migration rehearsal, `npm run test:ci` (with Verilator and `uvm-core` `2020.3.1`), `npm run test:e2e:release`, and `npm run test:e2e:accounts`.

## 9. Contribution Workflow
- **Guides & checklists:** Follow [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md) (strict TypeScript, 2-space indentation, `PascalCase` components, `kebab-case` curriculum MDX), [docs/pr-checklist.md](docs/pr-checklist.md), and [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md).
- **Pre-commit hooks:** `husky` and `lint-staged` in `package.json` run `next lint --max-warnings=0 --file` and `vitest related --run` on staged JS/TS files, and `next lint --max-warnings=0 --file` on staged Markdown/MDX files.
- **Task tracking & handoffs:** [TASKS.md](TASKS.md) is the single source of truth for active backlog items; [SESSION_HANDOFF.txt](SESSION_HANDOFF.txt) and [docs/curriculum-quality/workflows/RESTART.md](docs/curriculum-quality/workflows/RESTART.md) hold session and workflow resume state.
- **Derived outputs & trackers:** Run `npm run generate:curriculum` after curriculum or manifest edits (`prebuild` also runs it) and `npm run generate:labs` after lab manifest edits; update [docs/topic-template-migration.md](docs/topic-template-migration.md) when migrating topic pages.

## 10. Reference Summary
- **Curriculum & content:** `content/curriculum/` (`content/curriculum/curriculum.manifest.json`, `content/curriculum/redirects.json`, `content/curriculum/labs/`), `content/flashcards/`, and `src/lib/resources.ts`.
- **App & components:** `src/app/` (`src/app/globals.css`, `src/app/fonts.ts`), `src/components/` (`src/components/mdx/DiagramKit.tsx`, `src/components/mdx/lazy-mdx-interactives.ts`, `src/components/visual-system/visual-language.ts`, `src/components/ui/SignalTag.tsx`), and `src/middleware.ts`.
- **State, data & registries:** `src/lib/learner-store/` (`src/lib/learner-store/keys.ts`, `src/lib/learner-store/record.ts`, `src/lib/learner-store/backup.ts`), `src/lib/curriculum-data.tsx`, `src/lib/learning-paths.ts`, `src/lib/flashcard-decks.ts`, `src/generated/search-index.json`, `src/generated/lab-registry.ts`, `prisma/schema.prisma`, `src/lib/auth.ts`, `src/server/persistence-gate.ts`, and `src/tools/featureFlags.ts`.
- **Config & CI:** `package.json`, `next.config.mjs`, `tailwind.config.ts`, `vitest.config.mts`, `playwright.config.ts`, `open-next.config.ts`, `wrangler.jsonc`, and [.github/workflows/quality-gates.yml](.github/workflows/quality-gates.yml).
- **Tests, scripts & assets:** `tests/`, `tests/e2e/`, `scripts/` (`scripts/check-mdx.mjs`, `scripts/validate-content-manifests.mjs`, `scripts/compile-sv.mjs`), and `public/fonts/`.
- **Key docs:** [AGENTS.md](AGENTS.md), [CONTRIBUTING.md](CONTRIBUTING.md), [TASKS.md](TASKS.md), [docs/pr-checklist.md](docs/pr-checklist.md), [docs/curriculum-quality/README.md](docs/curriculum-quality/README.md), [DESIGN.md](docs/planning/site-design-refresh-2026-11-10/DESIGN.md), [visual-language.md](docs/visual-learning/visual-language.md), and [docs/deploy/cloudflare.md](docs/deploy/cloudflare.md).

## 11. Changelog
- **2026-12-04:** Rewrote sections 4 to 11 to match the current repository: verified reference library and routes, curriculum-quality authoring rubric, verification-bench design system and visual-language rules, no-login browser storage with dormant NextAuth/Prisma and gated legacy Firebase imports, current Vitest/Playwright/CI quality gates, contribution workflow, and reference paths.
- **2025-10-10:** Consolidated planning, style, blueprint, and visual guides into this handbook; migrated outstanding work to `TASKS.md`.
- **2025-10-07:** Homepage personalization sourced from `/api/engagement/:userId`; navigation polish added placement quiz, privacy, terms, settings, notifications routes.
- **2025-09-17:** Adopted Quick Take → References structure; refreshed style and visual guidelines.
