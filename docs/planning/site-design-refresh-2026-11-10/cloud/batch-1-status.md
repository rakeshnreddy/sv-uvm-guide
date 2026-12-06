# Cloud batch 1: status

- Branch: `claude/sleepy-wozniak-ui21rs` (the cloud session may push only its own branch, so the work is here and
  not on `figures/cloud-batch-1`). It starts from `curriculum-quality-program` at `74244ea`.
- Base commit for every gate run: `74244eadf55fc5bdbb214824811b8be7226036ce`.
- State: in progress. Setup and preflight passed (dependencies, Prisma client, Chromium, dev server on 3210, one
  capture of `ObjectHandleVisualizer`). Gate bases and BEFORE captures take about twenty minutes per lesson on
  this machine, so they are taken lesson by lesson; a component is started only after every lesson that embeds it
  has its gate base, its BEFORE captures and its BEFORE heights.
- Gate bases (`reports/<lesson>.74244eadf55f.base.json`) are committed on this branch so a reviewer can rerun any
  gate with `--base 74244ea`. Captures are not committed.
- Browser note: the project's Playwright (1.58.2) asks for Chromium revision 1208; the cloud machine has revision
  1243 (Chromium 158) pre-installed and no download is allowed, so 1208 is an alias of 1243 there. Captures and
  gate measurements in this batch come from that browser.

| Component | State |
|---|---|
| `visuals/ObjectHandleVisualizer.tsx` | not started |
| `diagrams/AnimatedUvmSequenceDriverHandshakeDiagram.tsx` | not started |
| `visualizers/CoverageCrossExplorerVisualizer.tsx` | not started |
| `ui/DebuggingSimulator.tsx` | not started |
| `visuals/ConstraintSolverExplorer.tsx` | in progress |
| `visualizers/ConstraintSolverHeatmapVisualizer.tsx` | in progress |
| `visuals/VIPReuseVisualizer.tsx` | not started |
| `visuals/AnalysisBroadcastVisualizer.tsx` | not started |
| `exercises/SequencerArbitrationSandbox.tsx` | not started |
