# Batch 13, second stage: event-region

File: `src/components/visuals/EventRegionGame.tsx`, the region sorter (`items="first-read"`, F3B index @559), with one new
unit test in `tests/components/EventRegionGame.test.tsx`. The quiz (no `items`) is not edited.

## What changed

- **Frame:** the figure panel (`fig-panel`), as the quiz has it.
- **Stage:** the nine rungs and the no-region tray stand on one recessed stage. The ladder has the quiz's two rails; the
  tray stands below their ends, because it is not on the ladder. The tray's own dashed box is gone (its rung is dashed
  instead), which pays for the stage's padding.
- **Region hues:** the quiz's own rung looks at rest: Active set cyan, Observed info blue, Reactive set violet, Preponed
  and Postponed slate and dashed. The tray is neutral glass. A placed rung takes its hue at full strength.
- **After a check:** a landing is an emerald object, a missed landing a dashed emerald one at rest strength, a wrong
  place rose, the rest dimmed as before. Marks and their words take the foreground colour (S15).
- **Focal part:** one per state, with a 2 px foreground ring (`data-fig-focus`): the card to place, then the verdict line,
  then the summary line. No rung is focal before the check, because that would give the answer away.
- **Verdict:** emerald when right, rose when wrong, neutral when partly right.
- **Controls (S14):** the current card chip takes the primary border and tint.
- **At 390:** the rung padding and gaps are 2 to 6 px smaller, so "missed: lands here" stays on one line on Active and
  Inactive.

## Measured

| Width | Default height before | After | Reserved |
| --- | --- | --- | --- |
| 390 | 1122 | 1124 | 1122 |
| 768 | 1186 | 1188 | 1186 |
| 1440 | 1138 | 1140 | 1138 |

Checked states are 20 to 40 px taller than before (the verdict line has its own padding), the results 16 px.

A script walked 17 states before and after (390 and 1440 in both themes, 768 dark: 85 views): right, partly right and
wrong answers, one to three places, the tray, clear, results, restart. Text and the compared attributes (role, title,
aria, test id, disabled, value, tabindex, type) are the same in all 85. Every view has the panel and one focal part; the
smallest text is 12 px; no console error.

## Gates (`--only`, after the last component edit)

| Embed | Result |
| --- | --- |
| F3B index @559 | PASS: G2, G5 (min 7.04:1, 32 texts, 4 marks), G6, G7, G11 to G17, 0 findings |
| F3B index @1644 (quiz) | PASS, 0 findings; G14 review note "No drawing isolated" (S1) |
| F2C index @415 (quiz) | PASS, 0 findings; the same G14 review note (S1) |

- G1 is skipped with `--only`. The frame matched `.fig-panel` in all 85 views.
- G14's pixel floor applied to @559: the base file records its look as "old", so S19 did not skip it, and there is no
  finding. This is a weak proof: the base holds no isolated drawing for the old sorter (it had no stage), and the gate
  counts that as fully changed. The before and after images are the evidence of the redraw.

Unit tests: 69 pass (this component 26 and 1, `lazy-mdx-heights` 28, `a11y-phase0` 14). eslint on both files and tsc: no
errors.

## Looked at

Default, placed, right, partly right, wrong, the tray (placed, right and wrong), three landings, the opened code and the
results, at 390 and 1440, in both themes across the set but not every state in every combination. Not opened as images:
one place on card 1, clear, restart, and the right answer on card 4; the script checked those.

## Left

- The quiz was not captured before and after: its code is unchanged and its two gates pass.
- The gate's contrast check covers the default state and the first reveal. The other states were judged by eye.
- At 390 a marked Postponed rung or a checked tray still wraps to two lines, as before.
