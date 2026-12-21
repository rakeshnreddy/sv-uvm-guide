# Figures batch 10: I-SV-4A_SVA_Fundamentals

Lesson `content/curriculum/T2_Intermediate/I-SV-4A_SVA_Fundamentals/index.mdx`, gate base `626921f0eb5c`. Four
hand-drawn figures, all redrawn in the new figure look. Each passed its own gate (`--only <id>`, all 11 required
gates) on an unmodified run after its last edit, was captured at 390 and 1440 in both themes, and was looked at
next to its BEFORE capture. No waiver line was needed: each figure has a focal part named by its caption.

The lesson's colour story, used the same way in every figure:

- Disabled and cancelled (the `disable iff` story): `info` (sky), as the kit's disabled marker ⊘ already is
  (`tone: "info"` in the lesson's attempt markers). The figures' old amber for the reset wire, the pulse and the
  ⊘ is gone: amber means Z and testbench (H2).
- Sample: violet, the kit's sample marker colour (▼); drive or write: amber ◆, the kit's drive marker.
- One-bit traces: slate low, cyan high with the level fill and the flat trace band (section 13 timing rules); clocks
  the neutral at 80%, 1.5 px. The old all-cyan traces drew a 0 in the logic 1 colour.
- The attempt A2 bar is cyan at rest (the attempt band). In the camera picture the attempt line stays neutral: an
  illustration, not a waveform, and cyan next to the sky focal part read as one colour in dark mode.
- Everything else (photo, judge and E, M, R marks, dashed tick lines, wells) is neutral.

## figure@17 (now figure@17): the speed-camera picture

- Idea: the signals reach the judge only through the photo; the `disable iff` condition bypasses the photo and
  cancels the attempt in flight at once.
- Focal part: the bypass, the pulse with its arrow up to ⊘ on the attempt (`info`, glowing,
  `data-fig-focus="reset-cancels-attempt"`). The caption says "bypasses the photo ... cancels the attempt ... at once".
- What changed: glass panel with the title in the title strip (the `<title>`; there was no visible title outside the
  svg, so no sr-only copy was needed); photo and judge boxes are neutral glass objects with rim and shadow; signals
  and reset wires neutral (signals were cyan, reset amber); the pulse, the reset arrow, its arrowhead, ⊘ and the
  "pulse" label in `info`. Boxes moved up 8 units and grew 2 so "photo" keeps 4 px off the border; the attempt line
  runs at y 56 so "attempt" clears it; the wires start at x 76 (were 66) so "disable iff" clears the reset wire.
  The hop of the signals line over the reset arrow, every arrowhead and both dashed ticks are kept (H3).
  Phone composition 344 x 214, text 11.5.
- Gate: PASS after 2 runs. Run 1 failed G2 (the phone copy's ids were `isv4a-camera-s-title`, the gate wants the
  `-s` at the end) and G5 (dashed tick lines at 0.6 opacity, 2.73:1 in light); both fixed.
- Rounds of looking: 2 (round 1 had the attempt line cyan beside the sky focal part; made neutral).
- Commit 05d76babd.

## figure@96 (now figure@179): when each kind of assertion samples, evaluates and reports

- Idea: the four kinds on the time-slot ladder, read left to right.
- Focal part: the concurrent row's S in Preponed (violet, 2.5 px, glowing,
  `data-fig-focus="concurrent-sample-preponed"`). The caption ends "Only the concurrent assertion reads values from
  before anything changed."
- What changed: glass panel, no title strip (the figure has no title); the five regions sit in one well with
  dashed separators at full secondary-neutral strength; E, M, R, E+R and M+R are neutral glass discs (E+R and M+R
  15 units, the others 10, so the text keeps 4 px off the rim); "Preponed" is set at weight 600. Phone composition
  344 x 334: each row has its own well with its name left and its code right on a line above it; text 11.5 to 12.
- Gate: PASS, 1 run. Commit 2e53f0019.

## svg@188 (now svg@392, recap picture): $rose(req) is true at edge 3

- Idea: a value written on edge 2 is first sampled at edge 3.
- Focal part: the sample point on req at edge 3 (a solid violet dot on the high level, glowing,
  `data-fig-focus="edge3-sample"`), with "▼1" at weight 700.
- What changed: the waveform sits on a well with a label column; req is slate low and cyan high with the level
  fill; hollow violet sample points at edges 1 and 2 on the low level (new marks, no text); the dashed edge lines are
  broken around the "▼0", "▼0", "▼1" labels (they ran through them); ◆ moved up above the rising edge so it clears
  "▼0"; ✓ in emerald text, "$rose(req) true" at weight 600. All text 11.5 units (was 10 and 11), viewBox 320 x 196
  (was 320 x 186). One composition (recap picture, no panel), as in batch 10's other recap pictures.
- Gate: PASS, 1 run. Commit 363a18957.

## figure@492 (now figure@714): the pulse that disables A2

- Idea: a reset pulse between two edges disables the attempt in flight, though every edge samples rst_n = 1.
- Focal part: the pulse, drawn as an `info` highlight band (`fill-fig-info-fill stroke-info` at 80%, the kit's info
  band) through the time of the pulse, from rst_n down to the attempt row, with a glow on the pulse itself
  (`data-fig-focus="rst-pulse-disables-a2"`). The caption: "The short low pulse on rst_n between edges 4 and 5
  disables A2 at that moment."
