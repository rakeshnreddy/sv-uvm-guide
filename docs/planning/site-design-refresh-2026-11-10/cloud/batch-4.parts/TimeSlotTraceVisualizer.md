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
