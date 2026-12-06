# Cloud batch 1: status

- Branch: `claude/sleepy-wozniak-ui21rs` (the cloud session may push only its own branch, so the work is here and
  not on `figures/cloud-batch-1`). It starts from `curriculum-quality-program` at `74244ea`.
- Base commit for every gate run: `74244eadf55fc5bdbb214824811b8be7226036ce`.
- State: in progress. Setup and preflight passed (dependencies, Prisma client, Chromium, dev server on 3210, one
  capture of `ObjectHandleVisualizer`). Gate bases and BEFORE captures are being taken; no component is edited yet.
- Browser note: the project's Playwright (1.58.2) asks for Chromium revision 1208; the cloud machine has revision
  1243 (Chromium 158) pre-installed and no download is allowed, so 1208 is an alias of 1243 there. Captures and
  gate measurements in this batch come from that browser.

| Component | State |
|---|---|
| `visuals/ObjectHandleVisualizer.tsx` | not started |
| `diagrams/AnimatedUvmSequenceDriverHandshakeDiagram.tsx` | not started |
| `visualizers/CoverageCrossExplorerVisualizer.tsx` | not started |
| `ui/DebuggingSimulator.tsx` | not started |
| `visuals/ConstraintSolverExplorer.tsx` | not started |
| `visualizers/ConstraintSolverHeatmapVisualizer.tsx` | not started |
| `visuals/VIPReuseVisualizer.tsx` | not started |
| `visuals/AnalysisBroadcastVisualizer.tsx` | not started |
| `exercises/SequencerArbitrationSandbox.tsx` | not started |
