# Curriculum quality programme: closure report

Written 2026-12-04 (Pacific time), after checkpoint 37. For the owner. `TASKS.md` is unchanged; the changes this
report proposes for it are in the last section, for you to approve.

## 1. What the programme delivered

The programme ran from 2026-10-03 to 2026-12-04 and released 37 checkpoints. Every one went to `main` through CI.
The run journals are in `docs/curriculum-quality/data/runs/`; the history, block by block, is in
`docs/curriculum-quality/workflows/RESTART.md`.

| Checkpoints | What went live |
|---|---|
| 1 to 7 | Reference code compiles (24 failing units fixed, 25 probed); a flaky test and the round-robin arbiter fixed; the first interactive components; F1B and F2C enriched. |
| 8 to 23 | All 112 lessons enriched and reviewed on two lenses (accuracy, pedagogy), with no content removed. 32 of 48 planned components built, reviewed and embedded. The extras rebuilt: /resources, /history, /knowledge-hub, /assessment, /projects; seven labs available, including the new M5 lab. |
| 24 to 27 | The other 16 components (48 of 48). A fresh final sweep of all 112 lessons: 100 fixed, 12 clean, none left escalated. |
| 28 | Closure round 1: route walkers and topic critics; 40 findings confirmed (7 where the course contradicted itself), all fixed; a route-aware next link on lesson pages. |
| 29 to 31 | Figure colours by role in the diagram kit; a measured placeholder height for every lazy interactive; the figure art direction and lesson 1 (The Cost of Bugs) in the new look. |
| 32 and 33 | Four more Tier 1 lessons in the new look (Codex, with Claude's review), then Operators and Expressions (28 visuals). Six lessons are now live in the new look. |
| 34 and 35 | Closure round 2: 3 serious and 11 contradiction findings, then the other 38. |
| 36 | Six diagram-kit fixes: light panel field, timing band, cost-chart labels, neutral bit strips, phone layout for wide diagrams, block-diagram text fit. |
| 37 | The closing checks and small builds (section 2). |

## 2. What this closing session did

Checkpoint 37 is commit `8cef617a` on `main`. CI run 47382482417 passed and the production Workers build
succeeded.

- **Whole-site sweep.** A new tool (`scripts/site-sweep*`) checked 184 live routes: 0 overflow, 0 clipped text,
  0 page errors. It found 1404 contrast instances in 71 groups. Triage found 9 real causes and 5 tool artefacts.
  8 causes are fixed. The ninth (the `$+1` label in F2B) goes to the F2B redesign.
- **M2 lab.** The FIFO capstone now grades a passive reuse step (`15abd4aa`, review fixes `bff99f09` and
  `bf44a588`).
- **Placement quiz.** Four new questions: scheduling races, clocking blocks, SVA implication, virtual sequences.
  Placement is now version 4 (`99de09fc`).
- **Printed Next line** follows the learner's chosen route (`dc00a155`).
- **Heights.** Widths from 640 to 1023 px now have their own reserved height, measured at 768 px (`fe9aeb91`,
  `50cd0f96`). The 43 px shift on "Why UVM" (I-SV-9) is fixed (`bc3b143e`).
- **Docs.** `PROJECT_GUIDE` section 3 matches the built curriculum (`458b0aec`). Local folder paths in old docs are
  replaced by placeholders (`eb89484e`); 33 files that scripts read keep their paths.
- **Wording.** Four commits of checker wording notes.
- **Contrast fixes:** `2fa595a4`, `30eb6862`, `e14fd302`, `0205ba2e`, `283715e1`, `0175999b`.
- **Gates.** The figure gate and the AMBA test now treat the tablet height as a band.

What was checked:

- **E2E.** CI's 10 release specs and 2 account specs pass at checkpoint 37. The other 29 specs are not in CI and
  were not rerun after the machine incident. A partial run (82 of 180 tests) showed 7 stale tests (old selectors or
  text), 10 environment failures (a slow dev server) and 0 real site bugs.
- **The six new-look lessons**, gated at `50cd0f96`: G11 to G17 show 0 new in all six. G7 flags literal colour
  classes on lines the contrast fixes touched; these are shade changes only, judged not a regression. G14 fails on
  Operators and Expressions only because it has no released baseline yet. F1A G5 showed 10 low readings that look
  the same on the live released code. They are readings the gate had already accepted at F1A's release (descenders
  crossing a chip border, a bar measured against its own glow, a deliberately dim cell outline); the gate stopped
  matching those exceptions once the run used a newer base. Fixed in the gate (`32ec02ea`): F1A G5 now passes with
  0 below floor. No component changed.

- **Checked on the live site after the release** (scripts, no agent tokens): a re-sweep of 13 sample routes, at least
  one per fixed cause, found 0 contrast and 0 placeholder findings (two "overlap" groups remain on F2D index: text
  crossing a deliberate strike-through line, for review only). Tablet heights at 768 px: all 731 lazy interactives
  in all 112 lessons are within 4 px (CLS about 0.0001 per page); only F1B's two known margin mismatches move.

