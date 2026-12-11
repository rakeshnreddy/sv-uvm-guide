## RegionTraceExercise

Commit `da98d27196c05c5b521f556d9dabc676a04ab87d`. Files: `src/components/visuals/RegionTraceExercise.tsx` and its test
`tests/components/RegionTraceExercise.test.tsx`. Base commit for every gate run: `36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6`.
No other source file, lesson, kit, gate or baseline file was edited. The component imports the shared
`visuals/scheduler/RegionLadder` (already in the new look since checkpoint 42, not touched here) and kit parts
(`CodeTrace`, `ReorderList`, `PredictionPrompt`, `OutcomeGroups`, `SegmentedControl`, `ValueChip`, `VisualFrame`), which
keep their own look.

### Proved in

| Lesson | Embed | Props | Gate, last line |
|---|---|---|---|
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | @1049 | `preset="f3b-worked-example"` | `FAIL — 1 of 11 gates failed` (G14 first drawing pixels, see below) |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | @1674 | `preset="f3b-kata"` | `PASS — every required gate passed` |

### Idea and focal part

- **@1049, worked example.** The words before it: "Order the five lines and check them, then step through the trace one
  row at a time and watch which rung of the region ladder each row runs on." Idea: the five prints of one time slot come
  out in the order of the regions they run in, one trace row per region. Focal part: the trace row on screen, the step
  card that reads "Step N: <region>", declared `data-fig-focus="trace-row"`. The ladder's current rung mirrors it in the
  same cyan; the shared ladder declares no focal part of its own ("each user declares its own", batch 4b), so the
  declaration sits on this component's readout of the current row, as `TimeSlotRegionMap` (region card) and
  `SVSchedulerRegionVisualizer` (the row of the current region) did. Before the reveal the learner is still ordering the
  lines and there is no trace, so the default state declares no focal part.
- **@1674, kata.** The words before it: "pick every region for L1 to L6, order the four lines and predict the D line;
  after you check, it changes L6 to `$sampled(y)` for requirement 4. Some lines may land in more than one region." Idea:
  label each line with every region it touches, then check. The kata is a worksheet of six equal lines, one order and one
  value; the words single out no part, so it declares no focal part (DESIGN.md section 14 rule 1: else a part in a
  state, else none). Its parts in a state carry the hue instead: pressed region toggles are cyan (active), graded lines
  emerald or rose.

### What changed and why

- **Panel.** Both frames get `fig-panel`, so the exercise sits on the tier field. No size change.
- **Worked example, trace (the instrument).**
  - The step card (focal): was a `bg-muted` box with a `border-border` outline. Now the cyan body at full strength, a
    `fig-cyan` outline with a 1.5 px cyan frame inside it (2.5 px in all, drawn as an inset shadow, so the card keeps its
    size), raised (offset 7), with the cyan glow at 0.6 of `--fig-glow`. Its words, value chips, prints line and phone code
    excerpt are unchanged; the excerpt stays the dark code screen inside it.
  - The stepper panel around it: neutral glass with a lit rim (was `bg-card`). Previous and Next step: neutral glass
    objects with rim and shadow (were `bg-muted`). The slider's accent is `fig-cyan` (was `primary`).
  - The ladder's frame (already `fig-well` since checkpoint 42) gets the well's inner shadow, so the ladder sits lower.
  - "Log so far" and the kata logs stay the dark code screen in both themes, with `border-code-border` (was
    `border-border`) and a soft shadow under them.
- **Buttons.** "Check my order" and "Check my answers" were solid `primary` buttons; they are lit cyan objects (cyan
  body, a 1 px inset cyan outline, `text-foreground`), as in ReadmemLoader. "Start over" is a neutral glass object.
  "Reveal without predicting" (a text button) is unchanged.
