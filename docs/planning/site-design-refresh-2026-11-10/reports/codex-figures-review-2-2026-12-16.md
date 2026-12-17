# Codex figures round 2: independent review (2026-12-16)

Three Opus reviewers, from Codex's committed captures and diffs on `codex/figures-2026-12-16` (no browser, no edits).

## FAULT · T2_Intermediate/I-SV-4B_Advanced_Temporal_Logic/multi-clocking · figure@1350

**What.** The numbered code listing (a_pulse_crosses: assert property ( ... );) is a code panel, but it is drawn on the figure glass (glass-liquid fig-panel, fig-stage tier field and a fig-well rect). In light mode it renders as dark text on a near-white panel, and in dark mode the code sits on the tier gradient (the violet wash at the bottom right). This breaks DESIGN.md section 3 ('Code panels stay dark in both modes') and section 2 item 4 (no glass or gradient under code). The old figure was light too, but the redraw was the place to fix it.

**Fix.** In multi-clocking.mdx at line 1350, put the drawing on the dark code screen in both modes, the same way CodeBlockFrame does. Replace the wrapper div className 'glass-liquid fig-panel' with 'overflow-hidden rounded-xl border border-code-border bg-code-surface text-code-foreground'. Drop the fig-stage tier field, or give the stage bg-code-surface. Remove the rect className 'fig-well' (or fill it with hsl(var(--code-surface))). Draw the row rules with stroke hsl(var(--code-border)) instead of stroke-fig-generic. Set the code text group fill to currentColor (the code foreground). Give the six badges fill hsl(var(--code-surface)) and stroke hsl(var(--code-muted)), and remove the fig-grad-quiet body and rim gradients from them, so nothing glassy sits under the code. Keep every word, the viewBox and the badge positions as they are.

**Evidence.** test-results/design-previews/codex/I-SV-4B_Advanced_Temporal_Logic--multi-clocking/draw/17/compare--figure@1350--light.png (after, all widths: light panel with dark code); compare--figure@1350--dark.png (gradient field under the code). The source at multi-clocking.mdx:1350-1352 uses glass-liquid fig-panel and fig-stage, and rect fig-well. DESIGN.md line 53.

## MINOR · T2_Intermediate/I-SV-4B_Advanced_Temporal_Logic/multi-clocking · figure@677

**What.** The lane names '.triggered' and '.matched' and the note 'held to dst_clk 60' are drawn in cyan text. A hue in a drawing must mean a role, a state or the ramp (DESIGN.md section 14 rule 1), and lane names carry none. The cyan also competes with the named focal part, the 60 ns dst_clk tick, so that tick is no longer the only lit part.

**Fix.** Set the text fill of the '.triggered' and '.matched' lane labels and of 'held to dst_clk 60' to the neutral foreground, as the 'src_clk' and 'dst_clk' labels already are. Keep cyan only on the .triggered tick, the .matched box and the 60 ns dst_clk tick with its dot and guide.

**Evidence.** draw/10/compare--figure@677--dark.png and figure@677--390-light--default.png: the lane labels are cyan while src_clk and dst_clk are neutral.

## MINOR · T2_Intermediate/I-SV-4B_Advanced_Temporal_Logic/multi-clocking · figure@505

**What.** The 'held at 0' label sits about halfway between the low segment of dst_rst_n and the dst_pulse line (at 768: rst low y 704, label 724, pulse 742). It can be read as describing dst_rst_n. The old figure set it closer to dst_pulse.

**Fix.** Move the 'held at 0' text down so that it sits just above the dst_pulse line, about 6 to 8 viewBox units above it, and well clear of the dst_rst_n low level. Alternatively, put it to the right of the dst_pulse line's end at the same y as the line.

**Evidence.** draw/8/compare--figure@505--dark.png (768 and 1440 after) and figure@505--390-light--default.png.

## MINOR · T2_Intermediate/I-SV-1_OOP/constructors · figure@1038

**What.** The legend lost its line samples. The old legend drew a dashed white arrow for 'super.new calls go down first' and a cyan dashed arrow for 'work runs back up, root first'. The new legend shows only a single ↓ and ↑ glyph, so the dash of the two drawn lines can no longer be looked up. DESIGN.md section 13 Legend asks for a line sample with the edge's dash, colour and arrowhead.

**Fix.** Replace the two arrow glyphs in the legend rows with short horizontal line samples (about 18 units long). Draw them with the same stroke, dasharray and arrowhead as the figure's down line (neutral, dashed) and up line (cyan, dashed). Keep the text unchanged.