### Planned against measured (worker tokens)

| Stage | Planned | Measured |
|---|---|---|
| Sweep tooling | 0.4M | 0.19M, plus one stopped agent |
| Stages 2, 4, 5 and 6 (lab, placement, print line, guide, paths, wording) | 4.0M | 1.58M |
| Stage 1 triage | 0.4M | 0.31M |
| Fixes and stage 3 heights | 2.5M | 1.45M |
| Leftovers | 1.1M | 0.35M |
| **Total** | **about 7M** | **about 3.9M** |

Usage: 49% all-models and 43% Fable at 03:00; 82% and 90% at 09:10. You raised the week's line to 90% and asked to
use Fable too. At 04:50 Fable reached 80%, and from then all workers and the main loop ran on Opus. Fable is not
used again this week. The week resets on 2026-12-06 at 05:00 UTC. Next week's line is 50% unless you say otherwise.

**Incident.** At 03:30 two dev servers, an e2e crawl and three browser agents ran together. Swap filled the disk.
It cost about 15 minutes and about 1M tokens of lost agent work. The rules now: one dev server, sweeps against the
live site, a watchdog on swap and disk.

## 3. Decisions you may want to reverse

- **Dynamic Structures drawing moved from Fable to Opus** at 04:57 (Fable at 81%). The plan and captures were kept.
- **No e2e runs against a local dev server.** CI's release and account suites at checkpoint 37 are the e2e
  evidence.
- **Wording in the six new-look lessons** was changed only within existing lines, so figure ids stay stable.
  Wording notes for F2B go to the figure track.
- **The M2 lab stays at version 2.** Learners who finished it reopen at step 5, the new passive step.
- **`fifo_if` push, pop and din are now wires** in the M2 lab.
- **Placement is version 4.** Saved version 3 attempts show "retake". The intro time went from 6 to 10 minutes.
- **The on-screen Next button still follows the core path.** A route link (`RouteNextLink`) sits under it.
  Only the printed Next line follows the chosen route.
- **`PROJECT_GUIDE` AMBA rows grouped from 15 to 6.**
- **33 doc and data files read by scripts keep local paths.** Changing them needs script changes.
- **Placeholder text** was fixed anyway (now the muted foreground colour), although triage called it a tool
  artefact. It is cheap and helps learners.
- **The light `--warning` token** went from 32% to 30% lightness, same hue. This fixed 582 instances on 102 pages and
  makes all light warning text and borders slightly darker.
- **Stale non-CI e2e tests not fixed this week.** See the proposals below.
- **Kit port labels are lifted only on containers.** Lifting every port added collisions in the 36 lessons measured.
- **The 640 to 1023 px band uses the 768 px values.** One value per band cannot keep all of 640 to 1023 within 4 px.
- **F1B keeps a -21 px tablet mismatch on two embeds.** The lesson is frozen, so the component margin was not
  changed.
- **A short-lived second dev server** ran on port 3100 for the six lesson gates, beside the figure worktree's
  server, then stopped. A bounded exception to the one-server rule.
- **This week finishes the closing work and Dynamic Structures only.** F2C waits for the new week; a lesson needs
  about 8 points of room.

## 4. What remains, in order

1. **Finish and release Dynamic Structures (F2B index)** from branch `figures/dynamic-structures` (pushed, not
   released). Drawing is done: 27 of 31 visuals redrawn on Opus (4.3M tokens), the other 4 are kit-drawn. Still to
   do: the full gate, two reviewers on shared captures, fixes, a gate again, and a release as checkpoint 38 (about
   3M worker tokens). You stopped the week here, at 85% all-models, to wait for the reset.
2. **F2C index, then F2C flow-control**, in the new look, one lesson per release.
3. **A released baseline for Operators and Expressions**, so G14 can pass.
4. **Kit requests** in `REVIEW-QUEUE.md`: 28 figures with an edge label across a container border need lesson
   edits, F2D tasks-functions first.
5. The proposals below, once you approve them.

## 5. Proposed TASKS.md changes

Each line is one edit for you to approve. Nothing here is applied.

1. **Header, `Last Updated: 2026-10-03`** -> `Last Updated: 2026-12-04`.
2. **Row 1 `CURRICULUM-QUALITY-PROGRAM`, Next Action** -> "2026-12-04: closure checks done and released
   (checkpoint 37, `8cef617a`). Open: figure work lesson by lesson (see RESTART.md) and the follow-up rows below."
   Status stays `in_progress` until you close the programme; or `in_progress` -> `complete` if you want the figure
   work tracked as its own row (edit 3).
