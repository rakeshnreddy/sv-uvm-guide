# I-SV-3A Functional Coverage Fundamentals index (figures batch 10)

Lesson `content/curriculum/T2_Intermediate/I-SV-3A_Functional_Coverage_Fundamentals/index.mdx`, gate base `626921f0eb5c`.
Twelve hand-drawn visuals, in page order: eleven figures and the recap picture. BEFORE captures:
`test-results/design-previews/batch-10/I-SV-3A_Functional_Coverage_Fundamentals/before/`. AFTER:
`test-results/design-previews/batch-10/T2_Intermediate--I-SV-3A_Functional_Coverage_Fundamentals--index/after/`
(390 and 1440, both themes, with before | after compare sheets; the last full capture of all twelve ran after the last
edit). Focal waivers are in `reports/I-SV-3A_Functional_Coverage_Fundamentals.md`; five lines were added. The
existing `CoverageCrossExplorerVisualizer@931` line was left as it was.

One colour story for the lesson:

- Constructs, value cells and plain steps are neutral glass.
- Cyan, at rest, marks a bin the sample hit or a cell a selection picks. The captions call these "●" or "hit".
- Rose marks an error, an illegal value, a value dropped with a warning, and the hole.
- Indigo is the type's value band ("shaded band").
- Ignored or removed values are neutral dashed. They get a strike where the old figure struck them.
- Amber and cyan in figures 493 and 870 keep the meanings their captions give them.
- Arrows are neutral with closed heads.

The old emerald and indigo paint on the result and type boxes in the anatomy figure had no stated meaning, so those boxes are now neutral.

Every figure is a `glass-liquid fig-panel` capped at 518 px (500 px drawing), with an `aria-hidden` title strip that holds the svg's title. The recap picture is the exception: it sits in the VisualRecap card with `data-recap-picture="wide"`.

Every figure has a phone composition below 640 px:

- Top-level figures: 340 units wide.
- Figures inside `<details>`: 320 units wide.
- Phone text: 11.25 units, so it renders at 11 px or more at 390. The anatomy figure's mono coverpoint headers are 11 units.

No visible word, title, caption, aria-label or reading order changed. G2 passed on every figure.

## Figures

