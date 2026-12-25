# Batch 13, second stage: timing-wake

`TimingControlExplorer` with `mode="wake"` (F3A index @205) in the new figure look. The other two modes keep their
pixels.

## What changed

- **Panel:** the frame is `fig-panel`, as in the sibling modes.
- **Stage:** the four write cards and the "Now" lines stand on one recessed stage (`fig-stage` with the well the events
  mode uses). Its border is the hairline (S12). "Now" lost its own box and is set off by a rule.
- **Cards:** a body, a lit rim and a shadow, on the figure tokens. A write that wakes is cyan, as a waking control is in
  the events mode (it had an emerald border). Asleep, passes at once and not yet reached rest neutral (S10).
- **Focal part:** the current write, marked `data-fig-focus="current-write"`: raised, with a 2 px foreground ring outside
  its own border (S11). It does not take the cyan of the events mode's focal cell, because a card that says "your call"
  or "asleep" would then read as "wakes".
- **Matrix after the last write:** a well with neutral cells; "wakes" takes the cyan text token.
- **Buttons (S14):** "Next write" and "Start again" are the filled primary button. The code chip in "Next write" has its
  own tint, because the shared chip was unreadable on the filled button. The chip no longer touches the colon.
- **Card columns:** the smallest card is 137 px (was 150), so that 390 keeps two columns inside the stage.

No literal palette class is left in the mode's own markup. The amber prediction card and the waiter control are kit
parts and keep their look (S8).

## Measured

| Width | Default height before | After | Reserved |
| --- | --- | --- | --- |
| 390 | 916 | 916 | 916 |
| 1440 | 667 | 667 | 667 |

A script walked all five waiters through all four writes, once per answer position (so right and wrong answers) and once
with "Reveal without predicting", at 390 and 1440 in both themes: 520 views before and after. Words, elements and
attributes are the same in all of them, leaving out class, style, `data-fig-*`, generated ids and the one added wrapper
`div`. Every view has the panel and exactly one focal part, no overflow, and 12 px as its smallest text. Heights are the
same, except 1 px more once the matrix is shown.

The default states of the events and intra modes (F2C @384 and @1100) are the same byte for byte, before and after, at
both widths and in both themes. In one earlier run the 390 light intra timeline was read with text at 12.29 instead of
12.5 units; the last run did not show it. Its code was not touched.
The 390 captures named `after-390-*-sib-*` differ from the before images only where the page's sticky bar was hidden; the
same-for-same comparison at 390 was made from a separate run on the final code with the bar showing.

## Gates (`--only`, after the last edit)

| Embed | Result |
| --- | --- |
| F3A index @205 | PASS: G2, G5 (min 5.73:1 text, 6.03:1 marks), G6, G7, G11 to G17, 0 findings; the G14 pixel floor applied |
| F2C index @384 | PASS, 0 findings |
| F2C index @1100 | PASS, 0 findings |
| F2C index @1218 | PASS, 0 findings |

- G1 is skipped with `--only`. The frame matched `.fig-panel` in all 520 views.
- An earlier F3A run failed G17 (no measurable focal outline): the gate reads only borders that name a figure token, and
  the card then had a foreground border. The card now keeps its token border inside the ring. G17 measures that border;
  the ring itself was checked by eye.
- The G14 pass prints no changed-pixel percentage, so none is recorded.
- G7 notes 4 existing palette classes on untouched lines of the file: they are not in the wake mode.

Unit tests: this component 22 (one new: the panel, and one focal part in every step), `lazy-mdx-heights` 28,
`a11y-phase0` 14, all pass. eslint on both files and tsc: no errors.

## Looked at

At 390 and 1440 in both themes: the default before and after; the stage of every waiter at every write after the reveal,
and at 390 before it too. Whole panels in both themes: wrong answers, a chosen answer, and the
matrix. The final matrix was opened at 390; at 1440 it was opened before the last edit, which did not touch it.

## Left

Nothing in this mode.
