# Resume prompt

The one prompt for starting a week of work on this project. Paste everything below the line into a new session,
after the usage reset, with Opus picked in the model menu. It replaces every earlier resume prompt. The session
that ends a week updates the dated facts in it (commits, branch heads, the order of work) before it archives
itself; the structure stays.

Current for the week that starts at the reset on 2026-12-13 05:00 UTC (2026-12-12 21:00 Pacific).

Facts after checkpoint 45 (2026-12-11):
- Usage: on 2026-12-09 the owner lifted the stop line for the rest of that week's Claude allowance (no paid extra
  usage). The meters read 95% all-models and 100% Fable after figures batch 4 (the session went on with Opus). Ask the owner for the line of
  the new week. Cloud sessions and the owner's other projects draw on the same limit.
- Checkpoint 40 (the commit titled 'Checkpoint 40') is live: focal parts named in 26 kit diagrams of 23 Tier 2 to
  Tier 4 lessons (91 lessons judged), container-overlap tests for every diagram component, three gate and tool
  follow-ups, and local folders taken out of the workflow scripts. Before it, checkpoint 39 (`eeaa782c`). Details
  are in the Start here block of `RESTART.md`.
- Checkpoint 45 is live: figures batch 6 closed and fully released (`TimescaleLab` and the closing stage's rulings
  T5 to T16; `cloud/batch-6.md`, "Lead's decision on the closing stage", rulings U1 to U11). A small follow-up (U2,
  U3, U4, U7, U8, U9) waits. Usage on 2026-12-11: 76% all-models and 61% Fable after the closing stage.
