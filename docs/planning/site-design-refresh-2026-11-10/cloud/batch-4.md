# Figures batch 4: ten interactives in the new figure look

Branch `figures/batch-4`, cut from `curriculum-quality-program` at `42ed5f9d`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`. The gate bases for the 16 lessons
(`reports/<lesson>.42ed5f9d484b.base.json`) were captured before any edit and committed first (`fb359cdf`). One
component commit (or two) and one write-up commit per component. State per component: `batch-4-status.md`.

## Lead's decision on the release (2026-12-09)

**Released in checkpoint 41: five components.** `ClockingBlockSkewVisualizer`, `ModportExplorer`,
`InterfaceSignalFlow`, `RaceConditionDebugger` and `RaceDebugChallenge` pass the gate on every embed (7 of 7), their
review faults (R2, R3) are fixed and checked closed, and the lead looked at the rendered before and after images of
`ClockingBlockSkewVisualizer@66` (light) and `RaceDebugChallenge@1062` (dark). The gate bases of the 16 lessons go
with them.

**Held on this branch: five components.** `TimeSlotTraceVisualizer`, `SVSchedulerRegionVisualizer` and
`TimeSlotRegionMap` draw their main picture with the shared `scheduler/RegionLadder.tsx`, which this batch did not
restyle (fault R1, still open): releasing them would put a new-look frame around an old-look drawing.
`TestbenchDriveComparison` waits for `scheduler/RegionStrip.tsx` in the same way. `InteractiveCode` fails G14 on
every embed and G5, G11 or G12 on some, all inside Monaco, and no gate run on the base shows whether those were
there before. Next step for all five: one restyle of `RegionLadder` and `RegionStrip` (the lead missed them when
the work orders were written: they are parts, not embeds, so the tracker did not list them), and a gate run of
`InteractiveCode` on the base to rule on the Monaco findings.

**Rulings.** R29 (rose for "Passes here, rejected in review" in `RaceDebugChallenge`): accepted. It is a verdict
on the learner's chosen fix, and batch 1 made the same call for `DebuggingSimulator` (a wrong fix is rose). R10 (the
region family hues of `SVSchedulerRegionVisualizer`): decided with the `RegionLadder` restyle.

## Result

Ten components are restyled: 31 embeds in 16 lesson files. Eleven source files changed (the ten components plus
`scheduler/FoldedSlotView.tsx`, which only `TimeSlotTraceVisualizer` imports), and one test expectation
(`tests/components/InteractiveCodeTheme.test.tsx`).

| Component | Embeds | Lessons |
|---|---|---|
| `visuals/TimeSlotTraceVisualizer.tsx` (+ `scheduler/FoldedSlotView.tsx`) | 8 | F2D, F2E, F3A, F3B, F3C, F4B, F4C, I-SV-4B multi-clocking |
| `visuals/ClockingBlockSkewVisualizer.tsx` | 2 | F4C, I-SV-3A coverage-options |
| `visualizers/SVSchedulerRegionVisualizer.tsx` | 3 | F3B (2), F4C |
| `ui/InteractiveCode.tsx` | 7 | F2D, F4B, I-SV-2B randomization-methods, I-UVM-3B virtual-sequences, B-AHB-2, E-INT-1, E-PERF-1 |
| `visuals/ModportExplorer.tsx` | 1 | F4B |
| `animations/InterfaceSignalFlow.tsx` | 1 | F4B |
| `visuals/TimeSlotRegionMap.tsx` | 4 | F3B, F3C, I-SV-4A immediate-vs-concurrent, I-SV-4C |
| `visuals/RaceConditionDebugger.tsx` | 2 | F3B, F3C |
| `visuals/TestbenchDriveComparison.tsx` | 2 | F2E, F3C |
| `visuals/RaceDebugChallenge.tsx` | 1 | F3C |

### Gate record (wrap job, 2026-12-09)

One unmodified `--only` run per embed, after every edit of the batch (HEAD `ba8b806a`), base `42ed5f9d`, against the
worktree's dev server, one at a time through `scripts/browser-slot.sh`. Each run took 19 to 44 s. **8 of 31 embeds
pass.** Every failure is listed and ruled on under "Gate failures left".

| Lesson | Embed | Gate, last line | Failing gates |
|---|---|---|---|
| `T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx` | `TimeSlotTraceVisualizer@280` | `FAIL — 4 of 11 gates failed` | G5, G6, G12, G14 |
| `T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx` | `TimeSlotTraceVisualizer@1191` | `FAIL — 4 of 11 gates failed` | G5, G6, G12, G14 |
| `T1_Foundational/F3A_Simulation_Semantics/index.mdx` | `TimeSlotTraceVisualizer@811` | `PASS — every required gate passed` | |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `TimeSlotTraceVisualizer@1442` | `FAIL — 4 of 11 gates failed` | G5, G6, G12, G14 |
| `T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx` | `TimeSlotTraceVisualizer@195` | `FAIL — 4 of 11 gates failed` | G5, G6, G12, G14 |
| `T1_Foundational/F4B_Interfaces_and_Modports/index.mdx` | `TimeSlotTraceVisualizer@437` | `FAIL — 4 of 11 gates failed` | G5, G6, G12, G14 |
| `T1_Foundational/F4C_Clocking_Blocks/index.mdx` | `TimeSlotTraceVisualizer@216` | `FAIL — 4 of 11 gates failed` | G5, G6, G12, G14 |
| `T2_Intermediate/I-SV-4B_Advanced_Temporal_Logic/multi-clocking.mdx` | `TimeSlotTraceVisualizer@325` | `FAIL — 4 of 11 gates failed` | G5, G6, G12, G14 |
| `T1_Foundational/F4C_Clocking_Blocks/index.mdx` | `ClockingBlockSkewVisualizer@570` | `PASS — every required gate passed` | |
| `T2_Intermediate/I-SV-3A_Functional_Coverage_Fundamentals/coverage-options.mdx` | `ClockingBlockSkewVisualizer@66` | `PASS — every required gate passed` | |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `SVSchedulerRegionVisualizer@524` | `FAIL — 4 of 11 gates failed` | G5, G6, G12, G14 |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `SVSchedulerRegionVisualizer@827` | `FAIL — 4 of 11 gates failed` | G5, G6, G12, G14 |
| `T1_Foundational/F4C_Clocking_Blocks/index.mdx` | `SVSchedulerRegionVisualizer@1152` | `FAIL — 4 of 11 gates failed` | G5, G6, G12, G14 |
| `T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx` | `InteractiveCode@1146` | `FAIL — 3 of 11 gates failed` | G11, G12, G14 |
| `T1_Foundational/F4B_Interfaces_and_Modports/index.mdx` | `InteractiveCode@335` | `FAIL — 4 of 11 gates failed` | G5, G11, G12, G14 |
| `T2_Intermediate/I-SV-2B_Advanced_Constrained_Randomization/randomization-methods.mdx` | `InteractiveCode@313` | `FAIL — 3 of 11 gates failed` | G11, G12, G14 |
| `T2_Intermediate/I-UVM-3B_Advanced_Sequencing_and_Layering/virtual-sequences.mdx` | `InteractiveCode@99` | `FAIL — 4 of 11 gates failed` | G5, G11, G12, G14 |
| `T3_Advanced/B-AHB-2_AHB_Pitfalls_and_Deadlocks/index.mdx` | `InteractiveCode@99` | `FAIL — 1 of 11 gates failed` | G14 |
| `T4_Expert/E-INT-1_Integrating_UVM_with_Formal_Verification/index.mdx` | `InteractiveCode@307` | `FAIL — 3 of 11 gates failed` | G11, G12, G14 |
| `T4_Expert/E-PERF-1_UVM_Performance/index.mdx` | `InteractiveCode@178` | `FAIL — 3 of 11 gates failed` | G5, G11, G14 |
| `T1_Foundational/F4B_Interfaces_and_Modports/index.mdx` | `ModportExplorer@394` | `PASS — every required gate passed` | (two G14 REVIEW notes) |
| `T1_Foundational/F4B_Interfaces_and_Modports/index.mdx` | `InterfaceSignalFlow@556` | `PASS — every required gate passed` | (two G14 REVIEW notes) |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `TimeSlotRegionMap@316` | `FAIL — 5 of 11 gates failed` | G5, G6, G12, G14, G15 |
| `T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx` | `TimeSlotRegionMap@141` | `FAIL — 5 of 11 gates failed` | G5, G6, G12, G14, G15 |
| `T2_Intermediate/I-SV-4A_SVA_Fundamentals/immediate-vs-concurrent.mdx` | `TimeSlotRegionMap@48` | `FAIL — 5 of 11 gates failed` | G5, G6, G12, G14, G15 |
| `T2_Intermediate/I-SV-4C_Checkers/index.mdx` | `TimeSlotRegionMap@801` | `FAIL — 5 of 11 gates failed` | G5, G6, G12, G14, G15 |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `RaceConditionDebugger@781` | `PASS — every required gate passed` | (two G14 REVIEW notes) |
| `T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx` | `RaceConditionDebugger@319` | `PASS — every required gate passed` | |
| `T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx` | `TestbenchDriveComparison@252` | `FAIL — 2 of 11 gates failed` | G5, G12 (and two G14 REVIEW notes) |
| `T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx` | `TestbenchDriveComparison@355` | `FAIL — 2 of 11 gates failed` | G5, G12 (and two G14 REVIEW notes) |
| `T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx` | `RaceDebugChallenge@1062` | `PASS — every required gate passed` | (two G14 REVIEW notes) |

Every run passed G2 (0 word differences against the base) and G7 (0 new literal paints). The result of each run is
the gate's own JSON under `test-results/design-previews/codex/<lesson>/` (not committed). The two `InteractiveCode@99`
embeds were run with their own lesson file, so each run gated its own embed. These results match what each drawer
reported for the same embed after its last edit.

### Checks at the end of the job

- `npx tsc --noEmit -p .`: exit 0, no output.
- `eslint --max-warnings 0` on every changed `.ts`/`.tsx` file (the eleven source files and
  `tests/components/InteractiveCodeTheme.test.tsx`): clean.
- Unit tests (`NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1`), the files the drawers
  touched or ran: `ClockingBlockSkewVisualizer`, `scheduler-visuals`, `time-slot-scenario-url`,
  `home/scheduler-frame`, `app/home-page`, `lib/sv-scheduler-scenarios-extra`, `lazy-mdx-heights`,
  `InteractiveCodeTheme`, `InteractiveCodeFallback`, `InteractiveCodeExtraction`, `CodeEditor`,
  `SVSchedulerRegionVisualizer`, `visuals/ModportExplorer`, `InterfaceSignalFlow`: 14 files, 223 of 223 pass.
- No lesson MDX, kit file (`src/components/visual-system/**`), gate script, exceptions file, existing baseline or
  `TASKS.md` was edited. The figure tracker files were not regenerated (the lead does that at the release).

## Rules applied to all

- No word, `aria-*` value, role, title, test id, form value or behaviour changes in any state. Each drawer proved it
  in jsdom with the base file (`git show 42ed5f9d:<file>`, a scratch copy) and the new file rendered side by side
  and walked the same way, comparing all text and every attribute at each step, plus a check of the check (one word
  changed in a copy must be caught). States compared: ClockingBlockSkewVisualizer 6,723; TimeSlotTraceVisualizer
  8,640; InteractiveCode 294; SVSchedulerRegionVisualizer 943 scripted plus 7,680 seeded steps; ModportExplorer 487;
  TimeSlotRegionMap 720; InterfaceSignalFlow 1,193; RaceConditionDebugger 1,944; TestbenchDriveComparison 1,296;
  RaceDebugChallenge 1,120. 0 differences in every one. The scripts are scratch files and are not committed.
- The default state keeps its outer height. In every embed the AFTER default equals the BEFORE default to the pixel
  at 390 and 1440 in both themes. No operated state grew, and no text was enlarged, so no 11 px legibility growth is
  claimed anywhere in this batch.
- Paint, depth and layout inside the same box only: padding and border widths are unchanged; heavier outlines are
  drawn with rings or box shadows, wells with box shadows or negative margins equal to their padding.
- Colour only through figure tokens and the protected role and state hues; no literal colour class was added (G7: 0
  new literal paints in every run). Code, logs and traces stay the dark code screen in both themes.
- One focal part per state (`data-fig-focus`), lit at full strength, raised and with a glow; other parts rest at 40%
  of their hue or in neutral glass. No focal part answers a prediction before the reveal.
- Shared parts used by other components were not edited: `scheduler/RegionLadder.tsx`, `scheduler/RegionStrip.tsx`,
  `scheduler/TraceNarration.tsx`, the kit parts (`PredictionPrompt`, `ValueChip`, `OutcomeGroups`, `CodeTrace`,
  `StepWaveform`, ...), `Button`, `CodeEditor`, the Monaco theme and `globals.css`.

## Decisions a reviewer may want to overturn

- **The shared region ladder is still in the old look** (see "Gate failures left"): no drawer was allowed to edit
  `RegionLadder.tsx`. It is the drawing `TimeSlotRegionMap` is about, so that component's restyle touched only the
  frame, a well and the side card.
- **Focal parts chosen per component, one rule for all embeds** where the component takes no prop:
  ClockingBlockSkewVisualizer the question edge's sample (I-SV-3A's words point more at the table);
  TimeSlotTraceVisualizer the race/deterministic verdict line (in F2D the words are about the two printed log
  values); SVSchedulerRegionVisualizer the region-map row of the current step (the entry is a button, which the gate
  does not measure); TimeSlotRegionMap the region card (the rung is drawn by the ladder); RaceConditionDebugger the
  verdict in F3C and none in F3B (the F3B point is drawn by the kit's `OutcomeGroups`); InteractiveCode the current
  step's card; InterfaceSignalFlow the deciding path step after the reveal; ModportExplorer the row of the signal
  the statement touches; TestbenchDriveComparison the racing `din = 7` card; RaceDebugChallenge the failing run
  card, then the fix grade.
- **Hue choices.**
  - SVSchedulerRegionVisualizer keeps cyan for the active set and violet for the reactive set, as the lesson's loop
    picture and the ladder do; violet's protected meaning is design, reactive-set code is testbench.
  - ModportExplorer: direction now has no hue (filled ink chip = drives, hollow chip = reads), after review.
  - `cb.dout` in ClockingBlockSkewVisualizer stays the sky info band.
  - A rejected fix in RaceDebugChallenge is rose where it was amber, including "Passes here, rejected in review"
    (a review finding notes that colour and words disagree there).
  - The "Deterministic is not the same as correct" note in RaceConditionDebugger is rose where it was amber; the
    split step is cyan where it was amber; the "Hardware reference" label is teal.
  - TimeSlotTraceVisualizer's process-order chooser is a neutral tray with the chosen order cyan (it was amber).
  - TimeSlotRegionMap's card is cyan for every region; its "In a testbench:" label is amber text.
- **ClockingBlockSkewVisualizer's timeline is drawn at a fixed scale** (1 unit = 1 px, 305 wide) so all four edges
  show; all its text is 11 px; at 1440 it leaves about 40 px of empty stage.
- **InteractiveCode's test expectation changed** from "card, no glass panel" to `glass-liquid fig-panel` (DESIGN.md
  section 12 allows quiet glass on interactive frames).
- **InterfaceSignalFlow's direction matrix** now tints the column of the current handle type with the cyan fill:
  paint only, but the table now responds to a control.
- **Commit attribution.** The component and write-up commits carry `Co-Authored-By: Claude Fable 5.2`, the line the
  task gave; the jobs ran on Opus 5.5. Not amended.

## Components

One section per component, as each drawer wrote it (`batch-4.parts/<Component>.md`, kept). Gate lines in these
sections are the drawer's own runs; the wrap job's record is the table under Result. "I" in a section is that
component's drawer.

## TimeSlotTraceVisualizer

Commit `f2c4849f`. Files: `src/components/visuals/TimeSlotTraceVisualizer.tsx` and
`src/components/visuals/scheduler/FoldedSlotView.tsx`. `FoldedSlotView` is imported only by this component, so it was
treated as part of it. The other scheduler parts (`RegionLadder`, `TraceNarration`, `RegionStrip`) are shared with
`SVSchedulerRegionVisualizer`, `TimeSlotRegionMap` and `RegionTraceExercise`, two of which other jobs in this batch
are restyling, so they were not edited. The kit parts inside the model (`CodeTrace`, `PredictionPrompt`,
`OutcomeGroups`, `StepWaveform`, `ValueChip`, `PlaybackControls`, `SegmentedControl`, `FidelityBadge`) were not edited.
Base commit for every gate run: `42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Idea and focal part

No embed has a caption. The idea comes from the lesson text around each embed. In every embed the focal part is the
verdict line (`data-fig-focus="verdict"`): "Race — N different results…" or "Deterministic — all N legal orderings
end the same way". It is the one result every lesson's text points to.

- F2D `index.mdx` @280 (`display-vs-strobe`): `$display` shows what a process saw when it ran; `$strobe` shows the
  settled slot. The printed log carries the values. The verdict (deterministic) says the difference does not come
  from the order.
- F2E `index.mdx` @1191 (`tb-nba-drive`, `tb-clocking-block`): a monitor that reads right after the edge sees the
  old value only because every writer uses `<=`. Focal: the verdict, deterministic in both scenarios.
- F3A `index.mdx` @811 (folded view, `f3a-one-edge`): steps 3 and 4 may swap, but the two printed lines stay the same.
  Focal: the verdict ("Deterministic — all 2 legal orderings…").
- F3B `index.mdx` @1442 (`gclk-interleave`, `gclk-enable`): which legal orders let flop `b` run before `a`'s update.
  Focal: the race verdict, with the outcome groups under it.
- F3C `index.mdx` @195 (eight scenarios): which scenarios race and which do not. Focal: the verdict for the chosen
  scenario.
- F4B `index.mdx` @437 (`tb-clocking-block`): the drive lands in Re-NBA and the read comes from Preponed. Focal: the
  verdict, deterministic.
- F4C `index.mdx` @216 (`tb-blocking-drive`, `tb-clocking-block`): racy drive against race-free clocking block.
  Focal: the verdict (race, then deterministic).
- I-SV-4B `multi-clocking.mdx` @325 (`shift-nba`): stage B reads `q1` before stage A's update lands. Focal: the verdict,
  deterministic.

### What changed

- The frame is the standard figure panel (`glass-liquid fig-panel`), with the tier field.
- Verdict (focal): a lit object at full strength, raised (shadow offset 7), with a soft glow. It is emerald when
  deterministic and rose for a race (error), the same meanings as before. The text is the primary colour and the
  ✓/⚠ glyph is in the hue's text token. Before, it was a flat tinted box in literal emerald or rose.
- Scenario tabs: the selected tab is a lit cyan object (cyan means active). Other tabs keep a plain outline in the
  secondary neutral with no fill. The fill is what tells selected from unselected (gate G15).
- Process-order chooser: it was literal amber, and amber means testbench or Z here. It is now a recessed tray. The
  chosen order is a lit cyan object; the others are neutral glass. The radio accent is the cyan token.
- Model-limit note: neutral glass.
- Region ladder: it now sits in a well (fill plus an inset hairline, no padding, so nothing moves). The drawing itself
  is unchanged.
- Log: still the dark code screen in both themes, with an inset shadow added. The border stays `border-border/70`.
  A `border-fig-generic` border was tried first; it measured 2.81:1 in light mode (G5), so it was reverted.
- Folded view (`FoldedSlotView`): the current event is the lit cyan object, raised and glowing. The ▶/◆ glyph tiles
  were literal cyan and amber; they are now neutral glass, told apart by their glyphs (the event kinds have no
  protected meaning). The `$time` and Δ chips are neutral glass. The slot box keeps its 2 px dashed border, now in
  the secondary neutral over a well. The detail card has a rim. The "prints …" lines were literal emerald (emerald
  means match) and are now the secondary text colour. The scheduler-choice sentence uses the `warning` token in
  place of literal amber.
- No literal palette class is left in either file.

### Proof (words and behaviour)

In jsdom, the base file (`git show 42ed5f9d:<file>`, with a base copy of `FoldedSlotView`) and the new file were each
put through the same seeded walk, and the results were compared. At every step the check compared all text and every
`aria-*` value, role, title, test id, id (normalised), name, type, value, min/max/step, disabled flag and form value
(input value and checked).

- Coverage: 9 configurations (the 8 embeds, plus `controlsPlacement="top"` as the landing page uses it). Each had 8
  seeded walks of up to 120 actions over every enabled control: clicks, arrow keys, slider and select changes, with
  playback timers advanced 0 to 1.5 s between actions.
- Result: 8,640 states compared, 0 differences. The run was repeated on the final file and again gave 0 differences.
- The check does catch a change: with one word ("Hide advanced") altered in a base copy, the walk reported it at the
  third entry.
- The scripts were scratch files and are not in the repository.

### Heights

Captures at 390 and 1440 in both themes, default plus 10 operated states (`--states all`, capped at 10), 44 per
embed. The default heights are equal to BEFORE in every embed, theme and width (0 px):

| Embed | 390 | 1440 |
|---|---|---|
| F2D @280 | 1707 | 1067 |
| F2E @1191 | 1896 | 1144 |
| F3A @811 | 1185 | 901 |
| F3B @1442 | 870 | 659 |
| F3C @195 | 1924 | 1248 |
| F4B @437 | 1747 | 1053 |
| F4C @216 | 1896 | 1144 |
| I-SV-4B @325 | 1772 | 1210 |

Operated states:

- These embeds show no height difference in any operated state: F3A and F3C (all 40 operated states each) and F2D at
  390 (all states).
- The other operated states differ only after the capture tool presses Play and then Pause. The examples are F3B 390
  pause/play (3821 → 3908), F2E 390 s05 to s10 (−68 to +89), F4B and I-SV-4B 390 s03 to s10, F2D, F2E and F4C 1440
  s05 to s10 (+14 to +16).
- In those states the playback stops at a step that depends on timing. Checked on F3B 390 dark: BEFORE paused at
  step 2/19 and AFTER at step 3/19, so the narration and the log differ.
- Every state before Play matches exactly. The restyle adds no padding, border width or text, so no state grows
  because of it.

The final edits came after the full AFTER round: the log border was reverted, and the fill was taken off the
unselected tabs. After them, F3C was captured again at default (390 and 1440, both themes). The heights were
unchanged (1924 / 1248) and the tabs were looked at in both themes.

### Gates (unmodified runs after the last edit, `--only`, base `42ed5f9d`)

| Embed | Last line | Failing gates |
|---|---|---|
| F2D @280 | FAIL — 4 of 11 gates failed | G5, G6, G12, G14 |
| F2E @1191 | FAIL — 4 of 11 gates failed | G5, G6, G12, G14 |
| F3A @811 | PASS — every required gate passed | — |
| F3B @1442 | FAIL — 4 of 11 gates failed | G5, G6, G12, G14 |
| F3C @195 | FAIL — 4 of 11 gates failed | G5, G6, G12, G14 |
| F4B @437 | FAIL — 4 of 11 gates failed | G5, G6, G12, G14 |
| F4C @216 | FAIL — 4 of 11 gates failed | G5, G6, G12, G14 |
| I-SV-4B @325 | FAIL — 4 of 11 gates failed | G5, G6, G12, G14 |

All embeds pass G2 (0 word differences), G7 (0 new literal paints), G11, G13, G15, G16 and G17.

Every remaining finding was checked in the gate JSON. Each one is inside the `RegionLadder` SVG
(`scheduler/RegionLadder.tsx`), which this job did not change, and none comes from markup in this component.

- G5: literal `slate`, `cyan`, `sky` and `violet` rung strokes are at 1.6 to 2.5:1 in light mode. The "reactive set ·
  repeat" label is at 2.9:1, and "sample values" is at 4.34:1 in dark mode.
- G6: the ladder's text at 390 is 6.9 to 10.8 px. The drawing is 368 units wide and has a 300 px minimum width.
- G12: the rotated "reactive set · repeat" label crosses its loop path.
- G14 "first drawing pixels 0.00%": the first drawing the gate isolates is the ladder SVG, and it is unchanged.

F3A uses the folded view, which has no ladder, and it passes. An earlier run of mine also failed G15, on the
unselected tabs (fixed), and G5, on the log border (reverted). Both were caused by my changes and both are fixed.

Fixing the four remaining gates means restyling `RegionLadder.tsx`. That file is shared with
`SVSchedulerRegionVisualizer`, `TimeSlotRegionMap` and `RegionTraceExercise`.

### Checks

- Unit tests: 6 files, 111 of 111 pass. The files are `scheduler-visuals`, `time-slot-scenario-url`, `home/scheduler-frame`,
  `app/home-page`, `lib/sv-scheduler-scenarios-extra` and `lazy-mdx-heights`. No test expectation changed.
- `eslint --max-warnings 0` is clean on both files.
- `npx tsc --noEmit -p .` printed nothing (clean for the whole tree at that moment).

### Decisions a reviewer may overturn

- The verdict line is the focal part in every embed, including F2D, where the lesson's words are about the two
  printed values in the log.
- The order chooser is no longer amber. It is a neutral tray with the chosen order in cyan, because amber is
  protected for testbench and Z. The kit `OutcomeGroups` "Scheduler choice" chip and the `PredictionPrompt` card are
  still amber.
- In the folded view, the ▶ evaluation and ◆ update tiles are no longer told apart by colour, only by glyph. The
  "prints …" lines lost their emerald colour.
- `FoldedSlotView.tsx` was edited as part of this component, since nothing else imports it.

### Unresolved

- `RegionLadder.tsx` (shared) still has the old look: literal palette colours, rung strokes under 3:1 in light mode,
  text down to 6.9 px at 390, and a label crossing its path. It causes G5, G6, G12 and G14 in seven of the eight
  embeds. It needs a restyle that is coordinated with the other users of the ladder.
- `TraceNarration.tsx` (shared with `SVSchedulerRegionVisualizer`) still uses literal `cyan` for its kind chip.
- Kit parts inside this model still paint with literal palette colours: `PredictionPrompt` (amber card and verdicts),
  `ValueChip` (cyan) and `OutcomeGroups`.
- The full AFTER set (`after/`) was taken before the last two edits. Only F3C was captured again after them, at
  default. The gates ran after the last edit.
- Captures are not committed (`test-results/design-previews/batch-4/TimeSlotTraceVisualizer/{before,after,after-final}`).

## ClockingBlockSkewVisualizer

Commit `8e49da30`. File: `src/components/visuals/ClockingBlockSkewVisualizer.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `T1_Foundational/F4C_Clocking_Blocks/index.mdx` | line 570, no props | `PASS — every required gate passed` |
| `T2_Intermediate/I-SV-3A_Functional_Coverage_Fundamentals/coverage-options.mdx` | line 66, no props | `PASS — every required gate passed` |

Each line comes from an unmodified `--only` run taken after the last edit. G5 minimums: text 5.51:1 and 5.68:1, marks
3.97:1 and 3.98:1. G6: no phone text under 11 px. G2: 0 differences. G7, G11 to G17: 0 findings.

One fix round was needed. The first F4C run (before the last edit) failed two gates:
- G6: the timeline text measured 10.9992 px. Layout rounds the drawing's height down to 1/64 px, which put the
  scale just under 1. The height is now rounded up to the next 1/64 px.
- G5: four kinds of mark were under the floor:
  - the `X` label on the rose hatch (2.83:1 dark, 3.32:1 light): it now sits on a small card chip;
  - the dashed edge guides (`muted-foreground/25`, 1.46 to 1.59:1): they are decoration, as in the kit's timing
    figures, so they are now `fig-fx`;
  - the dashed sample drop lines at 60% violet (2.71 to 2.80:1): they are now full violet;
  - the drive box's border at 50% amber (1.92 to 2.79:1): it is now full amber. The rose compile-error box
    border was raised to full rose in the same edit. That box is not in any captured state, so no gate measured it.

### Idea and focal part

The visual is a timing experiment. The learner sets the input skew, the output skew and the DUT's output timing,
then predicts what `cb.dout` reads after `@(cb)` at edge 3. After the reveal it shows the `cb.dout` row, a table
of three reading styles per edge, and how the drive lands.

- F4C (line 570). From the words: "▼ marks each photo, ◆ marks where a drive lands … Predict what `cb.dout` returns
  at edge 3." The explanation that follows says the photo "shows the value from before the edge". The point is
  where the photo is taken relative to the change of `dout`. Focal part: the ▼ sample of the question edge, with
  its drop line into the `dout` row (`data-fig-focus="question-sample"`).
- I-SV-3A coverage-options (line 66). From the words: "predict the value `x = cb.dout;` reads after `@(cb)`, then
  reveal the answer and its table. Notice which of the three reading styles the table marks as a race." The
  prediction is the same one, so the focal part is the same: the question edge's sample. The table that this
  lesson points to keeps its emphasis: the question row is tinted with the cyan fill, and every race cell is in
  rose text with its ⚠.

The component has no prop, so one focal part serves both embeds (see Decisions).

### What changed and why

- **Frame.** `VisualFrame` takes `fig-panel`.
- **Timeline stage.** The timeline's `<figure>` is the stage: a `fig-stage` well with a hairline and inset depth.
  Inside the drawing:
  - the traces sit on a waveform screen (`fig-well`);
  - the signal names sit on a faint label column, with hairline rules between rows (the kit's `CycleWaveform` look).
- **The timeline fits its column.** This is the main layout change. Before, the SVG had `min-w-[520px]`, but its
  column is about 313 px wide at 390 and about 350 px at 1440 (code and timeline sit side by side). So the drawing
  scrolled sideways at every width. Edge 3, the edge the question asks about, sat on the right border at 1440 and
  out of view at 390, and edge 4 was out of view at every width. Its text was 7.8 to 9.6 px.
  - Now the drawing is 305 units wide and drawn at exactly 1 unit = 1 CSS px, so all four edges show at both widths.
  - Every text in it is 11 px. The value labels were 10.5 units, the sample and axis labels 9 and 9.5 units, all
    shown at 0.87.
  - The vertical sizes are the old ones times 520/598, so the drawing's rendered height did not change in any
    state.
  - The horizontal scale went from 13 to 6.075 units per ns. Each value label now moves past any edge guide or drop
    line that would run through it. A segment shows its value under the same rule as before (more than 14 old
    units wide), so no label appears or disappears.
- **Colour, kit meanings.**
  - `clk` is the secondary neutral at 80%, 1.5 px; it was slate-400.
  - `dout` and `din` are indigo bus objects (multi-bit values): the soft fill, the outline, the indigo body
    gradient at rest and the lit rim. Their values are in indigo text.
  - `cb.dout` stays the sky info band (`fill-fig-info-fill stroke-info`), as before. The reveal box that names its
    value is also info (`border-info/60 bg-fig-info-fill`). It was sky-500.
  - X is the rose hatch, from tokens.
  - Markers use the kit tones: ▼ sample violet, ◆ drive amber, ✓ capture emerald.
  - The question edge is the cyan stroke (the kit cursor), and its axis label is in cyan text.
- **Focal part.** The question edge's ▼ takes a soft violet glow. Its drop line is solid at 1.5 px, over a violet
  trace band, and its sample label is violet and semibold. The other three samples keep the violet glyph with a
  dashed 1 px drop line. One `data-fig-focus` is declared in every state.
- **HTML parts, by meaning.**
  - The compile-error alert is a rose object (error).
  - The drive box is an amber object (testbench drive): the amber soft fill, a full amber border, the rim and the
    shadow.
  - The comparison table's question row is `bg-fig-cyan-fill`, and its race cells are `text-fig-rose-text`.
  - The "no drive" line is in rose text.
  - The advanced panel is neutral glass.
  - The checkbox accent is `accent-fig-amber`.
  - No literal colour classes are left.
- **Not changed.** The kit parts inside (`CodeTrace`, `PredictionPrompt`, `SegmentedControl`, `FidelityBadge`), the
  code screen, every word, `aria-*` value, role, title and test id, the DOM order, and all behaviour. Each added
  SVG element carries no text and no ARIA attribute.

### Proof that words and behaviour did not change

In jsdom, the base file (`git show 42ed5f9d…:src/components/visuals/ClockingBlockSkewVisualizer.tsx`, a scratch
copy) and the new file were rendered side by side.

- **What was compared at each state:** every `aria-*` value, role, title, test id, input value and checked state,
  and all text, in document order.
- **The scripted walk:** every combination of input skew (5), output skew (4), DUT timing (6), drive form (3),
  default clocking on or off, and the advanced panel open or closed. Each combination ends in one of five ways:
  untouched, "Reveal without predicting", or a lock-in of each of the three options. The open "Assumptions and
  limits" disclosure is in the walk too.
- **Result:** 6,723 states, 0 differences, on the committed file.
- **Check of the check:** a copy with one word changed ("edge" to "edges" in the axis) gave 336 differences in 336
  states.

The scripts are scratch files and are not committed.

### Heights

Before and after, measured on the AFTER and BEFORE captures (36 each per embed: 9 states, 390 and 1440, both
themes). The figures are identical for both embeds and both themes, and after equals before in all 72 captures.

| State | 390 before / after | 1440 before / after |
|---|---|---|
| default (reserved: mobile 1907, desktop 1242) | 1907 / 1907 | 1242 / 1242 |
| assumptions open; input, output, DUT picks; advanced hidden again; option picked | 2147 / 2147 | 1370 / 1370 |
| advanced open | 2321 / 2321 | 1492 / 1492 |
| prediction locked in (revealed) | 3301 / 3301 | 1999 / 1999 |

No operated state grew. 768 and 1280 were not captured in this job (the task asked for 390 and 1440). The
timeline's rendered height does not depend on width any more, because it is drawn at a fixed scale. The code
column next to it still reflows with the width.

### Gate result per embed

- F4C line 570: `PASS — every required gate passed`.
- I-SV-3A coverage-options line 66: `PASS — every required gate passed`.

### Test expectations changed

None. `tests/components/ClockingBlockSkewVisualizer.test.tsx`: 8 of 8 pass. `eslint` is clean on the component and
its test. `npx tsc --noEmit -p .`: 0 errors.

### Decisions a reviewer may overturn

- **One focal part for both embeds.** It is the question edge's sample. I-SV-3A's words point more at the
  comparison table, but the component takes no prop, and adding one would mean a lesson edit. The table keeps its
  cyan question row and rose race cells.
- **`cb.dout` stays sky (info).** It was sky before, and the reveal box shares the hue. It is a multi-bit value, so
  indigo could be argued; info keeps it apart from `dout`, which the lesson compares it with.
- **The timeline is drawn at a fixed scale (1 unit = 1 px), centred in its stage.** At 1440 that leaves about
  40 px of empty stage to the right of the drawing. Filling the width would change the box's height with the
  width.
- **The edge guides are `fig-fx` decoration**, as the kit's timing figures treat them, so forced colours drop
  them. The question edge's cyan line is not `fig-fx`.
- **The `X` label sits on a card chip inside the hatch.** Before, it was foreground text directly on the stripes
  (2.83:1).

### Unresolved

- **Positions of value labels in non-captured states.** The gate and the captures cover only the nine states the
  capture tool walks. In those, value labels avoid the guides and drop lines. In other combinations (for example a
  `#4ns` input skew with a +4 ns path), a label moves past the line that would cross it. If no gap fits inside its
  segment, it falls back to the old position (6 units in). No browser check covered those combinations, and the
  jsdom walk checks words, not geometry.
- **768 and 1280 were not captured.**
- **Commit attribution.** The component commit carries the attribution line the task gave (`Claude Fable 5.2`).
  This job ran on Opus 5.5.

## SVSchedulerRegionVisualizer

Commit `e2af68df`. File: `src/components/visualizers/SVSchedulerRegionVisualizer.tsx`. Base commit for every gate
run: `42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | line 524, `mode="next-region"`, four scenarios | `FAIL — 4 of 11 gates failed` (G5, G6, G12, G14; all in `RegionLadder`, see below) |
| same | line 827, `scenario="clocking-drive"` | `FAIL — 4 of 11 gates failed` (same four, same cause) |
| `T1_Foundational/F4C_Clocking_Blocks/index.mdx` | line 1152, `scenario="program-reactive"` | `FAIL — 4 of 11 gates failed` (same four, same cause) |

Each line comes from an unmodified `--only` run taken after the last edit to the component. Passing in all three:
G2 (0 differences), G7, G11, G13, G15, G16 and G17.

**The four failing gates measure `src/components/visuals/scheduler/RegionLadder.tsx`, not this file.** The ladder is
the SVG drawn after the reveal. It is shared with `RegionTraceExercise`, `TimeSlotRegionMap` and
`TimeSlotTraceVisualizer`, and another job of this batch is working on the scheduler folder, so it was not edited
here (the task allows edits to this component's file only). What the gates found, the same in all three embeds:

- G5, 18 below floor: every item is a ladder part. Rung outlines in literal `cyan-400`, `cyan-600/70`, `sky-600/70`
  and `slate-400` (1.67 to 2.35:1 in light), the loop path `stroke-cyan-600/70` (2.34:1 light), and the rotated
  labels "reactive set · repeat" (2.88 to 2.98:1 dark), "active set + Observed · loop" and "sample values" at 8 to
  9 px.
- G6: 42 phone text samples under 11 px, smallest 7.67 px. All are ladder labels (rung names, sublabels, the
  rotated loop labels, the queue badge).
- G12: the rotated label "reactive set · repeat" crosses the loop path at 1280.
- G14, "first drawing pixels 0.23% changed (floor 5.5%)": the first drawing in the visual is the ladder, which this
  change does not repaint. The 0.23% is the new well behind it.

None of these was caused by this restyle, and the component was not bent to them. One gate failure was caused by the
restyle and fixed (see G17 below).

One fix round. The first gate runs also failed G17, "revealed focal part has no measurable outline": the focal
mark was the current entry of the region map, a `<button>`, and the gate does not measure marks inside a button.
The focal part is now the row of the region map that holds the current step (an `<li>`). G17 then passed in all
three embeds.

### Idea and focal part

The visual runs one time slot on the scheduler model: the learner reads the code, predicts, then steps through the
slot while the ladder, the narration and the region map show where each event was filed.

- F3B line 524 (next-region mode, four scenarios). From the words: "Every event is filed under the region it was
  scheduled in, and Δ counts each return to an earlier region", and "the run also pauses each time the executing
  region runs dry and asks where the loop goes next, so name the region before you step on." The point is which
  region holds the work at each step. Focal part: the region-map row that holds the step on screen
  (`data-fig-focus="current-region"`).
- F3B line 827 (clocking drive). From the words: "notice the region where the drive's update is filed and which
  `din` the flop's `q <= din` read." Focal part: the same row; when the step is the drive's update, it is the Re-NBA
  row.
- F4C line 1152 (program block). From the words: "Predict what the program reads before you reveal the answer", and
  the debrief that program code runs in Reactive and its `cmd <= 1` lands in Re-NBA. Focal part: the same row; at the
  step `seen = q` it is the Reactive row.

The component has no prop for a focal part, so one rule serves all three embeds. Before the reveal, and at steps
that the region map does not list, there is no focal part.

### What changed and why

- **Frame.** `VisualFrame` takes `fig-panel`.
- **Region names (default state).** They were literal cyan, sky, violet and slate. They now use the figure tokens and
  keep the hues of the lesson's own hand-drawn picture of the loop ("to Active" cyan, "to Reactive" violet) and of
  the ladder: the active-set rungs are cyan objects at rest (40% body, lit rim, shadow), the reactive-set rungs
  violet objects at rest, Observed the info hue (sky) at rest, and the read-only rungs (Preponed, Postponed) dashed
  and hollow. Sizes are unchanged.
- **Ladder column.** The ladder sits in a recessed well (`--fig-well` with a 1 px inset hairline and an inner
  shadow, drawn as box shadows so the column keeps its size).
- **Region map.**
  - Each row carries a 3 px leading edge in its family's hue (cyan, info, violet; none for read-only), drawn as an
    inset shadow, so nothing moves. The words "active set", "between the sets", "reactive set" and "read-only"
    beside each name carry the same thing.
  - A row with entries is neutral glass at rest (`--fig-quiet-*`, rim and shadow); an empty row stays flat; a
    read-only row stays dashed and hollow.
  - The focal row (the one holding the current step) is a cyan object at full strength: cyan outline, the cyan
    body gradient, raised shadow (offset 7) and the cyan glow. A read-only focal row keeps its dash.
  - Entries: past steps are neutral glass objects with a full-strength neutral outline (`border-fig-generic`); the
    current entry has the cyan outline and its Δ in cyan text; future entries stay dashed and flat.
- **Queues at the gate** (next-region mode): the queue list is a well; each queued event is a neutral glass chip.
- **Buttons.** "Continue stepping" was literal cyan; it is a cyan object (token body, outline, rim). "Try the
  decisions again" is neutral glass.
- **Simulation log.** It stays the dark code screen in both themes; it got a neutral outline and an inner shadow.
- **No literal colour classes are left** in the file.
- **Not changed.** The kit parts inside (`CodeTrace`, `PredictionPrompt`, `SegmentedControl`, `ValueChip`,
  `PlaybackControls`, `TraceNarration`) and `RegionLadder`; every word, `aria-*` value, role, title and test id; the
  DOM order; all behaviour. No border width, padding, font size or weight changed.

### Proof that words and behaviour did not change

In jsdom, the base file (`git show 42ed5f9d…:src/components/visualizers/SVSchedulerRegionVisualizer.tsx`, a scratch
copy outside the tracked files) and the new file were rendered side by side, for the three embed configurations.

- **What was compared at each state:** every `aria-*` value, role, title, test id, id, `for`, type, value, min, max,
  `disabled`, `hidden`, input value and checked state, and all text, in document order.
- **Scripted walk:** for each scenario of each configuration, six runs (reveal without predicting, or lock in option
  1 to 5 of each prediction and each next-region decision), then Next to the last step, continuing every gate, then
  the predictions toggle, a jump from the region map and "Try the decisions again". 943 states (688, 130, 125).
- **Seeded walks:** 16 seeded walks of 160 actions per configuration over whatever controls are on screen (clicks,
  arrow keys, the scrubber, the speed select), with playback timers advanced between actions, the same walk on both
  files: 7,680 steps.
- **Result:** 0 differences, on the committed file.
- **Check of the check:** a copy with one word changed ("Region map of this slot" to "Region map of the slot") was
  caught by the scripted walk in all three configurations.

The scripts are scratch files and are not committed.

### Heights

Default state: after equals before and the reserved height (`lazy-mdx-interactives.ts`) at both widths and in both
themes, within 1 px (captures measure at device scale 2):

| Embed | 390 reserved / before / after | 1440 reserved / before / after |
|---|---|---|
| F3B 524 (next-region) | 1232 / 1233 / 1233 | 775 / 776 / 776 |
| F3B 827 (clocking-drive) | 1640 / 1641 / 1641 | 993 / 994 / 994 |
| F4C 1152 (program-reactive) | 1134 / 1135 / 1135 | 793 / 794 / 794 |

Operated states: measured step by step with a scratch Playwright script on the dev server (reveal without
predicting, then Next to the last step, revealing and continuing every gate), once with the new file and once with
the base file in its place (then the committed file was written back; the gate runs above were taken on the same
bytes). 212 measurements (3 embeds, 390 and 1440, both themes, 17 or 18 states each): 0 px difference. Ranges, the
same in both themes:

| Embed | 390 operated min to max | 1440 operated min to max |
|---|---|---|
| F3B 524 | 2500 to 3397 | 2142 to 2530 |
| F3B 827 | 1684 to 3670 | 1009 to 2353 |
| F4C 1152 | 2664 to 3131 | 1964 to 2167 |

No operated state grew. In the capture tool's sets, the states that do not depend on timing (assumptions open,
picks, lock-in, reveal) have the same height before and after; the states after Play and Pause land on different
steps from run to run (they differ between the two themes of the BEFORE set too), so those pairs are not
comparable and the step-by-step measurement above is the evidence.

### Gate result per embed

- F3B line 524: `FAIL — 4 of 11 gates failed` (G5, G6, G12, G14: `RegionLadder`).
- F3B line 827: `FAIL — 4 of 11 gates failed` (same).
- F4C line 1152: `FAIL — 4 of 11 gates failed` (same).

### Captures

BEFORE and AFTER, 44 per embed (10 operated states plus default, 390 and 1440, both themes), in
`test-results/design-previews/batch-4/SVSchedulerRegionVisualizer/{before,after}/`, with compare sheets. Looked at:
the compare sheets of all three embeds in both themes, and full-size revealed and gate states at 390 and 1440 in
both themes. One look-driven fix: in light mode the first wells (queue list, region-map rows) had a dark border plus
a dark inset hairline and read heavy; the queue list and the rows went back to the base's `border-border/70`.

### Test expectations changed

None. `tests/components/SVSchedulerRegionVisualizer.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`: 104 of
104 pass. `eslint` is clean on the component and its test. `npx tsc --noEmit -p .`: 0 errors (it was run twice, not
once: the first run's output was filtered to this component's files only).

### Decisions a reviewer may overturn

- **Region families keep cyan for the active set and violet for the reactive set.** Cyan's protected meaning is
  "active" and violet's is "design", and reactive-set code is testbench code. The lesson's own figure and the shared
  ladder already use these two hues for the two sets, and the family words stand beside every use, so the map
  matches the picture above it. Changing it means changing the lesson figure and `RegionLadder` together.
- **Observed is the info hue (sky)**, as before, so it stays between the two sets.
- **The focal part is the row of the region that holds the current step, not the entry itself.** The entry is a
  button, and the gate does not measure marks inside a button. The entry keeps a cyan outline inside the lit row.
- **No focal part before the reveal.** Before the reveal the component shows only the code, the region names and
  the predictions, and the predictions must not be answered by a highlight.

### Unresolved

- **`RegionLadder` keeps the old look and fails G5, G6, G12 and G14 in every embed.** It needs its own restyle (figure
  tokens for rung outlines and the loop paths, text at 11 px or more at 390, the rotated label clear of the loop
  path). It is shared with three other components, so it belongs to a job that owns the scheduler folder.
- **The next-region walk of the height script covers only the first scenario** ("NBA → combinational") of line 524;
  the other three scenarios were compared for words and behaviour (jsdom walks), not for height.
- 768 and 1280 were not captured (the task asked for 390 and 1440); the gate runs cover all four widths.

## InteractiveCode

Component commits `e7f1cbc0` and `b2707405` (the focal rail made a real border so G17 can measure it). Files: `src/components/ui/InteractiveCode.tsx` and its test
`tests/components/InteractiveCodeTheme.test.tsx`. `Button`, `CodeEditor`, the Monaco theme and the global
`.monaco-highlighted-line` rule (in `src/app/globals.css`) are shared and were not edited.
Base commit for every gate run: `42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Idea and focal part

No embed has a caption. Every lesson asks the reader to step through the code; the point of each step is
the explanation of the lines that step lights. The focal part is the current step's explanation card
(`data-fig-focus="step"`), read together with the lines Monaco highlights for it.

- F2D `index.mdx` @1146 (`file_io_demo.sv`): "Predict the one line it prints, then step through the calls and
  compare each one with the file I/O table above". Focal: the step card for the current call.
- F4B `index.mdx` @335 (`interface_modports.sv`): three modports give one bundle several views. Focal: the
  step card ("Signal bundle", then each modport).
- I-SV-2B `randomization-methods.mdx` @313 (`randsequence_basic.sv`): "each step lights up the line that one
  grammar word names". Focal: the step card naming that word.
- I-UVM-3B `virtual-sequences.mdx` @99 (`soc_vseq.sv`): "before each step predict what the highlighted lines
  are for". Focal: the step card that answers it.
- B-AHB-2 `index.mdx` @99 (`anatomy.sv`): "Step through one property from Pitfall 4 to see each of those
  words in place" (clock and disable, antecedent, consequent). Focal: the step card for the part.
- E-INT-1 `index.mdx` @307 (`constraint_vs_assumption.sv`): which constraint rules could become assumptions.
  Focal: the step card's verdict on the highlighted rule.
- E-PERF-1 `index.mdx` @178 (`profile_baseline.txt`): read the flat profile and decide which row to fix
  first. Focal: the step card for the highlighted row.

### What changed

- Frame: the standard figure panel (`glass-liquid fig-panel`, no backdrop blur) with the tier field, in place
  of the flat card (`rounded-xl border bg-card shadow-card`). Same 1 px border and the same `p-4`.
- Code: still the dark code screen in both themes (`bg-code-surface`, `border-code-border`, Monaco's one dark
  theme). It now sits in a well: a 3 px ring in `--fig-well` and a soft drop shadow (box-shadow only).
- File-name strip: opens with the small lit indicator in the tier colour (`bg-tier-current` with a glow, a
  `before:` pseudo-element, no text), the signature of section 14. Same height.
- Step card (focal): it was a flat `bg-muted` box. It is now a lit cyan object (cyan means active: it is the
  current step): a 3 px `border-l-fig-cyan` rail that matches the bar Monaco draws beside the step's lines,
  a `--fig-cyan-fill` tint over the card, a cyan hairline rim, the top highlight, a drop shadow and a soft
  cyan glow. The left padding is 13 px so the rail and padding take the same 16 px as before: the text wraps
  at the same place.
- Step counter ("Step n of m"): set in a recessed chip (`--fig-well` fill, inset shadow, hairline), with
  tabular figures. Same `text-sm` and colour; `py-1` sits inside the row the buttons already set.
- Previous / Next: the shared `Button` (outline), not edited.
- The off-by-default heuristic analysis panel and the review log (no embed uses either) are not edited; their
  two existing literal colours in the d3 code (`#3b82f6`, `#555`) were there before and remain.
- No literal palette class was added.

### Proof (words and behaviour)

In jsdom, the base file (`git show 42ed5f9d:src/components/ui/InteractiveCode.tsx`, imports re-pointed) and the
new file were each rendered with the exact JSX of each of the 7 embeds (copied from the MDX at run time), one
after the other with the same timing, and walked through the same 20 actions (Next ×8, Previous ×8, Next,
Previous, Next, Next), so every step of every walkthrough and both ends (disabled buttons) were reached. At each
state the check compared all text and every attribute except `class`, `style` and `data-fig-focus` (so every
`aria-*` value, role, title, test id and `data-editor`), plus value, disabled, checked and readOnly of every
element.

- Coverage: 14 walks (each embed twice: once with Monaco blocked, so the plain editor and its "Line n" target
  text show; once with a Monaco stand-in, which falls back to the plain editor after the 8 s load limit part-way
  through the walk, so both editor modes were seen). 294 states compared.
- Result: 294 states, 0 differences, on the final file (the run was also made after the first edit, 0).
- The check does catch a change: with one character added to the plain editor's target-line text in the base
  copy, it reported 189 differing states.
- The scripts were scratch files and are not in the repository.

### Heights

Captures at 390 and 1440 in both themes, the default state plus every operated state (`--states all`: Next
pressed up to 3 times), 16 per embed (12 for B-AHB-2, whose walkthrough has 3 steps): 108 captures. Every one
of them is equal to BEFORE, 0 px, in both themes (the last AFTER round, after the final edit).

| Embed | 390 default | 390 operated | 1440 default | 1440 operated |
|---|---|---|---|---|
| F2D @1146 | 701 | 681, 681, 701 | 661 | 661, 641, 661 |
| F4B @335 | 681 | 681, 661, 681 | 641 | 641, 641, 641 |
| I-SV-2B @313 | 701 | 721, 681, 701 | 661 | 661, 661, 661 |
| I-UVM-3B @99 | 721 | 701, 701, 741 | 661 | 661, 661, 681 |
| B-AHB-2 @99 | 701 | 721, 721 | 661 | 661, 661 |
| E-INT-1 @307 | 741 | 701, 701, 741 | 681 | 661, 661, 681 |
| E-PERF-1 @178 | 781 | 761, 781, 781 | 681 | 681, 681, 681 |

Before and after are the same numbers. The reserved height is 701 (phone) / 661 (desktop). Four embeds were
already off it by more than 4 px before any edit, because the step text is longer or shorter than the reserve
assumes (F4B −20, I-UVM-3B +20 at 390, E-INT-1 +40 / +20, E-PERF-1 +80 / +20); the restyle does not change
that. No state grew; no text had to be enlarged (the smallest text, the file name at `text-label`, was already
measured above the floor by G6).

### Gates (unmodified runs after the last edit, `--only`, base `42ed5f9d`)

| Embed | Last line | Failing gates |
|---|---|---|
| F2D @1146 | FAIL — 3 of 11 gates failed | G11, G12, G14 |
| F4B @335 | FAIL — 4 of 11 gates failed | G5, G11, G12, G14 |
| I-SV-2B @313 | FAIL — 3 of 11 gates failed | G11, G12, G14 |
| I-UVM-3B @99 | FAIL — 4 of 11 gates failed | G5, G11, G12, G14 |
| B-AHB-2 @99 | FAIL — 1 of 11 gates failed | G14 |
| E-INT-1 @307 | FAIL — 3 of 11 gates failed | G11, G12, G14 |
| E-PERF-1 @178 | FAIL — 3 of 11 gates failed | G5, G11, G14 |

All seven pass G2 (0 word differences), G6, G7 (0 new literal paints), G13, G15, G16 and G17. G17 failed in the
first round on F2D, F4B and I-SV-2B ("default focal part has no measurable outline": the rail was an inset
shadow); that was the one fault the restyle caused, and it is fixed (`b2707405`). The lowest mark the gate
measured is now 3.94:1 (the cyan rail, light theme).

Every remaining finding was read in the gate JSON. None is in a part the restyle paints:

- G11 (text past its box) and G12 (text overlap): every finding is Monaco text, code lines or line numbers
  of rows Monaco keeps in its DOM while they are scrolled above the visible top of the editor (the step's
  `revealLineInCenter` scrolls them there), measured against the file-name strip or the sticky-scroll rows that
  cover them. Those rows are clipped by the editor and are not seen on screen (checked in the AFTER images).
- G5 (contrast, F4B, I-UVM-3B, E-PERF-1): every text below the floor is a Monaco code token on the highlighted
  or sticky lines at the top of the editor (for example "interface", "extends", "# self% total%"), with the same
  ratio (1.00 to 1.46:1) in both themes, which places it inside the dark code screen. Its colours come from the
  site Monaco theme and the global `.monaco-highlighted-line` rule, neither edited. In the images those lines read
  normally, so this looks like a measurement of hidden or overlaid rows rather than faint text.
- G14 "first drawing pixels 0.00% changed (floor 5.5%)", all seven: the drawing the gate isolates is the first
  `svg`/`canvas` inside the component, which here is Monaco's own canvas (minimap and rulers). The code screen
  stays as it was by rule, so it does not change. Same gate behaviour as in the TimeSlotTraceVisualizer part.

These were judged from the findings, not proved by a gate run on the base component (the gate's base files hold
texts and art, not findings, and the dev server serves only the edited file). I did not bend the component to
them.

### Decisions a reviewer may want to overturn

- The focal part is the step card, not the highlighted code lines. The lines are lit by Monaco through the
  global `.monaco-highlighted-line` rule (a sky bar and tint), which is shared and was not edited; the card's
  cyan rail is placed to answer that bar. Moving the line highlight to the `--fig-cyan` token would need a
  change in `globals.css` (on the dark code screen the light-theme `--fig-cyan` is too dark, so it would need
  a code-screen variant).
- The tier indicator in the file-name strip uses `--tier-current`, which in light mode is the darker tier hue;
  on the dark code screen it reads dimmer in light mode than in dark mode (visible, not strong).
- The step card is cyan (active) in every embed. It stands for "the current step", never for a role, even
  where the step talks about testbench (amber) or design (violet) parts, as in E-PERF-1.
- The Previous / Next buttons keep the shared outline style; Next is not made primary.

### Unresolved

- G5, G11, G12 and G14 fail on Monaco's DOM as described above. A reviewer who wants them settled could rerun
  the same gates on a checkout at `42ed5f9d` to confirm they were there before, or the gate could skip rows
  clipped by `.monaco-editor` and Monaco's canvases.
- F2D at 1440, first step: the highlighted line 14 is under Monaco's sticky-scroll rows in the AFTER image
  (only lines 15 on are in view). That is Monaco's scrolling, not the restyle; I did not compare it with the
  BEFORE image at that width.
- `npx tsc --noEmit -p .` was run once, clean, after the first commit; the last edit after it changed only
  class strings in the same constant.

## ModportExplorer

Commit `0a86c03c`. File: `src/components/visuals/ModportExplorer.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `T1_Foundational/F4B_Interfaces_and_Modports/index.mdx` | line 394, no props | `PASS — every required gate passed` |

This comes from one unmodified `--only 'ModportExplorer@394'` run, taken after the last edit. No fix round was
needed.
- G2: 0 differences.
- G5: 80 texts, lowest 5.84:1; 68 marks, lowest 4.02:1; 0 below the floor.
- G6: no phone text under 11 px.
- G7: 0 new literal paints.
- G11 to G17: 0 findings.

The run also printed two REVIEW lines for G14, at 1440 in dark and light: "No drawing isolated in the default state
or after the first reveal". The component has no drawing apart from the small arrows in each row, so these are
review notes, not failures.

### Idea and focal part

From the words before the embed: "Pick each view below and read the arrows from that module's side: ◀ means the
signal flows *into* the module (`input`), ▶ means the module drives it (`output`)". The learner then predicts what
the tool does with `bus.ready <= 1'b1;` inside the module that uses the `master` view. The bullets that follow
make the point: "Direction violations are static … a modport's `input` is such a port".

- Idea: a modport is one module's view of the bundle. It sets which way each signal flows for that module, so the
  view alone decides whether a statement compiles.
- Focal part: the row of the signal that the statement under test touches (`data-fig-focus="statement-signal"`).
  - By default this is the `bus.ready` row, an input in `master`, which is the one the prediction asks about.
  - It follows the chosen view and statement.
  - If the statement names a signal the view does not list (`bus.valid <= 1;` through `drv`), no row is focal.
    The "not reachable" note and the verdict then carry the point.

### What changed and why

- **Frame.** `VisualFrame` takes `fig-panel`.
- **The module's view is a container.** It is a recessed well (`fig-well` over the card, an inset shadow and a
  `fig-generic` border).
  - It is now `self-start`, so at two columns it ends below its last line. Before, it stretched to the height of
    the code screen and left about 600 px of empty card.
  - This changes no outer height: the code screen sets the height of the row.
- **Direction, coloured as in the lesson's own picture.** The lesson's cable figure marks what a module drives with
  a filled dot and what it only reads with a hollow dot, and uses no colour for either.
  - Output (the module drives it) takes the kit's drive tone, amber. This is the ◆ of the clocking-block timeline
    and the testbench hue. The chip is `bg-fig-amber-fill text-fig-amber-text`, and the arrow is `stroke-fig-amber`
    / `fill-fig-amber`.
  - Input (the module only reads it) is neutral: a `bg-muted` chip and a `fig-generic` arrow.
  - Before, input was cyan, and cyan means 1 or active. In the `monitor` view no amber is left, which matches its
    note: "it can observe the bus but cannot drive it".
  - The interface name on the right of the side labels is in indigo text, the cable's hue in the lesson figure.
- **Depth.**
  - Rows at rest are lit objects: an output row is the amber body at 40%; an input row is neutral glass. Each has
    the rim and the 3 px shadow, and the old `border-border/60` outline.
  - The focal row sits higher: a 2 px `fig-cyan` outline with 1 px less padding (so it keeps its size), the 7 px
    shadow and a cyan glow. Cyan here means the selected statement's target.
  - The focal row's body is its own hue at full strength: amber for an output, neutral for an input. Its signal name
    is semibold, and a cyan lit trace (`fig-fx fig-trace`, 6 px) lies under its arrow, between the arrowheads.
- **Verdict.**
  - "✓ Legal" is an emerald object (full body, `border-fig-emerald`, rim). "✕ Compile-time error" is a rose object
    (full body, `border-fig-rose`, rim).
  - The heading is in the state's text hue; the rule is in the primary colour. The clause, which was `opacity-80`,
    is now `text-muted-foreground`.
  - The old literal `emerald-*` and `rose-*` classes are gone.
- **No literal colour classes left** (`cyan-*`, `amber-*`, `emerald-*` and `rose-*` were removed).
- **Not changed.**
  - The kit parts: `SegmentedControl`, `CodeTrace` (the dark code screen), `PredictionPrompt` and `FidelityBadge`.
  - Every word, `aria-*` value, role, title and test id, the DOM order and all behaviour.
  - The one added SVG element (the trace band) is `fig-fx`, `aria-hidden` through its SVG, and carries no text.

### Proof that words and behaviour did not change

The base file (`git show 42ed5f9d…:src/components/visuals/ModportExplorer.tsx`, a scratch copy) and the new file
were rendered side by side in jsdom.

- **What was compared after every action:** in document order, every `aria-*` value, role, title, test id, id
  (`useId` values normalised), name, type, value, `open`, `disabled`, input checked state and value, and all text.
  An element marked `fig-fx` with no text and no ARIA attribute is left out; the walk checks that no `fig-fx`
  element has text or ARIA.
- **The scripted walk:** each of the four views and each of its statements (13 in all). For each one:
  - with "Assumptions and limits" opened;
  - "Reveal without predicting";
  - a lock-in of each of the three options, then a change of statement and a second lock-in;
  - a reveal followed by a change of view.
  - One more walk uses the keyboard on the view group (ArrowRight, ArrowRight, End, Home, ArrowLeft).
- **Result:** 487 states (104 of them with the verdict shown), 0 differences.
- **Check of the check:** a copy with one word changed ("reachable" to "reachble") gave 276 differences in 487
  states. Those are the states that show that note.

The scripts are scratch files and are not committed. The capture tool's state walk and the 16 extra captures below
also ran on the final file.

### Heights

From the BEFORE and AFTER captures (24 each: 6 states, 390 and 1440, both themes). After equals before in all 24,
in both themes.

| State | 390 before / after | 1440 before / after |
|---|---|---|
| default (reserved: mobile 2153, desktop 1401) | 2153 / 2153 | 1401 / 1401 |
| assumptions open; pick "master"; pick `bus.ready <= 1;`; option picked | 2341 / 2341 | 1509 / 1509 |
| prediction locked in (revealed) | 2755 / 2755 | 1735 / 1735 |

- No state grew. No text had to be made larger: the smallest text in the component is `text-xs` (12 px), as
  before.
- The capture tool's walk stays in the `master` view. I took 16 extra AFTER captures with a scratch Playwright
  script, at 390 and 1440 in both themes, and looked at them:
  - master with `bus.addr` locked in as legal: 2199 / 1459;
  - drv with `bus.cb.valid` locked in as legal: 2287 / 1543;
  - monitor: 2105 / 1401;
  - drv with `bus.valid <= 1;` (unreachable): 2161 / 1425.
  These have no BEFORE capture to compare with. The change touches only paint, the well's self-alignment and
  1 px padding paired with a 1 px thicker border, so I expect them to match, but this was not measured.
- 768 and 1280 were not captured (the task asked for 390 and 1440).

### What I looked at

- The AFTER sheets, and at full size the 1440 default and the 1440 and 390 lock-in states in both themes.
- The 16 extra captures. At full size I looked at: master legal at 1440 light, drv legal at 390 dark, and drv
  unreachable at 390 light.
- In light mode the well is barely darker than the card. That is the `--fig-well` value in light, as in other
  components.

### Test expectations changed

None. `tests/components/visuals/ModportExplorer.test.tsx`: 7 of 7 pass. `eslint` is clean on the component and its
test. `npx tsc --noEmit -p .` printed no errors.

### Decisions a reviewer may overturn

- **Input is neutral and output is amber.** Input was cyan; the reasons are in "What changed". The alternative is
  to keep two hues. No protected hue means "read", though: cyan means active or 1, and violet (the kit's ▼ sample
  tone) means design, which would read wrongly in the `slave` view.
- **The focal row is the statement's target.** It is marked with the cyan selection outline, glow and trace band.
  Its body keeps its own hue. The words name both the arrows and the prediction about `bus.ready`; the row joins
  the two.
- **The verdict box is at full strength with the rim shadow, but no glow.** That leaves the focal row as the only
  glowing part.
- **The module view is `self-start`.** At two columns this removes the empty part of the card. The code screen
  beside it is unchanged.

### Lesson-file edits requested

None.

### Kit requests

None new. `PredictionPrompt` is a kit part and was not touched.

### Unresolved

- The `G14` REVIEW notes ("No drawing isolated…") at 1440 in both themes. They were not failures, and I did not
  change anything for them.
- There is no BEFORE capture of the `slave`, `monitor` and `drv` views or of a legal verdict (see Heights).

### Review fixes

- **Fault (art): output rows were amber.** Amber is protected for testbench and Z, and no protected hue means
  "drives". In the `slave` view the driving module is the DUT, so its output `ready` showed in the testbench hue.
  - Fix: direction now carries no hue, as in the lesson's cable figure (filled dot for what a module drives, hollow
    dot for what it reads). An output chip is filled ink (`bg-foreground text-background`) with a solid ink arrow
    (`stroke-foreground` / `fill-foreground`). An input chip is hollow (transparent, a 1 px inset ring in
    `foreground/45`) with the lighter `fig-generic` arrow. Every row body is the neutral glass at rest; the amber
    body constants are gone.
  - The focal row keeps its cyan outline, glow and trace band. No amber is left in the component's own paint (the
    amber "Lock in prediction" button belongs to the kit's `PredictionPrompt`).
  - The ring is inset, so no size changed.
- **Heights.** The capture tool's 24 AFTER states (390 and 1440, both themes) match the earlier AFTER heights in all
  24 (default 2153 / 1401, the reserved heights). Extra captures of the `slave` view: 2153 / 1401 in both themes;
  `drv` (first statement): 2161 / 1445. There is no BEFORE capture of `drv` with that statement.
- **Looked at:** the AFTER default sheet; the 1440 default at full size in both themes; `slave` at 1440 dark and
  `drv` at 390 light at full size.
- **Checks:** `ModportExplorer.test.tsx` 7 of 7 pass; eslint clean on the component and its test.
- **Gate** (`--only 'ModportExplorer@394'`, base `42ed5f9d`): `PASS — every required gate passed`. G2 0 differences;
  G5 80 texts (min 5.84:1), 52 marks (min 4.02:1), 0 below floor; G6 0; G7 0 new literal paints; G11 to G17 0
  findings. The two G14 REVIEW notes at 1440 ("No drawing isolated…") are unchanged from the first round.

## InterfaceSignalFlow

Commit `dd0ca126`. File: `src/components/animations/InterfaceSignalFlow.tsx`. The unit test file
`tests/components/InterfaceSignalFlow.test.tsx` was not changed. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `T1_Foundational/F4B_Interfaces_and_Modports/index.mdx` | line 556, no props | `PASS — every required gate passed` |

The line comes from an unmodified `--only 'InterfaceSignalFlow@556'` run taken after the last edit. G2: 0
differences (default and revealed). G5: 232 texts, min 5.79:1; 88 marks, min 4.10:1; 0 below floor. G6: no phone
text under 11 px. G7: 0 new literal paints. G11 to G17: 0 findings. G14 also printed two REVIEW lines at 1440 (dark
and light): "No drawing isolated in the default state or after the first reveal". The component draws no SVG; it
is HTML boxes, a code screen and a table, so there is no drawing to isolate. These lines are notes, not failures.

One fix round was needed. The first run failed G5 on six samples, all in light mode at 390 and 1440: the clause
`(§25.3)`, `(§25.9)` and `(§14.16)` inside a revealed path step measured 4.16:1. That span had `opacity-80` over
muted text, and the step's new emerald body made it fall under 4.5:1. The span is now `text-muted-foreground`
with no opacity. The words did not change.

### Idea and focal part

The words before the embed: "Load each scenario in turn and **predict** before you reveal: does it compile and run,
fail before simulation starts, or stop with a fatal error at run time?" The figure after it is titled "Where each
of the five cases ends up, and which link broke". So the visual makes one point: an access from a class to a pin
passes four links (instance, handle, modport, signal), and the outcome is decided by the first link that breaks.

Focal part: the path step that decides the outcome, once revealed (`data-fig-focus="path-step"`). That is the step
in error (rose) when one fails, or the signal step (emerald) when every link holds. Before the reveal nothing is
focal, because the answer is not shown yet. In the jsdom walk, all 203 revealed states have exactly this focal
part, and no unrevealed state has one.

### What changed and why

- **Frame.** `VisualFrame` takes `fig-panel` (tier field and sheen). The frame's padding and border are the same.
- **Path steps (the focal area).** The four steps of the path are objects. Each has a body gradient in its state's
  hue over the card, a lit rim and a soft shadow. The colours by state:
  - pending (before the reveal) is neutral glass with the secondary neutral outline, because no state is known yet;
  - ok is emerald at rest (40% of the body gradient) with a full emerald outline;
  - error is rose at full strength;
  - not reached stays a dashed neutral outline at 70% opacity, as before.

  The focal step sits higher (shadow offset 7) and has an outer 1 px ring in its hue, so its outline is heavier
  but the layout does not move. It also has a soft glow in its hue. The ✓ and ✕ glyphs are in the emerald and
  rose text colours.
- **Path well.** The list of steps sits in a recessed well (`--fig-well` with an inset shadow). The well is built
  as `-m-2 p-2`, so the negative margin gives back exactly what the padding takes and the box does not change
  size.
- **Verdict box (revealed).** A legal run is an emerald object at full strength (pass). A compile-time or run-time
  failure is a rose object at full strength (error). Before, these were `emerald-500/10` and `rose-500/10` tints.
- **Scenario buttons.** The pressed preset is a lit cyan object (active). It was `cyan-500`.
- **Direction matrix.** The table sits in a well. A frame child keeps its box with `!mt-2 !-mb-2`, because the
  frame's `space-y-4` sets both vertical margins. The column of the modport named in the current handle type is
  tinted with the cyan soft fill (selected), and its header is in cyan text. With a handle that has no modport,
  no column is tinted. This links the table to the "Handle type" control. It is paint only: no cell, label or
  `aria-label` changed.
- **No literal colour classes left.** Before: `emerald-500`, `rose-500` and `cyan-500`.
- **Not changed.** The kit parts inside: `CodeTrace` (the dark code screen in both themes), `SegmentedControl`
  and `PredictionPrompt`. Also unchanged: DOM order, every word, every `aria-*` value, role, title and behaviour.
  The only new attribute is `data-fig-focus`.

### Proof that words and behaviour are unchanged

In jsdom, the base file (`git show 42ed5f9d:src/components/animations/InterfaceSignalFlow.tsx`, as a scratch copy
under the git-ignored `test-results/`) and the new file were rendered side by side. At every step the walk
compared every `aria-*` value, role, title, test id, form value, checked state and all text. The walk was
scripted:
- every handle type × assignment × statement (48 setups), each revealed without predicting and then changed again,
  and each with each of the three predictions locked in;
- the five presets with the assumptions disclosure open, each revealed, then the next preset loaded and a
  prediction locked in;
- a keyboard walk over the three segmented controls.

In all, 1,193 states (203 of them revealed): **0 differences**. The check catches a change: a copy with one word
changed in a revealed state ("Debug habit" to "Debug habits") gave 42 differences. The scripts are scratch files
and were not committed.

### Heights

The reserved heights are 1692 / 1692 / 1810 / 2576 (desktop / mid / tablet / phone).

| State | 390 before | 390 after | 1440 before | 1440 after |
|---|---|---|---|---|
| default | 2608 | 2608 | 1692 | 1692 |
| assumptions open | 2860 | 2860 | 1816 | 1816 |
| each preset or control pressed (s02 to s10) | 2860 or 2884 | same | 1816 or 1840 | same |

All 44 AFTER captures (390 and 1440, both themes, default plus 10 operated states) have the same height as
BEFORE, with 0 px difference. The default at 390 is 32 px over the reserved phone height both before and after.
That was already so before any edit; fixing it means editing `lazy-mdx-interactives.ts`, which is not this
component's file. No state grew: the component had no text under 11 px.

The capture tool's `--states all` never reveals an answer: its s10 only picks an option. So the five revealed
presets were captured with a separate scratch script at 390 and 1440 in both themes (in
`test-results/design-previews/batch-4/InterfaceSignalFlow/after/revealed/`), and I looked at them. After heights,
presets 1 to 5:
- 390: 3014 / 3046 / 3086 / 3186 / 3126;
- 1440: 1810 / 1870 / 1850 / 1914 / 1850.

No BEFORE was captured for the revealed states. Their heights are equal to BEFORE only by construction: the edits
are paint, plus wells whose margins cancel their padding, and every captured state measured equal. A first round
used `!-my-2` on the matrix well, which made every state 16 px taller. That round was caught by these captures and
fixed before the final set.

### Decisions a reviewer may overturn

- The focal part is the deciding step of the path, not the verdict box. The verdict box is also at full strength,
  because it is a state (pass or error), so a failed run shows two rose objects at full strength: the step and
  the verdict.
- Ok steps that are not focal rest at 40% of the emerald body but keep a full emerald outline. The outline carries
  the state, along with the ✓ glyph and the `aria-label`.
- The selected modport's column in the direction matrix is tinted cyan (selected). This is new emphasis. It adds
  no word, but it does make the table respond to a control where before it was static paint.
- The wells are drawn with negative margins, so the path well and the matrix well reach 8 px into the gaps around
  them. At 390 the panel padding is 12 px, so the well edge sits 4 px inside the panel edge.

### Unresolved

- The default at 390 is 2608 px against a reserved 2576. This was so before any edit and is unchanged.
- No BEFORE images exist for the revealed states. See Heights.
- `PredictionPrompt` (kit) still paints its card in its own amber, emerald and rose. That is not this component's
  file.

## TimeSlotRegionMap

Commit `220ef5a4`. File: `src/components/visuals/TimeSlotRegionMap.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`. The ladder drawing inside it, `scheduler/RegionLadder.tsx`, is shared
with `SVSchedulerRegionVisualizer`, `TimeSlotTraceVisualizer` and `RegionTraceExercise`, so it was not edited.
`scheduler/region-guide.ts` (the card words) and the kit `FidelityBadge` were not edited either.

### Idea and focal part

The component has no props, so all four embeds render the same thing. In every embed the lesson's words say the same
thing: select a rung, name what lands there, then read its card. So the focal part is the region card for the
selected rung (`data-fig-focus="region-card"`).

- F3B `index.mdx` @316: "Select each rung below. Before you read its card, name one statement … that lands there."
  The point is which statements run in which region. Focal part: the region card.
- F3C `index.mdx` @141: "Picture this ladder … Select each rung and, before you read its card, name one statement from
  your own code that lands there." Focal part: the region card.
- I-SV-4A `immediate-vs-concurrent.mdx` @48: select Preponed, Active, Observed, Reactive and Postponed and say "which
  assertion activity you expect to find there before you read its card". Focal part: the region card.
- I-SV-4C `index.mdx` @801: "Select Observed, Reactive and Re-NBA in the map below to see where each sits in the time
  slot." Focal part: the region card (the selected rung is in the ladder, which this job did not edit).

### What changed

- Frame: the standard figure panel (`glass-liquid fig-panel`), with the tier field.
- Region card (focal): a lit cyan object (cyan means active; here, the selected rung), raised (shadow offset 7) with
  a soft glow. Before, it was a flat `bg-card` box with a plain border. The border width is unchanged (1 px), so
  nothing moves.
- Ladder: it sits in a well (fill plus an inset hairline, drawn with shadows, no padding), as in
  `TimeSlotTraceVisualizer`. The drawing itself is unchanged.
- Code example: still the dark code screen in both themes, with an inset shadow added.
- "In a testbench:" label: `text-fig-amber-text` (amber means testbench) in place of `text-foreground`.
- No literal palette class was added (G7: 0 new literal paints).

### Proof (words and behaviour)

In jsdom, the base file (`git show 42ed5f9d:<file>`, as an untracked scratch copy beside the component, so its
relative imports resolve) and the new file were rendered side by side and put through the same seeded walk. Each
step compared, for every element in DOM order, all text, every `aria-*` value, role, title, test id, name, type,
value, disabled flag, tabindex, `open` and the form values. The walk acted on every rung button and the
"Assumptions and limits" summary with clicks, Enter and Space.

- Coverage: one configuration (the component has no props; all four embeds are `<TimeSlotRegionMap />`), 12 seeded
  walks of 60 steps.
- Result: 720 states compared, 0 differences.
- The check does catch a change: with "In a testbench: " changed to "In a test bench: " in the base copy, all
  720 states reported a difference.
- The scripts and the base copy were scratch files. They were deleted and are not in the repository.

### Heights

Captures at 390 and 1440 in both themes, default plus the one operated state the capture tool finds ("open
Assumptions and limits"), 8 per embed, 32 in all. Every AFTER height is equal to its BEFORE height (0 px), the same
in all four embeds:

| State | 390 before | 390 after | 1440 before | 1440 after |
|---|---|---|---|---|
| default | 1024 | 1024 | 686 | 686 |
| open "Assumptions and limits" | 1156 | 1156 | 770 | 770 |

The default matches the reserved heights in `lazy-mdx-interactives.ts` (mobile 1024, desktop 686). The capture tool
does not operate the ladder's rungs (they are SVG buttons), so I also took one extra capture of I-SV-4C with
Playwright, selecting Reactive and Preponed (`after-extra/`): 390 px gives 981 (Reactive) and 1024 (Preponed); 1440
gives 686 for both, the same in both themes. The card's height comes from each region's text, which is
unchanged. No operated state grew.

### What I looked at

The contact sheets and the state sheets of all four embeds, at 390 and 1440 in both themes. I also looked at
F3C 390 dark (with Assumptions open) at full size, and at the extra captures of Reactive (390 light) and Preponed
(1440 dark). The card reads as the lit part in both themes. Its text and the amber "In a testbench:" label are
legible on the card in both modes, and the code screen stays dark.

### Gates (unmodified `--only` runs after the last edit, base `42ed5f9d`)

| Embed | Last line | Failing gates |
|---|---|---|
| F3B @316 | FAIL — 5 of 11 gates failed | G5, G6, G12, G14, G15 |
| F3C @141 | FAIL — 5 of 11 gates failed | G5, G6, G12, G14, G15 |
| I-SV-4A @48 | FAIL — 5 of 11 gates failed | G5, G6, G12, G14, G15 |
| I-SV-4C @801 | FAIL — 5 of 11 gates failed | G5, G6, G12, G14, G15 |

All four pass G2 (0 differences), G7 (0 new literal paints), G11, G13, G16 and G17.

I checked every remaining finding in the gate JSON (F3B). Each is inside the `RegionLadder` SVG, which this job did
not change.

- G5, 17 below floor: rung outlines in literal `slate-400`, `cyan-600/70`, `sky-600/70` and the `amber-400` selection
  ring (1.55 to 2.53:1 in light mode); the loop path `stroke-cyan-600/70` (2.32:1 in light mode); the rotated labels
  "reactive set · repeat" (2.94 to 2.98:1 in dark mode) and "active set + Observed · loop" (4.04:1 at 8.9 px in light
  mode). Measured parts of this file: the card outline, focal, is at 8.70:1 in dark mode and 3.85:1 in light mode;
  "Active region set" is at 5.49:1 and the card body text at 5.68:1. None is below its floor.
- G6: 42 phone text samples under 11 px, the smallest 7.67 px. All are ladder labels.
- G12: the rotated label "reactive set · repeat" crosses its loop path.
- G14, "first drawing pixels 0.23% changed (floor 5.5%)": the first drawing is the ladder. The 0.23% is the new well
  behind it.
- G15, "Active: = writes · process wake-ups (1.00:1 against an inactive sibling)": the selected rung has the same
  fill as the other rungs in its set. Only its ring differs (amber in light mode, a heavier cyan stroke in dark
  mode). The rung is drawn by `RegionLadder`. In `TimeSlotTraceVisualizer` and `SVSchedulerRegionVisualizer` the
  ladder has no selectable rung, which explains why G15 does not fire there.

The component was not changed to fit these gates.

### Checks

- Unit tests: `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`, 47 of 47
  pass. No test was changed.
- `eslint --max-warnings 0` is clean on the component.
- `npx tsc --noEmit -p .` printed nothing (exit 0) for the whole tree at that moment.

### Decisions a reviewer may overturn

- The focal part is the card, not the selected rung. The rung is in the shared ladder, which this job could not
  edit, and the lessons' words send the learner to "its card".
- The card is cyan for every region, including the reactive and read-only ones. Cyan means the selected (active)
  choice, as for the selected tabs and orders in `TimeSlotTraceVisualizer`. Taking the rung's family colour would
  make the reactive card violet, and violet means design.
- "In a testbench:" is amber text (testbench) in place of the primary colour.

### Unresolved

- `RegionLadder.tsx` (shared) still has the old look: literal palette colours, rung strokes under 3:1 in light mode,
  text down to 7.67 px at 390, a label crossing its path, and a selected rung marked only by its ring. It causes G5,
  G6, G12, G14 and G15 in all four embeds. It needs one restyle that is coordinated with its other three users.
- In light mode the ladder marks the selected rung with a literal amber ring, while the card is cyan. The two do not
  match until the ladder is restyled.
- The capture tool pins only one operated state (Assumptions open). Rung selections were looked at only in the
  extra Playwright capture (I-SV-4C, Reactive and Preponed), not for every rung or every embed.
- Captures are not committed (`test-results/design-previews/batch-4/TimeSlotRegionMap/{before,after,after-extra}`).

## RaceConditionDebugger

Commit `9acdfd3e`. File: `src/components/visuals/RaceConditionDebugger.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`. The kit parts it uses (`CodeTrace`, `PredictionPrompt`,
`OutcomeGroups`, `SegmentedControl`, `StepWaveform`, `ValueChip`, `FidelityBadge`) were not edited.

### Idea and focal part

- F3C `index.mdx` @319, `<RaceConditionDebugger />` (shift-register bench). The words around it ask the reader to
  flip `=` and `<=` on the two benches, predict whether every order agrees, then read "What the experiments show":
  a race needs a blocking write that another process reads on the same edge, and deterministic is not the same as
  correct. The point is the verdict, whether every legal order gives the same result. Focal part: the verdict line
  (`data-fig-focus="verdict"`), "Race: …" or "Deterministic: …".
- F3B `index.mdx` @781, `<RaceConditionDebugger bench="nba-writers" />`. The words ask the reader to switch the Code
  form between one process and two processes, confirm the verdicts for rows 2 and 3, and "notice which form can end
  the slot with a different value of `a`". The point is the outcomes across every legal order. On this bench those
  are drawn by the kit's `OutcomeGroups`, which this job did not edit, so this file has no focal part of its own on
  this bench; the parts it owns here (panel, bench tabs) are at rest.

### What changed

- Frame: the standard figure panel (`glass-liquid fig-panel`), with the tier field.
- Bench tabs: the selected bench is a lit cyan object (cyan means active), the others have the neutral outline
  (`border-fig-generic`).
- Verdict (focal, shift and handoff benches): a lit object at full strength, raised (shadow offset 7) with a glow,
  emerald when every order agrees and rose for a race. It was a flat tinted box in literal emerald and rose.
- Outcome cards: a part in a state at rest (40% of the hue over an opaque card base, full-strength outline),
  emerald when the outcome matches the hardware reference and rose when it differs. Their match line uses
  `text-fig-emerald-text` / `text-fig-rose-text` in place of the literal classes of `comparisonStyles` (glyphs and
  words from `comparisonStyles` unchanged).
- "Hardware reference:" label: `text-fig-teal-text` (teal means expected; the line carries the EXP values).
- "Deterministic is not the same as correct" note: rose at rest (it reports a result that differs from hardware), in
  place of literal amber.
- Run cards of "Compare two executions": neutral glass with the lit rim over the card base. The step where the runs
  split is tinted with the cyan fill and a 2 px cyan inset edge, the same hue as the waveform cursor that marks it,
  in place of literal amber.
- Advanced #0 tray: a well (inset shadow, neutral outline). Checkbox accent cyan in place of amber.
- The `use =` / `use <=` buttons on the dark code screen are unchanged. The code screens stay dark in both themes.
- No border width, padding or margin changed.

### Proof (words and behaviour)

In jsdom, the base file (`git show 42ed5f9d:<file>` as an untracked scratch copy beside the component, so its
relative imports resolve) and the new file were rendered side by side and driven by the same seeded walk. Each step
compared, for every element in DOM order, its own text, every `aria-*` value, role, title, test id, name, type, id,
for, tabindex, hidden, open, disabled, href, and input values and checked state, plus the whole text. Actions: click,
Enter, Space on every enabled control on screen (tabs, code buttons, segmented options, radios, lock in, reveal,
try again, the advanced toggle and its checkboxes, the Assumptions summary).

- Coverage: both embed configurations (no props, and `bench="nba-writers"`), 12 seeded walks of 80 steps each:
  1,944 states compared. The walks reached the race verdict in 198 states, the deterministic verdict in 79, the
  "not the same as correct" note in 20, the run comparison in 198, the #0 tray in 855, and the NBA outcome groups.
- Result: 0 differences (run on the final file, after the last edit).
- The check catches a change: with "Hardware reference: " changed to "Hardware ref: " in a copy of the base, 277
  states reported a difference (every state that shows that line).
- The scripts and the base copies were scratch files, deleted, not in the repository.

### Heights

Captures at 390 and 1440 in both themes, default plus the seven operated states the capture tool finds, 32 per
embed. Every AFTER height equals its BEFORE height (0 px difference) in all 64 captures:

| Embed | State | 390 before / after | 1440 before / after |
|---|---|---|---|
| F3B @781 | default | 931 / 931 | 687 / 687 |
| F3B @781 | Assumptions open, NBA bench and its options | 1283 / 1283 | 863 / 863 |
| F3B @781 | Two-flop shift register tab | 1247 / 1247 | 832 / 832 |
| F3B @781 | TB drives the DUT input tab | 1299 / 1299 | 904 / 904 |
| F3B @781 | Lock in prediction | 1762 / 1762 | 1198 / 1198 |
| F3C @319 | default | 895 / 895 | 656 / 656 |
| F3C @319 | Assumptions open, shift tab | 1247 / 1247 | 832 / 832 |
| F3C @319 | TB drives the DUT input tab | 1299 / 1299 | 904 / 904 |
| F3C @319 | NBA bench and its options | 1283 / 1283 | 863 / 863 |
| F3C @319 | Lock in prediction | 1762 / 1762 | 1198 / 1198 |

The defaults equal the reserved heights in `lazy-mdx-interactives.ts` (base 895 / 656, `nba-writers` variant 931 /
687). The capture tool's operated states end on the NBA bench, so they never show this file's own verdict, outcome
cards or run comparison. I took extra Playwright captures of F3C after the edit (`after-extra/`): race revealed
2396 (390) / 1469 (1440), deterministic revealed 1161 / 882, #0 on Stage B revealed 1433 / 1082, the same in both
themes. There is no BEFORE capture of these three states; no box changed padding, border width or text, so I expect
the same heights, but that is not measured. No operated state was made taller on purpose.

### What I looked at

Contact sheets and compare sheets of both embeds, the F3C states sheet at 1440, and the extra captures at full size:
race revealed at 1440 dark and 390 light and 390 dark, #0 not-correct at 1440 light. The verdict reads as the lit
part in both themes; the outcome cards read as emerald and rose at rest; the split step and the waveform cursor share
the cyan; the code screens stay dark. In the extra captures the site's sticky header covers the top of the
component (a capture artifact of my script, not the page).

### Gates (unmodified `--only` runs after the last edit, base `42ed5f9d`)

| Embed | Last line |
|---|---|
| F3C @319 | PASS — every required gate passed |
| F3B @781 | PASS — every required gate passed |

The first F3C run (before the last edit) failed G5: the emerald outcome card's outline at 70% was 2.52:1 in light
mode, and the `ValueChip` labels d, q1, q2 on that card's tint were 4.47 to 4.50:1. Fix: full-strength outlines and
an opaque card base under the rest gradient. After it G5 passes (texts min 4.84:1, marks min 4.26:1). On F3B, G5
measured 0 texts and 0 marks and G17 checked 0 views: the gate's revealed state on the NBA bench shows only kit
parts, so the gate does not measure this file's verdict there.

### Checks

- Unit tests: `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`, 47 of 47
  pass. No test was changed.
- `eslint --max-warnings 0` is clean on the component.
- `npx tsc --noEmit -p .` printed nothing (exit 0) for the whole tree at that moment.

### Decisions a reviewer may overturn

- Outcome cards take the state hue at rest (emerald match, rose differs) instead of neutral glass.
- The "Deterministic is not the same as correct" note is rose (differs from hardware), not amber. Amber means Z and
  testbench.
- The split step in the run lists is cyan to match the waveform cursor, not amber.
- The #0 checkbox accent is cyan (a set option), not amber.
- On the F3B embed there is no focal part in this file: the outcomes the words point to are the kit's
  `OutcomeGroups`.

### Unresolved

- `OutcomeGroups`, `PredictionPrompt`, `CodeTrace` and `StepWaveform` (kit) keep their current look; the F3B point
  (outcomes across orders) lives in `OutcomeGroups`.
- The `use =` / `use <=` buttons keep their literal cyan classes on the dark code screen (unchanged lines; G7 counts
  them as existing palette).
- No BEFORE capture exists for the revealed shift-bench states; their heights after are listed above, not compared.
- Captures are not committed (`test-results/design-previews/batch-4/RaceConditionDebugger/{before,after,after-extra}`).

## TestbenchDriveComparison

Commit `0e02a931`. File: `src/components/visuals/TestbenchDriveComparison.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`. Not edited, because other components use them: the kit parts
`PredictionPrompt`, `CodeTrace`, `ValueChip` and `FidelityBadge`, and the shared `scheduler/RegionStrip.tsx`.

### Idea and focal part

The component has no props, so both embeds render the same thing. Its three cards appear once the prediction is locked
in or revealed.

- F2E `index.mdx` @252: "read only the verdict and the values". The first point listed after it is "`din = 7` is a
  race. Some legal orders let the flop capture 7, one cycle early". Idea: of the three drive styles, only the blocking
  one races. Focal part: the `din = 7` card and its "⚠ race" verdict (`data-fig-focus="race"`).
- F3C `index.mdx` @355: "which styles make the flop capture the pre-edge value in every order?", and after it, "`din = 7`
  writes in Active, the region where the flop reads `din`, so the flop captures 3 or 7 depending on the order". Idea and
  focal part are the same as in F2E.

### What changed

- Frame: the standard figure panel (`glass-liquid fig-panel`), with the tier field. In the default state this is the
  only visible change, because everything else on screen there is the kit's `FidelityBadge` and `PredictionPrompt`.
- The `din = 7` card (focal) is a lit rose object at full strength (rose means error): body gradient
  `--fig-rose-body` at `--fig-obj-top`/`-bottom`, the lit rim, raised (shadow offset 7) with a rose glow, and a heavier
  outline drawn as a 1 px ring outside the 1 px border, so the box keeps its size. Before, it had a flat
  `rose-500/[0.06]` fill.
- The two deterministic cards rest as emerald objects (emerald means match) at 40% of their body, with the rim and a
  flat shadow (offset 3). The outline is full `fig-emerald`. Before, it was `emerald-500/40` fill and border.
- Verdict chips: the race chip is a solid rose chip with a rose hairline and a small glow, in `fig-rose-text`. The
  deterministic chips are emerald chips in `fig-emerald-text`. Before, both used literal palette colours.
- The value readout ("Flop captures", "Testbench read of q") is a neutral glass tray on the card base
  (`hsl(var(--card)/0.85)` with a hairline and rim). Negative margins cancel its padding, so nothing moves. It is
  there so the value chips keep their contrast on the lit rose card (see Gates).
- The captured `q` value that differs from the pre-edge `din` (the `q 7` of the race) gets a 2 px rose ring. The
  value is taken from the scenario's `initial.din`, not hard-coded.
- The region strip sits in a well (fill and inset shadow, no padding). The strip itself is unchanged.
- The code stays the dark code screen in both themes. It gets an inset shadow plus a small drop shadow.
- G7: 0 new literal paints. Two literal-palette lines were removed.

### Proof (words and behaviour)

In jsdom, the base file (`git show 42ed5f9d:<file>`, as an untracked scratch copy beside the component) and the new
file were rendered side by side and put through the same seeded walks. Each walk acted, by click, Enter or Space, on
whatever controls were on screen: the four prediction options, "Lock in prediction", "Reveal without predicting",
"Assumptions and limits" and any control that appeared later. At each step it compared, for every element in DOM order,
all text, every `aria-*` value, role, title, test id, name, type, value, checked and disabled state, tabindex, `open`,
and the whole text content.

- Coverage: one configuration (the component has no props, and both embeds are `<TestbenchDriveComparison />`). 16
  seeded walks of 80 steps. 1,195 of the states compared show the three cards, and 155 show a wrong-answer feedback.
- Result: 1,296 states compared, 0 differences.
- The check does catch a change. With "Testbench read of q" changed to "Testbench read of Q" in a copy of the base,
  1,195 states reported a difference (every state that shows the cards).
- The scripts and the base copies were scratch files. They were deleted and are not in the repository.

### Heights

Captures were taken at 390 and 1440 in both themes, in the four states the capture tool walks, so 16 per embed and 32
in all. Every AFTER height equals its BEFORE height (0 px difference), and the two embeds give the same numbers:

| State | 390 before | 390 after | 1440 before | 1440 after |
|---|---|---|---|---|
| default | 688 | 688 | 462 | 462 |
| open "Assumptions and limits" | 1040 | 1040 | 638 | 638 |
| choose "Only the clocking block" | 1040 | 1040 | 638 | 638 |
| lock in prediction (cards shown) | 3009 | 3009 | 1909 | 1909 |

The default matches the reserved heights in `lazy-mdx-interactives.ts` (mobile 688, desktop 462). No operated state
grew.

### What I looked at

- The default contact sheets of both embeds.
- The 1440 state sheets (cards shown) of both embeds, in both themes. I looked at these twice: before and after the
  readout tray was added.
- Full-size crops of the cards at 390 in both themes, for F2E (first round) and F3C (final round).

The race card reads as the lit part in both themes, and the deterministic cards sit back. The verdict chips, the
`q 7` ring and the readout tray are legible at 390. The code screen stays dark in light mode. In light mode the lit
rose card is a pale pink, and the readout tray reads as a white panel inside it.

### Gates (unmodified `--only` runs after the last edit, base `42ed5f9d`)

| Embed | Last line | Failing gates |
|---|---|---|
| F2E @252 | FAIL — 2 of 11 gates failed | G5, G12 |
| F3C @355 | FAIL — 2 of 11 gates failed | G5, G12 |

Both embeds pass G2 (0 differences), G6 (0 phone text under 11 px), G7 (0 new literal paints), G11, G13, G14, G15, G16
and G17. Each run also prints two `REVIEW G14` lines ("No drawing isolated in the default state or after the first
reveal"). These are review items, not failures.

- G5: 20 below floor in each embed. All 20 are texts inside the shared `RegionStrip`, and they fail the same way in all
  three cards: the violet `q<=din` read mark (lowest 1.93:1), the amber `din` write mark (lowest 3.35:1), and the
  region header "ReNBA" at 390. `RegionStrip` paints these with literal palette colours, and this job did not edit it.
  I did not run the gate on the base, so I cannot show the base numbers for these 20. They fail equally on the race
  card and on the two resting cards, which have different backgrounds, so the strip's own colours are the likely cause.
- The first gate run showed 6 more G5 findings, and my restyle caused them. I fixed both causes:
  - The resting cards' outline at `fig-emerald/70` measured 2.53:1 in light mode. It is now full `fig-emerald`, and
    marks now measure 3.38:1 or more.
  - The "seen" label in the race card's value chip measured 4.11:1 in light mode. Pixels show the base at about 4.55:1;
    the lit rose body under the translucent chip took it below the floor. The neutral readout tray fixed it, and "seen"
    no longer appears in the findings.
- G12: 6 findings per embed, all in `RegionStrip`. The header labels "ReIn", "ReNBA" and "Post" overlap by 2 to 5 px at
  390 and 1280. The strip's nine-column grid is unchanged, so this overlap is in the base layout too.

The component was not changed to fit these gates.

### Checks

- Unit tests: `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`, 47 of 47
  pass. No test was changed.
- `eslint --max-warnings 0` is clean on the component.
- `npx tsc --noEmit -p .` exited 0 with no errors, for the whole tree at that moment.

### Decisions a reviewer may overturn

- The focal part is the racing card, not the two deterministic ones. The question asks which styles are safe, but both
  lessons' words lead with "`din = 7` is a race".
- The deterministic cards keep a full-strength emerald outline at rest. Only their body is at 40%. At 70% the outline
  fell under 3:1 in light mode.
- The value readout is a neutral glass tray on the card base. It is an added panel, and it exists for contrast.
  Another option would be a less deep rose body, but that would break the focal part's full-strength rule.
- The `q 7` chip gets a rose ring (an error value). It is the value the lessons name ("capture 7, one cycle early"),
  but it is a second rose accent inside the focal card.

### Unresolved

- `scheduler/RegionStrip.tsx` (shared) still has the old look: literal violet and amber marks under the floors, a
  literal rose box on the region where read and write meet, and header labels that overlap at 390 and 1280. It causes
  every remaining G5 and G12 finding in both embeds. It needs one restyle together with its other users.
- The kit's `PredictionPrompt` (the whole default state) still paints the prediction card and its verdicts with literal
  amber, emerald and rose. Batch 1 already asked for this kit change.
- The kit's `ValueChip` uses literal colours and an opacity-90 name label. Its contrast depends on what sits under it,
  which is why the readout tray was needed.
- The capture tool walks one prediction path (a wrong answer, then lock). The correct answer and "Reveal without
  predicting" were walked only in the jsdom proof, not captured. The cards render the same in every reveal path.
- Captures are not committed (`test-results/design-previews/batch-4/TestbenchDriveComparison/{before,after}`).

## RaceDebugChallenge

Commit `8b5ab9d1`. File: `src/components/visuals/RaceDebugChallenge.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`. The kit parts it uses (`CodeTrace`, `FidelityBadge`, `ValueChip`) were
not edited. No test was changed.

### Idea and focal part

- F3C `index.mdx` @1062, `<RaceDebugChallenge />` (the only embed). The words before it: "You will meet this race as
  a scoreboard error that only some runs show. Find the culprit line, then choose a fix. The model reruns every
  legal order and grades the fix twice". The words after it: "The culprit is the testbench's `din = 7`" and which
  fixes pass review. The point: trace a scoreboard error that only some orders show to its culprit line, then let
  the model grade the fix.
- Focal part, by state:
  - Before a fix is chosen: the failing run, the `UVM_ERROR [SCB] mismatch` card (`data-fig-focus="symptom"`), the
    error the reader starts from. It is a part in a state (error), so rose.
  - Once a fix is chosen: the model's grade of that fix (`data-fig-focus="verdict"`); the failing run card then drops
    to rest, so only one part is focal at a time.
- The culprit line itself is not lit before the reader picks it: that would give the answer away. The picked line is
  marked by `CodeTrace`'s own active-line band (cyan), as before.

### What changed

- Frame: the standard figure panel (`glass-liquid fig-panel`), with the tier field.
- Run cards: the failing run is a lit rose object at full strength, raised (shadow offset 7), with a 1 px ring and a
  glow; the passing run is an emerald object at rest (40% of its body over an opaque card base, full-strength
  outline, shadow offset 3). They were outlines in literal emerald and rose. Their log line uses
  `text-fig-emerald-text` / `text-fig-rose-text` in place of literal emerald and rose text.
- Suspect code: the dark code screen in both themes, unchanged, set into the panel with an inset shadow.
- Feedback line under the code ("Found it." / "Not this one."): `text-fig-emerald-text` / `text-fig-rose-text` in
  place of the literal classes.
- Fix options: the chosen fix is a lit cyan object (cyan means selected); the others are neutral glass with the lit
  rim. The radio accent is `--fig-cyan` in place of literal cyan.
- Fix grade (focal once a fix is chosen): a lit object at full strength, raised and glowing, emerald when the fix is
  deterministic, matches hardware and passes review, rose otherwise. It was a flat tint, emerald or amber.
- UVM driver code under the clocking-block fix: the dark code screen, unchanged, with an inset shadow.
- No border width, padding, margin, text size or DOM node changed.

### Proof (words and behaviour)

In jsdom, the base file (`git show 42ed5f9d:src/components/visuals/RaceDebugChallenge.tsx` as an untracked scratch
copy beside the component, so its relative imports resolve) and the new file were each driven by the same seeded
walk: 16 walks of 70 clicks over every enabled control on screen (the Assumptions summary, the three suspect
buttons, the hint button, the four fix radios). The two files were rendered one after the other, not together,
because their radios share one `name`. Each step compared, for every element in DOM order, its own text, every
`aria-*` value, role, title, test id, name, type, id, for, tabindex, hidden, open, disabled, href, and input values
and checked state, plus the whole text.

- Coverage: the component has one configuration (no props). 1,120 states compared, 29 distinct. The walks reached
  "Found it." in 531 states, a fix grade in 500 (the clocking-block code in 143, a rejected fix in 236), all three
  hints in 324, and Assumptions open in 544.
- Result: 0 differences, run on the committed file.
- The check catches a change: with "Review: " changed to "Reviewed: " in the new file's snapshots, 500 states
  reported a difference (every state that shows the grade).
- The scripts and the base copy were scratch files, deleted, not in the repository.

### Heights

Captures with `scripts/figure-capture.cjs --states all` at 390 and 1440 in both themes, default plus the seven
operated states the tool finds (32 captures). Every AFTER height equals its BEFORE height (0 px difference) in all
32:

| State (cumulative, as the tool operates them) | 390 before / after | 1440 before / after |
|---|---|---|
| default | 761 / 761 | 623 / 623 |
| Assumptions and limits open | 1113 / 1113 | 799 / 799 |
| suspect `always_ff` line | 1201 / 1201 | 847 / 847 |
| suspect `din = 7;` (found, fixes shown) | 1444 / 1444 | 999 / 999 |
| suspect `seen = q;` | 1181 / 1181 | 847 / 847 |
| Need a hint (1/3) | 1221 / 1221 | 867 / 867 |
| Another hint (2/3) | 1285 / 1285 | 891 / 891 |
| Another hint (3/3) | 1285 / 1285 | 871 / 871 |

The defaults equal the reserved heights in `lazy-mdx-interactives.ts` (mobile 761, desktop 623). The capture tool
never chooses a fix, so I took extra Playwright captures after the edit (`after-extra/`, Assumptions closed, `din = 7`
suspected, then each fix): `din <= 7` 1224 (390) / 915 (1440), clocking block 1436 / 1147, `#0` in the DUT 1264 / 935,
`#0` in the driver 1244 / 935, the same in both themes. There is no BEFORE capture of these four states; no box
changed padding, border width or text, so I expect the same heights, but that is not measured. No operated state was
made taller.

### What I looked at

The default contact sheet (390 and 1440, both themes), the three states sheets at 1440 and the compare sheets, and
two of the 16 extra captures at full size: clocking-block fix at 1440 light, `#0` in the DUT at 390 dark. The failing run reads
as the lit part in both themes, the passing run as emerald at rest; the code screens stay dark; the chosen fix reads
cyan; the grade reads emerald (accepted) or rose (rejected) and the failing run steps back to rest once a grade shows.
In light mode the unchosen fix cards are the neutral glass grey.

### Gate (unmodified `--only` run after the last edit, base `42ed5f9d`)

| Embed | Last line |
|---|---|
| F3C @1062 `RaceDebugChallenge@1062` | PASS — every required gate passed |

G5: 24 texts (min 5.92:1), 8 marks (min 4.26:1). G6: 0 phone text samples under 11 px. G7: 0 new literal paints;
a note lists 7 existing palette classes on untouched lines (the suspect buttons' amber, slate and cyan classes on the
code screen). Two REVIEW lines from G14 ("No drawing isolated in the default state or after the first reveal", 1440
dark and light): the component has no drawing, only cards and a code screen; nothing to change. The gate's revealed
state is the first operated state, so it does not measure the fix grade.

### Checks

- Unit tests: `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`, 47 of 47
  pass.
- `eslint --max-warnings 0` is clean on the component.
- `npx tsc --noEmit -p .` printed no errors for the whole tree at that moment (I did not capture its exit code).

### Decisions a reviewer may overturn

- The focal part moves: the failing run before a fix is chosen, the fix grade after. A reviewer may prefer the
  failing run to stay lit throughout.
- A rejected fix's grade is rose (error), where it was amber. Amber means Z and testbench.
- The two run cards keep the panel's surface with a state hue instead of becoming the dark code screen, though they
  hold log lines. They were never dark screens, and on a dark screen in light mode the figure text tokens would be
  their light-mode (dark) values, so the log hues would need literal colours.
- The culprit line is not marked before the reader picks it (it is the answer).

### Unresolved

- The suspect buttons on the code screen keep their literal classes (amber when suspected, slate otherwise, cyan
  focus ring): unchanged lines, which G7 counts as existing palette. Amber there means "suspected", not testbench;
  moving it to cyan would need a literal colour, since the figure tokens follow the page theme and the screen is dark
  in both.
- No BEFORE capture exists for the four fix-grade states; their heights after are listed above, not compared.
- While writing the extra-capture script I ran it once outside `scripts/browser-slot.sh` (one headless browser,
  about a minute, swap at 5.9 GB); every other browser job went through the slot wrapper.
- Captures are not committed (`test-results/design-previews/batch-4/RaceDebugChallenge/{before,after,after-extra}`).

### Review fixes

Commit `f8d0cd01`. One fault from review, fixed.

- **Run cards held log lines off the code screen (fault, art).** The two run cards ("UVM_INFO [SCB] match: q=3",
  "UVM_ERROR [SCB] mismatch: …") were light tinted cards with emerald and rose mono text in light mode. They are now
  the dark code screen in both themes (`bg-code-surface`, `text-code-foreground`, the "Run order" label in
  `text-code-muted`). The run's state moved from the text to the frame: an emerald or rose outline and a 3 px rule in
  the same hue beside the log line. The failing run, while focal (before a fix is chosen), keeps the ring, the deeper
  shadow (offset 7) and the rose glow; at rest it has the outline and the offset-3 shadow. The log text is no longer
  hued: the figure text hues follow the page theme, and their light values are too dark on the screen. This
  overturns the decision listed above ("The two run cards keep the panel's surface …").
- No word, aria value, role, test id or behaviour changed; no padding, border width or text size changed (the rule
  sits in the card's own padding with a matching negative margin).
- Checks: `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts` 47 of 47;
  eslint clean on the component; `npx tsc --noEmit -p .` exit 0.
- Captures (`after-fix/`, `--states all`, 390 and 1440, both themes, 32 captures): every height equals the earlier
  AFTER capture (default 761 at 390, 623 at 1440). Extra Playwright captures of the `#0` in the DUT fix
  (`after-fix-extra/`): 1264 (390) and 935 (1440) in both themes, the same as before the fix. I looked at the
  default contact sheet, the light compare sheet, a full-size crop at 390 light and the fix state at 1440 light.
- Gate, `--only RaceDebugChallenge@1062`, base `42ed5f9d`: PASS, every required gate passed (G5 24 texts min
  8.57:1, 16 marks min 3.81:1). Two REVIEW lines from G14 as before (no drawing to isolate).

## Independent review

The review looked at the AFTER captures and the diffs through three lenses: **art** (the rendered look against
DESIGN.md sections 13 and 14), **robust** (probes on the rendered pages: heights, contrast, sizes, keyboard) and
**code** (the diffs). 38 findings: 3 faults and 35 minor. Three code-lens findings repeat an art finding (R26 = R8, R31 = R12, R35 = R3). Two faults were fixed and closed; the third (the shared
region ladder) is still open.

### Faults

| # | Component | Lens | What | How it was handled | Checker's verdict |
|---|---|---|---|---|---|
| R1 | TimeSlotRegionMap (also TimeSlotTraceVisualizer, SVSchedulerRegionVisualizer) | art | The shared `RegionLadder` is the drawing these figures are about and is still in the old look: rung sublabels and rotated loop labels well under 11 px at 390, the rotated "reactive set · repeat" label crosses its loop path, rung strokes under 3:1 in light. In TimeSlotRegionMap only the frame, a well and the side card were restyled. | Not fixed: `RegionLadder.tsx` is shared by four components and was outside every job of this batch. | **still open**. No commit from `42ed5f9d` to `ba8b806a` touches `RegionLadder.tsx`; it still has `text-[9px]` rotated labels with literal `fill-cyan-800` / `fill-violet-800`, `text-[8.5px]`, `text-[10px]` and `text-[9.5px]` text. |
| R2 | RaceDebugChallenge | art | The two run cards held UVM log lines as emerald and rose mono text on light tinted cards, not on the dark code screen. | Fixed in `f8d0cd01`: the run cards are `bg-code-surface text-code-foreground` in both themes; the state moved to an emerald or rose outline and a 3 px rule; the focal failing card keeps its ring and glow. Heights unchanged (default 761 / 623). Gate PASS after the fix. | **closed**: fresh capture, both themes, 390 and 1440: both run cards are the dark screen with light mono text, the rose card is clearly focal, default 761 at 390 equals the reserve. |
| R3 | ModportExplorer | art | Output rows (chip, arrow, body) were protected amber (testbench / Z), so in the `slave` view the DUT's output `ready` read as testbench. | Fixed in `944f7a7c`: direction carries no hue. Output chips are filled ink with an ink arrow, input chips hollow with a `fig-generic` arrow, all rows neutral glass. Heights unchanged (2153 / 1401). Gate PASS after the fix. | **closed**: fresh capture: output rows are ink chips with ink arrows and no amber; the `slave` view's `output bus.ready` row is a neutral chip inside the cyan focal outline. Only the kit `PredictionPrompt` is still amber. |

### Minor findings

| # | Component | Lens | What | Outcome |
|---|---|---|---|---|
| R4 | TimeSlotRegionMap | art | In light the ladder's selected rung has an amber ring while the focal card is cyan (cyan ring in dark), and the amber "In a testbench:" label adds a third reading of amber. | open (ladder) |
| R5 | TimeSlotTraceVisualizer | art | The verdict (focal) does not lead: the unchanged ladder is the largest saturated object; in folded view (F3A) the current event tile also glows. | open (ladder) |
| R6 | TimeSlotTraceVisualizer | art | The process-order tray is a fieldset whose dark border meets a legend that wraps to two lines at 390 light, so the notch sits between the lines; the tray outline is darker than the rose focal verdict. | open |
| R7 | TimeSlotTraceVisualizer, RaceConditionDebugger, ClockingBlockSkewVisualizer, InterfaceSignalFlow | art | Parts at rest get the secondary neutral outline at full strength, heavier than the focal part (unselected tabs, timeline stage border, pending path steps that look like buttons, the "Compare two executions" run cards). | open |
| R8 | ClockingBlockSkewVisualizer | art | `cb.dout` row label runs up against its X hatch; the focal violet sample line and the cyan question cursor sit about 3 px apart at the `dout` 2→3 change. | open |
| R9 | ModportExplorer | art | In light the focal row's lit trace reads as a grey double line and the cyan glow is barely visible. | open (not re-checked after the R3 fix) |
| R10 | SVSchedulerRegionVisualizer | art | Region families use protected hues: active-set cyan is also "current step"; reactive-set violet (design) sits beside TB badges in F4C. | open (decision for the lead; see Decisions) |
| R11 | TestbenchDriveComparison | art | In the shared `RegionStrip` the labels ReIn / ReNBA / Post collide and the `q<=din` label overflows its Act cell; the same before the restyle. | open (`RegionStrip`) |
| R12 | RaceDebugChallenge | art | The selected suspect button is still literal amber ("suspected") beside the token-cyan selected fix. | open |
| R13 | TimeSlotRegionMap | art | The code example inside the focal card is clipped mid-comment with no scroll cue; unchanged by the restyle. | open (predates the batch) |
| R14 | InteractiveCode | art | Monaco's sticky-scroll rows hide the current step's lines at F2D step 1 (1440); at 390 the minimap takes about 40 px and forces wrapping; about 40 px empty above the step card title. Editor not part of the restyle. | open (predates the batch) |
| R15 | InterfaceSignalFlow | robust | Default at 390 is 2607.7 px against the reserved 2576 (+31.7). The same before any edit. | open (needs `lazy-mdx-interactives.ts`) |
| R16 | InteractiveCode | robust | F4B@335 default is 20 px under the reserve at both widths; the same before. | open (predates the batch) |
| R17 | shared RegionLadder | robust | Rung and frame strokes 1.62 to 2.49:1 in light; literal palette classes. | open (ladder) |
| R18 | shared RegionLadder | robust | "↺ came from here" is 9.5 px at 3.09:1 (F4C@1152, 390 light). | open (ladder) |
| R19 | InterfaceSignalFlow | robust | The pending-step glyph `·` is now `text-muted-foreground`: 3.41:1 dark, 3.90:1 light (decorative, `aria-hidden`; meets 3:1, not 4.5:1). | open |
| R20 | InterfaceSignalFlow | robust | "Never runs: the design does not compile." (12 px) and `○` on not-reached steps are 3.37 to 4.33:1 because of the base's `opacity-70`. | open (predates the batch) |
| R21 | ClockingBlockSkewVisualizer | robust | "Show advanced" toggle is a 16 px tall target, under 24 px. Not in the diff. | open (predates the batch) |
| R22 | TestbenchDriveComparison (shared RegionStrip) | robust | The amber `◆ din` mark is 3.65:1 (literal `text-amber-700`). Not proven whether new. | open (`RegionStrip`) |
| R23 | TimeSlotTraceVisualizer, SVSchedulerRegionVisualizer (kit ValueChip) | robust | The `▲` changed marker is 12 px at 3.18:1 (`text-cyan-600`). | open (kit) |
| R24 | TimeSlotTraceVisualizer, RaceConditionDebugger | robust | Tabs with `role=tab` do not respond to arrow keys; each is a Tab stop. Not in the diff. | open (predates the batch) |
| R25 | RaceConditionDebugger, TestbenchDriveComparison, ModportExplorer, InterfaceSignalFlow, ClockingBlockSkewVisualizer | robust | After "Lock in prediction" keyboard focus drops to the body (SVSchedulerRegionVisualizer moves it to "Next scheduler step"). Not in the diff. | open (predates the batch) |
| R26 | ClockingBlockSkewVisualizer | code | `LABEL_W` went from 66 to 54, so "cb.dout" (about 47 px from x = 6) ends at about x = 53 and the hatch starts at 55. | open (same as R8) |
| R27 | ClockingBlockSkewVisualizer | code | Narrower segments with the unchanged show-label rule: when no gap fits, a value label falls back to `x0 + 6` and can run past its segment. Only 9 states were checked by eye. | open |
| R28 | ClockingBlockSkewVisualizer | code | The timeline is a fixed 305 px drawing; heights were measured only at 390 and 1440, so the default at 768 and 1280 may now differ from before. | open (not measured) |
| R29 | RaceDebugChallenge | code | The `tb-delay` and `dut-delay` fix grades are now glowing rose, while the text says "Passes here, rejected in review" / "It is deterministic, but…". | open (decision for the lead) |
| R30 | RaceDebugChallenge | code | `focal = !pass && !fixResult` would light every failing outcome card if a scenario ever had more than one. | open |
| R31 | RaceDebugChallenge | code | Suspect buttons keep literal amber / slate / cyan classes (G7 counts them as existing). | open (same as R12) |
| R32 | SVSchedulerRegionVisualizer | code | `--fig-${hue}-body` class names are built by template literal; Tailwind cannot extract them and the CSS exists only because other files spell the same strings. | open |
| R33 | SVSchedulerRegionVisualizer | code | "Continue stepping" is a full-strength cyan body beside the full-strength focal row. | open |
| R34 | TimeSlotTraceVisualizer (FoldedSlotView) | code | The current event glows at full `--fig-glow`, the focal verdict at 0.6 ×; selected chips are full cyan bodies. | open |
| R35 | ModportExplorer | code | Amber output rows (same as R3) and `self-start` added to the view card (small layout change inside the same box). | amber part **closed** by `944f7a7c`; `self-start` kept |
| R36 | InteractiveCode | code | The test expectation changed (card to `glass-liquid fig-panel`) and the write-up had no "Test expectations changed" entry. | recorded here (see Decisions) |
| R37 | InteractiveCode | code | Several embeds already more than 4 px off the reserve; every embed's gate ends FAIL, attributed to Monaco without a base gate run. | open (see Gate failures left) |
| R38 | all | code | The jsdom proof scripts are scratch files and were not committed, so the walks cannot be rerun. | open |

## Gate failures left

Each failure from the gate record above, by cause.

1. **Shared region ladder (`scheduler/RegionLadder.tsx`)**: G5, G6, G12, G14 in 7 TimeSlotTraceVisualizer embeds
   (all but F3A@811), all 3 SVSchedulerRegionVisualizer embeds and all 4 TimeSlotRegionMap embeds; G15 in the 4
   TimeSlotRegionMap embeds.
   - What: literal rung strokes 1.55 to 2.5:1 in light (G5, text minimum 2.88 to 2.98:1); ladder text down to 6.93 px
     at 390 (G6); the rotated "reactive set · repeat" label crosses its loop path (G12); the first drawing is the
     ladder, 0.00% or 0.23% changed against a 5.5% floor (G14); the selected rung's fill equals its siblings'
     (G15, "1.00:1 against an inactive sibling").
   - Caused by the restyle: **no**. The file is unchanged since the base, and every finding is inside its SVG. Not
     proven by a gate run on the base (the base was not gated with `--only`).
   - Proposed ruling: do not accept as is. Restyle `RegionLadder` once, in one job, for all four users
     (`SVSchedulerRegionVisualizer`, `TimeSlotRegionMap`, `TimeSlotTraceVisualizer`, `RegionTraceExercise`): token
     colours, 11 px text at 390, the rotated label clear of its path, a selected-rung fill that differs. Until then,
     release these 14 embeds' restyles as they are (they improve the frame and pass G2 and G7) with a KNOWN entry
     naming `RegionLadder`, or hold the three components back from the release.
2. **Monaco inside `InteractiveCode`**: G11 and G12 in 5 embeds (all but B-AHB-2 and, for G12, E-PERF-1), G5 in F4B@335,
   I-UVM-3B@99 and E-PERF-1@178, G14 in all 7.
   - What: Monaco keeps code lines and line numbers in its DOM while they are scrolled above the visible top, where
     they overlap the file-name strip or the sticky-scroll rows (G11, G12); Monaco tokens on the highlighted or
     sticky lines at 1.00 to 1.46:1, the same in both themes, inside the dark code screen (G5); the gate isolates
     Monaco's canvas (minimap) as the first drawing, and that canvas is unchanged by rule (G14).
   - Caused by the restyle: **no**, judged from the gate JSON (every finding is Monaco text or canvas); not proven
     by a gate run on the base.
   - Proposed ruling: accept G14 (the editor canvas is not a figure). For G5, G11 and G12, either ask the gate to
     leave out Monaco's off-screen and token text, or run the base once to confirm the same findings exist at
     `42ed5f9d` and record them as KNOWN. Monaco's sticky scroll hiding the current step (R14) is a real fault for
     a learner and needs its own task (an editor option, outside this batch).
3. **Shared `scheduler/RegionStrip.tsx` inside `TestbenchDriveComparison`**: G5 (20 texts below floor: violet
   `q<=din` 1.93:1, amber `din` 3.35:1, the ReNBA header at 390) and G12 (6 header label overlaps, ReIn / ReNBA /
   Post) in both embeds.
   - Caused by the restyle: **no**. `RegionStrip` is unchanged and the reviewer saw the same overflow in the BEFORE
     captures (R11). The two G5 findings the restyle did cause were fixed before the last run.
   - Proposed ruling: same as the ladder: restyle `RegionStrip` once with its other users; release
     `TestbenchDriveComparison` with a KNOWN entry naming `RegionStrip`.
4. **G14 REVIEW notes** ("No drawing isolated in the default state or after the first reveal") at 1440 in both
   themes for ModportExplorer, InterfaceSignalFlow, RaceConditionDebugger@781, TestbenchDriveComparison (both) and
   RaceDebugChallenge. These are not failures: the components have no drawing. Proposed ruling: accept, as batch 1
   did for `ObjectHandleVisualizer` and `AnalysisBroadcastVisualizer`.

## Still open

- The shared `RegionLadder` (R1, R4, R5, R17, R18 and gate failure 1). This is the one fault the batch did not close.
- The shared `RegionStrip` (R11, R22, gate failure 3) and `TraceNarration` (literal cyan kind chip), and the kit
  parts `PredictionPrompt`, `ValueChip`, `OutcomeGroups` that still paint literal palette colours. Kit requests, as
  in batch 1.
- Monaco in `InteractiveCode` (R14, gate failure 2), and the line highlight rule in `globals.css`, which would need a
  code-screen cyan token.
- Heights off the reserve before the batch: `InterfaceSignalFlow@556` at 390 (+32 px, R15) and four
  `InteractiveCode` embeds (F4B −20, I-UVM-3B +20 at 390, E-INT-1 +40 / +20, E-PERF-1 +80 / +20; R16, R37). Both need
  `src/components/mdx/lazy-mdx-interactives.ts`, which no job here could edit.
- No BEFORE capture of states the capture tool never reaches: revealed InterfaceSignalFlow presets, the revealed
  shift bench of RaceConditionDebugger, the RaceDebugChallenge fix grades, the ModportExplorer `slave` / `monitor` /
  `drv` views, the TestbenchDriveComparison correct-answer path, TimeSlotRegionMap rung selections. Their AFTER
  heights are recorded; equality with the base follows only from "paint only".
- 768 and 1280 were not captured in this batch (the gate runs cover them). ClockingBlockSkewVisualizer's default at
  those widths may differ from before (R28).
- The minor art findings R6 to R10, R12, R13 and the code findings R27, R29, R30, R32 to R34 are not fixed.
  R29 (rose for "passes here, rejected in review") and R10 (region family hues) are decisions for the lead.
- Keyboard and target findings that predate the batch: R21, R24, R25.
- Evidence: the jsdom proof scripts are not committed (R38). Captures are not committed; after this job only the
  AFTER contact sheets are kept under `test-results/design-previews/batch-4/<Component>/after/`.

## For the release

Files changed from `42ed5f9d484baa03af8888fb2a46a505ab9e8234` to the branch head (`git diff --name-only`), 40 files:

```
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4-status.md
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.md
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/ClockingBlockSkewVisualizer.md
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/InteractiveCode.md
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/InterfaceSignalFlow.md
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/ModportExplorer.md
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/RaceConditionDebugger.md
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/RaceDebugChallenge.md
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/SVSchedulerRegionVisualizer.md
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/TestbenchDriveComparison.md
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/TimeSlotRegionMap.md
docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/TimeSlotTraceVisualizer.md
docs/planning/site-design-refresh-2026-11-10/reports/B-AHB-2_AHB_Pitfalls_and_Deadlocks.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/E-INT-1_Integrating_UVM_with_Formal_Verification.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/E-PERF-1_UVM_Performance.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/F2D_Reusable_Code_and_Parallelism.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/F2E_First_Self_Checking_Testbench.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/F3A_Simulation_Semantics.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/F3B_Scheduling_Regions.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/F3C_Delta_Cycles_and_Race_Conditions.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/F4B_Interfaces_and_Modports.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/F4C_Clocking_Blocks.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/I-SV-2B_Advanced_Constrained_Randomization--randomization-methods.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/I-SV-3A_Functional_Coverage_Fundamentals--coverage-options.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/I-SV-4A_SVA_Fundamentals--immediate-vs-concurrent.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/I-SV-4B_Advanced_Temporal_Logic--multi-clocking.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/I-SV-4C_Checkers.42ed5f9d484b.base.json
docs/planning/site-design-refresh-2026-11-10/reports/I-UVM-3B_Advanced_Sequencing_and_Layering--virtual-sequences.42ed5f9d484b.base.json
src/components/animations/InterfaceSignalFlow.tsx
src/components/ui/InteractiveCode.tsx
src/components/visualizers/SVSchedulerRegionVisualizer.tsx
src/components/visuals/ClockingBlockSkewVisualizer.tsx
src/components/visuals/ModportExplorer.tsx
src/components/visuals/RaceConditionDebugger.tsx
src/components/visuals/RaceDebugChallenge.tsx
src/components/visuals/TestbenchDriveComparison.tsx
src/components/visuals/TimeSlotRegionMap.tsx
src/components/visuals/TimeSlotTraceVisualizer.tsx
src/components/visuals/scheduler/FoldedSlotView.tsx
tests/components/InteractiveCodeTheme.test.tsx
```

Proposed checkpoint message:

```
Checkpoint 41: figures batch 4, ten scheduler, clocking and code interactives in the new figure look

TimeSlotTraceVisualizer (with FoldedSlotView), ClockingBlockSkewVisualizer, SVSchedulerRegionVisualizer,
InteractiveCode, ModportExplorer, InterfaceSignalFlow, TimeSlotRegionMap, RaceConditionDebugger,
TestbenchDriveComparison and RaceDebugChallenge restyled: 31 embeds in 16 lessons. Paint, depth and layout
inside the same box only; words and behaviour proved unchanged in jsdom against 42ed5f9d; default heights
unchanged. Independent review: 3 faults, 2 fixed (RaceDebugChallenge logs on the code screen, ModportExplorer
direction without amber), the shared RegionLadder left in the old look. Gate record: 8 of 31 embeds pass; the
failures are in the unedited RegionLadder, RegionStrip and Monaco (see cloud/batch-4.md).
```
