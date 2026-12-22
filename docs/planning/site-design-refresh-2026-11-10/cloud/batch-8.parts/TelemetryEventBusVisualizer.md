## TelemetryEventBusVisualizer

Commit `b312831e0`. File: `src/components/visuals/TelemetryEventBusVisualizer.tsx` (only this file). Base commit for
every gate run: `0d2a422a7783608ff53d3acfc566fb96ec3fe808`. Its kit parts (`VisualFrame`, `SegmentedControl`,
`PredictionPrompt`) keep their own look. No test, lesson, kit, gate, exceptions or baseline file was edited.

### Idea and focal part per embed

All three embeds are `<TelemetryEventBusVisualizer />` with no props, so the component has one configuration.

- **I-UVM-1D `index.mdx` @335.** The words before it: `crc_inject_test` corrupts the CRC of packets 2 and 4 on purpose
  (two *expected* `CRC` errors); "packet 5 then exposes a *real* DUT bug through an `SCB` error"; five questions on what
  each knob does to the count. Idea: reporting knobs change which errors are counted, and the one that matters is the
  real bug. Focal part: the packet 5 `SCB` report.
- **A-UVM-9 `index.mdx` @690.** The words: predict the `UVM_ERROR` count for `none`, `crc_demoter` and
  `error_swallower`; the debrief: "`crc_demoter` leaves 1: the real bug still fails the run", "`error_swallower` leaves 0:
  the run passes with a real bug in it". Same focal part: the packet 5 report.
- **E-DBG-1 `index.mdx` @114.** The words: three presets (demote, catch every error, `UVM_NO_ACTION`); the debrief judges
  each verdict honest or "a lie" by whether the real `SCB` mismatch is counted. Same focal part.
- In the component: after the reveal the focal part is the real bug's row in the fate table (`data-fig-focus="real-bug-row"`,
  a 2.5 px `border-fig-generic` overlay with a soft glow, `absolute inset-0` on the row, so it takes no layout). Before the
  reveal the packet 5 line in "Reports issued" carries a 2 px outline in the code screen's own ink (`border-code-foreground`),
  which is **not declared** as `data-fig-focus` (see Decisions). It hides through `group-has-[[data-fig-focus=real-bug-row]]`
  once the row exists, so one part is ringed at a time (checked in jsdom at every step of the proof walks).

### What changed in the look

- **Panel.** `VisualFrame` takes `fig-panel` (plus the `group/tele` name for the ring switch). No size change.
- **Knobs tray.** Was a plain `bg-card` box; now a recessed opaque well (`border-border`, `--fig-well`, inset shadow; S12).
- **Issued log.** Stays the dark code screen (S5). The time and source columns were literal `slate-400`; now
  `text-code-muted`. The packet 5 line takes the outline above; its `li` is `w-max min-w-full`, so at 390 the ring wraps
  the whole scrolled line and its right end goes behind the scroller's edge instead of crossing the code text.
- **Fate table.** Sits on the amber prediction card: now opaque (`bg-card`, `border-border`; S7). Real bug row: the rose
  soft fill (`bg-fig-rose-fill`, error) at full strength with the focal ring; its "Real bug" chip
  `bg-fig-rose-fill text-fig-rose-text`.
- **Fate cues.** Rose (`text-fig-rose-text`) is an error lost to UVM's count: caught, `UVM_NO_ACTION`, and `$error`
  (invisible to UVM; it was amber, which means testbench or Z). Emerald (`text-fig-emerald-text`) is "shown + counted".
  "counted, not shown" was sky (info, not a figure hue; S10): now the foreground. Filtered and not reached stay muted.
  Glyphs and words kept. The "↓ demoted to" chip was amber: now a neutral chip (`border-border bg-muted text-foreground`).
- **Verdict.** Right reason: emerald object at rest strength (ok). Bug escapes: rose object at rest strength (error).
  Fails for the wrong reason (was amber): neutral opaque readout (S10). Border width and padding unchanged.
- **Kept.** The simulator log, report summary, catcher and test code stay the dark code screen in both themes (S5). No
  button or control was restyled (S2, S9). All 25 literal palette classes removed, none added.
- No word, aria value, role, title, test id, form value, border width, padding or element order changed. Added elements:
  two empty `aria-hidden` spans (the log outline, the `FocalRing`); the packet 5 `li` and the real bug `tr` took
  `relative`.

