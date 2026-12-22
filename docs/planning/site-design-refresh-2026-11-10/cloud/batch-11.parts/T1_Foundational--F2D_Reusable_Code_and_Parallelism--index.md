## F2D_Reusable_Code_and_Parallelism (index)

One figure, the recall card. Gate base 83974b99d. Captures: `test-results/design-previews/batch-11/T1_Foundational--F2D_Reusable_Code_and_Parallelism--index/` (before, after; 390 and 1440, both themes).

### Figure

1. figure@2749 (still figure@2749; nothing above it changed) "F2D traps at a glance: check yourself afterwards".
   - Idea: a recall card. Nine traps from the page, one tile each, a small picture beside the rule.
   - Focal part: none. The caption reads the nine pictures as equals ("Nine rules from this page, one small picture each"). The waiver line is in `reports/F2D_Reusable_Code_and_Parallelism.md` (new file).
   - Changed: the card is a glass panel (`glass-liquid fig-panel`). The heading div keeps its id and words and now carries `fig-titlebar`, so the heading is the title strip (H10: no separate strip was added and no heading was removed). The nine tiles sit on a `fig-stage` as neutral glass plates (card at 70%, lit top edge, soft shadow from `--fig-obj-shadow`). Each picture keeps its viewBox (0 0 72 44) and is drawn at 90 by 55 instead of 72 by 44, so its 9-unit text is 11.25 px at every width (it was 9 px). Inside the pictures:
     - every literal `rgb()`/`rgba()` paint is gone, replaced by figure tokens;
     - chips are objects: an opaque card base, a body gradient at rest in their hue, a lit rim, one blurred shadow pass per picture;
     - emerald (match) is the right form: `automatic`, `$monitor b`, the two values `$fscanf` returns, the 0 to 9 boxes, threads A and B, and the "V" that matches. Rose (error) is the wrong or stopping one: the strikes through `int x = 0` and `$monitor a`, the -1, the negative range and the stop bar of `$fatal`. These hues are the same as before;
     - the strikes are thin `fig-solid` rects with `data-fig-strike` (they were lines);
     - the cyan "one time slot" band had no stated meaning, so it is now a neutral well. Its two ticks stay;
     - the amber column in the plusargs picture is now emerald ("matches"), for two reasons. Its outline crossed "+VECTORS=", and amber means testbench or Z. It is now a tint behind the lower "V", with a solid emerald tick above and below that column. The tint stops below "+VECTORS=" (G12);
     - the printed times (`%t`, `%0t`) are a log, so they now sit on the dark code screen in both themes. The screen has no outline (G5: the code border measured 1.51:1 in dark), as in I-SV-2A;
     - labels were moved to stay 3 units or more (3.75 px or more) clear of borders. The `$fatal` stop bar moved right of the text, the "new" slot widened and the A and B chips narrowed. Every string, and the order they come in, is unchanged.
   - H3: every connector, marker and arrowhead of the old pictures is kept: the `$error` arrow and head, the `$fatal` line and stop bar, the slot ticks, the dashed "replaced" and "empty" outlines, and the -9 / 0 / +9 scale. I compared BEFORE and AFTER captures part by part.
   - Gate (`--only figure@2749`, last run, unmodified after the last edit): "FAIL — 1 of 11 gates failed". G5, G6, G7, G11, G12, G13, G14, G15, G16 and G17 pass (G5: texts min 5.47:1, marks min 4.22:1). G2 fails with "figure: missing drawing or incorrect title strip". This is a gate fault, and it was there before the redraw:
     - every svg in this figure is `aria-hidden` (the pictures are decorative, and the words are HTML text beside them), so `handWords` finds no drawing and fails on `!a.versions.length`;
     - comparing the base figure with itself gives the same failure (checked with `inspectSource`/`compareWords` in node);
     - this is why the figure stayed in the old look in checkpoint 50;
     - for the same reason G2 compares none of the HTML words here. I checked them separately: every text string in the figure, in order, is identical to base;
     - G1 is not run by `--only`, but it will call this figure "old" for the same reason (`stale` when a drawing has no announced svg). It needs a reviewer exception for G1 and G2.
   - Attempts: 2 gate runs. Run 1 failed G2 (the gate fault), G5 (the code-screen outline at 1.51:1 in dark) and G12 (the emerald column crossed "+VECTORS="). The fix for run 2 was no outline on the code screen and a column starting below "+VECTORS=". There were three capture rounds. After round 1 the chips got an opaque card base, because the shadow showed through and made them grey in light.
   - Commit: 26ee2239c.

### Heights

The outer height changed only because the pictures grew from 72 by 44 to 90 by 55, so that text under 11 px at 390 became legible. The panel and title strip replace the old padded card and heading.
- 1440: 685 to 710 px (+25). The text column is 18 px narrower, so the "Printing time" tile wraps one more line.
- 390: 1290 to 1267 px (-23). The stage has less side padding than the old `p-4` card, so the tile text wraps less.

