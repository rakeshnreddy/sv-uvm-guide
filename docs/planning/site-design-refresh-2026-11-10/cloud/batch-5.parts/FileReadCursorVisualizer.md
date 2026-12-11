## FileReadCursorVisualizer

Commit `616d81df22f08af0e8dd32d8e2a81259885741c1`. File: `src/components/visuals/FileReadCursorVisualizer.tsx`. Base commit for every gate run:
`36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6`. No other source file, lesson, kit, gate or baseline file was edited.
The component imports only the kit and `lib`, so it has no parts of its own in this batch.

### Proved in

All six embeds are in `content/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx` (the lesson
is unchanged since the base, so the lines are the base lines).

| Embed | Props | Gate, last line |
|---|---|---|
| @739 | `mode="cursor" preset="feeding-files"` | FAIL — 1 of 11 gates failed (G5) |
| @981 | `mode="plusargs" preset="lesson"` | PASS — every required gate passed |
| @1382 | `mode="bench" preset="worked-example"` | FAIL — 1 of 11 gates failed (G14) |
| @1542 | `mode="debug" preset="case-2"` | FAIL — 1 of 11 gates failed (G17) |
| @1705 | `mode="cursor" preset="robust-parsing"` | FAIL — 1 of 11 gates failed (G5) |
| @1718 | `mode="plusargs" preset="regression-scale"` | PASS — every required gate passed |

### Idea and focal part

From the lesson's words before each embed (none has a caption):

- @739, cursor, `feeding-files`: "Watch the read cursor move through the same `in.txt` ... see where the cursor stops
  after each `$fscanf`". Each call moves a read cursor along the file. Focal part: the read cursor on the tape
  (`▼` and its cell), with the characters the current call consumes.
- @1705, cursor, `robust-parsing`: "watch the first `$fscanf` take its third field from the next line; then switch
  the loop to `$fgets + $sscanf`". Focal part: the same, the cursor and the span the call consumes (which crosses the
  newline), and with `$fgets` the span on the line buffer.
- @981, plusargs, `lesson`: "Pick each lookup and watch which plusarg its prefix matches, including the query "V"".
  Focal part: the plusarg being compared, with the query slid under it; at the result, the plusarg that matched.
- @1718, plusargs, `regression-scale`: "neither value is the default 1, so you can tell which plusarg won. Reorder the
  two". Focal part: as @981, the comparison and the winning plusarg.
- @1382, bench, `worked-example`: "step the run and watch the vector travel from the file to `u_dut` and back to the
  check". Focal part: the active arrow of the bench diagram (kit `BlockDiagram`, unchanged) and the span the read
  consumes on the tape.
- @1542, debug, `case-2`: "click the line you suspect, then try each fix and rerun: notice which fixes repair the
  cause". The lab's own first words are "Read the log". Focal part: the log that lies (the symptom), which is what
  the learner reads before any line is clicked.

Declared with `data-fig-focus`, one visible at a time: `read-cursor` on the cursor cell (or the EOF cell) of the live
run's tape only (the snapshot tapes in the prediction and `$fgets` views do not declare it); `comparison` on the
plusarg being compared, and at the result on the plusarg that matched; `bench-diagram` on a wrapper around the kit
`BlockDiagram`; `symptom` on the debug log.

### What changed and why

- **Panel.** The frame (`VisualFrame`, kit) gets `fig-panel`, so the lab sits on the tier field with the panel's
  sheen. No size change.
- **Tape (the instrument).** The tape figure was `bg-card` with a hairline; it is a recessed well. Unread characters
  were flat cells; they are neutral glass objects (quiet gradient, lit rim, shadow at offset 3) with a full
  `fig-generic` outline. Characters consumed by this call were `cyan-500/20` fills; they are lit cyan objects at
  full strength (cyan means active) with a soft glow, and keep the bold underline. Characters consumed earlier sit
  in the well (`fig-well`, struck, `fig-generic/30` outline), so the unread part reads as the part still to come.
  The character left unread after a mismatch keeps its dashed outline in `fig-rose` on the rose fill with
  `fig-rose-text` ("dashed red" in the legend stays true), also when the cursor is on it. The EOF cell's dashed
  outline is `fig-generic`.
