# I-UVM-1C_UVM_Phasing (index.mdx)

Route `/curriculum/T2_Intermediate/I-UVM-1C_UVM_Phasing/index`. Gate base 83974b99d. Both figures are recap pictures
inside a `VisualRecap` card, so neither has a panel or title strip: the recap card is already glass, as in batch 3
and batch 10. Neither had a `<title>` or visible title text outside the svg, so no sr-only copies were needed.
No word, aria-label or reading order changed (G2: 0 differences on both).

## Figures (page order)

1. svg@380 (id unchanged), recap picture of "Who keeps a phase alive" (aria-label "Objection count over time ...").
   - Idea: the phase does not end at the drop; it ends after the count has stayed at 0 through the drain time.
   - Focal: the drain period (`data-fig-focus="drain"`), the part the card's rule and the aria-label's "then a
     shaded drain period, then the phase ends" point at. Tier colour (it carries its own label "drain"), shaded,
     dashed outline at 2 px, soft glow.
   - Changed: the trace sits on a recessed screen (`fig-well`). The count is now a one-bit-style trace: slate where
     the count is 0, cyan where it is 1, with the cyan level fill and trace band under the high level (before: one
     cyan line). The drain was an amber literal tint with an amber dashed outline; amber means testbench or Z, so it
     is now the focal tier colour. The "phase ends" line stays dashed, neutral at 0.8. The zero axis is the
     secondary neutral at full strength. `data-recap-picture="wide"`; width cap kept at 360 px as a class. Text 10
     and 11 units raised to 11.5 (11.4 px at 390; before the 10-unit text was 9.9 px). To fit "■ phase ends" at
     11.5 units, the timeline was compressed: drop at x 176 (was 200), phase end at 222 (was 250); raise, drop,
     drain and end keep their order.
   - Gate (`--only svg@380`): run 1 FAIL G5 (the zero axis at 0.55 opacity measured 2.45:1 in light); fixed to full
     strength; run 2 "PASS — every required gate passed" (G5 20 texts min 8.09:1, 28 marks min 3.95:1).
   - Attempts: 2 capture rounds (second moved the caption from x 4 to x 6, off the edge), 2 gate runs.
   - Commit: e5fe4f8d0.
2. svg@1209 (now svg@1223), recap picture of "UVM phasing on one page" ("The nine common phases from top to bottom ...").
   - Idea: nine phases in order with their direction; the four at time 0, then run beside the twelve run-time
     phases, then the four that follow it.
   - Focal: the run box (`data-fig-focus="run"`): the card's rule and its code are about run_phase (beside the twelve
     run-time phases, ends on its objections). Neutral glass plate with a 2.5 px tier outline and a tier glow
     ring, as I-UVM-1B's recap does for CREATE.
   - Changed: every phase is a neutral glass plate (card base, quiet gradient, rim, shadow); run is the only raised
     part. The twelve run-time phases box was dashed cyan and is now a dashed neutral well (the dash kept; cyan had
     no stated meaning there). The t=0 and "when run_phase ends" brackets are the secondary neutral. Text 11 and 12
     units raised to 12 (11.15 px at 390; before 10.2 px). Plates widened from 160 to 171 units and rows from 18 to
     20 units so the longer names and arrows keep their clearance at 12 units.
   - Gate (`--only svg@1223`): run 1 "PASS — every required gate passed" (G5 72 texts min 11.57:1, 84 marks min 6.01:1).
   - Attempts: 1 capture round, 1 gate run (the reading order was checked against the original before the capture:
     t=0 and the run-time texts stay after "final", as in the source).
   - Commit: 061c4130a.

## Heights

Outer height of the recap svg in CSS px, before → after (width 316 at 390, 359 at 1440, unchanged):

| Figure | 390 | 1440 |
|---|---|---|
| svg@380 | 119 → 119 | 135 → 135 |
| svg@1209 → svg@1223 | 244 → 249 | 277 → 283 |

The only change is svg@1223: viewBox 340 × 262 → 340 × 268, because its text was 10.2 px at 390 and now is 11.15 px;
the 12-unit rows needed 6 more units.

## Decisions a reviewer may overturn

- Focal parts: the drain period in svg@380 and the run box in svg@1223 (no waiver lines; both declared with
  `data-fig-focus`). Either figure could be read as "no focal part" (a recap summary); the card's rule and code
  point at the drain and at run_phase, so I took them.
- Tier colour on the drain (svg@380) next to the cyan high level: tier 2 blue and cyan are close in hue; they are
  told apart by place (after the fall), the dash and the label "drain". If it reads as one colour, the drain can go
  neutral with a neutral glow.
- svg@380 trace on a recessed well, not the dark code screen: it was never a dark screen, and the recap examples of
  timing traces (B-AHB-1, F4C) use a well. H6 read as "keep dark screens dark".
- svg@380 timeline compressed (drop x 200 → 176, end 250 → 222) so the 11.5-unit "■ phase ends" fits inside the
  drawing.

## Unresolved

- No full lesson gate was run (only `--only` per figure). The lesson's interactives (`UvmPhasingDiagram` and
  others) were not looked at.

## Closing stage

No edit. R12 only, for the two recap pictures marked wide, `svg@380` and `svg@1223`.

- Whole recap cards captured at 768 and 1280 in light (`close/I-UVM-1C--svg380--card-768-light.png`,
  `close/I-UVM-1C--svg380--card-1280-light.png`, `close/I-UVM-1C--svg1223--card-768-light.png`,
  `close/I-UVM-1C--svg1223--card-1280-light.png`). Both pictures sit centred above the rule; neither card breaks or
  overflows. Rendered text, light (computed font size x CTM scale), smallest per width:
  - `svg@380`: 390: 11.36 px; 768: 12.94 px; 1280: 12.94 px; 1440: 12.90 px.
  - `svg@1223`: 390: 11.15 px; 768: 12.71 px; 1280: 12.71 px; 1440: 12.67 px.
  No text under 11 px, so no fix.
- Full lesson gate (base 83974b99d), on the lesson as committed: "FAIL — 5 of 17 gates failed". G1 FAIL "20 source
  instances, 20 rendered; 1 old — UvmPhasingDiagram @363"; G5 FAIL (24 marks below floor, all UvmPhasingDiagram
  @363); G6 FAIL (18 phone text samples under 11 px, all UvmPhasingDiagram @363, smallest 4.82 px); G12 FAIL (20
  findings, all UvmPhasingDiagram @363); G14 FAIL (8 findings: UvmPhasingDiagram @363 4, ForkJoinVisualizer @497 2,
  DebuggingSimulator @1148 2). G2, G3, G4, G7 to G11, G13, G15 to G17 PASS. Every failure is in an interactive
  component this batch did not touch (another lane's visual; UvmPhasingDiagram was redrawn by batch 8 after this
  branch's base). Recorded and left. No figure of this batch fails.
- R14: this lesson has no waiver lines in `reports/`.
- Prose: every changed line of `git diff 83974b99d..HEAD` for the lesson lies inside a `<figure>…</figure>` or
  `<svg>…</svg>` block on its own side (checked with a script that walks the diff hunks: 2 hunks, 0 lines outside).