- **Verdicts.** `text-success` and `text-danger` became `fig-emerald-text` and `fig-rose-text`; the ✓ and ✕ stay.
- **Kata.**
  - Each line's region picker (a fieldset, was `bg-muted`) is a well: `fig-well` with an inner shadow. Once graded, its
    outline takes the verdict hue (`border-fig-emerald` right, `border-fig-rose` wrong); before grading it stays
    `border-border`.
  - Region toggles: unpressed ones are neutral glass objects with rim and shadow (were flat `bg-card`); a pressed one
    (`aria-pressed=true`) keeps its 2 px left edge and takes a `fig-cyan` outline, a 1 px inset cyan frame and the cyan
    body at rest (40%); its ✓ is `fig-cyan-text`.
  - The D question: its two options are neutral glass objects (were `bg-muted`); the checked one gets a `fig-cyan`
    outline (`has-[:checked]`), and the radios' accent is `fig-cyan`. Its fieldset is an outline on the stage with no fill
    (was `bg-card`): its legend sits on the top border, and in round 1 the neutral glass fill and the rim drew a line
    through the legend (seen at 1440 in both themes). Round 2 removed the fill and rim from that one fieldset.
- **Literal colour classes:** 0 in the base file and 0 now (G7: 0 new literal paints). No border width, padding, margin,
  font weight or text size was added or removed on any element.

### Proof (words and behaviour)

In jsdom, from a scratch vitest file (run from `tests/zz-scratch-rte/` in the worktree, then moved out; not committed): the base file
(`git show 36a3a3fe:src/components/visuals/RegionTraceExercise.tsx`) and the new file rendered side by side, compared at
every step on each element's tag and own text, every `aria-*` value, role, title, test id, `data-state`, name, type,
value, `for` and id (ids normalised by first appearance), tabindex, min, max, step, href, disabled, hidden, open, checked,
the live input and details state, the whole text content, and where the focus lands after each action (each tree's focus
taken after its own action).

- Scripted walk, worked example: the assumptions opened; every one of the 120 orders of the five lines arranged, checked
  and started over; the reveal; Next step through all 11 rows and Previous back; the slider to each of its 11 values;
  each of the three changes with each of its prediction options locked, then the reveal without predicting.
- Scripted walk, kata: four pick patterns (none, one per line, two per line, all nine) times the D value (none, 0, 1),
  each with a toggle off and on, a different line order, the check, the `$sampled(y)` prediction locked or revealed, and
  start over.
- Seeded random walks: 8 walks of 150 actions per preset over whatever controls are on screen (clicks, Enter and Space,
  the slider).
- Total **3,664 compared states, 0 differences**. The check catches a change: with two words altered in a copy of the
  base (the start-over announcement and the reveal note), the same walks report 1,512 differences.

Run on the scratch copy before it went into place and again on the worktree file after the last edit (the file then
committed unchanged): same result.

### Heights

Default state, from the capture tool, both themes:

| Embed | Width | Before | After | Reserved (`lazy-mdx-interactives.ts` line 648) |
|---|---|---|---|---|
| @1049 | 390 | 2479 | 2479 | 2479 (`mobileHeight`) |
| @1049 | 1440 | 1747 | 1747 | 1747 (`height`) |
| @1674 | 390 | 2760 | 2760 | 2479 (+281, as before) |
| @1674 | 1440 | 1860 | 1860 | 1747 (+113, as before) |

The reserved height is one per component and fits the worked example; the kata was already 281 and 113 px over it before
this job, and this job does not change it.

Operated states: the capture tool's 10 states plus the default per embed at 390 and 1440 in both themes, 88 pairs, all
equal. The tool's states never reach a check or the reveal (the ten move buttons come first), so a scratch Playwright
script (`tests/zz-scratch-rte/extra-capture.cjs`, not committed) captured 9 more states before and after the edit
(`before-extra/`, `after-extra/`): the worked example checked right (trace at row 0), at row 3, at the last row, with
the first change answered, checked wrong, and revealed; the kata with picks and a D value, checked, and with the
`$sampled(y)` prediction answered. 36 pairs, all equal (390: 6678, 6810, 6822, 7345, 6778, 6640, 2760, 4894, 5141; 1440:
5628, 5652, 5652, 6007, 5668, 5570, 1860, 3243, 3462). No state grew. The 768 and 1280 bands were not measured.