- What changed: glass panel, no title strip (no title); the traces sit in a well with a label column; rst_n, req and
  ack are slate low and cyan high (all were cyan); clk neutral; "A2 waits for ack" is a cyan attempt bar at rest,
  2 units taller; the band is split around the "pulse" label so no border crosses it; "⊘ disabled" moved right of
  the band (it started inside it); edge stubs and numbers moved down 2 units to clear the taller bar. Phone
  composition 344 x 250, text 11.5, edges 43 units apart, the pulse kept between edges 4 and 5.
- Gate: PASS, 1 run (after 2 rounds of looking: round 1 had "pulse" crossing the band's sides). Commit bcdb3d5cd.

## Heights

Element heights with caption, in CSS px, from the dark captures (before → after):

| Figure | 390 | 1440 |
|---|---|---|
| figure@17 | 403 → 508 | 397 → 444 |
| figure@96 | 320 → 441 | 411 → 380 |
| svg@188 | 185 → 195 | 210 → 220 |
| figure@492 | 426 → 478 | 453 → 424 |

At 390 every figure is taller because its text was under 11 px there (figure@96 about 5 px, the others 9 to 10 px);
the phone compositions set it at 11.5. At 1440 the title strip adds height to figure@17; figures @96 and @492 are
shorter because the panel caps the drawing at 500 px (the old svgs were 520 and 560 wide). svg@188 grew 10 units
of viewBox for the 11.5-unit text.

## Decisions a reviewer may overturn

- `info` (sky) for the reset bypass, the pulse and ⊘ in two figures, taken from the kit's disabled marker. Amber is
  gone from the lesson's hand-drawn figures except the ◆ drive marker.
- The camera picture's attempt line is neutral, not cyan.
- New marks with no text: hollow and solid violet sample points on req in the recap picture.
- The info band in figure@492 is split around the "pulse" label (a gap in both sides), as the kit masks band sides
  around text.
- "Preponed" in figure@96 and "▼1" in svg@188 are bold.

## Unresolved

- None found by the gates or by eye. The full lesson gate (with G1) was not run; only `--only` runs.

## Closing stage

Lesson commit 03f515fde ("Figures batch 10: I-SV-4A_SVA_Fundamentals closing fixes"). Captures:
`test-results/design-previews/batch-10/T2_Intermediate--I-SV-4A_SVA_Fundamentals--index/close/` (sheet for svg@392
at 390, 768, 1280 and 1440, both themes, and `recap-card--{768,1280}-{wide,without-wide}.png`, the whole recap card
in the dark theme with and without the change), looked at beside the batch's sheet in `after/`.

- **svg@392, item 3.** The picture's root now carries `data-recap-picture="wide"`, the marker VisualRecap documents for
  a picture that cannot keep 11 px text in a 280 px cell (E-PSS-1's recap picture uses it). The card then puts the
  picture beside the rule only when each cell gets 360 px, and stacks below that. Nothing else in the drawing
  changed. Measured on the dev server (text is 11.5 units in a 320-unit viewBox):

  | width | before: picture, text, layout | after: picture, text, layout |
  | --- | --- | --- |
  | 390 | 316 px, 11.36 px, stacked | 316 px, 11.36 px, stacked (no change) |
  | 768 | 319 px, 11.46 px, side by side | 360 px, 12.94 px, stacked, card 146 px taller |
  | 1280 | 279 px, 10.03 px, side by side | 360 px, 12.94 px, stacked, card 126 px taller |
  | 1440 | 359 px, 12.90 px, side by side | 359 px, 12.90 px, side by side (no change) |

  I judged the stacked card not worse: at 1280 side by side, the minimal code in the right cell scrolled sideways
  (cut at "rise", "(@(posedg", "edge 3"); stacked, all four code lines show in full and the picture's text is
  12.9 px. The cost is the taller card at 768 and 1280. A reviewer may overturn this.
- **Looked at.** At all four widths in both themes the picture is drawn as before, only larger at 768 and 1280.
- **Prose.** A script read `git diff -U0 626921f0eb5c..` of the lesson and checked that every changed line lies
  inside one of the batch's figures (figure@17, figure@179, svg@392, figure@714): 19 hunks, 0 outside.

Gate runs (after the last edit):

- `--only svg@392`: PASS — every required gate passed (G5 texts min 8.09:1, marks min 3.95:1; G6 0 phone samples
  under 11 px).
- Full lesson (no `--only`): FAIL — 1 of 17 gates failed. G1 reads svg@392 as old look ("1 old ... @392"); G2 to G17
  pass (G5 480 texts min 5.15:1, 434 marks min 3.25:1). Cause: G1 marks a drawing stale when its rendered words differ
  from its source words, and the source reader splits a `<text>` with a `<tspan>` into separate words
  (`"▼", "0"` and `"✓ ", "$rose(req) true"`) while the page joins them (`"▼0"`, `"✓ $rose(req) true"`). The
  report row has `stale: true` with panel, stage, tokens and title strip all present. The same tspans were in the
  base drawing and the recap attribute is not a word, so this was not caused by the closing change; the batch never
  ran a full gate, so G1 was never read for this picture. It is a fault of the gate's word reader in a figure of
  this batch, reported, not waived. 882 KIT NOTE lines are kit figures and fail no gate. The run wrote the untracked
  `reports/I-SV-4A_SVA_Fundamentals.partial.json`, not committed.
