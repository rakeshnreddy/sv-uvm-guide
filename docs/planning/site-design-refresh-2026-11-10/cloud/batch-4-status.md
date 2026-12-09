# Figures batch 4: status

- Branch: `figures/batch-4`, cut from `curriculum-quality-program` at `42ed5f9d`. Base commit for every gate run:
  `42ed5f9d484baa03af8888fb2a46a505ab9e8234`. Gate bases for the 16 lessons committed first (`fb359cdf`).
- State: restyle complete for all ten components; independent review done (3 faults, 2 closed, 1 open: the shared
  `RegionLadder`). Gate record taken by the wrap job on 2026-12-09: 8 of 31 embeds pass; every failure is in an
  unedited shared part (`RegionLadder`, `RegionStrip`) or in Monaco. End of job: `npx tsc --noEmit -p .` exit 0;
  `eslint` clean on every changed `.ts`/`.tsx`; 14 unit-test files, 223 of 223 pass.
- Released in checkpoint 41 (lead, 2026-12-09): `ClockingBlockSkewVisualizer`, `ModportExplorer`, `InterfaceSignalFlow`,
  `RaceConditionDebugger`, `RaceDebugChallenge`. Held: the other five, until `RegionLadder` and `RegionStrip` are
  restyled and the Monaco findings of `InteractiveCode` are ruled on (see "Lead's decision" in `batch-4.md`).
- Report: `batch-4.md` in this folder. Figure tracker files not regenerated (the lead does that at the release).

| Component | Commits | Gates (wrap record) | Review | Open |
|---|---|---|---|---|
| `visuals/TimeSlotTraceVisualizer.tsx` + `scheduler/FoldedSlotView.tsx` | `f2c4849f`, write-up `dbce67cb` | 1 of 8 pass (F3A@811); 7 fail G5, G6, G12, G14, all in `RegionLadder` | fault R1 (ladder) open; minor R5, R6, R7, R23, R24, R34 | ladder restyle; order-tray legend notch; rest outlines heavier than focal |
| `visuals/ClockingBlockSkewVisualizer.tsx` | `8e49da30`, write-up `5ed7bef1` | 2 of 2 pass | minor R7, R8 / R26, R21, R25, R27, R28 | `cb.dout` label against hatch; label fallback geometry unchecked; 768 / 1280 heights unmeasured |
| `visualizers/SVSchedulerRegionVisualizer.tsx` | `e2af68df`, write-up `02295d59` | 0 of 3 pass; all fail G5, G6, G12, G14 in `RegionLadder` | fault R1 (ladder) open; minor R10, R18, R23, R32, R33 | ladder restyle; region family hues (lead's decision); template-literal class names |
| `ui/InteractiveCode.tsx` (+ `InteractiveCodeTheme.test.tsx`) | `e7f1cbc0`, `b2707405`, write-up `e4ff17ff` | 0 of 7 pass; G14 in all 7 (Monaco canvas), G11 / G12 / G5 in some (Monaco DOM) | minor R14, R16, R36, R37 | Monaco findings not proven against base; sticky scroll hides current step; four embeds off reserve before the batch |
| `visuals/ModportExplorer.tsx` | `0a86c03c`, fix `944f7a7c`; write-ups `f08b8849`, `ba8b806a` | 1 of 1 pass (G14 REVIEW notes) | fault R3 closed; minor R9, R25 | light-mode lit trace weak |
| `animations/InterfaceSignalFlow.tsx` | `dd0ca126`, write-up `69ca09d2` | 1 of 1 pass (G14 REVIEW notes) | minor R7, R15, R19, R20, R25 | default +32 px at 390 (before the batch; needs `lazy-mdx-interactives.ts`) |
| `visuals/TimeSlotRegionMap.tsx` | `220ef5a4`, write-up `665aa859` | 0 of 4 pass; all fail G5, G6, G12, G14, G15 in `RegionLadder` | fault R1 (ladder) open; minor R4, R13, R17 | ladder restyle (the figure's main drawing) |
| `visuals/RaceConditionDebugger.tsx` | `9acdfd3e`, write-up `f3fd544f` | 2 of 2 pass (G14 REVIEW notes on F3B) | minor R7, R24, R25 | F3B point drawn by kit `OutcomeGroups` (old look) |
| `visuals/TestbenchDriveComparison.tsx` | `0e02a931`, write-up `a8eaaede` | 0 of 2 pass; both fail G5, G12 in `RegionStrip` | minor R11, R22, R25 | `RegionStrip` restyle |
| `visuals/RaceDebugChallenge.tsx` | `8b5ab9d1`, fix `f8d0cd01`; write-ups `ec57e950`, `52e30e5c` | 1 of 1 pass (G14 REVIEW notes) | fault R2 closed; minor R12 / R31, R29, R30 | literal amber suspect buttons; rose for "passes here, rejected in review" (lead's decision) |
