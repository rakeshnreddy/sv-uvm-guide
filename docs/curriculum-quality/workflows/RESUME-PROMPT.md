# Resume prompt

The one prompt for starting a week of work on this project. Paste everything below the line into a new session,
after the usage reset, with Opus picked in the model menu. It replaces every earlier resume prompt. The session
that ends a week updates the dated facts in it (commits, branch heads, the order of work) before it archives
itself; the structure stays.

Current for the week that starts at the reset on 2026-12-06 05:00 UTC (2026-12-05 21:00 Pacific).

Facts checked on 2026-12-06 at the start of the week (the working session "Week of 2026-12-06" holds them):
- Usage at the start: 7% all-models, 13% Fable (other projects on the account and the session that started this
  one). The line is 50% all-models.
- `figures/dynamic-structures` was rebased onto `9a2b0ddb` and pushed at `d6ea47c6` (was `44a5ce1c`); its worktree
  is `wt-f2b` in the week's session scratchpad, dev server on 3210 (`.claude/launch.json`, entry `figures-f2b`).
- The Antigravity driver was restarted on 2026-12-06 at 05:21 Pacific on the 13 tasks left (KIT-REQUESTS-17 to 24,
  PROJECT-GUIDE-4-11, LOCAL-PATHS-SCRIPTS-1 and -2, FLASHCARDS-REMOVED-MODULES, LAB-M2-STREAM-AGENT), same 50%
  Gemini stop. Its first run left 18 commits (KIT-OVERLAP-CI flagged, GATE-G7-SHADE-ONLY, KIT-REQUESTS-01 to 16).
  Its branch is cut from `b8d35510`, behind the integration branch by docs commits only.
- **Order of work changed on 2026-12-06** (the owner asked for a faster plan with less redundant work): steps 4b to
  4e below are replaced by `docs/planning/site-design-refresh-2026-11-10/PLAN-2026-12-06.md` (figure work by kind:
  components once, hand-drawn figures in page order, kit focal parts in one pass; backlog to zero). The owner also
  set this session's model to Fable on 2026-12-06; workers stay on Opus.
- Housekeeping done at the start: the stale `kit/fixes` worktree removed (its work is in checkpoint 36; the branch
  stays until the owner deletes old branches); the old dev-server entries removed from `.claude/launch.json`. The
  `sv-uvm-guide-deploy` worktree beside the main folder is unused by any script but holds an ignored `.dev.vars`, so
  it stays until the owner decides.

---

Resume the sv-uvm-guide work for the week that starts at the usage reset. You are the only working session for
this project: every earlier session is archived, and what they knew is written down in the files below.

1. Sync first:
   git status                      (stop and tell me if the tree is not clean)
   git fetch origin
   git checkout curriculum-quality-program
   git merge --ff-only origin/curriculum-quality-program
   Then confirm HEAD = origin/main = origin/curriculum-quality-program, and that checkpoint 37 is in it:
   git merge-base --is-ancestor 8cef617a HEAD && echo ok
   Confirm the parked branch: git ls-remote --heads origin figures/dynamic-structures   (expect d6ea47c6 or later)
   Check the machine before anything heavy: df -h / and sysctl vm.swapusage, and that no dev server is running.

2. Read, in this order:
   - docs/curriculum-quality/workflows/RESTART.md, the top block "Start here: the stop on 2026-12-04". It is
     current; the older blocks are history.
   - docs/curriculum-quality/closure-report-2026-12-04.md (what the programme delivered and the decisions taken).
   - docs/planning/site-design-refresh-2026-11-10/REVIEW-QUEUE.md (the status lines at the top) and
     reports/F2B_Dynamic_Structures.md in the same folder.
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

4. Work in this order, using multi-agent workflows (I opt in):
   a. Dynamic Structures (the F2B index) to live as checkpoint 38, stages A to C of the Start here block.
      A: recreate the worktree for figures/dynamic-structures, rebase it onto curriculum-quality-program, run the
      full figure gate on F2B and the ten lessons that embed its changed components, and take the shared
      after-captures (scripts only). B: an independent review by two reviewers who did not draw, reading the
      shared captures: Fable for the design and truth of all 31 visuals, Opus for robustness and the whole page.
      C: fixes grouped by component, one checker, the full gate again, heights within 4 px, before and after for
      me, release. Planned: about 2.5M Opus tokens and about 3 Fable points.
   b. The F2C index, then F2C flow-control, one lesson per release, about 6 points each. Do not start a lesson
      with less than about 8 points of room under the line. Triage first (kit-drawn visuals go to the kit list),
      one drawing job per component, capture once and share, two reviewers, one full gate before the review and
      one after the fixes.
   c. A released gate baseline for Operators and Expressions (about 0.3M tokens).
   d. The kit requests in REVIEW-QUEUE.md: 28 figures with an edge label across a container border, F2D
      tasks-functions first (1 to 2M tokens).
   e. Then the next Tier 1 lessons in the order of section 4 of CODEX-TASK-2-2026-11-20.md, as far as the line
      allows.
   f. Review the Antigravity branch antigravity/backlog-2026-12-04. On 2026-12-04 I had the Antigravity CLI work
      on seven backlog items (KIT-OVERLAP-CI, GATE-G7-SHADE-ONLY, LOCAL-PATHS-SCRIPTS, PROJECT-GUIDE-4-11,
      FLASHCARDS-REMOVED-MODULES, KIT-REQUESTS, LAB-M2-STREAM-AGENT) as 31 small tasks, one commit each: Gemini 4
      Neon planned and reviewed, Gemini 4 Carbon edited, and the driver
      docs/curriculum-quality/workflows/agy-backlog.py ran the checks. Its state (summary.md, status.json, logs,
      transcripts) is in the folder tools/agy-backlog under the Claude project directory. Review every commit
      independently before merging it; merge the clean ones through a normal release, drop or redo the rest, and
      list for me which TASKS.md rows that closes. This needs no browser, so it can run beside stage A. If the
      driver is still running, leave it unless it competes for memory; a file named STOP in that state folder
      stops it, and running the driver again resumes it.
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
