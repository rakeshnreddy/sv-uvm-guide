# Finish plan: the remaining figure work, organized by what it closes (2026-12-15)

Written at the start of the week that began at the reset on 2026-12-13. The owner asked to knock off the low-hanging
work first and get as close to the finish line as possible this week. Counts are from `figure-tracker.json` after
checkpoint 46.

## Status at the handoff (2026-12-15, after checkpoint 48)

- Wave 1: the focus fix (checkpoint 47) and the gate change for Monaco (47) and G5 (48) are live; six review-queue
  keyboard and behaviour findings are fixed (48); two of the hand-drawn closer figures are live (48, I-UVM-3B).
  Not done: batch 7 (stopped in setup, restarts from checkpoint 48), `InteractiveCode`, the other hand-drawn
  closers, row 12 (an Antigravity task, not run).
- Waves 2 and 3: not started.
- Tracker: 212 new look, 300 old look (was 210 and 302). The next session's order is the "Next, in order" list of
  the Start here block in `docs/curriculum-quality/workflows/RESTART.md`.

## Where things stand

- 1796 visuals. 1494 are done, kit-drawn or in the new look; **302 are still in the old look**: 217 hand-drawn
  figures in 70 lessons and 85 interactive embeds of 43 components.
- Of the hand-drawn figures and interactives (the kinds that cost real work), 302 of 673 are left: **about 45%**.
- 23 of 112 lessons have nothing left. Of the 89 open lessons, 20 have one visual left, 19 have two, 18 have three.
- Usage on 2026-12-15: 61% all-models and 49% Fable (the owner's other projects ran early in the week). The last
  line the owner set was about 80%; the reset is 2026-12-20 05:00 UTC.
- Measured costs: an interactive component costs about 1 point of the all-models meter with its closing stage; a
  hand-drawn figure is estimated at about 0.2 points (cloud batch 3 ran outside this meter). One batch a day on this
  machine (one dev server, two browser jobs).

## Wave 1: quick wins, this week

Ordered by lessons finished per point.

| # | Work | What it closes | Cost | State |
|---|---|---|---|---|
| 1 | Figures batch 7: `PowerDomainVisualizer`, `TemporalLogicExplorer`, `BindDirectiveVisualizer`, `GenerateElaborationVisualizer`, `RALPredictorVisualizer`, `ConfigDbExplorer`, `AmbaFamilyExplorer`, `AxiIdOrderingVisualizer`, `MethodologyPhaseVisualizer` | 14 embeds; finishes 10 lessons (I-SV-4B index, I-SV-4C, I-SV-6, I-SV-8, A-UVM-4B explicit-vs-implicit, A-UVM-7, B-AMBA-1, B-AXI-3, E-CUST-1, E-PWR-1) | about 9 | running (2026-12-15) |
| 2 | Keyboard focus in the kit prediction step: focus drops to the page body when its button is removed (V13, W21; 27 places) | one accessibility fault in every lesson that uses the step | about 1 | |
| 3 | `InteractiveCode` (held on `figures/batch-4`, unchanged on main since): settle its gate findings (Monaco's own rows, the same on the live site), then release | 7 embeds; finishes F4B | 2 to 3 | |
| 4 | Hand-drawn figures that finish a lesson: the single figure left in F3B (`figure@785`), F3C (`figure@1131`), I-UVM-3B index (`figure@314`), I-UVM-3B layered-sequences (`svg@1166`), E-RISCV-1 (`figure@697`), E-SOC-1 (`figure@695`); and the two left in F2C flow-control, I-SV-1 copying-and-cloning, I-SV-3B linking-coverage, I-SV-4A immediate-vs-concurrent, I-SV-5 events and I-SV-5 mailboxes | 18 figures; finishes 12 lessons | 3 to 4 | needs a lesson-figures workflow (lesson MDX, one worker per lesson file) |
| 5 | `TASKS.md` row 12: the three flashcard files of removed modules (nothing names them) | one backlog row | small | the owner marks the row |

## Wave 2: the next lesson-closers

| # | Work | What it closes | Cost |
|---|---|---|---|
| 6 | Figures batch 8: `UvmPhasingDiagram`, `TelemetryEventBusVisualizer`, `AxiChannelHandshakeVisualizer`, `MultiAgentCoordinationVisualizer`, `AxiDeadlockSimulator`, `AxiMemoryMathVisualizer` | 19 embeds; finishes A-UVM-6, A-UVM-8, A-UVM-9, B-AXI-5, E-DBG-1, E-PYUVM-1 | 6 to 7 |
| 7 | Tier 1 finished: the 25 hand-drawn figures left in F2D index (14), F2D ipc (4), F2D tasks-functions (3) and F2E (4) | the whole of Tier 1 (with items 3 and 4) | about 5 |

## Wave 3: the rest

| # | Work | Size | Cost |
|---|---|---|---|
| 8 | The other 27 interactive components (Tier 2 SV and UVM, Tier 3 and 4 UVM, AMBA), in batches of about eight cut by the lessons they finish | 45 embeds | about 27 |
| 9 | The other hand-drawn figures, lesson by lesson (largest: I-SV-2A index 13, I-SV-3A index 12, I-SV-4B multi-clocking 10, I-SV-2B randomization-methods 9) | about 174 figures in about 50 lessons | 35 to 45; a good lane for Codex or Antigravity if the owner brings them back |
| 10 | The kit pass: kit parts still in the old look and a token set for the dark code screen (`REVIEW-QUEUE.md`, "Kit pass") | every embed that uses them | 4 to 6 |
| 11 | The gate change (G5 text clipped by a scroller, G14 drawings unchanged since the base) and the minor findings left from batches 4 to 6 | fewer rulings in every later batch | 2 to 4 |

## For the owner

- This week's usage line (Wave 1 fits under about 80%; Wave 2 needs about 90%).
- Whether Codex and Antigravity come back (their pause ended 2026-12-13); they could take Wave 3 item 9.
- `TASKS.md` rows 7, 12, 15 and 16, and the branches that may be deleted (`figures/batch-5`, `figures/batch-6`,
  `figures/batch-6-followup` and the older ones in `RESTART.md`).