3. **New row `FIGURES-NEW-LOOK`** (P1, in_progress): "Every visual designed on purpose, one lesson per release.
   Six lessons live; F2B index on branch `figures/dynamic-structures`; then F2C index and F2C flow-control. Plan in
   `docs/planning/site-design-refresh-2026-11-10/FIGURES-PLAN.md`."
4. **New row `CLOSURE-CHECKS`** (P0, complete): "Whole-site 390 px and contrast sweep (184 routes), e2e, bundle,
   PROJECT_GUIDE section 3, M2 passive step, placement questions, print Next line, tablet heights. Checkpoint 37."
5. **New row `E2E-NON-CI`** (P1, todo): "29 Playwright specs not in CI. Fix the 7 stale tests (old selectors and
   text) and move a stable subset into CI, or retire them." This also updates the `OPS-1` notes in `AGENTS.md`
   later, if you agree.
6. **New row `KIT-OVERLAP-CI`** (P2, todo): "Run `containerOverlapWarnings` over every MDX BlockDiagram spec in CI.
   It would have caught the I-SV-2B container overlap."
7. **New row `LOCAL-PATHS-SCRIPTS`** (P3, todo): "33 doc and data files still hold local folder paths because
   scripts read them. Change the scripts to accept placeholders, then replace the paths."
8. **New row `OPERATORS-BASELINE`** (P1, todo): "Record a released figure-gate baseline for Operators and
   Expressions so G14 passes."
9. **New row `KIT-REQUESTS`** (P2, todo): "28 figures with an edge label across a container border need lesson
   edits, F2D tasks-functions first. List in REVIEW-QUEUE.md under Kit requests."
10. **New row `PROJECT-GUIDE-4-11`** (P2, todo): "PROJECT_GUIDE sections 4 to 11 are stale: they still describe
    Firebase and old spec names. Rewrite them to match the site."
11. **New row `FLASHCARDS-REMOVED-MODULES`** (P3, todo): "Flashcard files `A-UVM-1_Advanced_Sequencing.json`,
    `A-UVM-2_The_UVM_Factory.json` and `A-UVM-3_Advanced_UVM_Techniques.json` are named after removed modules.
    Rename, merge or remove them." Also check the `PLAT-1` count in "Current Site State".
12. **New row `F2D-FOLDER-NAME`** (P3, todo): "The folder `F2D_Reusable_Code_and_Parallelism` is titled
    'F2D: System Tasks and File I/O'. Decide which is right; a rename needs redirects."
13. **New row `DMA-1-LAB-VERSION`** (P3, todo): "Decide whether the dma-1 lab step change needs a version bump,
    which reopens finished learners."
14. **New row `F1B-TABLET-21PX`** (P3, todo): "F1B (frozen) has a -21 px tablet height mismatch on two embeds,
    from a component margin. Fix at the next F1B unfreeze."
15. **New row `LAB-M2-STREAM-AGENT`** (P3, todo): "The stream-agent version of the LAB-M2 passive step was not
    built. Build it or drop it."
16. **New row `GATE-G7-SHADE-ONLY`** (P3, todo): "G7 flags every literal colour class on a changed line, so a
    contrast-only shade change in a released lesson's component fails it (five of the six lessons at checkpoint 37).
    Let G7 accept a change that only darkens or lightens the same hue, or record those lines as exceptions."
17. **"Current Site State"** -> refresh the counts: 112 lessons, the lab count, the test counts from the
    checkpoint 37 CI run, and six lessons in the new figure look.

## 6. Your answers at the stop (2026-12-04, about 14:00 Pacific)

- **`TASKS.md`:** apply all 17 edits above. Applied in the commit that follows this report's update.
- **Next week's line:** 50% of the weekly all-models limit, from the reset on 2026-12-05 at 21:00 Pacific.
- **Choices released in checkpoint 37:** keep them all; nothing is reversed.
- **First work next week:** review and release Dynamic Structures as checkpoint 38, then `F2C` index if room
  remains. The ready-to-launch stages and a resume prompt are in the top "Start here" block of
  `docs/curriculum-quality/workflows/RESTART.md`.

**Usage at the stop:** 87% all-models, 94% Fable. The workers this session started used about 14M tokens in all
(about 3.9M for the closing stages, 4.3M for Dynamic Structures drawing, the rest prep and checks); the larger part
of the meters' rise came from orchestration turns and work outside this session (see RESTART.md, "This week's
costs against plan").

**Final state, for reading after this session is archived.** Live: `main` = `curriculum-quality-program` = origin
(checkpoint 37 plus docs). Parked: Dynamic Structures on `figures/dynamic-structures` (`44a5ce1c`), drawn, not
reviewed. Nothing runs on the machine. All sessions of this project are archived; next week starts in one fresh
session with this prompt:

> Continue the sv-uvm-guide figure work from the 'Start here' block of docs/curriculum-quality/workflows/RESTART.md.
> Line: 50% of the weekly all-models limit; main loop on Opus; Fable only for bounded judgement stages. Start with
> stage A of that block.