### Proof (words and behaviour)

In jsdom (scratch, not committed): the base file (`git show 0d2a422a:src/components/visuals/TelemetryEventBusVisualizer.tsx`
into the git-ignored `test-results/proof-telemetry/`) and the new file rendered side by side. Compared after every action:
every element's own text, every attribute except `class`, `style` and `data-fig-*` (React ids mapped in order), input
value, checked, disabled and `details` open state, and the whole text. The two ring spans are skipped (the check fails
if one holds text or children or is not `aria-hidden`); it also fails if more than one `data-fig-focus` exists or the log
outline is missing.

- Eight seeded walks of 150 actions over every enabled control (presets, the four knobs by click and by arrow key,
  prediction options, lock in, reveal without predicting, every `summary`): **1,200 steps, 254 distinct states, 86 steps
  in a revealed state, 0 differences.**
- A scripted walk: every knob combination (3 x 3 x 3 x 2 = 54), each with every prediction option locked in and with
  reveal without predicting, all `details` opened, then the prediction re-armed by a knob: **864 steps, 0 differences.**
- The check catches a change (one word altered in a snapshot is reported).
- Run again after the last change to the component's paint: same counts, 0 differences.

Unit tests `tests/components/visuals/TelemetryEventBusVisualizer.test.tsx` and `tests/components/a11y-phase0.test.tsx`:
19 of 19 pass, unchanged. `eslint --max-warnings 0` on the component and its test: clean. `npx tsc --noEmit -p .`: one
error, in my own scratch config under `test-results/proof-telemetry/` (since deleted); none in the component or its test.

### Heights

Reserved: height 1122, midHeight 1078, tabletHeight 1122, mobileHeight 1676. Measured with `scripts/figure-capture.cjs`
(`--states all --max-states 20`, 390 and 1440, both themes) for all three embeds; every AFTER height equals its BEFORE
(120 of 120 captures).

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 1676 | 1676 | 1122 | 1122 |
| "Assumptions and limits" open, presets, knobs, option picked | 2112 | 2112 | 1318 | 1318 |
| "Lock in prediction" (revealed) | 4234 | 4234 | 2837 | 2837 |
| "Pipeline steps" open | 4354 | 4354 | 2893 | 2893 |

Revealed preset states (scratch Playwright, after only, both themes equal): Demote 4445 / 3181, Catch every error
4461 / 2973, `UVM_NO_ACTION` 3874 / 2733, `+UVM_MAX_QUIT_COUNT=2` 3694 / 2641 (390 / 1440). No class that sets a size
changed, so no operated state grew.

### Gate result per embed

From unmodified runs after the last change to anything that runs (a comment in the file's header was reworded after the
runs, before the commit):

- **TelemetryEventBusVisualizer@335:** PASS, every required gate (G2, G5 min texts 5.34:1 and marks 5.42:1, G6, G7, G11
  to G17). G14 REVIEW: "No drawing isolated in the default state or after the first reveal" (1440 dark and light),
  accepted under S1.
- **TelemetryEventBusVisualizer@690:** PASS, same gates and the same two G14 REVIEW notes.
- **TelemetryEventBusVisualizer@114:** PASS, same gates (G5 min texts 5.31:1) and the same two G14 REVIEW notes.
- An earlier run on @335 failed G17 ("default/revealed focal part has no measurable outline"): the outline was then a
  `border-code-foreground` span in the log and an inset shadow on the row's cells (a `tr` outline does not paint in a
  collapsed table). Fixed by the `border-fig-generic` overlay on the row and by not declaring the log outline.

### Evidence

`test-results/design-previews/batch-8/TelemetryEventBusVisualizer/after/` (not committed): one folder per lesson (all
states, sheets) and `revealed/` (the four presets revealed, `heights.json`). Looked at: 1440 light and 1440 dark revealed
with pipeline steps open, 390 dark default, the @114 default sheet, 390 light revealed with steps open (@690), and crops
of 1440 light demote and catch-every-error, 390 light catch-every-error and default, 390 dark demote.

### Decisions a reviewer may overturn

- **The log outline before the reveal is not declared as the focal part.** No figure token holds 3:1 on the code screen
  in both themes (the code screen is dark in light mode; `fig-generic` is 36% grey there), and the gate only measures
  `border-fig-*` marks. So the default state has an undeclared outline in the code screen's ink, and the declared focal
  part exists only after the reveal (G14 counts the revealed one). The alternative is no outline before the reveal.