- Checkpoint 44 is live: figures batch 6 in part, `LoopTracer`, `DeferredReportVisualizer`, `SelfCheckBenchLab`, and
  `RunEndingExplorer` with the shared `SchedulerLoopView` (12 embeds; `cloud/batch-6.md`, section "Lead's decision on
  the release", rulings T1 to T16). `TimescaleLab` is held on `figures/batch-6` for a closing stage. Usage on
  2026-12-11: 74% all-models and 61% Fable after batch 6, against the owner's line of about 80%.
- Checkpoint 43 is live: figures batch 5, eight interactives and the shared `WaitForGraph` in the new figure look
  (29 embeds in 7 lessons; `cloud/batch-5.md`, sections "Closing stage" and "Lead's decision on the release").
  Usage on 2026-12-10: the owner's line was about 80% of the all-models meter; it read 59% after checkpoint 43.
- Checkpoint 42 is live: the rest of figures batch 4 (the shared scheduler parts and four components;
  `cloud/batch-4b.md`). `InteractiveCode` is still held until the gate skips Monaco's hidden rows.
- Checkpoint 41 (the commit titled 'Checkpoint 41') is live: five interactives of figures batch 4. The other five
  are held on `figures/batch-4` until the shared `RegionLadder` and `RegionStrip` are restyled and the Monaco
  findings of `InteractiveCode` are ruled on (`cloud/batch-4.md`, first section).
- Waiting: the old-look visuals left for later passes (list in `RESTART.md`); the open follow-ups in
  `REVIEW-QUEUE.md`; `TASKS.md` rows 7, 12, 15 and 16.
- Lanes: Claude models only until the reset on 2026-12-13 (owner, 2026-12-08). After it, Codex and Antigravity
  only with the owner's word.
- Cost facts: a lesson pass with a Sonnet draft and an Opus judge cost about 0.18M worker tokens per lesson, and 91
  lessons about 6 points of the all-models meter. The checkpoint 39 review ran far past its plan; bounded stages
  inside Workflows with a meter reading at each boundary held the plan on 2026-12-09.
- The Workflow scripts under `docs/curriculum-quality/workflows` take their folders from `args` ("Folders in args"
  in `RESTART.md`).
- The order of work is `docs/planning/site-design-refresh-2026-11-10/PLAN-2026-12-06.md` (by kind) and the
  "Next, in order" list of the Start here block.
- Worktrees may be gone. Recreate what you need from the branches; the only dev server runs on port 3210.

---

Resume the sv-uvm-guide work for the week that starts at the usage reset. You are the only working session for
this project: every earlier session is archived, and what they knew is written down in the files below.

1. Sync first:
   git status                      (stop and tell me if the tree is not clean)
   git fetch origin
   git checkout curriculum-quality-program
   git merge --ff-only origin/curriculum-quality-program
   Then confirm HEAD = origin/main = origin/curriculum-quality-program, and that checkpoint 45 is in it:
   git log --oneline --grep 'Checkpoint 45' -1
   Check the machine before anything heavy: df -h / and sysctl vm.swapusage, and that no dev server is running.

2. Read, in this order:
   - docs/curriculum-quality/workflows/RESTART.md, the top block "Start here: after checkpoint 45". It is
     current; the older blocks are history.
   - docs/planning/site-design-refresh-2026-11-10/PLAN-2026-12-06.md (the plan by kind, the lanes and models).
   - docs/curriculum-quality/closure-report-2026-12-04.md (what the programme delivered and the decisions taken).
   - docs/planning/site-design-refresh-2026-11-10/REVIEW-QUEUE.md (the status lines at the top),
     figure-tracker.md, and the last sections of reports/F2C_Procedural_Code_and_Flow_Control.md,
     cloud/batch-1.md and cloud/batch-3.md (the checkpoint 39 review).
   - DESIGN.md sections 13 and 14 and FIGURES-PLAN.md in that folder, before any drawing or review.
   - Your memory notes: closing-cost-discipline, model-allocation, machine-memory-limit, one-working-session,
     integration-hygiene.

3. Usage and models (decided; do not ask me):
   - Stop at 50% of the weekly all-models limit. State the line and both meters in your first report and at
     every release.
   - Main loop on Opus. Opus workers, Sonnet for mechanical steps, and every workflow agent names its model.
   - Fable only for bounded judgement stages: a lesson's design direction and its final independent review. One
     stage at a time, read the Fable meter after each, at most about 20 Fable points this week.
   - Before each stage state its planned cost; after it report planned against measured. If a stage runs at
     more than twice its plan, stop it and redesign it. Every checker gets a hard budget, and every unattended
     workflow a token ceiling that stops it (the checkpoint 39 review ran far past its plan without one).
   - Make informed decisions and do not wait for my input. Keep a "Decisions taken" list for your reports. Only
     these wait for me: edits to TASKS.md, deleting branches, anything irreversible or outside this project, and
     spending past the line.

4. Work in this order, using multi-agent workflows (I opt in). Use the lanes of PLAN-2026-12-06.md: local
   workers, cloud sessions, Codex and Antigravity, with the cheapest model that does each job well, and count
   cloud sessions against the line.
   a. Finish figures batch 4 (branch figures/batch-4): restyle the shared RegionLadder and RegionStrip, gate,
      review and release the four components that use them; rule on InteractiveCode's Monaco findings.
      Then stage B of the batch and the other later passes left in the old look: the Flow Control traffic light, EventRegionGame's sorter mode in
      F3B, the F3B and F3C card figures, the interactives and kit figures of F3A, F3B, F3C, F4B and F4C.
   b. Released gate baselines for Operators and Expressions and Dynamic Structures; the 21 px tablet finding in
      F1B.
   c. The open follow-ups in docs/planning/site-design-refresh-2026-11-10/REVIEW-QUEUE.md, "Still waiting".
   d. TASKS.md row 12 (flashcard files of removed modules); ask me about row 16 (the stream-agent lab step:
      build or drop).
   e. Ask me once whether Codex and Antigravity work again this week; one real figure through
      docs/curriculum-quality/workflows/codex-figures.py when Codex is allowed.
   f. Then the rest of PLAN-2026-12-06.md, as far as the line allows.
   A lesson is released in the new look only when every visual in it is redesigned and independently reviewed on
   the rendered page. A gate pass alone is not a review. Figure work changes no words and no behaviour of a
   lesson.

5. Releases:
   - Release reviewed work at every checkpoint with docs/curriculum-quality/workflows/checkpoint-release.sh, or
     from a clean worktree: push to curriculum-quality-program, wait for CI, fast-forward main, then check the
     Workers build and the live site. A docs-only push skips CI; move main by hand.
   - Never push unreviewed content to main. Commit with explicit paths.
   - After each release update the Start here block of RESTART.md and the status lines of REVIEW-QUEUE.md.

6. Watch-outs:
   - This Mac has 16 GB of memory: one dev server at a time, at most two browser jobs, Vitest with
     --maxWorkers 2, whole-site sweeps and height checks against the live site with Next prefetch blocked, and a
     watchdog on swap (12 GB) and free disk (3 GB) during browser or build work. Do not run a build in a worktree
     whose node_modules is a symlink.
   - Gates G10, G15 and G16 give false findings while the machine is loaded. Rerun at normal load before you
     believe them.
   - Last week the main-loop turns cost more than the workers. Keep your own turns few, let scripts measure and
     workflows run long, and never run work in a second session.
   - Two jobs never edit the same lesson file at once.
   - Codex works on its own branches (last: codex/backlog-2026-12-07) and only when I allow it. It must not take a
     lesson another lane is drawing. Its work always gets an independent review before release.
   - Verify SystemVerilog, UVM and AMBA claims against the primary sources and never commit the source texts. No
     local folder paths, secrets or my email in committed files. Gemini works only in the Antigravity lane, on its
     own branch and only when I allow it; nothing it writes reaches main without Claude's review.
   - Before every release check that .gitignore exists and node_modules is not staged.

7. When you reach the line or finish: stop at a stage boundary, stop every server and browser you started, leave
   the tree clean and pushed, write a new Start here block in RESTART.md (what is live, what is parked and where,
   the open work in order with planned costs, the measured costs), update the dated facts in
   docs/curriculum-quality/workflows/RESUME-PROMPT.md, update REVIEW-QUEUE.md and your memory notes, give me a
   short report, and archive yourself.
