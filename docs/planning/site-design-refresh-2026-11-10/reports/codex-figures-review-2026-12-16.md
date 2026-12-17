# Codex figures round 1: independent review (2026-12-16)

Three Opus reviewers, from Codex's committed captures and diffs on `codex/figures-2026-12-16` (no browser, no edits). Faults must be fixed before release; minors are fixed in the same pass where cheap.

## MINOR · T1_Foundational/F2D_Reusable_Code_and_Parallelism/index · figure@1054

**What.** The parts that should be at rest draw more attention than the focal part. The focal part is the three indigo loaded cells ([0], [1], [8]), which the caption names as "Solid cells hold the numbers from the file". The 13 unreached cells each carry two solid rose stripe blocks (pattern f2d-hatch-x, stroke-fig-rose at strokeWidth 1.8), and that rose mass is the loudest thing in the figure in both themes, most of all in dark. The stripes now cover only the left and right 10 units of each cell, so they read as edge bars more than as the hatch the caption names. At 390 the stripes come close to the 8'hxx labels. Rose for X matches DESIGN.md section 3, so the drawing is true; it fails only the rule that the rest stays at rest.

**Fix.** In index.mdx, in the pattern id="f2d-hatch-x" (about line 1072), change the stripe from strokeWidth="1.8" to strokeWidth="1.2" and add strokeOpacity="0.55". Then choose one of two options. (a) Keep the side-band paths in <g fill="url(#f2d-hatch-x)"> and narrow each band from 10 to 7 units, for example d="M4 4 H11 V30 H4 Z M67 4 H74 V30 H67 Z", which gives more room around the labels. (b) Hatch the whole cell behind a card-coloured label plate. Keep the indigo focal group at strokeWidth 2.5.

**Evidence.** draw/11/compare--figure@1054--dark.png and compare--figure@1054--light.png (after, at 390 and 1440 px); index.mdx lines 1072-1074 (the hatch pattern) and 1157 onward (the side-band paths).

## MINOR · T1_Foundational/F2D_Reusable_Code_and_Parallelism/index · svg@500

**What.** The Active rung competes with the focal NBA rung. Both rungs draw in cyan with a cyan-body gradient and a cyan stroke (Active at 1.5, NBA at 2.5). In dark at 390 and 1440 the two rungs look almost equal, so "q becomes 5" does not stand out as the single focal part. The region order (Active, then NBA, then Postponed) and every label are correct.

**Fix.** On index.mdx line 535, change the Active rect to a neutral at-rest look: className="stroke-fig-generic" (in place of stroke-fig-cyan), keeping strokeWidth 1.5. Give linearGradient id="f2d-slot-active" (line 502) className="text-fig-slate-body fig-grad-rest". Keep cyan only on the NBA rect (line 536) and its diamond marker. The filled dot that marks Active on the ladder can stay neutral.

**Evidence.** draw/5/compare--svg@500--dark.png (after, at 390 and 1440 px); index.mdx lines 502 and 535-536.

## MINOR · T1_Foundational/F2D_Reusable_Code_and_Parallelism/index · figure@2276

**What.** The 'Dumping active' box (x=3, y=25) draws with a cyan stroke and the cyan active gradient. In dark at 390 it looks nearly as bright as the focal 'Dumping resumed / failure window' box, so two cyan boxes compete. The caption and aria-label name only the resumed window as the focal part. The facts are correct: $dumpoff writes x as a checkpoint and pauses, and $dumpon writes current values and resumes (§21.7.1.3).

**Fix.** In index.mdx, in the rect at about line 2307 (x="3" y="25" width="97" ... className="stroke-fig-cyan" strokeWidth="1.5"), change className to "stroke-fig-generic". Change the f2d-dump-active gradient to the quiet neutral (fig-grad-quiet, or text-fig-slate-body fig-grad-rest). Keep the cyan stroke, glow and 2.5 width only on data-fig-focus="resumed-failure-window".

**Evidence.** draw/21/figure@2276--390-dark--default.png and draw/21/compare--figure@2276--light.png; index.mdx lines 2301-2336.

## MINOR · T1_Foundational/F2D_Reusable_Code_and_Parallelism/index · svg@1332

**What.** The rose prefix mark under 'V' in '+VECTORS' is placed from a fixed 0.6em monospace advance (rect x="-8.1em" width="0.6em" inside a text-anchor middle group). In the 390 dark capture it sits slightly left of the V and starts in the gap after the '+', so its tie to the V is weak. If the font metrics differ, it could end up under the '+'.

