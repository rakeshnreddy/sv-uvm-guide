# Resume prompt

The one prompt for starting a week of work on this project. Paste everything below the line into a new session,
after the usage reset, with Opus picked in the model menu. It replaces every earlier resume prompt. The session
that ends a week updates the dated facts in it (commits, branch heads, the order of work) before it archives
itself; the structure stays.

Current for the week that starts at the reset on 2026-12-20 05:00 UTC (2026-12-19 21:00 Pacific). Written at the
handoff of 2026-12-15, when the owner asked for a clean stop.

Update of 2026-12-25 (read this first; it overrides everything below where they differ): checkpoint 63 (row 18, the
figure follow-ups) is released, and so are the CI timeout fix, "Follow-ups of the learning backlog" and pull request
400 (the 3D array sandbox without jsdelivr). No session or branch holds unreleased reviewed work. Open rows, all
waiting for the owner: 15 (F1B unfreeze), 30 (the PDFs in the git history) and 31 (the F1C baseline exception).

Update of 2026-12-24 (it overrides everything below where they differ): checkpoints 61 and 62 are
live (62 is two commits, the second titled "Checkpoint 62, second part"). They carry the whole learning backlog of
`TASKS.md` (rows 19 to 29, from the audit in `docs/curriculum-quality/learning-audit-2026-12-24.md`) and close row 2;
row 1 was closed at the owner's word. The site has 114 lessons and 33 labs. Open rows: 15 (waits for an F1B
unfreeze), 18 (figure follow-ups, in its own session on `figures/batch-13`), 30 (the owner's decision on two PDFs in
the git history) and 31 (small follow-ups of the learning work). The order of work is the "Next, in order" list of
the first Start here block of RESTART.md. At the handoff the all-models meter was about 52% and Fable 59% (reset
2026-12-27 05:00 UTC).

Update of 2026-12-22 (it overrides everything below where they differ): checkpoints 52 to 60 are
live; the last is the commit titled "Checkpoint 60". The figure tracker is at 0 old-look visuals of 1,796, every figure
batch (1 to 12) is released, and no branch or worktree holds unreleased work. `TASKS.md` rows 5 to 14 and 17 are
complete, row 16 is dropped, and what is left is row 15 (waits for an F1B unfreeze) and row 18 (small figure
follow-ups). The Codex lane is stopped (owner, 2026-12-18) and the Antigravity lane runs only on the owner's word.
The order of work is the "Next, in order" list of the first Start here block of RESTART.md.

Update of 2026-12-16 (it overrides the facts below where they differ): checkpoints 49 (`1e0ca233`),
50 (`c554d58d`) and 51 (`0ff155cb`, Codex round 2: 62 figures in 16 lessons) are live. Batch 7 is released in part (five components and a shared part; four deferred), Codex
task 4 is released (G14 own > shared > all, `TASKS.md` row 12 done in the repo, check-mdx warning), and 35 Codex-drawn
figures in 11 lessons are released after Claude's review. The Codex lane on GPT-6.3-astra is back with the owner's
word (memory note `codex-astra-lane`); its rounds 1 and 2 are released.
Tracker: 319 new look, 193 old look of 1796. The order of work is the "Next, in order" list of the first Start here
block of RESTART.md (it replaces steps a to c below). At the handoff the all-models meter was 85% and Fable 54%.

Facts after checkpoint 48 (2026-12-15):
- Live: checkpoint 48 (the commit titled 'Checkpoint 48'). It carries six Antigravity backlog fixes (kit transport
  focus, `MailboxSemaphoreGame`, `SubroutineLab`, `RunEndingExplorer` and `SchedulerLoopView`, `TimescaleLab` U1),
  the G5 part of the gate change, two I-UVM-3B hand-drawn figures, the Antigravity drivers with their review fixes,
  and the figure workflows copied into `docs/curriculum-quality/workflows/figure-workflows/`. Checkpoint 47 before
  it: the kit prediction step keeps focus after a reveal; the gate treats Monaco's editor as a code screen.
- Nothing is running and nothing is parked on a branch that the next steps need: every reviewed change is on
  `curriculum-quality-program` and `main`. Figures batch 7 was stopped in its setup stage (BEFORE captures only, no
  edits); it restarts from checkpoint 48 on a new branch. Old local branches from earlier weeks hold work that went
  live through checkpoints; they are listed in `RESTART.md` and wait for the owner's word.