**Evidence.** draw/5/compare--figure@1038--dark.png: in the before, the legend shows '- ->' and '— >' samples. In the after, it shows only '↓' and '↑'.

## MINOR · T2_Intermediate/I-SV-1_OOP/constructors · figure@21

**What.** At 390 px the side labels are split into separately placed words that leave double gaps ('calls go  down first', 'back up,  root first'). They read as broken lines.

**Fix.** In the phone layout of figure@21, set each of these phrases as one text run (or tspans with no fixed x per word) so the words space normally: 'calls go down first' and 'back up, root first'.

**Evidence.** draw/1/figure@21--390-light--default.png, the top row of the drawing.

## MINOR · T2_Intermediate/I-SV-4B_Advanced_Temporal_Logic/local-variables · svg@633

**What.** The drawing has almost no inner margin. The 'attempt A1' and 'attempt A2' boxes and the step table sit about 4 px from the figure's left and right edges at every width, which reads as cramped beside the other recap figures.

**Fix.** Widen the viewBox by about 12 units on each side (or translate the content by +12 and add 24 to the width), so that every box keeps at least 8 px of clear space to the frame. Keep every word and the relative layout.

**Evidence.** draw/5/compare--svg@633--dark.png and compare--svg@633--light.png (the after column at all widths).

## MINOR · T2_Intermediate/I-SV-1_OOP/parameterized-classes · figure@295

**What.** In the struck-through byte boxes, the diagonal strike line runs through the digits ('/68', '/65', '/6c', and the '00' and '01' boxes). This makes the dropped byte values harder to read at 390 px. They are the values the caption asks the learner to compare.

**Fix.** Shorten each strike line so that it runs from corner to corner but stops before the text band. Alternatively, draw it at lower opacity under the text, with the text drawn after the line on a small card-coloured backing.

**Evidence.** draw/2/figure@295--390-light--default.png, the first three boxes of each row.

## MINOR · T2_Intermediate/I-SV-4B_Advanced_Temporal_Logic/multi-clocking · figure@148

**What.** The header labels moved away from what they label. 'A, B: a sampled 1' now sits at the far left, beside the A badge but not above A and B. '60 ns: same time slot' sits to the right of the B column. At 390 px the reader must work out which badge each one refers to. In the old figure, '60 ns: same time slot' sat directly over the 60 ns column.

**Fix.** Put '60 ns: same time slot' centred above the highlighted 60 ns column, above the B badge, as in the old figure. Put 'A, B: a sampled 1' as a header row above or between the A and B badges, or move it into the legend strip.

**Evidence.** draw/4/compare--figure@148--dark.png (before and after, 390 and 1440) and figure@148--390-light--default.png.

### Passed

