# Cloud batch 1: status

- Branch: `claude/sleepy-wozniak-ui21rs` (the cloud session may push only its own branch, so the work is here and
  not on `figures/cloud-batch-1`). It starts from `curriculum-quality-program` at `74244ea`.
- Base commit for every gate run: `74244eadf55fc5bdbb214824811b8be7226036ce`.
- State: complete. All nine components are committed and pushed; none is stuck. End of job: `npx tsc --noEmit -p .`
  clean, `eslint` clean on the nine files and their tests, `.gitignore` untouched, nothing pushed to `main` or
  `curriculum-quality-program`, no pull request opened.
- Integration branch: at the last push `curriculum-quality-program` was three commits ahead of `74244ea`. They
  touch none of the nine component files, and a trial merge of this branch with it has no conflicts.
- Report: `batch-1.md` in this folder (it starts with how the evidence was taken; read that first).
- Gate bases (`reports/<lesson>.74244eadf55f.base.json`) for all 35 lessons are committed, so a reviewer can
  rerun any gate with `--base 74244ea`. Seven of them could only be captured with a taller browser window on the
  cloud machine; `batch-1.md` names them. Captures are not committed.
- Browser note: the project's Playwright (1.58.2) asks for Chromium revision 1208; the cloud machine has revision
  1243 (Chromium 158) pre-installed and no download is allowed, so 1208 is an alias of 1243 there.

| Component | State |
|---|---|
| `visuals/ObjectHandleVisualizer.tsx` | done: commits `a719273` and `745fc1d` (type-only follow-up), gate passes in all 13 embeds |
| `diagrams/AnimatedUvmSequenceDriverHandshakeDiagram.tsx` | done: commit `b8faf36`, gate passes in all 11 embeds |
| `visualizers/CoverageCrossExplorerVisualizer.tsx` | done: commit `5d4f6de`, gate passes in all 6 embeds |
| `ui/DebuggingSimulator.tsx` | done: commit `b0509fe`, gate passes in all 5 embeds |
| `visuals/ConstraintSolverExplorer.tsx` | done: commit `8274f60`, gate passes in all 6 embeds |
| `visualizers/ConstraintSolverHeatmapVisualizer.tsx` | done: commit `40ba4c7`, gate passes in all 7 embeds |
| `visuals/VIPReuseVisualizer.tsx` | done: commit `bc9e3f7`, gate passes in all 4 embeds |
| `visuals/AnalysisBroadcastVisualizer.tsx` | done: commit `60cb951`, gate passes in all 5 embeds |
| `exercises/SequencerArbitrationSandbox.tsx` | done: commit `d308803`, gate passes in all 4 embeds |