- **`$error: invisible to UVM` is rose** (was amber): it is an error UVM never counts, the same story as caught and
  dropped errors. Amber means testbench or Z.
- **"Test FAILS for the wrong reasons / not because of the real bug" is a neutral readout** (was amber), under S10: it is
  neither the escape (rose) nor the honest fail (emerald).
- **The focal ring is `border-fig-generic` 2.5 px** (as `ConfigDbExplorer` in batch 9), not the foreground, because the
  gate measures only `border-fig-*` marks.

### Kit requests

- `PredictionPrompt`: amber card, amber "Lock in prediction" button and literal emerald/rose option and feedback colours
  are old look (S8).

### Unresolved

- At 390 the fate table scrolls sideways (base layout): after the capture tool opens "Pipeline steps" the table is
  scrolled and the left columns and the ring's left edge sit behind the scroller's edge (S17, recorded, not changed).
- At 390 the issued log, the logs and the code scroll sideways as before (S17).

### Review fixes

Two review faults, one cause: the revealed focal ring was an `absolute inset-0` span inside the real bug's `<tr>`,
which took `relative`. WebKit (Safari and every iOS browser) does not make a relatively positioned table row a
containing block (WebKit bugs 240961 and 291407), so there the ring resolved against the figure panel and the row had no
ring.

- **Reproduced** with a scratch Playwright probe in WebKit 26.0 at 1440 light before the fix (the reviewer's numbers:
  ring 798x2491 on the panel, `tr` position `static`). After the fix the same probe gives the row 714x89 and three ring
  segments that tile it exactly (45.6 + 186.6 + 481.8 px wide, 88 px tall) in WebKit 1440 light and dark and 390 light
  and dark, and in Chromium 1440 light and dark and 390 dark. Firefox did not launch on this machine (sandbox error), so
  it was not checked.
- **Fix:** `data-fig-focus="real-bug-row"` moves to the `<tr>` (no paint, no position); each of its three cells takes
  `relative` and holds one `border-fig-generic` 2.5 px segment (left+top+bottom, top+bottom, right+top+bottom). Each
  segment is clipped at its seams with `clip-path`, and its glow sits on a child that runs 24 px past each seam, so the
  glow is even along the row and nothing shows inside the row (pixel check in Chromium 1440 dark: no change across the
  seams inside the row, a 1-level notch of 765 in the glow band above and below). The log line's pre-reveal outline still
  hides through the same `:has([data-fig-focus=real-bug-row])` rule. No word, aria value, role or behaviour changed.
- **Unit test added:** after the reveal there is one `data-fig-focus`, it is the `tr`, the `tr` is not `relative`, and
  its three cells are `relative` and hold the start, middle and end segments.
- **Heights:** AFTER capture of @335 (`--states all --max-states 20`, 390 and 1440, both themes, 40 captures, 0 errors)
  equals the table above in every state (1676/1122 default, 4234/2837 revealed, 4354/2893 with steps open).
- **Looked at:** the 1440 states sheet with steps open (both themes), WebKit row and table crops at 1440 light and dark
  and 390 light, Chromium 390 dark and 1440 dark row crops, a 390 light revealed crop.
- **Gate (base `0d2a422a7783608ff53d3acfc566fb96ec3fe808`):** @335, @690 and @114 PASS every required gate (G2, G5 min
  texts 5.34:1 / 5.34:1 / 5.31:1 and marks 5.42:1, G6, G7, G11 to G17; G17 finds the segments as the focal outline).
  The same G14 REVIEW note "No drawing isolated in the default state or after the first reveal" at 1440 dark and light
  for each embed, accepted under S1.
- Unit tests: the component's 6 pass; `a11y-phase0` failed once on its whole-`src` scan of "Reveal without predicting"
  buttons when run together with the component test under load, and passed 14 of 14 when run again alone (this
  component has no such button). `eslint --max-warnings 0`: clean. `tsc --noEmit -p .`: clean.
- The gate and the captures are Chromium; WebKit was checked only with the scratch probe above.

## Closing stage

