# F2E_First_Self_Checking_Testbench (figures batch 10)

Lesson `content/curriculum/T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx`, gate base `626921f0eb5c`.
One figure in this order. BEFORE captures: `test-results/design-previews/batch-10/F2E_First_Self_Checking_Testbench/before/`;
AFTER: `test-results/design-previews/batch-10/T1_Foundational--F2E_First_Self_Checking_Testbench--index/after/`
(390 and 1440, both themes, with before | after compare sheets).

## Figures

1. figure@208 (still figure@208) "Inside one rising-edge time slot: why `<=` separates writes from reads".
   - Kind: an HTML figure (a visible title `<div>`, a `role="img"` ladder of `<div>` rows, a `figcaption`), not an SVG.
     The gate counts it as a `picture`. It stays HTML: the rows keep their words, their `<code>` chips and their order,
     and the text stays 12 px at every width, so no phone composition is needed.
   - Idea: in one time slot a blocking write shares the Active rung with the DUT's read, so the order decides; a
     nonblocking write lands on the NBA rung, after every read.
   - Focal part: the row "◆ `send()` with `a <= 9` updates `a` here (after every Active read)", declared with
     `data-fig-focus="nba-update"`. From the title ("why `<=` separates writes from reads") and the caption
     ("nonblocking (`<=`) updates wait for the second rung").
   - What changed (paint and layout inside the figure only):
     - The figure is a `glass-liquid fig-panel` with a `fig-titlebar`. The old visible title div is now the strip,
       holding the same words and the same `<code>`. It is not `aria-hidden`, because it is the only copy of the
       title (outside the `role="img"`, as before), so no sr-only copy is needed. The caption stays below the panel.
     - The `role="img"` div (same `aria-label`, byte for byte) is the time slot: a recessed well (`--fig-well`,
       `border-fig-generic`) inside a `fig-stage`.
     - The two rungs are lit plates in the region-ladder colours of the F3C and F4C figures: Active and NBA cyan
       (the active set), at rest (body at 40%), 1.5 px outline, lit rim and a shadow.
     - Rows: a 3 px rail on the left names who acts. Violet marks the DUT rows ("DUT ..." is design), rose marks the
       blocking-write row (its words say "race"; see the decisions below), and the focal `send()` row is amber
       (testbench: the bench's task). The focal row is the only object at full strength: an amber body, a 2.5 px
       amber outline, a raised shadow (offset 7) and an amber glow. Every other part is at rest.
     - The ↓ between the rungs is unchanged: same glyph, same neutral colour, `aria-hidden` (H3).
     - Text colours: the rows keep their colours from base (foreground, or muted for the two secondary rows).
   - Gate (`--only figure@208`, one run after the last edit): FAIL, 2 of 11.
     - PASS: G5, G6, G7, G11, G12, G13, G14, G15, G16.
     - FAIL G2, "Prose, figure order, or protected embed props differ from base". This is a gate limit, not a word
       change. For a `picture` the gate keeps the figure's raw markup in the compared prose (only `drawing` figures
       are cut out of it), so any change to the figure's classes fails G2. Turning it into an SVG `drawing` would
       fail too (the prose differs and the drawing count goes up by one). The rendered words, the `aria-label`, the
       caption and their order are the same as base; the diff of the figure changes only `className` values and
       wrapper `<div>`s, plus a `<span>` round the title, which the strip needs because it is a flex row.
     - FAIL G17, "focal part has no measurable outline", in all 16 views. Also a gate limit: for a visual that is not
       an interactive, the pixel audit (`collectRegions` in `scripts/figure-gates/pixels.cjs`) samples only SVG
       regions. So an HTML figure gets no pixel samples: G5 also reports "0 texts, 0 marks", which means G5 measured
       nothing here, not that it passed.
     - Measured by hand from the 1440 captures (device pixels, WCAG ratio):
       - Focal amber outline: dark 5.99:1 against its own body and 7.70:1 against the rung; light 4.43:1 against its
         body, 4.52:1 against the rung, and 3.67:1 at the glow's darkest point beside it.
       - Rails against the rung: rose 4.94 (light) and 5.06 (dark); violet 5.77 (light) and 5.11 (dark).
       - Muted row text: 6.70 (light) and 7.27 (dark) at 1440; 6.69 (light) and 7.34 (dark) at 390.
       - Text on the focal body (light): 14.82.
     - Smallest text: 12 px (`text-xs`) at every width, as at base.
   - Attempts: 3 capture rounds and 1 gate run.
     - Round 1 made the figure 103 px taller at 1440, because every row was a padded plate.
     - Round 2 replaced the plates with rails and tightened the well and the rung padding.
     - Round 3 gave the well 6 px of padding so the rungs do not sit on its border.
   - Commit: 425a9b62e.

## Heights

