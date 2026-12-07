# Resume prompt

The one prompt for starting a week of work on this project. Paste everything below the line into a new session,
after the usage reset, with Opus picked in the model menu. It replaces every earlier resume prompt. The session
that ends a week updates the dated facts in it (commits, branch heads, the order of work) before it archives
itself; the structure stays.

Current for the week that starts at the reset on 2026-12-13 05:00 UTC (2026-12-12 21:00 Pacific), or for the
rest of the week of 2026-12-06 if the owner raises the line.

Facts at the stop on 2026-12-06 (20:10 Pacific):
- Usage: 53% all-models, 66% Fable. The line was 50% all-models. Cloud sessions draw on the same limit.
- Checkpoint 38 (`e99453a6`) is live: Dynamic Structures, the first 18 Antigravity commits, the figure tracker, the
  end-to-end fixes. Details are in the Start here block of `RESTART.md`.
- Drawn in the cloud and waiting for review: batch 1 on `claude/sleepy-wozniak-ui21rs` (nine components,
  complete) and batch 2 on `figures/f2c-index-draw` (the F2C index, all five jobs drawn).
- Antigravity: commits after the first 18 on `antigravity/backlog-2026-12-04` are not reviewed; the task set of
  2026-12-06 is not launched. Codex is out of usage until 2026-12-10 01:49 Pacific.
- The order of work is `docs/planning/site-design-refresh-2026-11-10/PLAN-2026-12-06.md` (by kind) and the
  "Next, in order" list of the Start here block.
- The worktrees of the week of 2026-12-06 were in that session's scratchpad and may be gone. Recreate what you
  need from the branches; the only dev server runs on port 3210.

---

Resume the sv-uvm-guide work for the week that starts at the usage reset. You are the only working session for
this project: every earlier session is archived, and what they knew is written down in the files below.

1. Sync first:
   git status                      (stop and tell me if the tree is not clean)
   git fetch origin
   git checkout curriculum-quality-program
   git merge --ff-only origin/curriculum-quality-program
   Then confirm HEAD = origin/main = origin/curriculum-quality-program, and that checkpoint 38 is in it:
   git merge-base --is-ancestor e99453a6 HEAD && echo ok
   Confirm the cloud branches: git ls-remote --heads origin claude/sleepy-wozniak-ui21rs figures/f2c-index-draw
   Check the machine before anything heavy: df -h / and sysctl vm.swapusage, and that no dev server is running.

2. Read, in this order:
   - docs/curriculum-quality/workflows/RESTART.md, the top block "Start here: the stop on 2026-12-06". It is
     current; the older blocks are history.
   - docs/planning/site-design-refresh-2026-11-10/PLAN-2026-12-06.md (the plan by kind, the lanes and models).
   - docs/curriculum-quality/closure-report-2026-12-04.md (what the programme delivered and the decisions taken).
   - docs/planning/site-design-refresh-2026-11-10/REVIEW-QUEUE.md (the status lines at the top),
     figure-tracker.md, and the status files of the two cloud batches on their branches.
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
     more than twice its plan, stop it and redesign it.
   - Make informed decisions and do not wait for my input. Keep a "Decisions taken" list for your reports. Only
     these wait for me: edits to TASKS.md, deleting branches, anything irreversible or outside this project, and
     spending past the line.

4. Work in this order, using multi-agent workflows (I opt in). Use the lanes of PLAN-2026-12-06.md: local
   workers, cloud sessions, Codex and Antigravity, with the cheapest model that does each job well, and count
   cloud sessions against the line.
   a. The F2C index to live: fetch figures/f2c-index-draw, take the captures and the full gate on the Mac
      (scripts only; the cloud used a newer browser), review the rendered page with two lenses on one shared
      capture set, fix by component, gate again, heights within 4 px, before and after for me, release. About
      3M worker tokens.
   b. Cloud batch 1 to live the same way: each of the nine components gated with --only and captured in the
      lessons that embed it, one review per component group. About 2M worker tokens.
   c. Review the Antigravity commits after the first 18 on antigravity/backlog-2026-12-04, release the clean
      ones, then launch the task set of 2026-12-06 (the command is in
      docs/curriculum-quality/workflows/agy-backlog-2026-12-06.md). List for me which TASKS.md rows that closes.
   d. Start cloud batch 3 (39 hand-drawn Tier 1 figures) if I have said so; otherwise ask once.
   e. Released gate baselines for Operators and Expressions and Dynamic Structures; the 21 px tablet finding in
      F1B; after 2026-12-10, one real figure through docs/curriculum-quality/workflows/codex-figures.py.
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
   - Codex may return on codex/figures-t1. It works Tier 1 from the end upward (section 8 of its brief) and must
     not take F2B or F2C. Its work always gets an independent review before release.
   - Verify SystemVerilog, UVM and AMBA claims against the primary sources and never commit the source texts. No
     local folder paths, secrets or my email in committed files. Gemini works only in the Antigravity lane of
     step 4f, on its own branch; nothing it writes reaches main without Claude's review.
   - Before every release check that .gitignore exists and node_modules is not staged.

7. When you reach the line or finish: stop at a stage boundary, stop every server and browser you started, leave
   the tree clean and pushed, write a new Start here block in RESTART.md (what is live, what is parked and where,
   the open work in order with planned costs, the measured costs), update the dated facts in
   docs/curriculum-quality/workflows/RESUME-PROMPT.md, update REVIEW-QUEUE.md and your memory notes, give me a
   short report, and archive yourself.