- multi-clocking figure@41
- multi-clocking figure@148 (truth correct; one minor layout note above)
- multi-clocking figure@263
- multi-clocking figure@394
- multi-clocking figure@505 (truth correct: reset falls at 62 ns, rises at 100 ns, ticks align; one minor label note)
- multi-clocking figure@677 (truth correct per §16.13.6; one minor hue note)
- multi-clocking figure@969 (all edges, dst_sync transitions and markers checked against the caption)
- multi-clocking figure@1159
- multi-clocking figure@1239 (reset 95-100 ns, dst_sync and dst_pulse transitions checked)
- local-variables figure@17
- local-variables figure@397
- local-variables svg@633 (one minor margin note)
- parameterized-classes figure@82
- parameterized-classes figure@295 (300 = 32'h0000_012c keeps 8'h2c, 'hello' keeps 8'h6f; one minor note)
- parameterized-classes svg@845
- constructors figure@21 (order 1-6 and the virtual-call hazard correct per §8.7 and §8.17; one minor spacing note)
- constructors figure@344
- constructors figure@727
- constructors figure@1038 (one minor legend note)

Not covered: I looked at the before/after compare sheets for all 20 figures in dark mode. Light mode got the full compare sheet for figures @41, @969, @1350, svg@633 and svg@845, and only the 390 capture for @148, @295, @344, @505, @677, @727, @1239 and @21. That leaves 7 figures with no light-mode look at all: @263, @394, @1159, @17, @397, @82 and @1038. For those I relied on the gate's contrast pass. I read the lesson MDX source only for figure@1350. For the other figures I checked the drawing against the caption and the surrounding text visible in the captures, not against the full lesson prose. The driver's summary rows were read for all 20 figures. No gates were run and no browser was started.

## FAULT · T2_Intermediate/I-SV-2B_Advanced_Constrained_Randomization/advanced-constraints · figure@687 (guard ladder), phone composition (the second svg, viewBox 0 0 360 277, sm:hidden)

**What.** At 390 px the rung 3 labels "else any RANDOM → RANDOM" (text x=86 and x=274, y=109) fill their half-rungs. The left label's first letter and the right label's last letter touch the rung outlines, with about 1 css px of clearance. DESIGN.md requires labels not to touch at 390. The driver's own note flags this row as dense.

**Fix.** Only in the phone svg: widen the rung halves. Move each rung's outer edge out to x=4 and x=356, and bring each half's inner edge 3 units closer to the number circle (circle r=9 stays at cx=180). Re-centre the two labels on the new halves so each keeps at least 5 units of clearance on both sides. Change no words or font size: the text is already at the 11 px floor. If 5 units still do not fit, break both rung-3 labels into two lines ("else any RANDOM" / "→ RANDOM"), make rung 3 12 units taller, and shift the rows below it down.

**Evidence.** test-results/design-previews/codex/I-SV-2B_Advanced_Constrained_Randomization--advanced-constraints/draw/7/figure@687--390-dark--default.png: cropped rows 1 to 4 show both RANDOM labels touching the rung borders. The compare sheet draw/7/compare--figure@687--dark.png shows the same at 390. At 768 px and wider the desktop svg has room.

## FAULT · T2_Intermediate/I-SV-2B_Advanced_Constrained_Randomization/index · svg@494 (recap grid of the eight (en, v) pairs)

**What.** In the en = 1 row, the two "✕ illegal" labels (lines 559 and 560, x=233 and x=305, fontSize capped at 14.8 units) are as wide as their 61 to 64 unit dashed cells. At 1280 px the recap card is only about 279 css px wide: the ✕ touches the left dashed border and the final l touches the right one. At 390 px the clearance is about 2 px. The font cannot shrink, because at 1280 the 14.8 units are already about 12 css px, close to the 11 px floor.

**Fix.** Widen the cells and leave the font alone. In the 345-unit viewBox use four columns of width 68 with 4-unit gaps at x=52, 124, 196 and 268 (centres 86, 158, 230 and 302). Apply this to every rect layer (the backgrounds at y=31/79, the bodies at y=28 and the inner rims at x+1.5), the v = 0..3 header texts, the cell labels (✓ 1/6 and ✕ illegal), and the bracket under the two en = 1 legal cells, now spanning x=52 to 192 with its tick at 122. The grid ends at x=336, inside the viewBox. That leaves each "✕ illegal" at least 3 to 4 units of clearance at 1280.

**Evidence.** test-results/design-previews/codex/I-SV-2B_Advanced_Constrained_Randomization/draw/5/svg@494--1280-dark--default.png: "✕ illegal" touches both dashed borders in both en = 1 cells. compare--svg@494--light.png shows the same at 1280 in light, and a tight fit at 390.

## MINOR · T2_Intermediate/I-SV-2B_Advanced_Constrained_Randomization/advanced-constraints · figure@450 (unique {x, y} 8x8 grid)

**What.** The y-axis title "y" now sits about 4 units left of the row label "4" (and "3"), so on phones and at 1440 it reads as "y 4". In the old figure it was clearly apart, in the far-left gutter.

**Fix.** Move the y-axis title text 10 to 12 units further left, or put it above the row labels like the x title. Change nothing else.

**Evidence.** draw/3/compare--figure@450--dark.png and --light.png, at 390 and 1440 after.

## MINOR · T2_Intermediate/I-SV-2B_Advanced_Constrained_Randomization/advanced-constraints · svg@1055 (recap: gather, settled first, joint solve)

**What.** The driver names the dead-end warning in step ② as the focal part. The "✕ no solution: returns 0" pill below has the same full-strength filled rose body and heavy outline, so two rose marks compete. DESIGN.md §14.1 says the other parts rest at 40%. A state part may be lit, but the caption names one focal part.

**Fix.** Draw the "✕ no solution: returns 0" pill with fig-grad-rest (40%) and a normal 1.5 px outline. Keep its rose hue, because it is an error state, but give it no glow. The dead-end warning keeps full strength and the one glow.

**Evidence.** draw/9/compare--svg@1055--dark.png: at 390 and 1440 the dead-end bar and the returns-0 pill are equally heavy.

### Passed

- I-SV-2A constraint-blocks figure@17 (road-sign analogy): passes in both themes; nothing lost
- I-SV-2A constraint-blocks figure@194 (c_lt legal triangle): 32,640, 255/155/55 partners and P values all correct; columns drawn to scale; both themes pass
- I-SV-2A constraint-blocks figure@457 (soft priority ladder): order per §18.5.13.1 correct; rungs use ramp-5 to ramp-2 top-down; both themes pass
- I-SV-2A constraint-blocks svg@679 (recap): passes; the ramp rungs and the rose ✕ both carry labels
- I-SV-2B solver-debug figure@23 (four calendars): passes
- I-SV-2B solver-debug figure@342 (delay < 10 on int): 2,147,483,658 and about 5 in a billion correct; bar to scale; passes
- I-SV-2B solver-debug figure@699 (seed shift on an added new): the connector curves map b and c to their new positions correctly; passes
- I-SV-2B solver-debug figure@842 (suspect set recap): the minimal conflicting set is correct; c_buffer is the focal part; passes
- I-SV-2B solver-debug figure@1092 (triage flow): step 3 is the focal part; the never-fails to every-call join is kept; passes
- I-SV-2B advanced-constraints figure@109 (16 of 272): segment about 16/272 to scale; passes (dark checked)
- I-SV-2B advanced-constraints figure@450 (unique diagonal): correct; passes apart from the minor y-label note
- I-SV-2B advanced-constraints figure@550 (pigeonhole v[4]): passes (dark checked)
- I-SV-2B advanced-constraints svg@1055: correct; passes apart from the minor focal note
- I-SV-2B advanced-constraints figure@1633 (INCR/FIXED/WRAP): segments measured 70.7/18.8/10.6%; passes in both themes
- I-SV-2B index figure@20 (referee and three chapters): passes in both themes
- I-SV-2B index figure@184 (eight (en, v) pairs under the inline v==3): every cell's verdict checked against c_low and the inline constraint; passes (dark checked)
- I-SV-2B index figure@761 (kind x n_opt grids): counts 13/7/4 and ACK at n_opt=1 match the old figure; passes in both themes
- I-SV-2B index svg@1054 (size-first len 10 failure): passes (dark checked)
- I-SV-2B index figure@1358 (13 legal (mode, n_blk) pairs, 5 dead ends): counts correct; passes in both themes

Not covered: I judged each figure from the driver's latest compare sheets, which show 390, 768, 1280 and 1440 px for each theme. I did not open the light-theme sheets for figure@109, figure@550, figure@687, svg@1055 (advanced-constraints), figure@184 and svg@1054 (index); for these I relied on the contrast gate. I did not read the lesson MDX prose around each figure, only the captions shown in the captures and the svg@679 recap context. I did not check that the cited IEEE 1800-2023 section numbers are correct, since they are unchanged lesson words. I did not verify how the ordered-bar blue in svg@679 is coloured (which token or class), beyond the gate's pass. The fig-titlebar strips were confirmed for figure@17 only, where the strip carries the figure's own <title> as DESIGN.md §14 allows, and assumed for the rest.

## MINOR · T2_Intermediate/I-UVM-3B_Advanced_Sequencing_and_Layering/sequencer-driver-handshake · figure@236 (commit e4280257)

**What.** The rose cross that says 'the way in is shut' now sits over response 10 alone. The old figure put it on a short stem at x=286, midway between 9 and 10, so it covered both. The aria-label and the caption say that both 9 and 10 are dropped, and the driver's own note asks whether the pair reads as rejected. At 390 px and at 1440 px, in both themes, a reader can take the cross to mean that only the tenth response is refused.

**Fix.** In the focal group (data-fig-focus="dropped-responses"), change the cross path from `d="M303 97l9 9m0-9-9 9"` to `d="M280 97l9 9m0-9-9 9"`. That centres it at x=284.5, on the gap between box 9 (centre 261.5) and box 10 (centre 307.5), as before. You can also add a stem `<path d="M284.5 108V100" className="stroke-fig-rose" strokeWidth="2" strokeLinecap="round" fill="none" />` so the cross reads as blocking the entry path at the newest end. Change no words.

**Evidence.** test-results/design-previews/codex/I-UVM-3B_Advanced_Sequencing_and_Layering--sequencer-driver-handshake/draw/1/compare--figure@236--dark.png and figure@236--390-light--default.png: the cross is directly above '10'. The before capture (git show e4280257, removed lines 35-37) had a stem at x=286 from y=92 to 82 and the cross centred at x=286.

## MINOR · T2_Intermediate/I-SV-3B_Advanced_Functional_Coverage/closure-workflow · svg@523 (commit ec121ca0)

**What.** At 1280 px, the narrowest rendered layout, row 4 ('under-stimulated → fix p = 0, or budget + steer') ends about 1 to 2 viewBox units inside the right border of the action table. The word 'steer' all but touches the outline. The 'classify hole' pill also sits flush with the right edge of the drawing. Nothing is clipped, but the label does not clear the border.

**Fix.** Give the four row labels room. Either move the row text x (and the numbered badge circles) 6 units to the left by narrowing the badge column from its current width, or set the row text group's font to 0.95em while keeping the title row size. Then check that row 4 has at least 6 units of clearance from the table's right stroke at 1280 px. Change no words and keep the viewBox.

**Evidence.** test-results/design-previews/codex/I-SV-3B_Advanced_Functional_Coverage--closure-workflow/draw/5/svg@523--1280-light--default.png: 'steer' ends at about x=541 against the border at about x=547 in a 558 px capture. The same tightness shows in compare--svg@523--dark.png at 1280.

### Passed

- I-SV-3B_Advanced_Functional_Coverage/index figure@91 (Evidence quadrant focal; all four quadrants keep their glyph and label)
- I-SV-3B_Advanced_Functional_Coverage/index figure@269 (checked: 24% at 500, 57% at 1,500, 95% at about 5,370 for p=1/1792, and 95% after about 83 for p=1/28 all plot correctly)
- I-SV-3B_Advanced_Functional_Coverage/index svg@406 (the overlap is the only lit part)
- I-SV-3B_Advanced_Functional_Coverage/closure-workflow figure@60 (ADD x 8'h00 cell focal)
- I-SV-3B_Advanced_Functional_Coverage/closure-workflow figure@338 (1-e^-x points at 1/p to 4.6/p land at 63.2/86.5/95/99%; the four markers use ramp-2 to ramp-5, which is ordered and labelled; the p=0 baseline is the tier focal)
- I-SV-3B_Advanced_Functional_Coverage/closure-workflow figure@835 (each of the 42 hit/empty cells matches the before figure: 8/14, 7/14, 14/14; empty +BUGGY DIV row is the focal)
- I-UVM-3B_Advanced_Sequencing_and_Layering/sequencer-driver-handshake figure@432 (yes and no branches, three silent cases fed from the right rail, every branch ends in the fix; same as before)
- I-UVM-3B_Advanced_Sequencing_and_Layering/sequencer-driver-handshake svg@1110 (ROUTE focal; tight but readable at 1280)
- I-SV-5_Synchronization_and_IPC/semaphores figure@41 (A holds the only key, FIFO B then C, next key goes to B)
- I-SV-5_Synchronization_and_IPC/semaphores figure@500 (new(2): W0 holds 1 and 1 is free; both outcomes equal)
- I-SV-5_Synchronization_and_IPC/semaphores svg@719 (both exits converge on put(1); error path in rose)
- I-SV-5_Synchronization_and_IPC/semaphores figure@1152 (wait/held arrow directions in leaked key and lock-order loop match the before figure; W0 and W1 overlap under new(2) and F waits)
- E-AI-1_AI_Driven_Verification/index figure@71 (p=0 bin is the tier focal; the deep-state ramp is ordered and labelled)
- E-AI-1_AI_Driven_Verification/index figure@454 (68.8/225.8/518.7 against 50/90/100 plot correctly; ratios 1.38/2.51/5.19)
- E-AI-1_AI_Driven_Verification/index svg@680 (entry gate is the tier focal; data-recap-picture="wide" is the existing recap mechanism)
- E-AI-1_AI_Driven_Verification/index figure@1068 (runs aligned in columns between buckets and clusters, so the A split and the B/C merge are visible; arrow focal)
- I-SV-3A_Functional_Coverage_Fundamentals/coverage-options figure@412 (one hit scale shared by both charts, 22 units per hit; at_least 1 and 3 lines at the right heights; covered/hole states preserved)
- I-UVM-2B_TLM_Connections/index svg@1049 (port -> export -> imp, caller toward implementer, as UVM connect() requires)
- I-UVM-3A_Fundamentals/index svg@651 (steps 1-9 in the correct UVM handshake order and direction; SEQ waits 2-3 and 5-9; DRV waits 1-6; item_done releases finish_item)

Not covered: I checked light theme only for figure@91, figure@269, figure@338, figure@71, figure@236 (390), svg@523 (1280), figure@1068 (390) and svg@651 (390). For the other figures I judged light theme from the gate's contrast pass, not by eye. I looked at intermediate widths (768, 1280) only where the compare sheets showed them. I did not read the lesson MDX around every figure: I matched figures against their captions as rendered in the compare sheets, plus the I-UVM-3B text around figure@236 and svg@1110. I did not separately confirm that the four fuchsia ramp steps in figure@338 and figure@454 are at least 1.15:1 apart; they look close at 390 px. I re-ran no gates.
