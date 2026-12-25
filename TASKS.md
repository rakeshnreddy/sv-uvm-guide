# TASKS.md — Active Backlog and Site State

Last Updated: 2026-12-25
Purpose: Single source of truth for active pending work. Session state lives in `SESSION_HANDOFF.txt`. Detailed progress for the active workstream is tracked in `docs/planning/lesson-analysis-tracker.md`. The full implementation spec for the T1 upgrade is at `docs/planning/foundational-upgrade-spec.md`.

Learning-outcome audit + visual slice (2026-10-03): [audit index](docs/audit/2026-10-03-learning-outcomes/README.md) · [improvement plan](docs/audit/2026-10-03-learning-outcomes/improvement-plan.md) · [handoff prompt](docs/audit/2026-10-03-learning-outcomes/implementation-handoff-prompt.md) · [visual language](docs/visual-learning/visual-language.md).

Context audit (2026-10-03): [Project analysis](docs/project-analysis-2026-10-03.md) and [new-agent prompt](docs/agent-context-prompt.md). Analysis performed on latest merged `main`, `488f7f43`; active task statuses below are unchanged. The report distinguishes fresh local checks from historical CI and documents schema/integration gaps before implementation resumes.

---

## Active Pending Tasks

| Order | ID | Priority | Status | Description | Next Action |
|---:|---|---|---|---|---|
| 1 | CURRICULUM-QUALITY-PROGRAM | P0 | complete | Analyze every lesson (105 files, 69 modules) against intent cards and the rubric in [docs/curriculum-quality/README.md](docs/curriculum-quality/README.md), then rewrite or update each one with a managed agent swarm (analyst → adversarial verifier → author → accuracy and pedagogy reviewers). Absorbs DEEP-ANALYSIS-SWEEP and the content parts of T1-FOUNDATIONAL-UPGRADE and TRUST-1/3/5/6. | Closed 2026-12-24 at the owner's word. Closure checks released 2026-12-04 (checkpoint 37, `8cef617a`); the figure work that was left open then is finished (checkpoints 58 to 60, tracker at 0 old-look visuals). What remains is in rows 15 and 18. |
| 2 | T1-FOUNDATIONAL-UPGRADE | P0 | complete | Execute the Foundational Curriculum Implementation Spec: Add LRM citations, normalize code styles, migrate to foundational_systemverilog.json, add 6 new visualizers, and standard katas for all 13 T1 modules. | 2026-10-03: F3C delivered as the visual-first reference lesson (spec's `RaceConditionDebugger` + 4 companion visuals on a tested scheduler model, 2 katas); scheduling content corrected in F2C/F3A/F3B/F4C. **Before continuing, fix the spec's clause numbers and region model** (audit appendix A §6). Visual rebuild (branch `visual-curriculum-rebuild`) also delivered NetResolutionSimulator (VIS-SV-1), ClockingBlockSkewVisualizer (VIS-SV-5) and model-backed visuals for every other T1 module. Next: foundational bank via the existing bank schema, katas for the other 12 modules. |
| 3 | DEEP-ANALYSIS-SWEEP | P1 | superseded | Fresh-eyes 7-dimension analysis of all 69 curriculum modules — analyze → implement → validate → close, one module at a time | Superseded by CURRICULUM-QUALITY-PROGRAM (same goal, run as a managed swarm). |
| 4 | CLOSURE-CHECKS | P0 | complete | Whole-site 390 px and contrast sweep (184 routes), e2e, bundle, PROJECT_GUIDE section 3, M2 passive step, placement questions, print Next line, tablet heights. Checkpoint 37. | — |
| 5 | FIGURES-NEW-LOOK | P1 | complete | Every visual redrawn in the new figure look, on purpose and reviewed. Done with checkpoint 59 (2026-12-22): 0 old-look visuals of 1,796 since checkpoint 58 (batch 11), and batch 12 (follow-ups to components already in the new look: shadow values, two outlines, the phasing timeline, the deadlock graph badges, the WaveDrom text rule, the traffic-light state diagram) is live. What the reviews left open is row 18. Counts in `docs/planning/site-design-refresh-2026-11-10/figure-tracker.md`; state in `docs/curriculum-quality/workflows/RESTART.md`. | — |
| 6 | E2E-NON-CI | P1 | complete | 29 Playwright specs not in CI. Fix the 7 stale tests (old selectors and text) and move a stable subset into CI, or retire them. This also updates the `OPS-1` notes in `AGENTS.md` later, if you agree. Done in checkpoint 53 (`fb645190a`), found by the 2026-12-21 backlog audit. | — |
| 7 | OPERATORS-BASELINE | P1 | complete | Record a released figure-gate baseline for Operators and Expressions so G14 passes. Done in checkpoint 60 (2026-12-22): the lesson is the sixth frozen lesson (`scripts/figure-gates/released.cjs`) and its baseline is `docs/planning/site-design-refresh-2026-11-10/reports/F2A_Core_Data_Types--operators-and-expressions.released-baseline.json`, with no finding in it. Recorded against the original artwork (`--base 11cc5cc6 --skip G2 --write-released-baseline`; the skip is documented in the gate: two paragraphs of prose changed after the redraw, in checkpoint 35, the owner's decision). The words are compared in a run with a later base (`--base 822afc439`), which passes every gate. Two gate fixes came with it: a stale audit marker no longer stops the browser step, and G16 finds a 4 px rim by its own colour (it had read a different set of ramp findings on `SignednessVisualizer` in each of three runs; six of six readings are clean since). | — |
| 8 | KIT-OVERLAP-CI | P2 | complete | Run `containerOverlapWarnings` over every MDX BlockDiagram spec in CI. It would have caught the I-SV-2B container overlap. Done in checkpoint 53 (`fb645190a`): `tests/lib/block-diagram-overlap.test.ts` runs in the unit suite. | — |
| 9 | KIT-REQUESTS | P2 | complete | 28 figures with an edge label across a container border need lesson edits, F2D tasks-functions first. List in REVIEW-QUEUE.md under Kit requests. Done 2026-12-22: the last lesson edit (I-UVM-3C, the second bench: cells 128 wide and gaps 100, so the `config_db` label clears the env border at the same total width) removed that entry from `tests/lib/diagram-kit-known-issues.json`. The two entries left (E-EMU-1, `write_burst` and `burst_seen`) cross three nested borders in one gap and need a kit option (a wider gap for one column), which is a kit request, not a lesson edit. | — |
| 10 | PROJECT-GUIDE-4-11 | P2 | complete | PROJECT_GUIDE sections 4 to 11 are stale: they still describe Firebase and old spec names. Rewrite them to match the site. Done in checkpoint 53 (`fb645190a`). | — |
| 11 | LOCAL-PATHS-SCRIPTS | P3 | complete | 33 doc and data files still hold local folder paths because scripts read them. Change the scripts to accept placeholders, then replace the paths. Done in checkpoint 40 (`7d27cca27`). Two files still hold the path pattern as a placeholder to match, not as a real path. | — |
| 12 | FLASHCARDS-REMOVED-MODULES | P3 | complete | Flashcard files `A-UVM-1_Advanced_Sequencing.json`, `A-UVM-2_The_UVM_Factory.json` and `A-UVM-3_Advanced_UVM_Techniques.json` are named after removed modules. Rename, merge or remove them. Also check the `PLAT-1` count in "Current Site State". The three files no longer exist, and the count in "Current Site State" was corrected on 2026-12-21. | — |
| 13 | F2D-FOLDER-NAME | P3 | complete | The folder `F2D_Reusable_Code_and_Parallelism` is titled 'F2D: System Tasks and File I/O'. Decide which is right; a rename needs redirects. Decided by the owner on 2026-12-06: no change. The title fits that page's content; the folder name stays, so no redirects. | — |
| 14 | DMA-1-LAB-VERSION | P3 | complete | Decide whether the dma-1 lab step change needs a version bump, which reopens finished learners. Decided by the owner on 2026-12-06: no version bump; finished learners stay finished. | — |
| 15 | F1B-TABLET-21PX | P3 | todo | F1B (frozen) has a -21 px tablet height mismatch on two embeds, from a component margin. Fix at the next F1B unfreeze. | — |
| 16 | LAB-M2-STREAM-AGENT | P3 | dropped | The stream-agent version of the LAB-M2 passive step was not built. Build it or drop it. Dropped by the owner on 2026-12-21: three labs already teach passive reuse. | — |
| 17 | GATE-G7-SHADE-ONLY | P3 | complete | G7 flags every literal colour class on a changed line, so a contrast-only shade change in a released lesson's component fails it (five of the six lessons at checkpoint 37). Let G7 accept a change that only darkens or lightens the same hue, or record those lines as exceptions. Done in checkpoint 38 (`e99453a6e`): G7 accepts a change that only shades the same hue (`shadeOnlyChange`, tested in `tests/scripts/figure-gates.test.ts`). | — |
| 18 | FIGURE-FOLLOW-UPS | P3 | complete | Figures batch 13, checkpoint 63; the record is `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.md`. A script sweep (`scripts/recap-text-sweep.cjs`, 109 lessons) listed 68 recap cards with text under 11 px: 40 hand-drawn and 28 kit-drawn. Fixed and checked on rendered pages: the recap card's two-column minimum (280 to 318 px) and three pictures' own text, so no hand-drawn recap picture is under 11 px at 1280 or in the narrowest two-column cell; C5 to C9 and C11 to C13 of batch 12; the two F2C flow-control declarations; the waveform's phone view and the scope of the WaveDrom skin; the React warning in AxiMemoryMathVisualizer's frame; six old-look values of five components with a variant prop (nine embeds, found by a read of 55 such components); StreamPackLab's code screen in light. Gate: G14 leaves out the pixel floor where the base is new look (S19), G6 measures recap pictures in the narrowest two-column cell and reports kit-drawn text as a kit note, G1 reads the three Axi components as new, the gate waits for hydration, and `FIGURE_GATE_SLOW` lengthens its waits on a loaded machine. Left as kit requests (`REVIEW-QUEUE.md`, "Kit requests from figures batch 13"): the 28 kit-drawn recap pictures, kit text under 11 px at 390 in block diagrams and waveforms, `suppressHydrationWarning` on two kit `<details>`, the segmented control's cyan look, and the three older ones (a wider gap for one column for E-EMU-1, a neutral CycleWaveform highlight tone, BlockDiagram `focusId` for a container). Recorded with a reason, not worked ("Follow-ups" in the record): C10, a gate that measures a very long page in parts (E-PERF-1), a duplicate `Reinforce the essentials` heading in two lessons, G1 on panels that show only a prediction before the answer (TimescaleLab, EventRegionGame), six F3B figures without a title strip and one E-RISCV-1 figure. | — |

## Recently Completed Workstreams

| ID | Priority | Status | Description | Validation |
|---|---|---|---|---|
| VISUAL-REBUILD | P0 | complete | Rebuilt the lesson, sub-lesson, practice and exercise visuals of the earlier generation on tested models, per [rebuild-plan.md](docs/visual-learning/rebuild-plan.md): 44+ pure models in `src/lib/*-model.ts` (IEEE 1800-2023, 1800.2 / uvm-core 2020.3.1, IHI0022E, IHI0033B.b), prediction gates, debug challenges, VisualFrame fidelity labels; 22 orphan/decorative components removed; Waveform Studio and Scoreboard Connector rebuilt; content, flashcard, interview-bank and lab corrections found along the way; WCAG AA light-theme tokens, keyboard concept links, wrapping quiz options. Status per concept: [concept-visual-map.md](docs/visual-learning/concept-visual-map.md). | See SESSION_HANDOFF.txt §0 (visual rebuild) for the validation record. |
| VISUAL-F3C-SLICE | P0 | complete | Learning-outcome audit (6 deliverables + 9 appendices) and first visual-learning slice: deterministic IEEE 1800-2023 §4.5 scheduler model, reusable visual system, F3C rebuilt prediction-first; platform fixes for InteractiveCode extraction, GFM tables + callouts, numeric quiz keys, interview playground options, code ligatures, mobile lesson overflow (28→12 lessons), MDX nested-paragraph hydration errors (7 lessons → 0); scheduling misconceptions corrected and lint-guarded. | Preloaded vitest 128 files / 836 pass / 5 skip; type-check; lint; validate:content (105 MDX / 29 manifests); generate:curriculum no drift; production build + bundle budget pass; Playwright sweep of all 105 lessons at 390 px (0 page errors, 0 literal callouts/pipe tables/`[object Object]`; 12 legacy-component overflows remain → PLAT-5). |
| PR391-MERGE-BLOCKERS | P0 | complete | Close the PR #391 trust-boundary and release blockers: server-authoritative lab completion and assessment grading, usable self-attested lab steps, corrected AXI deadlock lab, index-aware Find Bit highlighting, real editor-backed queued simulation with an isolated Docker worker, legacy-content migration preservation, and required release checks. | 120 Vitest files / 795 tests; 12 Playwright learner flows; 23 SystemVerilog references compiled with Verilator; non-empty PostgreSQL 16 migration rehearsal; strict labs; 105 MDX + 29 manifests; production build; bundle guard. |
| FS-UVM-REFACTOR | P0 | complete | Implement the full-stack and UVM refactoring report: canonical auth and durable user state, route-group/server boundaries, secured AI and simulation jobs, typed curriculum/lab pipelines, protocol-correct interactives, WebGL limits, reference-code standards, and mandatory quality gates. | Superseded by the PR391-MERGE-BLOCKERS validation record above. |

## Learning Backlog (audit of 2026-12-24)

What a learner still lacks, found by a read-only audit and ranked by learner value. Item detail, evidence and proofs are in [docs/curriculum-quality/learning-audit-2026-12-24.md](docs/curriculum-quality/learning-audit-2026-12-24.md). Rows continue the numbering of the table above; take them in order after the rows there.

| Order | ID | Priority | Status | Description | Next Action |
|---|---|---|---|---|---|
| 19 | LEARN-QUIZ-1 | P1 | complete | Placement quiz: spread the right answer over the option positions (it is option 1 in all 14 questions) and add AMBA questions. Lesson quizzes: shuffle options on mount and on retry. Audit items `placement-fix`, `quiz-shuffle`. | Wave 1, started 2026-12-24. |
| 20 | LEARN-SEARCH | P1 | complete | Search finds what engineers type: code identifiers, key terms, synonyms, an any-word fallback and a spelling fallback, proven by about 40 named queries. Audit item `search-recall`. | Wave 1. |
| 21 | LEARN-LESSON-NAV | P1 | complete | Opening a late lesson no longer finishes the route; reading time counts prose only; a long lesson offers "Resume at <section>". Audit items `route-position`, `reading-time`, `lesson-resume`. | Wave 1. |
| 22 | LEARN-PRACTICE-HUB | P1 | complete | The Practice hub lists every kata (140 in 105 lessons, generated from lesson headings); a new page explains how to set up a free simulator. Audit items `kata-index`, `simulator-setup`. | Wave 1. |
| 23 | LEARN-INTERVIEW-T1 | P1 | complete | An F1C kata, 15 interview questions so every T1 module has at least three and every other module one, a coverage test; interview prep lets the learner attempt an answer before revealing it. Audit items `t1-interview-coverage` (closes row 2), `interview-attempt`. | Wave 1. |
| 24 | LEARN-DELIVERY | P2 | complete | Hashed assets cached for a year (`public/_headers`); README brought up to date. Audit item `static-cache`. | Wave 1. |
| 25 | LEARN-QUIZ-2 | P1 | complete | Missed quiz questions come back for review; mastery by module and objective; a mixed checkpoint test per tier. Audit items `missed-questions`, `objective-mastery`, `tier-checkpoint`, in that order. | Wave 2, after row 19. |
| 26 | LEARN-LAB-PLATFORM | P1 | complete | A tested free-tool command for every lab and no claim of an in-browser runner; a browser-side check of a pasted simulator log; lab solutions and mutants run in CI. Audit items `lab-commands`, `lab-log-check`, `lab-reference-runs`, in that order. | Wave 2. |
| 27 | LEARN-NEW-LABS | P2 | complete | Milestone M7 build lab (register model), a reset and error injection lab for A-UVM-9, a code capstone for M8. Audit items `lab-m7-ral-build`, `lab-reset-error`, `lab-m8-capstone`. | Wave 2. |
| 28 | LEARN-NEW-LESSONS | P2 | complete | Two new lessons with runnable material: building a regression (E-DBG-1 sub-lesson) and clock and reset domain crossing (T4). Audit items `lesson-regression`, `lesson-cdc`. | Wave 3. |
| 29 | LEARN-SITE-WIDE | P2 | complete | Canonical link and share data for the 37 non-lesson pages that lack them; an automated accessibility check in the e2e suite. Audit items `page-metadata`, `a11y-check`. Runs after the other rows because it touches most pages. | Wave 3. |
| 30 | OWNER-LRM-PDFS | P0 | todo | For the owner: two IEEE standards PDFs were tracked in this public repository. They leave the tree with the first learning release (no script or page read them; the files stay on the owner's disk, ignored by git). Their copies in the git history are the owner's decision: rewrite the history, or leave it. | Owner decides. |
| 31 | LEARN-FOLLOW-UPS | P3 | todo | Left open by the learning backlog (released in checkpoints 61 and 62). (a) F1C's released figure baseline was recorded before the lesson gained a kata and one sentence: a gate run against the original artwork fails G2; a run against a later base passes every gate. A re-record needs a `--skip G2` exception for F1C in `scripts/figure-gates.cjs`, which the owner approves. (b) Done: `.github/workflows/lab-references.yml` (lab solutions, mutants and the lesson benches under Docker) passed on its first run, at checkpoint 62. (c) Done 2026-12-25: no floor above phone width; a sequence diagram that has to scroll in its frame anyway (18 of them in a 1280 px window) is drawn at 0.9 of full size there, and a diagram that scrolls shows its edge fade at every width (DESIGN.md, "Wider than a phone"). 31 sequence diagrams that fit keep message text of 7.8 to 9 px; recomposing them by hand is optional. (d) Done 2026-12-25, with Verilator 5.052 and Z3 5.5.0 on Linux: `randomization-advanced-1` has a tested command, the arbiter's random test ends clean with three seeds, and the setup page shows the real output. `axi-scoreboard-lab` still cannot run on Verilator: its `randomize()` fails with Z3 too, and its entry says so. (e) Done 2026-12-25: IEEE 1800-2023 clauses 31.3 and 31.6 cited in the clock and reset crossing lesson were compared with the standard's text; both citations and the notifier claim are right, no edit needed. (f) The bundle baseline total was raised at checkpoint 62 to the value CI measured (1,491,905 B gzipped; it was 1,457,245 B at checkpoint 61): the growth is the new checkpoint page (11.5 kB), the assessment, review and lab pages (3 to 5 kB each) and `/knowledge-hub` (6.8 kB); find out why `/knowledge-hub` grew. Done 2026-12-25: its concept map imported the whole lab registry for the milestone names; they now have their own file, the page's first load fell from 193 kB to 153 kB, the total is lowered to 1,451,899 B and the page has its own budget. (g) Done 2026-12-25, array sandbox in 3D: labels no longer run off the canvas or hide behind the key cubes (cells widen with their labels, and the camera keeps the whole scene in view until the learner turns it); the packed/unpacked cubes, which were drawn black and partly off the canvas, have their colours, and Find bit now shows the bit at once, cyan and raised. Open: only (a), the owner's exception. | — |

## Current Site State

- **Curriculum:** 114 lessons across T1 Foundational, T2 Intermediate, T3 Advanced, and T4 Expert (checkpoint 62). Six lessons are live in the new figure look.
- **Visualizers:** model-backed lesson visuals across `src/components/{visuals,visualizers,curriculum,animations,diagrams,exercises,practice}`, registered in `src/components/mdx/lazy-mdx-interactives.ts`; behaviour lives in tested pure models under `src/lib/*-model.ts` (see [rebuild-plan.md](docs/visual-learning/rebuild-plan.md)).
- **Practice labs:** 33 manifest-backed labs generated into `src/generated/lab-registry.ts`.
- **Flashcards:** 110 JSON files under `content/flashcards/`, all 110 imported by `src/lib/flashcard-decks.ts` (counted 2026-12-21). `scripts/check-mdx.mjs` fails on a deck id that does not resolve, and the content gate passes, so no MDX reference points to an unregistered deck.
- **Interview banks:** 6 JSON banks under `content/interview-questions/`.
- **Quality gates:** Vitest (488 files, 11330 unit tests passing, from the checkpoint 62 gates), 30 Playwright release specs including an accessibility check, strict lab/content audits, PostgreSQL migration rehearsal, SV reference compilation, production build, bundle budgets, and isolated simulation-runner image construction in CI.

Latest local validation (2026-10-03): generation, clean type-check, lint, strict labs, content/redirect checks, production build, bundle guard, and 62 authored internal HTTP paths passed. Ordinary `npm test` has one local missing-secret test failure caused by Prisma reloading `.env`; `NODE_OPTIONS='--require @prisma/client' npm test` passed all 120 files (790 passed, 5 skipped). The optional strict link audit has stale route matching. Authenticated E2E, migration rehearsal, Docker execution, and SV compilation were not rerun locally; see the analysis for prerequisites and evidence.

## Validation Baseline

Run this sweep before a release or after any future curriculum/lab/navigation change:

```bash
npm run generate:curriculum
npm run type-check
npm test
npm run test:labs:strict
npm run test:migration-rehearsal
npm run test:sv-solutions
npm run validate:content
ANALYZE=true SESSION_SECRET=<release-secret> npm run build
npm run bundle:check
npm run test:e2e:release
```

For lab-specific edits, also run:

```bash
npm test -- tests/lib/lab-registry.test.ts tests/qa/labsPlatformAudit.spec.ts
npm run test:labs:strict
```

## Proposed (not yet prioritized)

From the 2026-10-03 learning-outcome audit. The full table, with scope, acceptance and validation, is in [improvement-plan.md](docs/audit/2026-10-03-learning-outcomes/improvement-plan.md). Suggested order:

1. PLAT-3/4/5: dead links, test isolation, mobile/table guard.
2. TRUST-1…6: UVM, RAL, AMBA, T2-SV and T1 semantic sweeps with lints.
3. PLAT-1/2: flashcard registry, authored navigation order.
4. RUN-1…5: runnable, mutant-graded labs with a UVM-capable runner.
5. LAB-M1 → LAB-M8: graded milestone ladder.
6. VIS-*: visual rollout on `src/components/visual-system/` (largely delivered by VISUAL-REBUILD; remaining gaps are listed per concept in `docs/visual-learning/concept-visual-map.md`).
7. PROG/ASSESS: progress and assessment truth.

## New Task Intake Template

| Order | ID | Priority | Status | Description | Next Action |
|---:|---|---|---|---|---|
| 1 | EXAMPLE-TASK-ID | P1 | todo | Short learner or platform outcome | First concrete implementation step |

Use statuses: `todo`, `in_progress`, `blocked`, `complete`.

## Agent Handoff Protocol

1. Read `SESSION_HANDOFF.txt` first — it has the current state and next steps.
2. Read `TASKS.md` for the active task row.
3. Read `docs/planning/lesson-analysis-tracker.md` for module-level progress.
4. Execute the first `todo` or `in_progress` row unless the user redirects.
5. Validate with the smallest relevant checks first, then the broader validation baseline.
6. Update `SESSION_HANDOFF.txt` with changed files, validation results, and next steps.
7. Mark a task `complete` only after all acceptance criteria pass.
