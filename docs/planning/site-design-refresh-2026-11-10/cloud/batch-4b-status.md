# Figures batch 4b: status

- Released in checkpoint 42 (lead, 2026-12-10): `RegionLadder`, `RegionStrip`, `TraceNarration`, `SVSchedulerRegionVisualizer`,
  `TimeSlotRegionMap`, `TestbenchDriveComparison`, `TimeSlotTraceVisualizer` (G14 ruling in `batch-4b.md`). Held:
  `InteractiveCode` (Monaco: needs a gate change).
- Branch: `figures/batch-4`, cut from `curriculum-quality-program` at `42ed5f9d`; batch 4b continues it from the batch 4
  wrap (`d73a2604`). Base commit for every gate run: `42ed5f9d484baa03af8888fb2a46a505ab9e8234` (gate bases from
  `fb359cdf`; none new).
- State: the three shared scheduler parts are restyled; the five batch-4 components the lead held in checkpoint 41 now
  have every part they own or share in the new look (the kit and Monaco aside). Independent review: 1 fault, fixed and
  checked closed; 35 minor findings. Gate record taken by the wrap job on 2026-12-10: 11 of 26 embeds pass; the
  failures are G14 on the unchanged kit `StepWaveform` (7), Monaco inside `InteractiveCode`, the same on the base (7),
  and `RegionTraceExercise`'s missing focal declaration (1). End of job: `npx tsc --noEmit -p .` exit 0; `eslint`
  clean on every changed `.ts`/`.tsx`; 12 unit-test files, 221 of 221 pass.
- AFTER captures at the head (23 runs, 390 and 1440, both themes, all states): default height unchanged in 24 of 24
  visuals; operated states of the trace and scheduler visualizers differ only after Play, by the step playback
  stopped on; one capture timeout (F4C `TimeSlotTraceVisualizer`, 1440 dark).
- Report: `batch-4b.md` in this folder. Figure tracker files not regenerated (the lead does that at the release).

| Component | Commits | Gates (wrap record) | Review | Open |
|---|---|---|---|---|
| `visuals/scheduler/TraceNarration.tsx` (part) | `9f6f3a64`, write-up `c7196681` | its users below | none of its own | none |
| `visuals/scheduler/RegionLadder.tsx` (part) + one class in `RegionTraceExercise.tsx` | `54e6482a`, write-up `519b5694` | its users below | minor B2, B32, B33 | current rung cyan whatever its family (lead's decision, with R10); badge gap at the 300 px floor |
| `visuals/scheduler/RegionStrip.tsx` (part) + `px-1` in `TestbenchDriveComparison.tsx` | `8581dcc9`, write-up `eca51912` | its user below | minor B10, B11, B16 | layout decisions (box spill, stagger, neutral segments under 3:1); forced colours not tried |
| `visuals/TimeSlotTraceVisualizer.tsx` + `scheduler/FoldedSlotView.tsx` | batch 4 `f2c4849f`; not edited in 4b | 1 of 8 pass (F3A@811); 7 fail G14 only (kit `StepWaveform`) | minor B4, B5, B6, B17, B18, B20, B21, B25, B28, B31 | G14 ruling; kit `StepWaveform`; chooser hue; 5 configurations off reserve before any batch |
| `visualizers/SVSchedulerRegionVisualizer.tsx` | batch 4 `e2af68df`; fix `2176fdae`, write-up `4d5089db` | 3 of 3 pass | fault B1 closed; minor B2, B7, B8, B30 | light-theme row banding; family hues (R10) |
| `visuals/TimeSlotRegionMap.tsx` | batch 4 `220ef5a4`; not edited in 4b | 4 of 4 pass | minor B3, B24 | card cyan for every region (lead's decision); 390 height follows the rung |
| `visuals/TestbenchDriveComparison.tsx` | batch 4 `0e02a931`; `px-1` in `8581dcc9` | 2 of 2 pass (G14 REVIEW notes) | minor B9, B19, B35 | four rose marks in the race card |
| `ui/InteractiveCode.tsx` | batch 4 `e7f1cbc0`, `b2707405`; gate fix `a2667cb9` | 0 of 7 pass: G14 in 7, G11 in 6, G12 in 5 (all on the base too), G5 in 3 (Monaco rows, newly sampled) | minor B12, B13, B14, B22, B23, B27, B29, B34 | Monaco ruling (gate change or G5 entries); sticky scroll; 4 embeds off reserve before any batch |
| `visuals/RegionTraceExercise.tsx` (other ladder user, old look) | one class in `54e6482a` | 1 of 2 pass; @1049 fails G14 (no focal part) | B33 | its own restyle |
