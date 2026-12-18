# Figures batch 9: status

Branch `figures/batch-9`, base `ff51a686`, gate bases `86eb96ca2`. Gate record on `812647c25` (wrap job, 2026-12-18):
7 of 7 embeds pass. tsc clean, eslint clean on the four changed files, 74 of 74 unit tests pass (seven files with
a11y-phase0). Review: 1 fault (fixed in `812647c25`, checker: closed), 22 minor findings left open. 17 release files.
Not yet released. Codex task 6 lists all four components: settle the overlap before release. Details in `batch-9.md`.

- `TemporalLogicExplorer`: `f4ae2b6e7`, write-up `4f7e91a11`. Gates: @277 (I-SV-4A) PASS, @96 (I-SV-4B) PASS (kit
  `CycleWaveform` notes only). Review: minor 8 (resting rose rims beside the focal card), 19 (VACUOUS, PENDING and
  DISABLED cards never seen on the page). Open: those two; kit waveform requests (15).
- `AxiIdOrderingVisualizer`: `98544a893`, write-up `199859ffc`. Gates: @294 (B-AXI-3) PASS, @512 (B-AMBA-F3) PASS (kit
  `CycleWaveform` notes only). Review: minor 6 (focal ring around plain text), 7 and 20 (focal block crowded by the
  cancelling margins), 16 (double-alpha tray shadow, copied from earlier batches), 21 (no focal part before the first
  Send). Open: those; kit waveform requests (15); revealed heights not paired with a BEFORE.
- `ConfigDbExplorer`: `85de0dc74`, review fix `812647c25`, write-ups `b467540d7`, `abe27fdf3`, `812647c25`. Gates: @296
  (I-UVM-2C) PASS, @210 (A-UVM-7) PASS (REVIEW G14, S1). Review: fault 1 (focal ring 8 px low) closed by the checker;
  minor 2 and 17 (ring is `border-fig-generic`, weaker than the cyan rim), 12 and 13 (pre-existing field borders and
  20 px summary), 18 (AFTER captures predate the last rim edit). Open: those; no BEFORE for @210 at 1440; kit
  `PredictionPrompt` literal amber Lock in button.
- `MethodologyPhaseVisualizer`: `2a1d75689`, write-up `876769a95`. Gate: @479 (E-CUST-1) PASS (REVIEW G14, S1). Review:
  minor 3 (filled `exec_task` button on the code screen), 4 and 22 (ring on the whole tray, raised amber chip inside),
  5 (custom phase violet to amber), 10 and 23 (target schedule not outlined when `add()` fails), 11 (code line 12 at 390,
  base layout), 16 (double-alpha tray shadow). Open: the rulings on 3, 5, 10; the fixes 4, 22, 16.
- Deferred, not restyled: none.
