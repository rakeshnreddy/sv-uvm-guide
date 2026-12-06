# Cloud batch 2: status

Lesson: "Procedural Code and Flow Control" (the F2C index page). Plan and results:
`docs/planning/site-design-refresh-2026-11-10/reports/F2C_Procedural_Code_and_Flow_Control.md`.

- Branch: `figures/f2c-index-draw`, cut from `figures/f2c-index` at `f233a78a` (the integration branch plus the plan).
- Base commit for every gate run: `f233a78af1bb070923b69e646a94f66696a4cb00`.
- State: in progress. Setup and preflight passed (dependencies, Prisma client, Chromium, dev server on 3210, one
  capture of `TimingControlExplorer`). Gate bases are captured for this lesson and the 15 other lessons that
  embed one of its components; BEFORE captures and before-edit gates are being taken; nothing is edited yet.
- Browser note: the project's Playwright (1.58.2) asks for Chromium revision 1208; the cloud machine has revision
  1243 (Chromium 158) pre-installed and no download is allowed, so 1208 is an alias of 1243 there. Captures and
  gate measurements in this batch come from that browser.
- Screenshot note: on that browser a screenshot of an element taller than the 1000 px viewport took about 21 s,
  which made the gate's base capture time out. Every browser job of this batch therefore runs with a preload
  (outside the repository; no script was edited) that grows the viewport to fit the element for the duration of
  the screenshot and restores it afterwards. Measurements outside a screenshot run at the scripts' own viewport.

| Job | State |
|---|---|
| `process-views` | not started |
| `timing-control-explorer` | not started |
| `fsm-edge-stepper` | not started |
| `event-region-game` | not started |
| `lesson-figures-1` | not started |