### For the reviewer (may overturn)

- G1 and G2 need an exception for this figure (the gate fault above). The alternative is to give the gate a path for a figure whose pictures are all `aria-hidden`.
- No 500 px column cap and no separate phone composition. This is an HTML grid that already reflows to one column, and every picture holds 11.25 px at 390.
- Plusargs column: amber changed to emerald (match). If you read amber as meant, it can return as a tint with no outline crossing the label.
- "One time slot": cyan changed to a neutral well.
- Printing time on the dark code screen (H6 reading: printed output is a log).
- Light mode: chips at rest are very pale, close to white with a coloured outline, because no part is focal.
- The caption now sits under the panel, flush with the column (as in F3A's card). It was inside the old card's padding.

### Unresolved

- G2 and G1 for figure@2749 stay failing until a reviewer exception or a gate change.
- No full lesson gate was run (not asked for in this job).

### Closing stage

Lesson commit c6829afb9 ("Figures batch 11: F2D_Reusable_Code_and_Parallelism closing fixes"). Only figure@2749 changed; its id did not move.

- R7 (a) "Random range": the three filled bars are now solid fills (`fig-solid fill-fig-rose`, `fig-solid fill-fig-emerald`, ruling H8). The resting gradients, the card underlays, the rims and the drop shadows of those bars are gone. The empty box stays dashed and unfilled. The shadows had to go because with them G5 measured the solid bars against their own shadow (2.36:1 and 2.84:1 in light). Without them the bars pass.
- R7 (b) "Plusargs match by prefix": both Vs now carry the same emerald bar, 7 units wide and centred on the V's x. The bar sits under the V in `+VECTORS=` and over the lone V. One thin emerald connector joins the two bars. The two short ticks and the tint plate behind the lower V are gone. A tint behind the upper V would cross the `+VECTORS=` label (G12). Measured in the browser at 1440: bar to upper V ink about 4.7 px, bar to lower V cap about 4.9 px, bars to "matches" 8 px.
- R7 (c) "Printing time": the black code screen is replaced by a recessed neutral well: `fig-well stroke-fig-generic` at 1 unit, plus a faint inner top shadow (`fig-shadow fig-fx`). The labels `%t` and `%0t` are `fill-muted-foreground` and the values are `currentColor`, mono in both themes. The texts moved sideways (labels x 4.5, values x 24.2) so that each gap is 4 px or more. Measured in the browser at 390 and 1440: left border to `%t` 4.4 px, `%0t` to `[10000]` 4.4 px, `[…10000]` to the right border 4.5 px. No word changed.
- Nothing else in the figure changed. The diff against the base touches only figure@2749. With every `<figure>…</figure>` block cut out of the base file and the current file, the two are identical (9 figures each).
- Waiver ids: the lesson report names only figure@2749. `figure-capture.cjs --list` still lists figure@2749 as the last visual of the lesson, so no line needed a correction.

Looked at: the close sheet `test-results/design-previews/batch-11/T1_Foundational--F2D_Reusable_Code_and_Parallelism--index/close/sheet--figure@2749.png`, beside the after sheet (390 and 1440, both themes), and crops of the three tiles at 1440 in both themes and at 390 dark. The solid bars read as filled against the dashed empty box. The bar-connector-bar between the Vs reads as one link. The well is a light outlined panel in light mode and a dark outlined panel in dark mode, with no black block.

Gate lines (base 83974b99d8ba849b4bcd9b99b964f1b760bbe306, url 127.0.0.1:3211, after the last edit):

- `--only figure@2749`: PASS, every required gate passed. G2 0 differences; G5 texts min 5.98:1, marks min 4.22:1, 0 below floor; G6, G7, G11 to G17 pass.
- Full lesson: FAIL, 2 of 17 gates failed.
  - G1: 9 old. figure@342, figure@713, figure@1054, figure@1389, figure@1949, figure@2078, figure@2191 and figure@2276 are hand-drawn figures this batch did not draw (unchanged from the base). RunEndingExplorer@705 is an interactive of another lane. figure@2749 is not on the list.
  - G14: 38 findings, "first drawing pixels 0.00% changed". They cover the 19 visuals the batch did not touch (svg@222, @500, @615, @956, @1332, TimeSlotTraceVisualizer@313, TimescaleLab@857, ReadmemLoader@1273, FileReadCursorVisualizer@933/@1770/@2170 and the eight old figures above), two views each. These visuals are unchanged by design. figure@2749 has no finding.
  - Passing: G2 0 differences; G3; G4; G5 texts min 4.54:1, marks min 3.07:1; G6 including recap pictures at 1280 (45 texts, min 11.10 px); G7 to G13; G15 to G17.
- The run left `docs/planning/site-design-refresh-2026-11-10/reports/F2D_Reusable_Code_and_Parallelism.partial.json` untracked. I did not commit it.
