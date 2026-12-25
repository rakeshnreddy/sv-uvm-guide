# Restarting the curriculum workflows

Written 2026-10-12, when the weekly usage limit paused the program. Read this first in the next session,
then `docs/curriculum-quality/plan.md` (§3 wave table) and the backlog in `TASKS.md`.

## Start here: after checkpoint 63 (2026-12-25, current)

**Consolidated on 2026-12-25 at the owner's word.** The work of every session is on `main`: checkpoints 61 to 63, the
CI timeout fix, "Follow-ups of the learning backlog", and pull request 400 (the 3D array sandbox works without the
jsdelivr font). `curriculum-quality-program` took `main` in by a merge commit, because pull request 400 went straight
to `main`. No branch holds unreleased reviewed work.

**Live.** Checkpoint 61 (`c3e569b05`) and checkpoint 62 (two commits: the one titled "Checkpoint 62" and the one
titled "Checkpoint 62, second part") on top of checkpoint 60, then one commit with the CI timeout fix and these
notes. Together they are the learning backlog of
`TASKS.md` (rows 19 to 29) and row 2. The audit behind the backlog is
`docs/curriculum-quality/learning-audit-2026-12-24.md` (25 ranked items; all built except the three it leaves to
the owner).
- Checkpoint 61, wave 1: placement quiz with 18 questions and the right answer spread over the positions; lesson
  quiz options shuffled; search that finds identifiers, synonyms, tool names and misspellings; route position that
  follows the lessons done; reading time from prose; "Resume at" inside a lesson; every kata on the Practice hub;
  `/practice/setup`; an F1C kata and 15 interview questions with a second accuracy review; an answer box before each
  model answer; one-year caching of hashed assets (`public/_headers`). The two standards PDFs left the tracked tree
  (`TASKS.md` row 30 keeps the owner's question about the git history).
- Checkpoint 62, waves 2 and 3 and the site-wide items: missed quiz questions on the Review page; mastery by module
  and objective; a checkpoint test per tier (`/quiz/checkpoint/[tier]`); a tested Verilator command with captured
  output for every lab that runs on it (`content/curriculum/labs/run-commands.json`); a check of a pasted simulator
  log; lab guides rendered as pages with closed answers; labs `ral-build-1` (M7), `reset-error-1` and
  `dma-capstone-1` (M8); lessons "Build a regression" (E-DBG-1) and "Clock and Reset Domain Crossing" (E-SOC-1),
  114 lessons in all; `pageMetadata()` on every sitemap page; `tests/e2e/accessibility.spec.ts` in the release
  specs; the workflow `.github/workflows/lab-references.yml` (its first run passed).

**State of the tree.** The worktree `sv-uvm-guide-lw` (branch `lead/learning-work`) held this work and equals the
released tree; `sv-uvm-guide-l2` (branch `lead/learning-wave-2`) is merged into it. Both can be removed. Row 18,
the figure follow-ups, is released as checkpoint 63 (2026-12-25): figures batch 13, record in
`docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.md` (its "Follow-ups" lists what is left, none of it
blocking a lesson; kit requests are in `REVIEW-QUEUE.md`). Its worktree `sv-uvm-guide-fu` and branch
`figures/batch-13` equal the released tree. On a loaded machine run the figure gate with `FIGURE_GATE_SLOW=<n>`:
a run that ends "Browser measurement incomplete" proves nothing and is run again.

**Checkpoint 64 (2026-12-25): the kit's text floor goes by the frame.** The first kit request of figures batch 13 is
done; no lesson file changed. An MDX kit architecture or sequence diagram keeps its smallest text at 11 px and scrolls
while the frame it sits in is narrower than 606 px (`KIT_FLOOR_FRAME_WIDTH`, a container query: the Tailwind variants
`kit-narrow` and `kit-wide` on the container `kit-frame`), on screens only. Before, the switch was a viewport under
640 px, so a recap picture (a frame of 277 to 591 px at any viewport) was drawn at 6 to 9.5 px. Timing diagrams: axis
numbers and bus values are 11 px (10 and 10.5 before); a bus value too wide for its cell at 11 px is condensed to the
width it had at 10.5 px (105 of 1,692 values in lessons), so none grows. Marker short labels are still 9 px.
- Checked on a production build of the change: `scripts/recap-text-sweep.cjs` lists 0 recap cards with text under
  11 px (132 cards in 111 lessons, every 20 px from 480 to 1440; report
  `reports/recap-text-sweep-2026-12-25.md`). The full figure gate passes on I-SV-3B closure-workflow, B-AXI-2 and
  A-UVM-6 (base `c3e569b0535c`, as in batch 13). Their 17 kit figures outside a recap card measure the same as on the
  live site at 390, 656, 768, 1024, 1280 and 1440, except the 11 px timing text.
- What does change outside recap cards: at viewports of 640 to about 655 px the lesson column's frame is 590 to
  605 px, so a kit figure there now takes the floor and scrolls, as it does at 639.
- Still open in `REVIEW-QUEUE.md` ("Kit requests from figures batch 13"): kit diagrams inside interactives at 390,
  marker short labels at 9 px, and the other bullets. G6 still files kit-drawn recap text under 11 px as a kit note
  (ruling H17); with the floor in place it could count as a finding again.
- Cost: one Opus worker, 0.39M tokens in two rounds; the build, sweep, gates and comparison were scripts.
- During this work the main checkout's `node_modules` was found empty (0 entries, changed at 06:25 on 2026-12-25) while
  a build in a linked worktree was running. No npm log and no command of this work explains it. Repaired as below
  (`npm ci --prefer-offline`, `npx prisma generate`). A worktree that must not lose its build to this can carry its own
  install instead of the link.

**Costs (subagent tokens, all Opus workers).** Audit 2.0M. Wave 1: build 3.9M, close-out 1.7M. Waves 2 and 3:
build 4.5M, close-out with the site-wide items 2.7M. 14.8M in all; the all-models meter moved from 42% to about
52% while the row 18 session also ran.

**Next, in order.**
1. `TASKS.md` row 31: only the F1C released baseline is open (it needs a `--skip G2` exception the owner approves).
   Clauses 31.3 and 31.6 of IEEE 1800-2023 were compared with the standard's text on 2026-12-25 and are right.
2. Row 15 at the next F1B unfreeze (row 18 is done, checkpoint 63).
3. For the owner: row 30 (the PDFs in the git history); the never-landed GitHub branches; whether agents may delete
   the six unused assessment components, `test_output.txt`, `SESSION_HANDOFF.txt` and the Dockerfile that cannot
   build; registering the site with search engines and submitting the sitemap.

**Lessons from these checkpoints.**
- `npm ci --dry-run` on npm 10.5 really empties `node_modules`. Every worktree links to the main checkout's folder,
  so one such call broke all worktrees and both dev servers for ten minutes. Repair: `npm ci --prefer-offline` in
  the main checkout, `npx prisma generate`, restart the servers. Never put it in a gate list.
- A dev server started before a merge does not see route folders the merge adds (`/quiz/checkpoint/[tier]`
  answered 404) and breaks on an import of a generated folder that does not exist yet (`src/generated/quiz-bank`
  gave 500 on every route). After a merge: run the generators, then restart the server, before any browser job.
- "Timeout calling onTaskUpdate" failed the unit step of CI at checkpoint 61 and three times in a row on the second
  commit of checkpoint 62, every test passing each time. Cause, shown with a proof test: a Vitest worker must read
  the answer to each report within 60 s and can only do so when its event loop turns. Synchronous code holds it,
  so does an `await` of a settled promise, and so does a file of many short synchronous tests, because Vitest
  starts the next test without a turn. Four files sat at 53 to 63 s on CI. The fix (the commit titled "CI: let the
  event loop turn between tests and between lessons", released after checkpoint 62): one turn after every test in
  `tests/setup/vitest.setup.ts`, one per lesson in every loop over all lessons, and asynchronous reads in the
  expert index and the search index builder. A new loop over all lessons must await `yieldToEventLoop()`
  (`tests/setup/event-loop.ts`) per item. A starved runner can still pass 60 s; the proof is CI passing several
  times in a row. On this Mac under heavy load from other programs the full suite still showed the error once per
  run, each time in a file that used about 2 s of CPU.
- The release script used to print "CI run ... failed" when its watch dropped out as well as when CI failed. It now
  polls the REST API, treats a failed call as a missed poll, and works in cloud sessions, where `gh run` is refused.
  `PARALLEL_GATES=1` runs independent gates side by side; leave it off on the Mac.
- The accessibility spec first ran on CI after the timeout fix and failed on the lab page: Monaco dims the number of a
  last empty line only on Linux (2.13:1), so no Mac run could show it. `CodeEditor` now sets `renderFinalNewline`.
  Until CI has passed a step once, treat the steps after it as untested.
- The lab editor loads Monaco from cdn.jsdelivr.net. Where that host is blocked, as in a cloud session, the plain
  editor takes its place, the accessibility check does not test Monaco and the specs that wait for it fail: serve the same `monaco-editor` version from npm.
- A client component that imports one constant from `src/lib/learning-paths.ts` ships the whole lab registry
  (40 kB gzipped). Import milestone names from `src/lib/milestones.ts`.
- Verilator 5.052 solves constrained `randomize()` only with Z3 on the PATH; the official image has none. In a
  cloud session the `z3-solver` package from PyPI carries the binary. Two limits remain with Z3:
  `randomize() with {...}` does not resize a dynamic array (plain `randomize()` does), and the
  `axi-scoreboard-lab` constraints fail.
- In a cloud session start Docker first (`dockerd`); the image, uvm-core and `node_modules` last only as long as
  the container.
- The bundle check sums the initial chunks of every route, so new pages raise the total. Checkpoint 62 went 20 kB
  over the allowance; the baseline total in `docs/bundle-baseline.json` was raised to the value CI measured, after
  comparing the route tables of the two CI builds to see what grew.
- A release that adds a workflow file needs the `workflow` scope on the token git pushes with. The keychain token
  has it; the `gh` token shown by `gh auth status` does not list it.
- Builders in one shared worktree need their own scratch folders and a rule about generated data: nobody commits
  `src/generated`, one step regenerates and commits it. Cross-batch edits come back as lead actions; hand the whole
  results file to the close-out agents instead of copying items out of it.

## Start here: after checkpoint 60 (2026-12-22)

**Live.** Checkpoints 59 (`dd1904a2d`) and 60 (the commit titled "Checkpoint 60") on top of checkpoints 57
(`822afc439`, batch 8) and 58 (`e3d6dc738`, batch 11). The figure tracker stands at **0 old-look visuals of 1,796**
(200 done, 1,084 kit-drawn, 512 new look).
- Checkpoint 59: figures batch 12, the follow-ups to components already in the new look (shadow values in ten files,
  the `LogicStateDiagram` ring, the narrow `UvmPhasingDiagram` timeline, `AxiDeadlockSimulator` badge spacing, the
  WaveDrom text rule scoped to its own svg, the `FsmEdgeStepper` traffic-light diagram redrawn, `InterfaceSignalFlow`
  wells and phone height). Opus jobs, Fable review, 4 faults fixed and closed; rulings in `cloud/batch-12.md`. Also
  `TASKS.md` row 9 (the I-UVM-3C diagram) and a CI-only Vitest setting (three workers, the `dot` reporter) against the
  "Timeout calling onTaskUpdate" failure; CI passed on its first attempt with it.
- Checkpoint 60: `TASKS.md` row 7. Operators and Expressions is the sixth frozen lesson, with a released baseline that
  holds no finding. Three gate changes came with it: a documented `--skip G2` for that lesson's comparison with its
  original artwork (two paragraphs of prose changed in checkpoint 35), a stale audit marker that no longer stops the
  browser step, and a G16 ramp sample that finds a 4 px rim by its own colour.

**Nothing is running and no branch holds unreleased work.** `figures/batch-11` and `figures/batch-12` are deleted on
GitHub and kept as local tags `archive/figures/batch-11` and `archive/figures/batch-12`. Both dev servers are
stopped. The worktrees `sv-uvm-guide-la` and `sv-uvm-guide-b8` are removed; the local tag
`archive/lead/backlog-rows` keeps the row 9 branch.

**Costs of the last three batches (subagent tokens).** Batch 8: drawing 3.10M, closing 1.26M. Batch 11: drawing
3.54M, closing 2.22M. Batch 12 (closing only): 2.46M, 8 hours 45 minutes on a loaded machine. Each run had a 3M or
3.5M ceiling and stayed under it.

**Next, in order.**
1. `TASKS.md` row 18, the small items the reviews left open (lists in `cloud/batch-12.md` and `cloud/batch-11.md`).
   Start with a script that lists the recap pictures under 11 px at desktop widths (about 40), then one small batch.
2. Gate follow-ups: a gate that measures a very long page in parts (E-PERF-1's full gate does not finish on this
   machine). The other three (G14 under S19, G1 on the three Axi components, the recap check in the narrowest
   two-column cell) were done in figures batch 13; G14 needs a base captured after that change.
3. Row 15 at the next F1B unfreeze.
4. For the owner: whether row 2 of `TASKS.md` (the T1 foundational upgrade) closes (row 1 was closed on 2026-12-24
   at the owner's word); what to do with the
   branches on GitHub that never landed (`backup/*`, `codex/*`, `components/finish-held`, `deploy/cloudflare`,
   `figures/hand-drawn-fills`, `gemini/*`).

**Lessons from these checkpoints.**
- The tracker counts by component. `FsmEdgeStepper` has two variants and only one was in the new look, so the
  traffic-light embed counted as new look while it was not. A component that draws a different picture per prop
  needs one embed of each variant looked at.
- On 2026-12-21 at 23:10 the disk reached 0 GB free and swap 13.5 GB while an unguarded full-lesson gate of E-PERF-1
  overlapped another batch's gates. Full-lesson gates now run under a guard that samples disk and swap every 20
  seconds and stops the run (the tools folder, `batch-11/final/run2.sh` and `batch-12/final/run.sh`). The time limit
  goes on the gate command, never on the wait for a browser slot.
- Full-lesson gates belong to the lead, after the merge. A job runs `--only`: in a shared worktree a full gate's G8
  sweeps every changed component, the other jobs' included.
- A `<style>` inside inline svg applies to the whole page. WaveDrom's skin set every svg text on B-AHB-1, B-AHB-2 and
  B-AXI-1 to 11pt Helvetica until batch 12 scoped the rule; figures drawn on those pages before that were measured
  with the leak.
- CI failed three times (checkpoints 51, 57, 58) with every test passing and "Timeout calling onTaskUpdate";
  `gh run rerun <id> --failed` passed each time. The helper `release-after-ci.sh` (tools folder) waits for CI on a
  full commit id, pushes `main`, and waits until no Workers build on the commit is still running before it says
  released: the branch push leaves an earlier, completed preview build on the same commit.
- The release script's CI watch (`gh run watch`) dropped out once while the run was still going and printed "failed;
  main not updated" (checkpoint 59). Read the run's status before believing it; `release-after-ci.sh` then finishes
  the release.
- A gate reading that changes from run to run is a gate fault, not a finding to record. G16 sampled a 4 px rim at a
  point measured before the picture was taken; a card that moved two pixels in between gave a false finding, a
  different one each run. Three runs of one lesson cost over an hour before the cause was clear: run a suspect gate
  twice with `--only` first.
- A unit test that reads or compiles every lesson needs an explicit 60-second limit; the default 5 seconds fails on
  a loaded machine.

## Start here (older): after checkpoint 56 (2026-12-21)

**Live.** Checkpoint 56 (`83974b99d`, with the follow-up `399531bc7`): figures batch 10, 46 hand-drawn figures in 11
lessons, drawn and closed by Opus workers and reviewed by Fable (2 faults fixed; rulings, gate changes and the
lead's gate runs in `cloud/batch-10.md`). The gate changed with it: G1 matches words with whitespace removed, G2
compares element names, hidden lists and hiding classes in HTML pictures, G5 bounds a thin strike at 3 px. Cost:
drawing 3.48M subagent tokens, closing 1.89M (ceiling 3M), last items 0.31M; setup by script, no tokens. Tracker:
662 of 712 designed visuals done or in the new look (93%); 50 old look (31 hand-drawn in batch 11, 19 embeds in
batch 8's six components).

**Running when this was written.**
- Batch 8 (`figures-batch.js`, run `wf_271e3ec5-cd9`): all six components drawn, in its review and fix stages;
  worktree `sv-uvm-guide-b8`, branch `figures/batch-8`, port 3210, ceiling 3.5M. At review, the lead reruns the
  `UvmPhasingDiagram` gates: a batch 10 job overwrote that worker's gate script in the shared scratchpad, and the
  worker ran the wrong gates once (its runner was restored; its three stale logs were moved aside).
- Batch 11 (`figures-lessons.js`, run `wf_d3a848de-4fd`, args `figure-workflows/batch-11-args.json` in the tools
  folder): the last 31 hand-drawn figures in 11 lessons, worktree `sv-uvm-guide-la` (reused from batch 10), branch
  `figures/batch-11` cut from `83974b99d`, port 3211, ceiling 3M, rules H1 to H11. The lead did the setup with
  scripts (`batch-11/setup.sh` in the tools folder: dev server, gate bases, before-images; 40 minutes).

**Next, in order.** 1. Batch 8: review, rule, close (`figures-close.js`), release; then add the scratch-folder rule
to `figures-batch.js` (the other three workflow scripts have it). 2. Batch 11: review, rule, close
(`figures-close-lessons.js`), release. 3. The shadow pass (14 places in 10 files, see the checkpoint 55 section).
4. The follow-ups in `cloud/batch-9.md`, L4 of the InteractiveCode rulings and the open items at the end of
`cloud/batch-10.md` (G2's known limits; G5 and G6 sample nothing inside HTML pictures; G1 reads
`ConstraintSolverVisualizer` in I-SV-2A as old while the tracker counts it new). 5. `TASKS.md` rows 7, 9, 11, 15
to 17.

**Lessons from this checkpoint.**
- CI failed once on `tests/lib/remark-heading-ids.test.ts`: the diagram-anchor test compiles each linked lesson
  whole and had the default 5 s limit; larger lessons took it from 3.8 s to 5.5 s. It has 60 s now. A test that
  compiles lessons needs an explicit limit.
- Full-lesson gate runs hung from about 12:15 to 13:00 (Playwright never sent the first navigation; `--only` runs
  were fine), then ran clean on the first try. Cause not found. A runner that kills a gate with no page request
  after 6 minutes and retries is in the tools folder (`batch-10/last/one.sh`).
- The session scratchpad is shared by every job of every batch: jobs write only in a folder named after their
  batch and job.
- The watchdog's limits are swap over 13.5 GB for three samples, memory free under 10% for two, or disk under
  8 GB; swap near 12 GB with 45% memory free is normal here.

## Start here (older): after checkpoint 55 (2026-12-21)

**Live.** Checkpoint 55 (`0d2a422a7`): `InteractiveCode` in the new figure look (7 embeds in 7 lessons), re-gated
locally by an Opus worker and reviewed by the lead (`cloud/interactivecode-2026-12-16.md`, rulings L1 to L4 at its
end). Two findings: the step bar ran under the first glyph of unindented lines (moved to Monaco's gutter), and gate
G2 read Monaco's own DOM, so its result depended on load timing (it now leaves `.monaco-editor` out). A base
captured before this gate change holds Monaco's nodes: capture a fresh base for a lesson with a Monaco editor before
its next gated change. Tracker: 616 of 712 designed visuals done or in the new look; 96 old look (77 hand-drawn,
19 embeds in batch 8's six components).

**One line of work.** On 2026-12-21 every branch, local and on GitHub, was checked file by file against `main`:
`InteractiveCode` was the only work that had not landed. The owner asked for no leftovers: 44 local and 194 GitHub
branches whose work is live or superseded were deleted, each kept as a local tag `archive/<name>` or
`archive/origin/<name>` (on this machine only). GitHub keeps `main`, `curriculum-quality-program`,
`deploy/cloudflare` (named in the deploy runbook) and nine branches that never landed (three `backup/*`,
`codex/full-stack-uvm-refactor`, `codex/modernize-f2-systemverilog-language-basics`, two `gemini/*` pilots,
`components/finish-held`, `figures/hand-drawn-fills`); the owner decides on those.

**Running when this was written (owner: multi-agent workflows, Fable leads and reviews, Opus does the work).**
- Batch 8 (`figures-batch.js`, args in the tools folder as `figure-workflows/batch-8-args-2026-12-21.json`): the six
  components, worktree `sv-uvm-guide-b8`, branch `figures/batch-8`, port 3210, ceiling 3.5M.
- Batch 10 (`figures-lessons.js`, which now takes `args.port`; args `batch-10-args.json`): 46 hand-drawn figures in
  the 11 lessons that hold no pending component, worktree `sv-uvm-guide-la`, branch `figures/batch-10`, port 3211,
  ceiling 4M. Standing rules H1 to H8 are in its args.
- If a run stopped: `Workflow` with the same `scriptPath` and `resumeFromRunId` (the run ids are in the session);
  otherwise start it again with the same args, the setup stage keeps an existing worktree.

**Next, in order.** 1. Review each batch's write-up and rendered pages, rule, close (`figures-close.js`), release by
file list. 2. Batch 11: the last 31 hand-drawn figures in 11 lessons (`lessons-wave-b-2026-12-21.json` in the tools
folder), after batch 8 is released, since those lessons embed its components. 3. The shadow pass: 14 places in 10
files write `hsl(var(--fig-obj-shadow)/0.5)` or the same with `--fig-obj-highlight`; both tokens already carry an
alpha, so the whole box-shadow is dropped. Fix in one pass with captures (the look changes where a shadow starts
to draw). 4. The other follow-ups in `cloud/batch-9.md` and L4 of the InteractiveCode rulings. 5. `TASKS.md` rows
7, 9, 11, 15 to 17.

**Machine.** Wait only when swap used is over 12 GB, memory free is under 20% or disk is under 5 GB. A 6 GB swap
line stopped the InteractiveCode worker after 7 minutes on 2026-12-21; swap sits near 8 to 10 GB on this machine
with nothing wrong.

## Start here (older): after checkpoint 54 (2026-12-18)

**Live.** Checkpoint 54 (`baa9b79be`): figures batch 9, the four components batch 7 deferred
(`TemporalLogicExplorer`, `ConfigDbExplorer`, `AxiIdOrderingVisualizer`, `MethodologyPhaseVisualizer`), drawn by
Opus and reviewed by Fable (1 fault fixed; rulings and follow-ups in `cloud/batch-9.md`). It cost about 3 points of
the all-models meter (1.8M subagent tokens; setup 95 minutes against 40, mostly ConfigDbExplorer captures). Tracker:
609 of 712 designed visuals done (86%); 103 old look (77 hand-drawn, 26 embeds in 7 components).

**Owner decision 2026-12-18: no Codex.** Claude finishes the work. Codex round 4 was stopped before it drew
anything; `CODEX-TASK-6-2026-12-18.md` is not to be used. Next, in order: batch 8's six components
(`batch-8-args.json` with `from: origin/main`, `reviewModel` fable, a `ceiling`; about 5 points); `InteractiveCode`
(7 embeds); the 77 hand-drawn figures with `figures-lessons.js` (Opus workers per lesson); the follow-ups in
`cloud/batch-9.md` (the invalid recess shadow in seven components is the most visible).

## Start here (older): after checkpoint 53 (2026-12-17)

**Live.** Checkpoint 53 (`fb645190a`): Codex task 5 packages B to F (20 components in the new look; `TASKS.md`
rows 6, 8 and 10 done in the repository, for the owner to mark) and Codex round 3 (39 hand-drawn figures in 21
lessons), integrated on one branch and reviewed by Claude (`reports/integration-review-2026-12-17.md`: 6 faults
fixed). Checkpoint 52 carried package A. Tracker: 602 of the 712 designed visuals done or in the new look (85%);
110 old look (77 hand-drawn, 33 interactive embeds in 11 components); 35 of 112 lessons still hold an old-look
visual. CI twice hit `[vitest-worker]: Timeout calling "onTaskUpdate"` with every test passing; a rerun passed both
times. Cap Vitest workers in CI if it recurs.

**Clean state.** Every extra worktree folder is removed; only the main checkout remains. Branches are kept locally
(work not on `main`: `figures/batch-4` and `figures/interactivecode-2026-12-16` for InteractiveCode, unreviewed;
`antigravity/backlog-2026-12-04` and `codex/backlog-2026-12-07`, older versions; batch 7's deferred four, setup
only). Ten branches exist only on this machine; the owner decides on deleting or pushing them (the repo is public).

**Next, in order.** 1. Batch 7's four deferred components and batch 8's six (19 embeds), as Claude batches or as
Codex app packages with `CODEX-TASK-5-2026-12-17.md` as the template (the Codex app packages were fast and good;
review each with `figure-workflows/integrate-review.js`). 2. `InteractiveCode` (7 embeds): re-gate locally. 3. The
77 hand-drawn figures left (largest: I-SV-2A index 13, I-SV-3A index 12, I-SV-2B randomization-methods 9): Codex
CLI round 4 with `codex-figures.py`, after the components of those lessons. 4. `TASKS.md` rows 7, 9, 11, 15 to 17.
5. The open minors in `reports/integration-review-2026-12-17.md` and `cloud/codex-5-a.md`.

## Start here (older): after checkpoints 49 and 50 (2026-12-16)

The owner set the line to 90% of the all-models meter for the week ending at the 2026-12-20 05:00 UTC reset, and
asked for Codex on GPT-6.3-astra beside Opus workers ("maximum progress"). Memory note `codex-astra-lane`.

**Live.** Checkpoint 49 (`1e0ca233`): figures batch 7 in part (`PowerDomainVisualizer`, `BindDirectiveVisualizer`,
`GenerateElaborationVisualizer`, `RALPredictorVisualizer`, `AmbaFamilyExplorer`, shared `RalRegisterMapVisualizer`;
9 embeds; I-SV-8, E-PWR-1, I-SV-4C, I-SV-6, B-AMBA-1, A-UVM-4B explicit-vs-implicit finished) with its closing stage
on the lead's rulings D1 to D7 (`cloud/batch-7.md`); Codex task 4 (`CODEX-TASK-4-2026-12-16.md`) reviewed and
corrected: G14 judges own, then shared, then all drawings; `TASKS.md` row 12 done in the repo (the owner marks it),
seven flashcard answers corrected; check-mdx warns on a focal node in a state; the workflows' token ceiling (counted
from the run's start) and `args.defer`. Checkpoint 50: 35 Codex-drawn figures in 11 lessons, reviewed by Claude
(`reports/codex-figures-review-2026-12-16.md`: 3 faults, 10 minors, all fixed on `codex/figures-fix-2026-12-16` and
checked). Tracker after 50: 257 new look, 255 old look of 1796.
Checkpoint 51 (`0ff155cb`, on `curriculum-quality-program`): Codex round 2, 62 figures in 16 lessons, reviewed by
Claude (`reports/codex-figures-review-2-2026-12-16.md`: 3 faults, 11 minors, all fixed on
`codex/figures-fix2-2026-12-16` and checked; one reviewer G2 exception for a wrapped label). Its CI failed twice on
`[vitest-worker]: Timeout calling "onTaskUpdate"` with every test passing, on runners about 1.6 times slower than
checkpoint 50's run; the third run passed and `main` is at `0ff155cb`. If the timeout repeats, cap Vitest
workers in `test:ci`. Tracker after 51: 319 new look, 193 old look.
Checkpoint 52 (`7b1c99168`, 2026-12-17): Codex task 5 package A (six UVM components, PR 394 from the Codex app),
reviewed and fixed by Claude (`cloud/codex-5-a.md`, lead's rulings at its end). Tracker 326 new look, 186 old look.
Codex task 5 packages B to F (`CODEX-TASK-5-2026-12-17.md`) run in the Codex app; review each PR the same way
(script `codex-c5-review` in this session's notes: two Opus lenses, art on rendered pages and code, then one Opus
fixer on a `-fix` branch) and release by component files. Codex round 3 (77 hand-drawn figures in 26 lessons) runs
on `codex/figures-r3-2026-12-17`, state `tools/codex-figures-r3-2026-12-17`, port 3211.

**Parked, on GitHub or local branches.**
- `figures/batch-7b` (pushed): released. Deferred to the next run: `TemporalLogicExplorer`, `ConfigDbExplorer`,
  `AxiIdOrderingVisualizer`, `MethodologyPhaseVisualizer` (setup and gate bases done; resume
  `figures-batch.js` from checkpoint 50 on a new branch, the BEFORE captures under `test-results/design-previews/batch-7`
  may be pruned; ConfigDbExplorer's revealed state needs a scratch Playwright script).
- `codex/figures-2026-12-16` (local): Codex round 2 (released in checkpoint 51 through `codex/figures-fix2-2026-12-16`), 16 lessons (I-SV-1 parameterized-classes and constructors,
  I-SV-3B index and closure-workflow, I-SV-4B local-variables and multi-clocking, I-UVM-3B sequencer-driver-handshake,
  I-SV-2A constraint-blocks, I-SV-5 semaphores, E-AI-1, I-SV-2B solver-debug, advanced-constraints and index,
  I-SV-3A coverage-options, I-UVM-2B index, I-UVM-3A index) and E-SOC-1 (blocked by a screenshot timeout under load;
  rerun). Not reviewed: run the same review and fix workflows (scripts in this session's notes are copied into
  `figure-workflows/` as `codex-review.js` and `codex-fix.js`) and release by lesson file. Stuck: F2D index
  `figure@2749` (G2 on nine aria-hidden SVGs; a gate question).
- `figures/interactivecode-2026-12-16` (pushed, cloud session): `InteractiveCode` with sticky scroll off and the
  Next button filled; 7 embeds in 7 lessons (not all in F4B); G2/G5 flipped between runs in the cloud sandbox (Monaco
  CDN blocked there). Re-gate locally at normal load before any release.
- Codex lane state: `~/.claude/projects/<repo>/tools/codex-figures-2026-12-16` (tasks.json, summary.md, dev.sh on
  3211, watchdog). Worktrees `sv-uvm-guide-cx`, `-cx2`, `-cxfix`, `-b7b`.

**Next, in order.** 1. Fix 13 minor findings left from batch 7's closing review (`cloud/batch-7.md`), only if cheap. 2. Batch 7's four
deferred components (about 4 points with closing). 3. `InteractiveCode` re-gate (about 1). 4. Batch 8 (6 to 7).
5. Codex round 3 from the 23 lessons left in `agy-figures-tasks-2026-12-15.json` that embed no component of a running
batch (off the Claude meter; review costs about 1 point per 35 figures).

**Measured.** Batch 7 setup stage far over plan (BEFORE captures at max-states 40, about 6 minutes an embed, and a
setup agent that slept in 10-minute waits: 12.5M tokens); the parts agent 15M cache reads; the draw-to-wrap run 2.0M
tokens and about 4 points against 6; its closing stage 0.7M and about 1 point against 2; the Codex review 0.57M and
the fix stage 0.75M, together under 1 point. The InteractiveCode cloud session reported 3.5 to 4.5M tokens. The
all-models meter went from 65% to 84% over the day; my own main loop (one long session, context near 350k) was the
largest single cost: keep the lead's turns few and start a fresh session per day.

## Start here (older): handoff after checkpoint 48 (2026-12-15)

The owner asked for a clean stop on 2026-12-15 ("wrap up ... clean handoff so that a new session or a new agent can
pick up and close the tasks"). Start a new session with `RESUME-PROMPT.md`.

**Live.** Checkpoint 48 (the commit titled 'Checkpoint 48') on `curriculum-quality-program` and `main`:
- Six Antigravity backlog fixes, reviewed by an Opus reviewer in Chromium and then by the lead: the kit transport
  (`PlaybackControls`) hands focus to its scrubber (to Next after Reset) when the pressed button becomes disabled (W21); `MailboxSemaphoreGame`
  keeps focus after a sandbox get and has a 24 px target (V12, V14); `SubroutineLab` 24 px targets and a keyboard-
  reachable worked solution (V15); `RunEndingExplorer` keeps focus on its checkbox (W22) and `SchedulerLoopView`'s Play
  waits for the jump prediction (W23), and its jump button hands focus to the loop scrubber; `TimescaleLab` scrolls its
  focal lane inside its own scroller at phone width (U1).
- The G5 part of the gate change: samples are clipped to the visible box of scrolling or clipping ancestors (an
  absolutely positioned box only at or above its containing block).
- Two hand-drawn I-UVM-3B figures (index figure@314, layered-sequences svg@1166), drawn by the Antigravity lane.
- The Antigravity drivers (`agy-backlog.py` command checks; `codex-figures.py --runner agy` with the review's fixes and
  a self-test of its stop paths), their task lists, and the figure workflows in `figure-workflows/` (README there).
- Tracker: 212 new look, 300 old look of 1796 visuals.

**Nothing is running.** Batch 7 was stopped in its setup stage (BEFORE captures only, no edits). The dev servers on
3210 and 3211, the watchdog and both Antigravity lanes are stopped. The week's worktrees are removed.

**Next, in order** (planned cost on the all-models meter; the order and the waves are in
`docs/planning/site-design-refresh-2026-11-10/FINISH-PLAN-2026-12-15.md`):
1. Figures batch 7 from checkpoint 48: `figure-workflows/batch-7-args.json`, branch `figures/batch-7b`; nine
   components that finish 10 lessons; about 9 points with its closing stage (`figures-close.js`). One batch a day.
2. `InteractiveCode` (component held on `figures/batch-4`): a branch from checkpoint 48, a fresh gate base there, the
   seven F4B embeds gated, review, release; 2 to 3 points. Consider turning off Monaco's sticky scroll (R14, B12).
3. Figures batch 8: `figure-workflows/batch-8-args.json`, six components, 19 embeds; 6 to 7 points.
4. Antigravity, only with the owner's word and above the Gemini line the owner sets: the backlog driver's last two tasks
   (AGY-GATE-G14-KIT and AGY-FLASHCARDS, `TASKS.md` row 12) with the command in `agy-backlog-2026-12-15.md`; then the
   hand-drawn figure lane from the third lesson of `agy-figures-tasks-2026-12-15.json` (about 3 Gemini points a
   figure). On a new machine the drivers start fresh worktrees from `origin/curriculum-quality-program`.
5. The open follow-ups of `REVIEW-QUEUE.md` ("Still waiting"), then wave 3 of the finish plan.

**For the owner.**
- The usage line for the week of 2026-12-20, and whether Antigravity may go below 50% of the Gemini week.
- `TASKS.md` rows 6 to 11 are done in the repository but not marked (corrected 2026-12-22: row 7 was not done then; it was done in checkpoint 60); row 12 waits for the Antigravity task above;
  row 16 (the stream-agent lab step) is a build-or-drop choice.
- Local branches that are not on GitHub (the repository is public, so they were not pushed unreviewed). Their work
  went live through earlier checkpoints, squashed; they can be deleted or pushed under `archive/` on the owner's
  word: `claude/backlog-lane-1` to `-4`, `codex/figure-tracker`, `figures/operators`, `integrate/agy-batch-1`,
  `kit/fixes`, `release/checkpoint-38-rc`, `release/checkpoint-39-rc`, `figures/batch-7` (stale gate bases only),
  `integrate/cp48`, `antigravity/figures-2026-12-15` (both released in checkpoint 48), and
  `figures/dynamic-structures` (51 commits ahead of its GitHub copy, released 2026-12-06). Older worktrees still on
  disk: `sv-uvm-guide-agy`, `-b4` (keep: `InteractiveCode`), `-b5`, `-b6`, `-codex`, `-cp39`, `-deploy`, `-kf1` to `-kf4`.

**Usage at the handoff.** 63% all-models and 49% Fable (reset 2026-12-20 05:00 UTC). Antigravity: Gemini 50% weekly
remaining (reset 2026-12-20 13:21 UTC), Claude pool 54% (reset 2026-12-22).

**Measured this week.** Checkpoint 47 (focus fix, gate change, release): at most 1 point against about 1 planned.
Checkpoint 48's reviews: an Opus reviewer about 0.2M tokens, a Sonnet driver review about 0.1M. Antigravity: about 3
Gemini points a figure, 2 to 3 a backlog task.

## The week of 2026-12-13 before the handoff (superseded by the block above)

**The plan.** `docs/planning/site-design-refresh-2026-11-10/FINISH-PLAN-2026-12-15.md` puts the remaining figure
work (302 old-look visuals: 217 hand-drawn figures, 85 interactive embeds) in three waves, ordered by lessons finished
per meter point. It replaces the "Next, in order" lists of the blocks below.

**Usage.** 61% all-models and 49% Fable on 2026-12-15 before any work this week (the owner's other projects ran
early in the week). The owner has not set this week's line yet; the last line was about 80%. Reset 2026-12-20
05:00 UTC.

**Running (2026-12-15).** Figures batch 7 (`figures-batch.js` with `tools/figure-workflows/batch-7-args.json`):
nine components, each the last old-look visual of a lesson; it finishes 10 lessons. Worktree `sv-uvm-guide-b7`,
branch `figures/batch-7`, Opus drawers, Fable reviewers. Closing stage after it with `figures-close.js`.

**Checkpoint 47 (2026-12-15).** The kit prediction step moves focus to its feedback after a reveal, unless the
revealed content placed focus itself (V13, W21; 6 jsdom tests; an independent Opus review found no fault, and its
minor points on scrolling and on clipping were taken). The gate treats Monaco's editor as a code screen (G11, G12,
G14) and skips Monaco rows hidden under its sticky header or past its edge (G5, clipped to the edge). `InteractiveCode`
on the live F4B page passes every gate with the change. Next for it: a branch from checkpoint 47 with the component
from `figures/batch-4`, a fresh gate base there, the seven embeds gated, release.

**Antigravity lanes (owner, 2026-12-15: "delegate few tasks to antigravity"; a second dev server allowed for it).**
- Backlog: `agy-backlog.py` with `agy-backlog-tasks-2026-12-15.json` (eight tasks: five keyboard and behaviour fixes,
  the G5 clipping and G14 kit gate changes, `TASKS.md` row 12), branch `antigravity/backlog-2026-12-15`, worktree
  `sv-uvm-guide-agy-2026-12-15`, state `tools/agy-backlog-2026-12-15` in the Claude project folder, stop at 50%
  Gemini weekly remaining. Notes: `agy-backlog-2026-12-15.md`.
- Hand-drawn figures: `codex-figures.py --runner agy` (new: Opus 5.5 from Antigravity's own Claude pool draws; the
  driver checks, gates and captures, and sends the captures back for a look) with `agy-figures-tasks-2026-12-15.json`
  (28 lessons that hand-drawn figures alone finish, then the rest), branch `antigravity/figures-2026-12-15`, worktree
  `sv-uvm-guide-agyfig`, dev server port 3211 (`tools/agy-figures-2026-12-15/dev.sh`, watchdog `watchdog.sh` in the
  same folder writes PAUSE). Template `AGY-FIGURE-TASK-2026-12-15.md`. The driver skips F3B@785 and F3C@1131 (it
  finds figure tokens in them; the tracker calls them old look): look at them by hand.
- Claude reviews both branches (rendered pages for the figures) before anything reaches main.
- Result (2026-12-15): both lanes stopped at the 50% Gemini line. Released in checkpoint 48 after an Opus review in Chromium and a Sonnet review of the drivers: six backlog tasks and two I-UVM-3B figures, with the review's fixes (the kit transport hands focus to its scrubber, or to Next after Reset; G5 respects an absolute box's containing block; the driver commits a drawing that passed when a stop lands in a look, keeps unchecked edits as patches, and its self-test covers the stop paths). Left: G14 kit task, `TASKS.md` row 12, and the figure list from its third lesson on.
- Measured cost, owner's request to use the Neon orchestrator (`gemini-pro-orchestrator-neon`, executor and drawer): about 3 points of Gemini's weekly quota per hand-drawn figure (25 steps, about 4.9M tokens with cache reads) and 2 to 3 points per lean backlog task. Opus 5.5 from Antigravity's Claude pool took 44% of that pool's week on one figure attempt and made no edit (it tried a command): do not draw from the Claude pool. Headless agy cannot run commands; the drivers do every check.

**Next after batch 7.** Its closing stage, then `InteractiveCode`, then batch 8 (`batch-8-args.json`). The
hand-drawn figures now go to the Antigravity lane; `tools/figure-workflows/figures-lessons.js` with
`batch-7h-args.json` (Claude workers) stays as the fallback.

## After checkpoint 46, 2026-12-11 (superseded by the block above)

The resume prompt for a new session is `RESUME-PROMPT.md` in this folder.

**Usage.** The owner's line on 2026-12-10: work until the all-models meter is about 80%. Readings: 60% all-models
and 59% Fable when figures batch 6 started (2026-12-10, late evening Pacific); 74% and 61% after it (checkpoint 44);
76% and 61% after its closing stage (checkpoint 45, 2026-12-11, late evening Pacific). The owner's other projects
ran sessions in the same hours. The next reset is 2026-12-13 05:00 UTC; ask the owner for the new week's line then.

**Lanes until the reset (owner, 2026-12-08).** Claude models only: no Codex and no Antigravity work until
2026-12-13.

**Live: checkpoint 46 (the commit titled 'Checkpoint 46').** The batch 6 follow-up: the lead's rulings U2, U3, U4,
U7, U8 and U9 as six class changes, one per file ("The follow-up, carried out" in `cloud/batch-6.md`); 9 of the 10
embeds it touches pass the gate, the tenth fails G14 only on the unchanged `ProcessLanes` (T1). It cost under one meter
point (76% before and after).

**Checkpoint 45 (the commit titled 'Checkpoint 45').** Figures batch 6 is closed and fully released:
`TimescaleLab` (8 embeds in F2D and F3A) joins the five components released at checkpoint 44, and the closing stage's
rulings T5 to T16 are on all of them. Write-up: `docs/planning/site-design-refresh-2026-11-10/cloud/batch-6.md`,
sections "Closing stage" and "Lead's decision on the closing stage" (rulings U1 to U11 on the closing review's ten
minor findings C1 to C10). Tracker: 210 new look, 302 old look of 1796 visuals.

**Held.** `InteractiveCode` on `figures/batch-4` until the gate skips text clipped by an ancestor.

**Scripts** are as in the blocks below (`figures-batch.js`, `figures-close.js`, the machine rule). Batch 6 args:
`tools/figure-workflows/batch-6-args.json` and `close-6-args.json` in the Claude project folder.

**Cost, planned and measured.** Batch 6: 3.26M worker tokens, 13 agents, 21 hours, 14 meter points with other
projects running (planned 9). Its closing stage: 1.27M worker tokens, 5 agents, 98 minutes, 2 points (planned 2 to
3). Plan one batch per day on this machine, and look at the load average before a batch.

**Next, in order.**
1. Figures batches 7 to 10, as listed in the blocks below (one batch per day, closing stage after each).
2. The gate change, then `InteractiveCode`; the kit pass; the rest (as in the blocks below).

**Open items.**
- `TASKS.md` rows waiting for the owner's edit are as listed in the blocks below.
- Branches whose work is released and that the owner may delete, with their worktrees: `figures/batch-5` and those
  listed below; `figures/batch-6` and `figures/batch-6-followup` (both released). Keep `figures/batch-4`
  (`InteractiveCode`).

## After checkpoint 44, 2026-12-11 (superseded by the block above)

The resume prompt for a new session is `RESUME-PROMPT.md` in this folder.

**Usage.** The owner's line on 2026-12-10: work until the all-models meter is about 80%. Readings: 60% all-models
and 59% Fable when figures batch 6 started (2026-12-10, late evening Pacific), 74% and 61% when it ended
(2026-12-11, evening Pacific). The owner's other projects ran sessions in the same hours, so the 14 points are not
all batch 6. The next reset is 2026-12-13 05:00 UTC; ask the owner for the new week's line then.

**Lanes until the reset (owner, 2026-12-08).** Claude models only: no Codex and no Antigravity work until
2026-12-13.

**Live: checkpoint 44 (the commit titled 'Checkpoint 44').** Figures batch 6 in part: `LoopTracer`,
`DeferredReportVisualizer`, `SelfCheckBenchLab`, and `RunEndingExplorer` with the shared `SchedulerLoopView`. That is
12 embeds in F2C flow-control, F2D, F2E, F3A and F3B. Write-up: `docs/planning/site-design-refresh-2026-11-10/cloud/batch-6.md`.
Its section "Lead's decision on the release" holds rulings T1 to T16. Tracker: 202 new look, 310 old look of 1796
visuals.

**Held.** `TimescaleLab` and its test on `figures/batch-6` (head `a70381fc`). It still has fault W18, gate failures
3 to 6 and the uncaptured @2677 chip (T4, T5, T6). `InteractiveCode` on `figures/batch-4` until the gate skips text
clipped by an ancestor.

**Scripts** are as in the block below (`figures-batch.js`, `figures-close.js`, the machine rule). Batch 6 args with
the standing rulings S1 to S9: `tools/figure-workflows/batch-6-args.json` in the Claude project folder.

**Cost, planned and measured.** Batch 6 (five components and one shared part) used 3.26M worker tokens, 13 agents
and 21 hours. The hours came from a machine loaded by other jobs (load average 60 to 190 in the workers' reports)
and the slow F3A page in the capture browser (about 330 s per view). Plan one batch per day on this machine, and
look at the load average before a batch.

**Next, in order.**
1. The batch 6 closing stage with `figures-close.js` on `figures/batch-6`: `TimescaleLab` (T4 to T6), then the
   released components' minors T7 to T16. Release `TimescaleLab` and the fixes as the next checkpoint.
2. Figures batches 7 to 10, as listed in the block below.
3. The gate change, then `InteractiveCode`; the kit pass; the rest (as in the block below).

**Open items.**
- `TASKS.md` rows waiting for the owner's edit are as listed in the blocks below.
- Branches whose work is released and that the owner may delete, with their worktrees: `figures/batch-5` and
  those listed below. Keep `figures/batch-4` (`InteractiveCode`) and `figures/batch-6` (`TimescaleLab`).

## After checkpoint 43, 2026-12-10 (superseded by the block above)

The resume prompt for a new session is `RESUME-PROMPT.md` in this folder.

**Usage.** The owner's line on 2026-12-10: work until the all-models meter is about 80% (the weekly meters were
reset early on 2026-12-09). Readings on 2026-12-10: 46% all-models and 54% Fable before figures batch 5, 57% and 58%
after it, 59% and 59% after its closing stage. The next reset is 2026-12-13 05:00 UTC; ask the owner for the new
week's line then. Cloud sessions and the owner's other projects draw on the same limit.

**Lanes until the reset (owner, 2026-12-08).** Claude models only: no Codex and no Antigravity work until
2026-12-13.

**Live: checkpoint 43 (the commit titled 'Checkpoint 43').** Figures batch 5: `SubroutineLab`,
`FileReadCursorVisualizer`, `PrintingLab`, `IpcSmellClinic` with the shared `WaitForGraph`, `EventMemoryMatrix`,
`ReadmemLoader`, `MailboxSemaphoreGame` and `RegionTraceExercise` (its own restyle now), 29 embeds in 7 lessons
(F2D index, tasks-functions and ipc; F3B; I-SV-5 mailboxes and semaphores; I-UVM-2B). Write-up
`docs/planning/site-design-refresh-2026-11-10/cloud/batch-5.md`: the section "Closing stage" holds the lead's
rulings R1 to R14, and "Lead's decision on the release" answers the closing questions. 18 embeds pass the gate;
the other 11 fail one gate each under a ruling (G14 on an unchanged kit or released shared drawing, 9; G5 on text
the base's scrollers cut off at 390, 2). Tracker: 190 new look, 322 old look of 1796 visuals.

**Before it.** Checkpoint 42: the rest of figures batch 4 (`cloud/batch-4b.md`). Checkpoint 41: five batch-4
interactives (`cloud/batch-4.md`). Checkpoint 40: kit focal parts and overlap tests (the block "after checkpoint
42" below has the details).

**Held.** `InteractiveCode` on `figures/batch-4` until the gate skips text clipped by an ancestor (Monaco's
hidden rows).

**Scripts** (the Claude project folder, `tools/figure-workflows/`; folders come from args):
- `figures-batch.js`, one batch: setup (worktree, dev server, each component's imports, old-look shared parts,
  gate bases, BEFORE captures), parts first, then two draw lanes, three reviewers, fixers, a checker, and a wrap
  that writes `cloud/batch-<N>.md` and pushes `figures/batch-<N>`. Args: root, wt, tools, batch, branch,
  components, reviewModel.
- `figures-close.js`, a closing stage: the lead's rulings applied per component (two lanes), one reviewer, fixers,
  a checker, a fresh gate record and a "Closing stage" section. Args: jobs (key, components, brief, budget),
  decisions, unseen.
- Machine rule in both: a browser job waits only if swap used is over 12 GB, memory free is under 20% or free
  disk is under 5 GB. On 2026-12-10 a stricter swap line held batch 5's browser jobs for hours with memory 60%
  free; that is why batch 5 needed a closing stage.

**Cost, planned and measured.** Batch 5 (eight components): 3.84M worker tokens by the workflow counter; the
all-models meter went from 46% to 57%, but other use on the account fell in the same hours. Its closing stage:
planned at about 7 points, measured at 2 (2.28M worker tokens, 10 agents, 3.2 hours). Batch 4: 3.4M tokens and
about 8 points. Plan about 1 point per component for a batch with its closing stage, and read the meter at each
stage boundary.

**Next, in order.**
1. Figures batches 6 to 10, the interactives still in the old look, each cut from `curriculum-quality-program`
   after the previous release (worktree `../sv-uvm-guide-b<N>`, branch `figures/batch-<N>`):
   - 6 (F2C to F3B): `TimescaleLab`, `SelfCheckBenchLab`, `RunEndingExplorer`, `LoopTracer`,
     `DeferredReportVisualizer`.
   - 7 (Tier 2 SV): `PolymorphismDispatchVisualizer`, `ConstraintSolverVisualizer`, `CovergroupBuilder`,
     `TemporalLogicExplorer`, `BindDirectiveVisualizer`, `GenerateElaborationVisualizer`, `DPIBoundaryInspector`,
     `PowerDomainVisualizer`, `InteractiveUvmArchitectureDiagram`.
   - 8 (Tier 2 UVM): `UVMTreeExplorer`, `FactoryOverrideExplorerVisualizer`, `FactoryOverrideVisualizer`,
     `UvmPhaseTimelineVisualizer`, `UvmPhasingDiagram`, `TelemetryEventBusVisualizer`, `TLMPortConnector`,
     `TlmConnectionBuilderVisualizer`, `ConfigDbExplorer`, `AnimatedUvmTestbenchDiagram`.
   - 9 (Tier 2 to 4 UVM): `UvmSequenceHierarchyVisualizer`, `VirtualSequencerExplorer`,
     `UvmVirtualSequencerDiagram`, `UvmPolicyVisualizer`, `UvmContainerVisualizer`,
     `TransactionRecordingVisualizer`, `RalRegisterMapVisualizer`, `RALPredictorVisualizer`,
     `CallbackTimingVisualizer`, `MultiAgentCoordinationVisualizer`, `FormalVsSimulationVisualizer`,
     `MethodologyPhaseVisualizer`, `PssIntentMapVisualizer`.
   - 10 (AMBA): `AhbPipelineBurstVisualizer`, `AmbaFamilyExplorer`, `AxiChannelHandshakeVisualizer`,
     `AxiDeadlockSimulator`, `AxiIdOrderingVisualizer`, `AxiMemoryMathVisualizer`, `BridgeTranslationExplorer`,
     `ExclusiveAccessVisualizer`, `ProtocolAnalogyExplorer`, `ProtocolWaveform`.
2. The gate change in `REVIEW-QUEUE.md` (G5 and clipped text, G14 and drawings unchanged since the base), then
   release `InteractiveCode`.
3. The kit pass in `REVIEW-QUEUE.md` (one pass over the kit parts that still have the old look, gated across all
   their users).
4. The old-look visuals left for later passes, the hand-drawn figures, `TASKS.md` rows 7, 12, 15 and 16, and the
   other follow-ups in `REVIEW-QUEUE.md`.

**Open items.**
- `TASKS.md` rows waiting for the owner's edit are as listed in the block below.
- Branches whose work is released and that the owner may delete, with their worktrees: `figures/batch-5`
  (checkpoint 43) and those listed in the block below. Keep `figures/batch-4` (`InteractiveCode`).

## After checkpoint 42, 2026-12-10 (superseded by the block above)

The resume prompt for a new session is `RESUME-PROMPT.md` in this folder.

**Usage.** On 2026-12-09 the owner lifted the stop line for the rest of this week's Claude allowance ("no limits on
usage", valid until the allowance is used up or resets). It does not turn on paid extra usage. The meters read 80%
all-models and 90% Fable at the start of that day's work, 87% and 93% at the checkpoint 40 release, and 95% and
100% after figures batch 4; the session went on with Opus once Fable's share was used up. The next
reset is 2026-12-13 05:00 UTC; ask the owner for the new week's line then. Cloud sessions and the owner's other
projects draw on the same limit.

**Lanes until the reset (owner, 2026-12-08).** Claude models only: no Codex and no Antigravity work until
2026-12-13.

**Live: checkpoint 42 (the commit titled 'Checkpoint 42').** The rest of figures batch 4 (stage '4b', write-up
`docs/planning/site-design-refresh-2026-11-10/cloud/batch-4b.md`, lead's decision first): the shared scheduler
parts `RegionLadder`, `RegionStrip` and `TraceNarration`, and `SVSchedulerRegionVisualizer`, `TimeSlotRegionMap`,
`TestbenchDriveComparison` and `TimeSlotTraceVisualizer` (a G14 ruling for its 7 other embeds: the unchanged drawing
is the kit's waveform). Still held on `figures/batch-4`: `InteractiveCode`, until the gate skips Monaco's hidden rows.
The owner's line on 2026-12-10: work until the all-models meter is about 80% (the weekly meters were reset early on
2026-12-09 and read 2% and 0% then). Batches 5 to 10 cover the 55 interactives still in the old look; the generic
script is `tools/figure-workflows/figures-batch.js` under the Claude project folder (args: root, wt, tools, batch,
branch, components; it lists each component's imports and restyles old-look shared parts first).

**Checkpoint 41 (the commit titled 'Checkpoint 41').** Five interactives in the new figure look from figures
batch 4: `ClockingBlockSkewVisualizer`, `ModportExplorer`, `InterfaceSignalFlow`, `RaceConditionDebugger` and
`RaceDebugChallenge` (7 embeds in F3B, F3C, F4B, F4C and I-SV-3A), each passing the gate on every embed, reviewed
on rendered pages by three Opus reviewers who drew nothing, and with every review fault on them closed. Write-up:
`docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.md` (the lead's decision is its first section).
Batch 4 was planned at about 4.5 points of the all-models meter and took about 8 (3.4M worker tokens by the
workflow counter, 18 agents, 5.9 hours): the counter undercounts long agents again.

**Held on branch `figures/batch-4`** (pushed, head `d73a2604`): `TimeSlotTraceVisualizer`,
`SVSchedulerRegionVisualizer`, `TimeSlotRegionMap` and `TestbenchDriveComparison` wait for the shared drawings they
are built on, `scheduler/RegionLadder.tsx` and `scheduler/RegionStrip.tsx`, which the batch did not restyle (the
work orders came from the tracker, which lists embeds, not the parts inside them). `InteractiveCode` waits for a
ruling on its Monaco gate findings (G14 on every embed), which needs a gate run on the base.

**Checkpoint 40 (`7d27cca2`).** Before it, checkpoint 39 (`eeaa782c`).
- Kit focal parts: 26 `<ArchitectureDiagram>` figures in 23 Tier 2 to Tier 4 lessons name their focal part; 91
  lessons were judged. 14 of them show a new focal part on the page; in the other 12 the named part already has a
  state, which the kit draws instead. Report:
  `docs/planning/site-design-refresh-2026-11-10/reports/kit-focus-2026-12-09.md`.
- Container-overlap tests for the 13 diagram components that had none (`tests/lib/block-diagram-overlap.test.ts`);
  no overlap found. The Codex commit `edc57d3a` was reviewed and adopted in it.
- Gate and tools: G2 leaves numeric layout props of kit diagrams out of the compared words; the KNOWN line names
  G1 entries; the heights tool fails fast on a `--lessons` path that matches no lesson; the backlog driver has a
  check-only mode (`agy-backlog.py --check-task <id> [--report-file <json>]`).
- Local folders are out of the workflow scripts and of the doc and data files they read (`TASKS.md` row 11). The
  Workflow scripts take their folders from `args`; see "Folders in args" below.
- Every part had an independent Claude Opus reviewer before the release, except the corrected launch commands in
  this file and in `plan.md` and two small script changes (`compile-fix-args.mjs`, `make-gemini-review.py`), which
  the lead read.

**Cost of 2026-12-09, planned and measured.** 91 lessons with a Sonnet draft and an Opus judge each: planned at 9
points of the all-models meter, measured at about 6 (16.5M worker tokens by the workflow counter, 184 agents, 61
minutes in two stages). The overlap tests, the tool follow-ups and the local-paths work: about 1M worker tokens.
The whole day took the all-models meter from 80% to 87% and Fable from 90% to 93%. Working rule that held: bounded
stages inside Workflows, a meter reading at each stage boundary, scripts check and agents judge.

**Waiting, not in checkpoint 40.**
- Old-look visuals left for later passes: the traffic-light `FsmEdgeStepper` in the F2C flow-control sub-lesson;
  `EventRegionGame`'s sorter mode in F3B; the fixed/open cards figure in F3B and the rules cards figure in F3C; the
  interactives and kit figures of the five Part C lessons.
- The open follow-ups from the re-gate of 2026-12-08 (list in `REVIEW-QUEUE.md`, "Still waiting").

**Next, in order.**
1. Restyle `scheduler/RegionLadder.tsx` and `scheduler/RegionStrip.tsx` on `figures/batch-4`, gate the 16 embeds of
   the four components that use them, review, then release those four; run the gate on the base for the seven
   `InteractiveCode` embeds and rule on the Monaco findings. The script is
   `tools/figure-workflows/figures-batch-4.js` under the Claude project folder (it takes `args.components`).
   Before writing work orders, list the parts each component imports, not only its embeds.
2. Stage B of batch 4: `RunEndingExplorer`, `TimescaleLab`, `RegionTraceExercise`, `DeferredReportVisualizer`,
   `LoopTracer`, the traffic-light `FsmEdgeStepper`, `EventRegionGame`'s sorter mode and the four hand-drawn
   figures (F3C `figure@1131`, F3B `figure@785`, flow-control `svg@243` and `svg@531`). Then the rest of the later
   figure passes, by kind as in `docs/planning/site-design-refresh-2026-11-10/PLAN-2026-12-06.md`.
3. Released gate baselines for Operators and Expressions (`TASKS.md` row 7) and Dynamic Structures; the 21 px
   tablet finding in F1B (row 15).
4. The open follow-ups in `REVIEW-QUEUE.md`.
5. `TASKS.md` rows 12 (flashcard files of removed modules) and 16 (the stream-agent lab step: build or drop, the
   owner's choice).

**Open items.**
- `TASKS.md` rows waiting for the owner's edit: 8 (KIT-OVERLAP-CI) and 11 (LOCAL-PATHS-SCRIPTS) are done with this
  release; 10 (PROJECT-GUIDE-4-11) was done in checkpoint 39; 9 (KIT-REQUESTS) is done except KIT-REQUESTS-23,
  withdrawn after review, whose known issue stays listed; 5 (FIGURES-NEW-LOOK) needs its text brought up to date;
  6 and 17 from checkpoint 38 are still open in the file.
- The capture tool shoots an element taller than the viewport through Chromium's beyond-viewport path, which
  resizes the page to 1x1 and costs about 25 s per shot on a very long page; some of those images come back
  tiled. Do not judge tiled captures.
- The live site answered some requests with HTTP 503 under load (Workers plan item, owner).
- `figures/batch-4` (worktree `sv-uvm-guide-b4` beside the main folder) is still in use: do not delete it.
- Branches whose work is released and that the owner may delete, with their worktrees: `claude/backlog-lane-1` to
  `claude/backlog-lane-4` (checkpoint 40), `codex/backlog-2026-12-07` (adopted in checkpoint 40),
  `release/checkpoint-39-rc`, `figures/f2c-index`, `figures/f2c-index-draw`, `claude/sleepy-wozniak-ui21rs`,
  `claude/happy-planck-moc1ma`.

## The stop on 2026-12-04, for the week that started at the reset (superseded by the block above)

The resume prompt for a new session is at the end of this block.

**Resumed 2026-12-06** in one fresh session, "Week of 2026-12-06" (Opus main loop; 7% all-models and 13% Fable at the
start; line 50%). The F2B branch is rebased and pushed at `d6ea47c6`; stage A runs in that session. The dated facts
are in `RESUME-PROMPT.md`; this block is rewritten at the end of the week. **The order of work after Dynamic Structures
is now `docs/planning/site-design-refresh-2026-11-10/PLAN-2026-12-06.md`** (by kind, not lesson by lesson).

**Live.** `main` = `curriculum-quality-program` = origin, at the commit that adds this block (on top of `d1635508`).
- Checkpoint 36, `7195ee2b`: the six diagram-kit fixes.
- Checkpoint 37, `8cef617a` (CI 47382482417 green, Workers build success): the closing checks and small builds:
  whole-site sweep tool `scripts/site-sweep*` (184 live routes: 0 overflow, 0 clipped, 0 page errors; 71 contrast
  groups, 9 real causes, 8 fixed), M2 passive lab step, four placement questions (placement v4), the printed Next
  line on the chosen route, the 640 to 1023 px height band, the "Why UVM" 43 px fix, contrast fixes,
  `PROJECT_GUIDE` section 3, the path clean-up.
- On top, docs only and the gate fix: `c9218bbd` (CI 47407791115 green), `d1635508`.
- Checked on live after release: 13 sample routes show 0 contrast findings; tablet heights 731 of 731 within 4 px.
- Owner report: `docs/curriculum-quality/closure-report-2026-12-04.md` (decisions to reverse, 17 proposed
  `TASKS.md` edits awaiting the owner).

**Parked: Dynamic Structures (`F2B` index)** on branch `figures/dynamic-structures`, pushed to origin at
`44a5ce1c` (rebased onto `c9218bbd`; clean; not reviewed, not released). Its worktree was in a session scratchpad and
will be gone: recreate it with `git worktree prune` and `git worktree add <scratchpad>/wt-f2b
figures/dynamic-structures`, link `node_modules` and `test-results/design-previews` to the main tree as before, and
run its dev server on port 3210 (the only dev server).
- Per visual: 27 of 31 redrawn and committed by the drawing jobs: hand-drawn figures 1, 4, 5, 6, 9, 13, 15, 17, 19,
  20, 21, 23, 27, 28, 29; components 3, 7, 8, 12, 14, 16, 24 (DynamicStructureVisualizer, QueueOperationLab,
  SystemVerilog3DVisualizer queue scene), 18 (ArrayMethodExplorer), 22 (ArraySelectExplorer), 26 and 31
  (ScoreboardMatchingVisualizer), 30 (PacketSorterGame via ScenarioSorter). Kit-drawn, no job: 2, 10, 11, 25 (kit
  requests in the report). Each drawer passed its own `--only` gates; G2 fails on 3, 8, 16 and 24 only because the
  four "Container lab" regions now have distinct names (deliberate; the reviewer confirms). Status line per visual
  and the "Needs a reviewer decision" items: `docs/planning/site-design-refresh-2026-11-10/reports/F2B_Dynamic_Structures.md`.
- Left: the full gate, shared after-captures, independent review, fixes, the gate again, release as checkpoint 38.
  The full gate and captures were started on 2026-12-04 and stopped at the owner's wrap-up; their partial output in
  `test-results/design-previews/codex/F2B_Dynamic_Structures/{gates-1,after-1}` is incomplete: rerun.
- Measured so far: drawing 4.3M Opus tokens; plan (Fable) and before-captures (Opus) were not measured separately.

**This week's costs against plan.** Closing stages: about 3.9M worker tokens against about 7M planned (sweep tooling
0.19M, stages 2/4/5/6 1.58M, triage 0.31M, fixes and heights 1.45M, leftovers 0.35M, wrap-up 0.23M). The meters
moved far more than the workers explain: all-models went from 48% to 87% and Fable from 43% to 94% on 2026-12-04.
From 04:55 to 13:45 all-models rose 18 points while workers used about 10M Opus tokens (about 4 points): the rest is
orchestration turns with a 120K to 370K context (this session and the session that started it) and the owner's other
projects. Fable rose 80% to 94% after 05:00 with no Fable agent of this session running. Lesson: main-loop turns,
not workers, were the largest cost; keep orchestrating sessions few, short-lived and on Opus.

**Rules that bit this week.**
- 16 GB machine: two dev servers, an e2e crawl and three browser agents filled swap and then the disk (03:30). Now:
  one dev server; whole-site sweeps and height checks against the live site with Next prefetch blocked; at most two
  browser jobs; Vitest `--maxWorkers 2`; a watchdog on swap (12 GB) and free disk (3 GB) during browser or build work.
- Fable workers burn the Fable meter about five times faster than the same tokens on Opus; read the meter after each
  Fable stage.
- A unit test matched MDX embeds by exact text and stopped a release when an embed gained an attribute; the gate's
  exception matching broke when its base moved (fixed in `32ec02ea`).

**Owner's answers at the stop (2026-12-04, about 14:00 Pacific):** apply all 17 proposed `TASKS.md` edits (done
in the commit after this block's); next week's line is **50%**; keep every choice released in checkpoint 37 as it is
(no reversals); next week starts with the review and release of Dynamic Structures (stages A to C below), then
`F2C` index if room remains.

**Next week (decided; the owner confirmed the line and the order):** one fresh session from this block; line 50% of the weekly
all-models limit; main loop on Opus; Fable only for bounded judgement stages (a lesson's design direction and its
final independent review), one stage at a time with the meter read after each, at most about 20 Fable points for the
week; one dev server, two browser jobs at most; every agent names its model; `TASKS.md` only on the owner's word.

**The first three stages, ready to launch:**
- **A. F2B gate and shared captures (scripts, no tokens; about 2 hours of machine time).** Inputs: the branch
  above, its worktree and dev server on 3210, base `7195ee2b` (its gate bases are committed on the branch). From the
  worktree root: for F2B and the ten lessons that embed its changed components (F1B, F1C, F2A index, F2D ipc, F2D
  tasks-functions, F2E, A-UVM-6, B-AMBA-F3, B-AXI-6, E-RISCV-1), run `node scripts/figure-gates.cjs <lesson.mdx>
  --base 7195ee2b --url http://127.0.0.1:3210` one at a time; then `node <evid>/tools/capture.cjs --url
  http://127.0.0.1:3210 --route /curriculum/T1_Foundational/F2B_Dynamic_Structures/index --states all --out
  <evid>/after-1 --compare <evid>/before`. Done means: every gate log ends; the released lessons F1B, F1C and F2A
  index show 0 new outside their released baselines (G7 shade-only flags are judged, see the closure report);
  `compare--*` sheets exist for all 31 visuals.
- **B. F2B independent review (planned 0.5M Opus + one Fable reviewer, about 3 Fable points).** Two reviewers who
  did not draw, reading the shared captures and gate logs, not each driving a browser: Fable takes the design and
  truth review of all 31 visuals; Opus takes robustness (widths, themes, states, heights) and the whole page
  (completeness, consistency, no visual left behind). Template: `figures-operators-to-live-lean3.js` (REVIEW_HOW
  and the schemas). Done means: a verdict per visual and a findings list with evidence paths.
- **C. F2B fixes and release as checkpoint 38 (planned 2M Opus).** One fixer per component group (containers,
  ArrayMethodExplorer, ArraySelectExplorer, scoreboard, ScenarioSorter, the lesson-file figures), one Opus checker,
  the full gate again (stage A's commands), heights within 4 px, before/after for the owner
  (`<tools>/figure-release-gates/before-after.cjs`), then rebase and release with `checkpoint-release.sh`. Done
  means: no open fault, released lessons 0 new, CI green, deploy checked, `REVIEW-QUEUE.md` updated.

**Open work after that, in order, with planned cost:** F2C index (about 6 points: Fable design direction and final
review, Opus drawing); F2C flow-control (about 6 points); a released baseline for Operators and Expressions (about
0.3M, mostly a gate run); the kit requests in `REVIEW-QUEUE.md` (28 figures with an edge label across a container
border, F2D tasks-functions first; about 1 to 2M); the closure report's proposals once the owner approves them.
Do not start a lesson with less than about 8 points of room under the line.

**Across sessions (so a session that has seen none of the earlier conversations has everything).**
- **Sessions.** Four sessions worked on this project, and all are archived after this week: the original thread
  (October to 2026-11-21: checkpoints up to 32, the art direction, the Codex briefs); "Week of 2026-11-22: resume the
  plan" (checkpoints 33 to 36); "Week of 2026-11-29: closure findings and kit fixes" (a duplicate that did no work);
  and the closing session of 2026-12-04 (checkpoint 37 and the Dynamic Structures drawing). What they knew is in this
  file, `docs/curriculum-quality/closure-report-2026-12-04.md`, `docs/planning/site-design-refresh-2026-11-10/`
  (`REVIEW-QUEUE.md`, `FIGURES-PLAN.md`, `DESIGN.md` sections 13 and 14, `CODEX-TASK-2026-11-19.md`,
  `CODEX-TASK-2-2026-11-20.md`) and the memory notes. A missing detail can be searched in the archived transcripts.
- **One working session per week**, started fresh from this block; at the end of the week it writes everything down
  here and archives itself. Never run work in two sessions at once.
- **Codex** has been out of usage since 2026-11-21. If it returns it follows section 8 of
  `CODEX-TASK-2-2026-11-20.md` (Tier 1 from the end upward, `F4C` first), reads the status lines at the top of
  `REVIEW-QUEUE.md` (F2B is Claude's; Codex must not take it), and its work always gets an independent review of the
  rendered pages before release.
- **The owner's standing words from this week:** "make informed intelligent decisions do not get stuck for my
  input"; "make sure to use both fable and non fable usage effectively". The 90% line was for the week of 2026-11-29
  only.
- **Next week's settings** (the owner confirmed the line and the order at the stop): proceed under a 50%
  all-models line and state it in the first report so the owner can change it; main loop on Opus; Fable for bounded
  judgement stages only (a lesson's design direction and its final independent review), one stage at a time with the
  meter read after each, at most about 20 Fable points in the week.
- **Waiting on the owner, none of it blocking:** a view on the three kit trade-offs shown in
  `test-results/design-previews/kit-fixes/highlights.html` (git-ignored, on this Mac): shorter cost-chart bars on
  phones, the answer column of decision figures off-screen at 390 px, light cyan slightly darker; and the owner-only
  items: the Workers Paid plan, a check on a real phone and tablet, the clock-pulse mark beside the site name, lighter
  inline code chips, deleting the old branches. (The 17 `TASKS.md` edits were approved and applied in `928d89cc`.)

**Resume prompt for a new session** (start it after the reset on 2026-12-06 05:00 UTC, which is 2026-12-05 21:00
Pacific, with Opus picked in the model menu): the one unified prompt is
`docs/curriculum-quality/workflows/RESUME-PROMPT.md`. Paste everything below its line. It replaces every earlier
resume prompt, including the short one that stood here; the session that ends a week updates its dated facts.

## Earlier on 2026-12-04 (superseded by the block above)

**Checkpoint 37 is live** (`8cef617a` on `main` and `curriculum-quality-program`, CI green, Workers build
success). It holds the closing checks and small builds: the whole-site sweep (184 routes), the M2 passive lab step,
four placement questions, the printed Next line, the 640 to 1023 px height band, the "Why UVM" 43 px fix, contrast
fixes, `PROJECT_GUIDE` section 3 and the path clean-up. What it delivered, what it cost, the decisions you may
reverse and the proposed `TASKS.md` edits are in `docs/curriculum-quality/closure-report-2026-12-04.md`.

**Usage rule.** This week's line was raised to 90%; Fable reached 80% at 04:50 and is not used again this week.
The owner stopped the week's work at about 13:00 on 2026-12-04 at 85% all-models and 92% Fable, to wait for the
reset on 2026-12-06 at 05:00 UTC (2026-12-05 21:00 Pacific). Next week's line is 50% unless the owner says
otherwise: ask first. After the reset Fable may take design and review stages again (measure one small Fable agent
first; Fable workers cost 5 to 6 Fable points per 1M tokens).

**Open work, in order:**
1. **Finish and release Dynamic Structures (`F2B` index)** from branch `figures/dynamic-structures` (pushed to
   origin, head `44a5ce1c`, rebased onto `c9218bbd`; not released). **Drawing is done**: 27 of 31 visuals redrawn
   and committed (four lesson-file chains; components DynamicStructureVisualizer, QueueOperationLab,
   SystemVerilog3DVisualizer queue scene, ArrayMethodExplorer, ArraySelectExplorer, ScoreboardMatchingVisualizer,
   ScenarioSorter for PacketSorterGame). Visuals 2, 10, 11 and 25 are kit figures, kit-drawn (3 kit requests in the
   report). The `$+1` label and distinct names for the four "Container lab" regions are done; G2 fails on visuals 3,
   8, 16 and 24 only because of those deliberate new region names (reviewer to confirm). The merged report is
   `docs/planning/site-design-refresh-2026-11-10/reports/F2B_Dynamic_Structures.md`, with the jobs' fragments
   and their "Needs a reviewer decision" items. Drawing cost 4.3M Opus tokens.
   **Next, in order:** (a) the full gate on F2B and the 10 lessons that embed its changed components (F1B, F1C and
   F2A index are released: 0 new allowed), and shared after-captures paired with the before-captures. Both were
   started by script on 2026-12-04 at 12:55 against the worktree's dev server; if
   `test-results/design-previews/codex/F2B_Dynamic_Structures/gates-1/summary.txt` ends with "ALL GATES DONE" and
   `.../after-1/` holds `compare--*` sheets, use them; otherwise rerun from the worktree root:
   `node scripts/figure-gates.cjs <lesson> --base 7195ee2b --url http://127.0.0.1:3210` for each lesson, and
   `node test-results/design-previews/codex/F2B_Dynamic_Structures/tools/capture.cjs --url http://127.0.0.1:3210
   --route /curriculum/T1_Foundational/F2B_Dynamic_Structures/index --states all --out <evid>/after-1 --compare
   <evid>/before`. (b) Two independent reviewers reading those shared captures (visuals 1 to 16; visuals 17 to 31
   plus the whole page), the template is `figures-operators-to-live-lean3.js` in the a6aa2887 session's workflow
   scripts. (c) Fixes grouped by component, one checker, the full gate again, before/after for the owner, release
   as checkpoint 38. Planned about 3M worker tokens.
2. **`F2C` index, then `F2C` flow-control**, one lesson per release. A lesson needs about 8 points of room.
3. **A released baseline for Operators and Expressions** (its G14 fails only for lack of one).
4. **Kit requests** in `REVIEW-QUEUE.md`: 28 figures with an edge label across a container border, F2D
   tasks-functions first.
5. The closure report's proposals once the owner approves them. (F1A G5 is closed: the gate's exception matching
   was fixed in `32ec02ea`, and F1A G5 passes with 0 below floor.)

**Resuming the F2B branch.** The branch is `figures/dynamic-structures`. Its worktree lived in a session scratchpad
and may be gone. Check with `git worktree list`; if it is missing, run `git worktree prune`, then
`git worktree add <scratchpad>/f2b figures/dynamic-structures`. Rebase it onto `curriculum-quality-program` before
the gate, because checkpoint 37 changed shared tokens and the kit.

**Rules that bind:**
- Models: Opus workers, Sonnet for mechanical steps; every agent names its model. Fable orchestrates only when the
  week's Fable share allows it, and never this week.
- One dev server at a time (16 GB machine). Sweeps and height measurements run against the live site, with Next
  prefetch blocked, one browser at a time; at most two browser agents.
- A watchdog on swap and disk runs during any browser or build work (incident on 2026-12-04).
- Two jobs never edit the same lesson file at once. `TASKS.md` changes only on the owner's instruction.

## Start here: plan for the week of 2026-11-22 (superseded by the block above)

**State on 2026-12-03, 14:00 Pacific: stopped at a stage boundary, under the owner's line.** The owner set the
line at 50% of the weekly all-models limit (reset 2026-12-05, 21:00 Pacific) and the scope at three stages:
closure round 2 part 2, the six kit fixes, and Dynamic Structures only if room remained. Usage at the stop: 40%
all-models, 29% Fable. Released on 2026-12-03: checkpoint 35 (`173cbc34`: the other 38 findings of closure round
2, and the Operators and Expressions prose changed to match its "Add parentheses" button, as the owner decided)
and checkpoint 36 (the six diagram-kit fixes; `git log --grep "checkpoint 36"` names the commit). Dynamic
Structures was not started: 10 points were left under the line, and a lesson of 28 visuals measured about 9%.
The owner sets the line before anything else starts.

Open, in the order I would take them:
1. More lessons in the new figure look, one lesson per release, starting with the `F2B` index (Dynamic
   Structures, about 20 visuals by a count of the lesson file). Codex's brief lists the same lesson: read the
   status lines of `REVIEW-QUEUE.md` first so the two never meet on a lesson.
2. Steps 4 and 6 of the table below (closure checks and small builds; wrap-up).
3. Gate tooling. Operators and Expressions is gated strictly against `11cc5cc6` and passes 15 of 17: G2 reports
   the checkpoint 35 wording change, and G16 gives different rows on `SignednessVisualizer` on each run. It needs
   a new base or a released baseline. G10, G15 and G16 give false findings while the machine is loaded.
4. The open list under "Kit requests" in `docs/planning/site-design-refresh-2026-11-10/REVIEW-QUEUE.md`: 28
   figures with an edge label across a container border need lesson edits (F2D tasks-functions first); the rest
   are small.
5. Small wording notes from the closure checkers, in `closure-fix-round2-part1-2026-11-23.json` (about 15) and
   `closure-fix-round2-part2-2026-12-03.json` under `docs/curriculum-quality/data/runs/`.

For the owner to weigh, with pictures in `test-results/design-previews/kit-fixes/highlights.html` (local, not in
git): the cost chart's bars are shorter on phones; on decision figures the answer column starts off-screen at
390 px and the reader scrolls to it; and light `--fig-cyan` is half a point darker (`DESIGN.md` section 13).

Measured on 2026-12-03, in worker tokens: the six kit fixes took about 3.1M (build 1.1M, code review 0.2M, two
visual reviewers on shared captures 0.4M, a fix round of five agents 1.1M, docs 0.2M). Closure part 2 (38
findings in 25 groups by lesson) ran while usage went from 27% to 32%, with other work on the account in the
same window. Gates, captures and unit tests ran as shell scripts and used no tokens, but one pass of the six
lesson gates takes about 50 minutes when the machine's load is 15 to 20 (system daemons held it there all day),
and more with reruns. Fable's weekly share rose from 11% to 29% that day although the main loop only planned and
reviewed: keep its turns few and start in a new session. Earlier measures still hold: a drawing job about 1M
tokens; the five-reviewer review of a 28-visual lesson about 10M; that lesson about 9% of the weekly limit; the
closure analysis about 9%. Use the leaner process: triage first, one job per component, scripts measure and
agents judge, two reviewers on shared captures, one full lesson gate before the review and again after the
fixes, and a rerun at normal load for any gate that fails while the machine is loaded.

Written on 2026-11-21, before the weekly reset. Claude does this week's work; Codex is out of usage for three to
four days. Start in a new session: the old one is long, and every turn in it is expensive.

### State

- `main` and `curriculum-quality-program` are at checkpoint 36 on origin (2026-12-03). `codex/figures-t1` was at
  `acbafb07` on 2026-11-21 and has not been checked since. The main tree is on `curriculum-quality-program` and
  clean. Live: six lessons in the new look (checkpoints 32 and 33), closure round 2 (34 and 35) and the kit
  fixes (36).
- Operators and Expressions is live in the new look (checkpoint 33). Its gate needs a new base: see the open
  list above.
- The figure gate is `node scripts/figure-gates.cjs <lesson.mdx> --base <ref>` (`--only <visual>` for one
  visual). The frozen lessons (five then, six since checkpoint 60) pass when they show no finding outside their recorded baseline. The
  reviewer's verdict is at the top of `docs/planning/site-design-refresh-2026-11-10/REVIEW-QUEUE.md`.
- The older block below still holds for the curriculum closure work, the tools and the release notes.

### The week, in order

Sized to about 35 % of the weekly all-models limit. Pause and report at 50 % unless the owner sets another line.
Fable plans, assigns and reviews; Opus does the work; Sonnet does mechanical steps. Every workflow agent names
its model. Measured: 1 % is about 2.5M Opus worker tokens; a redrawn visual costs about 0.3M; an independent
review of one lesson about 0.4M.

| Step | Work | Can run beside | Rough cost | Ends in |
|---|---|---|---|---|
| 0 | Pre-flight: usage, `git status`, disk, dev server on 3000, read the verdict in `REVIEW-QUEUE.md`. | | none | |
| 1 | **Operators and Expressions to live.** Branch `figures/operators` in a worktree; apply the patch; draw visuals 21 to 28 one at a time with `--only`; then an independent review of all 28 on the rendered page (never the gate alone); fix; re-measure heights of touched interactives; full gates. Start the Core Data Types baseline run as a background shell task first. | step 2 analysis | 2 % | checkpoint 33 |
| 2 | **Closure round 2.** `closure-analysis.js` told what round 1 found, then `closure-fix.js`. The analysis only reads; the fixes edit lessons, so they start after step 1 is released. | step 1 (analysis only) | 8 to 10 % | checkpoint 34 |
| 3 | **Kit fixes**, one workflow, six items: the timing highlight band (literal sky classes, 1.49:1 in light); `BitStrip` (protected colours used as categories, 9 px numbers on phones); block-diagram subtitle overflow; phone layout for wide diagrams; light-mode panel presence; cost-chart axis labels under 11 px. Done when the released lessons show "0 new" and a reviewer has compared before and after sheets. Before more lessons, because every later lesson with kit figures gains. | step 4 | 3 % | checkpoint 35 |
| 4 | **Closure checks and the small builds**: whole-site 390 px and contrast sweep; e2e; bundle; `PROJECT_GUIDE` section 3 review; the M2 passive graded step; placement-quiz questions; the print next link; heights for 640 to 1023 px and the 43 px shift on "Why UVM". | step 3 | 5 % | checkpoint 36 |
| 5 | **More lessons in the new look**, in the order of the Codex brief: `F2B` index, `F2C` index, `F2C` flow-control, as far as the budget goes. One lesson per release, only when every visual in it is done; show the owner before and after. | | 3 % each | one checkpoint each |
| 6 | **Wrap-up**: `SESSION_HANDOFF`, a new block here, memory. A Sonnet pass that replaces local folder paths in old committed docs (run journals, audit docs, this file) without changing what any script does. | | under 1 % | docs commit |

As released: step 1 was checkpoint 33; step 2 was checkpoints 34 and 35; step 3 was checkpoint 36 (2026-12-03).
Steps 4 to 6 are not started.

Rules that bite this week:

- Two jobs never edit the same lesson file at once. Figure work stays on its own branch and is rebased after each
  curriculum release.
- A gate proves only what it measures. Every lesson gets an independent look at the rendered page before release.
- Release with `checkpoint-release.sh`, or from a clean worktree: push to `curriculum-quality-program`, wait for
  CI, push `main`, check the deploy (`release-after-ci.sh` in the durable tools folder does the last three).
  A docs-only push skips CI; then move `main` by hand.
- When Codex returns it works from the end of the Tier 1 list upward (section 8 of its brief), so the two never
  meet on a lesson. Keep the status lines of `REVIEW-QUEUE.md` true so it can see what is taken.
- `TASKS.md` changes only on the owner's instruction.

### Resume prompt (paste into a new session after the reset)

> Resume the sv-uvm-guide work. Read the "Start here: plan for the week of 2026-11-22" block in
> `docs/curriculum-quality/workflows/RESTART.md` and follow it from step 0. Report usage at each release.

## History: state at the 2026-11-15 wind-down (superseded by the block above)

The owner resumed on 2026-11-15 ("continue ... no quality drop anywhere and complete task") and later the same day set
this week's usage rule: at 70 % of the all-models weekly limit every agent moves to Fable; at 50 % of the Fable limit,
wind down with a clean handoff. The session wound down under that rule. Nothing is running. **This block supersedes the
older blocks below.**

**Live through checkpoint 31 (`d7e15a9e`, the figure art direction and lesson 1; checkpoint 30 was `2a796f9b`; `main`
and `curriculum-quality-program` are the same commit):**
- **Components:** all 48 of the backlog are built, reviewed, registered and embedded (checkpoints 24 and 25).
- **Final sweep (the fresh 6b run on the v2 pattern):** all 112 lessons. Tier 1: 19 lessons, 15 fixed, 4 clean
  (checkpoint 27). Tier 2: 53 lessons, 48 fixed, 5 clean, one top-severity error (checkpoint 26). Tiers 3 and 4: 40
  lessons, 37 fixed, 3 clean (checkpoint 24). No lesson is left escalated. Small notes are in the run journals and were
  not applied.
- **Closure round 1 (checkpoint 28):** route walkers for every step of the three routes, 15 topic critics, three
  skeptics per material finding. 40 findings confirmed (7 where the course contradicted itself on a fact), all fixed
  and independently checked; lesson pages gained a route-aware next link.
- **Figure colours (checkpoint 29):** the diagram kit draws roles, values, edges and states in theme-aware figure
  tokens; 539 diagram parts carry a design or testbench role; the legend lists every colour in use. See the figures
  plan named below: the owner wants much more than this.
- **Placeholder heights (checkpoint 30):** every lazy interactive has a measured height; a full measurement of the
  released tree (336 pages) has every embed within 4 px.

**Run journals** for all of the above are in `docs/curriculum-quality/data/runs/` (`*-2026-11-15.json`).

**Work left, in order:**
1. **Closure round 2.** Not done: it was started on Fable twice and stopped, because Fable workers proved far too
   costly for a read-heavy fan-out. Run it on Opus with `closure-analysis.js` (round 2, told what round 1 found, S1 and
   S2 only), then `closure-fix.js` for what the skeptics confirm. Round 1 cost 17.8M worker tokens for the analysis and
   8.1M for the fixes.
2. **The remaining closure checks** (plan section 5, item 4): CI already runs the build, the bundle gate and the e2e
   suites on every release; still to do are one whole-site 390 px and contrast sweep, the review of the PROJECT_GUIDE
   section 3 table, and SESSION_HANDOFF. `TASKS.md` changes only on the owner's instruction.
3. **Proposals from closure round 1 that need building, not wording** (recorded here, not in `TASKS.md`):
   - Milestone M2 says "active and passive", but its lab (`uvm-mini-capstone`) grades only the active agent. A graded
     passive step needs a passive bench and a reference solution.
   - The placement quiz has no question on scheduling races, clocking blocks, SVA implication or virtual sequences.
   - The print-only next line and the in-lesson `<NextLesson />` still follow the core path, not the chosen route.
4. **Follow-ups from the height pass:** widths from 640 to 1023 px use the desktop height and can still move (a fourth
   height band is a design change); the "Why UVM" lesson still changes page height by 43 px on desktop while every
   interactive on it is exact; the height tests mostly restate the table (add a test that every variant is the first
   match for at least one real embed, and port the estimate's fuzz cases).
5. **Figures, a few lessons every week** (owner, 2026-11-15): see
   `docs/planning/site-design-refresh-2026-11-10/FIGURES-PLAN.md`.

**Costs measured this week:**
- Opus workers: about 2.5M tokens per 1 % of the all-models weekly limit.
- Fable workers: about 5 to 6 points of the Fable gauge per 1M tokens, and about half a point of all-models per Fable
  point. Measure with one small agent before any Fable fan-out; keep read-heavy fan-outs on Opus.
- Per unit: final sweep about 0.7M tokens a lesson; a component about 1.5M to build and review; a diagram-role pass
  about 0.2M a lesson; closure analysis 17.8M a round.

**Branches (all pushed):**
- `figures/art-direction`: released on 2026-11-16 as checkpoint 31 (`d7e15a9e`: the figure art direction for every kit
  figure, and lesson 1 complete in the new look). History only.
- `figures/hand-drawn-fills`: fill options for hand-drawn figures as a strict subset. Work in progress, not cleared
  (two serious holes still open in its guard); the art direction may replace it.
- `figures/colour-2026-11-15`: released as checkpoint 29; history only.

**Tools added this week:**
- `scripts/measure-lazy-interactive-heights.cjs` (needs the dev server; a full run is 336 pages and takes about two
  hours; run it as a background shell task, because an agent that returns before its background run ends kills it).
- `docs/curriculum-quality/workflows/figure-scan.py` and `figure-guard.py` (what a colour pass could do in a lesson; a
  guard that fails if anything but an allowed role changed).
- Workflow scripts in this folder: `final-sweep-v2.js` with `make-sweep-args.py`, `closure-analysis.js`,
  `closure-fix.js`, `figure-roles-pass.js`, `interactive-heights-pass.js`. The last four are templates: fill the
  `__NAME__` placeholders (paths and lists) before running them.

**Release notes from this week:**
- The bundle baseline total was raised on 2026-11-15 to the value CI measured (note in `docs/bundle-baseline.json`).
- A docs-only push is skipped by CI; start a run by hand (`gh workflow run "Required quality gates" --ref
  curriculum-quality-program`), then fast-forward `main` to that commit.
- When the main tree holds unrelated uncommitted work, release a finished branch from its own clean worktree instead:
  rebase it onto the integration branch, run the gates there, push it as `curriculum-quality-program`, wait for CI,
  fast-forward `main`, then bring the main tree up with `git merge --autostash --ff-only`.

## History: state at the 2026-11-10 pause (superseded by the block above)

The owner resumed on 2026-11-10 with Fable as the lead and a 50 % weekly line. The run paused near 48 % with everything
reviewed released. Nothing is running. **This block supersedes the older blocks below** wherever they talk about held
components, backup branches or the order of work.

**Live through checkpoint 23:**
- **Lessons:** all 112 are enriched and reviewed (accuracy and pedagogy lenses, no content removed). None escalated.
- **Components:** 32 of 48 are built, reviewed, registered and embedded in the lessons the backlog planned.
- **Extras:** done. /resources, /history, /knowledge-hub, /assessment and /projects are rebuilt and public, and seven labs
  are available (constructs-1, common-1, fifo-1, assertions-1, arbiter-1, dma-1, and the new M5 lab multi-agent-vseq).
- **Held:** nothing. `backup/wip-2026-11-05`, `components/finish-held`, `components/finish-2026-11-10` and
  `components/batch3-2026-11-10` hold history only; everything on them is released. Deleting them is the owner's call.

**Checkpoints this session** (`progress.json` marks each file with its label; run journals are in `data/runs/`):
17 (4 held components, 14 T2 lessons), 18 (TimescaleLab, first embed pass, 42 lessons), 19 (last 33 lessons), 20 (8 new
components and embeds), 21 (6 components and embeds, the extras; reached main together with 22), 22 (3 components and embeds, the bundle
baseline, these notes), 23 (4 components and embeds).

**Work left, with costs measured on the v2 flow this week** (Opus workers; 1 % of the weekly limit is about 2.5M worker tokens; the session used about 107M):

| Work | Left | Measured unit cost | Estimate |
|---|---|---|---|
| Components | 16 of 48 | about 1.5M tokens to build and review one, 0.3M to embed it | about 14 % |
| Final 6b sweep, run fresh | 112 lessons | a full two-lens review is about 0.35M tokens a lesson, plus fixes | about 22 to 28 % |
| Closure checks | all | not measured | about 5 % |
| **Total** | | | **about 41 to 47 % of a weekly limit** |

**The 16 components left, in backlog order:** region-trace-exercise, ipc-bench, literal-decoder, scoreboard-plain-sv, process-tree-view, event-memory-matrix, region-sorter-props, enum-declaration-and-casts, data-type-chart-sections, sv-3d-mem-block, printing-lab, cost-graph-delay, hall-of-shame-predict, boundary-probe, loop-tracer, readmem-loader.

**How runs work now (the v2 flow):**
- **Models:** the lead is Fable and only plans and manages. Every workflow agent names its model: Opus for authors,
  builders, fixers and reviewers, Sonnet for mechanical steps. An agent with no model inherits Fable, at about five times
  the cost. `phase6-closure-sweep.js`, `visual-components.js`, `visual-enrichment.js`, `compile-fix.js` and
  `interview-banks.js` still have agents with no model: **add one to every `agent()` call before running any of them.**
- **Lessons:** `make-6a-run.py --out run.js --snap <dir outside the repo> <module> ...` writes a ready-to-run copy of
  `visual-enrichment-v2.js`: author from the saved audit and catalog, two full review rounds, a closing round that only
  verifies the fixes, then a delta accuracy check. `--review-only` reviews lessons that are already written, and
  `--embed <ids> --usage <journal.json>` places released components in the lessons the backlog planned.
- **Components:** `make-finish-held.py --worktree W --ids a,b --build --out build.js` builds from the backlog specs in
  a worktree cut from `origin/main`. Per component: builder, one accuracy reviewer per data group plus a learning
  reviewer, up to three rounds (the last verifies only), a regression check, then one integrator registers the clean ones.
  Copy the files of the worktree commit into the main tree, run the embed pass, and release both together.
- **Reading a run:** `wf-journal.py status|open|save <runId>`. Workflows return only a compact summary on purpose.
- **Releasing:** `prep-release.py --label checkpoint-N --list L.txt [--components ids] [--extra files] <lessons>`, then
  `checkpoint-release.sh L.txt "<message>"`. The script regenerates the lab registry, curriculum data and search index,
  refuses to run without a tracked `.gitignore`, and reruns timed-out test files one at a time.

**Lessons from this session:**
- **Keep to about three lesson workflows while a release runs its local gates.** Seven at once put the load average at 71
  and three tests timed out. The gate now retries timed-out files serially, but a slow machine still wastes a cycle.
- **Tests that pin a lesson must be run by its author.** B-AXI-1 gained a fourth waveform that
  `tests/lib/axi-channel-model.test.ts` forbids, and only the release gate caught it. The v2 validation now tells authors
  and fixers to find and run every test that names their lesson.
- **Agents that may not run generators will report a stale registry as S1.** After work that adds labs, the lead
  regenerates (`node scripts/generate-lab-registry.mjs`, `npm run -s generate:curriculum`) before the closing reviews.
- **Integration edits need their own review.** The extras integrator edited lesson MDX to link the new labs; the item
  reviews do not cover that, so `extras-closeout` reviewed it and five wording corrections followed.
- **CI has a bundle-size gate that the local gates do not run.** Checkpoint 21 passed locally and failed in CI: the five
  rebuilt pages took the total initial JavaScript 7 % over the 2026-10-19 baseline (allowance 5 %). The lead raised
  `docs/bundle-baseline.json` to the CI-measured total and released it with checkpoint 22. After adding pages, expect
  this; lazy-loading the /knowledge-hub concept map would win most of it back.
- **Bounded rounds converged.** With two full rounds, a verify-only closing round and a delta or regression check, all
  112 lessons, 26 components and 12 extras ended clean; two needed one closing pass (timescale-lab, /projects).

**Next order:** (1) the remaining components in batches of about six, each followed by its embed pass and a release;
(2) a fresh final 6b sweep over all 112 lessons: write it on the v2 pattern (read-only review per lesson and lens, then
fix and verify only what fails), never resume `wf_010d0167-550`; (3) the closure checks in `plan.md`. The S3 notes that
reviewers left on passing work are in `data/runs/*.json` under each review's findings, for the sweep to pick up.

**First steps on resume:** ask the owner for the week's line; confirm the session model and that every workflow script
you run names its worker models; request keep-awake; `git status` and confirm `main` = `curriculum-quality-program`.

## History: state at the 2026-11-05 cloud stop (superseded by the block above)

The cloud credits ran out on 2026-11-05 and the lead stopped every run. Nothing is running.

**Live / released** (PR #393 from `curriculum-quality-program-x1gwpt`, merged into `main` if the CI gate passed; see
the last line of this block):
- Checkpoint 15: DecisionLab (F2C, F2A) and SelfCheckBenchLab (F2E) embeds, with the components' S3 fixes.
- Checkpoint 16: 6a for I-SV-1 index, copying-and-cloning, constructors and parameterized-classes
  (`lessonsEnriched` in `progress.json` marks them `checkpoint-16`).

**Not released, saved for review-only local passes (do not re-author):**
1. `backup/wip-2026-11-05` (c04e515): 6a authored, review unfinished. I-SV-1 polymorphism-pitfalls (accuracy passed;
   pedagogy failed rounds 1 and 2, fix round 2 applied, round-3 review stopped) and all 7 I-SV-2A/2B pages (authored;
   round-1 reviews stopped, and constraint-blocks accuracy r1 failed). Their audits and the reviews that ran are in
   `data/6a-cloud-2026-11-05.json`. Resume: copy the 8 files from that branch into the tree, run a review-and-fix
   loop on them (the review and fix prompts of `visual-enrichment.js`, starting from the saved findings), then
   release with `checkpoint-release.sh`.
2. `components/finish-held` (cbaf90b on top of 4c0cfae): the 5 held components after round-1 fixes, all round-1
   reviews (`data/components-finish-cloud-r1-2026-11-05.json`), and round-2 fixes. Round 2 finished for
   expression-lab-extensions and packed-layout-explorer; it was stopped mid-edit for subroutine-lab and timescale-lab,
   and had not started for scheduler-model-v2. Resume as in "Finish pass" below, with the failed round-1 reviews'
   S1/S2 findings as the findings file. Run each component's tests first.

**Next local order:** (1) the two review-only passes above, (2) 6a for the rest of T2 (I-SV-3A onward), (3) the
next components batch, extras and the final 6b sweep, as below.

**Week-of-2026-11-09 resume, one line:** `git fetch origin && git checkout curriculum-quality-program &&
git merge --ff-only origin/main`, then tell Claude "read docs/curriculum-quality/workflows/RESTART.md and resume".

## The 2026-11-05 cloud-session handoff (detail)

**The 2026-11-02 block below is still accurate except where these two blocks update it.**

The owner ran one session in a Claude Code cloud container (paid from cloud-session credits, not the weekly plan)
and asked it to stop at a logical point and hand back to a local session.

**Released on branch `curriculum-quality-program-x1gwpt`** (pushed; PR into `main` opened for the owner to merge;
`main` was not touched from the cloud):
- Checkpoint 15: DecisionLab embedded in F2C flow-control (qualifiers, casex-vs-inside) and F2A operators
  (opcode-decoder); SelfCheckBenchLab embedded in F2E (step, plan matrix, debug, mutant matrix). The verified S3s
  from both components' last reviews are applied, and the F2C "a default matches every value" error is fixed.
  Every item passed accuracy, learning/navigation and render review (`wf_78dcdb3a-ce5`); S3 residue is in
  `data/embed-released-2026-11-05.json`. `progress.json` records the embeds under `embeds`.
- `checkpoint-release.sh` is portable: `MAIN` defaults to the repo root, `BRANCH` can be overridden, and
  `RELEASE_MODE=pr` stops after the branch push (no CI wait, no push to `main`).

**Finish pass for the 5 held components** (`wf_616ab530-a6a`, cloud) ran in a worktree built from `origin/main`
plus the 28 held files from `components/finish-held` (no other files from that branch). See "Cloud finish pass"
in the run log at the end of this block for how it ended: it was stopped after round 1 and nothing was released.
Rerun the finish pass locally as step 1 of "Order for the next resume" below says, starting from the round-1 files.
Use a worktree from `origin/main` and `git checkout origin/components/finish-held -- <the 28 files>` (list: the
`files` of the five ids in `data/components-backlog-2026-10-28.json`), not the branch itself, because the branch
predates checkpoints 13 to 15.

**Before the next local run:**
1. `git fetch origin && git checkout curriculum-quality-program && git merge --ff-only origin/curriculum-quality-program-x1gwpt`
   once the owner has merged the PR (or merge the branch locally), so local work starts from checkpoint 15.
2. Then follow "First steps on resume" below. Next work, in order: finish the held components (if the cloud run did
   not), then 6a for T2 starting with I-SV-1, the next components batch, the extras, and the final 6b sweep.

**Cloud environment notes** (only needed if another cloud session runs this program):
- Primary sources: the two IEEE PDFs in the repo root are Git LFS objects. A cloud session cannot fetch LFS through
  the git proxy, but `https://media.githubusercontent.com/media/rakeshnreddy/sv-uvm-guide/main/<file>.pdf` works.
  Convert with `pdftotext -layout` into a folder outside the repo, never commit the text. The Arm texts are not
  reachable from the cloud (developer.arm.com is blocked), so AMBA work must stay local.
- Verilator: apt has 5.020, which rejects covergroups and uvm-core. Build v5.052 from source (about 15 minutes on
  4 CPUs); with it, `compile-sv.mjs` matches the repo baseline (297 units, 260 compile, 37 known).
- The workflow scripts hard-code the Mac paths; the cloud session symlinked `<home>/...` and
  `~/.claude/projects/-Users-Rakesh-Projects-sv-uvm-guide/sources` to the container copies instead of editing them.
- A 4-CPU container runs only 2 agents at a time per workflow, so large batches belong on the Mac.
- Pushing needs the Claude GitHub App with write access to the repo; it failed with 403 until the owner reconnected it.

**Cloud finish pass (run log):** launched 2026-11-05 with `make-finish-held.py --rounds 3` (default) on all five ids.
The lead stopped it after round 1's five fixers and 7 of its reviews, to save cloud credits (a 4-CPU container runs 2
agents at a time; the pass needs about 80 agents). Nothing from it is released.
- The round-1 fixer edits are a WIP commit on top of `components/finish-held` (4c0cfae, "NOT reviewed"), still
  based on the old ba23a51, so never merge that branch.
- The 7 reviews that ran (all PackedLayoutExplorer: accuracy groups 1, 2 and 6 failed, groups 3 to 5 and learning
  passed) and every fixer's notes and data groups are in `data/components-finish-cloud-r1-2026-11-05.json`.
- **Resume locally:** build the worktree from `origin/main` (checkpoint 15 or later) plus the 28 held files checked
  out from `origin/components/finish-held` (now the round-1 versions). Write a findings file for
  `make-finish-held.py --findings` with, per id, the S1/S2 findings of the failed reviews above (PackedLayoutExplorer)
  and, for the other four ids, their open findings from `data/components-finish-open-2026-11-02.json` (round 1 fixed
  against these but was never reviewed, so the reviewers must check them again). Then run the finish pass as in step
  1 of "Order for the next resume". Run each component's own tests first.

**Cloud continuation (owner, 2026-11-05: "complete the cloud work till cloud credits are complete").** The session
kept going after the handoff above, with three workflows in parallel: the finish pass resumed (same run, from cache),
6a for I-SV-1 (5 lessons) and 6a for I-SV-2A and I-SV-2B (7 lessons). Each release adds a line below and updates
`progress.json`. Anything not listed below as released did not finish in the cloud: run it locally as planned
(the finish pass as above; 6a with `make-workflow-args.py 6a <module>`, which skips lessons already in
`lessonsEnriched`). Cloud work releases only to `curriculum-quality-program-x1gwpt` and PR #393.

## State at the 2026-11-02 pause

**Live state:** everything reviewed is released through checkpoint 14. Nothing is running. Claude paused at 74 % of the
weekly limit, against the owner's 75 % line.

**Done so far:**
- T1 visual enrichment is complete: all 19 T1 lessons are enriched and live. T2 to T4 have not started.
- 6 of 48 components are live: visual primitives, FirstBugHuntGame tally, ProceduralBlocksSimulator time-0, ScenarioSorter,
  DecisionLab and SelfCheckBenchLab. DecisionLab and SelfCheckBenchLab are registered but no lesson embeds them yet.

**Authors:** Claude only, by owner decision on 2026-11-02. Do not use Gemini Flash. Argon is out of credits, and only the
owner can say when it returns (see "What the Gemini trial showed" below).

**Not released, safe on `components/finish-held`:** 5 components, reviewed by data group. Never merge the branch as it is,
because the workflow was stopped while fixers for some of these were still running, so their files may hold a fix stopped
midway. Open findings from each component's last review round are in
`docs/curriculum-quality/data/components-finish-open-2026-11-02.json`.

| Component | Last review round | Passed that round | Open S1 | Open S2 |
|---|---|---|---|---|
| subroutine-lab | 2 (fix 3 stopped midway) | 4 of 5 | 1 | 1 |
| timescale-lab | 2 | 3 of 7 | 1 | 7 |
| expression-lab-extensions | 2 (fix 3 finished, not re-reviewed) | 0 of 4 | 1 | 5 |
| packed-layout-explorer | 2 (fix 3 stopped midway) | 1 of 6 | 5 | 5 |
| scheduler-model-v2 | 2 (stopped with 1 of its reviews back) | 1 of 1 | 0 so far | 0 so far |

Run `npx vitest` on each component's own tests first, because a stopped fixer can leave them failing.

**Work left, estimated in % of a weekly limit on Opus 5.5:**

| Work | Left | Cost |
|---|---|---|
| Lesson enrichment | 93 of 112 lessons, at the measured 0.9 % per lesson | ~85 % |
| Finish the held components, then embed the 2 unembedded ones | 5, plus lesson edits | ~8 % |
| Other planned components | 37 of 48 | ~65 % |
| Extras: hidden pages, coming-soon labs, M5 lab | 12 | ~20 % |
| Final review sweep, run fresh | All | ~35 % |
| Closure checks | All | ~5 % |
| **Total** | | **~220 %** |

The lesson figure is now measured: 6 lessons cost about 5 % on 2026-11-02. The component figure rose from 45 % because
finishing already-built components cost about 1.3 % each, and building new ones costs more. The other figures are judgement.

**First steps on resume:**
1. Ask the owner for this week's pause threshold, and whether Argon has credits again.
2. Confirm the session model is Opus 5.5, because a workflow keeps the model it launched with.
3. Request keep-awake (`session_idle`), and keep the lid open.
4. Run `git status`, and confirm `main` = `curriculum-quality-program`.

**Session-only files:** the scratchpad under `/private/tmp` can be cleared, and nothing needed lives only there. Recreate
the component worktree with `git worktree add <path> origin/components/finish-held` and link `node_modules` into it.

**Order for the next resume:**
1. **Finish the 5 components.** Generate the workflow with
   `make-finish-held.py --worktree W --findings docs/curriculum-quality/data/components-finish-open-2026-11-02.json --ids <ids> --out finish.js`,
   and run it with `Workflow({scriptPath})`. PackedLayoutExplorer imports `sv-expression-model.ts` additions, so release
   expression-lab-extensions first or together. Register, release, then move each id to `componentsBuilt` in `progress.json`.
   `time-slot-trace-presets` waits for scheduler-model-v2, and the helper holds it back until then.
2. **Embed the finished components** in T1 where the backlog planned them: DecisionLab (F2C flow-control, F2A operators) and
   SelfCheckBenchLab (F2E). Their S3 notes, including one on F2C flow-control wording, are under `released` in the
   findings file; re-check them while embedding.
3. **The next components batch**, then 6a for T2 to T4 plus `phase6a-extras.js` (args: `{"root": "<repo>", "sources": "<sources>"}`), starting with I-SV-1.
4. **A final 6b sweep, run fresh**, then the closure checks.

**Folders in args.** The Workflow scripts take their local folders from `args` and stop when one is missing. To print
root, sources and uvm, run this from the main checkout:
`python3 docs/curriculum-quality/workflows/make-workflow-args.py components 0 | python3 -c "import json,sys; d=json.load(sys.stdin); print(json.dumps({k: d[k] for k in ('root','sources','uvm')}))"`.
Below, `<repo>`, `<sources>` and `<uvm-core>` stand for those three values. Run the args builders
(`make-workflow-args.py`, `make-sweep-args.py`) and `integrate.sh` / `integrate-commit.sh` from the main checkout:
each treats the checkout it sits in as the main tree.

**What the Gemini trial showed (2026-11-02):**

| Author | First review, S2s per lesson | Fix rounds to clean | Outcome |
|---|---|---|---|
| Argon | 8 to 9 | 2 for F2E, 3 for F2B | Good quality, released. Credits ran out after 3.6M input and 0.55M output tokens |
| Flash | 15 to 21 | Did not converge in 2 rounds, and added new errors | Claude had to finish the lessons |
| Claude | Not comparable: the workflow fixes as it goes | Up to 3 | 0.9 % per lesson |

- Claude's review is most of the cost, so Argon saved about a quarter per lesson, not most of it.
- `gemini-lesson.py` and `make-gemini-review.py` stay in the repo for if Argon returns. `make-gemini-review.py --claude-fix`
  adds a Claude fixer.
- The driver works: isolated worktree, no shell for the model, checks run by the driver, every lesson through Claude's review.

**Launch a run** (each command prints the Workflow `args`):
- `python3 docs/curriculum-quality/workflows/make-workflow-args.py 6a <module> [<module> ...]`, for `visual-enrichment.js`.
- `python3 docs/curriculum-quality/workflows/make-workflow-args.py components 8`, for `visual-components.js`. It builds from
  the saved backlog and skips anything built or held on the backup branch.
- Release each batch with `checkpoint-release.sh`, and update `progress.json` after every release.

**Saved data** (`docs/curriculum-quality/data/`): `lesson-plans-2026-10-28.json` (112 lesson audits),
`components-backlog-2026-10-28.json` (48 ranked components with specs), `progress.json`, and the open findings above.

**Lessons from 2026-11-02:**
- **A Workers `success` check can be the branch preview.** The production build starts only after the push to `main`.
  `checkpoint-release.sh` handles this; a hand-run wait must filter on a completion time after that push.
- **A quoted `<Word>` in a prop string counts as a tag** in the curriculum coverage audit. `check-mdx` does not catch it.
- **Bash, not zsh, for command variables:** `$G args` with `G="python3 x.py"` fails under zsh.

**Lessons from this week:**
- **Check the model before a long run.** A workflow stays on the model it launched with, even after `/model`. On Fable
  the all-models window rose about 5 % per 10 minutes and the Fable window about 11 %; on Opus 5.5 about 1 % per 10
  minutes. To switch a running workflow: stop it and resume; finished agents replay from cache.
- **Resume without retyping arguments:** write a copy of the script with the arguments embedded. Prompts do not change,
  so the cache stays valid. Do not resume after reverting files, because cached authors do not re-apply their edits.
- **Keep the machine awake** (`request_keep_awake` with `session_idle`) before a long run. A sleep killed one fixer and
  stalled the rest for about 5 hours.
- **Check embeds against committed code.** Lesson authors can see unreleased component code in the shared tree.
- **zsh traps:** an unquoted `$VAR` holding several paths is not split, so a check can pass while testing nothing
  (use an array); and `$C:refs/...` is read as a path modifier (use `${C}:`).
- **Budget per 6a lesson on Opus 5.5:** about 1 % weekly. Three review rounds were not enough for any of these
  components, so expect a finish pass or per-data-group reviewers from the start.

**Primary sources** (private, never committed) are in `~/.claude/projects/-Users-Rakesh-Projects-sv-uvm-guide/sources/`:
the IEEE 1800-2023 and 1800.2-2020 texts, AMBA AHB/APB/AXI/AXIS, Accellera PSS 3.0 and 2.0 (`accellera_pss30.*`,
`accellera_pss20.txt`) and Arm CHI E.b (`arm_chi_eb.*`). The uvm-core 2020.3.1 tree is in
`<uvm-core>`, and Verilator 5.052 in `~/.local/verilator`.

**Weekly pause threshold:** the owner sets it at each resume. For the week of 2026-11-01 it was "work till 50% before
winding down". The pause procedure is below.

## Release cadence and pause procedure (owner, 2026-10-26)

The owner wants work visible on the live site before each week's usage limit, and a clean pause that resumes
seamlessly. Two scripts and two rules make that routine.

**Checkpoint release.** Run `SCR=<scratchpad> docs/curriculum-quality/workflows/checkpoint-release.sh <filelist> "<msg>"`.
- It copies the listed files into a clean worktree, regenerates the derived data, and runs the gates: flashcards,
  content, MDX render, tsc, lint, unit tests and `test:sv`.
- It commits there and moves the branch without touching the main tree, so agents that are still editing lose
  nothing.
- It pushes, waits for CI, and fast-forwards `main` only if CI passes. Cloudflare deploys `main`.

Release at each of these points:
- after each 6b round's fixes are checked (while the next round is still in its read-only critique);
- after the compile-fix pass;
- after the components track registers its components;
- after each 6a tier batch;
- at least once a day when reviewed work is waiting.

Only reviewed work is released. Work that has not been reviewed goes to a backup branch, never to `main`.

**Usage watch (owner, 2026-10-26: pause at 65 % of the weekly limit).** Read the plan limits (`get_usage`) at every
checkpoint and about every 10 minutes while workflows run. Begin the pause procedure at about 62 %, so the wind-down
(stopping, releasing, CI, deploy, notes) finishes by 65 %. Launch nothing large past 60 %.

**Pause procedure**, when the owner says pause or the usage watch fires (65 % weekly):
1. Launch nothing new.
2. For each running workflow, read its journal or agent files to see whether fixers or builders are mid-edit.
   - If only read-only agents (critics, skeptics, auditors, reviewers) are running, stop it with `TaskStop`.
   - Otherwise, let the edit agents in flight finish, then stop it.
3. Release every reviewed change with checkpoint-release.sh, and confirm the live site.
4. Push every change that has not been reviewed (for example a fixer that was killed before its check) to
   `backup/wip-<date>`. Then revert those files in the main tree, so the next release cannot pick them up by accident.
5. Update this file for each workflow: the run ID, its saved script, which phases finished, and the exact resume step.
   - In the same session, use `resumeFromRunId`.
   - In a new session, rerun the saved script. Finished fixes are already committed, so a new run starts with fresh
     critics.
6. Update the memory note, then report to the owner what is live, what is on the backup branch, and what resumes next.

## Where things stand

**Integrated and deployed** (branch `curriculum-quality-program`, last integration `1f15a3f0`): tiers 1 and 2;
T3 A-UVM-4A to A-UVM-9; the expert lessons E-CUST-1, E-PERF-1, E-DBG-1 (3 pages), E-INT-1, E-PSS-1, I-SV-8,
E-EMU-1 and E-UVM-ML-1; lab simple-dut-1 rebuilt for F2E (milestone M0); sitemap.xml and robots.txt.

**Authored but not yet reviewed.** The files are in the working tree, and the backup branch
`backup/curriculum-quality-wip` holds a snapshot (see the commit message there):
- **W5 AMBA, 15 groups:** L32a/b (B-AMBA-1, B-AMBA-2), N06 (new B-APB-1), L33a/b (B-AHB-1, B-AHB-2),
  L34 (B-AHB-3 and ahb-checker-lab), L35–L36 (B-AXI-1, B-AXI-2), L37a/b (B-AXI-3, B-AXI-4),
  L38a/b (B-AXI-5 and axi-deadlock-hunt-lab; B-AXI-6 and axi-scoreboard-lab), L39 (B-AMBA-F1 and the bridge lab),
  L40a/b (B-AMBA-F2, B-AMBA-F3).
- **W6, 6 groups:** L45b (E-PWR-1 and its lab), L47a (E-SOC-1 index and its two labs), L47b (E-SOC-1/pss),
  L47c (E-PYUVM-1), L48a (E-RISCV-1), L48b (E-AI-1).
- **G29, all 6 interview banks** in `content/interview-questions/`. Authors finished; most reviews never ran.

**Why everything above needs a fresh review.** In October two runs authored the same groups at once.
A resumed run was still active when a restart run was launched, so the files hold whichever author wrote last.
Reviews from either run do not reliably match the current text. Do **not** re-author.
Run the review-only pass below and integrate what passes.

**Partial lead work, in the backup branch only and unverified.** A visualizer-fix agent was cut off part-way:
- edited: `src/components/curriculum/interactives/visuals/PowerDomainVisualizer.tsx`,
  `src/components/visuals/TelemetryEventBusVisualizer.tsx`, `src/lib/power-sequence-model.ts`,
  `src/lib/uvm-report-model.ts` and their tests, with one-line edits in the I-SV-8 and E-DBG-1 index pages;
- started: an MDX render smoke test, `tests/curriculum/mdx-render-smoke.test.tsx`.

Finish or discard these before integrating; see "Lead follow-ups".

## Source texts (never commit them; they are copyrighted)

They live in `<claude-project>/sources/`:
- `t1_lrm_clean.txt`: IEEE 1800-2023
- `uvm_lrm.txt`: IEEE 1800.2-2020
- `ahb5.txt`: Arm IHI0033C
- `arm_ahb.txt`: IHI0033B.b
- `arm_axi.txt`: IHI0022E
- `arm_apb.txt`: IHI0024
- `arm_axis.txt`: IHI0051A

Each file is a few very long lines, so search it with Python. Every path in the scripts and args below already points there.

## Step-by-step restart

1. **Check the tree.** Run `git status`. If the unreviewed files are missing, restore them from the backup with:
   `git checkout backup/curriculum-quality-wip -- content docs src tests`.
2. **Never run two workflows on the same groups.** Before launching, check `/workflows` and make sure no earlier
   or resumed run is still active.
3. **Lesson review pass** (the 21 groups; each author step is skipped through `priorAuthor`):
   ask Claude to run the Workflow tool with `scriptPath: docs/curriculum-quality/workflows/curriculum-implementation.js`
   and `args` set to the JSON in `next-run-review-args.json` plus `"root": "<repo>"`. Each group gets accuracy, completeness and visuals reviews,
   then up to 3 fix rounds. To stay within usage, run it in two halves: the W5 groups first, then the W6 six.
4. **Interview-bank review pass:** run `docs/curriculum-quality/workflows/interview-banks.js` with `args: {"root": "<repo>", "sources": "<sources>", "reviewOnly": true}`.
5. **Integrate each group that comes back clean** in a clean worktree. Never generate or build in the main tree while agents run:
   ```bash
   SCR=<this session's scratchpad dir> bash docs/curriculum-quality/workflows/integrate.sh <file-list> --prep <prep.sh>
   SCR=<same> bash docs/curriculum-quality/workflows/integrate-commit.sh "<message>"
   ```
   `integrate.sh` regenerates the lab registry, curriculum data and search index, updates the generator snapshot,
   and runs the full test suite and tsc.
   - Run `npx next lint` and `npx next build` in the worktree before committing: every push deploys to Cloudflare.
   - Commit explicit paths only, with `--no-verify`.
   - **Checkpoint deploy:** Cloudflare Workers Builds deploys every push to `main` (fixed 2026-10-19, see
     docs/deploy/cloudflare.md). After a green integration, fast-forward `main`
     (`git push origin curriculum-quality-program:main`), then check the GitHub check "Workers Builds: sv-uvm-guide"
     on the commit and curl the live site. Fallback: the local `npm run cf:deploy` described in the runbook.
   - Load-related timeouts in `feature-gating`, `expert-index` and `tests/qa/*` pass when the file is run alone.
6. **Escalated groups:** read the `open` findings and fix them yourself or with a targeted agent, then integrate.
   `author-args-w5-w6.json` has the full author briefs, for any group that must be re-authored (add `"root": "<repo>"` to it as args).

## Lead follow-ups (do while or after the reviews run)

- **Visualizers (W6 lead requests):**
  - PowerDomainVisualizer `upfLines()`: the switch input supply must be the 0.8 V net (VDD_LV); then remove I-SV-8's caveat sentence.
  - TelemetryEventBusVisualizer Demote preset: `uvm_report_cb::add(<monitor>, catcher)` in connect_phase, plus a demoted count checked in check_phase.
  - `uvm-hang-model` set_drain_time label.
  - `curriculum-status.ts:141`: remove the stale E-DBG-1 note.
  - `pss-scenario-model.ts`: unsigned decimal, begin/end inside the SV templates, `test_fail()` in the C template, `p_sequencer.mem_sqr`, `bit[32]`, the verified PSS version; then trim E-PSS-1's "Four simplifications" note.
- **MDX render smoke test:** a page passed `check-mdx` but returned HTTP 500. Finish `tests/curriculum/mdx-render-smoke.test.tsx`,
  which compiles and evaluates every lesson with stub components.
- **Spine** (`curriculum-spine.md`): position lines for E-CUST-1, E-INT-1, E-EMU-1 and E-UVM-ML-1; §5.1 term "transaction-based acceleration (TBA)"
  (ban "TLA"); Appendix A gets the clauses verified by L32a, L46a and L46b; E-PERF-1 and E-DBG-1 now require I-UVM-1D; simple-dut-1 is now F2E-owned.
- **Checks when integrating W6/G29:**
  - E-SOC-1 must say no `#` delays, clock waits or DUT polling in the **host-side (HVL)** parts.
  - E-PYUVM-1 must not say "TLA".
  - Map the debug-bank ids `debug-staff-regression-triage` and `debug-methodology-first-steps` to E-DBG-1/effective-debug,
    and update `tests/lib/practice-links.test.ts:356-361`.
  - Point the sva bank items at the E-INT-1 anchors `#over-constraint-vacuity-and-sanity-covers` and `#expert-signing-off-a-hybrid-flow`.
  - The uvm bank item `uvm-senior-staff-methodology` must match E-EMU-1.
- **G29 lead requests:**
  - The `/interview-prep` RichText renders neither `**bold**` nor single-newline lists.
  - Allow the `debug` and `predict-output` categories in `tests/interview-questions/bank-schema.test.ts`.
  - Optionally add a `visual` field that links visualizers.
  - Add a content lint for known-wrong phrases ("analysis ports receive a copy", drain time as a "safety net", the old 1800.2 §3/§9.4 citations).
- **L32a (B-AMBA-1) open visual findings:**
  - The AHB-Lite ArchitectureDiagram renders garbled (labels overlap, 390 px is unreadable).
  - The SoC diagram's stream arrow is hidden by its label.
  - Pass `legend={false}` to both diagrams.
  - The INCR4 caption gives away the prediction's answer.
  - APB has no picture.

## Then: phase 6 closure (plan §5)

1. Run the curriculum-wide accuracy and completeness critics until two consecutive rounds find nothing new.
2. Walk the junior, practitioner and expert routes.
3. Run the full build, the 390 px and contrast sweeps, e2e and the bundle check.
4. Update `TASKS.md` and `SESSION_HANDOFF`.

Still waiting on the user:
- switching the Cloudflare build branch;
- approving a Verilator install, so that code and labs can be compiled.

## Run log

- 2026-10-18: started the W5 review-only pass (run `wf_e047c557-093`, 15 groups) and the G29 bank review pass
  (run `wf_31252013-f8d`, `reviewOnly`). The W6 half (6 groups) starts after W5 finishes. If a run is cut off,
  resume it with `resumeFromRunId` and the same script; do not start a second run over the same groups.
- 2026-10-18: G29 banks integrated (3f53f5a8): all six passed review; `/interview-prep` now renders bold, lists and
  tables. Lead fixes integrated (94dfc853): PowerDomain UPF, Telemetry Demote code, PSS generator, hang-model label,
  status note; `tests/curriculum/mdx-render-smoke.test.tsx` and `check-mdx --render` added; lesson `sources:` may
  carry `url`. UVM misconception lint added (00e55c4e). Spine update agent running.
- **Check when integrating L40a (B-AMBA-F2):** the AMBA bank reviewer found that `index.mdx` (~l.158) says a cache may
  drop a Shared copy silently. Only a clean line may be dropped silently, and only by a master without an external
  snoop filter (IHI0022E C1.2.3, C4.2, C4.3, C4.9.1 Evict); SharedDirty must be written back or passed on. The
  coherency checker (~l.437, 532-533) must treat dirty responsibility in transit as an owner. Optional: PrefetchTgt
  is never retried (IHI0050E.b 2.11).
- Still open: the E-RISCV-1 interview question (no bank has one; SoC bank suggested); follow-up answers field;
  `debug`/`predict-output` categories in `bank-schema.test.ts`; a `visual` field linking visualizers.
- 2026-10-18: W5 review-only pass (wf_e047c557-093) came back with all 15 groups clean; integrated as f8784b67
  (B-APB-1 now live). W6 review-only pass started (run `wf_7ee1b1aa-4df`, 6 groups). Two follow-up agents running:
  diagram kit (phone width, label geometry checks, legend, role=img) and AMBA models/spine (AW payload SVA,
  WaveDrom edge numbers, same-ID RAW preset, APB citation, quiz-objective sentence, spine B-AHB-3/B-AXI-4/App. A/B).
- 2026-10-18: W6 review-only pass: all 6 groups clean; a verified fix pass cleared 9 diagram findings and E-SOC-1's
  inverted co-emulation rule; integrated as 53c0b6fc. **Every lesson has now been reviewed.** Diagram fixes for 131
  findings (7424a5bc), kit and AMBA follow-ups (a14d0d07). Deployed 53c0b6fc to the live site (version 28c5eec5).
  Next: phase 6 closure (plan section 5).
- 2026-10-18: phase 6 closure sweep started: run `wf_010d0167-550` (script saved as
  `docs/curriculum-quality/workflows/phase6-closure-sweep.js`). Each round has 19 lesson groups × (accuracy,
  completeness/coherence) plus a curriculum-wide consistency critic. Every S1/S2 finding goes to 3 skeptics
  (source, misread, impact) and is kept only if at least 2 uphold it. One fixer per file, then an independent check.
  It loops until two dry rounds (cap 5). Files are edited in the main tree, so integrate its result in a clean worktree.
  If it is cut off, resume with `resumeFromRunId` and the same script path; do not start a second sweep.

## Phase 6 closure sweep: paused by the owner (2026-10-18)

The owner paused the sweep (run `wf_010d0167-550`) to resume later. It was stopped while its first six round-1 critics
(G01–G03, both lenses) were still reading. No agent had finished and no file had changed, so nothing is half-done
and the working tree was clean.

**To resume:**
- **Same Claude session:** `Workflow({scriptPath: "<session>/workflows/scripts/phase6-closure-sweep-wf_010d0167-550.js",
  resumeFromRunId: "wf_010d0167-550"})`. Finished agents replay from the cache. There were none, so it starts at round 1.
- **New session:** resume ids do not carry across sessions. Run `docs/curriculum-quality/workflows/phase6-closure-sweep.js`
  (identical to the paused script) with the Workflow tool's `scriptPath`, and `args: {"root": "<repo>", "sources": "<sources>"}`. Because nothing had finished, this is the
  same as continuing.
- **Before starting:** let the sweep be the only thing editing lesson MDX, decks and lab files, since its fixers edit them
  in the main tree. Integrate its fixes in a clean worktree. Deploy only from a clean tree.
- If it is stopped again after some agents have finished, resume it in the same session with `resumeFromRunId`. In a new
  session, rerun the script: its loop deduplicates findings per round, so a rerun re-reviews from the current, partly fixed
  content. First commit, or back up, any fixes already checked.

## Next phases, in order (owner, 2026-10-18)

1. **No-login mode:** finish design → implement → review, then push, deploy and fast-forward `main` (see plan §5 item 1).
2. **Phase 6a: visual enrichment.** Run `docs/curriculum-quality/workflows/visual-enrichment.js` with the Workflow tool's
   `scriptPath`, one tier per run: `args: {"root": "<repo>", "sources": "<sources>", "tiers": ["T1_Foundational"]}`, then T2_Intermediate, T3_Advanced and
   T4_Expert. Integrate each batch in a clean worktree (prep: none; the diagram known-issues list must stay empty) and
   deploy at the checkpoint. Its `newComponentRequests` output seeds a component-build workflow.
3. **Phase 6b:** resume the paused closure sweep (section above), so that it reviews the enriched lessons too.
4. **Closure checks:** plan §5 item 4.
- 2026-10-18: no-login design done (`docs/no-login/`). Implementation running: run `wf_d9f39553-dd9`, script saved as
  `docs/no-login/no-login-implement.js` (args: `{"root": "<repo>"}`). Its steps:
  1. **Revise:** turn the design and both critiques into final packages with disjoint file ownership.
  2. **Foundation:** build the shared pieces first.
  3. **Packages:** build the rest in parallel, each with two-lens reviews and fix rounds.
  4. **Integrate:** run the whole suite, tsc and lint, and fix cross-package breakage.
  5. **Verify:** do an anonymous-visitor walkthrough.

  It edits src/ and tests/ in the main tree; integrate its result in a clean worktree, test in the browser, deploy, then
  fast-forward `main`. Do not run the visual enrichment or closure sweep while it runs.
- 2026-10-19: no-login mode integrated (f13e357d), verified (4317 tests, tsc, lint, production and analyzer builds,
  prerender check, browser walkthrough) and deployed (version e10696e2). `main` was fast-forwarded to the branch (691c7bd7),
  which also merged PR #392 (its one extra commit was superseded). **Next: phase 6a, visual enrichment**, then resume
  the 6b closure sweep. Follow-ups:
  - self-host Monaco instead of loading it from jsDelivr (the privacy policy now discloses the CDN);
  - add a theme control to the phone menu;
  - remove or replace the knowledge-graph placeholder behind the opt-in ConceptLink;
  - when accounts return: navbar overflow at 768 px, and the `POST /api/me/import` route (SERVER_SYNC_READY).
- 2026-10-25: the owner asked to resume the paused work. Phase 6b closure sweep resumed: same run `wf_010d0167-550`
  (task `wu1b1igge`), same script. No agent had finished before the pause, so it starts at round 1. 6a visual enrichment
  stays planned for afterwards. Its fixers edit lesson files in the main tree, so run nothing else on lessons until it
  ends. Then integrate in a clean worktree and fast-forward `main` to deploy.
- 2026-10-25: the owner approved Verilator, and adding the hidden pages and missing labs to 6a. The extras workflow is
  saved as `docs/curriculum-quality/workflows/phase6a-extras.js` (run it after the 6b sweep, with or after
  visual-enrichment.js; args: `{"root": "<repo>", "sources": "<sources>"}`, plus `"only"` when needed). Verilator via Homebrew is blocked: /opt/homebrew is owned by macOS user "chaitra". Options: the
  owner runs `brew install verilator` from that account, or a no-admin build into ~/.local (autoconf 2.72, bison 3.8.2,
  verilator 5.052 from source).
- 2026-10-25: CI enabled on every push to `curriculum-quality-program` (6df00f99; docs-only pushes skipped). It runs the
  full quality gates, including the Verilator 5.050 + uvm-core 2020.3.1 compile of lab solutions and Playwright. The first
  run is 40181660082. Homebrew is now owned by Rakesh with group `admin`. The Verilator install waits on the owner
  updating the Command Line Tools for Xcode 27 (`softwareupdate`); then `brew install --build-from-source` for m4,
  autoconf, automake, flex, help2man and verilator.
- 2026-10-25: Verilator 5.052 is installed in `~/.local/verilator` (`/opt/homebrew/bin/verilator` links to it). It was
  built from source with GNU flex 2.6.4 (a Homebrew keg). Its `src/flexfix` macOS rewrite of `int` to `size_t` was turned
  off, because the GNU FlexLexer.h declares `int`. uvm-core 2020.3.1 is at `<uvm-core>`
  (use it as UVM_HOME). `npm run test:sv` (f7d139fa) compiles 309 units: 241 lesson units and 68 lab units
  (`content/curriculum/labs/compile-units.json`). 237 compile; the 72 that fail (8 of them mixed time scales, IEEE 1800-2023 3.14.2.3) are listed under "known" in
  `scripts/sv-compile.config.json`. CI pulls verilator v5.052 too.
  - Two CI fixes are also in: the whole-curriculum tests yield between lessons (04a6269b), and validate:content accepts
    `url` on lesson sources.
  - **Next, after the 6b sweep integrates and before 6a: the compile fix pass.**
    1. Run `UVM_HOME=<uvm-core> node scripts/compile-sv.mjs --report <scratch>/sv-report.json`.
    2. Then `node docs/curriculum-quality/workflows/compile-fix-args.mjs <scratch>/sv-report.json > <scratch>/args.json`
       (it prints `{root, sources, uvm, scratch, groups}`; set UVM_HOME=<uvm-core> if uvm-core is elsewhere).
    3. Run `docs/curriculum-quality/workflows/compile-fix.js` with the Workflow tool's `scriptPath` and those args.
    4. Update the "known" list from its report: remove fixed units, and replace each to-verify reason with the verdict.
    5. Run `npm run test:sv`, then integrate.
- 2026-10-25: CI is green end to end for the first time: run 40190482658 on a0d04db3, including both Playwright
  suites. Fixes on the way:
  - e2e: `followLink` and `clickUntil` in `tests/e2e/utils/navigation.ts` retry clicks that are lost on long lesson
    pages, and the B-AXI-2 search test uses the renamed heading.
  - `requireSession` retries the user upsert once on P2002. Concurrent first requests raced to create the row.

  The 6b sweep stopped at the session limit: 109 agents failed, including 17 round-1 fixers, most checks, and every
  round-2 and round-3 critic. Its "two dry rounds" were not real. It was resumed with `resumeFromRunId` (task
  `wno3tqlqk`); cached agents replay and the failed ones rerun. Round 1 had already edited 12 files in the tree.
- 2026-10-25: The 6b sweep was resumed again (task `w0cd0g5b8`) after an expired login token failed every round-2
  and round-3 critic. Round 1 is fully done: 27 lessons, 7 lab files, 3 decks and the UVM interview bank are edited
  in the tree, not yet integrated.
- 2026-10-25: The owner asked whether the flow adds 2D/3D and interactive visualizations. It did not yet: 6a only
  embeds existing components. `visual-components.js` (run `wf_d75ad03e-524`, task `wfbmi7tpo`) now audits all 112
  lessons, builds the backlog, builds and reviews each new interactive, and registers them. It edits only `src/` and
  `tests/` (plus the two registry files), so it runs alongside 6b. Save its `lessonPlans` output for the 6a author
  step.

## Weekly pause, 2026-10-26 (owner: "at 65 % weekly limit we will pause this week's work")

The pause started at 61 % of the weekly limit, because two parallel workflows were spending about 6 % per 40 minutes. At the time of stopping, both workflows had only read-only agents running, so no edit was cut off.

**Live (`main` = 648bd15b, production build 7885a3e9 succeeded):** everything below has passed CI and is deployed.
- This session's engineering work, in 5f10ccf8:
  - the Verilator compile check (`npm run test:sv`);
  - e2e fixes and the `followLink`/`clickUntil` helpers;
  - the `requireSession` P2002 retry;
  - checkpoint-release.sh.
- 6b closure sweep, round 1 fixes (cd4aa4e2).
- 6b closure sweep, round 2 fixes (648bd15b). Every file passed its independent check or was repaired after one.
  Spot check: the live A-UVM-8 scoreboard declares `int unsigned n_match, n_mismatch;`.

Preview builds (fixed 2026-10-26, with the owner's approval). Every push to a non-`main` branch builds that
branch's own Cloudflare **Preview**, a separate Worker named after the branch, at
`https://<branch>-sv-uvm-guide.rakesh-n99.workers.dev`. Its deploy command is now
`npx opennextjs-cloudflare populateCache local && npx wrangler preview`.
- `wrangler preview` (open beta) needs a `previews` block in `wrangler.jsonc`. That block was missing, so every preview
  build failed after a good build.
- The `populateCache local` step copies the prerendered pages into the static assets, as `opennextjs-cloudflare deploy`
  does. Without it, the preview answered 404 for lessons and 500 for `/curriculum`.
- Now `wrangler.jsonc` has `previews.vars` (APP_URL and NEXTAUTH_URL, both the production origin).
- The build settings ("Previews Base" and the existing `curriculum-quality-program` Preview) carry the production
  build variables: NODE_VERSION=22, SKIP_DEPENDENCY_INSTALL=1, NEXT_TELEMETRY_DISABLED=1, APP_URL.
- Do not use `npx opennextjs-cloudflare upload` there. It uploads a version to `sv-uvm-guide` itself, and Wrangler
  rejects that from a Preview build ("name ... must match the name of your Worker").
- Previews have no NEXTAUTH_SECRET. Lesson pages work, but `/api/auth/*` would throw. No-login mode does not call it.

Production (`main`) still deploys with `npx opennextjs-cloudflare deploy`. checkpoint-release.sh checks only the
production build.

The working tree is clean except for `.claude/`. There is no unreviewed work, so no backup branch was needed.

**Resume next week, in this order.** Release with checkpoint-release.sh after each step. Pause at 65 % weekly; start
the wind-down at about 62 %.
1. **Finish 6b.** The run `wf_010d0167-550` (script `phase6-closure-sweep.js`) was stopped during round 3's read-only
   critique.
   - In this same session, resume it with `resumeFromRunId`: rounds 1 and 2 replay from cache, and round 3 runs live.
   - In a new session, rerun the saved script fresh, with `args: {"root": "<repo>", "sources": "<sources>"}`. Its critics start at round 1 with no "seen" list, but rounds 1 and
     2 are fixed, so they look for what remains. It stops after two rounds with no new confirmed finding (at most 5).
2. **Compile-fix pass.** Follow the 2026-10-25 entry above. There are 60 known compile failures, minus any that 6b
   fixed (`npm run test:sv` lists them).
3. **Interactive components.** The run `wf_d75ad03e-524` (script `visual-components.js`) was stopped during the
   lesson audit, with 70 of 112 audits done.
   - In this same session, resume it with `resumeFromRunId`.
   - In a new session, run `docs/curriculum-quality/workflows/visual-components.js` with
     `args = {"root": "<repo>", "sources": "<sources>", "uvm": "<uvm-core>", "lessons": <visual-components-args.json>}`
     (the 112 lessons). Its audits run again.
   - Then save the `lessonPlans` output for step 4.
4. **Phase 6a.** Run visual-enrichment.js per tier (args: `{"root": "<repo>", "sources": "<sources>", "tiers": [...]}`), embedding the new components and adding the static visuals from
   the lesson plans. Run phase6a-extras.js (args: `{"root": "<repo>", "sources": "<sources>"}`) for the hidden pages and labs. Release after each tier.
5. **Closure checks** (plan §5 item 4).

## Weekly pause, 2026-10-27 (owner: "work till 75% weekly usage")

The pause started at 71 % weekly. Both workflows were stopped while only read-only agents were running, so no edit was cut off.

**Burn rates measured this week:**
- Two workflows in parallel used about 3 % weekly per 10 minutes.
- One workflow alone used about 1 % per 9 minutes.

Plan next week's runs for that, and run one workflow at a time when the budget is tight.

**Released:**
- `main` = the pause checkpoint. It carries the two checked round-2 wording fixes (F4C and I-SV-3B), the
  `previews` block, and `staticPageGenerationTimeout: 300`.
- That timeout fixes failed production build ea57fd7b. There, `/curriculum/expert-index` passed the 60 s
  per-page limit on a slow Cloudflare builder.

**Resume next week, in this order:**
1. **6b sweep, round 3 onward** (run `wf_010d0167-550`).
   - The session copy of the script has `MAX_ROUNDS = 3`. Raise it to 5 first. Then resume with `resumeFromRunId`:
     rounds 1 and 2 and the finished round-3 critics replay from cache.
   - In a new session, rerun `docs/curriculum-quality/workflows/phase6-closure-sweep.js` (MAX_ROUNDS 5) fresh, with
     `args: {"root": "<repo>", "sources": "<sources>"}`.
2. **Interactive components** (run `wf_d75ad03e-524`). It was stopped after 76 of 112 lesson audits, all cached.
   - Resume it with `resumeFromRunId` and `args = visual-components-args.json`.
   - The session copy builds only the top 8 components (`BUILD_CAP = 8`); raise the cap if the budget allows. The
     docs copy `visual-components.js` has no cap.
   - Start it only after 6b, or alone, because of the burn rate.
3. Compile-fix pass, then phase 6a, then closure checks. These are unchanged from the 2026-10-26 pause notes.

## Weekly pause, 2026-10-27, second session (owner: "work till 80% usage")

The owner restarted at 72 % weekly with a new limit of 80 %. This session ran the compile-fix pass, which was
step 3 of the earlier order and the work most likely to finish and deploy within the budget, then used the rest
of the budget on read-only lesson audits.

**Released** (both passed CI and were deployed; `main` = `04627c0c`, production build succeeded):
- **Checkpoint 1, `9f66e67a`: compile-fix pass on 24 failing units in 13 groups.** Each unit had one fixer, then
  an independent check.
  - I-UVM-2B: the scoreboard counter `matches` was a reserved keyword; it is now `n_match`/`n_mismatch`. The
    printed text is unchanged.
  - I-UVM-2B and A-UVM-4A: mixed time scales fixed by adding `timeunit`/`timeprecision` to the package.
  - B-AHB-3 and I-SV-6: multi-file benches now tag every file (`// compile: ahb_if.sv (file 1 of 6)` and so on).
  - The arbiter lab RTL now compiles with a sized round-robin index. That was a compile fix only; the pointer logic
    is still wrong (see the hidden bugs below). Both lab1_reference_model files gained their missing `endmodule`.
- **Checkpoint 2, `04627c0c`: limitation probe pass over the other 25 units.** It found that every one is legal
  IEEE 1800-2023 code that Verilator 5.052 rejects or crashes on. Each `known` entry in
  `scripts/sv-compile.config.json` now cites the LRM clause and gives the probe result: the construct, worked
  around in a copy, lints clean. The F2A index and operators-and-expressions "Run it" notes said the bench runs
  on Verilator with only its `x` checks failing. Verilator rejects both files at compile time, and the notes now
  say so.

**Compile check now:** 260 of 297 units compile (it was 254 of 307 before the pass; stale units are gone).
There are 37 known failures:
- 36 are Verilator limitations, each with its LRM clause. The main groups are:
  - coverpoint and cross member access, `cg.cp.get_inst_coverage()` (§19.8): 8 lesson units and 2 lab units;
  - `randomize(null)` (§18.11.1);
  - program blocks nested in modules (§24.3);
  - a 4-state right operand of `==?` or `inside` (§11.4.6, §11.4.13);
  - `$past` with gating (§16.9.3);
  - timing controls in DPI-exported tasks (§35.5.1.5);
  - clocking blocks reached through a modport (§25.5.5);
  - several internal errors (crashes).
- 1 is a harness case: the I-SV-6 kata solution uses a module from its Given block.

A unit in this list is not a content bug, and there is nothing left for a compile-fix pass to do. Revisit it only
when Verilator is upgraded (`--prune-known` lists any that start to compile).

**Hidden bugs recorded for phase 6a (not fixed; behaviour, not compile):**
- `content/curriculum/labs/common/rtl/arbiter.sv` ROUND_ROBIN: `last_gnt <= gnt` stores the one-hot grant, and
  `$clog2(N)'(last_gnt)` keeps its low bits instead of encoding it. With N = 4, grant `0100` gives a start offset
  of 0, not 2. Encode the one-hot grant (or keep a binary pointer), and start the search one past the last winner.
- `labs/arbiter/lab1_simple_tb/test_arbiter.sv` leaves `ARBITRATION_SCHEME` at its default, `"FIXED_PRIORITY"`, but
  `lab.json` says "Verify a synchronous round-robin arbiter". Make them agree, after the RTL fix.
- `labs/ahb_checker/lab1_monitor_checker` starters: the monitor instance in `tb_top` ships commented out, as a
  learner TODO, so `ahb_monitor` becomes a second top-level module with an unconnected interface port (§23.3.3.4).
  Verilator only warns. README Part 1 step 3 tells the learner to uncomment it, so leave it unless 6a changes the
  lab flow.

**Flaky account-mode e2e test: fix it first next week.** `tests/e2e/navigation.spec.ts:329`, "opens the account
and notification menus for a signed-in learner", failed in CI attempts 1 and 2 on `04627c0c`. Attempt 3 passed
and released the checkpoint. The same code passed twice on `9f66e67a`, on 10-27 and again at the pause. The
diff between the two is content only (two MDX prose lines and the compile config), so this is a flaky test, not
a regression. A flaky gate can hold back any release, so fix it before the next one.
- The snapshot from the failure (CI artifact `test-results`) shows the open account panel with "Not signed in" and a
  "Sign in" link. The session came back unauthenticated; it was not still loading, so a longer timeout will not help.
- The other signed-in tests in the same run passed. Those sign in before their first page load. This test's
  `beforeEach` loads `/curriculum` first, then it calls `authenticateTestLearner(page)` and `page.reload()`.
- Likely cause: on the cold `next dev` server, the client's first `/api/auth/session` request after the reload
  fails or races the on-demand route compile, and NextAuth then settles on unauthenticated. The other suspects
  are a stale status kept across the reload (`useSessionAccountSession` in `src/lib/persistence/target.ts`) and
  the sign-in cookie not reaching the page (`tests/fixtures/auth.ts`).
- Fix: sign in before the first `goto`, as the passing tests do. Alternatively, wait for a 200 from
  `/api/auth/session` after the reload, then assert "Sign out". Run the spec about 10 times in accounts mode
  (`--repeat-each`) to confirm the fix.
- Production runs in no-login mode (accounts off), so the live site is not affected.

**Interactive components (run `wf_d75ad03e-524`).** This session resumed it for its read-only lesson audits only.
The session copy of the script gained `STOP_AFTER_AUDITS = true`, which returns right after the Audit phase. It
was stopped at 78 % weekly, with 98 of 112 audits cached and 14 left. No build agent ran, and no file was edited.

**Usage this session:** 72 % → 78 %.
- Compile-fix pass (13 groups, 35 agents): about 2 %.
- Probe pass (17 groups, 35 agents): about 1.5 %.
- 22 lesson audits: about 2 %, roughly 1 % per 10 minutes.

**Order changed (owner, 2026-10-28): defer the 6b sweep until after 6a.** This goes back to the owner's
2026-10-18 order. 6a adds new text and visuals to every lesson, and those need the same review. One sweep after 6a
covers old and new together; sweeping now as well would pay for the critics twice. The two finished rounds are
not wasted, because 6a adds content and removes none.
- Rounds 1 and 2: about 100 file fixes. Raw S1 findings fell from 9 to 7, and the skeptics confirmed 91 % of
  findings in round 1 but 57 % in round 2.
- The 7 round-3 critics that finished cover only T1 and raised no S1. They raised 4 S2 findings, which no skeptic
  has checked yet. Check each by hand before fixing; it is quick, and 6a then does not build on them:
  - `content/curriculum/T1_Foundational/F1B_The_Verification_Mindset/index.mdx:897`: the cnt4 kata solution pairs
    the Wrap row with the mutant "Wraps at 14", which reportedly does not satisfy "only that row's check would
    catch".
  - `content/interview-questions/systemverilog.json:1134`: the `sv-functional-vs-code-coverage` answer says
    coverage metrics are tool-defined, not defined by IEEE 1800, which contradicts F1B (§40.2.1).
  - `content/interview-questions/systemverilog.json:112`: the `sv-equality-operators-x` rubric grades as weak the
    `===` X check that the mapped lessons teach.
  - `content/curriculum/labs/simple_dut/README.md:155`: the Step 7 table gives the all-tests BUG=2 run a single
    result, which reportedly does not match what lab.json Step 7 asks the learner to compare.
- **Do not resume `wf_010d0167-550` after 6a.** Its cache keys hash the prompts, which name files but not their
  contents, so a resume would replay critic results for the pre-6a text. Run
  `docs/curriculum-quality/workflows/phase6-closure-sweep.js` fresh, with MAX_ROUNDS 5 and
  `args: {"root": "<repo>", "sources": "<sources>"}`.

**Resume next week, in this order.** Pause at the owner's threshold, and start the wind-down about 3 % before it.
0. **Fix the flaky account-mode test above**, so that releases stop depending on reruns. Then check the 4 S2
   findings above by hand.
1. **Interactive components** (run `wf_d75ad03e-524`, args `visual-components-args.json`). It edits only `src/`,
   `tests/` and `docs/visual-learning/`, never lessons.
   - In this session's copy, set `STOP_AFTER_AUDITS = false`, then resume. The catalog and 98 audits replay, and 14
     audits run live. Then come the Backlog phase, Build (`BUILD_CAP = 8`; raise it if the budget allows), Review
     and Integrate.
   - In a new session, run `docs/curriculum-quality/workflows/visual-components.js` with
     `args = {"root": "<repo>", "sources": "<sources>", "uvm": "<uvm-core>", "lessons": <visual-components-args.json>}`. It has no stop flag and no cap,
     and all its audits run again.
2. **Phase 6a.** Run visual-enrichment.js per tier and phase6a-extras.js, each with `"root": "<repo>"` and `"sources": "<sources>"` in its args. Include the arbiter and lab fixes listed
   above. Release after each tier.
3. **Phase 6b: final closure sweep** over the enriched lessons. Run it fresh (see above), with MAX_ROUNDS 5.
4. **Closure checks** (plan §5 item 4).

The compile-fix pass is finished; it no longer appears in the order.

## Weekly pause, 2026-10-28 (owner: "resume and work till 90% usage for steps 1-3")

Usage 78 % → about 87 %. Steps 1 and 2 of the order above are done; step 3 (6a) has started (F1B done).

**Released** (each passed CI and was deployed; `main` = see the last checkpoint below):
- **Checkpoint 3, `199b5185`: flaky test fixed and four review findings corrected.**
  - `tests/fixtures/auth.ts` now confirms the session after test sign-in, and retries.
    - Root cause: NextAuth answers a CSRF mismatch on a credentials sign-in with 200 and
      `{url: ".../signin?csrf=true"}`, which the old fixture accepted.
    - A page opened before sign-in (a `beforeEach` `goto`) can have an `/api/auth/*` request in flight with no
      CSRF cookie; its response sets a new cookie, and the posted token no longer matches.
    - The first CI run after the fix passed, account mode included.
  - F1B cnt4 kata: Increment covers 0–14, the Wrap row's mutant is "Saturates: holds at 15", and a paragraph
    explains that a wraps-at-14 mutant is the Increment row's catch.
  - Interview bank:
    - IEEE 1800-2023 §40.2.2 defines statement, toggle, FSM and assertion coverage, so they are not tool-defined.
    - `!==` against a known expected value does flag X (§11.4.5).
  - simple_dut README: the BUG=2 all-tests totals depend on process order on one edge (§4.7). Checked by hand:
    `smoke` and `corners` never hit the race; `gaps` hits it, but its totals cannot change.
- **Checkpoint 4, `235f8641`: round-robin arbiter fixed.**
  - The arbiter now stores the winner's index and searches from one past it.
  - `test_arbiter.sv` selects ROUND_ROBIN and checks rotation, wrap and alternation. It passes 7 of 7 in
    Verilator 5.052, and it fails at 30 ns on the old RTL.
- **Checkpoint 5, `79a0ab01`: three interactive components from the components track** (run `wf_d75ad03e-524`).
  Each is clean on both lenses.
  - **visual-system primitives:** OutcomeGroups, ReorderList, MutationMatrix and BitStrip. They are not MDX tags;
    other components import them from `src/components/visual-system`.
  - **FirstBugHuntGame:** a vacuous success is neither a pass nor a failure (§16.14.8). The game adds a tally,
    and the AHB model's note uses the same wording. On the live F1B page the game renders, and "passes
    vacuously" no longer appears.
  - **ProceduralBlocksSimulator:** time-zero scenarios (`time0-reset`, `comb-vs-star`, `time0-race`,
    `decl-init-ready`, `initialVariant`), with a new `src/lib/sv-event-control-model.ts`.
  - The integrator ran the component, lib and render suites: 3296 tests passed; tsc and lint are clean.

**Not released: ScenarioSorter, escalated.** Its three review rounds each found a new S1 in the deck feedback.
It is on branch `backup/wip-2026-10-28-scenario-sorter` (`d173bb49`) and was removed from the main tree.
- Open at the stop:
  - **S1** `scenario-sorter-decks.ts:847`: the covergroup tile's uvm-core feedback says uvm-core uses
    covergroups. It declares none: a grep of uvm-core 2020.3.1 finds no `covergroup`.
  - **S3** `:442`: the summary promises "why the others do not". The reveal shows only the learner's pick and the
    best choice.
  - **S3** `:1159`: "How many keys does new() create?" reads as a question about the default, which is 0.
  - **S3** `:1782`: `withBins()` does not filter the follow-up options.
- Next: check out the branch, fix these, then run a fresh two-lens review before it goes anywhere near `main`.
  Its `PacketSorterGame.tsx` change also changes the live F2B game, so review that too.

**Components backlog** (in the final result of `wf_d75ad03e-524`):
- 48 components were ranked; 4 were built this week (`BUILD_CAP = 4` in the session copy) and 29 are deferred
  with reasons.
- The final backlog flags that the F3C audit input was cut off. Rerun that one audit before building for F3C.
- The full result (backlog, results, integration) is saved in the session scratchpad as `components-result.json`,
  with `lesson-plans.json` (all 112 lesson audits). These are session files, not committed. In a new session,
  rerun `visual-components.js`; its audits run again.
- To build the next batch in this session: raise `BUILD_CAP` (for example to 8) and resume `wf_d75ad03e-524`. The
  catalog, audits, backlog and the four finished builds replay from cache, and only new builds run.

**6a started on F1B** (run `wf_db5144d5-6ef`, `visual-enrichment.js` with `args.modules = ['F1B_The_Verification_Mindset']`).
- `visual-enrichment.js` now takes an optional `args.extraContext`. The lead used it to pass the new components'
  status, "do not embed ScenarioSorter", and the components track's audit of the lesson.
- F1B outcome: **clean** after three rounds. Accuracy passed in round 1. The learning lens caught two real
  problems: an 899-character caption, and the rule "zero nonvacuous successes means a check never ran", which is
  false because a failing check has none either.
  - The run made 16 additions: the six questions as predict-then-check; the four silent failures as a card grid; a
    `|->`/`|=>`/`disable iff` timing diagram; a predict-then-check on X; a bug-hunt step 4 for the tally; a hunt
    debrief table recomputed from `counter-bug-model`; and timing diagrams for the load-priority bug, the two-hot
    state and the WRAP_AT(6) mutant.
  - It also added: a code versus functional coverage table; `$onehot` and vacuity truth tables; an
    assert/assume/cover/restrict table; and a VisualRecap.
  - The lead also fixed "passes vacuously" in the cnt4 kata paragraph. This was the lead's own wording from
    checkpoint 3.
  - F1B was released as checkpoint 6, together with these notes. Usage at the pause was about 87 %.
  - The run asked for two new components: BenchMutationLab (high value) and MethodBudgetExplorer. Add them to
    the backlog.

**Resume next week, in this order:**
1. Finish 6a on T1, in small module batches. Include the components track's lesson plans in `extraContext`,
   and never embed a component that is not on `main`.
2. Fix and re-review the ScenarioSorter branch; build the next components batch (raise `BUILD_CAP`).
3. Phase 6a for T2–T4, plus `phase6a-extras.js` (hidden pages, coming-soon labs; the arbiter RTL is now fixed), each with `"root": "<repo>"` and `"sources": "<sources>"` in its args.
4. Final 6b sweep, run fresh, then closure checks.

**Burn rates this session:**
- Component builds: about 1 % weekly per 10 minutes with 4 builders.
- Single-agent backlog phases: about 0.3 % each, but 20–30 minutes each.

**Addendum, after checkpoint 6 (`d8c282a9`, live).** F1B cost only about 1 %, so 6a on F2C was started (run
`wf_a6a9e9ea-42c`, with the time-0 presets `time0-reset` and `comb-vs-star` in `extraContext`). The lead stopped
it at 88 % weekly, to stay under the owner's 90 %.
- `index.mdx` was authored (14 additions). Its round-1 review failed one lens with an S2 at line 368: the
  always_comb / always_latch / always_ff row of the new "Blocks and processes at a glance" table.
- The `flow-control.mdx` author was stopped mid-edit.
- Both drafts are on `backup/wip-2026-10-28-f2c-6a` (`bd809b05`), for reference only, and the main tree was
  reverted. Next week, rerun 6a on F2C from `main` with the same `extraContext`; do not merge the branch.
- Final usage this session: 88 % weekly. Nothing is running, and the working tree is clean apart from `.claude/`.

**Finished on the owner's request ("let's finish this and put it on live site"), 2026-10-28, run `wf_6ea29fba-343`.**
- **ScenarioSorter is clean** after 2 rounds. Six accuracy reviewers each checked one deck group card by card, and
  every reviewer listed the cards and clauses it checked. A learning/UX reviewer covered the rest.
  - Round 1 found 5 serious accuracy issues, in verification-methods, sv-features and ipc-tools, and 4 UX issues:
    answer-by-streak card orders, a correct option always listed first, and a malformed partial-credit line.
  - The fixer resolved all of them; round 2 passed every scope.
  - It is registered as an MDX interactive and embedded in F1B (`deck="verification-methods"`, end of "How the
    methods combine"). F2B's PacketSorterGame now wraps the containers deck.
  - `tests/lib/scenario-sorter-decks.test.ts` pins the embed list. Each later lesson that embeds a deck (F1C, F2D,
    F2E, F2B) must add its entry there.
  - Open S3s from the in-context check, for 6a:
    - the mixed-traffic card needs its own emulation feedback;
    - the async-fifo card is graded on a CDC fact F1B never teaches;
    - the no-starvation card versus the taxonomy row at F1B:699;
    - the boot-os card repeats the methods tour's question.
- **F2C is clean** on both lessons (index: 16 additions; flow-control: 18). The time-0 ProceduralBlocksSimulator
  presets are now embedded.
- Both were released together as checkpoint 7. The superseded backup branches
  `backup/wip-2026-10-28-scenario-sorter` and `backup/wip-2026-10-28-f2c-6a` were deleted in the housekeeping.
- Final usage: about 92 % weekly. Next week's order is unchanged, except that F1B, F2C and the ScenarioSorter
  are done.
