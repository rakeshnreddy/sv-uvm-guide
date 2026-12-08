# Cloud batch 3: status

Hand-drawn figures of five Tier 1 lessons, redrawn in the new figure look (39 figures).

- Branch: `claude/happy-planck-moc1ma` (the session may push only its own branch, so the work is here and not on
  `figures/cloud-batch-3`). Based on `curriculum-quality-program` at `e582148c`. Nothing is pushed to `main` or
  `curriculum-quality-program`, and no pull request is opened.
- Workers: one subagent per lesson file, at most three at once, started with the Agent tool's `opus`
  (Opus-class) option.
- Setup: `npm ci`, `npx prisma generate`, the pre-installed Chromium aliased for the project's Playwright, one dev
  server on port 3210, capture preflight on F4C passed. Gate bases and BEFORE captures were taken for all five
  lessons at `e582148c` before any edit.

| Lesson | Hand-drawn figures | Status |
| --- | --- | --- |
| `F3A_Simulation_Semantics/index.mdx` | 14 | done: 14 of 14 redrawn, gated and pushed |
| `F3B_Scheduling_Regions/index.mdx` | 8 | done: 8 of 8 redrawn, gated and pushed |
| `F3C_Delta_Cycles_and_Race_Conditions/index.mdx` | 5 | done: 5 of 5 redrawn, gated and pushed |
| `F4B_Interfaces_and_Modports/index.mdx` | 5 | done: 5 of 5 redrawn, gated and pushed |
| `F4C_Clocking_Blocks/index.mdx` | 7 | done: 7 of 7 redrawn, gated and pushed |

Overall: complete. 39 of 39 figures are redrawn; each passed its own `--only` gate, was looked at in both themes at
390 and 1440, and is committed and pushed. None is stuck and none was restored. The report is `batch-3.md` in this
folder: one line per figure, the full-gate and check-mdx results per lesson, and what a reviewer must decide.

- `check-mdx --render`: 0 errors and 0 warnings in all five lessons.
- Full lesson gate: fails in all five lessons (F3A 11 of 17, F3B 8, F3C 7, F4B 8, F4C 5), on the lessons'
  interactives and kit figures, which are still in the old look and belong to other lanes. They are listed apart in
  the report and were not touched. The records hold no finding about a redrawn figure in F3B, F3C, F4B and F4C.
- F3A, two things for the reviewer (details in the report's F3A section): the full gate's G1 calls figure 12 "old"
  because of two asterisks in its description text, unchanged from the base; and the F3A full run was incomplete at
  390 on this machine, which leaves eight focal-outline readings on four figures that pass that check in their own
  runs.
- `curriculum-quality-program` gained one commit (`e99453a6`) after this branch was cut at `e582148c`. It touches
  none of this batch's files and a trial merge is clean; it was not merged here. It changes the gate scripts, so
  these figures were gated with the gate as it was at `e582148c`.
- Only the five lesson files, these two files and the gate's records under `../reports/` (`F3A`, `F3B`, `F3C`,
  `F4B`, `F4C`) were changed. `.gitignore` is unchanged. No captures are committed.

Known issue, for the reviewer: on this machine the gate's `--capture-base` for `F3A_Simulation_Semantics` times out
taking the review crop of the lesson's interactives (first `ProceduralBlocksSimulator` at line 140, about 2,290 px
tall after the gate's reveal step; `locator.screenshot` never sees it stable). The F3A base JSON was therefore
produced by a scratch copy of the gate whose only change is to skip a review crop that times out; the JSON itself
is computed by the unchanged code, from the page at `e582148c`, before any edit. The other four bases were taken by
the repo gate as it is. No gate script in the repo was changed, and the scratch copy is deleted.
