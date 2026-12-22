## I-SV-2B_Advanced_Constrained_Randomization (randomization-methods)

Nine hand-drawn figures, all redrawn in the new figure look. Gate base 83974b99d. Each figure passed its own gate
(`--only <id>`, all 11 required gates, "PASS — every required gate passed") on an unmodified run after its last edit,
and was captured at 390 and 1440 in both themes and looked at next to its BEFORE capture. Captures:
`test-results/design-previews/batch-11/T2_Intermediate--I-SV-2B_Advanced_Constrained_Randomization--randomization-methods/`
(before, after). Waiver lines are in `reports/I-SV-2B_Advanced_Constrained_Randomization--randomization-methods.md`
(new file).

The lesson's colour story, used the same way in every figure:

- Changed, DIFF, a value that moves: rose, dashed where the old figure was dashed, with the ✕ kept (rose = mismatch).
- Kept, MATCH, legal: emerald, with the ✓ kept (emerald = match).
- Tickets, rolls, segments, chips, lifetimes and lanes: neutral glass plates (quiet body, `stroke-fig-generic`,
  lit rim, one blurred shadow pass). The old cyan, violet and amber tints had no stated meaning (cyan is active,
  violet is design, amber is testbench and Z, none of which these parts are), so they are neutral now (H2).
- A dashed or hollow outline keeps the meaning the caption or description gives it (T1's calls, S2's chips, the
  copied roll, lifetimes that end, excluded values, the empty bar).
- The one focal mark of figure 1 is in the tier colour (`stroke-tier-current`, glow), as in I-UVM-1B.
- Literal colour classes (`fill-cyan-500/15`, `stroke-rose-600`, `fill-rose-700` and so on) are gone; G7 found no new
  literal paints.

Every panel is `glass-liquid fig-panel` capped at 500 px, with a title strip that shows the figure's own `<title>`.
None of these figures had a visible title outside the svg, so no sr-only copies were needed, and no title strip was
removed (H10 not used). Desktop viewBoxes are unchanged. Every figure except the recap picture has a separate phone
composition (`sm:hidden`, ids ending `-s`) with text at 11.2 units or more; figures inside a `<details>` box are
320 units wide (their stage is about 322 px at 390), the others 332. Every word, title, description, caption and
aria attribute is unchanged, in the same order (G2 passed on each).

### Figures (page order)

1. figure@20 (now figure@20) "The ticket roll: three runs with the same seed".
   - Idea: inserting `x = new()` first hands a, b and c different tickets; adding it last changes nothing.
   - Focal part: run 2's inserted `x new` ticket #1 (caption: "inserting `x = new()` first hands a, b and c different
     tickets"), tier colour, 2.5 px, raised, glow, `data-fig-focus="inserted-x"`.
   - Changed: each run is a neutral glass roll and a row of ticket plates. Run 2's a, b, c tickets are rose at rest and
     dashed (✕); run 3's are emerald at rest (✓); run 3's `x new` is neutral (it was amber). The notes beside runs 2
     and 3 take rose and emerald text. Phone 332 x 264: notes under each row.
   - Gate: PASS, 1 run (2 capture rounds; the phone notes were respaced after the first). Commit f282f3e33.
2. figure@183 (now figure@333, inside details) "Legal values of int count under count < 10".
   - Idea: `count < 10` on a signed int admits every negative value, so 0 to 9 is a sliver.
   - Focal part: the magnified 0 … 9 callout, emerald at full strength, 2.5 px, raised, glow,
     `data-fig-focus="zero-to-nine"`.
   - Changed: the legal half is emerald at rest (was cyan), the excluded half a hollow dashed neutral box, the sliver a
     solid emerald mark, the magnifier lines neutral. Phone 320 x 230.
   - Gate: PASS, 1 run. Commit 3d816863b.