- Tracker after checkpoint 48: 212 new look, 300 old look of 1796 visuals (112 lessons).
- Usage at the handoff: 63% all-models and 49% Fable (reset 2026-12-20 05:00 UTC); Antigravity Gemini 50% weekly
  remaining (reset 2026-12-20 13:21 UTC), its Claude pool 54% (reset 2026-12-22). The owner's last line was about 80%
  of the all-models meter; ask for the new week's line.
- Cost facts (measured): an interactive component costs about 1 point of the all-models meter with its closing
  stage; plan one batch a day. On Antigravity's Neon orchestrator a hand-drawn figure costs about 3 points of the
  Gemini week and a backlog task 2 to 3; never draw from Antigravity's Claude pool (one failed attempt took 44% of it).
- The order of work is `docs/planning/site-design-refresh-2026-11-10/FINISH-PLAN-2026-12-15.md` and the "Next, in
  order" list of the Start here block in `RESTART.md`.
- Worktrees from the week are removed. Recreate what you need from the branches; the dev server runs on port 3210
  (a second on 3211 only for the Antigravity figure lane, owner 2026-12-15).

---

Resume the sv-uvm-guide work for the week that starts at the usage reset. You are the only working session for
this project: every earlier session is archived, and what they knew is written down in the files below.

1. Sync first:
   git status                      (stop and tell me if the tree is not clean)
   git fetch origin
   git checkout curriculum-quality-program
   git merge --ff-only origin/curriculum-quality-program
   Then confirm HEAD = origin/main = origin/curriculum-quality-program, and that checkpoint 48 is in it:
   git log --oneline --grep 'Checkpoint 48' -1
   Check the machine before anything heavy: df -h / and sysctl vm.swapusage, and that no dev server is running.

2. Read, in this order:
   - docs/curriculum-quality/workflows/RESTART.md, the top block "Start here: handoff after checkpoint 48". It is
     current; the older blocks are history.
   - docs/planning/site-design-refresh-2026-11-10/FINISH-PLAN-2026-12-15.md (the remaining work in three waves),
     then PLAN-2026-12-06.md in the same folder (the lanes and models).
   - docs/curriculum-quality/workflows/figure-workflows/README.md (how to run a figures batch, its closing stage
     and the hand-drawn lesson pass).
   - docs/curriculum-quality/closure-report-2026-12-04.md (what the programme delivered and the decisions taken).
   - docs/planning/site-design-refresh-2026-11-10/REVIEW-QUEUE.md (the status lines at the top),
     figure-tracker.md, and the last sections of reports/F2C_Procedural_Code_and_Flow_Control.md,
     cloud/batch-1.md and cloud/batch-3.md (the checkpoint 39 review).
   - DESIGN.md sections 13 and 14 and FIGURES-PLAN.md in that folder, before any drawing or review.
   - Your memory notes: closing-cost-discipline, model-allocation, machine-memory-limit, one-working-session,
     integration-hygiene.

3. Usage and models (decided; do not ask me):
   - Ask me for the week's line once (the last was about 80% of the weekly all-models limit; use 50% until I
     answer). State the line and both meters in your first report and at every release.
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
   a. Figures batch 7 from checkpoint 48: `figure-workflows/batch-7-args.json` (fill in the folders), nine
      components that finish 10 lessons, about 9 points; then its closing stage with `figures-close.js`; release.
   b. `InteractiveCode` (held on `figures/batch-4`): bring the component onto a branch from checkpoint 48, take a
      fresh gate base there, gate the seven F4B embeds, review, release (2 to 3 points).
   c. Figures batch 8: `figure-workflows/batch-8-args.json`, six components, 19 embeds (6 to 7 points).
   d. Antigravity, only with my word and above the Gemini line I set: the backlog driver's last two tasks (the G14
      kit gate change and `TASKS.md` row 12) with the command in `agy-backlog-2026-12-15.md`, then the hand-drawn
      figure lane (`codex-figures.py --runner agy --agy-model gemini-pro-orchestrator-neon`) from the third lesson
      of `agy-figures-tasks-2026-12-15.json`. Review every commit on rendered pages before release.
   e. The open follow-ups in REVIEW-QUEUE.md, "Still waiting"; ask me about `TASKS.md` row 16 and about the
      status of rows 6 to 11 (done in the repo, not marked).
   f. Wave 3 of FINISH-PLAN-2026-12-15.md as far as the line allows.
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