1. figure@21 (still figure@21), "Anatomy of a coverage model: from covergroup type to percentage".
   - Idea: one sample travels through the model, and every bin that lists it gains a hit.
   - Focal: the sample pill "one sample: addr = 2, op = READ" (`data-fig-focus="one-sample"`). It is raised, with a 2.25 outline and a neutral glow.
   - Changed:
     - Type, instance and result boxes are neutral glass; the result box was emerald and the type box indigo.
     - The hit bins and the hit cross cell are cyan at rest.
     - The coverpoint boxes are wells.
     - The phone composition stacks the coverpoint boxes side by side under the pill, with the cross below.
   - Gate: PASS. G5 112 texts (min 7.87:1), 88 marks (min 4.22:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: edda98a8e.
2. figure@287 (now figure@437), "How a coverpoint builds the bins it counts".
   - Idea: ignored values are removed after distribution, so q[1] empties and leaves the denominator.
   - Focal: the dashed "dropped" q[1] box in step 4 (`q1-dropped`). Its glow is a stroke ring, not a fill.
   - Changed:
     - Step rows have faint rules.
     - Value cells are neutral plates. The ignored 3, 4 and 5 are dashed and struck.
     - The phone composition keeps the five steps with the cells under each step label.
   - Gate: PASS. G5 184 texts (min 7.00:1), 136 marks (min 5.08:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: 11e5ce641.
3. figure@408 (now figure@814), auto bins then ignore.
   - Idea: auto bins are built first; ignore empties auto[0:1], which is dropped.
   - Focal: a ring around auto[0:1] in the "after ignore" row (`auto01-emptied`).
   - Changed:
     - The cells moved 11 units below their names so the ring clears the name.
     - The desktop viewBox height went from 142 to 148.
     - The phone composition is 196 units tall.
   - Gate: PASS. G5 116 texts (min 7.77:1), 100 marks (min 5.39:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: 9a50f85e5.
4. figure@493 (now figure@1056), "g needs the 5 at the very next sample; n accepts it later".
   - Idea: the same rule, two streams, two outcomes.
   - Focal: stream B's sample-5 cyan cell (`b-closing-5`, full strength). The amber 3s and the cyan 5s follow the caption.
   - Changed:
     - Sample cells are neutral plates.
     - On the phone the step is 44 units and the cells 36, so "g: no 5" clears "n +1". The phone composition is 179 units tall.
   - Gate: PASS. G5 92 texts (min 7.87:1), 44 marks (min 3.85:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: 99db4d962.
5. figure@542 (now figure@1226), "The same state trace sampled every clock and once per state change".
   - Focal: none. Waiver: the caption sets the two sampling rates side by side as equals.
   - Changed:
     - Filled pills are cyan at full strength; light mode at rest read as unfilled. Dashed pills are hollow.
     - Spacing was added between the rows. The desktop viewBox height went from 162 to 168.
     - The phone composition is 226 units tall.
   - Gate: FAIL G14 on the first run (the waiver was written as `figure@1226 — no focal part` and was not matched). PASS after the waiver used the title. G5 128 texts (min 7.87:1), 104 marks (min 3.99:1).
   - Attempts: 2 capture rounds, 2 gate runs.
   - Commit: 47eac349b.
6. figure@635 (now figure@1503), "Which listed bin values survive value resolution for p1 and p2".
   - Focal: none. Waiver: the figure answers the four rows of the table above as equals.
   - Changed:
     - The type's band is indigo.
     - Values dropped with a warning are rose, dashed and struck. Kept cells are neutral plates.
     - On the phone the b1 and b2 headers are on two lines.
     - More space was added above the key. The desktop viewBox height went from 204 to 206.
     - The phone composition is 248 units tall.
   - Gate: PASS. G5 104 texts (min 13.42:1), 292 marks (min 4.27:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: f0a91606b.
7. figure@756 (now figure@1876), "What four cross selections pick in a 3 by 3 cross".
   - Focal: none. Waiver: the caption reads the four selections as four equal rules on one grid.
   - Changed:
     - Each grid is a well.
     - Selected ● cells are cyan at rest, and unselected cells are neutral plates. Cells are inset by 1 unit, so neighbours have a visible gap.
     - Row labels end 8 units clear of the well.
     - The phone composition is two grids by two, 252 units tall.
   - Gate: FAIL G5 on the first two runs (the well outline was 2.86:1 against the touching cells at 390 light). PASS after the cells were inset. G5 136 texts (min 7.87:1), 208 marks (min 4.22:1).
   - Attempts: 3 capture rounds, 3 gate runs.
   - Commit: 54f6ed39c.
8. figure@870 (now figure@2271), "Counted bins in the LRM x1 and x2 crosses" (inside `<details>`).
   - Idea: a user-defined cross bin swallows two products, so x2 counts 3; with retain = 0 the leftover products get no bin.
   - Focal: the i_zero amber pill in x2 (`x2-i-zero`, amber at full strength, raised, glow). The pill in the retain = 0 panel is amber at rest.
   - Changed:
     - The cyan cells (automatic bins) are at rest. The cells with no bin are hollow and dashed.
     - Each 2 by 2 grid is a well.
     - Row labels end 10 units clear of the well.
     - The phone composition puts x1 and x2 side by side and retain = 0 below. It is 222 units tall at 320 wide.
   - Gate: PASS. G5 112 texts (min 7.75:1), 52 marks (min 4.22:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: 98dd7b4fd.
9. svg@954 (now svg@2476), the recap picture "A value lands in illegal first, then ignore, …" in the "Bins decide what counts" card.
   - Focal: none. Waiver (by aria-label): the card reads the four rungs as one ordered rule.
   - Changed:
     - The four rungs are plates: illegal is rose, ignore neutral, listed bins cyan (pill), and default hollow dashed.
     - `data-recap-picture="wide"` was added, with one composition (viewBox 320 by 128), `max-w-[316px]`, and text at 11.25 units.
     - The inline `style` was replaced by classes.
   - Gate: PASS. G5 20 texts (min 11.57:1), 16 marks (min 4.24:1).
   - Attempts: 1 capture round, 1 gate run.
   - Commit: e30558035.
10. figure@1117 (now figure@2656), "Final state of the addr_x_op cross after the eight transfers".
   - Idea: seven counted cells, six filled; one hole is left.
   - Focal: the dashed rose "hole" cell (`the-hole`, rose at full strength, glow ring, bold rose text).
   - Changed:
     - ● cells are cyan at rest. The ignored cell is neutral and dashed.
     - The grid is a well, and row labels end 10 units clear of it.
     - The phone composition is 218 units tall.
   - Gate: PASS. G5 72 texts (min 6.10:1), 36 marks (min 3.83:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: 883afc97d.
11. figure@1405 (now figure@3035), "From one sample to the covergroup percentage".
   - Focal: none. Waiver: the caption calls it a one-glance summary of five steps.
   - Changed:
     - The five steps are neutral plates linked by neutral closed-head arrows.
     - The step 4 bars are neutral solid fills in wells.
     - The phone composition is 370 units tall at 340 wide.
   - Gate: PASS. G5 64 texts (min 8.84:1), 60 marks (min 4.03:1).
   - Attempts: 1 capture round, 1 gate run.
   - Commit: 369f148c9.
12. figure@1719 (now figure@3440), "Why the jumbo bin vanishes on a 4-bit length field" (inside `<details>`).
   - Idea: jumbo lies wholly outside what a 4-bit field holds, so it resolves to no values and leaves the denominator.
   - Focal: the jumbo cell (`jumbo`, rose dashed at full strength, struck, glow ring).
   - Changed:
     - The type's band is indigo dashed.
     - short_pkt and long_pkt are neutral plates, inset 1.5 units inside the band.
     - The phone composition is 166 units tall at 340 wide.
   - Gate: PASS. G5 48 texts (min 13.46:1), 20 marks (min 4.50:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: d0c346e61.

## Heights

Outer heights in CSS px, panel and caption included, measured from the dark default captures (device scale 2), before → after:

| visual | 390 | 1440 |
| --- | --- | --- |
| figure@21 | 545 → 656 | 467 → 680 |
| figure@437 | 377 → 484 | 297 → 452 |
| figure@814 | 221 → 366 | 192 → 322 |
| figure@1056 | 256 → 370 | 209 → 337 |
| figure@1226 | 312 → 461 | 233 → 372 |
| figure@1503 | 298 → 438 | 273 → 422 |
| figure@1876 | 360 → 431 | 319 → 483 |
| figure@2271 | 206 → 392 | 154 → 261 |
| svg@2476 (recap) | 127 → 127 | 144 → 127 |
| figure@2656 | 268 → 390 | 242 → 383 |
| figure@3035 | 429 → 547 | 370 → 562 |
| figure@3440 | 236 → 340 | 196 → 320 |

The growth at 390 has three causes:

- The new panel and title strip.
- Phone compositions that bring text from 7 to 10 px up to 11 px or more.
- The 500 px column at 1440, in place of the old 360 px cap.

Four desktop viewBox heights changed:

- figure@814: 142 → 148
- figure@1226: 162 → 168
- figure@1503: 204 → 206
- figure@1876: grid inset only; the viewBox is unchanged

The recap at 1440 is shorter because its cap is now 316 px, not 360.

## Decisions a reviewer may overturn

- The anatomy figure (21): the result box (was emerald) and the type boxes (were indigo) are neutral. Neither colour had a stated meaning. The focal part is the sample pill rather than a hit bin.
- figure@1226: the filled pills are cyan at full strength rather than at rest, because at rest they read as unfilled in light mode. The meaning comes from the caption's "filled".
- figure@2271: only the x2 i_zero pill is focal. The retain = 0 pill is amber at rest, although the caption treats the third panel as a follow-on case.
- figure@3440: the strike across the jumbo cell is new; it was not in the old figure. It follows the lesson's struck-means-removed story.
- Waivers on 1226, 1503, 1876, the recap and 3035. Each of these could instead take one focal part:
  - 1876: the A && B grid.
  - 3035: step 5.
- svg@2476 (recap): illegal is rose, listed bins cyan and default a hollow dashed plate, following the lesson's colour story rather than the old picture's paint.

## Unresolved

- figure@21 and figure@437 had small nudges after their last close look: a 4-unit header inset on the phone, and a ring glow in place of a fill glow. Both were captured again in the final run of all twelve and gated after the last edit. The final sheets for figure@21 (390 dark) and figure@437 were looked at, and no fault was seen.
- The capture helper writes BEFORE captures to `batch-10/I-SV-3A_Functional_Coverage_Fundamentals/before`. The task names a different BEFORE path; the compare sheets use the folder above.

## Closing stage

Lesson commit e3b4683cb ("Figures batch 10: I-SV-3A closing fixes"). Captures: `test-results/design-previews/batch-10/T2_Intermediate--I-SV-3A_Functional_Coverage_Fundamentals--index/close/` (one sheet per changed figure, 390 and 1440, both themes), looked at beside the batch's sheets in `after/`.

- **Waiver re-key (item 1).** The report line `CoverageCrossExplorerVisualizer@931` is now `@2453`, the embed's line after all the edits below (they move no line before it). The full gate no longer reports a missing focal part for the explorer.
- **figure@3035, ruling L1(a) (item 2).** The covered part of each step-4 bar is drawn as this lesson's hit marks are: card, cyan body at rest (`text-fig-cyan-body fig-grad-rest`), a 1.5 cyan outline and the rim, in place of the neutral solid bar and its shade gradient (the two unused shade gradients went with it). The bars sit 1.5 units inside their wells, so the well outline stays visible around a full bar; the first try drew the bar over the whole well, which hid the well's outline, and G5 read those wells at 1.00:1. The uncovered rest of the addr_x_op bar is the empty neutral well. G5 after the inset: marks min 4.22:1 in the four views, the lowest being the cyan bar outline against the well and card; the wells read 6.9 to 7.0:1. Looked at: in both themes the covered part reads as cyan and the 85.71% bar's empty remainder reads as a separate grey well.
- **figure@21 phone (item 3).** The cp_addr well is now x 1 to 172 and the cp_op well x 180 to 339, so they are 8 units apart (was 2). The headers start 6 units from their well's left border (was 4 units, 3.4 from the stroke). The long header (cp_addr: coverpoint addr) ends about 5 units before its well's right border. The cp_op chips are 73 wide (were 78), and the chips, their shadows, the hit-count text and the four arrows moved with their wells. The DOM order of the text is unchanged. Looked at: at 390 the two headers now read as two labels in two boxes.
- **figure@1876 (item 4).** The counts of the left grids ("3 cells", "1 cell") are end-anchored 14 units further left: x 162 on the desktop (22 units, about 30 px at 1440, before "B" and "A || B"), and x 148 on the phone (26 units, about 26 px at 390). The count stays on the grid's header line, and the DOM order is unchanged. Looked at: at both widths "3 cells" and "B" read apart.
- **Prose.** A script read `git diff -U0 626921f0eb5c..HEAD` of the lesson and checked that every changed line, on both sides, lies inside a `<figure>` or a standalone `<svg>` (the recap picture): 68 hunks, 0 lines outside. The full gate's G2 compares the prose exactly and passes.

Gate runs (after the last edit):

- `--only figure@21`: PASS — every required gate passed (G5 texts min 7.87:1, marks min 4.22:1).
- `--only figure@1876`: PASS — every required gate passed.
- `--only figure@3035`: first run FAIL G5 (wells hidden under full-width bars, 1.00:1); after the inset, PASS — every required gate passed (marks min 4.22:1).
- Full lesson (no `--only`): FAIL — 1 of 17 gates failed. G1 to G13 and G15 to G17 pass (G5 1512 texts min 5.30:1, 1304 marks min 3.83:1). G14 fails on `CoverageCrossExplorerVisualizer @2453: first drawing pixels (3.53% changed (floor 5.5%))`. That is an interactive this batch did not touch, in another lane: recorded, left. Two REVIEW lines for `CovergroupBuilder @784` (G14, "No drawing isolated", 1440 both themes) are also another lane's interactive. The 186 KIT NOTE lines are kit figures (ArchitectureDiagram, SequenceDiagram) and do not fail a gate. The first full run hit its 15-minute limit while it waited for a browser slot, and the retry put the limit on the gate alone. It wrote an untracked `reports/I-SV-3A_Functional_Coverage_Fundamentals.partial.json`, which was not committed.

## Closing review fixes

Lesson commit 143fb0850. The closing review found that figure@3035's step-4 bars, redrawn above with the hit-cell recipe (card, cyan body at rest, cyan outline), had a fill almost equal to the empty remainder: 1.03:1 in dark and 1.14:1 in light, so only the outline said "covered". Section 13 keeps tint off bars, and a bar is a solid mark.

- **Fix.** In both drawings the covered part of each bar is now a solid cyan mark: `fig-solid fill-fig-cyan`, shaded toward its base (`fig-stop-none` to `fig-stop-shade`), with the lit rim, and no outline. The `cyan-rest` gradients became the two shade gradients. Bar lengths, inset in the wells and the neutral empty remainder of addr_x_op are unchanged. No word, number or aria value changed.
- **Measured** on fresh captures (`close/../fix-bars/`, 390 and 1440, both themes), addr_x_op fill against its empty remainder: 8.28:1 dark (rgb 28,198,224 against 25,28,36), 3.93:1 light (rgb 10,126,157 against 235,235,237).
- **Looked at** the sheet: in both themes and both widths the covered parts read as solid cyan bars and the 85.71% bar's remainder as an empty grey well.
- **Gate** `--only figure@3035`: PASS, every required gate passed (G5 texts min 8.84:1, marks min 3.55:1).