No text was under 11 px at base, so no height had to change. The measured outer heights of the `<figure>` changed:
- 1440: 466 to 465 px, both themes.
- 390: 598 to 573 px, both themes. The old figure had 16 px of padding on each side inside its border; the panel
  stage has 4 px under 480 px, so the rows wrap less. Nothing grew.

## Decisions a reviewer may overturn

1. The figure stays HTML instead of being redrawn as an SVG with two compositions. This keeps every word in its
   own element and keeps the text at 12 px at every width. The cost is that the gate cannot measure it: G2 and G17
   fail by construction, and G5 measures nothing. If you want it gated, it has to become an SVG `drawing`, and
   even then G2 needs a reviewer exception, because the kind changes from `picture` to `drawing`.
2. Rose rail on "◆ If `send()` uses `a = 9`: ... (§4.7, §4.8 race)". The row has no ✕ or "error" word. Its cue
   is the word "race", which the F3C figures already draw in rose. If rose should need a ✕ there, the rail can go
   amber (testbench) or neutral with no word changed.
3. Row colour by actor: violet for the DUT rows, amber for the bench's `send()`. The ◆ and ▼ glyphs keep the row's
   text colour. They are not recoloured to the marker tones (▼ violet sample, ◆ amber drive), because the DUT's
   NBA row also starts with ◆.
4. The rungs are cyan, as the region ladder of F3B, F3C and F4C draws Active and NBA. If cyan here should mean
   only "active", they can become neutral glass and the rails will still carry the actors.
5. The focal part is the `<=` update, not the racing write. F3C's equivalent figure makes the racing write focal,
   because its words ask the reader to find the one racing write. This figure's title and caption are about what
   `<=` does.

## Unresolved

- G2 and G17 cannot pass for this figure with the gate as it is. A reviewer exception or a gate change is needed:
  for G2, compare a `picture`'s rendered words instead of its raw markup; for G17 and G5, sample the HTML regions of
  non-interactive figures the way interactives are sampled.
- The full lesson gate was not run (order: `--only` per figure).

## Closing stage

- No edit to the lesson (rulings L3 and L4 accept `figure@208`, its `<=` focal row and its nested frames at 390).
- Prose check: a script that replaces every `<figure>` and `<svg>` block with a placeholder finds the lesson outside
  them identical to the base `626921f0eb5c` (`git diff 626921f0eb5c..HEAD` changes 24 lines, all inside `figure@208`).
- Full lesson gate (no `--only`), one run after the last edit to any file of this job: "FAIL — 2 of 17 gates failed".
  - FAIL G1 "25 source instances, 25 rendered; 4 old — figure @390, XCheckLab @530, figure @580, XCheckLab @1271".
    `figure@390` and `figure@580` are hand-drawn figures this batch did not take; `XCheckLab` is an interactive of
    another lane. None is `figure@208`.
  - FAIL G14 "46 visual views checked, 16 findings — figure @390: first drawing pixels (0.00% changed ...)". The
    findings are on the figures and interactives above, which were not redrawn; ten REVIEW G14 lines name
    `TestbenchDriveComparison`, `XCheckLab` and `SelfCheckBenchLab` ("no drawing isolated"). Recorded and left.
  - PASS G2 (0 differences), G3, G4, G5 (1118 texts, min 4.66:1; 268 marks, min 3.42:1), G6, G7, G8, G9, G10, G11,
    G12, G13, G15, G16, G17 (182 views, 0 findings).
- This run was started by another job that ran this closing job's gate script by mistake (the two jobs shared a
  scratch folder and a file name). The command was this job's command, on this worktree, after this job's last edit.

## Closing review fixes (gate G2 on HTML pictures)

- Fault: since commit `34ad49bbd`, G2 compared an HTML picture (a `<figure>` with no svg) only by its words and its
  role, aria-*, alt, title, src and href values, so a renamed element (td to div), a hiding class (`hidden`,
  `sr-only`), the `hidden` attribute, an inline `display: none` or a dropped `scope` passed. Reproduced with new unit
  tests: 3 of them failed against that version of `scripts/figure-gates/source.cjs`.
- Fix (commit `82ff66036`, gate files only): G2 now also compares, in order, the names of the picture's elements other
  than div and span; every element holding words that a hiding class (any variant prefix, with its reveal classes),
  `hidden`, `inert` or a hiding inline style (display, visibility, opacity, content-visibility, font-size 0) hides;
  and the attributes scope, colSpan, rowSpan, headers, abbr, lang, dir, id, htmlFor, dateTime, start and reversed.
  A hiding class on an element with no words stays paint. Five new tests; 59 of 59 pass.
- Not covered: hiding by other layout means (zero size with overflow hidden, off-screen position, a clip).
- The three HTML pictures of this batch pass with the new comparison: `--only` gate runs against base `626921f0eb5c`
  on F2E `figure@208`, F3B `figure@785` and F3C `figure@1131` each print "PASS — every required gate passed" (G2: 0
  differences). No figure was edited, so no new capture was made.