**Fix.** Replace the positioned rect, <rect x="-8.1em" y="21" width="0.6em" height="2.5" .../>, with a mark tied to the glyph. Split the command text into tspans with no change to the words: <text ...>sim +<tspan className="fill-fig-rose-text" textDecoration="underline">V</tspan>ECTORS=vectors_bad.txt +VERBOSE</text>. The figure gate's word check must still read the same string. If tspans are not allowed, shift the rect to x="-8.05em" and widen it to width="0.55em" so it sits centred under the V.

**Evidence.** Cropped from draw/12/svg@1332--390-dark--default.png: the underline spans the + to V gap. index.mdx about line 1354.

### Passed

- svg@222 (static versus automatic storage cells: true; the kept cell is the focal part; both themes and 390 px fine)
- figure@342 ($monitor watch-list replacement at 40 ns: true; the focal header is clear; the caption now sits beside the figure at 768 px and wider; nothing taught before is lost)
- svg@615 (severity tasks: $fatal calls $finish, which runs final blocks; n_fail++ is the focal part; fine in both themes)
- figure@713 ($time/$realtime/%t/$timeformat chain: 12000 ps, 12400 ps and 12 ns all correct; $realtime is the focal part; legible at 390 px)
- svg@956 ($fopen returns 0 and $fscanf returns -1 at EOF or 0..N-1 on bad data: correct; ✓/✕ glyphs back up the colour)
- svg@1332: drawing is true; only the minor underline placement above
- figure@1389 ($random % 10 gives -9..+9 and $urandom_range(9) gives 0..9: correct; the negative range is the focal part)
- figure@1949 (verdict pipeline: four checks, any 'no' goes to FAIL, all 'yes' go to PASS: correct and clear in both themes)
- figure@2078 (fd bit 31 = 1 with STDIN/STDOUT/STDERR at 8000_000x, mcd bit 31 = 0 with bit 0 as STDOUT: correct; slate 0 and cyan 1 encode the bits correctly)
- figure@2191 (hierarchical seeding §18.14.1-2: the A/B pair visibly shifts one column right when N is inserted first; no labels touching at 390 px)

Not covered: I did not review figure@2749 (the 9-picture recall grid). It is stuck and not redrawn; G2 fails on the nine aria-hidden SVGs, which the driver puts down to the gate, not the drawing. For each redrawn figure I read the light compare sheet, which shows before and after at all four widths. I read the dark compare sheet or the 390 px dark capture for 222, 342, 500, 615, 713, 956, 1054, 1332, 1389, 1949, 2078, 2191 and 2276. I did not open each 1280 and 768 px single capture beyond what the compare sheets show. Following the brief, I did not re-run gates or start browsers. For truth I relied on the figure labels and aria-labels, which are unchanged from base, and spot-checked them against IEEE 1800-2023 semantics. I did not read the full lesson prose around every figure.

## FAULT · T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc · figure@45 (commit e44fb62d)

**What.** The inner heading 'Polling versus event wake-up' now has a solid line sample before it and a dotted one after it. The driver's note says the heading 'doubles as a line-style key'. But neither sample has a term of its own: one heading sits between two line styles, so the key labels nothing. The dotted sample also looks like the dotted 20.5 ns marker. DESIGN.md section 14 says every colour or line sample needs a legend chip or a direct label, and a key goes in a fig-legend strip under the stage, never inside the drawing. Everything else is correct: poll ticks at 18/19/20/21 ns read flag 0, 0, 0, 1; the flag is set at 20.5 ns; the +0.5 ns bracket runs from 20.5 to 21 ns; the event wakes at 20.5 ns.

**Fix.** In ipc.mdx, figure@45, delete the group `<g className="stroke-fig-generic" strokeWidth="1.5"><line x1="0.6em" y1="9" x2="2.5em" y2="9" /><line x1="17em" y1="9" x2="19em" y2="9" strokeDasharray="2 4" /></g>`. Then change the heading `<text x="3.1em" y="9" ...>Polling versus event wake-up</text>` to x="0.6em" so it starts at the drawing's left margin. No words change.

**Evidence.** test-results/design-previews/codex/F2D_Reusable_Code_and_Parallelism--ipc/draw/2/compare--figure@45--{dark,light}.png and figure@45--390-light--default.png: the line samples flank the heading at every width. The source shows the two key lines at y=9.

## MINOR · T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc · svg@531 (commit 156e5bda)

