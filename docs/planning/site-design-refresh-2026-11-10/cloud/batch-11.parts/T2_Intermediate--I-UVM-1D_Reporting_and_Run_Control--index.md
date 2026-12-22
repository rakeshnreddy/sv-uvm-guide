# I-UVM-1D Reporting and Run Control (figures batch 11)

Lesson `content/curriculum/T2_Intermediate/I-UVM-1D_Reporting_and_Run_Control/index.mdx`. Gate base `83974b99d8ba`.
BEFORE and AFTER captures (390 and 1440, both themes) in
`test-results/design-previews/batch-11/T2_Intermediate--I-UVM-1D_Reporting_and_Run_Control--index/`.

## Figures (page order)

1. figure@116 (now figure@116), the verbosity ruler (no `<title>`; aria-label "Verbosity ruler at the default
   maximum, UVM_MEDIUM (200) ..."). Idea: a message prints when its level is at or above the maximum line; below it,
   hidden. Focal: the dashed maximum-verbosity line (caption: "at or above the dashed line", "Move the line down");
   `data-fig-focus="maximum-verbosity"`, tier colour, 3 units, dashed as before, with a soft glow. Changed: figure
   panel (`glass-liquid fig-panel`, `fig-stage`), column capped at 500 px (was 440); the three printing rows are
   emerald objects at rest (body gradient, rim, shadow; emerald was already their colour, and "prints" with a ✓ reads
   as ok); the three hidden rows are recessed wells with a thin solid neutral outline (they were dashed, see the
   decisions); text 10 to 11 units raised to 11 to 11.5. No title strip: the figure has no `<title>`, so the gate
   needs none, and its visible heading stays inside the drawing. One composition: at 390 the drawing is about 348 px
   wide, so 11 units render at about 11.3 px; no phone copy needed. Literal colour classes (`fill-emerald-500/10`,
   `stroke-emerald-600`) replaced by tokens. Gate (`--only figure@116`): "PASS — every required gate passed"
   (G5 min text 7.73:1, marks 4.11:1; G6 0 samples under 11 px). Attempts: 1 gate run (after the first capture,
   the hidden-row outline went from 1.5 to 1 and the focal line from 2.5 to 3, before the gate). Commit f7b149ee5.
2. svg@1009 (now svg@1033), recap picture in the VisualRecap "Is this UVM run a pass?". Idea: a report runs
   object, handler, server, summary; a run passes only through all four gates in series. Focal: none (waiver line in
   `reports/I-UVM-1D_Reporting_and_Run_Control.md`: the card's rule says "only if all four hold", so the gates are
   equals). Changed: no panel (the recap card is the glass), `data-recap-picture="wide"`, width cap kept at 400 px
   as a class; the four path boxes and the four gates are neutral glass plates with rims and shadows (the cyan tint on
   the gates had no stated meaning; cyan means active); arrows and their marker in the secondary neutral, closed heads
   kept; the ✓ PASS chip stays emerald (pass), at rest; text 10.5 units raised to 12 (it was about 9.75 px at 390,
   now about 11.15 px). Gate (`--only svg@1033`): "PASS — every required gate passed" (G5 min text 11.57:1, marks
   4.15:1; G6 0 under 11 px). Attempts: 1. Commit e90d31bcc (with the report's waiver line).

## Heights (CSS px, figure element including caption)

- figure@116: 390: 385 to 390 (+5, the panel's frame and stage padding); 1440: 384 to 432 (+48: the column cap went
  from 440 to 500 px as in batch 3, plus the panel). Text was 10.5 to 11 px at 390 before (under the floor), so
  the change falls under the 11 px rule; the drawing's viewBox (340 x 244) is unchanged.
- svg@1033: unchanged (390: 316 x 191; 1440: 359 x 218). Same viewBox (340 x 206).

## Decisions a reviewer may overturn

1. Ruler, hidden rows: their dashed outline became a solid thin outline on a recessed well (ruling H2: the caption
   gives "dashed" to the maximum line only). The ✗ and the word "hidden" still carry the state, and the text keeps
   its 0.8 opacity from the base. If the dashed rows are read as a meaning of their own, it is a one-attribute change
   per row.
2. Ruler, the maximum line takes the tier colour (a hand-drawn focal mark that carries its own label, section 14
   rule 1). It was the foreground colour.
3. Ruler, the printing rows keep emerald (ok, ✓) at rest rather than turning neutral.
4. Recap, no focal part; the PASS chip could instead be read as the point ("Only then PASS"). It is at rest now.
5. Recap, the gates' cyan tint removed (no stated meaning).

## Unresolved

- Only `--only` gate runs were made; the full lesson gate (G1 and the lesson's kit figures and interactives) was
  not run in this job.
- The arrowheads of the recap's path touch the next box's border, as at base (the arrow lines are 13 units long);
  they were not moved.

## Closing stage

No edit. R12 only, for the recap picture marked wide, `svg@1033`.

- Whole recap card captured at 768 and 1280 in light (`close/I-UVM-1D--svg1033--card-768-light.png`,
  `close/I-UVM-1D--svg1033--card-1280-light.png`). The picture sits centred above the rule; the card does not break
  or overflow. Smallest rendered text, light (computed font size x CTM scale): 390: 11.15 px; 768: 14.12 px; 1280:
  14.12 px; 1440: 12.67 px. No fix. (The recap arrowheads that touch the next box are left as at base, R14.)
- Full lesson gate (base 83974b99d), on the lesson as committed: "FAIL — 1 of 17 gates failed". G1 FAIL "14 source
  instances, 14 rendered; 1 old — TelemetryEventBusVisualizer @359" (an interactive this batch did not touch,
  another lane's visual: batch 8 redrew it after this branch's base; recorded and left). G2 to G17 PASS (G5 132
  texts min 7.73:1, 76 marks min 4.11:1; G6 0 phone text samples under 11 px).
- R14: `reports/I-UVM-1D_Reporting_and_Run_Control.md` names no figure by tag and line; nothing to correct.
- Prose: every changed line of `git diff 83974b99d..HEAD` for the lesson lies inside a `<figure>…</figure>` or
  `<svg>…</svg>` block on its own side (checked with a script that walks the diff hunks: 5 hunks, 0 lines outside).
