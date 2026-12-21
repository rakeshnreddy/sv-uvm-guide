# Figures batch 10: hand-drawn figures of eleven lessons

Branch `figures/batch-10`, cut from `curriculum-quality-program` at `626921f0e` (the same commit as `origin/main`
when the batch started). Gate bases: `548123d9c` ("Figures batch 10: gate bases before any edit", only the 11
`../reports/<slug>.626921f0eb5c.base.json` files). Status: `batch-10-status.md`.
One worker per lesson file. Each figure: BEFORE capture, idea and focal part from the words, redraw with the figure
tokens, AFTER capture looked at (390 and 1440, both themes), gate with `--only`, commit. Then an independent review
(art lens and words lens), one fix round, a check by someone who had not made the fixes, and a final gate record.
Per-lesson accounts are in `batch-10.parts/<slug>.md` (kept) and are copied into the lesson sections below; the
`no focal part:` lines the gate reads are in `../reports/<lesson>.md`.

## Result

46 hand-drawn figures in 11 lessons are redrawn and committed. Final record (wrap job, 2026-12-21, on `878e3fb51`):
one unmodified `--only` gate run per figure, current ids, `--base 626921f0eb5c37f267c466742e5dfaf70d144387`,
`--url http://127.0.0.1:3211`, through `scripts/browser-slot.sh`, one at a time. No run needed a retry and no
resource limit was reached (swap 9.3 GB of 12 GB, memory free 47% to 53%, disk 23 GB free).

**36 of 46 pass. 10 fail one gate each (F2E `figure@208` fails two).** Every failure is one of the gate limits or
exceptions listed under "For the reviewer to decide"; none is a word or paint fault found by the gate.

| Lesson | Figure (current id) | Gate's last line | Failing gate and cause |
|---|---|---|---|
| F2E_First_Self_Checking_Testbench | figure@208 | FAIL — 2 of 11 gates failed | G2: HTML picture compared as raw source; G17: HTML focal part has no measurable outline |
| F3B_Scheduling_Regions | figure@785 | FAIL — 1 of 11 gates failed | G2: HTML picture compared as raw source |
| F3C_Delta_Cycles_and_Race_Conditions | figure@1131 | FAIL — 1 of 11 gates failed | G2: HTML picture compared as raw source |
| I-SV-1_OOP/polymorphism-pitfalls | figure@20 | PASS — every required gate passed | |
| | figure@390 | FAIL — 1 of 11 gates failed | G2: phone footer split into two strings (joined text identical) |
| | figure@540 | PASS — every required gate passed | |
| | figure@766 | PASS — every required gate passed | |
| | svg@995 | PASS — every required gate passed | |
| I-SV-2A_Constrained_Randomization_Fundamentals | figure@21 | FAIL — 1 of 11 gates failed | G5: struck digits measured against their own strike (12 samples, min 1.01:1) |
| | figure@582 (was @588) | PASS — every required gate passed | |
| | figure@846 (was @852) | PASS — every required gate passed | |
| | svg@1053 (was @1059) | PASS — every required gate passed | |
| | figure@1153 (was @1159) | FAIL — 1 of 11 gates failed | G5: struck digits (24 samples, min 1.01:1) |
| | figure@1588 (was @1606) | PASS — every required gate passed | |
| | figure@1853 (was @1871) | FAIL — 1 of 11 gates failed | G2: phone dist line split into two tspans (joined text identical) |
| | figure@1981 (was @1997) | FAIL — 1 of 11 gates failed | G2: phone dist line split into two tspans (joined text identical) |
| | figure@2143 (was @2157) | PASS — every required gate passed | |
| | figure@2276 (was @2290) | PASS — every required gate passed | |
| | figure@2457 (was @2471) | PASS — every required gate passed | |
| | svg@2974 (was @2988) | FAIL — 1 of 11 gates failed | G5: struck digits (12 samples, min 1.03:1) |
| | figure@3298 (was @3315) | PASS — every required gate passed | |
| I-SV-3A_Functional_Coverage_Fundamentals | figure@21, @437, @814, @1056, @1226, @1503, @1876, @2271, svg@2476, figure@2656, @3035, @3440 | PASS — every required gate passed (all 12) | |
| I-SV-4A_SVA_Fundamentals | figure@17, @179, svg@392, figure@714 | PASS — every required gate passed (all 4) | |
| I-SV-9_Why_UVM | figure@287, @526, @651, svg@768 | PASS — every required gate passed (all 4) | |
| I-UVM-2C_Configuration_and_Resources | svg@318 | PASS — every required gate passed | |
| E-PSS-1_Portable_Stimulus_Standard | figure@92, @597, svg@760 | PASS — every required gate passed (all 3) | |
| E-SOC-1_SoC-Level_Verification_Strategies | figure@695 | FAIL — 1 of 11 gates failed | G2: the gate compares the figure's second svg with the base's first svg (2 differences) |

The gate reports are under `test-results/design-previews/codex/<slug>/` (ignored by git); the run logs are kept
outside the repository with the batch's helper scripts.

## For the reviewer to decide (whole batch)