**What.** The caption names the focal part as the full two-slot mailbox, but the two slot bodies are drawn as quiet neutral glass. They do not match the filled 'Full (2 msgs)' swatches in the key (fig-solid fill-fig-generic) in either theme, so the drawing does not show the full state that the key and aria-label describe. The small amber bar at the mailbox entrance (x=94, the blocked put()) has no label or key entry. FIFO order is right: slot 1, the oldest, sits next to the consumer.

**Fix.** Fill the two slot rects (x=105 and x=173, y=32, 62x40) with the same paint as the Full swatches: add a `fig-solid fill-fig-generic` underlay at fillOpacity 0.35, or give the swatches the slots' body gradient. Either way, the slots and the 'Full' swatch should look alike. The entrance bar may stay: the 'put() blocks' line explains it.

**Evidence.** draw/7/compare--svg@531--{dark,light}.png: the slots are grey cards and the Full swatches are solid squares of a different value. Source lines 35-36 and 53-56 of the svg@531 block.

## MINOR · T1_Foundational/F2D_Reusable_Code_and_Parallelism/tasks-functions · figure@1096 (commit 018f6298)

**What.** The rose focal chip '✕ ref: orphaned old [0]' sits right under the 'After: dyn_arr = new[8]' box, with the same left and right edges, and only a few units below the new array's cells. A reader can take it as an element of the new storage, which is the opposite of the point (the ref still points at the old, orphaned element). The old figure had the same placement, so nothing was lost, but the redraw was a chance to fix it.

**Fix.** Detach the orphan chip from the After column: inset it 10 viewBox units on each side of the After box, and leave at least 8 units of clear space between the bottom of the After box's cell row and the top of the chip. Keep the solid connector from the 'ref: bound to element' chip. No words change.

**Evidence.** draw/5/compare--figure@1096--{dark,light}.png: at 390 and 1440 the orphan chip spans the same x-range as the new-storage box and almost touches it.

## MINOR · T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc · svg@264 (commit 8e2696b5) and svg@377 (commit 7310349d)

**What.** Both drawings run to within 2-3 viewBox units of the 340-unit edges: in svg@264 the boxes run from x=3 to x=337, and in svg@377 the wait-queue frame reaches the right edge. At 1280 px, where the recap column is narrowest, the outer boxes almost touch the panel's edge, and in svg@264 the three outcome cards nearly touch each other. Nothing is clipped, and the content is correct: the early waiter wakes at 10 ns, wait(done.triggered) passes in the same slot, @(done) at 20 ns misses, and the key goes to B, the oldest FIFO waiter.

**Fix.** svg@264: narrow the three cards by 2 units each (x 5..105, 115..248, 258..335) and move their shadow and rim rects to match. svg@377: pull the wait-queue frame in so it ends at x<=334.

**Evidence.** draw/4/compare--svg@264--*.png and draw/5/compare--svg@377--*.png, 1280 px row.

### Passed

