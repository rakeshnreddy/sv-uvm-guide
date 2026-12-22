# Figures batch 12: status

Branch `figures/batch-12`, base and gate base `822afc439` (checkpoint 57). Follow-ups batch (F1 to F5, no drawing
stage). Closing stage done, 2026-12-22. Gate record on `b3fff3168` (last source change `7cbf989de`): **20 of 46 embeds
pass every required gate; 26 fail**, each with the same line on the live base: 24 G14 "first drawing pixels" (0.00%, and
2.37 to 2.43% on AxiDeadlockSimulator), 2 G14 design declaration (`LogicStateDiagram@95`, `@123`), and G5 on
`ProtocolWaveform@459` and `@505` (16 below floor). S1 covers the kit and shared drawings; the rest need the lead. tsc
clean; eslint clean on every changed `.ts` and `.tsx` file; 21 test files, 290 of 290 pass, plus `waveform-studio` 13 of
13. Review: 4 faults, all fixed and closed by the checker; 10 minor findings, none fixed. 63 release files against the
base, all this batch's own. Not yet released. Details in `batch-12.md`, "Closing stage (2026-12-21)".

- F1 shadow value: `SVSchedulerRegionVisualizer` `3d618d779`; `scheduler/RegionStrip` `87ebd3b12`, `fd4f8f0fa` (glow
  softened after G5 drop); `InterfaceSignalFlow` `16eaf9621`, review fix `b6575dd0e` (S13, wells no longer past the
  column), registry fix `7cbf989de` (mobile reserve 2608); `AxiIdOrderingVisualizer` `55324b684`;
  `ClockingBlockSkewVisualizer` `6d8b1613e`; `FsmEdgeStepper` `ac604c494`, review fix `27aeca8f8` (traffic-light embed
  in the new look: G5, G6, G14 now pass); `MethodologyPhaseVisualizer` `46fcb67bc`; `ModportExplorer` `ede4e335f`;
  `InteractiveCode` `d82700642`. No `fig-obj-shadow)/` or `fig-obj-highlight)/` left in these files.
- F2: `LogicStateDiagram` `91b146de3` (current-cell ring now paints, foreground, inset; unit test).
  `ConstraintSolverHeatmapVisualizer` not changed (its ring paints through `outline-none`).
- F3: `UvmPhasingDiagram` `fa4f7dd54` (narrow tick step, response and end labels, glow clearance, marks apart, wide
  drawing 144 units). Gates PASS on all three embeds.
- F4: `AxiDeadlockSimulator` `ecf033bed`, review fix `135d3d145` (pair bow search: badge to line 4.11 or more and badge to
  badge 6.25 or more in all 256 graphs). G12 0, G2 0; G14 2.43% / 2.37%.
- F5: `src/lib/wavedrom.ts` `97ee8532e` (the skin's bare `text` rule scoped to its own svg; new test
  `tests/lib/wavedrom-skin-scope.test.ts`). Waveform captures pixel-identical; no hand-drawn figure's G5, G6 or G12
  changed except B-AXI-1 svg@388 and figure@1293, which F5 said to ignore.
- Open for the lead: G14 lines on component-own drawings that S1 does not name; `LogicStateDiagram@95` / `@123`
  declarations; the FsmEdgeStepper traffic embed's amber button and chips (S14) and its well's opacity (S12, not
  confirmed); minor findings C5 to C14; B-AXI-1 svg@388 and figure@1293 now show small text (for the batch that redrew
  them).
- Figure tracker not regenerated (the lead does it at the release). Evidence pruned to the contact sheets under
  `test-results/design-previews/batch-12/<Component>/close/` (not committed).
- Lead's rulings (2026-12-22): every gate line accepted or sent to the backlog (S19: no pixel-change floor where the
  base is already in the new look); C1 to C4 closed, C5 to C13 backlog; B-AXI-1 full gate on the merged branch: G6 0,
  G12 0; WaveformStudio draws the same as on the live site. In `batch-12.md`, "Lead's rulings after the closing stage".
