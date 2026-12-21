## E-SOC-1_SoC-Level_Verification_Strategies

One hand-drawn figure, redrawn and committed. Its `--only` gate run fails one gate, G2, and that failure is a fault in the gate: the gate gives the same failure on the base file compared with itself (details below).

### Figures

1. figure@695 (now figure@695) "Block coverage (own benches) / SoC cross: master × target".
   - Idea: every block's own bench reports 100%, but the system cross still has three holes that no block report shows.
   - Focal part: the three HOLE cells, taken as one set (caption: "the system cross has three holes (dashed, bold HOLE)"). They are marked `data-fig-focus="system-holes"`.
   - What changed:
     - The two drawings sit side by side in one `glass-liquid fig-panel` with a `fig-stage`.
     - There is no title strip. The figure has no `<title>`, and its two headings are already drawing text inside each svg, so a strip would add words. The headings stay where they were, in the drawings.
     - Block coverage: the four 100% bars sit in a recessed well (`fig-well`) that acts as their track. Each bar has a cyan outline (`stroke-fig-cyan`), a cyan fill at 0.4 marked `fig-fx`, a lit rim and a shadow. "100%" moved 3 units right (238 to 241) so it clears the well border by 4 units.
     - SoC cross: the grid sits in a recessed well, and the column headers moved up 2 units (50 to 48) to clear it.
     - Hit cells are resting cyan objects (body at 40%, cyan outline, rim, shadow). This follows the covered bins of I-SV-3A (batch 10).
     - Holes keep their dash (4 3), now 2.5 px in rose, on the rose soft fill over an opaque card base. They are raised (shadow offset 5 against 2.5 for hit cells) under one soft rose glow (`fig-glow-soft`, because three cells are lit). "HOLE" is bold rose text.
     - Waived cells keep their dotted outline (1 2, now 1.5 px, secondary neutral) and are recessed wells. "waived" is drawn at 0.8 opacity.
     - No word, aria-label or reading order changed. Text sizes are unchanged (15, 14 and 13 units).
   - Gate (`--only 'figure@695'`, run on the file as committed): "FAIL — 1 of 11 gates failed". G5, G6, G7, G11, G12, G13, G14, G15, G16 and G17 pass. G5 reads texts at 6.10:1 or more and marks at 3.74:1 or more.
   - G2 fails with "figure composition 2: words[0] differs" and "aria[0] differs". The gate fault behind this:
     - The gate treats every `<svg>` in one figure as another composition of the first svg, as with the desktop and phone copies batch 3 used. It then compares the second svg (the SoC cross) with the first svg of the base (block coverage).
     - Running the gate's own `inspectSource` and `compareWords` on the base file (626921f0) against itself gives the same two differences.
     - Comparing each svg with its own base counterpart, by the same parser, finds 0 differences in words, titles, descriptions, aria, wrapper attributes and caption, and the prose is identical.
     - The fix belongs in the gate (pair compositions only when they are copies, for example `sm:hidden` and `sm:block`) or in an exception. I did not change the gate.
   - Attempts: 2 gate runs.
     - Before any gate run, the first AFTER capture showed the bars as empty outlines in light mode, which read as 0% and not 100%. I gave them a cyan fill at 0.4.
     - Run 1 failed G5: that translucent fill was measured as a mark at 1.71:1 in light and 2.51:1 in dark. I marked the fill `fig-fx` (decoration). The cyan outline (3.74:1 or more) and the "100%" text carry the meaning.
     - Run 2: only G2 failed, as above.
   - Captures: AFTER at 390, 1280 and 1440, both themes, in `test-results/design-previews/batch-10/T4_Expert--E-SOC-1_SoC-Level_Verification_Strategies--index/after/` (with compare sheets). BEFORE is in `test-results/design-previews/batch-10/E-SOC-1_SoC-Level_Verification_Strategies/before/`, not in the path the order gave. The last capture was taken before the `fig-fx` change; that change affects forced colours only, so nothing on screen differs.
   - Commit: c636eb9b5.

### Heights

| View | Before | After |
|---|---|---|
| 390 | 627 | 624 |
| 1280 | not captured | 319 |
| 1440 | 337 | 349 |

No height changed to make text legible: the text was already 11 px or more at 390 (G6: 0 samples under 11 px). The +12 px at 1440 comes from the panel's stage padding and border, so it does not fit the order's only allowed reason for a height change. Listed here for the reviewer.

### Decisions a reviewer may overturn

- **Cyan for covered.** Hit cells and the 100% bars are cyan, as covered bins are in I-SV-3A. Neither the caption nor the lesson names a colour for them. The alternative is neutral glass.
- **Rose for the holes.** The holes are rose (error); the caption names only "dashed, bold HOLE". The I-SV-3A precedent draws a hole as a dashed red cell.
- **A focal part made of three cells.** The three holes act as one focal part, the way B-AXI-4 lights its six reserved cells.
- **Side by side, uncapped.** The panel is not capped at 500 px. The two drawings stay side by side from about 600 px up, as before, and wrap to a stack on a phone. No phone composition was needed, because the text is 13.8 px or more at 390.
- **No title strip.** The figure has no title strip, because it has no single `<title>`.
- **Bar fill as decoration.** The bars' fill is `fig-fx`, so forced colours draw them as outlines with "100%" beside them.

### Unresolved

- G2 cannot pass for this figure as the gate stands (see above). It needs a gate fix or an exception, and a reviewer has to decide which.
- No full lesson gate was run. The lesson's other visuals were not touched.
- `docs/planning/site-design-refresh-2026-11-10/reports/E-SOC-1_SoC-Level_Verification_Strategies.md` was not created. The figure declares a focal part, so no waiver line was needed.

### Closing stage

No edit (accepted as drawn; the gate job closed figure@695's G2 failure). Item 4 of the pss-sva closing job: one
full lesson gate, no `--only`, after the batch's last edit.

- **Prose.** A script read `git diff -U0 626921f0eb5c..HEAD` of the lesson and checked that every changed line lies
  inside figure@695: 17 hunks, 0 outside.
- Full lesson (no `--only`): NOT COMPLETED. Both tries hit the 15-minute limit, which applied to the gate alone (the
  wait for a browser slot was outside it); memory free was 45% and 58% before them. Each was killed while the
  browser was still measuring, so it printed "Browser measurement incomplete: locator.count: Target page, context or
  browser has been closed" for G1, G3, G5, G6 and G10 to G17. These are not readings of the page. The source-only
  gates passed in both: G2 (20 source instances, 0 differences), G4 (render exit 0), G7, G8 and G9 (tsc, Vitest and
  ESLint 0). The other lanes' browser jobs held the second slot the whole time. The lesson's last browser reading of
  figure@695 is the gate job's `--only figure@695` PASS. A full run needs a longer limit or a quieter machine.
  The runs wrote the untracked `reports/E-SOC-1_SoC-Level_Verification_Strategies.partial.json`, not committed.