3. figure@264 (now figure@473, inside details) "The three randcase weightings as probability bars".
   - Idea: a branch's share is its weight over the sum; a zero weight has no width, all zeros leave nothing.
   - Focal part: none (waiver: the caption reads the three weightings as one rule).
   - Changed: each bar sits in a well; segments are neutral glass plates with a small gap (cyan, violet and amber had
     no meaning); the zero-width err mark stays a dashed line at the bar's end; the empty bar is a dashed well. Phone
     320 x 254: the weights and sum above each bar, bars full width.
   - Gate: PASS, 1 run (2 capture rounds: segment gaps and label clearance above the wells). Commit 193cb24bd.
4. figure@429 (now figure@720, inside details) "The six streams of rand join S1 S2".
   - Idea: rand join interleaves two lists and keeps each list's order: six streams.
   - Focal part: none (waiver: six equal streams).
   - Changed: S1 chips are raised neutral plates with a solid outline, S2 chips flat and dashed (the description says
     "solid chips" and "dashed chips"); each column of three streams sits in one well. Phone 320 x 186, same layout.
   - Gate: PASS, 1 run (3 capture rounds: per-stream wells touched each other, replaced by one well per column; the
     phone wells widened to clear the (0.0) and (1.0) tags). Commit 5024e3f54.
5. figure@501 (now figure@994, inside details) "Lifetime of k: automatic versus static".
   - Idea: an automatic k restarts on each pass; a static k lives for the run.
   - Focal part: none (waiver: the caption keys the dashed boxes; the two rows are a contrast).
   - Changed: three hollow dashed lifetimes against one raised neutral plate with a 2 px outline (was cyan). Phone
     320 x 130.
   - Gate: PASS, 1 run (2 capture rounds: a well around the dashed row was removed, it doubled the borders). Commit
     115a04434.
6. figure@658 (now figure@1193) "A shared object and a shallow copy, as ticket rolls".
   - Idea: two processes take turns on one object's RNG; a shallow copy repeats the same roll.
   - Focal part: none (waiver: two cases of equal weight).
   - Changed: rolls and tickets are neutral glass; the copy's roll and tickets stay hollow and dashed; the ✕ line takes
     `fill-fig-rose-text` (was a literal rose class). Phone 332 x 306: the run-order lines under the tickets, "same
     values until one is reseeded" at the bottom.
   - Gate: PASS, 1 run. Commit 1d4c73ab6.
7. svg@821 (now svg@1445), recap picture "Process P's ticket roll and the objects it seeds".
   - Idea: every new object, fork and process-level call takes the next ticket from P's roll; three of the four seed a
     roll of their own.
   - Focal part: none (waiver: the card states one rule for every kind of draw).
   - Changed: no panel (the recap card is the glass); `data-recap-picture="wide"` with the width rule of I-SV-2A's
     recap; one composition, viewBox 320 x 178 (was 345 x 170), text 11.2 to 12 units (was 9.5 to 10.5, about 8.7 px
     at 390); neutral glass tickets and roll boxes (the two cyan boxes had no meaning); the dashed seeds arrows and
     their marker are kept; the first "seeds" label sits left of its arrow so it clears "a value only".
   - Gate: PASS, 1 run (2 capture rounds: ticket and box labels were 3.5 px from their borders, so the tickets
     widened and the ticket labels went to weight 600). Commit ca52c92d1.