- **Read cursor (focal).** Still amber (the testbench's own mark, as the `TB` badges): a `fig-amber` outline and a
  1.5 px amber frame inside it, drawn as an inset shadow, so the cell keeps its size; the live run's cursor is also
  raised (shadow offset 7). No ring and no glow outside the cell. `▼` is `fig-amber-text`; its line box is now 8 px
  (`-top-2`, `leading-[8px]`, was `-top-3` with the 16 px line of `text-xs`), so it sits in the same gap above the
  cell without its box overlapping the cell.
- **Plusarg scan.** The plusarg being compared was a `cyan-500/10` box; it is a lit cyan object, raised and
  glowing. A plusarg that was examined and matched is now an emerald object at rest (new paint: match); the other
  examined ones are neutral glass. A plusarg the scan never reached was the same box at 60% opacity, which took its
  text to 2.6:1 in light; it now sits recessed in the well at full opacity. Matched characters are
  `fig-emerald-fill` with `fig-emerald-text`, the first mismatch `fig-rose-fill` with `fig-rose-text`, the converted
  remainder `fig-amber-fill` with `fig-amber-text` (the legend says "shaded amber"), the query's dashed outline
  `fig-cyan`, its mismatch a solid `fig-rose`. The command line is a well and its plusargs neutral glass objects.
  The selected preset is a lit cyan object (it was `cyan-500/15`); the other presets are an outline with no fill
  (they were `border-border` on the card), so the selected one is the only filled one.
- **Predictions.** The card keeps its amber tint, now `fig-amber` at the same 6% with a `fig-amber/40` outline and
  an inset shadow, so it matches the kit `PredictionPrompt` that bench mode uses. Options are neutral glass; the
  chosen one is amber at rest (it was `amber-500/10`); after the reveal the right answer is emerald at rest and a
  wrong committed answer rose at rest; the radio accent is `fig-amber`. "Lock in prediction" was a solid
  `amber-500` button with `slate-950` text; it is a lit amber object (amber body gradient, `text-foreground`, an
  inset 1 px `fig-amber` outline drawn as a shadow, so the box does not grow). In the next-return chooser the
  chosen return is amber at rest and the others an outline with no fill.
- **Debug.** The log (focal) keeps the dark code screen; its hairline `border-border/70` is a full `fig-generic`
  outline (the screen's background is clipped inside it) and the panel is raised (shadow offset 7). The fix options
  are neutral glass in a well, the chosen fix cyan at rest, "Rerun with this fix" a lit
  cyan object (it was a solid `cyan-500` button). Verdict and feedback text use `fig-emerald-text`,
  `fig-rose-text` and `fig-amber-text` with their old meanings.
- **Readouts.** The step narration is neutral glass with a rim; the "Returned" chip is amber at rest with
  `fig-amber-text` (it was `amber-500/10`, `amber-900` / `amber-100`).
- **Code screen.** Code, logs and transcripts stay the dark code screen in both themes. On the debug suspect list
  the line numbers are `text-code-muted` (they were `slate-400`, the kit `CodeTrace` uses `code-muted`) and the
  lines that cannot be clicked `text-code-foreground/80` (they were `slate-300`). The log's error line
  (`rose-300`) and the suspect-line highlight (`emerald-400` / `rose-400`, `white/5` hover, `cyan-400` focus ring)
  are unchanged: the light values of the figure tokens would be too dark on the dark screen.
- **Literal colour classes:** 81 in the base, 7 now, all on those unchanged code-screen lines (the gate's G7 note
  reads "7 on untouched lines"). 0 figure tokens before. No border width, padding, margin or text size was added or
  removed; font weight was added only on the selected preset and the chosen next-return option (`font-semibold`, as
  the kit `SegmentedControl` does), which does not change their height.

### Proof (words and behaviour)

In jsdom, from a scratch vitest file outside the tracked files (not committed): the base file
(`git show 36a3a3fe:...`) and the new file rendered side by side for each of the six embed configurations, twelve
seeded walks of 150 actions each over whatever controls are on screen (buttons, radios, labels, selects, the
scrubber, `<summary>`), the same action on both, with playback timers advanced between actions. At every step it
compared, in document order, every element's tag, own text, every `aria-*` value, role, title, test id, `data-state`,
type, name, `for`, id (ids normalised by first appearance), href, tabindex, min, max, step, disabled, hidden, open,
value, the input value and checked state, and the whole text content.

**6 configurations, 72 walks, 10,872 compared states, 24 to 77 distinct controls operated per configuration:
0 differences**, run again after the last edit with the same result. The check catches a change: with three words altered in revealed states of a copy ("then step
forward:", "Rerun log (same bench model)", "not yet compared"), the walks reported 87, 19, 27, 99 and 28
differences in the five configurations that reach those states, and 0 in bench mode, which has none of them.

### Heights

Default state, measured on the AFTER captures (`test-results/design-previews/batch-5/FileReadCursorVisualizer/`),
equal to BEFORE and to the reserved height in `src/components/mdx/lazy-mdx-interactives.ts` in both themes. Those
captures were taken before the last three edits; those edits change only shadows, colours, backgrounds, a glyph's
line box inside an absolute box, and an outline's colour at the same width.

| Embed | Preset | 390 before / after | 1440 before / after | Reserved phone / desktop |
|---|---|---|---|---|
| @739 | feeding-files | 1938 / 1938 | 1328 / 1328 | 1938 / 1328 |
| @981 | lesson | 1685 / 1685 | 1156 / 1156 | 1685 / 1156 |
| @1382 | worked-example | 1024 / 1024 | 659 / 659 | 1024 / 659 |
| @1542 | case-2 | 1584 / 1584 | 1493 / 1493 | 1584 / 1493 |
| @1705 | robust-parsing | 2165 / 2165 | 1392 / 1392 | 2165 / 1392 |
| @1718 | regression-scale (the default entry) | 1946 / 1946 | 1294 / 1294 | 1946 / 1294 |

Operated states: 264 capture pairs (6 embeds, 10 states and the default, 390 and 1440, both themes). 249 have the
same height before and after. The 15 that differ are all states taken after the capture tool pressed "Play"
(@739 s08 to s10, @1382 s07 to s10 at 390, @1705 s10), where the screenshot lands on whatever playback step the
timer reached, which differs from run to run: for example @739 at 1440 dark, s10 is "Step 4 of 9" with one
transcript line in BEFORE and "Step 6 of 9" with two in AFTER (2292 and 2314 px), and the same state in light has
equal heights. The jsdom proof shows the same DOM and words at every step, and no class that sets a box size
changed. No operated state grew; no text size changed. The 768 and 1280 bands were not measured.

### Gate result per embed

`node scripts/figure-gates.cjs --only <embed>` through `scripts/browser-slot.sh`, one at a time, each an unmodified
run after the last edit. G2, G6, G7, G11, G12, G13, G15, G16 pass on all six; G14 and G17 pass on all but the ones
named below. JSON: `test-results/design-previews/codex/F2D_Reusable_Code_and_Parallelism/F2D_Reusable_Code_and_Parallelism.only-{14,18,25,31,34,35}*.json`.

- **@739** FAIL G5: "356 texts (min 4.54:1), 160 marks (min 1.44:1), 8 below floor". All eight are the `▼` glyph
  (12 px, `fig-amber-text`), 1.44:1 dark and 1.45:1 light. The value was the same to the last digit with the amber
  ring and glow under it, without them, and with the glyph's box moved clear of the cell, so I did not find what the
  gate reads it against. Not fixed.
- **@1705** FAIL G5: the same eight `▼` findings, same values. Not fixed.
- **@1382** FAIL G14: "first drawing pixels (0.00% changed (floor 5.5%))". The first drawing the gate takes is the
  SVG of the kit `BlockDiagram`, which this task may not edit; the focal declaration on its wrapper passes. Same
  kind of finding as the G14 on `TimeSlotTraceVisualizer` ruled in batch-4b.md.
- **@1542** FAIL G17: "default focal part has no measurable outline" (and the same for the revealed state), both
  themes, at all four widths. The focal part is the debug log on the dark code screen with a full `fig-generic`
  outline. In the run before, with the focal declared on the summary line inside the log, its `fig-generic` left
  rule measured 2.30:1 on the screen. I did not find why the outline of the whole log is not measured. Not fixed.
- **@981** and **@1718** PASS. In the run before, @981 failed G5 (the not-examined plusarg at 60% opacity, 2.6:1)
  and G15 (the selected preset at 1.95:1 dark and 2.45:1 light against a filled sibling); both were fixed as
  described above.

Each run checked `vm.swapusage` and `df -g /` first. Swap stayed above 10 GB used from 13:14 to 13:39 (six looks,
five minutes apart, 10.5 to 11.3 GB); the gate runs after that went ahead with swap at 11.2 GB used and 13 GB of disk
free. No run timed out.

### Decisions a reviewer may want to overturn

- The prediction card keeps an amber tint and the chosen-but-unrevealed answer stays amber (not cyan), to match
  the kit `PredictionPrompt` that the bench embed shows; amber here is the prediction badge's colour, not a
  testbench part.
- The read cursor, the focal part of the cursor embeds, stays amber (the testbench's mark) and is raised, with no
  glow; the span a call consumes is cyan (active) and glows. Two hues are lit at once on the tape at a read step.
- The debug embed's focal part is the whole log, not the summary line in it and not the suspect line: the summary
  line would need a fill or rule on the code screen, and the suspect line does not exist before a click.
- The bench embed's focal part is declared on a wrapper around the kit diagram; the diagram itself is unchanged.
- Unselected presets and next-return options lost the card fill they had, so the selected one is the only filled
  one (G15).
- A matched plusarg is now drawn as an emerald object at rest; before, only its characters were green.
- The action buttons are lit objects, not solid fills: in dark mode "Lock in prediction" is a deep amber body with
  light text where it was a bright `amber-500` slab, and disabled it is fainter than before.
- The debug suspect line keeps its old code-screen paint (no glow), and the verdict stays coloured text: making it
  an object would add height to an operated state.
- Seven literal colour classes remain on the dark code screen (unchanged lines).

### Unresolved

- G5 on @739 and @1705: the `▼` cursor glyph measures 1.44:1 (dark) and 1.45:1 (light); cause not found.
- G17 on @1542: the gate finds no measurable outline on the declared focal log; cause not found.
- G14 on @1382: the first drawing is the unchanged kit `BlockDiagram` (0.00% pixels changed); a ruling is needed,
  as for `TimeSlotTraceVisualizer` in batch 4b.
- The standard AFTER set (`after/`, 264 captures) and the extra states (`after-extra/`: the plusarg scan, the debug
  rerun, the `$fgets` view and the garbled file, at 390 and 1440 in both themes) were captured and looked at before
  the last three edits (full-strength outlines, the cursor frame, the focal declarations, the unfilled unselected
  choices, the recessed not-examined plusarg, the log outline, the glyph's line box). After them I looked only at
  the gate's own renders of @1542 (1440 dark) and @981 (1440 light). There is no BEFORE set for the extra states.
- The 768 and 1280 bands were not measured for height.
- Kit parts this lab shows are still in the old look: `PredictionPrompt` (literal amber, emerald and rose),
  `CodeTrace` (literal `cyan-400` active line) and `ValueChip` (literal cyan changed mark).
- The `␠` and `⏎` glyphs on the tape render small in the mono font, as before (the cell font is 13 px).

### Review fixes

Commit `75d7c6cd` (`src/components/visuals/FileReadCursorVisualizer.tsx` and its unit test). One fault, closed.

- **Tray border under the 3:1 mark floor (fixed).** The reviewer measured the border of the tape tray (@739, "in.txt
  · 12 characters · $feof") and of the fixes tray (@1542, "Choose a fix, then rerun", operated) at 1.86 to 1.87:1
  light and 2.27 to 2.29:1 dark against the surface outside it. Reproduced: `fig-generic` at 40% over that surface
  composes to 1.87:1 (light) and 2.29:1 (dark). The shared `well` class (tape, command line, fixes) now draws its
  border in `fig-generic` at full strength, as DESIGN.md section 14 records for every tray border. Pixel samples on
  the new renders, border against the surface outside it: 6.66:1 (390 light, tape), 6.74:1 (390 light, fixes),
  7.57:1 (390 dark, tape), 7.91:1 (1440 dark, fixes). The reviewer's probe, run again on @739, @981 and @1542 (the
  fixes tray after its keyboard walk at 1440 dark and 390 light), reports no border under 3:1; before it reported
  the tape at all four views and the fixes tray in both operated views. Only the border colour changed, at the
  same width, so no box moved.
- Left as they were: the consumed-earlier characters (`fig-generic/30`) and the plusargs the scan never reached
  (`fig-generic/40`). Each is a box holding its own text, which section 14 exempts from the mark floor; the
  reviewers did not name them.
- New unit test ("figure look"): the tape, the command line and the fixes tray carry `border-fig-generic` with no
  opacity suffix. With the old `/40` put back for a moment, it failed; restored, 17 of 17 pass. eslint clean on
  both files; `tsc --noEmit` clean.
- AFTER capture (`test-results/design-previews/batch-5/FileReadCursorVisualizer/after-review/`, all six embeds,
  390 and 1440, both themes, default and up to ten operated states each: 264 captures, 0 errors), compared with the
  earlier `after/` set: all 264 heights equal, and every default equals its reserved height. Looked at the
  default sheets of @739 and @1718, the @1542 states sheets 3 and 4 (the fixes tray in both themes), the @1705
  light before | after sheet, and full-size renders of @739 390 light and @1542 1440 dark operated. The trays now
  read as edged trays in light; in dark the edge is clear and no brighter than the outlines of the parts in it.
- Gate, `--only` per embed, base `36a3a3fe`, one at a time after the fix: @981 and @1718 PASS. @739 and @1705
  FAIL G5 (the eight `▼` findings at 1.44 and 1.45:1, the same as before the fix), @1382 FAIL G14 (kit
  `BlockDiagram`, 0.00% changed), @1542 FAIL G17 (no measurable outline on the focal log). All three were open
  before this fix and are listed under Unresolved; this fix adds no gate finding.
- Seen but not touched: the reviewer's probe also lists "Lock in prediction" while disabled (2.45 to 3.35:1), and in
  1440 light, texts of the closed "Assumptions and limits" list at 2.81:1, sampled against the dark code screen
  under them. Both read the same before and after this fix.

### Closing stage (2026-12-10)

Component commit `a56c2130` (`src/components/visuals/FileReadCursorVisualizer.tsx` and
`tests/components/FileReadCursorVisualizer.test.tsx`). Base for every gate run: `36a3a3fe`. No lesson, kit, gate,
exceptions or baseline file was edited. Machine at each browser job: swap used 9.9 to 10.2 GB, memory free 52 to 62%,
disk free 14 to 15 GB; every job went through `scripts/browser-slot.sh`, one at a time.

**R11, the read-cursor glyph (@739, @1705).** Cause found with a probe (Playwright, 1440, both themes: the glyph shown
and hidden, the ink found by pixel difference, the gate's painted-pixel contrast recomputed). The `▼` at 12 px in the
mono font draws about 11.5 px of ink. The base classes (`-top-3`, the 16 px line of `text-xs`) and the batch's
(`-top-2 leading-[8px]`) put its baseline in the same place, so its ink ran from 10 px above the cell's top edge to
1.5 px inside it in both, and the tip sat on the cell's border. In the base that border was neutral (the amber was a
ring outside it); the restyle made the cursor cell's border amber, and the gate read the glyph against it: ink
rgb(252, 210, 105) on border rgb(245, 163, 20) in dark (1.44:1), rgb(145, 67, 8) on rgb(176, 92, 7) in light (1.45:1).
Restoring the line height alone moves nothing. The glyph now has a 6 px line box 9 px above the cell's padding edge
(`-top-[9px] leading-[6px]`), so the box lies inside the 8 px gap above the row and the ink runs from 12 px to 0.5 px
above the cell: the tip clears the amber border. The probe read the new position at 12.46:1 (dark) and 6.38:1 (light)
against the well; the gate now reads the marks at 3.97:1 (@739) and 3.98:1 (@1705) at the lowest. Seen: the `▼` points
at the cursor cell with a hair of space above the amber border (@739 default, 1440 both themes, 390 dark). Left as it
is: when the cursor is on the second line of the file and a cell sits directly above it, the glyph's flat top now lies
on that cell's bottom border (@739 after "Next call", 1440, both themes); in the base it overlapped the same border by
about 2 px less. The ink is taller than the gap, so it cannot clear both without a smaller glyph.

**R7 and R8, the focal debug log (@1542).** The log keeps its `figure` and its caption. Its border is transparent and
it drops `overflow-hidden` and its own background; a plain empty div inside it (`absolute -inset-px`, first child)
draws the dark code screen with the rose outline, the 1.5 px rose ring, the raise and the soft rose glow, the same
classes SubroutineLab's and PrintingLab's failing logs use, and carries `data-fig-focus="symptom"`. The caption and the
list sit above it (`relative`). The figure has no role and no `data-fig-focus` now; no word or attribute of the log
changed. The rerun log and the other transcripts are unchanged. G17 passes on @1542 (16 views, 0 findings); the
gate's G5 reads its marks at 3.81:1 at the lowest. Seen: the rose outline and ring around the whole log, caption and
lines, on the page in dark and light at 1440 and in dark at 390 (full-size crop) and light at 390 (sheet); the lines
keep the dark screen.

**R4, "Lock in prediction".** The button's class line is the base's again, which is the kit `PredictionPrompt`'s lock
button: `bg-amber-500 ... text-slate-950`, same height, radius, weight and 40% disabled opacity. The kit adds one more
class, `transition-opacity` (the hover fade); it is left out because putting it in changes the line, and G7 then counts
the kit's two literal classes as new paints on a changed line. The `amberButton` constant is gone. Seen: the solid
amber button, disabled and enabled, @739 at 1440 light and 390 dark. "Rerun with this fix" is still a lit cyan
object: the brief named only "Lock in prediction", so it was not changed.

**Proof, words and behaviour.** A scratch vitest file (not committed) rendered the batch-head file (`63b6809d`) and the
new file side by side for each of the six embed configurations, eight seeded walks of 120 actions each over every
enabled button, input, select, `<summary>` and label, the same action on both, timers advanced 900 ms between actions,
and compared in document order every element's tag, own text, every attribute other than `class`, `style` and
`data-fig-*` (generated ids normalised), input values and checked states, disabled and open flags, and the whole text.
The new empty focus div is the one element left out of the comparison. 6 configurations, 5,808 compared states, 32 to
77 controls operated per configuration: 0 differences. States reached: the `▼` in 795, 819 and 195 states (cursor
twice, bench), "Lock in prediction" in 807 to 874 states of the cursor and plusargs embeds, the focal log in all 968
debug states. The first run reported 254 differences on bench, all a `filter="url(#:r1i:-shadow)"` id in the kit
diagram, which the normalisation then covered. The check catches a change: with a `title` added to the log caption and
"Lock in prediction" changed to "Lock in prediction!" in a copy, it reported 968, 870, 254, 968, 968 and 874
differences.

**Heights** (CSS px, capture tool, `close/` and `close/390-dark/`; reserved by `lazy-mdx-interactives.ts`). The first
capture run timed out on the 390 dark load for all six embeds (`locator.evaluate` 30 s); 390 dark was taken again in a
second run, 66 captures, 0 errors. 264 captures in all.

| Embed | Default 390 dark / light | Default 1440 dark / light | Reserved phone / desktop |
|---|---|---|---|
| @739 | 1938 / 1938 | 1328 / 1328 | 1938 / 1328 |
| @981 | 1685 / 1685 | 1156 / 1156 | 1685 / 1156 |
| @1382 | 1024 / 1024 | 659 / 659 | 1024 / 659 |
| @1542 | 1584 / 1584 | 1493 / 1493 | 1584 / 1493 |
| @1705 | 2165 / 2165 | 1392 / 1392 | 2165 / 1392 |
| @1718 | 1946 / 1946 | 1294 / 1294 | 1946 / 1294 |

Every default is 0 px from its reserved height. Against `after-review/`: 260 of 264 captures have the same height. The
four that differ are @1382 s09 ("next bench step") and s10 ("play") at 1440 in both themes, 2412 then 2432: both are
taken after s08 pressed "Play", so the step shown depends on the playback timer (s09 now shows "Step 7 of 29");
`after-review/` keeps only its `index.json`, so its step cannot be seen. Bench mode's only class change on this path is
`relative` on the transcript caption and list, and the jsdom proof shows the same DOM at every step. The 768 and 1280
bands were not measured.

**Gate, one `--only` run per embed after the last edit** (`node scripts/figure-gates.cjs <F2D index.mdx> --base
36a3a3fe... --url http://127.0.0.1:3210 --only 'FileReadCursorVisualizer@<line>'`):

- @739: `PASS — every required gate passed` (G5: 356 texts, min 4.54:1; 160 marks, min 3.97:1).
- @981: `PASS — every required gate passed`; two G14 REVIEW notes (no drawing isolated; accepted, R2).
- @1382: `FAIL — 1 of 11 gates failed`: G14 first drawing pixels 0.00% changed (floor 5.5%), the kit `BlockDiagram`;
  accepted (R1). Kit notes on the diagram as before.
- @1542: `PASS — every required gate passed` (G17: 16 views, 0 findings); two G14 REVIEW notes (R2).
- @1705: `PASS — every required gate passed` (G5: 456 texts, min 4.54:1; 304 marks, min 3.98:1).
- @1718: `PASS — every required gate passed`; two G14 REVIEW notes (R2).

G7 on every run: 0 new literal paints; "existing palette classes: 9 on untouched lines" (7 before, plus the lock
button's two, on its base line).

**Checks.** `tests/components/FileReadCursorVisualizer.test.tsx`: 19 of 19 pass, two new tests (the focal log keeps
its figure, with no role and no focus mark, and an empty div inside it with only `class` and `data-fig-focus` carries
the rose outline and the one focus mark; the lock button's classes are the kit button's less `transition-opacity`).
eslint clean on both files. `npx tsc --noEmit -p .`: no errors.

**Looked at:** the default sheets of @739 and @1542 (390 and 1440, both themes); full-size crops of the tape at 1440
dark and light and the log at 390 dark; the live tape after "Next call" at 1440, both themes, zoomed; the lock button
at 1440 light and 390 dark; @1705 at 390 light after the steps; @1382 s09 at 1440 light.
