# B-AXI-2_AXI_Burst_Math (figures batch 11)

Lesson `content/curriculum/T3_Advanced/B-AXI-2_AXI_Burst_Math/index.mdx`, route
`/curriculum/T3_Advanced/B-AXI-2_AXI_Burst_Math/index`. Gate base 83974b99d. Five hand-drawn visuals, all redrawn
in the same viewBox and committed; each passed its own `--only` gate run ("PASS — every required gate passed"), run
after the last edit of that figure. Ideas, focal parts and the one waiver line are in
`../../reports/B-AXI-2_AXI_Burst_Math.md`. BEFORE and AFTER captures (390 and 1440, both themes) and the before |
after sheets are in `test-results/design-previews/batch-11/T3_Advanced--B-AXI-2_AXI_Burst_Math--index/`.

Every visual is one composition: at its new text sizes each one keeps every text at 11 px or more at 390 (G6: 0
samples under 11 px), so no phone copy was needed. The four figures sit in a `glass-liquid fig-panel` with the title
strip (their own `<title>`) and a stage, capped at 500 px (480 for the byte-lane figure, its old cap). The recap
picture has no panel (the recap card is the glass) and keeps its 280 px width. No figure had a visible title outside
its svg, so no sr-only copy was needed. Text order, every word, title, desc and aria-label are unchanged (G2 PASS on
each); text elements were made separate (out of their `<g>`), resized and moved, never split or merged.

## Figures (page order)

