# Cloud batch 1: status

- Branch: `claude/sleepy-wozniak-ui21rs` (the cloud session may push only its own branch, so the work is here and
  not on `figures/cloud-batch-1`). It starts from `curriculum-quality-program` at `74244ea`.
- Base commit for every gate run: `74244eadf55fc5bdbb214824811b8be7226036ce`.
- State: in progress. Setup and preflight passed (dependencies, Prisma client, Chromium, dev server on 3210, one
  capture of `ObjectHandleVisualizer`). No component is committed yet.
- Gate bases (`reports/<lesson>.74244eadf55f.base.json`) are committed on this branch so a reviewer can rerun any
  gate with `--base 74244ea`. Captures are not committed.
- Browser note: the project's Playwright (1.58.2) asks for Chromium revision 1208; the cloud machine has revision
  1243 (Chromium 158) pre-installed and no download is allowed, so 1208 is an alias of 1243 there. Captures and
  gate measurements in this batch come from that browser.

## What slowed the BEFORE phase, and what is done about it

All 35 lessons that embed one of the nine components are 34,000 to 97,000 px tall. On the cloud machine a
screenshot of a component that fits the tools' 1,000 px window takes under a second; one of a component taller than
the window takes 10 to 60 s, and on the six longest pages one to two minutes (measured: 45 s for one crop on a
62,000 px page with the machine idle, against the tools' 30 s limit). Running three captures at once made it
worse, and four gate-base captures failed on that limit or hung.

- Gate bases are now captured one lesson at a time (about two minutes each).
- BEFORE captures, as the task asks (`--states all`, four widths, both themes): done for 21 lessons, running for
  8 more.
- The six longest lessons get a reduced BEFORE and AFTER set (390 and 1440, both themes, default state), because
  the full set would take many hours per lesson: `A-UVM-6_Scoreboards_and_Reference_Models`,
  `A-UVM-7_VIP_Construction`, `B-AXI-6_AXI_Verification_Performance`, `I-UVM-3C_First_Complete_Testbench`,
  `E-PWR-1_Power_Aware_Verification`, `E-SOC-1_SoC-Level_Verification_Strategies`. Every state of each component
  is still captured in its other lessons.
- BEFORE heights are measured for all 35 lessons (752 instance measurements; the 6 already over 4 px before any
  edit are on `I-SV-3B` index (phone), `I-UVM-1C` (tablet) and `E-PERF-1` (all four bands)).
- A component is started only after every lesson that embeds it has its gate base, its BEFORE captures and its
  BEFORE heights.

| Component | State |
|---|---|
| `visuals/ObjectHandleVisualizer.tsx` | not started (waits for BEFORE captures of 4 lessons) |
| `diagrams/AnimatedUvmSequenceDriverHandshakeDiagram.tsx` | not started (waits for BEFORE captures of 7 lessons) |
| `visualizers/CoverageCrossExplorerVisualizer.tsx` | not started (waits for BEFORE captures of 2 lessons) |
| `ui/DebuggingSimulator.tsx` | not started (waits for BEFORE captures of 2 lessons) |
| `visuals/ConstraintSolverExplorer.tsx` | in progress: restyled, 5 of 6 gate runs pass, the sixth waits for a gate base; not yet reviewed or committed |
| `visualizers/ConstraintSolverHeatmapVisualizer.tsx` | not started (first attempt stopped before any edit; restarts next) |
| `visuals/VIPReuseVisualizer.tsx` | not started (waits for BEFORE captures of 2 lessons) |
| `visuals/AnalysisBroadcastVisualizer.tsx` | not started (waits for BEFORE captures of 3 lessons) |
| `exercises/SequencerArbitrationSandbox.tsx` | not started (after the handshake diagram, whose parts it reuses) |
