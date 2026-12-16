# Figures batch 7: status

Branch `figures/batch-7b`, base `ed12fb19` (checkpoint 48), gate bases `18c3c7d0`. Wrap job 2026-12-16: gate 7 of 9 embeds
pass; tsc clean, eslint clean on the six changed files, 73 of 73 unit tests pass (nine files with a11y-phase0). Not yet
released. Details in `batch-7.md`.

- `RalRegisterMapVisualizer` (shared part): `838eaa9b`, write-up `57118406`. Gates: @406 (A-UVM-4A) PASS, @271 (A-UVM-4B
  frontdoor-vs-backdoor) PASS (REVIEW G14 notes, S1). Review: minor only (fix cards past the panel at 390 in Debug; ringed
  table cut at 1440; 9 px tags from 640 px up; rose body under "✓ no UVM_ERROR"; literal suspect buttons; a duplicate-key
  warning in the Sandbox, probably base). Open: those minors, for rulings or a closing stage.
- `BindDirectiveVisualizer`: `fcfe0748`, write-up `173bc8af`. Gate: @346 (I-SV-4C) PASS (REVIEW G14, S1). Review: minor
  only (ring on the whole recessed well rather than the bound node; kit PredictionPrompt option overflow). Open: those.
- `GenerateElaborationVisualizer`: `6d653806`, write-up `e9ca5e89`. Gate: @438 (I-SV-6) PASS (REVIEW G14, S1). Review:
  minor only (resting chips keep full amber borders; ring 2 px from the neighbour chip; leftover `data-fig-wrap`; 20 px
  checkbox rows, base). Open: those; the 36 AFTER captures predate the last `!m-0` edit.
- `RALPredictorVisualizer`: `4b8581e0`, review fix `88a6597e`, write-up `75531f1e` (+ review-fix section in `88a6597e`).
  Gates: @237 and @649 (A-UVM-4B) PASS. Review: fault F2 (code-screen ring in light) fixed in `88a6597e`, checker:
  closed; fault F1 (kit BlockDiagram focal part unreadable at 390) still open, kit request. Minors: grey modes table slab
  at 390, ring stays on Debug code after a fix, Debug code column wrapping (base). Open: F1 and the minors.
- `PowerDomainVisualizer`: `4e279d72`, write-up `2b9f584d`. Gates: @302 (I-SV-8) and @169 (E-PWR-1) FAIL on G14 only
  (0.00% on the unchanged kit CycleWaveform after the reveal; propose accept under S1). Review: minor only (amber save /
  restore marks; resting violet cells at full outline; ring thinner than the cell's outline and in foreground, not
  fig-generic; role tint under the X hatch; untested tablet height of the recomposed schematic; kit CycleWaveform at
  390). Open: the G14 ruling, the +163 px operated growth at 390, those minors.
- `AmbaFamilyExplorer`: `51d6a01b`, write-up `6a97893b`. Gate: @633 (B-AMBA-1) PASS (REVIEW G14, S1). Review: minor only
  (resting channels keep full indigo borders; ring tight on its neighbours; grey slab weight in light; comparison cut at
  1440, base; 20 px summary target, base). Open: those.
- Deferred, not restyled: `TemporalLogicExplorer`, `ConfigDbExplorer`, `AxiIdOrderingVisualizer`,
  `MethodologyPhaseVisualizer` (gate bases committed in `18c3c7d0`).