Component commit: "Figures batch 8: TelemetryEventBusVisualizer closing fixes" (`cfaeee711`,
`src/components/visuals/TelemetryEventBusVisualizer.tsx` only). The unit tests did not change.

### What was done per ruling

- **V4, the Knobs legend (finding 3).** The legend (element and word unchanged) is now `absolute left-3 top-1.5` inside a
  `relative` fieldset whose top padding is 28 px (`pt-7`), so it is not the rendered legend: it sits inside the tray on
  its own band, and the rim and inset shadow no longer run behind it. A first try floated the legend as the grid's first
  item: Chromium placed it inside the tray, but WebKit 26 still drew it on the border (a floated legend in a grid
  fieldset; a scratch test page confirmed it, and a block fieldset is fine in both), so it was replaced before any
  commit. Measured from the tray's top edge in Chromium and WebKit, 390 and 1440: legend 7 to 23 px, first knob row at
  29 px (6 px clear of both).
- **V11, the ring seams (checker's note).** The start and middle ring segments take `-right-px`: each reaches one pixel
  past its right seam, under the next cell's segment, so the two clip edges overlap instead of meeting on a fractional
  pixel. Measured (1440): start 363.0 to 409.6 on a cell ending at 408.6, middle 408.6 to 629.1 on a cell ending at
  628.1; the same at 390 and in WebKit. Looked at the top and bottom ring lines at both seams enlarged (E-DBG-1 row,
  1440 light and dark, 390 light, device scale 2): the ring line is unbroken at the seams. WebKit 1440 light and dark:
  the ring is unbroken. Left as seen: in the glow above the ring, at the first seam, a faint one-pixel vertical line
  shows when enlarged (the two glows overlap in that pixel, or meet there); not visible at normal size. Not fixed.

### Proof that words and behaviour are unchanged

Scratch Vitest (jsdom), the batch-head file against the new file: eight seeded walks of 60 actions (every button,
radio and summary), all text and every attribute but `class`, `style` and `data-fig-*` (ids normalised), input values,
checked and disabled compared: **488 states, 0 differences**. A head copy with "Knobs" changed to "Knob" gave 488
differences. Not committed.

### Heights (outer height, CSS px)

| State | 390 | 1440 | Reserved |
| --- | --- | --- | --- |
| default, all three embeds, both themes, Chromium | 1677 | 1123 | 1676 / 1122 |
| default, I-UVM-1D, WebKit (both themes) | 1677 | 1123 | 1676 / 1122 |

Each is 1 px over the reserved height (within the 4 px rule). Before the legend change the same views measured 1677 and
1123 in Chromium with the floated legend; the batch head was not measured in this job.

### Gates (each an unmodified run after the last edit)

- `TelemetryEventBusVisualizer@335` (I-UVM-1D): `PASS — every required gate passed` (225 s). G5 588 texts (min
  5.34:1), 220 marks (min 5.42:1).
- `TelemetryEventBusVisualizer@114` (E-DBG-1): `PASS — every required gate passed` (197 s). G5 588 texts (min
  5.31:1), 220 marks (min 5.42:1).
- `TelemetryEventBusVisualizer@690` (A-UVM-9): `PASS — every required gate passed` (368 s, run once, last).

Each: G2 0 differences; G6 0; G7 0; G11 to G17 0 findings; two REVIEW G14 "No drawing isolated…" notes at 1440
(accepted, S1).

### Looked at

Captures in `test-results/design-previews/batch-8/TelemetryEventBusVisualizer/close/` (all three embeds, 390 and 1440,
both themes, Chromium; I-UVM-1D also in WebKit at 390 and 1440): the Knobs tray, the default state, the revealed state
and the focal row. Read: Knobs 1440 dark, Knobs 390 light, I-UVM-1D default 1440 light, the WebKit Knobs at 1440 light
(from the floated try, which showed the fault above), the focal row in Chromium (E-DBG-1 1440 light) and WebKit
(I-UVM-1D 1440 light), A-UVM-9 row at 390 dark (the row runs behind the scroller's right edge, as before: S17), and the
enlarged seam crops.

### Checks

Unit tests (`AxiMemoryMathVisualizer`, `TelemetryEventBusVisualizer`, `a11y-phase0`): 28 of 28 pass, after the last
edit. eslint `--max-warnings 0` on both component files: clean. `npx tsc --noEmit -p .` once at the end of the job: rc 0,
no output.
