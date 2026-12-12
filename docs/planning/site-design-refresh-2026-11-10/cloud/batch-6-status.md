# Figures batch 6: status

- Released in part as checkpoint 44 (2026-12-11): `LoopTracer`, `DeferredReportVisualizer`, `SelfCheckBenchLab`, and
  `RunEndingExplorer` with `SchedulerLoopView` (12 embeds). `TimescaleLab` and its test are held on `figures/batch-6`
  (head `a70381fc`) for a closing stage; see "Lead's decision on the release" in `batch-6.md` (rulings T1 to T16).
- Branch `figures/batch-6`, cut from `curriculum-quality-program` at `196de72c` (checkpoint 43), which had
  not moved by the wrap. Base commit for every gate run: `196de72c7eb51089720bba50e128d9bded559731`; gate bases of the five
  lessons in `a80ab119`.
- State at the wrap (2026-12-11): five interactives and the shared `SchedulerLoopView` restyled, 20 embeds in 5 lessons
  (F2C flow-control, F2D, F2E, F3A, F3B). Words and behaviour proved unchanged in jsdom after each component's main
  edits (not walked: `aaf4d3a3`, one class string, and the review fix `238f134d`, whose diff the wrap job read). Every
  default state sits on its reserved height; no operated state grows in the final code.
- Review: 33 findings (W1 to W33), 5 faults, all in `TimescaleLab`. W1, W2, W3 and W24 were fixed in `238f134d` and
  checked closed; fault W18 (the TripleRuler "now" label across its well's top edge) is still open. Of the 28 minor
  findings W19 and W26 are answered, W4 and W14 partly; the rest are open (decisions for the lead, kit requests and
  small fixes).
- Gate record taken by the wrap job on 2026-12-11 (head `c9c8a061`, last source commit `238f134d`): 12 of 20 embeds
  pass. Failures: `RunEndingExplorer@630` G14 on the unchanged `ProcessLanes` (S1 proposed); `SelfCheckBenchLab@1497`
  and `TimescaleLab@2182` G5 unmeasured text behind the base's or kit's scrollers (R3 proposed); `TimescaleLab` @663,
  @1151, @1666 and @1975 G5 (the "now" label at 1.95:1 near W18, minor ticks at 2.75:1 in light, marks at 1.00:1 behind
  the scroller edge, six unidentified lines) and @1264 G5, G12 and G17 on the new focal lane. Four `TimescaleLab`
  failures need a component fix or a probe, not a ruling.
- End of the job: `npx tsc --noEmit -p .` exit 0; `eslint --max-warnings 0` clean on the 7 changed `.ts`/`.tsx`;
  7 unit-test files, 412 of 412 pass.
- Report: `batch-6.md` in this folder (gate record under Result; "Gate failures left" has a proposed ruling per
  failure). Figure tracker files not regenerated (the lead does that at the release). Evidence pruned to the contact
  and compare sheets of each component's `after/` folder and `TimescaleLab/after-fix/` (not committed).

| Component | Commits | Gates (wrap record) | Review | Open |
|---|---|---|---|---|
| `visuals/run-ending/SchedulerLoopView.tsx` (shared part) | `2a771c99`; write-up `6447210a` | drawn in `RunEndingExplorer`: F3A @603 passes (the whole loop view) | no fault; W6, W7, W8 decisions for the lead; W23 likely pre-existing | 2 literal tokens on the code screen (no code-screen token yet); ending panel hues (W6, W7); tray border (W8); revealed end states have no BEFORE height |
| `visuals/RunEndingExplorer.tsx` | `49fbcfd7`; write-up `753ceb30` | 2 of 3 pass; @630 fails G14 (`ProcessLanes`, unchanged; S1 proposed); @558 passes without the gate seeing the lanes | no fault; W11 decision; W22 likely pre-existing; W21 kit | lanes cursor as focal part (W11); F2D lanes never gated; `ForkJoinVisualizer` requests (opaque base, lane focal hook) |
| `visuals/TimescaleLab.tsx` and its test | `3c0b36aa`, `5d5284ba`, `4a78ac87`, review fix `238f134d`; write-ups `d49bfaea`, `c9c8a061` | 2 of 8 pass (@2359, @2677, measuring nothing); @663, @1151, @1666, @1975 fail G5; @1264 fails G5, G12, G17; @2182 fails G5 (unmeasured, R3 proposed) | faults W1, W2, W3, W24 closed; fault W18 open; minors W5, W20, W25, W27, W28, W29 open, W4 partly | W18 and gate failures 3 to 6 of `batch-6.md`; @2677 crossing chip never captured or measured; `238f134d` not walked in jsdom; @663 cursor out of view on a phone (as BEFORE) |
| `visuals/SelfCheckBenchLab.tsx` | `48677920`, `748dfb4b`, `aaf4d3a3`; write-up `915faa4b` | 3 of 4 pass (@722 for the first time); @1497 fails G5 (6 kit matrix headers behind the kit's scroller at 390; R3 proposed) | no fault; W12, W13, W30, W31 open; W14 partly | 27 literal tokens (controls, code-screen text; W31); no AFTER capture of @375 and @512 in `after/`, 390 light unseen; part of `after/` predates the last two commits |
| `visuals/LoopTracer.tsx` | `db8229b1`; write-up `0eebc962` | 3 of 3 pass | no fault; W9, W10 open; W21 kit | focal chip outweighed by the cyan box at @911 (W9); tray edges past the column (W10) |
| `visuals/DeferredReportVisualizer.tsx` | `d6a0f629`; write-up `982e226f` | 2 of 2 pass | no fault; W15, W16, W32 decisions; W17, W33 open; W21 kit | report hue (W15); "Printed so far" stays light (W16); controls tray as a stage (W32); doc comment placement (W33) |
