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
| `F3A_Simulation_Semantics/index.mdx` | 14 | not started |
| `F3B_Scheduling_Regions/index.mdx` | 8 | not started |
| `F3C_Delta_Cycles_and_Race_Conditions/index.mdx` | 5 | not started |
| `F4B_Interfaces_and_Modports/index.mdx` | 5 | not started |
| `F4C_Clocking_Blocks/index.mdx` | 7 | in progress |

Overall: in progress. The report is `batch-3.md` in this folder (written as lessons finish).