1. **G2 on restyled HTML pictures (F2E `figure@208`, F3B `figure@785`, F3C `figure@1131`).** For a figure with no
   `<svg>` the gate keeps the raw markup in the compared prose, so any class change fails G2 whatever its words. The
   drawers and the words reviewer checked by script that every text node, its order, the aria-labels, role and
   captions are unchanged, and that the lesson outside the figure is byte-identical to the base. Needs a gate change
   (compare a picture's rendered words) or an accepted exception.
2. **G5, G6 and G17 measure nothing on HTML pictures** (the pixel audit samples only SVG regions). F2E `figure@208`
   fails G17 for that reason; F3B and F3C pass G5, G6 and G17 with zero samples. Contrast for these three rests on
   the drawers' hand measurements and the DESIGN.md token tables, not on the gate.
3. **G2 on E-SOC-1 `figure@695`.** The figure holds two different drawings side by side; the gate pairs the second
   svg with the base's first. Each svg matches its own base svg (checked by the drawer and the words reviewer). Needs
   a gate fix (pair copies only) or an exception.
4. **G2 exceptions for split strings with the same words**, as in batch 3's rulings: polymorphism `figure@390`
   phone footer ("composition 2: words[11]"), and I-SV-2A `figure@1853` and `figure@1981` phone dist line
   ("composition 2: words[0]"). `scripts/figure-gates.exceptions.json` was not edited by any job of this batch.
5. **G5 on struck digits** (I-SV-2A `figure@21`, `figure@1153`, `svg@2974`). The review restored the full diagonal
   strike through each dealt card (finding 2); G5 then measures each digit against its own strike. G12 already
   exempts `data-fig-strike`; G5 does not. Needs a G5 exception or a gate change.
6. **`--only` runs do not check G1, and no full lesson gate was run in any of the eleven lessons.** Two things are
   known to fail a full gate: the I-SV-2A recap `svg@2974` opening tag gained two spaces of indentation (prose G2,
   finding 26), and the I-SV-3A report's existing waiver is keyed `CoverageCrossExplorerVisualizer@931` while the
   embed now starts at line 2453 (finding 25). Neither was fixed in this batch.
7. **Colours with no stated meaning were made neutral**, and amber was removed wherever it did not mean testbench or
   Z. Ten drawings now carry no hue and three only the tier focal mark (finding 19). The lead should rule whether a
   role hue (covered, kept, hit) should come back in some of them.
8. **New marks that the BEFORE drawing did not have** (finding 20): I-UVM-2C `svg@318` connector with an arrowhead;
   I-SV-4A `svg@392` hollow and solid violet sample points; I-SV-2A `figure@1153` arrowhead on the repeat arc;
   I-SV-3A `figure@3440` strike across the jumbo cell. Each agrees with the lesson's words; each needs acceptance or
   removal.
9. **Heights.** Most figures grew at 390 because their text was under 11 px there. The growths that the 11 px rule
   does not cover: F3B `figure@785` (+32 px at 390), E-SOC-1 `figure@695` (+12 px at 1440), and the I-SV-2A dist
   phone drawings (168 to 184 px at 390, made in the review fix so the whole line fits at 11 px). Per-lesson tables
   are in the lesson sections.
10. **E-SOC-1 `figure@695` focal part is a group of three HOLE cells** under one glow (finding 33): to confirm under H4.
11. **Base capture for E-SOC-1.** The repo gate's `--capture-base` timed out twice on review crop 02. The base JSON
    was written by a scratch copy of the gate outside the repository whose only change is a try/catch around the
    review-crop screenshot (the same handling as batch 3's F3A). It skipped review crops of other visuals in the
    lesson, not the figure. No gate script in the repo was changed. The scratch copy is still on disk with the
    batch's helper scripts.
12. **Start lines moved** in I-SV-2A (and in the tables above, "was" gives the id in the drawer's account).
    The F3B, F3C and F2E figures are still listed by the gate as kind `picture`.

<!-- from batch-10.parts/T1_Foundational--F2E_First_Self_Checking_Testbench--index.md -->
## F2E_First_Self_Checking_Testbench (figures batch 10)

Lesson `content/curriculum/T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx`, gate base `626921f0eb5c`.
One figure in this order. BEFORE captures: `test-results/design-previews/batch-10/F2E_First_Self_Checking_Testbench/before/`;
AFTER: `test-results/design-previews/batch-10/T1_Foundational--F2E_First_Self_Checking_Testbench--index/after/`
(390 and 1440, both themes, with before | after compare sheets).

### Figures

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

### Heights

No text was under 11 px at base, so no height had to change. The measured outer heights of the `<figure>` changed:
- 1440: 466 to 465 px, both themes.
- 390: 598 to 573 px, both themes. The old figure had 16 px of padding on each side inside its border; the panel
  stage has 4 px under 480 px, so the rows wrap less. Nothing grew.

### Decisions a reviewer may overturn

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

### Unresolved

- G2 and G17 cannot pass for this figure with the gate as it is. A reviewer exception or a gate change is needed:
  for G2, compare a `picture`'s rendered words instead of its raw markup; for G17 and G5, sample the HTML regions of
  non-interactive figures the way interactives are sampled.
- The full lesson gate was not run (order: `--only` per figure).

<!-- from batch-10.parts/T1_Foundational--F3B_Scheduling_Regions--index.md -->
## Figures batch 10: F3B_Scheduling_Regions

Lesson `content/curriculum/T1_Foundational/F3B_Scheduling_Regions/index.mdx`, gate base `626921f0eb5c`.
One figure in this lesson: the fixed/open cards. It is an HTML card grid with no `<svg>`, so the gate classes it as a
`picture`, not a hand-drawn drawing. It stays HTML: adding an svg would turn it into a drawing, and the drawing count
and the prose comparison would both change against the base.

### figure@785 (now figure@785): the fixed/open cards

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

### Heights

| Width | Before | After | Why |
|---|---|---|---|
| 390 | 662 | 694 (+32) | The panel's stage padding (8 px) adds height. The narrower card makes "(§4.8)." in the last card wrap to a third line. |
| 1440 | 454 | 434 (−20) | The 2 by 2 grid replaces three cards plus one alone. |

No text was under 11 px before, so the rule's one allowed reason does not cover either change. Both come from the
panel and the new grid. A reviewer may want the 390 height restored; that would mean no stage padding on a phone,
with cards against the panel edge, which breaks H1.

### Decisions a reviewer may overturn

1. Emerald on the promises. ✓ reads as "ok", but the caption names no colour. Neutral solid cards would also keep the
   caption true.
2. The freedoms are neutral (dashed) instead of amber. Rose would say "error", and a freedom is not an error by itself.
3. No wells. Wells grouped the pairs better (attempt 1), but they cost 84 px at 390.
4. G2 is recorded as a gate fault and no exception was written. I may not edit `scripts/figure-gates.exceptions.json`,
   and the prose failure is not a per-element finding that an exception entry could name.

### Unresolved

- G2 cannot pass for a restyled HTML picture until the gate compares a picture's text instead of its raw source, or a
  reviewer accepts it.
- The gate measured no contrast or phone text size for this figure (G5, G6 and G17 unmeasured).
- The full lesson gate was not run. Its G1 should now read this picture as new look (panel, stage, tokens, no
  svg), but I have not checked that.

<!-- from batch-10.parts/T1_Foundational--F3C_Delta_Cycles_and_Race_Conditions--index.md -->
## Figures batch 10: F3C_Delta_Cycles_and_Race_Conditions

Lesson `content/curriculum/T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx`, gate base `626921f0eb5c`.
This lesson has one figure in this batch: the six race-free rule cards. It is an HTML card grid (`ul` of six `li`) with
no `<svg>`, so the gate classes it as a `picture`. It stays HTML, as F3B's fixed/open cards did in this batch.

### figure@1131 (now figure@1131): the six race-free rules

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

### Heights

| Width | Before | After | Why |
|---|---|---|---|
| 390 | 302 | 300 (−2) | The panel adds 4 px stage padding, and the phone card padding went from 12 to 10 px. |
| 1440 | 228 | 206 (−22) | Two rows of three replace five cards plus one alone. |

No text was under 11 px before, so no height change was needed for legibility. Both changes come from the panel and
the new grid.

### Decisions a reviewer may overturn

1. Rose on "✕ Never" and emerald on "✓ Prove it". The glyphs carry those meanings, but the caption names no colour.
   All six cards could be neutral and the caption would still be true. The coloured pair also makes two cards stand
   out from a set the caption reads as equal. Neither card is raised or glowing.
2. The ◆ and ▼ cards stay neutral. In waveform markers, ◆ (drive) is amber and ▼ (sample) is violet. In figures,
   amber is testbench and violet is design, and "Flops" is a design rule, so those colours would mislead.
3. Three columns from 640 px. Between 640 and about 700 px a card is about 190 px wide, so "TB drives" wraps to four
   lines. I did not capture 768 to check this.
4. G2 is recorded as a gate fault, and no exception was written. I may not edit `scripts/figure-gates.exceptions.json`.

### Unresolved

- G2 cannot pass for a restyled HTML picture until the gate compares a picture's text instead of its raw source, or a
  reviewer accepts it.
- The gate measured no contrast or phone text size for this figure (G5, G6 and G17 unmeasured).
- The full lesson gate was not run, so I have not checked that G1 now reads this picture as new look.

<!-- from batch-10.parts/T2_Intermediate--I-SV-1_OOP--polymorphism-pitfalls.md -->
## I-SV-1_OOP polymorphism-pitfalls (figures batch 10)

Lesson `content/curriculum/T2_Intermediate/I-SV-1_OOP/polymorphism-pitfalls.mdx`, gate base `626921f0eb5c`.
Five hand-drawn figures, in page order. BEFORE captures: `test-results/design-previews/batch-10/I-SV-1_OOP--polymorphism-pitfalls/before/`;
AFTER: `test-results/design-previews/batch-10/T2_Intermediate--I-SV-1_OOP--polymorphism-pitfalls/after/`
(390 and 1440, both themes, with before | after compare sheets). Focal waivers: `reports/I-SV-1_OOP--polymorphism-pitfalls.md` (new file).

One colour story for the lesson. Handles (the label pills), classes and object parts had amber, cyan and indigo
paint with no stated meaning; they are now neutral glass. A visible part is a lit plate. A hidden part keeps its
dashed outline (the recap's key says "dashed: hidden"). Objects sit in a recessed well. Arrows are neutral, with
closed heads. Colour is used only where the words give it a meaning: rose for ✕ and errors, emerald for ✓ and legal.
Every figure is a `glass-liquid fig-panel` capped at 518 px (500 px drawing), except the recap, which sits in the
recap card. A figure with a `<title>` gets a title strip (`aria-hidden`, `data-fig-title`) holding that title. There
was no visible title outside any of these svgs, so no sr-only copies were needed. Every figure has a phone
composition below 640 px, except the recap.

### Figures

1. figure@20 (still figure@20) "One base_txn handle, one bad_crc_txn object: who decides each call".
   - Idea: the label (the declared class) decides what compiles and which non-virtual body runs. A virtual method
     lets the object decide. A property never asks the object.
   - Focal: none. The waiver line is in the report: the caption reads the label's rules and the object's rule as
     equals, and the four calls are four equal answers.
   - Changed:
     - The label pill is neutral glass. The handle arrow is neutral with a closed head.
     - The object is a well. The base_txn part is a lit plate with a shadow; its heading is now semibold. The two
       hidden parts stay dashed wireframes.
     - The four calls sit on faint `fig-fx` row rules, with the call names in bold mono. The ✕ result is rose text.
     - The phone composition (340 units wide) stacks the label above the object, with a vertical handle arrow, and
       puts each result on its own line under its call. Text was 9.5 to 10.5 px at 390; it is now 11 px or more.
   - Gate (`--only figure@20`): "PASS — every required gate passed". G5: 92 texts (min 6.59:1), 24 marks (min 6.51:1).
   - Attempts: 1 capture round, 1 gate run.
   - Commit: 04402cb26.
2. figure@319 (now figure@390). Untitled figure, caption "Properties never dispatch: ...", inside the `<details>` check.
   - Idea: one object holds two variables named addr; the class a name is resolved in picks the slot.
   - Focal: the row "c.get_addr() reads base_txn::addr (1)", declared with `data-fig-focus="get-addr-row"`. It is a
     neutral glass plate with a 2.25 outline, raised, with a neutral glow. The words point at it: "Even
     `c.get_addr()` returns 1, because `get_addr()` was written in `base_txn`", the quiz's trap answer, and the
     caption's "the class the name is resolved in".
   - Changed:
     - The b and c pills are neutral glass, and both handle arrows are neutral.
     - The object is a well. base_txn::addr is a lit plate; crc_txn::addr keeps its dashed outline.
     - The call names are in bold mono. There is no title strip, because the figure has no `<title>`.
     - The phone composition is 332 units wide.
   - Gate (`--only figure@390`): FAIL, 1 of 11. Every gate but G2 passes; G5: 50 texts (min 6.37:1), 32 marks (min 6.49:1).
     - G2: `figure composition 2: words[11] differs ("Arrows are handles. Both reach the one object; the name picks
       the slot." → "Arrows are handles.")`. This is deliberate, and it needs a reviewer exception.
     - Why: the footer is 72 characters. Inside the `<details>` box the drawing is 314 px wide at 390, and the line
       needs about 364 px at 11 px. So in the phone composition the string is split into two text elements:
       `{"Arrows are handles."}` and `{" Both reach the one object; the name picks the slot."}`. Joined, they are
       byte-identical to the original.
     - The column composition keeps the string whole.
     - Batch 3 recorded the same kind of split as an exception (`c4e562e3`).
   - Attempts: 2 capture rounds, 3 gate runs.
     - Capture round 1: row text sat 4 units from the focal plate's edge. The text moved to x = 11 and the plate
       was inset.
     - Gate run 2: G6 failed, with the footer at 10.88 px at 390. The footer went from 11.5 to 11.75 units.
     - Gate run 3: G2 only.
   - Commit: f7004c225.
3. figure@388 (now figure@540) "The cast ladder: up is free, down needs a run-time check".
   - Idea: going up is always legal; going down as a plain assignment never compiles; only `$cast` checks the
     object, at run time.
   - Focal: arrow ③, the `$cast` check. The caption says "only `$cast` looks at the object, at run time". The dashed
     arrow keeps its open head and its dash (the description calls it dashed), and is 2.25 wide. Its "③ $cast"
     label sits on a raised neutral chip with a 2.25 outline (`data-fig-focus="cast-check"`). The chip and the
     arrow share one neutral glow.
   - Changed:
     - The three classes are lit neutral plates; the "extends" lines are neutral.
     - The h and c level guides are `fig-fx` dotted lines.
     - Arrow ① is emerald (legal, ✓). Arrow ② is rose with the ✕ in a circle. The line now stops at the circle
       instead of running under the ✕ (G12).
     - In the key, the ✓ tspans and the ✓ line are emerald text, and the ✕ tspan and the three ✕ lines are rose text.
     - The phone composition is 340 units wide.
   - Gate (`--only figure@540`, run after the last edit): "PASS — every required gate passed". G5 in the first run:
     104 texts (min 5.86:1), 44 marks (min 4.10:1).
   - Attempts: 2 capture rounds, 2 gate runs. Gate run 1 failed G12: "✕ / line (label intersects a painted mark)".
     At base, too, the ✕ sat on the line. The line was split around the circle.
   - Commit: 8a2205463.
4. figure@510 (now figure@766) "Two snapshots of the loop: c still refers to A after the failed cast", inside the `<details>` check.
   - Idea: at i = 1 the failed cast leaves c on A, so A is checked twice and B never.
   - Focal: the stale handle. The c pill at i = 1 is a rose body with a 2.25 rose outline (`data-fig-focus="stale-handle"`).
     Its dashed rose arrow to A shares the pill's rose glow. The title says "c still refers to A".
   - Changed:
     - The other handle pills are neutral glass, and objects A and B are lit neutral plates.
     - The other arrows are neutral, with closed heads.
     - The divider between the snapshots is kept, at full strength.
     - "✕ stale: still A" is rose text, weight 600.
     - The phone composition is 332 units wide.
   - Gate (`--only figure@766`, run after the last edit): "PASS — every required gate passed". G5: 56 texts (min
     6.38:1), 68 marks (min 4.12:1).
   - Attempts: 1 capture round, 2 gate runs. Gate run 1 failed G5: the divider at stroke opacity 0.6 measured 2.73:1
     in light. It is now at full opacity.
   - Commit: 8fa2c9b91.
5. svg@595 (now svg@995), the recap picture "Label and object: the picture from the Quick Take".
   - Idea: the Quick Take picture again, with four rules under it.
   - Focal: none. The waiver line is in the report: the card states four equal rules.
   - Changed:
     - No panel, because the recap card is already glass. `data-recap-picture="wide"` and `max-w-[316px]`, as the
       sibling lesson parameterized-classes does.
     - The label pill is neutral glass and the arrow is neutral. The object is a well; the base_txn part is a lit
       plate and the hidden parts are dashed.
     - A faint `fig-fx` rule sits above the four rules.
     - The text was 9.5 and 10.5 units and is now 10.75 (11.3 px at 390; the 9.5-unit text measured 10.0 px before).
   - Gate (`--only svg@995`): "PASS — every required gate passed". G5: 68 texts (min 8.01:1), 24 marks (min 6.57:1).
   - Attempts: 1 capture round, 1 gate run.
   - Commit: b843641cf.

### Heights

Outer height of the captured `<figure>` or recap svg (caption included), in CSS px. Before → after:

| Figure | 1440 | 390 |
|---|---|---|
| figure@20 | 342 → 507 | 441 → 736 |
| figure@390 (was @319) | 294 → 363 | 279 → 321 |
| figure@540 (was @388) | 408 → 558 | 454 → 573 |
| figure@766 (was @510) | 312 → 445 | 329 → 450 |
| svg@995 (was @595) | 244 → 226 | 226 → 226 |

Every growth comes from making text legible.

- At 390, the base text was under 11 px in every figure: the smallest was about 9.2 to 9.8 px (scale times
  font size), and the recap's 9.5-unit text was 10.0 px. Each figure got a phone composition with text at 11 px or more, plus the title strip.
- At 1440, the base drawings were 360 to 420 px wide, with the smallest text at 9.5 to 12.4 px. They are now drawn 500 px wide
  in a panel with a title strip, as in batch 3.
- The recap's svg is now capped at 316 px, as in the sibling lesson. At 1440 it was 340 px wide; it is 317 px now,
  and 18 px shorter.

### Decisions a reviewer may overturn

1. **Handles, classes and objects are neutral.**
   - Before: label pills amber, handle arrows cyan, objects and class boxes indigo.
   - No caption or text gives these colours a meaning in this lesson. Amber (testbench), cyan (active) and indigo
     (data, interfaces) are protected for other things, so they were made neutral, as in batch 3 item 9.
   - If you read the amber pills as "testbench variables", they can come back with no word changed.
2. **Emerald for ✓ and legal, rose for ✕ and error.**
   - In figure@540 the up arrow is emerald (it was cyan). The ✓ and ✕ lines of the key are coloured as text.
   - In figure@20 the "✕ compile error" result is rose text.
   - Colour is not the only cue: every line keeps its ✓ or ✕.
3. **The focal row in figure@390 is `c.get_addr()`.** The other reading is "the two addr slots in one object", which
   is the whole picture rather than one part.
4. **The focal colour in figure@540 is neutral.** The `$cast` arrow is drawn in the text colour, not a hue. This
   avoids giving cyan, amber or the dash a new meaning (H2). The emphasis comes from the raised chip, the 2.25
   outline and the glow.
5. **Neutral glow on neutral focal parts** (figure@390, figure@540), as parameterized-classes' recap does. No other
   object glows.
6. **figure@20 and the recap have no focal part.** Waiver lines are in the report.
7. **The split footer in figure@390** (see G2 above). The other choice was to keep the line whole at about 9.5 px at 390, under the 11 px floor.

### Unresolved

- figure@390 needs a G2 exception for the split footer in its phone composition. I did not edit
  `scripts/figure-gates.exceptions.json`, as the order says.
- The full lesson gate was not run, because the order asks for `--only` per figure. The lesson's interactives
  (`PolymorphismDispatchVisualizer`, `InterviewQuestionPlayground`) were not touched.
- Another job's uncommitted edits to I-SV-2A were in this worktree during the run. I did not touch or commit them.

<!-- from batch-10.parts/T2_Intermediate--I-SV-2A_Constrained_Randomization_Fundamentals--index.md -->
## Figures batch 10: I-SV-2A_Constrained_Randomization_Fundamentals

Lesson `content/curriculum/T2_Intermediate/I-SV-2A_Constrained_Randomization_Fundamentals/index.mdx`, gate base
`626921f0eb5c`. Thirteen hand-drawn figures, all redrawn in the new figure look. Each one passed its gate
(`--only <id>`, all 11 required gates) on its last run, was captured at 390 and 1440 in both themes, and was looked at.
Waiver lines are in `reports/I-SV-2A_Constrained_Randomization_Fundamentals.md`.

The lesson's colour story, used the same way in every figure:

- Legal or open cell: emerald body at rest, with ✓ where the base had one (emerald is "match/ok").
- Closed or illegal cell: a neutral cell (current colour at 0.14 with a `fig-generic` outline), with ✕ where the base had one.
- The value a call picks or returns (the dart, the call-4 card, the repeat card, the starred is_read = 1 cell): cyan.
- The odds dots: neutral solid marks. "Not listed" hatch and the soft "tape": neutral patterns with a dashed
  `stroke-current` outline, drawn as a pattern inset plus a separate outline so the outline keeps its contrast.
- Failure (randomize() returns 0, an empty range): rose, dashed.
- Values of a multi-bit variable (opcode, size): indigo.
- Amber is gone from the lesson's figures. It was used for the tape, the dart, highlighted cards, the starred cell and
  the soft rungs, and amber means testbench and Z, which none of these are (H2).
- Code (the dist line) is on the dark code screen (`fill-code-surface`, `fill-code-foreground`).

Every figure keeps its words, titles, descriptions and caption (G2 passed on each). Desktop viewBoxes are unchanged
except where noted; every panel has a title strip and a `max-width` of 458 px. Every figure except the two recap
pictures has a separate phone composition (`sm:hidden`, ids suffixed `-s`) with text at 11.5 units or more.

### figure@21 (now figure@21): the stencil map

- Idea: the four tools on one grid map (stencil, deck, odds, tape), with the failure case under them.
- Focal part: none (waiver: four tools of equal weight; the page walks through them in turn).
- What changed: four wells; emerald open cells, neutral closed cells with ✕; cyan dart; neutral odds dots; neutral
  tape (was amber); rose dashed failure footer. Strikes over dealt cards are broken around the numeral. The
  phone composition stacks the four panels (viewBox 332 x 786).
- Gate: PASS after 5 runs (G12 strike over numerals, G5 numerals under the strike, ✕ glyphs, hatch and tape outlines
  over the pattern). Commit 6acfda11b.

### figure@249 (now figure@588): which values of an 8-bit len three inside constraints allow

- Idea: which len values each inside constraint allows.
- Focal part: none (waiver).
- What changed: legal cells are solid emerald marks with a shade and a shadow; not-legal cells are hollow neutral;
  each row sits in a well. Phone 332 x 232, result text on its own line.
- Gate: PASS after 2 runs (emerald outline moved to `stroke-fig-emerald-text`; depth added). Commit 7098cbc32.

### figure@319 (now figure@852, inside details): the reversed range

- Idea: a reversed range is empty, so randomize() fails.
- Focal part: the reversed-range outline (rose, dashed, 2.5 px, `data-fig-focus="reversed-range"`).
- What changed: rose result text; reversed-row cells moved down so the focal outline clears the well and the text.
  The title strip text is escaped as a JSX string because it contains braces. Phone 332 x 142.
- Gate: PASS after 2 runs. Commit a403562ac.

### svg@405 (now svg@1059, recap picture): x = 0 picked 8 times as often as x = 7

- Idea: the x = 0 column has 8 legal cells and x = 7 has 1.
- Focal part: the x = 0 column (emerald, 2.5 px, glow, `data-fig-focus="x0-column"`; was an amber stroke).
- What changed: other columns emerald at rest; dashed 8 by 8 well with a faint grid; all text 11.5 units; viewBox
  320 x 178 (was 175 tall).
- Gate: PASS, 1 run. Commit 93b0dc45c.

### figure@465 (now figure@1159): randc keeps one deck per object

- Idea: one deck per object, and the four rules of the deck.
- Focal part: none (waiver).
- What changed: cards are quiet objects; dealt cards struck (broken strike); call-4 and repeat cards cyan at rest;
  cycle boundary dashed `stroke-current`; the repeat arc is cyan and now has an arrowhead; deck backs hatched (top card
  of each stack only). Phone 332 x 746.
- Gate: PASS after 2 runs (hatch hidden under stacked cards measured 1:1). Commit 07c49c239.

### figure@644 (now figure@1606, inside details): same 43 legal (is_read, len) pairs, different odds

- Idea: ordering changes the widths of the same 43 cells, never which cells exist.
- Focal part: the starred is_read = 1 cell in the ordered row (cyan, 2.5 px, `data-fig-focus="starred-cell-ordered"`).
  The caption's point ("Same cells, different odds") is that this cell grows from 1/43 to 1/2.
- What changed: both bars are slate cells at rest with thin dividers; the starred cell is cyan (logic 1, is_read = 1;
  was amber) in both rows, with its tick kept; the star labels are cyan text. Phone 344 x 202.
- Gate: PASS, 1 run. Commit 650e49815.

### figure@695 (now figure@1871, inside details): where c_opcode sends opcode

- Idea: a stacked bar of the dist weights, to scale.
- Focal part: none (waiver).
- What changed: the dist line is on the dark code screen; slices are indigo objects at rest (opcode is multi-bit; the
  old indigo, cyan and violet had no stated meaning); 8 to F are one indigo group outline split by thin rules (eight
  separate outlines 2.5 units apart measured 2.6:1 at 390); brace and labels moved down 5 units to clear the bar; the
  "4 … 7" hatch box keeps its dashed outline.
- Phone: the code line does not fit 344 units at 11 units, so the phone svg is 448 wide inside an `overflow-x-auto`
  wrapper (horizontal scroll at 390).
- Gate: PASS after 4 runs (run 1 failed G5 on the code-screen border and the "8 … F" label). Commits 6fc1d0009 and 5bda90072 (group outline).

### figure@741 (now figure@1997, inside details): the same dist with := 70

- Idea: the same bar with := on the range, to scale.
- Focal part: none (waiver).
- What changed: same drawing as figure@695 with this figure's widths; phone left edge moved in so "4.2%" clears the
  panel edge. Phone uses the same scroll wrapper.
- Gate: PASS after 3 runs (run 2 failed G5 on the sliver outlines at 390, fixed by the group outline). Commit 5bda90072.

### figure@821 (now figure@2157): the priority ladder for soft constraints

- Idea: the higher rung wins a conflict; hard is never dropped.
- Focal part: the hard rung (solid 2.5 px `fig-generic` outline, `data-fig-focus="hard-rung"`). The lesson says a
  hard constraint beats every soft one.
- What changed: rungs are quiet objects; the hard rung stays solid and the soft rungs stay dashed (the desc says
  so); violet and amber are gone (violet means design, amber testbench). Rails and the arrow are kept. Footer moved
  down 6 units to clear the rails. Phone 344 x 255.
- Gate: PASS, 1 run. Commit 9d4f9fbd2.

### figure@893 (now figure@2290, inside details): what the kept soft default leaves legal

- Idea: the kept soft default removes the only secure cell; scoping it lets that cell survive.
- Focal part: the surviving secure cell (1, 01) on the right (emerald, 2.5 px, `data-fig-focus="secure-cell"`).
  The caption says "the secure cell survives".
- What changed: legal cells emerald with ✓ (were cyan); taped cells neutral tape with a dashed outline (were amber);
  crossed cells neutral with ✕; the legend swatch is the same tape. Phone stacks the two grids (344 x 394).
- Gate: PASS, 1 run. Commit 4750f20e3.

### figure@972 (now figure@2471): how a name inside randomize() with binds

- Idea: three lookups, searched in order: the object's class, then the caller.
- Focal part: none (waiver: three rows of equal weight).
- What changed: the box where the name is found is emerald (✓; was cyan); the searched-but-missed box is a quiet
  object with a solid outline; not-searched and skipped boxes stay dashed. Row arrows moved 2 units left to clear the
  boxes. Phone puts each name and its arrow on a line above its two boxes (344 x 285).
- Gate: PASS after 2 runs (the second after the arrow move). Commit 089931f41.

### svg@1414 (now svg@2988, recap picture): the stencil map again, with this page's numbers

- Idea: the Quick Take map again with this page's numbers.
- Focal part: none (waiver).
- What changed: same parts as figure@21 (emerald, neutral, cyan dart and call-4 card, neutral dots, hatch and tape,
  rose dashed footer); amber gone. All text 11.5 units, so the viewBox grew from 300 x 258 to 330 x 270. It stays one
  composition (recap picture, max-width 360).
- Gate: PASS, 1 run. Commit 2c79928d7.

### figure@1686 (now figure@3315, inside details): the kata's size trap

- Idea: without ordering, size follows the address count (4/7, 2/7, 1/7); with solve…before, 1/3 each.
- Focal part: the size 0 share in the top row (indigo, 2.5 px, `data-fig-focus="size0-share"`); the lesson calls
  it the trap.
- What changed: slices are indigo objects (size is multi-bit; the old cyan shades had no stated meaning). Phone
  344 x 166.
- Gate: PASS after 2 runs (the second after the phone composition was narrowed from 448 to 344 with no scroll). Commit 21f623281.

### Heights

Desktop viewBoxes are unchanged except for the two recap pictures (svg@405: 175 to 178 tall; svg@1414: 300 x 258 to
330 x 270, so the text could reach 11.5 units). Each panel adds a title strip above the drawing. At 390 every figure is
taller than before, because the base text was 8.5 to 10.5 units (under 11 px at 390): figure@21 phone 786 units,
deck 746, secure 394, lookup 285, ladder 255, the rest 142 to 232.

### Decisions a reviewer may overturn

- Amber removed throughout (tape, dart, highlighted cards, starred cell, soft rungs, recap focal stroke): amber means
  testbench and Z.
- Emerald for legal or found; cyan for the value a call picks or returns; indigo for opcode and size values; neutral
  for the closed cells, the dots, the hatch and the tape.
- An arrowhead was added on the deck's repeat arc (figure@465).
- Closed cells now have an outline; strikes are broken around the glyph they cross.
- figure@695 and figure@741: the eight 8-to-F slivers are one outlined group split by thin rules, not eight outlines.
- figure@695 and figure@741 phone compositions scroll sideways at 390 (448 units wide), because the mono dist line
  cannot fit at 11 px.
- figure@821: the hard rung is the focal part and is neutral (not violet).

### Unresolved

- None found by the gates. The two scrolling phone compositions (figure@695, figure@741) are the only figures a
  learner must scroll at 390.

### Review fixes

Three faults from the independent review, fixed in the lesson file only. Fresh AFTER captures (390 and 1440, both
themes) are in test-results/design-previews/batch-10/T2_Intermediate--I-SV-2A_Constrained_Randomization_Fundamentals--index/review-fixes/.

1. figure@1853 and figure@1981 (the two dist stacked bars), phone composition at 390: the code line was cut at
   "[4'h8:4" inside a 448-unit drawing that scrolled sideways. The phone composition is now 348 units wide and
   fills the column (no scroll box, no tabIndex). The code screen holds the dist line on two lines at 11 units:
   "opcode dist { 4'h0 := 10, [4'h1:4'h3] :/ 70, " and, indented, "[4'h8:4'hF] :/ 20 }" (one `<text>` with two
   `<tspan>`s; the joined words are the same string). Everything under the code screen moved down 16 units.
   Outer height change: the phone drawing went from 448 x 168 to 348 x 184 units (about 168 px to 184 px tall at
   390), because the full line at 11 px needs two lines. Desktop compositions unchanged.
   Gate: G2 fails on composition 2, words[0], because the code literal is now two strings. The rendered
   `<text>` content is unchanged. This needs a reviewer G2 exception of the kind recorded in review RC.1
   (element "composition 2: words[0]", values "opcode dist { 4'h0 := 10, [4'h1:4'h3] :/ 70, " and
   "opcode dist { 4'h0 := 10, [4'h1:4'h3] := 70, "). I may not edit the exceptions file.
2. figure@1153 (randc deck, both compositions), figure@21 panel 2 (both compositions) and svg@2974 (recap):
   the dealt-card strike is one continuous diagonal slash through the card and its digit again, as in BEFORE
   (21 strikes, each a `fig-solid` rect with `data-fig-strike`). I also tried a slash broken around the digit with
   longer arms; at 1440 it still read as corner ticks, so I dropped it.
   Gate: G5 fails on the struck digits only (0, 1, 2, 3; about 1.01:1), because G5 measures a glyph's pixels
   against what is behind them and the strike is behind them. G12 already exempts `data-fig-strike`. G5 does not.
   This needs a reviewer G5 exception or a G5 change that treats a declared strike like G12 does. Otherwise the
   strike has to stay broken, which is the fault the review raised.
3. Same as 1 (the words lens): the words are visible at first paint, and there is no unnamed focusable scroll box.

<!-- from batch-10.parts/T2_Intermediate--I-SV-3A_Functional_Coverage_Fundamentals--index.md -->
## I-SV-3A Functional Coverage Fundamentals index (figures batch 10)

Lesson `content/curriculum/T2_Intermediate/I-SV-3A_Functional_Coverage_Fundamentals/index.mdx`, gate base `626921f0eb5c`.
Twelve hand-drawn visuals, in page order: eleven figures and the recap picture. BEFORE captures:
`test-results/design-previews/batch-10/I-SV-3A_Functional_Coverage_Fundamentals/before/`. AFTER:
`test-results/design-previews/batch-10/T2_Intermediate--I-SV-3A_Functional_Coverage_Fundamentals--index/after/`
(390 and 1440, both themes, with before | after compare sheets; the last full capture of all twelve ran after the last
edit). Focal waivers are in `reports/I-SV-3A_Functional_Coverage_Fundamentals.md`; five lines were added. The
existing `CoverageCrossExplorerVisualizer@931` line was left as it was.

One colour story for the lesson:

- Constructs, value cells and plain steps are neutral glass.
- Cyan, at rest, marks a bin the sample hit or a cell a selection picks. The captions call these "●" or "hit".
- Rose marks an error, an illegal value, a value dropped with a warning, and the hole.
- Indigo is the type's value band ("shaded band").
- Ignored or removed values are neutral dashed. They get a strike where the old figure struck them.
- Amber and cyan in figures 493 and 870 keep the meanings their captions give them.
- Arrows are neutral with closed heads.

The old emerald and indigo paint on the result and type boxes in the anatomy figure had no stated meaning, so those boxes are now neutral.

Every figure is a `glass-liquid fig-panel` capped at 518 px (500 px drawing), with an `aria-hidden` title strip that holds the svg's title. The recap picture is the exception: it sits in the VisualRecap card with `data-recap-picture="wide"`.

Every figure has a phone composition below 640 px:

- Top-level figures: 340 units wide.
- Figures inside `<details>`: 320 units wide.
- Phone text: 11.25 units, so it renders at 11 px or more at 390. The anatomy figure's mono coverpoint headers are 11 units.

No visible word, title, caption, aria-label or reading order changed. G2 passed on every figure.

### Figures

1. figure@21 (still figure@21), "Anatomy of a coverage model: from covergroup type to percentage".
   - Idea: one sample travels through the model, and every bin that lists it gains a hit.
   - Focal: the sample pill "one sample: addr = 2, op = READ" (`data-fig-focus="one-sample"`). It is raised, with a 2.25 outline and a neutral glow.
   - Changed:
     - Type, instance and result boxes are neutral glass; the result box was emerald and the type box indigo.
     - The hit bins and the hit cross cell are cyan at rest.
     - The coverpoint boxes are wells.
     - The phone composition stacks the coverpoint boxes side by side under the pill, with the cross below.
   - Gate: PASS. G5 112 texts (min 7.87:1), 88 marks (min 4.22:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: edda98a8e.
2. figure@287 (now figure@437), "How a coverpoint builds the bins it counts".
   - Idea: ignored values are removed after distribution, so q[1] empties and leaves the denominator.
   - Focal: the dashed "dropped" q[1] box in step 4 (`q1-dropped`). Its glow is a stroke ring, not a fill.
   - Changed:
     - Step rows have faint rules.
     - Value cells are neutral plates. The ignored 3, 4 and 5 are dashed and struck.
     - The phone composition keeps the five steps with the cells under each step label.
   - Gate: PASS. G5 184 texts (min 7.00:1), 136 marks (min 5.08:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: 11e5ce641.
3. figure@408 (now figure@814), auto bins then ignore.
   - Idea: auto bins are built first; ignore empties auto[0:1], which is dropped.
   - Focal: a ring around auto[0:1] in the "after ignore" row (`auto01-emptied`).
   - Changed:
     - The cells moved 11 units below their names so the ring clears the name.
     - The desktop viewBox height went from 142 to 148.
     - The phone composition is 196 units tall.
   - Gate: PASS. G5 116 texts (min 7.77:1), 100 marks (min 5.39:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: 9a50f85e5.
4. figure@493 (now figure@1056), "g needs the 5 at the very next sample; n accepts it later".
   - Idea: the same rule, two streams, two outcomes.
   - Focal: stream B's sample-5 cyan cell (`b-closing-5`, full strength). The amber 3s and the cyan 5s follow the caption.
   - Changed:
     - Sample cells are neutral plates.
     - On the phone the step is 44 units and the cells 36, so "g: no 5" clears "n +1". The phone composition is 179 units tall.
   - Gate: PASS. G5 92 texts (min 7.87:1), 44 marks (min 3.85:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: 99db4d962.
5. figure@542 (now figure@1226), "The same state trace sampled every clock and once per state change".
   - Focal: none. Waiver: the caption sets the two sampling rates side by side as equals.
   - Changed:
     - Filled pills are cyan at full strength; light mode at rest read as unfilled. Dashed pills are hollow.
     - Spacing was added between the rows. The desktop viewBox height went from 162 to 168.
     - The phone composition is 226 units tall.
   - Gate: FAIL G14 on the first run (the waiver was written as `figure@1226 — no focal part` and was not matched). PASS after the waiver used the title. G5 128 texts (min 7.87:1), 104 marks (min 3.99:1).
   - Attempts: 2 capture rounds, 2 gate runs.
   - Commit: 47eac349b.
6. figure@635 (now figure@1503), "Which listed bin values survive value resolution for p1 and p2".
   - Focal: none. Waiver: the figure answers the four rows of the table above as equals.
   - Changed:
     - The type's band is indigo.
     - Values dropped with a warning are rose, dashed and struck. Kept cells are neutral plates.
     - On the phone the b1 and b2 headers are on two lines.
     - More space was added above the key. The desktop viewBox height went from 204 to 206.
     - The phone composition is 248 units tall.
   - Gate: PASS. G5 104 texts (min 13.42:1), 292 marks (min 4.27:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: f0a91606b.
7. figure@756 (now figure@1876), "What four cross selections pick in a 3 by 3 cross".
   - Focal: none. Waiver: the caption reads the four selections as four equal rules on one grid.
   - Changed:
     - Each grid is a well.
     - Selected ● cells are cyan at rest, and unselected cells are neutral plates. Cells are inset by 1 unit, so neighbours have a visible gap.
     - Row labels end 8 units clear of the well.
     - The phone composition is two grids by two, 252 units tall.
   - Gate: FAIL G5 on the first two runs (the well outline was 2.86:1 against the touching cells at 390 light). PASS after the cells were inset. G5 136 texts (min 7.87:1), 208 marks (min 4.22:1).
   - Attempts: 3 capture rounds, 3 gate runs.
   - Commit: 54f6ed39c.
8. figure@870 (now figure@2271), "Counted bins in the LRM x1 and x2 crosses" (inside `<details>`).
   - Idea: a user-defined cross bin swallows two products, so x2 counts 3; with retain = 0 the leftover products get no bin.
   - Focal: the i_zero amber pill in x2 (`x2-i-zero`, amber at full strength, raised, glow). The pill in the retain = 0 panel is amber at rest.
   - Changed:
     - The cyan cells (automatic bins) are at rest. The cells with no bin are hollow and dashed.
     - Each 2 by 2 grid is a well.
     - Row labels end 10 units clear of the well.
     - The phone composition puts x1 and x2 side by side and retain = 0 below. It is 222 units tall at 320 wide.
   - Gate: PASS. G5 112 texts (min 7.75:1), 52 marks (min 4.22:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: 98dd7b4fd.
9. svg@954 (now svg@2476), the recap picture "A value lands in illegal first, then ignore, …" in the "Bins decide what counts" card.
   - Focal: none. Waiver (by aria-label): the card reads the four rungs as one ordered rule.
   - Changed:
     - The four rungs are plates: illegal is rose, ignore neutral, listed bins cyan (pill), and default hollow dashed.
     - `data-recap-picture="wide"` was added, with one composition (viewBox 320 by 128), `max-w-[316px]`, and text at 11.25 units.
     - The inline `style` was replaced by classes.
   - Gate: PASS. G5 20 texts (min 11.57:1), 16 marks (min 4.24:1).
   - Attempts: 1 capture round, 1 gate run.
   - Commit: e30558035.
10. figure@1117 (now figure@2656), "Final state of the addr_x_op cross after the eight transfers".
   - Idea: seven counted cells, six filled; one hole is left.
   - Focal: the dashed rose "hole" cell (`the-hole`, rose at full strength, glow ring, bold rose text).
   - Changed:
     - ● cells are cyan at rest. The ignored cell is neutral and dashed.
     - The grid is a well, and row labels end 10 units clear of it.
     - The phone composition is 218 units tall.
   - Gate: PASS. G5 72 texts (min 6.10:1), 36 marks (min 3.83:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: 883afc97d.
11. figure@1405 (now figure@3035), "From one sample to the covergroup percentage".
   - Focal: none. Waiver: the caption calls it a one-glance summary of five steps.
   - Changed:
     - The five steps are neutral plates linked by neutral closed-head arrows.
     - The step 4 bars are neutral solid fills in wells.
     - The phone composition is 370 units tall at 340 wide.
   - Gate: PASS. G5 64 texts (min 8.84:1), 60 marks (min 4.03:1).
   - Attempts: 1 capture round, 1 gate run.
   - Commit: 369f148c9.
12. figure@1719 (now figure@3440), "Why the jumbo bin vanishes on a 4-bit length field" (inside `<details>`).
   - Idea: jumbo lies wholly outside what a 4-bit field holds, so it resolves to no values and leaves the denominator.
   - Focal: the jumbo cell (`jumbo`, rose dashed at full strength, struck, glow ring).
   - Changed:
     - The type's band is indigo dashed.
     - short_pkt and long_pkt are neutral plates, inset 1.5 units inside the band.
     - The phone composition is 166 units tall at 340 wide.
   - Gate: PASS. G5 48 texts (min 13.46:1), 20 marks (min 4.50:1).
   - Attempts: 2 capture rounds, 1 gate run.
   - Commit: d0c346e61.

### Heights

Outer heights in CSS px, panel and caption included, measured from the dark default captures (device scale 2), before → after:

| visual | 390 | 1440 |
| --- | --- | --- |
| figure@21 | 545 → 656 | 467 → 680 |
| figure@437 | 377 → 484 | 297 → 452 |
| figure@814 | 221 → 366 | 192 → 322 |
| figure@1056 | 256 → 370 | 209 → 337 |
| figure@1226 | 312 → 461 | 233 → 372 |
| figure@1503 | 298 → 438 | 273 → 422 |
| figure@1876 | 360 → 431 | 319 → 483 |
| figure@2271 | 206 → 392 | 154 → 261 |
| svg@2476 (recap) | 127 → 127 | 144 → 127 |
| figure@2656 | 268 → 390 | 242 → 383 |
| figure@3035 | 429 → 547 | 370 → 562 |
| figure@3440 | 236 → 340 | 196 → 320 |

The growth at 390 has three causes:

- The new panel and title strip.
- Phone compositions that bring text from 7 to 10 px up to 11 px or more.
- The 500 px column at 1440, in place of the old 360 px cap.

Four desktop viewBox heights changed:

- figure@814: 142 → 148
- figure@1226: 162 → 168
- figure@1503: 204 → 206
- figure@1876: grid inset only; the viewBox is unchanged

The recap at 1440 is shorter because its cap is now 316 px, not 360.

### Decisions a reviewer may overturn

- The anatomy figure (21): the result box (was emerald) and the type boxes (were indigo) are neutral. Neither colour had a stated meaning. The focal part is the sample pill rather than a hit bin.
- figure@1226: the filled pills are cyan at full strength rather than at rest, because at rest they read as unfilled in light mode. The meaning comes from the caption's "filled".
- figure@2271: only the x2 i_zero pill is focal. The retain = 0 pill is amber at rest, although the caption treats the third panel as a follow-on case.
- figure@3440: the strike across the jumbo cell is new; it was not in the old figure. It follows the lesson's struck-means-removed story.
- Waivers on 1226, 1503, 1876, the recap and 3035. Each of these could instead take one focal part:
  - 1876: the A && B grid.
  - 3035: step 5.
- svg@2476 (recap): illegal is rose, listed bins cyan and default a hollow dashed plate, following the lesson's colour story rather than the old picture's paint.

### Unresolved

- figure@21 and figure@437 had small nudges after their last close look: a 4-unit header inset on the phone, and a ring glow in place of a fill glow. Both were captured again in the final run of all twelve and gated after the last edit. The final sheets for figure@21 (390 dark) and figure@437 were looked at, and no fault was seen.
- The capture helper writes BEFORE captures to `batch-10/I-SV-3A_Functional_Coverage_Fundamentals/before`. The task names a different BEFORE path; the compare sheets use the folder above.

<!-- from batch-10.parts/T2_Intermediate--I-SV-4A_SVA_Fundamentals--index.md -->
## Figures batch 10: I-SV-4A_SVA_Fundamentals

Lesson `content/curriculum/T2_Intermediate/I-SV-4A_SVA_Fundamentals/index.mdx`, gate base `626921f0eb5c`. Four
hand-drawn figures, all redrawn in the new figure look. Each passed its own gate (`--only <id>`, all 11 required
gates) on an unmodified run after its last edit, was captured at 390 and 1440 in both themes, and was looked at
next to its BEFORE capture. No waiver line was needed: each figure has a focal part named by its caption.

The lesson's colour story, used the same way in every figure:

- Disabled and cancelled (the `disable iff` story): `info` (sky), as the kit's disabled marker ⊘ already is
  (`tone: "info"` in the lesson's attempt markers). The figures' old amber for the reset wire, the pulse and the
  ⊘ is gone: amber means Z and testbench (H2).
- Sample: violet, the kit's sample marker colour (▼); drive or write: amber ◆, the kit's drive marker.
- One-bit traces: slate low, cyan high with the level fill and the flat trace band (section 13 timing rules); clocks
  the neutral at 80%, 1.5 px. The old all-cyan traces drew a 0 in the logic 1 colour.
- The attempt A2 bar is cyan at rest (the attempt band). In the camera picture the attempt line stays neutral: an
  illustration, not a waveform, and cyan next to the sky focal part read as one colour in dark mode.
- Everything else (photo, judge and E, M, R marks, dashed tick lines, wells) is neutral.

### figure@17 (now figure@17): the speed-camera picture

- Idea: the signals reach the judge only through the photo; the `disable iff` condition bypasses the photo and
  cancels the attempt in flight at once.
- Focal part: the bypass, the pulse with its arrow up to ⊘ on the attempt (`info`, glowing,
  `data-fig-focus="reset-cancels-attempt"`). The caption says "bypasses the photo ... cancels the attempt ... at once".
- What changed: glass panel with the title in the title strip (the `<title>`; there was no visible title outside the
  svg, so no sr-only copy was needed); photo and judge boxes are neutral glass objects with rim and shadow; signals
  and reset wires neutral (signals were cyan, reset amber); the pulse, the reset arrow, its arrowhead, ⊘ and the
  "pulse" label in `info`. Boxes moved up 8 units and grew 2 so "photo" keeps 4 px off the border; the attempt line
  runs at y 56 so "attempt" clears it; the wires start at x 76 (were 66) so "disable iff" clears the reset wire.
  The hop of the signals line over the reset arrow, every arrowhead and both dashed ticks are kept (H3).
  Phone composition 344 x 214, text 11.5.
- Gate: PASS after 2 runs. Run 1 failed G2 (the phone copy's ids were `isv4a-camera-s-title`, the gate wants the
  `-s` at the end) and G5 (dashed tick lines at 0.6 opacity, 2.73:1 in light); both fixed.
- Rounds of looking: 2 (round 1 had the attempt line cyan beside the sky focal part; made neutral).
- Commit 05d76babd.

### figure@96 (now figure@179): when each kind of assertion samples, evaluates and reports

- Idea: the four kinds on the time-slot ladder, read left to right.
- Focal part: the concurrent row's S in Preponed (violet, 2.5 px, glowing,
  `data-fig-focus="concurrent-sample-preponed"`). The caption ends "Only the concurrent assertion reads values from
  before anything changed."
- What changed: glass panel, no title strip (the figure has no title); the five regions sit in one well with
  dashed separators at full secondary-neutral strength; E, M, R, E+R and M+R are neutral glass discs (E+R and M+R
  15 units, the others 10, so the text keeps 4 px off the rim); "Preponed" is set at weight 600. Phone composition
  344 x 334: each row has its own well with its name left and its code right on a line above it; text 11.5 to 12.
- Gate: PASS, 1 run. Commit 2e53f0019.

### svg@188 (now svg@392, recap picture): $rose(req) is true at edge 3

- Idea: a value written on edge 2 is first sampled at edge 3.
- Focal part: the sample point on req at edge 3 (a solid violet dot on the high level, glowing,
  `data-fig-focus="edge3-sample"`), with "▼1" at weight 700.
- What changed: the waveform sits on a well with a label column; req is slate low and cyan high with the level
  fill; hollow violet sample points at edges 1 and 2 on the low level (new marks, no text); the dashed edge lines are
  broken around the "▼0", "▼0", "▼1" labels (they ran through them); ◆ moved up above the rising edge so it clears
  "▼0"; ✓ in emerald text, "$rose(req) true" at weight 600. All text 11.5 units (was 10 and 11), viewBox 320 x 196
  (was 320 x 186). One composition (recap picture, no panel), as in batch 10's other recap pictures.
- Gate: PASS, 1 run. Commit 363a18957.

### figure@492 (now figure@714): the pulse that disables A2

- Idea: a reset pulse between two edges disables the attempt in flight, though every edge samples rst_n = 1.
- Focal part: the pulse, drawn as an `info` highlight band (`fill-fig-info-fill stroke-info` at 80%, the kit's info
  band) through the time of the pulse, from rst_n down to the attempt row, with a glow on the pulse itself
  (`data-fig-focus="rst-pulse-disables-a2"`). The caption: "The short low pulse on rst_n between edges 4 and 5
  disables A2 at that moment."
- What changed: glass panel, no title strip (no title); the traces sit in a well with a label column; rst_n, req and
  ack are slate low and cyan high (all were cyan); clk neutral; "A2 waits for ack" is a cyan attempt bar at rest,
  2 units taller; the band is split around the "pulse" label so no border crosses it; "⊘ disabled" moved right of
  the band (it started inside it); edge stubs and numbers moved down 2 units to clear the taller bar. Phone
  composition 344 x 250, text 11.5, edges 43 units apart, the pulse kept between edges 4 and 5.
- Gate: PASS, 1 run (after 2 rounds of looking: round 1 had "pulse" crossing the band's sides). Commit bcdb3d5cd.

### Heights

Element heights with caption, in CSS px, from the dark captures (before → after):

| Figure | 390 | 1440 |
|---|---|---|
| figure@17 | 403 → 508 | 397 → 444 |
| figure@96 | 320 → 441 | 411 → 380 |
| svg@188 | 185 → 195 | 210 → 220 |
| figure@492 | 426 → 478 | 453 → 424 |

At 390 every figure is taller because its text was under 11 px there (figure@96 about 5 px, the others 9 to 10 px);
the phone compositions set it at 11.5. At 1440 the title strip adds height to figure@17; figures @96 and @492 are
shorter because the panel caps the drawing at 500 px (the old svgs were 520 and 560 wide). svg@188 grew 10 units
of viewBox for the 11.5-unit text.

### Decisions a reviewer may overturn

- `info` (sky) for the reset bypass, the pulse and ⊘ in two figures, taken from the kit's disabled marker. Amber is
  gone from the lesson's hand-drawn figures except the ◆ drive marker.
- The camera picture's attempt line is neutral, not cyan.
- New marks with no text: hollow and solid violet sample points on req in the recap picture.
- The info band in figure@492 is split around the "pulse" label (a gap in both sides), as the kit masks band sides
  around text.
- "Preponed" in figure@96 and "▼1" in svg@188 are bold.

### Unresolved

- None found by the gates or by eye. The full lesson gate (with G1) was not run; only `--only` runs.

<!-- from batch-10.parts/T2_Intermediate--I-SV-9_Why_UVM--index.md -->
## I-SV-9 Why UVM index (figures batch 10)

Lesson `content/curriculum/T2_Intermediate/I-SV-9_Why_UVM/index.mdx`, gate base `626921f0eb5c`.
Four hand-drawn visuals, in page order: three figures and the recap picture. BEFORE captures:
`test-results/design-previews/batch-10/I-SV-9_Why_UVM/before/`. AFTER:
`test-results/design-previews/batch-10/T2_Intermediate--I-SV-9_Why_UVM--index/after/` (390 and 1440, both themes,
with before | after compare sheets; the last capture of all four ran after the last edit). Focal waivers are in
`reports/I-SV-9_Why_UVM.md` (new file, two lines).

Colour story for the lesson's hand-drawn figures:

- Phases, classes, releases and table rows are concepts, so they are neutral glass (decision procedure step 1).
- The tier colour marks the one focal part where a figure has one (the run_phase band, the first IEEE edition).
- Rose text marks the "Silent failure" column of the recap (failure = error), header and first line of each cell.
- The old cyan, amber and indigo bands and boxes had no stated meaning and are now neutral. The old cyan uvm-core
  square is now a neutral solid square; the caption keys it by shape ("The square is ...").

None of the three figures has a title, so none has a title strip. Each is a `glass-liquid fig-panel` with a
`fig-stage`, capped at 440 or 460 px. Each keeps its 340-unit-wide viewBox as one composition: at 390 the drawing
renders about 348 px wide, so text at 11.25 units holds 11 px or more and no separate phone copy was needed. The
recap picture has no panel (the recap card is the glass), `data-recap-picture="wide"`, one composition 320 units
wide, `max-w-[316px]`. No visible word, aria-label, caption or reading order changed; G2 passed on every visual.

### Figures

1. figure@287 (still figure@287), the phase order strip (caption "The phase order this paragraph lists ...").
   - Idea: three bands in order; only the middle one takes simulation time and ends when every objection is dropped.
   - Focal: the run_phase band (`data-fig-focus="run-phase-band"`), from the caption: "Only the middle band takes
     simulation time". Raised plate, 2.5 outline in the tier colour, tier glow; the other two bands rest as neutral
     glass.
   - Changed: cyan, amber and indigo bands became neutral glass plates with rims and shadows (focal in tier colour);
     connectors kept as plain neutral lines (no arrowheads, as before); text 10.5 to 11.25 units, headings 11.5;
     viewBox 340 by 238 to 340 by 246.
   - Gate: PASS ("every required gate passed"; G5 40 texts min 11.11:1, 20 marks min 6.51:1).
   - Attempts: 1 capture round, 1 gate run. Commit 93b0111ec.
2. figure@502 (now figure@526), the two branches of the class tree.
   - Idea: transient objects on one branch, quasi-static components on the other, both under uvm_object.
   - Focal: none. Waiver: "the caption reads the two branches ... as equals and names no one class as the point".
   - Changed: amber (objects) and cyan (components) boxes became neutral glass plates with rims and shadows; the
     "extends" lines are neutral 1.5 px, the hook line kept; text 10.5 to 11.25 units, the component list at
     13.5-unit pitch; viewBox 340 by 300 to 340 by 306.
   - A first attempt put each branch in a recessed well. I removed the wells after looking: the right well became
     the largest box in the figure, which would make the caption's "the large box" ambiguous, and the two wells met
     in a double line in the middle.
   - Gate: PASS (G5 84 texts min 7.88:1, 40 marks min 6.07:1). Attempts: 2 capture rounds, 1 gate run.
     Commit ca96e898b (with the report file).
3. figure@606 (now figure@651), the to-scale timeline 2006 to 2024.
   - Idea: nearly eleven years of pre-IEEE releases came before the first IEEE edition.
   - Focal: the 1800.2-2017 dot (`data-fig-focus="first-ieee-edition"`), from the caption ("before the first IEEE
     edition") and the lesson text after it ("The first IEEE UVM standard is IEEE 1800.2-2017"). A filled dot in the
     tier colour with a glow, and its label in the tier colour; it is still filled, so the key stays true.
   - Changed: neutral axis and ticks at 1.5 px; hollow dots on a quiet gradient (still read hollow); 1800.2-2020 a
     neutral filled dot; uvm-core a neutral filled square (was cyan); leader lines `fig-fx`; text 10/10.5 to
     11.25/11.5 units; viewBox 340 by 168 to 340 by 176.
   - Gate: attempt 1 FAIL G14 "missing a stage with depth" (no gradient-filled shape: only shadows). The hollow dots
     got the quiet gradient; attempt 2 PASS (G5 84 texts min 6.68:1, 44 marks min 4.81:1).
   - Attempts: 2 capture rounds, 2 gate runs. Commit 2da5aeb4a.
4. svg@708 (now svg@768), the recap picture "Six rows ..." in the card "Six limits, six mechanisms, six failures".
   - Idea: each limit, the UVM piece that answers it, and the failure that stays silent.
   - Focal: none. Waiver: "the recap card ... reads the six rows as equals and names no one limit as the point".
   - Changed: three columns at 10 units could not hold 11 px at 316 px, so each row is now a neutral glass plate with
     two lines: limit left and UVM answer right (bold) on the first, the silent failure (rose text) and its
     consequence (0.8) on the second. Headers follow the same layout ("Limit" left, "UVM answer" right, "Silent
     failure" under "Limit" in rose). Text order in the source is unchanged. `data-recap-picture="wide"`, viewBox 340
     by 236 to 320 by 310.
   - After the first capture the gap before each second-line piece was too wide (width estimate) and the descenders
     sat about 3 units from the plate edge; plates grew from 34 to 36 units and the gaps were tightened.
   - Gate: PASS (G5 116 texts min 6.01:1, 32 marks min 6.51:1). Attempts: 3 capture rounds, 1 gate run.
     Commit 52b9faadb.

### Heights (CSS px, both themes equal)

| Visual | 390 before → after | 1440 before → after |
|---|---|---|
| figure@287 | 379 → 392 | 362 → 391 |
| figure@502 → 526 | 524 → 532 | 479 → 506 |
| figure@606 → 651 | 305 → 322 | 325 → 315 |
| svg@708 → 768 (recap) | 219 → 306 | 249 → 306 |

Every change comes from text that was under 11 px at 390 (10 to 10.5 units at about 1.02 px per unit) being raised
to 11.25 units, plus the panel and stage padding. The recap grew most because its three columns became two-line
rows. At 1440 the figures are capped at 440 or 460 px where they were 400 to 520 px, so the 1440 heights move with
the cap.

### Decisions a reviewer may overturn

- The class tree has no hue. Both branches are UVM library classes on the testbench side; colouring one would say
  they differ by side, and the caption gives the old amber and cyan no meaning.
- The run_phase band and the 2017 dot take the tier colour as the focal mark (as in I-UVM-1B), not a role or state
  hue.
- The recap's silent failures are rose text as errors. The old figure had no colour there. If that reads as
  decoration, it can return to neutral with no word changing.
- The recap's three-column table is now a two-line row per limit; the "Silent failure" header sits under "Limit".
- The single composition per figure (no phone copy): checked at 390, the smallest text is 11 px or more (G6 0
  samples under 11 px on every visual).

### Unresolved

- Only `--only` gate runs were made; no full lesson gate was run, so G1 was not checked for these figures.
- The lesson's kit figures and interactives were not touched.

### Review fixes

- Recap svg@768, row 3 (art lens, H2): rose means "silent failure" (the rose column header), but row 3 coloured only
  "no raise: ends at 0" rose and left "no drop: hangs" grey at 0.8, so the second failure read as a neutral result.
  Both are failure modes (lesson text and the svg's aria-label). "no drop: hangs" now takes the same rose text
  token. No word, position or height changed. The BEFORE figure had no colour on either piece.
- Looked at the fresh capture (after-fix folder) at 390, 1280 and 1440 in both themes: the two rose pieces keep a
  clear gap of about 20 px; nothing else moved.
- Gate: `--only svg@768 --base 626921f0eb5c` PASS (G2 0 differences, G5 min 6.01:1, G6 0 samples under 11 px,
  G7 0 new literal paints, G11 to G17 0 findings).

<!-- from batch-10.parts/T2_Intermediate--I-UVM-2C_Configuration_and_Resources--index.md -->
## Figures batch 10: I-UVM-2C_Configuration_and_Resources

Lesson `content/curriculum/T2_Intermediate/I-UVM-2C_Configuration_and_Resources/index.mdx`, gate base `626921f0eb5c`.
One hand-drawn figure, the recap picture of "Who wins a config_db lookup", redrawn in the new figure look. It passed
its own gate (`--only svg@318`, every required gate) on an unmodified run after its last edit, was captured at 390 and
1440 in both themes, and was looked at next to its BEFORE capture. No waiver line was needed: the figure has a focal
part named by the recap's rule.

### svg@318 (still svg@318): three filters, then precedence

- Idea: `get()` keeps only entries that pass the three filters (exact field, exact type, matching scope glob); among
  those the highest precedence wins, which during build is 1000 minus the context depth.
- Focal part: the build precedence box ("build: precedence = 1000 − depth of cntxt"),
  `data-fig-focus="build-precedence"`. The recap's rule: "the highest precedence wins: during build that is the
  highest context (1000 minus depth)"; the explorer debrief above it opens on the same point (999 beats 998 although
  the env's `set()` ran later).
- What changed:
  - No panel and no title strip: the recap card is already glass, and the figure has no visible title (only its
    aria-label). `data-recap-picture="wide"` added, so the card puts the picture beside the rule only when the
    picture gets 320 px (as in I-SV-1's recap).
  - The three filter chips are neutral glass objects (quiet gradient, lit rim, soft shadow); they were cyan outlines.
  - New neutral connector: a stem from each chip joins a bar that leads, with an arrowhead, into the precedence well
    ("then precedence"). No text on it.
  - The two precedence boxes sit in one well. The build box is the focal part: neutral glass, 2.5 px outline, raised
    shadow, neutral glow, its first line at weight 600. It was an emerald tint.
  - The "before or after build" box keeps its dashed neutral outline at rest (H3).
  - All text 11.5 units (was 11 and 10), so it is 11.36 px at 390. viewBox 320 x 168 (was 320 x 150).
- Gate: PASS after 2 runs. Run 1 failed G2: I had put the ✓ of "scope glob ✓" in an emerald tspan, and the gate
  read the string as "scope glob ". The tspan was removed; run 2 passed all gates (G5: 28 texts, min 7.43:1;
  32 marks, min 6.51:1; G6: 0 phone samples under 11 px).
- Rounds of looking: 1 (plus a re-capture after the G2 fix). Checked by eye at 390 and 1440 in both themes: every
  label keeps clear of its box border; the arrowhead ends on the well's top edge.
- Commit 99e835b94.

### Heights

Rendered svg size, CSS px, from the captures (before → after):

| Figure | 390 | 1440 |
|---|---|---|
| svg@318 | 316 x 148 → 316 x 166 | 359 x 168 → 359 x 188 |

The growth (18 px at 390, 20 px at 1440) comes from making the text legible: the 10-unit lines were 9.9 px and the
11-unit lines 10.9 px at 390. There is one composition, no phone copy: at 11.5 units the one drawing keeps 11 px at 390.

### Decisions a reviewer may overturn

1. **The figure is neutral.** The old cyan filters and emerald build box had no meaning in this lesson: cyan is
   "active / 1" and emerald is "match". The focal build box is neutral glass with a neutral glow, as in I-SV-1's
   recap and parameterized-classes. A case can be made for emerald on the ✓ of "scope glob ✓" (a match), but
   colouring only the glyph splits the string and fails G2, so it stays neutral.
2. **The connector from the filters to the precedence well is new.** It is an unlabelled neutral line with an
   arrowhead, added to show "three filters, then precedence". It can be removed with no word changed.
3. **The build box as the focal part.** The figure could also be read as two equal precedence cases. I took build
   from the recap rule and the debrief. If a reviewer reads them as equals, drop `data-fig-focus` and the glow and add
   the waiver line "no focal part: the two precedence cases are equals".

### Unresolved

- None in this figure. The precedence numbers (1000, 999, 998, 997) are an ordered scale that could take the fuchsia
  ramp, but a ramp mark needs its value beside it, and the numbers share one text line; I did not split it.

<!-- from batch-10.parts/T4_Expert--E-PSS-1_Portable_Stimulus_Standard--index.md -->
## E-PSS-1_Portable_Stimulus_Standard (figures batch 10)

Lesson `content/curriculum/T4_Expert/E-PSS-1_Portable_Stimulus_Standard/index.mdx`, gate base `626921f0eb5c`. Waiver
and focal lines are in `../../reports/E-PSS-1_Portable_Stimulus_Standard.md` (new file). BEFORE captures:
`test-results/design-previews/batch-10/E-PSS-1_Portable_Stimulus_Standard/before/`; AFTER captures (390 and 1440, both
themes): `test-results/design-previews/batch-10/T4_Expert--E-PSS-1_Portable_Stimulus_Standard--index/after/`. All three
figures were looked at in both themes at 390 and 1440 against BEFORE.

### Figures (page order)

1. figure@92 (now figure@92), the release timeline, no title. Idea: the PSS releases in order; 3.0 is the current
   standard and 3.1 only a draft. Focal: the 3.0 dot (`data-fig-focus="current-standard"`), from the caption ("The
   larger, darker dot is the current standard"). Changed: panel (`glass-liquid fig-panel`, `fig-stage`, capped at
   480 px, no title strip because the figure has no title); the 3.0 dot is the one lit mark, solid tier colour with a
   2.5 outline, glow and a deeper shadow, still the largest; the other three releases are neutral glass dots (the
   cyan had no stated meaning); the draft keeps its dashed dot and the dashed line to it; the axis is the secondary
   neutral at 1.5; text from 10 to 11.5 units (was about 10.5 px at 390), second lines at 0.8. Same viewBox.
   Gate: "PASS — every required gate passed" (G17 16 views, 0 findings). Attempts: 1. Commit 6e72486aa.
2. figure@583 (now figure@597), "P(len) for burst_write", inside the answer `<details>`, no title. Idea: `dist`
   puts all the probability on 1, 4 and 8 to 16; 2, 3, 5, 6 and 7 never occur. Focal: none; waiver line ("the
   caption reads the chart as one distribution ... and names no one bar as the point"). Changed: panel capped at
   480 px; a recessed plot well; bars are solid neutral marks (`fig-solid fill-fig-generic`, shaded toward the base,
   soft shadow) instead of unexplained cyan; bars are twice as tall as before in the same proportions (20:60:13 became
   40:120:26), so the plot fills the panel instead of leaving the top third empty; text from 9 and 10 to 12 units
   (tick labels were about 9 px at 390). Same viewBox. Gate: "PASS — every required gate passed". Attempts: 1 gate run
   (one capture round before it: the first drawing left the top of the panel empty). Commit 5e12f8d31.
3. svg@725 (now svg@760), recap picture "Six timing rules, each drawn as bars over scenario time ..." in the
   VisualRecap "PSS scenario rules at a glance". Idea: each rule allows a different overlap of actions over scenario
   time. Focal: none; waiver line keyed by the svg's name (the recap card sets six rules side by side as equals; the
   key under the picture carries the reading). Changed: no panel (the recap card is the glass),
   `data-recap-picture="wide"`; each rule in its own recessed well, which replaces the old hairline separators;
   filled bars are solid neutral marks shaded toward the base, outlined bars stay hollow neutral outlines (1.5), as
   the key under the picture says; text from 11 to 12 units (was about 10.2 px at 390); rows 14 units apart (they
   were 11, and the last row of "state" sat on its separator). Gate: "PASS — every required gate passed". Attempts:
   2 (1: G14 "missing a declared focal part or a report reason": the waiver was keyed "svg@760", but the gate matches
   an svg by its name, the aria-label; keyed by the name, 2: pass). Two capture rounds (the first had the headings
   3 units under the well tops; moved down 1 unit per block). Commit 87134e8f1.

### Heights

- svg@760: viewBox 340 x 304 became 340 x 351, because text under 11 px at 390 had to become 12 units with room
  between rows. At 390 the picture goes from 284 to 327 CSS px.
- figure@92 and figure@597 keep their viewBox; each gains only the panel's padding (at 390 the captured figure,
  caption included, goes from 235 to 247 and from 298 to 306 CSS px).

### Decisions a reviewer may overturn

1. figure@92: the focal 3.0 dot takes the tier colour (amber in tier 4), as the I-SV-9 timeline of this batch did.
   In light mode it is the darker dot, as the caption says; in dark mode it is the filled, larger dot among hollow
   ones (the base was the same: a brighter cyan fill). Its label stays the primary colour, bold.
2. figure@597: the bars are neutral, not the ramp. Probability is an ordered quantity, but the height already
   carries it and the released coverage bars of I-SV-3A are neutral too. The ramp (6.7% / 10% / 30% in three steps)
   would add colour; say so if you want it.
3. svg@760: all bars neutral; the cyan on filled bars had no stated meaning (cyan is "active", and the outlined
   bars execute too). The rules are drawn as bars in recessed wells, not as a dark code screen: they are a schedule
   picture, not a waveform (H6).
4. Waiver lines for figure@597 and svg@760 (no focal part). For figure@597 the "never" values could be argued as the
   point (the prose after it: "2, 3, 5, 6 and 7 never occur"), but they are empty slots and nothing is drawn there.

### Unresolved

- No full lesson gate was run (only `--only` runs per figure). The kit figures, TimingDiagrams and interactives of
  the lesson are not part of this order and were not touched.
- The waiver for svg@760 is keyed by its full aria-label; if that label ever changes, the line must change with it.

<!-- from batch-10.parts/T4_Expert--E-SOC-1_SoC-Level_Verification_Strategies--index.md -->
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


## Independent review

Two reviewers who drew none of the figures looked at all 46 on the AFTER captures and fresh captures: one through
the art lens, one through the words lens. 33 findings: 4 faults, 29 minor. One fix round worked the faults
(I-SV-2A `82203835c` and `878e3fb51`, I-SV-9 `fdb55912d`), and a checker who had not made the fixes closed all four.
The minor findings were not worked in this batch. Ids below are those the reviewers used; current ids are in the
Result table.

| # | Lesson | Severity | Finding | Outcome |
|---|---|---|---|---|
| 1 | I-SV-2A | fault | `figure@1871`/`@1997` (now `@1853`/`@1981`): the dist code line was cut at "[4'h8:4" at 390 | fixed (`82203835c`), checked closed; G2 now fails on the split literal (item 4) |
| 2 | I-SV-2A | fault | `figure@1159`, `figure@21` panel 2, recap `svg@2988`: the dealt-card strike read as prime marks (H3) | fixed (`82203835c`), checked closed; G5 now fails on the struck digits (item 5) |
| 3 | I-SV-9 | fault | recap `svg@768` row 3: "no drop: hangs" grey beside a rose failure (H2) | fixed (`fdb55912d`), checked closed; gate PASS |
| 4 | I-SV-2A | minor | `figure@21`, `figure@1159` phone: right third of each stacked well is empty glass; figures about double in height at 390 | still open, not worked |
| 5 | I-SV-2A | minor | `figure@852` phone: rose focal outline about 3 px from the text above and below (H1) | still open, not worked |
| 6 | I-SV-2A | minor | `figure@2157`: title strip and in-drawing heading nearly the same; no hue left | still open, not worked |
| 7 | I-SV-2A | minor | `figure@1871` at 390: grew from 212 to 321 px without making the code line readable | the review fix of 1 replaced that composition (phone drawing now 348 x 184 and fully readable); height not measured again |
| 8 | I-SV-9 | minor | `figure@651`: the neutral filled uvm-core square reads as "filled: IEEE standard" by the key | still open, not worked |
| 9 | I-SV-9 | minor | recap `svg@768`: grey second pieces do not line up as a column; recap grew to 306 px | still open, not worked |
| 10 | I-SV-3A | minor | `figure@21` phone: coverpoint headers 3.5 px from the well border; the two wells nearly merge | still open, not worked |
| 11 | I-SV-3A | minor | `figure@3035`: no hue and nothing at full strength; covered bars neutral here but cyan in E-SOC-1 | still open, not worked |
| 12 | I-SV-3A | minor | `figure@437`, `@1876`, `@1503`: code lines as plain mono text on glass, not the code screen (H6) | still open, not worked (also so at base) |
| 13 | I-SV-3A | minor | `figure@1876`: "3 cells" runs into the next grid's "B" | still open, not worked (also so at base) |
| 14 | polymorphism | minor | `figure@20` phone: "OBJECT / what new built" about 100 px above the box it names; large growth | still open, not worked |
| 15 | polymorphism | minor | `figure@390`: "c.get_addr()" about 3 px from the focal plate border (H1) | still open, not worked |
| 16 | polymorphism | minor | `figure@540` at 390: ladder marks crowded into the right third | still open, not worked |
| 17 | E-PSS-1 | minor | `figure@597`: near-black bars in light; axis and well border read as a double line; "10%" at the well edge | still open, not worked |
| 18 | E-PSS-1 | minor | `figure@92`: caption's "larger, darker dot" is the brightest mark in dark (as at base) | still open, not worked |
| 19 | batch-wide | minor | Ten drawings have no hue, three only the tier focal mark; a role hue was available | for the lead (item 7) |
| 20 | I-SV-2A, I-SV-3A, I-SV-4A, I-UVM-2C | minor | Four added marks that the BEFORE did not draw | for the lead (item 8) |
| 21 | F2E | minor | `figure@208` at 390: four nested frames; both rungs cyan; the race row has a rail but no ✕ | still open, not worked |
| 22 | F2E, F3B, F3C, polymorphism, E-SOC-1 | minor | G2 fails or needs an exception and G5, G6, G17 measure nothing for five figures | for the lead (items 1 to 4) |
| 23 | I-SV-2A, polymorphism, E-PSS-1 | minor | Evidence set not clean: a stale `figure@2041` capture, partial `index.json` files, no E-PSS-1 compare images | not worked; the AFTER images other than contact sheets are deleted by this wrap job |
| 24 | I-SV-2A | fault | `figure@1871`/`@1997` phone: a 448 px drawing in an unnamed, focusable sideways-scroll box hid words at first paint | fixed (`82203835c`), checked closed |
| 25 | I-SV-3A | minor | `../reports/I-SV-3A_Functional_Coverage_Fundamentals.md`: waiver keyed `CoverageCrossExplorerVisualizer@931`, the embed is now at line 2453 | still open: the full lesson gate will flag it until the line reads `@2453` |
| 26 | I-SV-2A | minor | recap `svg@2988` (now `svg@2974`) opening tag indented by two spaces: full-lesson prose G2 fails | still open, not worked |
| 27 | polymorphism | minor | `figure@390` phone footer split into two strings: needs a G2 exception | for the lead (item 4) |
| 28 | polymorphism, I-SV-2A | minor | `figure@390` 390-light AFTER image older than the committed figure; stale `figure@2041` capture | not worked; images pruned by this wrap job |
| 29 | F2E, F3B, F3C, E-SOC-1 | minor | G2 cannot pass for these four as the gate stands; the reviewer's own parse found every word unchanged | for the lead (items 1 and 3) |
| 30 | I-UVM-2C, I-SV-4A, I-SV-2A, I-SV-3A | minor | Same four added marks as 20, from the words lens | for the lead (item 8) |
| 31 | I-SV-2A | minor | `figure@1871`/`@1997` desktop: code line 10.63 px at 1280 (was 11.0 px at base) | still open, not worked |
| 32 | I-SV-4A | minor | `svg@392`: 10.03 px at 1280 in a 279 px column (no `data-recap-picture`; not in a VisualRecap) | still open, not worked |
| 33 | E-SOC-1 | minor | `figure@695`: the focal part is a group of three glowing cells (H4) | for the lead (item 10) |

## Still open

- Gate: 10 of 46 figures fail one gate each (F2E `figure@208` two), all for the reasons in items 1 to 5. They need
  the lead's exceptions or gate changes; no job of this batch could edit the gate or its exceptions file.
- No full lesson gate (and so no G1 reading) in any of the eleven lessons. Two known full-gate failures: findings 25
  and 26.
- Lead's rulings: hue removal (item 7, finding 19), added marks (item 8, findings 20 and 30), heights outside the
  11 px rule (item 9), E-SOC-1 focal group (item 10), the scratch-gate base for E-SOC-1 (item 11).
- Minor findings not worked: 4, 5, 6, 8 to 18, 21, 31, 32.
- The lessons' interactives and kit figures were not in this batch and were not touched.
- 768 and 1280 were not captured for most figures; the reviewers' probes at 1280 found findings 31 and 32.

## Gate changes (closing stage)

The gate job of the closing stage (ruling L5) changed the gate in two commits: "Figure gates: compare HTML
pictures by words and aria, ..." (`scripts/figure-gates/source.cjs`, `scripts/figure-gates/pixels.cjs`,
`tests/scripts/figure-gates.test.ts`) and "Figure gates: reviewer G2 exceptions for three split phone strings"
(`scripts/figure-gates.exceptions.json`). No base file changed. Every change has a test that the old false failure now
passes and a test that a real fault of the same kind still fails (`tests/scripts/figure-gates.test.ts`, the four
describe blocks marked "batch 10 closing"; 54 tests pass).

1. **G2 on HTML pictures.** A `<figure>` with no svg is no longer kept as raw source in the compared prose. It leaves a
   placeholder there, and G2 compares, in order, its words (each whitespace-separated word of its text nodes, inline
   code and literal expressions, so wrapping a word in a new element is not a change) and the values of its `role`,
   `aria-*`, `alt`, `title`, `src` and `href` attributes. `aria-hidden` on an element with no words of its own is left
   out, as G2 already does in drawings. Class names, style, wrapper elements and `data-fig-*` are not compared. The
   base is derived the same way from the base commit's source, with and without `--only`. Prose outside figures is
   still compared exactly, and the placeholders keep a picture added, removed or moved a prose difference. Tests: a
   restyled picture with the same words passes; a changed, added, removed or reordered word, a changed caption, a
   changed `aria-label`, an added `role` and a changed prose character outside the figure each fail; the `--only`
   form behaves the same. Proof on the page (not committed): "Interleaving" changed to "Interleavings" inside F3B
   `figure@785` failed G2 with `figure picture: words[55] differs ("Interleaving" → "Interleavings")`; the word was
   put back and `git diff` of the lesson was empty; the rerun passed.
2. **G2 on a figure with two drawings.** The svgs of a figure are grouped into drawings: a wide copy (`hidden` with an
   `sm:`/`md:`/`lg:` display class, on the svg or a wrapper inside the figure) next to a phone copy (`sm:hidden`) is
   one drawing; every other svg is its own drawing. When the figure has as many drawings as the base did, each
   composition is compared with its own base drawing (with the base copy of the same kind if there is one); otherwise
   every composition is compared with the base's first drawing, as before. A title strip may repeat any of the base
   drawings' titles. Tests: two different drawings restyled pass; a changed word or `aria-label` in the second drawing,
   and a changed word in the first, fail; a wide and phone copy of one drawing pass against the one base drawing and a
   changed word in the phone copy fails; with two drawings of two copies each, a changed `aria-label` in the second
   pair fails.
3. **G5 on struck glyphs.** A text whose glyph box meets the box of a visible `data-fig-strike` element is measured
   against a capture with the text and the strikes hidden, that is against the surface under the strike. Other texts
   are measured as before. The per-text contrast and the per-point mark contrast are now pure functions
   (`textContrast`, `markContrast`, with `struckTexts`) so they can be tested. Tests: a struck dark digit reads below
   1.1:1 against its strike (the old reading) and above 4.5:1 against the surface; a light, low-contrast digit stays
   below 4.5:1 against the surface, struck or not.
4. **G17 on an HTML focal part.** A lesson figure with no svg that declares a focal part is now one pixel region,
   sampled for its focal marks only (texts and other paint in it are still not sampled). The focal row's CSS border is
   measured by the existing `css-border` method: the page against the page with that border made transparent, at
   points along the border. F2E `figure@208`'s amber outline measured 4.46:1 at its lowest (light) and 7.68:1 (dark).
   Tests: such a figure becomes a focus-only region and a figure with svg keeps its svg regions; a dark outline on a
   light card measures above 3:1 and a faint one below; G17 fails a focal outline at 1.6:1, an unmeasured one and a
   missing one, and passes one at 4.2:1.
5. **Reviewer exceptions** (owner `reviewer`, base `626921f0eb5c`, reason ending "(batch 10 closing, ruling L5)"):
   polymorphism-pitfalls `figure@390` "composition 2: words[11]" ("Arrows are handles."), I-SV-2A `figure@1853` and
   `figure@1981` "composition 2: words[0]" (the first half of the dist line). Before writing them the joined words of
   every composition of each figure were checked identical to the base; they are.

Gate lines, `--only`, base `626921f0eb5c`, one run at a time, http://127.0.0.1:3211:

| Lesson | Figure | Before (batch head) | After |
| --- | --- | --- | --- |
| F2E_First_Self_Checking_Testbench | figure@208 | FAIL — 2 of 11 (G2, G17) | PASS — every required gate passed (G17: 16 views, 0 findings) |
| F3B_Scheduling_Regions | figure@785 | FAIL — 1 of 11 (G2) | PASS — every required gate passed |
| F3C_Delta_Cycles_and_Race_Conditions | figure@1131 | FAIL — 1 of 11 (G2) | PASS — every required gate passed |
| E-SOC-1_SoC-Level_Verification_Strategies | figure@695 | FAIL — 1 of 11 (G2, 2 differences) | PASS — every required gate passed |
| I-SV-1_OOP/polymorphism-pitfalls | figure@390 | FAIL — 1 of 11 (G2) | PASS — every required gate passed (KNOWN G2, reviewer) |
| I-SV-2A_Constrained_Randomization_Fundamentals | figure@1853 | FAIL — 1 of 11 (G2) | PASS — every required gate passed (KNOWN G2, reviewer) |
| | figure@1981 | FAIL — 1 of 11 (G2) | PASS — every required gate passed (KNOWN G2, reviewer) |
| | figure@21 | FAIL — 1 of 11 (G5, min 1.01:1) | PASS — every required gate passed (G5 texts min 6.66:1) |
| | figure@1153 | FAIL — 1 of 11 (G5, min 1.01:1) | PASS — every required gate passed (G5 texts min 9.11:1) |
| | svg@2974 | FAIL — 1 of 11 (G5, min 1.03:1) | PASS — every required gate passed (G5 texts min 6.57:1) |
| I-SV-9_Why_UVM (control) | figure@287 | PASS | PASS — every required gate passed |
| I-SV-4A_SVA_Fundamentals (control) | figure@17 | PASS | PASS — every required gate passed |
| E-PSS-1_Portable_Stimulus_Standard (control) | svg@760 | PASS | PASS — every required gate passed |

What these runs still do not prove: G5 and G6 still sample nothing but the focal outline in F2E, F3B and F3C (their
text contrast rests on the drawers' measurements), and `--only` runs still do not read G1 or the full lesson's prose
(findings 25 and 26 stand).

## Closing stage (2026-12-21)

The lead (Fable) read this write-up and the 33 review findings and looked at the contact sheets of F2E
`figure@208`, F3B `figure@785`, polymorphism `figure@20`, I-SV-2A `figure@1159` and `figure@2157`, I-SV-3A
`figure@437` and `figure@3035`, I-SV-9 `figure@651`, I-UVM-2C `svg@318` and E-PSS-1 `figure@597` (390 and 1440, both
themes), then ruled. One gate job and four lesson jobs carried the rulings out, an independent reviewer looked at
their work, one fix round closed the two faults it found, a checker confirmed both closed, and this wrap job ran
the last full gate and wrote this section.

### The lead's rulings (verbatim)

Figure ids below are the ids at the batch head; lines may have moved, so grep -n first.

- L1. Hue. DESIGN.md section 14 stands: a hue inside a drawing means a role, a state or the ramp, and structure with
  no protected meaning is neutral. The hues the drawers removed because nothing gave them a meaning stay removed
  (accepted as drawn: polymorphism figure@20, figure@390, figure@540, svg@995; I-SV-2A figure@2143 priority ladder;
  I-SV-3A figure@437 and figure@814; I-SV-9 figure@526 and figure@651; I-UVM-2C svg@318; E-PSS-1 svg@760). Two
  figures had a meaning available and get it back. (a) I-SV-3A figure@3035, step 4: the covered part of each coverage
  bar is cyan, the state 'hit' that this lesson's figure@21, figure@1226 and figure@2271 and E-SOC-1 figure@695
  already use; the uncovered remainder of the addr_x_op bar stays empty and neutral. (b) E-PSS-1 figure@597: the bars
  show an ordered quantity with its value written beside them, so they take the ramp: the nine 6.7% bars
  fill-fig-ramp-1, the 10% bar fill-fig-ramp-2, the 30% bar fill-fig-ramp-4, each a solid mark (fig-ramp-mark, shaded
  as section 14 describes for a bar), full strength, no glow, no focal part (the waiver stays).
- L2. Added marks. All four are accepted as drawn, because each draws what the figure's own words already say: the
  bracket and arrow in I-UVM-2C svg@318 (its aria-label says 'Three filters, then precedence'), the hollow and solid
  sample points in I-SV-4A svg@392, the arrowhead on the repeat arc of the randc deck in I-SV-2A, and the strike
  across the jumbo cell in I-SV-3A figure@3440. Do not remove them.
- L3. Focal parts. Accepted as drawn: F2E figure@208 (the <= update row); E-SOC-1 figure@695 (the three HOLE cells as
  one focal group with one soft glow: the caption names them together and they are in the error state); every waiver
  line written by the batch.
- L4. Heights and layout accepted as drawn: F3B figure@785 +32 px at 390; E-SOC-1 +12 px at 1440; the dist bars'
  phone composition at 184 px with the code line on two lines; F2E's nested frames at 390; I-SV-9 figure@651's
  neutral square (its shape, its own label and the caption key it); E-PSS-1 figure@92 in the dark theme (the
  caption's 'darker dot' wording was there before the batch and is a content matter); code-like labels set as mono
  text on glass inside I-SV-3A's drawings (they are labels, as before; H6 is about code screens).
- L5. Gate faults. The ten gate failures are faults of the gate or need a reviewer's exception, not faults of the
  drawings; the gate job closes them (its brief lists them). After it, a figure of this batch that still fails a gate
  is a finding to fix or to report with its cause, never to waive on your own.
- L6. The E-SOC-1 base JSON written with the scratch copy of the gate (review crops skipped) is accepted, as F3A's
  was in batch 3. The wrap deletes the scratch copy.
- L7. A title strip repeats only the figure's own title and never sits directly above a visible heading that says
  the same thing: I-SV-2A figure@2143 (priority ladder) loses its strip and keeps its svg <title> and its in-drawing
  heading.
- L8. The struck dealt cards keep the full diagonal slash (one fig-solid rect with data-fig-strike each), as fixed in
  the batch.

### What each job did

Gate job (`34ad49bbd`, `1dcf2a0e5`, `b7984cd96`): the five items are written up in "Gate changes (closing stage)"
above (G2 on HTML pictures, G2 on two-drawing figures, G5 on struck glyphs, G17 on an HTML focal part, three
reviewer G2 exceptions). All ten gate failures of the batch now pass their `--only` run; 54 gate tests passed.

I-SV-3A (`e3b4683cb`, `605cabdb0`):
1. The CoverageCrossExplorerVisualizer waiver in `reports/I-SV-3A_Functional_Coverage_Fundamentals.md` re-keyed from
   `@931` to `@2453` (finding 25 closed: G14 no longer reports a missing focal part for it).
2. `figure@3035` step-4 bars made cyan (L1(a)), inset 1.5 units in their wells. The review found this first version
   used the tint recipe of a text cell (see review finding 2 below); the fix round redrew it.
3. `figure@21` phone: the two wells 8 units apart (were 2), headers 6 units from their well border (finding 10).
4. `figure@1876`: the left grids' counts moved 14 units in, clear of the next grid's name (finding 13).

I-SV-2A (`7791d9062`, `55ce8f8d4`):
1. Recap `svg@2973` (was `svg@2974`) un-indented by two spaces; the full-lesson G2 passes (finding 26 closed).
2. `figure@846` phone: the rose outline now about 5 units clear of the text above and below (finding 5).
3. `figure@2143`: title strip removed (L7); the phone arrow moved from x 18 to x 22 and the rotated label from x 15 to
   x 14 after G5 failed on the arrow crossing the label (finding 6).
4. `figure@21` and `figure@1153` phone compositions redrawn: height at 390 1136 to 1040 and 994 to 890 CSS px; full
   strike kept (L8), arrowhead kept (L2) (finding 4, partly: still taller than the base).
5. `figure@1853` and `figure@1981`: panel cap 458 to 500, code line 11.65 px at 1280 (finding 31).
6. Fresh captures in `close/`; the stale `after/sheet--figure@2041.png` deleted (findings 23 and 28, for I-SV-2A).

E-PSS-1, I-SV-4A, F3C, E-SOC-1 (`0ea041f60`, `03f515fde`, `4e00565ae`, `6ae016f7c`, `b725748a0`, `7c5b16380`,
`03233fdd3`):
1. E-PSS-1 `figure@597` bars on the ramp (L1(b)): ramp-1, ramp-2, ramp-4, solid, no glow. The drop shadow under the
   bars was removed because G5 read each bar against its own shadow (light marks 2.36:1 before, 3.89:1 after).
2. E-PSS-1 `figure@597`: one axis line (the well's bottom border) and "10%" about 10 units from the border
   (finding 17).
3. I-SV-4A recap `svg@392`: `data-recap-picture="wide"` added; at 768 and 1280 the card now stacks (+146 and +126
   px) and the text is 12.94 px (was 10.03 px at 1280) (finding 32).
4. F3C and E-SOC-1: no edits; prose checks and full gates only.

Polymorphism, I-SV-9, I-UVM-2C, F2E, F3B (`c3c5157d2`, `87afb7531`, `82174535f`, `ae88b4a6b`, `1a9a9edd4`,
`6433af35f`, `778855cfb`):
1. Polymorphism `figure@20` phone: "OBJECT / what new built" moved down onto the object box (finding 14).
2. Polymorphism `figure@390`: the focal rows centred on their plate, 4.4 to 4.8 px each side at 390 and 1440, not
   measured at 640 (finding 15); the stale AFTER sheet replaced (finding 28, for polymorphism).
3. I-SV-9 recap `svg@768`: all six second pieces start at x 124 (finding 9).
4. I-UVM-2C, F2E, F3B: no edits; full gates only. The job overwrote a batch-8 job's `gates.sh` in a shared scratch
   folder, so batch 8's round-3 script ran this job's gate command instead of its own; the three full-gate results
   below come from that run (same command, this worktree, after the last edit). The job reported it to the lead.

Every lesson job proved that no prose changed: outside the batch's `<figure>` and `<svg>` blocks each lesson is
identical to the base, and the full-lesson G2 agrees where it ran.

### Full lesson gates

One full run (`node scripts/figure-gates.cjs <lesson> --base 626921f0eb5c --url http://127.0.0.1:3211`, no `--only`)
per lesson after the last edit to it. The wrap job ran only I-SV-3A again, because its `figure@3035` changed in the
review fix (`143fb0850`) after its job's full run; every other lesson's figures were unchanged after its job's run.
The G2 change of the fix round (`82ff66036`) came after the F2E, F3B and F3C full runs; it touches only HTML pictures
and its own `--only` runs of the three pictures passed.

| Lesson | Result | Each failure and whose it is |
| --- | --- | --- |
| E-PSS-1 | PASS, 17 of 17 | none |
| I-UVM-2C | PASS, 17 of 17 | none (2 REVIEW G14 lines on ConfigDbExplorer, another lane) |
| I-SV-3A (wrap rerun) | FAIL, 1 of 17 | G14 CoverageCrossExplorerVisualizer `@2453` "first drawing pixels 3.53% changed (floor 5.5%)": another lane's interactive, untouched. G1 21/21 new, G2 0 differences, G5 1512 texts min 5.30:1, 1304 marks min 3.55:1. 2 REVIEW G14 lines on CovergroupBuilder `@784` (another lane) |
| F3C | FAIL, 1 of 17 | G14, 16 findings on 8 visuals of other lanes, unchanged against the base; `figure@1131` has none |
| polymorphism-pitfalls | FAIL, 1 of 17 | G9: ESLint cannot parse the lesson MDX; the same error at the base, not in a figure |
| I-SV-2A | FAIL, 2 of 17 | G1 "2 old": ConstraintSolverVisualizer `@1029` (another lane) and the batch's `figure@2143`, which G1 counts as old only because ruling L7 removed its title strip (G1's `styled` needs a strip when an svg `<title>` exists). G14: 10 findings, all on ConstraintSolver interactives (another lane) |
| F2E | FAIL, 2 of 17 | G1: `figure@390`, `figure@580` (hand-drawn, not in this batch) and XCheckLab `@530`, `@1271` (another lane). G14: untouched visuals. None is `figure@208` |
| F3B | FAIL, 4 of 17 | G1 9 old visuals, G5 and G6 in SvaSequenceWaveformVisualizer `@744`, G14 untouched visuals. None is `figure@785` |
| I-SV-4A | FAIL, 1 of 17 | G1 reads the batch's recap `svg@392` as old. The job's cause: G1's source reader splits a `<text>` with `<tspan>`s into separate words while the page joins them; the tspans were there at the base. Not verified by the reviewer. A gate fault on a batch figure, not waived |
| E-SOC-1 | not completed | two tries hit the 15-minute limit; browser gates (G1, G3, G5, G6, G10 to G17) unread; G2 (0 differences), G4, G7, G8, G9 pass. The last browser reading of `figure@695` is the gate job's `--only` PASS |
| I-SV-9 | not completed | three tries; the browser page closed during the browser pass; G2 (0 differences), G4, G7, G8, G9 pass; cause not found. Its batch figures pass their `--only` runs |

### Independent review of the closing stage

One reviewer who made none of the changes read the diffs, the captures and the gate code: 11 findings, 2 faults and
9 minor.

| # | Severity | Where | Finding | Outcome |
| --- | --- | --- | --- | --- |
| 1 | fault | gate G2 on HTML pictures (`source.cjs`, `34ad49bbd`) | Only words and role/aria/alt/title/src/href were compared, so a renamed element, a hiding class, `hidden`, inline `display:none` or a dropped `scope` passed | fixed (`82ff66036`, `623bb8efa`): element names other than div and span, hidden words (hiding classes with any variant, `hidden`, `inert`, hiding inline style) and table and language attributes are now compared; 5 new tests, 3 of them fail on the old code; 59 of 59 pass. Checker: **closed**; every evidence case now fails, controls fail, wrappers still pass |
| 2 | fault | I-SV-3A `figure@3035` step 4 (L1(a)) | The covered part used the tint recipe of a text cell; its fill was 1.03:1 (dark) and 1.14:1 (light) against the empty part, so only an outline said "covered" | fixed (`143fb0850`, `ef890b2fa`): each covered part is a solid `fill-fig-cyan` bar with a shade overlay and the lit rim; the remainder stays an empty neutral well. Checker: **closed**; fill against remainder 8.28:1 dark, about 3.9:1 light; `--only` PASS (marks min 3.55:1) |
| 3 | minor | I-SV-2A `figure@2143` evidence | The `close/` captures predate the arrow fix | not refixed; the reviewer's capture at the head (390, both themes; label clear of the shaft) was copied into `close/` by this wrap job as `sheet--figure@2143--at-head-390.png` |
| 4 | minor | I-SV-2A full gate G1, `figure@2143` | Removing the strip (L7) makes G1 call the ladder old; no exception or G1 change was written | open: needs a G1 reviewer exception or a G1 change for a strip-less titled panel (gate owner) |
| 5 | minor | I-SV-4A, E-SOC-1, I-SV-9 full gates | No clean full-lesson result on batch figures (see the table above) | open |
| 6 | minor | gate G5 struck glyphs (`pixels.cjs`) | Nothing bounds what may carry `data-fig-strike`; a plate marked so would be measured as if absent | open (no figure does this today); a bound such as "a strike is a thin rect or line" is for the gate owner |
| 7 | minor | gate G2 smaller loosenings (`source.cjs`) | (a) a strip may repeat any base drawing's title; (b) picture attributes compared as one flat list; (c) a space between adjacent elements is not seen | open, not worked |
| 8 | minor | I-SV-3A `figure@1876` | Only the left grids' counts moved; the right grids' counts stay flush, so the repeat is uneven | open, not worked |
| 9 | minor | I-SV-2A `figure@1853`, `figure@1981` | Widened to 500 px while the lesson's other ten panels stay at 458 | open, not worked |
| 10 | minor | polymorphism `figure@20` at 390 | The moved heading shares its baselines with the arrow label to its left, reading as one row | open, not worked |
| 11 | minor | I-SV-4A recap `svg@392` stacked | The 360 px picture sits left with about 240 px empty beside it; I-SV-2A's wide recaps carry a centring `marginLeft` clamp | open, not worked |

The checker also noted, for the gate owner: G2 on HTML pictures still passes `scale-0`, `text-[0px]` and
`opacity-[0]` (and, as written in the F2E part account, zero size with overflow hidden, off-screen position and
clip); and `hidden={false}` on an element with words fails G2 although the code comment says it should pass (a
false failure). No figure of this batch uses any of these.

### Checks run by the wrap job

- `npx tsc --noEmit -p .`: 0 errors.
- `npm run validate:content`: 112 MDX files and 30 lab manifests valid; search index up to date.
- Vitest (`--maxWorkers 1`, `NODE_OPTIONS='--require @prisma/client'`): `tests/scripts/figure-gates.test.ts` 59 of
  59; with the tests that read these lessons (`tests/qa/curriculumCoverageAudit.spec.ts`,
  `tests/qa/sourceMetadataAudit.spec.ts`, `tests/components/LessonMdxPipeline.test.tsx`,
  `tests/search/search-engine.test.ts`) 124 passed, 2 skipped.
- The full I-SV-3A gate above.

### Still open after the closing stage

- I-SV-2A full G1 on `figure@2143` (closing finding 4): needs a G1 exception or change; only the gate owner may write
  it.
- I-SV-4A full G1 on recap `svg@392` (tspan words split by the source reader): a gate fault to fix, cause not
  verified by the reviewer.
- E-SOC-1 and I-SV-9 have no complete full-lesson run; they need a longer limit or a quieter machine.
- Gate hardening for the gate owner: closing findings 6 and 7, and the checker's `scale-0`, `text-[0px]`,
  `opacity-[0]` and `hidden={false}` notes.
- Minor layout findings not worked: closing findings 8 to 11; first-review finding 4 (I-SV-2A phone grids still
  taller than the base), 16 (polymorphism `figure@540`), 21 (F2E: both rungs cyan, race row without a ✕); 15 measured
  at 390 and 1440 only, not at 640.
- Two choices a reviewer may still overturn: I-SV-4A `svg@392` stacking at 768 and 1280 (taller card), E-PSS-1
  `figure@597` without its drop shadow.
- Failures on other lanes' visuals (G14 in F2E, F3B, F3C, I-SV-2A, I-SV-3A; G1 in F2E, F3B, I-SV-2A; G5 and G6 in
  F3B's SvaSequenceWaveformVisualizer) and polymorphism's G9 MDX parse error predate or lie outside this batch.
- Gate report files written by the full runs (`reports/*.partial.json`, `reports/E-PSS-1_...json`,
  `reports/I-UVM-2C_...json`, and changes to the tracked F3B and F3C `.partial.json`) are left uncommitted in the
  worktree.
- The batch-8 `gates.sh` overwritten by the oop-uvm job is lost; batch 8 has to rerun its round-3 gates.

## Last items (2026-12-21)

One Opus worker closed the items the closing stage left open, in the order the lead gave. Every gate run below used
base `626921f0eb5c`, http://127.0.0.1:3211, one browser job at a time. Captures are in each lesson's `close/` folder
under `test-results/design-previews/batch-10/` (not committed).

| # | Item | What was found | What changed | Gate line after |
| --- | --- | --- | --- | --- |
| 1 | I-SV-4A recap `svg@392`, full G1 "old" | The gate was wrong, and the closing job's account of the cause was right. G1 read the picture as `stale` (all other marks of the new look were present: recap, stage, tokens, no unstyled svg). `stale` compares the drawing's words in the source with its words on the page. The source reader lists every text node (`▼`, `0`), while the page reads one `textContent` per `<text>`, which joins the `<tspan>` and the digit with no space (`▼0`); the joined strings differed only by those spaces. The drawing lacks nothing. | `scripts/figure-gates/browser.cjs`: `reconcile` compares the two word lists with all whitespace removed. G2 still compares the words and their spacing exactly. Tests: the split recap reads as the new look; a changed digit, a changed label and a missing label still read as stale. The new-look test failed on the old code as expected. | no full I-SV-4A run completed (see below); the G1 tests pass |
| 2 | I-SV-2A `figure@2143` (priority ladder), full G1 "old" | The only missing mark is the title strip: the figure has a panel, a stage, tokens, no unstyled svg and is not stale, and G1's `titleStrip` is false because its svg has a `<title>` and no `.fig-titlebar` (rulings L7, L9). | One reviewer G1 exception in `scripts/figure-gates.exceptions.json` (owner `reviewer`, base `626921f0eb5c`, figure "The priority ladder for soft constraints", line 2143, value "old", with the reason the lead wrote). The figure tracker (`scripts/figure-tracker.cjs`) classes a hand-drawn figure by its source alone: new look when its own class, style or paint attributes use a `fig-` token. Both `figure@2143` and `svg@392` do, so the tracker already counts both as new look; it reads no title strip and no word match, so no tracker change is needed. | no full I-SV-2A run completed (see below), so the exception is not yet seen working on the page |
| 2a | I-SV-2A `figure@1853` and `figure@1981` (dist bars), panel cap | At the lesson's 458 px cap the drawing is 440 px wide at 1280 (scale 1.222), so the code line needs 9.0 units for 11 px; at 9.05 units it is 347.6 units long, which does not fit the old 352-unit code screen with 4 px clear on both sides. | Both panels back to `maxWidth: 458`; the code screen widened from x 4, width 352 to x 2, width 356 (the viewBox is 360); the code line at 9.05 units from x 6.4. Measured in the browser at 1280: 11.06 px, 5.4 px clear on the left and 5.0 px on the right, in both figures. The phone compositions are unchanged. | no full run (see below); measured in the browser |
| 2b | I-SV-2A `figure@2143` captures | The `close/` captures predated the arrow fix. | Recaptured at 390 and 1440, both themes; `close/sheet--figure@2143.png` replaced and the stopgap `sheet--figure@2143--at-head-390.png` deleted. Fresh sheets of `figure@1853` and `figure@1981` replaced theirs too. | none needed |
| 3 | I-SV-3A `figure@1876`, cross counts | The left counts sat 12 units (wide) and 21 units (phone) in from their grid's right edge; the right counts sat 2 units past it (wide) and 4 units in (phone). | The right grids' counts ('3 cells', '5 cells') moved to x 342 (wide) and x 318 (phone), so all four counts sit 12 or 21 units in from their own grid's edge. The left counts did not move: 22 units (about 30 px at 1440) and 26 units (about 27 px at 390) clear of the next grid's name. DOM order unchanged. | no full run (see below); looked at in captures |
| 4 | polymorphism `figure@20` phone | 'OBJECT / what new built' shared its baselines (84, 99) with 'the arrow is the / handle h' and sat at mid-width. | The heading moved to x 6 (flush left like 'LABEL / the declared class'), baselines 88 and 103, directly above the object box (box top 108, 5 units clear). To make room the arrow now leaves the pill at its right end (x 94, 66 to 106) and its label sits beside the pill (x 118, baselines 51 and 66), so no two labels share a baseline. Words, DOM order and height unchanged. | no full run (see below); looked at in captures |
| 5 | I-SV-4A recap `svg@392`, stacked card | The 360 px picture sat at the left of the stacked card. | I-SV-2A's `marginLeft: "clamp(0px, (100% - 440px) * 9999, (100% - 360px) / 2)"` added. Measured: 179 px each side at 768, 139 px each side at 1280; at 390 and in the two-column card at 1440 the margin is 0, as before. Captures of the svg and of the whole card at 390, 768, 1280 and 1440, both themes. | no full run (see below); measured and looked at in captures |
| 6a | G5 struck glyphs | Anything carrying `data-fig-strike` was hidden for the surface capture. | `scripts/figure-gates/pixels.cjs`: a strike counts only when it is a rect whose smaller side (its own `width` and `height`, not its rotated box) is at most 3 units, or a line whose stroke width is at most 3 units (`thinStrike`, `splitStrikes`). Only thin strikes are hidden for the surface capture; any other marked element stays in it, so text over it is measured against it, and the G5 line names it ("data-fig-strike element(s) not thin, read as paint"). Tests: the batch's 1.2 x 30 rotated rect and a 1.5-unit line are strikes; a 40 x 16 plate, a 3.5 x 30 bar, a 6-unit line and a path are paint and are named. I-SV-2A `--only`: `figure@21` PASS (G5 texts min 6.66:1), `figure@1153` PASS (9.11:1), `svg@2973` PASS (6.57:1), the same minimums as before. | as listed |
| 6b | G2 hiding on HTML pictures | `scale-0`, `text-[0px]` and `opacity-[0]` were not hiding classes; `hidden={false}` and `inert={false}` read as hiding because a literal `false` comes back as "false", not "{false}". | `scripts/figure-gates/source.cjs`: `scale-0` (and `scale-x-0`, `scale-y-0`), `text-[0px]` (also `[0]`, `[0em]`, `[0rem]`) and `opacity-[0]` (also `[0%]`) with any variant prefix are hiding classes; `hidden={false}` and `inert={false}` are not hiding. Tests: each new class, with and without a variant, fails; `hidden={false}`, `inert={false}` and `scale-95 text-[11px] opacity-[0.8]` pass; `hidden={true}` and `inert={true}` still fail. Both new tests failed on the old code as described. | `tests/scripts/figure-gates.test.ts` 65 of 65 |

Known limits of G2, not worked (item 6c): a title strip may repeat the title of any of the base's drawings of the
figure, not only the one it heads; an HTML picture's word-bearing attributes are compared as one flat list in
document order, so an attribute moved to another element with the same value passes; whitespace between adjacent
elements is not seen, so two words joined or split across an element boundary pass. The G1 change of item 1 adds one
of the same kind: G1's word match (which decides only whether a rendered drawing is the source drawing) ignores
spacing; G2 still compares spacing.

### Full lesson gates (last items)

No full-lesson run completed in this pass. From about 12:15 local time the full runs' first `page.goto` hung in both
theme contexts, while `--only` runs and a minimal Playwright navigation to the same pages worked.

| Lesson | Runs | Result |
| --- | --- | --- |
| E-SOC-1 | 2 tries, 30 minutes each on the gate | Not completed. Try 1 was still in the browser pass when the 30-minute limit stopped it (exit 124; "Target page, context or browser has been closed" from that stop). Try 2: `page.goto` sent no request for 6.5 minutes, then failed with "Target page ... closed" (exit 2). G2 (0 differences), G4, G7, G8 and G9 pass in both tries. |
| I-SV-9 | 1 try (stopped after 7 minutes of a hung `page.goto`) | Not completed. Where it stops: the first `page.goto` of the browser pass, in both theme contexts, before Chromium sends the request (the dev server logged no request; `navigating to` never logged; renderers idle at about 12 MB). The `--only figure@287` run right after it navigated in 3 s and passed every required gate. G2 (0 differences), G4, G7, G8, G9 pass. |
| I-SV-2A | 4 starts | Not completed. Three hung the same way at the first `page.goto`. One, run with Playwright's protocol log for 100 s, navigated in 2 s and was measuring when its limit ended it. Moving G4, G8 and G9 after the browser pass (tried, not committed) did not stop the hang. In the protocol log of the last hung run the driver sends a steady stream of `Runtime.callFunctionOn ... __playwright__binding__controller__.deliverBindingResult` calls to the new pages and never sends `Page.navigate`. The gate exposes no binding of its own (Playwright 1.58.2), so this points at Playwright or Chromium under this machine's load, not at a lesson or figure. |
| I-SV-4A, I-SV-3A, polymorphism-pitfalls | not started | The run was stopped with the tool budget nearly spent. |

The `--only` runs that did complete in this pass: I-SV-2A `figure@21`, `figure@1153` and `svg@2973` (item 6a, after the
G5 change) and I-SV-9 `figure@287`, all PASS, every required gate passed. Logs are kept in the worker's scratch folder
and are not committed.

### Still open after the last items

- Full-lesson gates for I-SV-2A, I-SV-4A, I-SV-3A, polymorphism-pitfalls, I-SV-9 and E-SOC-1. Until one runs, G1 has
  not been seen on the page reading I-SV-4A `svg@392` as the new look or taking the `figure@2143` exception, and the
  edits of items 2a, 3, 4 and 5 have been measured and looked at but not gated. The edited figures to gate with
  `--only` at least are I-SV-2A `figure@1853` and `figure@1981`, I-SV-3A `figure@1876`, polymorphism `figure@20` and
  I-SV-4A `svg@392`.
- The navigation hang described above; it needs a quieter machine or a closer look at Playwright 1.58.2.
- Report files from gate runs: the tracked F3B and F3C `.partial.json` files are restored. Ten untracked files
  (`*.partial.json` of E-SOC-1, F2E, polymorphism, I-SV-2A, I-SV-3A, I-SV-4A, I-SV-9 and I-UVM-2C, and the full-pass
  `E-PSS-1_...json` and `I-UVM-2C_...json`) are still in the worktree. They are not committed, because the repo keeps
  full-pass `<lesson>.json` files only for the released Tier 1 lessons (F1A, F1B, F1C, F2A). The worker's request to
  delete them was refused by the session's permission check; the lead should delete them.
- Unchanged from the closing stage: the minor layout findings not worked (first-review findings 4, 16 and 21), the two
  choices a reviewer may overturn, other lanes' failures, and the lost batch-8 `gates.sh`.

### Lead's gate runs after the last items (2026-12-21, 13:04 to 14:33)

Run by the lead, one at a time through the browser slot, on the branch head `8cc2ba95b`, port 3211.

`--only` runs on the seven figures the last items touched, all PASS: I-SV-2A `figure@1853`, `figure@1981`,
`figure@2143`, `svg@2973`; I-SV-4A `svg@392`; I-SV-3A `figure@1876`; polymorphism-pitfalls `figure@20`.

Full-lesson runs (each completed on its first try; the navigation hang did not recur):

| Lesson | Result | What failed, and whose it is |
|---|---|---|
| I-SV-4A | PASS, 17 of 17 | G1 now accepts `svg@392` |
| E-SOC-1 | PASS, 17 of 17 | first complete run of this lesson |
| I-SV-2A | FAIL, 2 of 17 | G1 "1 old": `ConstraintSolverVisualizer @1029` (another lane; the batch's `figure@2143` is accepted now). G14: 10 findings, all on `ConstraintSolverHeatmapVisualizer` and `ConstraintSolverExplorer` (another lane, unchanged since the base) |
| I-SV-3A | FAIL, 1 of 17 | G14: `CoverageCrossExplorerVisualizer @2453`, light (another lane) |
| I-SV-9 | FAIL, 1 of 17 | G14: `InteractiveUvmArchitectureDiagram @1716`, both themes (another lane); first complete run of this lesson |
| polymorphism-pitfalls | FAIL, 1 of 17 | G9: ESLint 0/1, the MDX parse error that was there before the batch |

No failure is on a batch 10 figure. Open for a later pass: G1 reads `ConstraintSolverVisualizer` as old on the
I-SV-2A page (no `fig-panel` on the element it inspects) while the tracker, which reads the source, counts it as
new look.

## For the release

Files changed from the base (`git diff --name-only 626921f0eb5c37f267c466742e5dfaf70d144387..HEAD`, leaving out the
files that came in only with the merge of `origin/main`), 48 files, this write-up included:

Lessons (11):
- `content/curriculum/T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx`
- `content/curriculum/T1_Foundational/F3B_Scheduling_Regions/index.mdx`
- `content/curriculum/T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx`
- `content/curriculum/T2_Intermediate/I-SV-1_OOP/polymorphism-pitfalls.mdx`
- `content/curriculum/T2_Intermediate/I-SV-2A_Constrained_Randomization_Fundamentals/index.mdx`
- `content/curriculum/T2_Intermediate/I-SV-3A_Functional_Coverage_Fundamentals/index.mdx`
- `content/curriculum/T2_Intermediate/I-SV-4A_SVA_Fundamentals/index.mdx`
- `content/curriculum/T2_Intermediate/I-SV-9_Why_UVM/index.mdx`
- `content/curriculum/T2_Intermediate/I-UVM-2C_Configuration_and_Resources/index.mdx`
- `content/curriculum/T4_Expert/E-PSS-1_Portable_Stimulus_Standard/index.mdx`
- `content/curriculum/T4_Expert/E-SOC-1_SoC-Level_Verification_Strategies/index.mdx`

Gate (6):
- `scripts/figure-gates.cjs` (last items: the G5 line names a marked element that is not a thin strike)
- `scripts/figure-gates/browser.cjs` (last items: G1's word match)
- `scripts/figure-gates/source.cjs`
- `scripts/figure-gates/pixels.cjs`
- `scripts/figure-gates.exceptions.json`
- `tests/scripts/figure-gates.test.ts` (main changed it too in the merged checkpoint; this branch changes it further)

Write-ups (13) under `docs/planning/site-design-refresh-2026-11-10/cloud/`:
- `batch-10.md`, `batch-10-status.md`
- `batch-10.parts/` (11), one per lesson: `T1_Foundational--F2E_First_Self_Checking_Testbench--index.md`,
  `T1_Foundational--F3B_Scheduling_Regions--index.md`, `T1_Foundational--F3C_Delta_Cycles_and_Race_Conditions--index.md`,
  `T2_Intermediate--I-SV-1_OOP--polymorphism-pitfalls.md`,
  `T2_Intermediate--I-SV-2A_Constrained_Randomization_Fundamentals--index.md`,
  `T2_Intermediate--I-SV-3A_Functional_Coverage_Fundamentals--index.md`, `T2_Intermediate--I-SV-4A_SVA_Fundamentals--index.md`,
  `T2_Intermediate--I-SV-9_Why_UVM--index.md`, `T2_Intermediate--I-UVM-2C_Configuration_and_Resources--index.md`,
  `T4_Expert--E-PSS-1_Portable_Stimulus_Standard--index.md`, `T4_Expert--E-SOC-1_SoC-Level_Verification_Strategies--index.md`

Gate records (18) under `docs/planning/site-design-refresh-2026-11-10/reports/`:
- bases (11): `<slug>.626921f0eb5c.base.json` for E-PSS-1, E-SOC-1, F2E, F3B, F3C, I-SV-1_OOP--polymorphism-pitfalls,
  I-SV-2A, I-SV-3A, I-SV-4A, I-SV-9, I-UVM-2C;
- lesson reports with waiver lines (7): `E-PSS-1_Portable_Stimulus_Standard.md`, `F3B_Scheduling_Regions.md`,
  `F3C_Delta_Cycles_and_Race_Conditions.md`, `I-SV-1_OOP--polymorphism-pitfalls.md`,
  `I-SV-2A_Constrained_Randomization_Fundamentals.md`, `I-SV-3A_Functional_Coverage_Fundamentals.md`,
  `I-SV-9_Why_UVM.md`.

The figure tracker files were not regenerated. No component under `src/` and no diagram-kit file changed. No
captures are committed.
