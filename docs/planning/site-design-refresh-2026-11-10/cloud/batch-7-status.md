# Figures batch 7: status

Branch `figures/batch-7b`, base `ed12fb19` (checkpoint 48), gate bases `18c3c7d0`. Closing stage 2026-12-16 on the
lead's rulings D1 to D7 (`78b9cd5a`, `bc7b5c09`, `333146f7`, `b132bdec`; write-ups `1de1e0c2`, `fe666080`). Gate record
on `fe666080`: 7 of 9 embeds pass; the two `PowerDomainVisualizer` embeds fail G14 only, accepted under D1. tsc clean,
eslint clean on the six changed files, 73 of 73 unit tests pass (nine files with a11y-phase0). Closing review: no
faults, 13 minor findings, left for a later pass. 30 release files. Not yet released. Details in `batch-7.md`, section
"Closing stage (2026-12-16)".

- `RalRegisterMapVisualizer` (shared part): `838eaa9b`, write-up `57118406`; not changed in the closing stage. Gates:
  @406 (A-UVM-4A) PASS, @271 (A-UVM-4B frontdoor-vs-backdoor) PASS (REVIEW G14, D2; NOTE G7 12 existing classes, D6).
  Open, later pass: fix cards past the panel at 390 in Debug (1); ringed table cut at 1440 (2, base); 9 px tags from 640
  px up (18); duplicate-key warning in the Sandbox (19, probably base). Accepted: rose body under "✓ no UVM_ERROR" (D5;
  the line is already `text-foreground`), literal suspect buttons (D6).
- `BindDirectiveVisualizer`: `fcfe0748`, write-up `173bc8af`; not changed in the closing stage (it had no
  `data-fig-wrap`). Gate: @346 (I-SV-4C) PASS (REVIEW G14, D2). Open, later pass: ring on the whole recessed well rather
  than the bound `chk_inst` chip (11, C13); kit PredictionPrompt option overflow (12, 20).
- `GenerateElaborationVisualizer`: `6d653806`, closing `333146f7`, write-ups `e9ca5e89`, `fe666080`. Resting chips 80%
  amber rim and muted text; ring 3 px out with a 7 px band (list spacing `space-y-2.5`); `data-fig-wrap` removed; 36
  fresh AFTER captures. Gate: @438 (I-SV-6) PASS (REVIEW G14, D2). Open: resting rim still bright in dark (C1, needs a
  rest-rim token or a ruling); kit option overflow (12, C2); captures cover one revealed configuration (C3); 20 px
  checkbox rows (24, base); focus drop at the channel minimum (22, base).
- `RALPredictorVisualizer`: `4b8581e0`, review fix `88a6597e`, closing `bc7b5c09`, write-ups `75531f1e`, `1de1e0c2`.
  The ring moves to the rerun verdict once a fix is chosen. Gates: @237 and @649 (A-UVM-4B) PASS (NOTE G7 19 existing
  classes, D6). F1 (kit BlockDiagram at 390) accepted under D4, kit request. Open, later pass: verdict ring 5 px past
  the column edge (C8); grey modes table slab at 390 (3); Debug code column wrapping (5, C10, base). The gate does not
  reach Debug.
- `PowerDomainVisualizer`: `4e279d72`, closing `78b9cd5a`, write-ups `2b9f584d`, `1de1e0c2`. Resting registers in a
  neutral outline, ring 3 units in foreground over a 2-unit cell outline, no role tint under the X hatch, schematic
  recomposed at 300 x 176 so the 390 operated states are +3 px over the base (was +163). Gates: @302 (I-SV-8) and @169
  (E-PWR-1) FAIL on G14 only (kit CycleWaveform), accepted under D1. Open, later pass: switch stub reads as a dot (C4);
  resting registers lose the violet role in dark (C5, recorded); tight lower-left corner (C6, recorded); tablet width
  not measured (27, C7); bare panel at 1440 (16, base); kit CycleWaveform requests (15, 26). Accepted: amber save /
  restore marks (13, D6).
- `AmbaFamilyExplorer`: `51d6a01b`, closing `b132bdec`, write-ups `6a97893b`, `fe666080`. Resting channels and Lacks
  cards at a 70% rim with muted names; rings clear their neighbours (grid `gap-3`). Gate: @633 (B-AMBA-1) PASS (REVIEW
  G14, D2). Open, later pass: Lacks cards still carry more colour than the best-fit card (C11); their rose rim is not
  gate-measured (C12); grey slab weight in light (10); comparison cut at 1440 (9, base); 20 px summary target (25,
  base).
- Deferred, not restyled: `TemporalLogicExplorer`, `ConfigDbExplorer`, `AxiIdOrderingVisualizer`,
  `MethodologyPhaseVisualizer` (gate bases committed in `18c3c7d0`).
