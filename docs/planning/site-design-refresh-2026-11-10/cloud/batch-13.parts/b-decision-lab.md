# Batch 13, second stage: decision-lab

File: `src/components/visuals/DecisionLab.tsx`, with one new unit test in `tests/components/DecisionLab.test.tsx`.

## What changed

**`mode="qualifiers"` (F2C flow-control @188)**

- The frame is the figure panel (`fig-panel`), as in `mode="compare"`.
- The select values stand on the strip the compare mode has. The item cards are the compare mode's lit objects, in one
  opaque recessed well; the outcome grid has its own opaque recessed well (S7, S12).
- One focal part per step. Until the reveal it is the select strip, with the compare mode's indigo treatment. After the
  reveal it is the ringed cell of the outcome grid ("The ringed cell is this run"), with a foreground outline (S11), and
  the strip rests neutral. The compare mode keeps its select as the focal part in every step.
- At 390 the grid's cells have 6 px side padding (was 8). With 8 px inside the new well, the cross of "nothing runs,
  report" stood alone on a line under `case inside`.

**Parts both modes use**

- "About this value" and "What the values show": neutral notes, opaque (S10; they were cyan).
- "matches, not run" and "would also match": foreground text (it was amber).
- "Looks clean" (amber) and "No real branch runs" (emerald) keep their hues, through the figure tokens, on opaque bodies.
- "Not comparable" note and chip: neutral.
- "Try next value": the filled primary button (S14). The default-item checkbox takes `accent-primary`; only qualifiers
  has it.

The brief calls the ticket and the outcome grid shared. In the code only qualifiers mode draws them. The ticket is now
flat, opaque rose (violation) or emerald (nothing reported).

No literal palette class is left in the file.

## Measured

| Embed | Default height at 390, before / after / reserved | At 1440 |
| --- | --- | --- |
| @188 | 1211 / 1213 / 1211 | 899 / 901 / 899 |
| @350 | 1261 / 1261 / 1259 | 694 / 694 / 692 |
| operators @402 | 1716 / 1716 / 1714 | 1027 / 1027 / 1025 |

After the reveal the lesson decoder's qualifiers lab is 34 px taller at 390 (2508 to 2542) and 38 px at 1440 (1874 to
1912): the two wells. The 768 height was not measured.

A script walked 31 states at 390 and 1440 in both themes, before and after (124 views): 7 of the 13 qualifiers presets
and both compare sets that lessons embed, with right answers, wrong answers and skips. Text, roles, aria values, ids and
every other attribute except `class`, `style` and `data-fig-*` are the same in all 124. The one difference is one added
`div` (the item well) in the revealed qualifiers states. Every view has the panel, one focal part, no text under 11 px
and no sideways overflow. The qualifiers states were walked again at 390 after the padding change, with the same result.

## Gates (`--only`, after the last edit)

| Embed | Result |
| --- | --- |
| flow-control @188 | PASS: G2, G5 (min 6.58:1 text, 5.15:1 marks), G6, G7, G11 to G17, 0 findings |
| flow-control @350 | PASS, 0 findings; G14's floor not applied (S19) |
| operators-and-expressions @402 | PASS (0 baseline, 0 new); two REVIEW notes, "No focal part named in the released lesson records" |

- G14's floor at @188: the base file holds no drawing for the old mode, and the gate counts that as fully changed. So the
  pass says a drawing now exists; the before and after images show the redesign.
- G1 is skipped with `--only`. The frame element matched `.fig-panel` in all 124 views.

Unit tests: `DecisionLab` 70 and `lazy-mdx-heights` 28 pass after the last edit; `a11y-phase0` 14 passed before the
padding change. eslint on both files and tsc: no errors.

## Looked at

Both themes and both widths were covered, but not every state in all four views. Qualifiers: default, first answer,
revealed, wrong answers, all values tried, open controls, overlap, default item running, x results, one-hot. Compare:
revealed, `xx`, all values tried, `casez` with `1z`, and the operators embed revealed.

## Left

- The small "?" that marks a wildcard in the chip tables sits on the verdict chip's corner. It was there before, and the
  frozen operators lesson shows it too, so it was not moved.
- The prompt cards and the segmented controls are kit parts and keep their own look (S8).
- The "Not comparable" note and chip were not seen on the page: no preset reaches them.
