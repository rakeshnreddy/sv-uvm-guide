# Figures batch 10: F3C_Delta_Cycles_and_Race_Conditions

Lesson `content/curriculum/T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx`, gate base `626921f0eb5c`.
This lesson has one figure in this batch: the six race-free rule cards. It is an HTML card grid (`ul` of six `li`) with
no `<svg>`, so the gate classes it as a `picture`. It stays HTML, as F3B's fixed/open cards did in this batch.

## figure@1131 (now figure@1131): the six race-free rules

- Idea: six rules, each small enough to keep in mind during a code review.
- Focal part: none. The waiver line is in `reports/F3C_Delta_Cycles_and_Race_Conditions.md`: "figure@1131 — no focal
  part: ...". The caption reads the six cards as one set of equal rules.
- What changed:
  - The figure is now a `glass-liquid fig-panel`, and the `ul` is its `fig-stage`. There is no title strip, because
    the figure has no title.
  - From 640 px the grid has three columns, so the cards sit in two rows of three. Before, the grid was auto-fit: at
    1440 five cards sat in row 1 and "Prove it" sat alone under them with empty space beside it. On a phone the grid
    has two columns, as before. The reading order is unchanged.
  - Each card is a lit object at rest, with the lit rim and the resting shadow.
  - The four write and read rules (Flops, One writer, TB drives, TB samples) are neutral glass with a solid 1.5 px
    `fig-generic` border. ◆ and ▼ have no protected role here, and amber or violet would say testbench or design.
  - "✕ Never" is a rose body at rest with a solid rose border and its label in rose text, because ✕ is error.
  - "✓ Prove it" is an emerald body at rest with a solid emerald border and its label in emerald text, because ✓ is ok.
  - The old literal classes (`border-border/70 bg-muted/20`) are gone. Inline code keeps its `font-mono text-xs` style.
  - On a phone (below 480 px) the stage padding is 4 px and the card padding is 10 px. This keeps the 390 height at
    the base height.
  - Every word, the reading order, the element types (`ul`, `li`, `span`, `code`, `br`) and the caption are unchanged.
    I checked this with a script: the text nodes of the figure are identical and in the same order, and the lesson
    outside the figure is byte-identical to the base.
- Gate (`--only figure@1131`, an unmodified run after the last edit): FAIL, 1 of 11 failed.
  - FAIL G2: "Prose, figure order, or protected embed props differ from base". This comes from the gate, not the
    redraw, and it is the same failure that F3B's picture had in this batch. For a `picture`, the gate compares the
    raw source as prose, so restyling an HTML picture fails G2 even when no word changes.
  - PASS: G7, G11, G12, G13, G14, G15, G16.
  - G5, G6 and G17 pass but measured nothing: G5 "0 texts (min unmeasured:1)", G6 0 samples, G17 0 views. The gate
    does not measure the text of an HTML picture. By DESIGN.md section 13 and 14 values, rose text on a rose fill is
    5.80:1 in light and 6.69:1 in dark, and emerald text on an emerald fill is 5.27:1 and 7.96:1. A body at rest is
    lighter than the full fill those values were measured on. The smallest text is the 12 px inline code, as before.
- Attempts: 2 capture rounds, 1 gate run.
  1. Panel, stage, three columns from 640 px, cards coloured as above. At 390 the height was 312 px (+10).
  2. Phone card padding cut from 12 to 10 px on all sides. At 390 the height is 300 px (−2). Gated (G2 only).
  I looked at the 390 and 1440 captures in both themes after each round. The final captures show each card 4 px or
  more inside the panel edge, no label touching a border, no orphan card, and both themes readable.
- Commit: `a8fed206f` (lesson and waiver line).
- Captures: `test-results/design-previews/batch-10/T1_Foundational--F3C_Delta_Cycles_and_Race_Conditions--index/after/`
  (with `compare--figure@1131--{dark,light}.png` against
  `test-results/design-previews/batch-10/F3C_Delta_Cycles_and_Race_Conditions/before/`).

## Heights

| Width | Before | After | Why |
|---|---|---|---|
| 390 | 302 | 300 (−2) | The panel adds 4 px stage padding, and the phone card padding went from 12 to 10 px. |
| 1440 | 228 | 206 (−22) | Two rows of three replace five cards plus one alone. |

No text was under 11 px before, so no height change was needed for legibility. Both changes come from the panel and
the new grid.

## Decisions a reviewer may overturn

1. Rose on "✕ Never" and emerald on "✓ Prove it". The glyphs carry those meanings, but the caption names no colour.
   All six cards could be neutral and the caption would still be true. The coloured pair also makes two cards stand
   out from a set the caption reads as equal. Neither card is raised or glowing.
2. The ◆ and ▼ cards stay neutral. In waveform markers, ◆ (drive) is amber and ▼ (sample) is violet. In figures,
   amber is testbench and violet is design, and "Flops" is a design rule, so those colours would mislead.
3. Three columns from 640 px. Between 640 and about 700 px a card is about 190 px wide, so "TB drives" wraps to four
   lines. I did not capture 768 to check this.
4. G2 is recorded as a gate fault, and no exception was written. I may not edit `scripts/figure-gates.exceptions.json`.

## Unresolved

- G2 cannot pass for a restyled HTML picture until the gate compares a picture's text instead of its raw source, or a
  reviewer accepts it.
- The gate measured no contrast or phone text size for this figure (G5, G6 and G17 unmeasured).
- The full lesson gate was not run, so I have not checked that G1 now reads this picture as new look.

## Closing stage

No edit (accepted as drawn; the gate job closed figure@1131's G2 failure). Item 4 of the pss-sva closing job: one
full lesson gate, no `--only`, after the batch's last edit.

- **Prose.** A script read `git diff -U0 626921f0eb5c..HEAD` of the lesson and checked that every changed line lies
  inside figure@1131 (lines 1131 to 1143): 2 hunks, 0 outside.
- Full lesson (no `--only`): FAIL — 1 of 17 gates failed. G1 30 instances, 0 old; G2 0 differences; G5 1216 texts min
  4.66:1, 504 marks min 3.20:1; G6 0 phone samples under 11 px; G17 136 views, 0 findings: all pass, and so does
  every other gate except G14. G14 fails with 16 findings, "first drawing pixels 0.00% changed (floor 5.5%)" at 1440
  in both themes for eight visuals: figure@17, TimeSlotRegionMap @141, TimeSlotTraceVisualizer @195, the recap
  picture @392, figure@518, figure@701, the recap picture @876 and ForkJoinVisualizer @1318. None of them is a figure
  of this batch (figure@1131 has no G14 finding); they were redrawn by other lanes before the base commit, so they
  are unchanged against it. Recorded, left. Four REVIEW G14 lines ("No drawing isolated", 1440 both themes) are for
  TestbenchDriveComparison @355 and RaceDebugChallenge @1062, other lanes' interactives. KIT NOTE lines are kit
  figures and fail no gate. The run rewrote the tracked `reports/F3C_Delta_Cycles_and_Race_Conditions.partial.json`, left
  uncommitted.
