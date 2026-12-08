# Resume prompt

The one prompt for starting a week of work on this project. Paste everything below the line into a new session,
after the usage reset, with Opus picked in the model menu. It replaces every earlier resume prompt. The session
that ends a week updates the dated facts in it (commits, branch heads, the order of work) before it archives
itself; the structure stays.

Current for the week that starts at the reset on 2026-12-13 05:00 UTC (2026-12-12 21:00 Pacific).

Facts at the stop after checkpoint 39 (2026-12-08):
- Usage: the week of 2026-12-06 stood at 53% all-models at its planned stop (line 50%); the checkpoint 39 review
  then took it from 59% to 73%. At 01:10 on 2026-12-08 the meters read 73% all-models and 83% Fable; the lead's
  stop line was 65% and was overrun. Cloud sessions and the owner's other projects draw on the same limit.
- Checkpoint 39 (the commit titled 'Checkpoint 39') is live: the F2C index, nine shared components, 39 hand-drawn
  figures in F3A, F3B, F3C, F4B and F4C, seven Antigravity diagram-spacing commits and the PROJECT_GUIDE rewrite,
  all independently reviewed. Details are in the Start here block of `RESTART.md`.
- Waiting: the Codex commit `edc57d3a` on `codex/backlog-2026-12-07` (flagged by its own reviewer, not reviewed by
  Claude); the old-look visuals left for later passes (list in `RESTART.md`); the backlog set of about 97 tasks,
  not started.
- Lanes: Claude models only until the reset on 2026-12-13 (owner, 2026-12-08). After it, Codex and Antigravity
  only with the owner's word.
- Cost lesson: the review ran far past its 7M-token plan. Every checker gets a hard budget and every unattended
  workflow a token ceiling.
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
   Then confirm HEAD = origin/main = origin/curriculum-quality-program, and that checkpoint 39 is in it:
   git log --oneline --grep 'Checkpoint 39' -1
   Confirm the Codex branch: git ls-remote --heads origin codex/backlog-2026-12-07
   Check the machine before anything heavy: df -h / and sysctl vm.swapusage, and that no dev server is running.

2. Read, in this order:
   - docs/curriculum-quality/workflows/RESTART.md, the top block "Start here: the stop after checkpoint 39". It is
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
   a. The follow-ups from the checkpoint 39 re-gate (the lead ruled on every failure before the release): the
      list "Still waiting" in docs/planning/site-design-refresh-2026-11-10/REVIEW-QUEUE.md. Claude only.
   b. Review the Codex commit edc57d3a on codex/backlog-2026-12-07 (KIT-OVERLAP-COMPONENTS-1); release it only
      if it is clean.
   c. Ask me once whether Codex and Antigravity work again this week. Then start the backlog set (about 97
      tasks) in the lanes I allow, with a token ceiling per run. List for me which TASKS.md rows that closes.
   d. The later passes left in the old look: the Flow Control traffic light, EventRegionGame's sorter mode in
      F3B, the F3B and F3C card figures, the interactives and kit figures of F3A, F3B, F3C, F4B and F4C.
   e. Released gate baselines for Operators and Expressions and Dynamic Structures; the 21 px tablet finding in
      F1B; one real figure through docs/curriculum-quality/workflows/codex-figures.py when Codex is allowed.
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
