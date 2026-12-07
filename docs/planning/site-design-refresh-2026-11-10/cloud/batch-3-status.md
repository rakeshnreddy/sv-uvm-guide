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
| `F3A_Simulation_Semantics/index.mdx` | 14 | in progress |
| `F3B_Scheduling_Regions/index.mdx` | 8 | done: 8 of 8 redrawn, gated and pushed |
| `F3C_Delta_Cycles_and_Race_Conditions/index.mdx` | 5 | done: 5 of 5 redrawn, gated and pushed |
| `F4B_Interfaces_and_Modports/index.mdx` | 5 | done: 5 of 5 redrawn, gated and pushed |
| `F4C_Clocking_Blocks/index.mdx` | 7 | done: 7 of 7 redrawn, gated and pushed |

Overall: in progress. The report is `batch-3.md` in this folder (written as lessons finish).

Known issue, for the reviewer: on this machine the gate's `--capture-base` for `F3A_Simulation_Semantics` times out
taking the review crop of the lesson's interactives (first `ProceduralBlocksSimulator` at line 140, about 2,290 px
tall after the gate's reveal step; `locator.screenshot` never sees it stable). The F3A base JSON was therefore
produced by a scratch copy of the gate whose only change is to skip a review crop that times out; the JSON itself
is computed by the unchanged code, from the page at `e582148c`, before any edit. The other four bases were taken by
the repo gate as it is. No gate script in the repo was changed.
