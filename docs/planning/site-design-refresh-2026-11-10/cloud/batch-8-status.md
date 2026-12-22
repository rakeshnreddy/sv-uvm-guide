# Figures batch 8: status

Branch `figures/batch-8`, base `0d2a422a7`, gate bases `c578f270c`, checkpoint 56 merged in `4d88123dc`. Closing stage
on the lead's rulings (S1 to S18, V1 to V12) done, 2026-12-21. Gate record on `4d74261fc` (last source change
`cfaeee711`): **19 of 19 embeds pass every required gate**; no exception needed. tsc clean; eslint clean on every changed
`.ts` and `.tsx` file; 106 of 106 unit tests pass (ten files with `a11y-phase0`). First review: 4 faults from two causes
fixed and closed by the checker. Closing-stage review: no fault, 12 minor findings (R1 to R12), none fixed, no checker
ran; two need the lead (R1, R2). 85 release files against the base, 29 of them this batch's own. Not yet released.
Details in `batch-8.md`, "Closing stage (2026-12-21)".

- `TelemetryEventBusVisualizer`: `b312831e0`, review fix `d715d575b`, closing `cfaeee711` (V4 Knobs legend inside the
  tray, absolute in a relative fieldset; V11 ring segments overlap the seam by 1 px), write-ups `90cdb65fa`,
  `9525fc307`, `4d74261fc`. Gates: @335 (I-UVM-1D), @690 (A-UVM-9), @114 (E-DBG-1) PASS (REVIEW G14, S1). Heights 1677 /
  1123 at 390 / 1440 against reserved 1676 / 1122. Open: R12 (1 px glow step at the first seam, seen only enlarged); a
  real Safari device and Firefox not checked.
- `UvmPhasingDiagram`: `b734978ce`, closing `f7f45f259` (V1 false-pass verdict rose at rest with foreground words; V2
  code-line toggles as code-ink outline chips, edited chip `border-primary`; V10 label placement, halo under the end and
  timeout lines, 11 px text at 360, narrow drawing 150 units tall), write-ups `41399fee2`, `2bf1f40fb`. Gates: @363
  (I-UVM-1C), @495 (A-UVM-6), @467 (E-UVM-ML-1) PASS. Default heights on reserved. Open: R1 (edited chip mark in light),
  R3 (narrow Lost response labels read as one block), R4 (tick labels and ▲/■ touch at 360), R8 (PH_TIMEOUT label 1 px
  from the line's glow), R9 (empty band in the wide drawing at 1440), R10 (evidence gap, closed by the reviewer's own
  captures).
- `AxiChannelHandshakeVisualizer`: `f3a007e68`, write-up `99501d3e5`; no closing work (V12). Gates: @433 (B-AMBA-2),
  @203 and @367 (B-AXI-1), @220 (E-PYUVM-1) PASS (kit waveform notes only). Open: kit requests only.
- `AxiDeadlockSimulator`: `86a6eda7c`, closing `a40b87bb3` (V9 badges after all lines, badge placement clear of lines and
  nodes, line gaps under badges, graph centred; V4 both legends on their own band), write-ups `a68239421`, `614594a6c`.
  Gates: @757 (B-AMBA-2), @394 (B-AMBA-F3), @122 (B-AXI-5) PASS; G12 26, 24, 26 findings to 0; G2 0 differences.
  Heights within 2 px of reserved. Open: R7 (badges can stand 2 units apart; a cluster at 390 in the B-channel graph).
- `MultiAgentCoordinationVisualizer`: `108c092b2`, closing `3ef09ac05` (V2 selected suspect `border-primary`, focus
  `ring-code-foreground`; V8 debug ring inset), write-ups `d5b380628`, `2e7479069`. Gates: @437 and @795 (A-UVM-8), @375
  (A-UVM-9) PASS (REVIEW G14 on @795; kit notes on @437 and @375). V6 and V7 not possible through the kit (kit requests).
  Open: R2 (the inset ring redefines `--muted-foreground` locally, a colour change V5 had not allowed: lead), R1, R5,
  R6 (kit), R11 (operated states not seen with the final ring colour; last edit not re-proved).
- `AxiMemoryMathVisualizer`: `98ead1110`, review fix `55aac2a15`, closing `1facce354` (V3 verdict at rest; V4 WSTRB
  legend on its own band), write-ups `f8f61e12b`, `e95df810b`. Gates: @405 (B-AMBA-F3), @143 (B-AXI-2), @426 (B-AXI-5)
  PASS (REVIEW G14, S1). Default heights on reserved. Open: not captured in WebKit after the legend change; the same
  `cn()` outline defect in `ConstraintSolverHeatmapVisualizer` and `LogicStateDiagram` (outside the batch).
- Deferred, not restyled: none. Shared parts: none. Figure tracker not regenerated (the lead does it at the release).