1. figure@191 (still figure@191) "The wrap window of a WRAP4 burst of 4-byte transfers from 0x1004".
   - Idea: the burst stays in its 16-byte window; the address that would reach the upper limit 0x1010 becomes the
     wrap boundary 0x1000.
   - Focal: the wrap arrow from N = 3 back to N = 4 (caption: "wraps to the wrap boundary when the next address
     would reach the upper limit"), in the tier colour, 2.5 wide, with a glow and a tier arrowhead; its sentence
     under it is set at 600.
   - Changed: the four word cells sit in a recessed well (the 16-byte window the last line names); N = 4 keeps amber
     (the drawing's own text says "Wrap_Boundary 0x1000 (amber)") as an amber body at rest with the amber outline;
     N = 1 to 3 lost their cyan (no word gives it a meaning) and are neutral glass; the dashed 0x1010 upper-limit
     line moved to x = 307, 5 units clear of the well; address labels moved up 6 units; 10-unit texts became 10.5.
   - Gate: PASS, 1 run. Attempts: 2 capture rounds (round 2: the well made 3 units taller so the arrowhead clears its
     border; the gate ran after that edit, and the final capture shows it).
   - Commit: 41b05a203.
2. figure@296 (now figure@315) "Byte lanes of an INCR burst of 4-byte transfers from 0x1003 on a 32-bit bus".
   - Idea: the unaligned first transfer uses lane 3 only (WSTRB 4'b1000); every later transfer uses all four lanes.
   - Focal: transfer 1's lane-3 cell (lesson: "only the first transfer's lanes differ"), cyan at full strength, 2.5
     outline, raised, with a glow; its row label and WSTRB value are set bold.
   - Changed: the 4 x 4 lane grid sits in a recessed well (the bus); used lanes are cyan (active) at rest with the
     cyan outline; the three empty cells keep their dash ("a dashed cell carries nothing") as hollow
     `stroke-fig-generic` 1.5 (they were `currentColor` at 0.4); header row moved up 2 units. Sizes unchanged.
   - Gate: PASS, 1 run. Attempts: 1 capture round.
   - Commit: 4d6d6c333.
3. figure@517 (now figure@594) "Three bursts near the 4KB boundary at 0x1000".
   - Idea: bursts 1 and 3 stay left of the 4KB fence; burst 2 carries four bytes past it.
   - Focal: the part of burst 2 past the fence (caption: "burst 2 carries four bytes past it"), rose (error) at full
     strength, kept dashed, 2 wide, raised, with a glow; "past the fence" set at 600.
   - Changed: bars and burst 3's cells 2 to 4 are neutral glass (their cyan had no stated meaning); cell 1 keeps
     amber (caption: "it starts at 0x0FFC (amber)"), at rest; the fence segments are drawn over the bars at 2.5 (in
     round 1 the bars' outlines covered them and the fence nearly vanished); the axis and ticks are
     `stroke-fig-generic`; "4KB boundary 0x1000" is centred over the fence and bold; every text went from 9 or 10
     to 11 units; rows moved to keep 4 units of clearance.
   - Gate: PASS, 1 run. Attempts: 2 capture rounds (round 2: fence drawn above the bars).
   - Commit: 82c20fbf9.
4. figure@625 (now figure@728) "Splitting a 100-byte write from 0x0FF3 at the 4KB boundary".
   - Idea: a write that would cross 4KB becomes two legal INCR bursts, A up to the boundary and B from it.
   - Focal: none; waiver line in the report (the caption reads A and B as equals, both legal).
   - Changed: A amber and B cyan kept (the caption names both), as bodies at rest with their outlines; the empty
     parts of the two partly filled slots are `stroke-fig-generic` outlines (were `currentColor` at 0.5); slots
     widened from 20 to 23 units so the row fills the stage; "A" and "B (11 transfers)" moved from on top of the
     slot borders (H1) to above the slots, each over a thin bracket (`fig-fx`); the address labels are now
     start-anchored at their slots' left edges (0x0FF0, 0x1000, 0x1050), which removes the overlap of 0x0FF0 and
     0x1000; texts 9 or 10 to 11 units; the fence is 2.5 wide and drawn over the slots.
   - Gate: PASS, 1 run (G17: 0 views, no focal part declared). Attempts: 2 capture rounds (round 2: wider slots).
   - Commit: 4f30e7838.
5. svg@690 (now svg@829), recap picture in "Aligned after the first transfer".
   - Idea: after the unaligned first transfer (lane 3 only, WSTRB 1000) every transfer is aligned and uses all lanes.
   - Focal: transfer 1's lane-3 cell, as in figure 2.
   - Changed: the same treatment as figure 2 (well, cyan at rest, dashed hollow empty cells, focal cell raised with a
     glow); WSTRB values went from 8 to 9 units (10.2 px at 390 before, 11.45 px now) and moved 6 units right to
     clear the well; rows moved down 2 units. No panel, no `data-recap-picture` (it fits 280 px).
   - Gate: PASS, 1 run. Attempts: 1 capture round.
   - Commit: 022005b85.

## Heights

Outer CSS px of the figure element with its caption, before -> after (from the capture records, same in both themes):

| Visual | 390 | 1440 |
|---|---|---|
| figure@191 | 260 -> 334 | 298 -> 347 |
| figure@296 -> @315 | 261 -> 335 | 280 -> 358 |
| figure@517 -> @594 | 329 -> 383 | 351 -> 379 |
| figure@625 -> @728 | 227 -> 302 | 265 -> 302 |
| svg@690 -> @829 | 153 -> 153 | 153 -> 153 |

- figures 517 and 625 had text under 11 px at 390 (9 units: 9.5 px; 10 units: 10.5 px); svg@690 had 10.2 px.
- figures 191 and 296 had no text under 11 px at 390 (11.2 and 12.3 px). Their growth, and all the growth at
  1440, comes from the panel and its title strip (two lines at 390), which is outside the letter of the height
  rule; it is the same panel the other jobs of this batch and of batch 10 used. No viewBox changed.

## Decisions a reviewer may overturn

- The focal mark of figure 191 (the wrap arrow) is in the tier colour, which in tier 3 is the violet that also
  means design; it is a labelled focal mark (section 14 allows it), but a neutral heavier arrow is possible.
- Cyan was kept on the used byte lanes (figure 296 and the recap) as "active"; the lesson calls them "Active Bytes"
  in its table, but no sentence names the colour. Cyan was dropped from the word cells of figure 191 and the bars
  of figure 517, where nothing gave it a meaning.
- Amber is kept in figures 191, 517 and 625 only because the drawing or caption names it ("Wrap_Boundary 0x1000
  (amber)", "0x0FFC (amber)", "Burst A (amber)"); in this lesson amber means those parts, not testbench.
- Figure 625 has no focal part; the boundary (the dashed fence) could be read as the point of the title ("at the
  4KB boundary").
- Figure 625: the address labels changed from centred to start-anchored at their slots; the brackets over A and B
  are new marks with no words.
- Figures 191 and 296: the panel adds height where no text was under 11 px (see Heights).
- The 4KB fence in figures 517 and 625 is `currentColor`, dashed, 2.5 wide (was 2): the strong neutral, as before.

## Unresolved

- G1 was not run (`--only` runs do not check it); no full lesson gate was run. The lesson's kit figures,
  `TimingDiagram` and interactives were not touched.
- The gate records of the five runs are `test-results/design-previews/codex/B-AXI-2_AXI_Burst_Math/B-AXI-2_AXI_Burst_Math.only-{3,4,8,10,11}.json` (the folder the gate chooses); they were not committed.

## Closing stage

Commit b61689b3d. Two figures changed, `figure@191` and `figure@594`. `figure@315` ends unchanged (see R3).
`figure@728` and `svg@829` were not changed.

- R10, `figure@191` (the review's finding 6). The window well is 9 units taller (height 53 to 62), so the focal
  arrowhead now sits inside the well. The boundary tick at x 307 runs to y 95 (was 86) and "0x1010" moves down to
  y 109 (was 98), below the well's corner. Measured on the page: the arrowhead's base is 5.3 px above the well's
  inner border at 390 and 7.4 px at 1440. "0x1010" is 5.4 px below the well at 390 and 8.1 px at 1440. On the
  capture the head clears the border at both widths, in both themes. The arrow itself is unchanged.
- R10, `figure@594` (finding 10). The fence keeps its three pieces. The label "4KB boundary 0x1000" moves from y 13
  to y 31, directly above the top piece on the same x (the centres match to 0.1 px). The top piece is now y 38 to
  56 (was 37 to 57). Row 1's text "1. INCR 0x0FF0, …" moves from y 30 to y 12, above the label, so nothing stands
  between the label and its piece. Gaps on the page: label to top piece 4.2 px at 390 and 5.9 px at 1440; row 1
  text to label 4.4 px and 6.9 px. Source order of the texts is unchanged.
  - Changed marker (recorded here as R10 asks): the 4KB fence was one dashed line through all three rows at base.
    It is now three dashed pieces, one per bar row (y 38–56, 79–99 and 121–158), so it no longer crosses the row
    texts. Its label stands above the top piece. Row 1's text now sits above the fence label rather than between
    the label and its bar.
- R3, `figure@315` (title strip wraps at 1440). At base the svg had `maxWidth: 480`; the panel now has
  `maxWidth: 480`. I tried the svg at its base cap (panel 498 px, svg 480 px). The text held 11 px at 390 (12.00 px
  min), but the strip still wrapped at 1440, now with a hyphen break ("… on a 32-" / "bit bus"), which is worse than
  the current "… on a" / "32-bit bus". I put the panel back to 480, so this figure is unchanged from the batch. The
  strip still ends on a two-word line at 1440. From the capture, it needs a panel of about 550 px to fit on one line,
  which is wider than any cap this figure had. This is left to the lead.
- R14: this lesson's waiver lines in `reports/B-AXI-2_AXI_Burst_Math.md` name their figures by title, not by
  tag@line. The edit changed no line count, and the ids from `figure-capture.cjs --list` are the same as before.
  No line needed correcting.
- Prose: `git diff 83974b99d..HEAD` of the lesson, with every `<figure>…</figure>` and every `<svg>…</svg>` blanked
  on both sides, is identical (checked with a script that compares the rest exactly). This stage's diff is 6 lines,
  all inside `figure@191`, `figure@594` and none outside.

What I looked at: `close/sheet--figure@191.png` and `close/sheet--figure@594.png` (390 and 1440, both themes) beside
the `after/` sheets, and the `figure@315` capture at the 498 px cap, which I deleted after putting the cap back.

Gate (`--base 83974b99d`, `--url http://127.0.0.1:3211`), after the last edit:

- `--only 'figure@191'`: PASS, every required gate passed (G2 0 differences; G5 44 texts min 11.74:1, 28 marks min
  4.65:1; G6 0 phone samples under 11 px; G7, G11 to G17 pass).
- `--only 'figure@594'`: PASS, every required gate passed (G2 0 differences; G5 52 texts min 11.43:1, 48 marks min
  4.65:1; G6 0 under 11 px; G7, G11 to G17 pass).
- Full lesson: FAIL, 1 of 17 gates failed.
  - G1 FAIL: "1 old — AxiMemoryMathVisualizer @143": another lane's interactive, not touched. Recorded and left.
  - G2 PASS (16 instances, 0 differences); G3 PASS; G4 PASS; G5 PASS (284 texts min 10.72:1, 288 marks min
    3.98:1, 0 below floor); G6 PASS ("recap pictures at 1280: 12 texts (min 11.41 px), 0 under 11 px"); G7 PASS;
    G8 PASS; G9 PASS (tsc 0, Vitest 0 of 15 files, ESLint 0/0); G10 PASS; G11 to G17 PASS.

### Closing review fixes

- Recap `svg@829` (the closing reviewer's fault, the same defect as R1 in B-AXI-1): its text fell under 11 px in
  the narrowest two-column card cell (9.94 px at 600, 10.43 px at 640). The drawing moved 22 units left into the
  empty gap after the address labels, the viewBox went from 220 x 120 to 198 x 122 and the cap from 280 to 252 px,
  so the picture keeps its old scale where the cell is wide (11.45 px, 252 x 155 px against 280 x 153 before). Text
  sizes, words and attributes are unchanged; only x positions, the viewBox and the cap changed. Not marked wide, so
  the card keeps its two columns.
- Measured (light, 390 to 1440 in 14 widths): smallest text 11.04 px at 600 (picture 243 px), 11.45 px at every
  other width. Address label to well border 4.7 px at 390; well border to WSTRB text 6 px. The well stands 4 units
  from the bottom edge and 6 or more from the top (focal) and left edges.
- Looked at: the whole recap card at 600, 768 and 1280 (light) and the picture at 390 and 1440 in both themes.
- Gate `--only 'svg@829'` (base 83974b99d, url 127.0.0.1:3211): PASS, every required gate passed (G2 0 differences;
  G5 48 texts min 13.55:1, 68 marks min 4.06:1; G6 recap pictures at 1280 min 11.45 px; G7, G11 to G17 pass).
- R14: no line count changed; the waiver lines name figures by title. Nothing to correct.