- T1_Foundational/F2D_Reusable_Code_and_Parallelism/tasks-functions svg@192: the task waits 20 to 35 ns and the function's value is ready at 35 ns in zero time. Focal is the 35 ns line. Both themes are fine and nothing is clipped at 390.
- T1_Foundational/F2D_Reusable_Code_and_Parallelism/tasks-functions svg@797: the 2x2 task/function by static/automatic table is right (ref and const ref are illegal in static subroutines). Focal is the Automatic column. Both themes are fine.
- T1_Foundational/F2D_Reusable_Code_and_Parallelism/tasks-functions figure@1096: passes, with the minor placement note above.
- T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc svg@264: passes, with the minor edge note above.
- T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc svg@377: passes, with the minor edge note above. B, the focal part, is drawn in the tier colour and carries its own label, as section 14 allows.
- T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc svg@531: the truth is right; one minor note above.
- T1_Foundational/F2E_First_Self_Checking_Testbench/index figure@386: 9'd10 = 0_0000_1010 is right. In the 101x row, bits [8:1] match, so != gives x and the false pass is shown. In the 1_0000_101x row, bit 8 differs (shown in rose). The cyan 1s, rose X hatch and teal dashed expected row follow the section 13 encodings.
- T1_Foundational/F2E_First_Self_Checking_Testbench/index figure@576: 100+27 = 0_0111_1111 and 255+1 = 1_0000_0000 are right. The carry 1 is the focal part, in cyan. The low bytes are drawn in indigo as multi-bit values.
- T1_Foundational/F2E_First_Self_Checking_Testbench/index svg@835: send() feeds both the DUT and model->exp_q, which meet at the sum !== e.sum checker (the focal part, with a heavier stroke and glow). The amber on send() and on the checker is the testbench role. Data lines are indigo.
- T1_Foundational/F2C_Procedural_Code_and_Flow_Control/flow-control svg@243: the case, unique, unique0 and priority behaviour for none, one and two-or-more matches is right. The four rose report cells are the focal set.
- T1_Foundational/F2C_Procedural_Code_and_Flow_Control/flow-control svg@580: every x/z row is right (repeat(x) gives zero passes; casex skips x so 2'b01 runs; in case inside, x meets a fixed bit; unique case reports). Focal is the a ? 1 : 0 row in rose, for X.
- T4_Expert/E-RISCV-1_RISC_V_Verification_Methodology/index figure@697: the BMC horizon is right. The depth N marker is the focal part, drawn in the tier 4 colour with its own label. Labels at 390 are legible and do not touch.

Not covered: For each figure I looked at the before|after compare sheets of the last round, which hold all four widths, in both themes. I opened single 390 captures only for figure@697, figure@45 and figure@386. I did not open the per-figure contact sheets or the earlier rounds. For truth, I read the MDX around tasks-functions svg@192, svg@797 and figure@1096, and the figure@45 source diff. I grepped the svg@835, svg@264, svg@377 and svg@531 sources. I did not read the prose around the F2C, F2E or E-RISCV figures: those I judged from each figure's own caption, aria text and the SystemVerilog semantics. I did not re-check the 'no visible word changed' rule (the gate covers it) or the phone-composition rule (two SVGs per hand-drawn figure): none of these figures uses separate phone copies, and I did not count that as a fault because the gate passed them at 390.

## FAULT · T2_Intermediate/I-SV-4A_SVA_Fundamentals/immediate-vs-concurrent · figure@271

**What.** The figure's own caption gives dashed one meaning: 'queue (dashed): a pending report goes on the process's queue'. The redraw also draws the Preponed and Postponed region chips with dashed outlines (strokeDasharray="5 3"), so dashed now means two things. A learner reading the key would take Preponed and Postponed for queued items. Before the redraw, the region names were plain text and only the queue boxes were dashed.

**Fix.** In content/curriculum/T2_Intermediate/I-SV-4A_SVA_Fundamentals/immediate-vs-concurrent.mdx, on the two region-chip rects for Preponed (y="40") and Postponed (y="233") inside figure@271, remove strokeDasharray="5 3" so they are solid like the other region chips. Optional (minor): the region chips also use cyan, teal and violet with no key, so the ladder has no part at rest. Put all seven chips on the slate/generic rest token.

**Evidence.** draw/2/compare--figure@271--light.png and --dark.png, and draw/2/figure@271--390-dark--default.png: Preponed and Postponed chips are dashed, the same as the 'check, queue' boxes. The source has strokeDasharray="5 3" on the slate rects at y=40 and y=233, and the figcaption defines dashed as queue.

## FAULT · T2_Intermediate/I-SV-5_Synchronization_and_IPC/mailboxes · svg@557

**What.** All four processes (gen, drv, mon, scb) are now amber (stroke-fig-amber, amber gradient), and all four put()/get() arrows carry the indigo fig-trace glow. In this lesson amber marks a suspended process: figure@50's caption says 'Dashed amber boxes are processes suspended inside a mailbox call; solid boxes are running.' The old drawing made only gen amber, because gen is the process that waits in put(). The new one also marks mon, which per the caption never waits, and drv and scb, which are running. That teaches the opposite of the bottom row, and the 'gen alone waits' cue is gone. With every arrow glowing, nothing outside the focal full gen2drv mailbox is at rest.

**Fix.** In mailboxes.mdx svg@557, move drv (rect x=288 y=28), mon (x=4 y=111) and scb (x=288 y=111) off the amber group onto the neutral rest style (fill-card with stroke-fig-generic, no amber gradient). Keep only gen (x=4 y=28) amber, and give it strokeDasharray to match figure@50's 'dashed amber = suspended' key. Delete the glow trace segments for the mon2scb row ('M52 128H102 M230 128H280' in the fig-trace path) and draw those two arrows in stroke-fig-generic. Keep the indigo glow on the gen2drv mailbox and its put() arrow with the stop bar.

**Evidence.** draw/4/compare--svg@557--light.png and --dark.png: before, only gen is amber. After, gen, drv, mon and scb are all amber and all arrows are indigo with glow. The source shows <g fill="url(#mbx-recap-process)" className="stroke-fig-amber"> wrapping all four process rects, and the fig-trace path covers both rows.

## MINOR · T2_Intermediate/I-SV-1_OOP/copying-and-cloning · svg@725

**What.** At 1280 px the recap column is about 560 px wide and the font scales up. In panel 1 the p1 and p2 handle pills almost touch each other, and the 'packet@N' labels sit about 2 px from their hdr pills in every panel. It is still legible, but crowded.

**Fix.** Cap the container-scaled font in svg@725, for example fontSize min(12px, ...), or set the packet labels to 0.92em. Alternatively, move the hdr pills about 4 viewBox units right and the panel-1 p1/p2 pills 2 units apart.

**Evidence.** draw/4/svg@725--1280-dark--default.png

## MINOR · T2_Intermediate/I-SV-5_Synchronization_and_IPC/mailboxes · figure@50

**What.** At 390 px the 'empty' label in the bottom mailbox touches both dashed slot dividers. Codex added indigo for the mailbox slots and arrows next to the amber suspended processes, so the figure has two accent colours and its focal part is less clear.

**Fix.** Give the 'empty' text a knockout with paint-order="stroke" and a card-coloured stroke of about 3 px, or break the two divider paths for about 8 units around the label's y. Optionally put the bottom mailbox's arrows on stroke-fig-generic so amber (the suspended processes the caption names) stays the only accent.

**Evidence.** draw/2/figure@50--390-light--default.png

## MINOR · T2_Intermediate/I-SV-4A_SVA_Fundamentals/immediate-vs-concurrent · svg@899

**What.** At 390 px the cell padding is tight. 'assert property' nearly meets the kind-box edges, and 'Observed, at each clock tick, on Preponed samples' runs up to the column divider. Nothing is clipped. The old drawing's per-kind colour grouping is gone; the words still carry the meaning, so nothing taught is lost.

**Fix.** Narrow the kind-box rects by about 4 units on each side, or set the code lines in the kind column to 0.9em, so there are at least 4 px of air at 390 px.

**Evidence.** draw/3/svg@899--390-light--default.png

### Passed

- T2_Intermediate/I-SV-1_OOP/copying-and-cloning figure@23 (counts of 1/1, 2/1 and 2/2 correct; focal shared drawer 3 named by 'Panel 2 is the trap'; both themes; legible at 390)
- T2_Intermediate/I-SV-1_OOP/copying-and-cloning svg@725 (truth correct; minor crowding note at 1280 only)
- T2_Intermediate/I-SV-3B_Advanced_Functional_Coverage/linking-coverage svg@356 (two links converge on ALU-4; both themes; nothing lost)
- T2_Intermediate/I-SV-3B_Advanced_Functional_Coverage/linking-coverage figure@646 (cell pattern unchanged: 7/14 = 50 %, 7/13 = 53.85 %, b column follows b_for(), DIV b=00 illegal and highlighted as the focal cell)
- T2_Intermediate/I-SV-4A_SVA_Fundamentals/immediate-vs-concurrent svg@899 (truth correct; minor padding note)
- T2_Intermediate/I-SV-5_Synchronization_and_IPC/events figure@181 (triggered goes high at -> done and stays to the end of the 10 ns slot, back to 0 at 11 ns; waiters 1-4 placed right; both themes; 390 legible)
- T2_Intermediate/I-SV-5_Synchronization_and_IPC/events svg@627 (order Active, later Active, NBA, time advances unchanged; focal 'Later in Active' box; trace ends at time advance)
- T2_Intermediate/I-SV-5_Synchronization_and_IPC/mailboxes figure@50 (truth and caption key respected; minor label-touch note)

Not covered: I checked truth for figure@271's region placements against IEEE 1800-2023 §16.4 and §16.14: observed deferred matures in Observed and reports in Reactive, final deferred matures and reports in Postponed, concurrent samples in Preponed, checks in Observed and reports in Reactive. All are correct. For each figure I read the latest round's compare sheets in both themes (all four widths) plus individual 390 or 1280 captures where crowding was suspected. I did not individually open the 768 captures or the earlier draw rounds. I did not read the full lesson prose beyond the figcaptions, aria text and the immediately surrounding paragraphs. For events figure@181, the wide and phone SVG variants (lines 184 and 237) were judged only from the captures. I ran no gates or browsers, as instructed.