### Gate result per embed

`node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F3B_Scheduling_Regions/index.mdx --base
36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6 --url http://127.0.0.1:3210 --only '<id>'`, through `scripts/browser-slot.sh`,
unmodified runs after the last edit, first try:

- **@1049:** G2 PASS (0 differences), G5 PASS (148 texts, min 5.93:1; 60 marks, min 3.76:1), G6 PASS (0 phone text
  under 11 px), G7 PASS, G11 to G13 and G15 to G17 PASS (G17 measured the focal step card's outline). **G14 FAIL: first
  drawing pixels 0.00% changed (floor 5.5%)**, dark and light. The design declaration part of G14 passes (a stage with
  depth and one focal declaration); at checkpoint 42 this embed failed G14 on the design declaration. Reason for the
  pixel finding: the embed's only drawing is the shared `RegionLadder`, which appears after the reveal; it was restyled at
  checkpoint 42, which is this base, and this job does not touch it, so its pixels match the base exactly. Not caused by
  this restyle, so the component was not bent to it (no `data-fig-art` was added to point the check at something else).
  It is the same situation as the `TimeSlotTraceVisualizer` ruling in `batch-4b.md` (an unchanged drawing the job may
  not edit). Last line: `FAIL — 1 of 11 gates failed`. JSON (not committed):
  `test-results/design-previews/codex/F3B_Scheduling_Regions/F3B_Scheduling_Regions.only-21.partial.json`.
- **@1674:** every gate PASS; last line `PASS — every required gate passed`. Two REVIEW notes on G14: "No drawing
  isolated in the default state or after the first reveal" (dark and light), as at the base: the kata has no SVG or
  drawing, so the gate measures no contrast there (G5: 0 texts, 0 marks). I checked the new fills by calculation over the
  card instead: muted text on an unpressed toggle 6.0:1 dark and 6.0:1 light at the worse end; text on a pressed toggle
  13.4:1 and 16.2:1; its cyan outline against its body 8.5:1 and 4.07:1. JSON (not committed):
  `test-results/design-previews/codex/F3B_Scheduling_Regions/F3B_Scheduling_Regions.only-32.json`.

Unit tests: `tests/components/RegionTraceExercise.test.tsx` 20 of 20 and `tests/components/lazy-mdx-heights.test.ts` 28 of
28 pass. `eslint --max-warnings 0` is clean on both of my files. `npx tsc --noEmit -p .` is clean (0 errors).

### Test expectations changed

None changed. Two tests added: the worked example declares no focal part before the reveal and exactly one after it (the
step card, `data-fig-focus="trace-row"`, `border-fig-cyan`, following the row as it steps); the kata frame is a
`fig-panel`, a pressed region toggle is `border-fig-cyan`, a wrongly graded line is `border-fig-rose`, and the kata
declares no focal part.

### Images

BEFORE: `test-results/design-previews/batch-5/RegionTraceExercise/before/` (capture tool) and `before-extra/`. AFTER:
`after/F3B_Scheduling_Regions/` (with `compare--*` sheets) and `after-extra/`. I looked at the compare sheets of both
embeds in both themes, and at full size at 390 and 1440 in both themes: the trace section at row 3, the kata's L1 and L2
after the check, the D question with a value picked, and the wrong-order verdict. Round 1 found the D question's legend
cut by its fieldset's new fill and rim; fixed in round 2 and seen fixed.

### Decisions a reviewer may want to overturn

- The worked example's focal part is the step card (the trace row on screen), not the ladder's current rung. The rung
  is drawn by the shared ladder, which already lights it; declaring it would need an edit to `RegionLadder` or a
  declaration on the whole ladder frame.
- The kata declares no focal part.
- A graded kata line's tray outline takes the verdict hue, so a mostly wrong answer shows several rose trays.
- "Check my order" and "Check my answers" are lit cyan objects instead of solid `primary` buttons, so they are less loud,
  especially in dark mode (the same choice as ReadmemLoader).
- The D question's fieldset is a bare outline on the stage (no fill), because its legend sits on its border.
- The kata's region pickers are wells; in light mode `--fig-well` is nearly transparent, so they read as hairline trays.
- The phone excerpt's executing-line edge stays `border-primary` on the code screen (code screens keep their own colours).

### Unresolved

- G14 first-drawing pixels fails on @1049 for the reason above; it will keep failing against any base after checkpoint
  42 unless a ruling accepts it or the gate compares the component's own parts.
- The kata's default height is 281 px (390) and 113 px (1440) over the component's single reserved height; this was so
  before the job. A per-preset reserved height would need an edit to `lazy-mdx-interactives.ts`, which this job may not
  make.
- Swap used was over the 10 GB line at every look: six looks about five minutes apart (15:31 to 15:56, 10,974 to 11,163
  MB, 12 GB disk free, memory free 62%). The figure did not move between looks, so after the sixth I ran the browser jobs
  one at a time through the slot (BEFORE extras 15:57 and 16:00, AFTER captures 16:00 to 16:09, AFTER extras about
  16:11, gates 16:14 and 16:15). None timed out.
- The 768 and 1280 bands were not measured.
- Kit parts inside the exercise keep their old look: `ReorderList`, `PredictionPrompt` (literal amber classes),
  `OutcomeGroups`, `SegmentedControl`, `ValueChip`, `CodeTrace`, and the frame's fidelity badge and disclosure.

### Closing stage (2026-12-10)

Component commit `7e01e074` (`RegionTraceExercise.tsx` and its test). Base for every gate run: `36a3a3fe`. No lesson,
kit, shared ladder, gate, exceptions or baseline file was edited. Machine at each browser job: swap used 10.1 GB, memory
free 57 to 64%, disk free 14 to 15 GB; every job went through `scripts/browser-slot.sh`, one at a time.

**R5 applied (V2).** The ladder's current rung is the one focal part. The shared `RegionLadder` declares no focal part
and may not be edited, so the exercise marks the rung itself: an effect sets `data-fig-focus="ladder-rung"` on the rung
`<g>` whose accessible name ends ", executing now" (the ladder's own words for that rung) and moves it when the trace
row's region changes. It is a figure marker only; no word, role, name or behaviour changes. The step card goes to rest:
`border-border`, the neutral readout body and its lit rim, no rise, no glow, no cyan body; its cyan is one thin accent
edge on the left (`inset 2px 0` in `fig-cyan`, drawn as a shadow, so the card keeps its size). The code line's mark is
unchanged (the 2 px `border-primary` edge in the listing and the phone excerpt).

**R4 applied here too (V3).** V3 names this component's "Check my order" and "Check my answers" with ReadmemLoader's
button, and R4 says buttons are controls, not figure objects. Both return to the base's filled `bg-primary` button (the
class string is the base's, character for character). Not changed: "Start over", "Previous step" and "Next step" stay
the neutral glass buttons the batch made them (R4 names only the "Check" and "Lock in" controls); the lead may want
them back to the base's `bg-muted` too.

**Unit test.** The figure-look test now expects, after the reveal, exactly one declaration, on a `<g>` named
"<region>: …, executing now", moving with Next step and Previous step; the step card has `border-border` and no
`border-fig-cyan` or declaration; "Check my order" has `bg-primary`. Changed expectation: the declaration was the step
card (`trace-row`, `border-fig-cyan`).

**Proof, words and behaviour.** A scratch jsdom test (not committed) rendered the batch-head file (`f62abae7`) beside
the new one and compared, after every action, every element's tag, own text and every attribute except `class`, `style`
and `data-fig-*` (ids normalised), live input, select, details and button state, the whole text, and where each tree's
own focus is. Ten seeded walks of 120 actions per preset (clicks, keys, slider, select), biased toward Reveal, Next and
Previous step, Check and Start over: 1,210 states per preset, 2,420 in all, the trace on screen in 733 of them, **0
differences**. With "Step" changed to "Stop" in the head copy (and two words in the other components' copies), the same
run reported 2,070 differences across the six configurations.

**AFTER captures** (`test-results/design-previews/batch-5/RegionTraceExercise/close/`, not committed; a scratch
Playwright script on the dev server, 390 at 2x and 1440, both themes): @1049 default (the order list and its button),
and after "Reveal without predicting" the stepper panel and the ladder at trace rows 0, 3 and the last; @1674 default.
No BEFORE was retaken; the comparison is with the part write-up and its numbers.

**Looked at:** rows 3 at 1440 dark and light and at 390 dark and light (stepper beside ladder), the @1049 order list
with its button at 1440 both themes and 390 both themes, the @1674 D question and button at 1440 both themes. Seen: the
Active rung is the one lit part (cyan, raised, glowing in dark, raised in light); the step card reads as a quiet panel
with a thin cyan left edge, its chips and the dark code excerpt unchanged; the excerpt's executing line keeps its thin
edge. "Check my order" and "Check my answers" are the filled primary button (light cyan with dark text in dark mode,
deep teal with white text in light). Nothing else changed.

**Heights** (CSS px of the frame; reserved in `lazy-mdx-interactives.ts`: worked 2479 / 1747, `f3b-kata` 2760 / 1860,
mobile / desktop):

| Embed, state | 390 dark | 390 light | 1440 dark | 1440 light |
|---|---|---|---|---|
| @1049 default | 2479 | 2479 | 1747 | 1747 |
| @1674 default | 2760 | 2760 | 1860 | 1860 |
| @1049 revealed, row 0 | 6640 | 6640 | 5570 | 5570 |
| @1049 row 3 | 6772 | 6772 | 5594 | 5594 |
| @1049 last row | 6784 | 6784 | 5594 | 5594 |

Both defaults sit exactly on their reserves. The revealed state at row 0 equals the part write-up's "revealed" (6640 /
5570). Rows 3 and last were not measured on the reveal path before, so they have no earlier number to compare.

**Gate** (`node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F3B_Scheduling_Regions/index.mdx --base
36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6 --url http://127.0.0.1:3210 --only '<id>'`, unmodified runs after the last
edit, first try, 28 s each; logs in `test-results/close-c3/logs/`, not committed):

- **@1049:** `FAIL — 1 of 11 gates failed`. G14 first drawing pixels 0.00% changed (floor 5.5%), dark and light: the
  unchanged shared `RegionLadder`, accepted by ruling R1. G14's design declaration passes (one focal declaration).
  G17 PASS, 8 views: the rung's outline is measured. G2 0 differences, G5 148 texts (min 5.88:1) and 56 marks (min
  3.76:1), G6, G7 and the rest PASS.
- **@1674:** `PASS — every required gate passed`, with the two G14 REVIEW notes "No drawing isolated in the default
  state or after the first reveal" (dark and light), accepted by ruling R2. G5 measured no text and no mark (no drawing).

**Checks.** `tests/components/RegionTraceExercise.test.tsx` 20 of 20, `ReadmemLoader` 25 of 25, `IpcSmellClinic` 12 of
12 and `lazy-mdx-heights` 28 of 28 pass (`--maxWorkers 1`). `eslint --max-warnings 0` on my five files: clean. `npx tsc
--noEmit -p .`: exit 0, no output (run once, after the gates).
