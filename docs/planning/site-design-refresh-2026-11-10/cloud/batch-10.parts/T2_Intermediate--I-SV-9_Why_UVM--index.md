# I-SV-9 Why UVM index (figures batch 10)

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

## Figures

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

## Heights (CSS px, both themes equal)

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

## Decisions a reviewer may overturn

- The class tree has no hue. Both branches are UVM library classes on the testbench side; colouring one would say
  they differ by side, and the caption gives the old amber and cyan no meaning.
- The run_phase band and the 2017 dot take the tier colour as the focal mark (as in I-UVM-1B), not a role or state
  hue.
- The recap's silent failures are rose text as errors. The old figure had no colour there. If that reads as
  decoration, it can return to neutral with no word changing.
- The recap's three-column table is now a two-line row per limit; the "Silent failure" header sits under "Limit".
- The single composition per figure (no phone copy): checked at 390, the smallest text is 11 px or more (G6 0
  samples under 11 px on every visual).

## Unresolved

- Only `--only` gate runs were made; no full lesson gate was run, so G1 was not checked for these figures.
- The lesson's kit figures and interactives were not touched.

## Review fixes

- Recap svg@768, row 3 (art lens, H2): rose means "silent failure" (the rose column header), but row 3 coloured only
  "no raise: ends at 0" rose and left "no drop: hangs" grey at 0.8, so the second failure read as a neutral result.
  Both are failure modes (lesson text and the svg's aria-label). "no drop: hangs" now takes the same rose text
  token. No word, position or height changed. The BEFORE figure had no colour on either piece.
- Looked at the fresh capture (after-fix folder) at 390, 1280 and 1440 in both themes: the two rose pieces keep a
  clear gap of about 20 px; nothing else moved.
- Gate: `--only svg@768 --base 626921f0eb5c` PASS (G2 0 differences, G5 min 6.01:1, G6 0 samples under 11 px,
  G7 0 new literal paints, G11 to G17 0 findings).

## Closing stage

Commit 87afb7531. Position only; no word, aria value, role or paint changed (a diff of the changed lines with x
removed is empty on both sides).

3. Recap svg@768: the second piece of rows 1, 2, 4, 5 and 6 started at x 96, 96, 118, 91 and 91, and row 3's at 124.
   All six now start at x 124, the x that row 3 already needed. Every row fits: measured at 390 and 1440 (scale
   0.988), the first pieces end at 72 to 107 units, at least 16.8 units (16.6 px) before 124, and the second pieces
   end at 184 to 210 units, more than 100 units inside the plate's inner edge (317). No height change (viewBox 320 x 310).
- Captures: `test-results/design-previews/batch-10/T2_Intermediate--I-SV-9_Why_UVM--index/close/sheet--svg@768.png`
  (390 and 1440, both themes). Looked at it beside `after/sheet--svg@768.png`: the grey and rose second pieces now
  form one column in every row, in both themes and at both widths. The after sheet predates the review fix that made
  "no drop: hangs" rose; the close sheet shows it rose, as committed in the batch.
- Gate (`--only svg@768`, after the last edit): "PASS — every required gate passed" (G2 0 differences; G5 116 texts
  min 6.01:1, 32 marks min 6.51:1; G6 0 samples under 11 px; G11 to G17 0 findings).
- Full lesson gate (no `--only`): "FAIL — 12 of 17 gates failed", in three runs after the last edit (one started by
  another job by mistake, one by this job, and one retry). Each time the browser page closed during the browser
  pass ("Browser measurement incomplete: locator.count: Target page, context or browser has been closed", from
  `scenario` in `scripts/figure-gates/browser.cjs`), so G1, G3, G5, G6 and G10 to G17 measured nothing. The gates
  that need no browser passed: G2 (23 source instances, 0 differences), G4, G7, G8, G9. The cause was not found;
  the four `--only` runs of this lesson's batch figures pass. This is open: the lesson has no complete full-gate result.
- Prose: a script that replaces every `<figure>` and `<svg>` block with a placeholder finds the lesson outside them
  identical to the base 626921f0eb5c.
