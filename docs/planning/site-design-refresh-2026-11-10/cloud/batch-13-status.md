# Figures batch 13: status

Branch `figures/batch-13` (`TASKS.md` row 18, the follow-ups; H1 to H12). Both stages and both wrap runs are done,
2026-12-24. Not yet released. Checkpoint 61 (`c3e569b05`) is merged in and is the gate base now. Details in `batch-13.md`:
"What each job did" for the first stage, "Second stage" at the end for the second.

- **First stage**: H1 to H9, H11 and H12 done. H10 (the React warning) was recorded, and fixed in the second stage: the
  gate waits for hydration before it opens `<details>`.
- **Second stage**: the six old-look values in five components (nine embeds) are in the new look: `DecisionLab` qualifiers,
  `TimingControlExplorer` wake, `EventRegionGame` first-read, `SvaSequenceWaveformVisualizer` flop-output-low,
  `ScoreboardMatchingVisualizer` default and debug. Four small faults fixed: `StreamPackLab` code screen in light, the
  `sel` label in `LogicStateDiagram`, the page-wide rules of `wavedrom-surface.ts`, the gate's hydration wait.
- **Gate record** of the second stage on `95af16118`, `--only` per embed: 26 embeds, 26 pass every required gate; the
  frozen lessons show 0 new findings. The first stage's record (33 embeds, 23 with only G14's pixel floor, S19) was
  against `4fe22bf15`.
- **Checks**: tsc and eslint clean; 10 test files, 338 of 338. `generate:curriculum` left a diff in
  `src/generated/reading-time.json` (three hashes, from the first stage's lesson edits); the regenerated file is committed.
- **Not gated** for want of a base: I-SV-4A index:571, I-SV-4B index:1030, F2A index:225 and :1812.
- **Next, for the lead**: the review of the images, the full-lesson gates (none was run), the rulings listed under both
  "Still open" headings, a full recap sweep, the figure tracker, `TASKS.md` and the release.
- Evidence images are in the worktree under `test-results/design-previews/batch-13/` (not committed). The dev server on
  port 3210 was left running.
