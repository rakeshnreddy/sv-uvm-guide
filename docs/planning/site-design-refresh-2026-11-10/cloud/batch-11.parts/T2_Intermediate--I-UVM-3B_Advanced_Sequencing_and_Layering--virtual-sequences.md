# I-UVM-3B Virtual Sequences (figures batch 11)

Lesson `content/curriculum/T2_Intermediate/I-UVM-3B_Advanced_Sequencing_and_Layering/virtual-sequences.mdx`. Gate base
`83974b99d8ba`. BEFORE and AFTER captures (390 and 1440, both themes) in
`test-results/design-previews/batch-11/T2_Intermediate--I-UVM-3B_Advanced_Sequencing_and_Layering--virtual-sequences/`.

## Figures (page order)

1. svg@1145 (still svg@1145), the recap picture in the VisualRecap "Order comes from body(), and nothing else"
   ("Four mini timelines: in order, fork join, join_any, join_none").
   - Idea: two `start()` calls in a row are the only one of the four patterns that orders the agents; fork…join waits
     for every branch, join_any for the first, join_none for none.
   - Focal part: the data bar of the "in order" row, which starts at 40 ns, where configuration ends (the card's rule
     and its code comment "so D1 starts at 40 ns"). `data-fig-focus="in-order-data"`: solid indigo with a 1.5 indigo
     outline and a soft indigo glow. No other part glows.
   - What changed:
     - No panel and no title strip: the recap card is already the glass, and the svg has no `<title>`.
       `data-recap-picture="wide"` added, as the sibling recaps in this batch and batch 10; width style unchanged
       (`maxWidth: 380`).
     - Each of the four rows is a recessed lane (`fig-well`, secondary-neutral border, 1 unit).
     - Bars: the cfg bars are solid secondary neutral (`fig-solid fill-fig-generic`), the data bars solid indigo
       (`fig-solid fill-fig-indigo`, data flow). Base: both were `currentColor` at 0.3 and 0.8 opacity (ruling H8).
       Each bar has a `fig-stop-shade` overlay (`fig-fx`) toward its base. Bars are 4 units apart (were 3).
     - The four "body() returns" ticks stay in the foreground colour, 2 units wide (were 1.5), with round caps. The
       axis line went from the foreground at 0.5 opacity to the secondary neutral at full strength. Four short axis
       ticks were added under 0, 30, 40 and 70 ns.
     - Text: 10 units raised to 12 (9.3 px became 11.15 px at 390). The two key lines and the column heading are the
       foreground at 0.8. The column heading and the four values are now right-aligned at the right edge, so the
       timeline could be wider (3 units per ns, was 2.4).
     - Every word, the aria-label and the source order of the texts are unchanged.
   - Gate (`--only svg@1145`, run 3, after the last edit): "PASS — every required gate passed". G5: 68 texts
     (min 9.01:1), 76 marks (min 3.51:1). G6: 0 samples under 11 px. G17: 16 views, 0 findings.
   - Attempts: 3 capture rounds, 3 gate runs.
     - Run 1 failed G5 (a data bar at 2.98:1) and G14 ("missing a stage with depth": no gradient in the svg).
     - Run 2 failed G5 (2.91:1) and G17 ("focal part has no measurable outline"). The cause of the low bar readings:
       the blurred shadows under the solid bars. With a bar hidden, the gate's background photograph shows the dark
       shadow, so it compares the indigo bar against that shadow.
     - Fixes: the shadows were removed, the shade gradient was added, and the focal bar got an outline.
   - Commit: 997652c6c.

## Heights

Outer height of the recap svg in CSS px, before to after: 390: 149 to 180 (316 px wide both times); 1440: 169 to 205
(359 px wide both times). The viewBox went from 340 x 160 to 340 x 194. The growth comes from making the text
legible: the base text was 10 units, which is 9.3 px at 390. At 12 units it is 11.15 px, and the rows needed room
for it.

## Decisions a reviewer may overturn

1. Data bars take indigo (data flow) and cfg bars stay neutral. The lesson gives these two kinds of item no colour,
   and both are testbench items. The position words in the key ("top bar", "bottom bar") still carry the difference.
   If indigo reads as a claim about the data agent, the data bars can go neutral too, darker than the cfg bars.
2. The focal part is the in-order data bar, not the whole in-order row and not its body() tick.
3. Bars have no drop shadow, because shadows under solid bars break the gate's contrast reading (see attempts). Depth
   comes from the recessed lanes, the shade on each bar and the focal glow.
4. Four axis tick marks were added. They carry no words.
5. No state colours (pass emerald, fail rose) were used, although the page's waveforms mark the broken orders as
   fail. This figure has no ✓ or ✕ glyph, and adding one would add words.

## Unresolved

- Only the `--only` gate was run. The full lesson gate (G1 and the lesson's other visuals) was not run in this job.
- The other draw job's lesson file was modified in the same worktree during this job. It was not touched or staged.

## Closing stage

Commit de7e5df77. One figure changed, `svg@1145` (the recap picture).

- R9 (the review's minor finding 5). The four lane wells go from x 70 to 288 to x 67 to 291 (width 218 to 224). The
  body() ticks of "in order" (x 284) and "join_none" (x 74) now clear the side borders by 5.5 units, about 5.1 px at
  390 (svg 316 px wide); before, 2.5 units, about 2.3 px. Nothing else changed: no tick, bar, label, word, aria value
  or role. The right labels start about 8 units past the new border and the left labels end about 12 units before it.
- R12. Whole recap card captured at 768 and 1280 in light (`close/virtual-sequences--svg1145--card-768-light.png`,
  `close/virtual-sequences--svg1145--card-1280-light.png`). The picture sits above the rule (marked wide); the card
  does not break and nothing overflows. Rendered text, light (computed font size x CTM scale): 390: 11.15 px (svg
  316 px); 768: 13.41 px (svg 380 px); 1280: 13.41 px (svg 380 px); 1440: 12.67 px (svg 359 px). No fix needed.
- Looked at: `close/sheet--svg@1145.png` (390 and 1440, both themes) beside `after/sheet--svg@1145.png`. The ticks
  now stand apart from the well borders in both themes; everything else reads as before.
- Gates (base 83974b99d):
  - `--only svg@1145`, after the last edit: "PASS — every required gate passed" (G5 68 texts min 9.01:1, 76 marks
    min 3.51:1; G6 0 phone text samples under 11 px).
  - Full lesson, after the last edit: "FAIL — 1 of 17 gates failed". G1 PASS (20 of 20, 0 old), G2 PASS
    (0 differences), G3 FAIL "3 model/data dependencies, 0 changed; 2 capture discrepancies" (dark and light
    InteractiveCode #2: an interactive this batch did not touch, another lane's visual; recorded and left), G4 to
    G17 PASS.
- R14: this lesson has no waiver lines in `reports/`. The edit changed no line count.
- Prose: every changed line of `git diff 83974b99d..HEAD` for the lesson lies inside a `<figure>…</figure>` or
  `<svg>…</svg>` block on its own side (checked with a script that walks the diff hunks: 3 hunks, 0 lines outside).
