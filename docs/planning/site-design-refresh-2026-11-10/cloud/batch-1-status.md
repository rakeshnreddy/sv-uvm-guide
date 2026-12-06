# Cloud batch 1: status

- Branch: `claude/sleepy-wozniak-ui21rs` (the cloud session may push only its own branch, so the work is here and
  not on `figures/cloud-batch-1`). It starts from `curriculum-quality-program` at `74244ea`.
- Base commit for every gate run: `74244eadf55fc5bdbb214824811b8be7226036ce`.
- State: in progress. One of nine components is committed.
- Report: `batch-1.md` in this folder (it starts with how the evidence was taken; read that first).
- Gate bases (`reports/<lesson>.74244eadf55f.base.json`) for all 35 lessons are committed, so a reviewer can
  rerun any gate with `--base 74244ea`. Seven of them could only be captured with a taller browser window on the
  cloud machine; `batch-1.md` names them. Captures are not committed.
- Browser note: the project's Playwright (1.58.2) asks for Chromium revision 1208; the cloud machine has revision
  1243 (Chromium 158) pre-installed and no download is allowed, so 1208 is an alias of 1243 there.

| Component | State |
|---|---|
| `visuals/ObjectHandleVisualizer.tsx` | not started (its last BEFORE captures are being taken) |
| `diagrams/AnimatedUvmSequenceDriverHandshakeDiagram.tsx` | not started (its last BEFORE captures are being taken) |
| `visualizers/CoverageCrossExplorerVisualizer.tsx` | in progress |
| `ui/DebuggingSimulator.tsx` | not started (its last BEFORE captures are being taken) |
| `visuals/ConstraintSolverExplorer.tsx` | done: commit `8274f60`, gate passes in all 6 embeds |
| `visualizers/ConstraintSolverHeatmapVisualizer.tsx` | in progress |
| `visuals/VIPReuseVisualizer.tsx` | not started (its last BEFORE captures are being taken) |
| `visuals/AnalysisBroadcastVisualizer.tsx` | not started (its last BEFORE captures are being taken) |
| `exercises/SequencerArbitrationSandbox.tsx` | not started (after the handshake diagram, whose parts it reuses) |
