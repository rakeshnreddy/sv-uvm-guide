# Figures batch 10: F3B_Scheduling_Regions

Lesson `content/curriculum/T1_Foundational/F3B_Scheduling_Regions/index.mdx`, gate base `626921f0eb5c`.
One figure in this lesson: the fixed/open cards. It is an HTML card grid with no `<svg>`, so the gate classes it as a
`picture`, not a hand-drawn drawing. It stays HTML: adding an svg would turn it into a drawing, and the drawing count
and the prose comparison would both change against the base.

## figure@785 (now figure@785): the fixed/open cards

- Idea: the standard fixes two orders (§4.6) and leaves two open (§4.7); if a result depends on an open one, it is a race.
- Focal part: none. Waiver line in `reports/F3B_Scheduling_Regions.md`: "figure@785 — no focal part: ...". The caption
  reads the cards as two pairs of equals and its rule points at either dashed card.
- What changed:
  - The figure is now a `glass-liquid fig-panel` with a `fig-stage`, and the four cards sit on the stage.
  - There is no title strip, because the figure has no title.
  - From 640 px the cards are a 2 by 2 grid: the two promises in row 1, the two freedoms in row 2. Before, the grid
    was auto-fit, so at 1440 three cards sat in row 1 and the fourth sat alone under them with empty glass beside it.
    On a phone the cards stack in the same order.
  - A promise is a lit emerald body at rest (40% of the obj gradient over the card), with a solid 1.5 px emerald
    border and its "✓ Fixed" label in emerald text. Emerald is used because ✓ is "ok".
  - A freedom is neutral glass with a dashed 1.5 px `fig-generic` border and its label at foreground/80. The old
    amber had no stated meaning, and amber means testbench and Z, so H2 applies.
  - Each card has the lit rim and the resting shadow.
  - The interleaving code stays the dark code screen. It now uses the code tokens (`bg-code-surface`,
    `text-code-foreground`, `border-code-border`) where it used `bg-slate-950/90 text-slate-100`.
  - All literal emerald, amber and slate classes are gone.
  - Every word, the order the words are read in, the element types (`p`, `pre`, `code`) and the caption are
    unchanged. I checked this with a script: the 20 text nodes are identical and in the same order, and the lesson
    outside the figure is byte-identical to the base.
- Gate (`--only figure@785`, an unmodified run after the last edit): FAIL, 1 of 11 failed.
  - FAIL G2: "Prose, figure order, or protected embed props differ from base". This comes from the gate, not the
    redraw. For a `picture` the gate keeps the raw source in the compared prose; only a `drawing` (a figure that
    holds an svg) gets word-level comparison. So any restyle of an HTML picture fails G2, whatever happens to its
    words.
  - PASS: G7, G11, G12, G13, G14, G15, G16.
  - G5, G6 and G17 pass but measured nothing. G5 says "0 texts (min unmeasured:1)", G6 has 0 samples and G17 has
    0 views: the gate does not measure the text of an HTML picture. Contrast and size were not measured by the gate.
    By DESIGN.md section 13 and 14 values: emerald text on the emerald fill is 5.27:1 in light and 7.96:1 in dark
    (the body at rest is lighter); the emerald border on the card is 4.14:1 in light; the `fig-generic` border is the
    secondary neutral; the smallest text is the 11 px label, as before.
- Attempts:
  1. Promises and freedoms each in a recessed well. Gated (G2 only), committed `2fca2bf39`. Height grew by 84 px at
     390 and 28 px at 1440.
  2. Wells removed, cards straight on the stage. Height +40 at 390, −20 at 1440.
  3. Phone stage padding cut to 4 px and phone card padding to 10 px. Gated (G2 only), committed `265a8b2cc`.
  I looked at the 390 and 1440 captures in both themes after each round. The final 390 captures show each card 4 px
  inside the panel edge, no label touching a border, and the code screen dark in both themes.
- Commits: `2fca2bf39` (first redraw and waiver line), `265a8b2cc` (final: wells dropped, phone padding).
- Captures: `test-results/design-previews/batch-10/T1_Foundational--F3B_Scheduling_Regions--index/after/` (with
  `compare--figure@785--{dark,light}.png` against `test-results/design-previews/batch-10/F3B_Scheduling_Regions/before/`).

## Heights

| Width | Before | After | Why |
|---|---|---|---|
| 390 | 662 | 694 (+32) | The panel's stage padding (8 px) adds height. The narrower card makes "(§4.8)." in the last card wrap to a third line. |
| 1440 | 454 | 434 (−20) | The 2 by 2 grid replaces three cards plus one alone. |

No text was under 11 px before, so the rule's one allowed reason does not cover either change. Both come from the
panel and the new grid. A reviewer may want the 390 height restored; that would mean no stage padding on a phone,
with cards against the panel edge, which breaks H1.

## Decisions a reviewer may overturn

1. Emerald on the promises. ✓ reads as "ok", but the caption names no colour. Neutral solid cards would also keep the
   caption true.
2. The freedoms are neutral (dashed) instead of amber. Rose would say "error", and a freedom is not an error by itself.
3. No wells. Wells grouped the pairs better (attempt 1), but they cost 84 px at 390.
4. G2 is recorded as a gate fault and no exception was written. I may not edit `scripts/figure-gates.exceptions.json`,
   and the prose failure is not a per-element finding that an exception entry could name.

## Unresolved

- G2 cannot pass for a restyled HTML picture until the gate compares a picture's text instead of its raw source, or a
  reviewer accepts it.
- The gate measured no contrast or phone text size for this figure (G5, G6 and G17 unmeasured).
- The full lesson gate was not run. Its G1 should now read this picture as new look (panel, stage, tokens, no
  svg), but I have not checked that.

## Closing stage

- No edit to the lesson (ruling L4 accepts `figure@785` and its +32 px at 390).
- Prose check: a script that replaces every `<figure>` and `<svg>` block with a placeholder finds the lesson outside
  them identical to the base `626921f0eb5c` (`git diff 626921f0eb5c..HEAD` changes 22 lines, all inside `figure@785`).
- Full lesson gate (no `--only`), one run after the last edit to any file of this job: "FAIL — 4 of 17 gates failed".
  None of the failures is in `figure@785`; each is in a visual this batch did not touch (recorded and left):
  - FAIL G1 "33 source instances, 33 rendered; 9 old": the old-look visuals are at lines 17, 216, 363, 427, 559,
    651, 744, 1086 and 1644 (hand-drawn figures not in this batch, `SvaSequenceWaveformVisualizer` at 744 and the
    `EventRegionGame` embeds at 559 and 1644).
  - FAIL G5 "1622 texts (min 5.24:1), 1176 marks (min 1.78:1), 32 below floor": every below-floor sample is in
    `SvaSequenceWaveformVisualizer@744`.
  - FAIL G6 "8 phone text samples under 11 px; smallest 10.00 px (SvaSequenceWaveformVisualizer)".
  - FAIL G14 "54 visual views checked, 34 findings": 0.00% changed pixels on the figures and interactives that
    were not redrawn (lines 17, 216, 316, 363, 427, 524, 623, 651, 744, 829, 926, 1051, 1086, 1383, 1444 and others);
    `figure@785` is not among them.
  - PASS G2 (0 differences), G3, G4, G7, G8, G9, G10, G11, G12, G13, G15, G16, G17.
- This run was started by another job that ran this closing job's gate script by mistake (the two jobs shared a
  scratch folder and a file name). The command was this job's command, on this worktree, after this job's last edit.