8. figure@980 (now figure@1628) "The bench output as a MATCH and DIFF grid".
   - Idea: read down a column; s never moves because it reseeds itself.
   - Focal part: column s (the figure's own line "Column s never moves"): its five MATCH cells at full emerald, 2.5 px,
     raised, one glow group, `data-fig-focus="column-s"` on the first.
   - Changed: MATCH cells emerald at rest (were cyan), DIFF cells rose at rest and dashed. Phone 332 x 336: each row's
     name and note on one line above its three cells.
   - Gate: PASS, 1 run (2 capture rounds: two phone row notes were moved clear of their names). Commit c1ab2c220.
9. figure@1406 (now figure@2218, inside details) "Edit 6 and edit 6 + 5 in run order: T0 and T1 take turns on A".
   - Idea: with the #0, T1 reaches A first, so T0's values from A change.
   - Focal part: T0's three calls in edit 6 + 5 (caption: "the ✕ marks the values that change"): rose bodies inside a
     rose 2.5 px frame with a glow, `data-fig-focus="t0-values-change"`.
   - Changed: T0's calls are raised neutral plates, T1's hollow and dashed (caption: "T1's calls are dashed"); the
     "#0: T0 blocked" box keeps its dotted outline; the "T0 ends" dividers stay dashed; "A's 4–6 ✕" takes
     `fill-fig-rose-text`. Lanes are drawn only where no box covers them. Phone 320 x 205.
   - Gate: PASS after 2 runs. Run 1 failed G5: four "line stroke-fig-generic" marks at 1.00:1, the lane lines measured
     where the opaque boxes cover them; run 2 passed after the lanes were split around the boxes (same look).
     Commit 6c2a2261c.

### Heights

The figure grew at every width (outer height of the figure element with its caption, in CSS px, before -> after):

| Figure | 390 | 1440 |
|---|---|---|
| figure@20 | 445 -> 568 | 372 -> 464 |
| figure@183 (now @333) | 383 -> 484 | 344 -> 435 |
| figure@264 (now @473) | 330 -> 483 | 309 -> 398 |
| figure@429 (now @720) | 310 -> 399 | 280 -> 366 |
| figure@501 (now @994) | 197 -> 282 | 190 -> 271 |
| figure@658 (now @1193) | 400 -> 590 | 350 -> 441 |
| svg@821 (now @1445) | 157 -> 177 | 178 -> 200 |
| figure@980 (now @1628) | 372 -> 564 | 330 -> 434 |
| figure@1406 (now @2218) | 411 -> 518 | 348 -> 438 |

- At 390 every old figure had text under 11 px (9.5 to 10.5 units in a 345 to 360 unit viewBox drawn 316 to 358 px
  wide: about 8.4 to 10.4 px). The phone compositions and the larger recap text are what make them taller.
- At 1440 no text was under 11 px; the growth there comes from the panel (title strip and stage padding) and the
  500 px cap (the old svgs were capped at 400 to 440 px). That is outside the letter of the height rule; it is the
  same panel and cap that batch 3 and batch 10 used. A reviewer who wants the desktop heights closer can cap these
  panels at 440 (one number per figure).

### Decisions a reviewer may overturn

- Figures 3, 4, 5, 6 and 7 are neutral apart from their protected marks: the old cyan, violet and amber tints had no
  meaning, and no part there carries a role or state. They read plainer than before; colour can come back only if
  the lesson gives a part a meaning.
- Figure 1's focal is the inserted ticket, drawn in the tier colour, not the three shifted tickets.
- Figure 8's focal part is a column of five cells, lit as one group.
- Figure 9's focal is a frame around three cells, not one cell.
- Figure 2's callout is emerald at full strength because it holds legal values; the two magnifier lines are neutral.
- The recap picture is one composition at 320 units with `data-recap-picture="wide"`; it relies on VisualRecap's
  360 px column rule, as I-SV-2A's recap does.

### Unresolved

- G1 was not run (`--only` runs do not check it); no full lesson gate was run, and the lesson's kit figures and
  interactives were not touched.
- The 1440 height growth noted above.

### Closing stage

Commit `d06008a30` (lesson). Only figure@473 changed. The other seven figures, the kit figures and the interactives
are untouched.

- **R4, figure@473 (randcase bars).** The three branches take ordered ramp steps, as they are taken in declaration
  order: read is step 1, write step 2, err step 3. The same step marks the same branch in both bars and in both
  compositions. Each bar's body is a `text-fig-ramp-N-body` gradient over the card, in place of the quiet gradient.
  With body fills alone, the three steps were hard to tell apart in light (all pale pink on the first capture), so
  each bar's outline also takes `stroke-fig-ramp-N`, as the soft-constraint ladder in constraint-blocks does. In the
  phone composition the outlines are 2 units wide (1.5 at desktop). At 1.5 units, G16 read the ramp-3 outline at
  390 light as lighter than ramp 2 (luminance 0.143 → 0.164, the wrong way), because the thin stroke blends with
  the fill. No role hue is used.
- **R8, err mark.** The dotted err line again runs 4 units above and below its bar (y 36 to 66 around a bar at
  40 to 62; phone 56 to 88 around 60 to 84). Each well is now 4 units taller on each side and 2 units wider on the
  right, which keeps the mark clear of its border: desktop wells 290 × 38 (were 288 × 30), phone wells 316 × 40
  (were 314 × 32). Both wells changed in both compositions, so the two rows keep one well size. To make room, the
  labels above the wells, the "err: weight 0…" line and the "the LRM's example…" line moved. In the desktop
  composition, the second row (labels, sums, bars, shadows) moved down 8 units. The third row and both viewBoxes
  are unchanged. On the 390 capture the mark sits inside the well, with clear space above, below and to its right.
- **R12, svg@1449 (recap, was svg@1445).** No change. I captured the whole recap card at 768 and 1280 in light
  (`close/recap-card--768-light.png`, `close/recap-card--1280-light.png`) and measured its text: 390 min 11.06 px
  (cell 356, svg 316); 768 min 12.6 px (one column of 718, svg 360); 1280 min 12.6 px (one column of 638, svg 360);
  1440 min 12.56 px (two columns of 399, svg 359). At 768 and 1280 the card is one column with the picture centred
  above the rule, and nothing breaks. The band over the card's header in the 768 capture is the page's sticky
  "On this page" bar, not part of the card.
- **R14, waivers.** This lesson's G14 lines in `reports/I-SV-2B_…--randomization-methods.md` name figures by title,
  not by tag and line, and `figure-gates.exceptions.json` has no entry for the lesson. Nothing needed correcting.
  The ids from figure@473 on moved by +4 lines (four gradient lines added): figure@724, figure@998, figure@1197,
  svg@1449, figure@1632, figure@2222.
- **Prose.** With every `<figure>` and `<svg>` block removed, the text at the base commit and the text now are
  identical (script comparison). `git diff HEAD~1` for this commit shows hunks only at lines 473 to 592, inside
  figure@473.

Looked at: `close/sheet--figure@473.png` (390 and 1440, both themes) beside `after/sheet--figure@473.png`, the 390
light figure at full size, and the two recap card captures.

Gates (base `83974b99d8ba`, server 3211, after the last edit):

- `--only figure@473`: PASS, every required gate passed (G2 0 differences; G5 texts min 7.87:1, marks min 3.96:1;
  G6, G7, G11 to G17 pass). The run before the phone-stroke change failed G16 as described above.
- Full lesson: PASS, every required gate passed. G1 19 instances, 0 old; G2 0 differences; G3 0 changed; G4 render
  exit 0 (1 warning); G5 1052 texts (min 5.54:1), 686 marks (min 3.86:1); G6 0 under 11 px; G7 0; G8 0; G9 tsc 0,
  Vitest 0 (12 files), ESLint 0/0; G10 0 errors or overflows; G11 to G17 0 findings.

## Closing review fixes

- **R8, figure@473, phone composition.** The closing review measured the err mark's top 3 to 3.5 px from the
  well's top border at 390 (well y 52, mark from y 56). I widened the phone well by one unit upward (y 52 to 51,
  height 40 to 41; its bottom stays at 92) and lifted the "read" and "write" labels over that well by two units
  (y 48 to 46) so they keep their clearance above the border. No word, number or other part changed, and no line
  moved, so every id and waiver line stays as it was. On the fresh 390 capture (pixel column 640, device scale 2):
  light, border rows 241 to 243, clear 244 to 251, first dash from row 252 (about 4.5 to 4.75 px); bottom 5.5 px;
  right about 4.75 px. Dark measures the same. The desktop composition is unchanged.
- Looked at: the fresh sheet of figure@473 (390 and 1440, both themes) and the 390 light capture at full size.
- Gate `--only figure@473` (base `83974b99d8ba`, server 3211): PASS, every required gate passed (G2 0 differences;
  G5 80 texts min 7.87:1, 36 marks min 3.96:1; G6 0 under 11 px; G7 0; G11 to G17 0 findings).
