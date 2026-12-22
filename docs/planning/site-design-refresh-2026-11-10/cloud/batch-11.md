# Figures batch 11: hand-drawn figures of eleven lessons

Branch `figures/batch-11`, cut from `curriculum-quality-program` at `83974b99d` (checkpoint 56). Gate bases:
`177d0b1d1` ("Figures batch 11: gate bases before any edit", only the 11 `../reports/<slug>.83974b99d8ba.base.json`
files). Every gate run used `--base 83974b99d8ba849b4bcd9b99b964f1b760bbe306`. Status: `batch-11-status.md`.
One worker per lesson file. Each figure: BEFORE capture, idea and focal part from the words, redraw with the figure
tokens, AFTER capture looked at (390 and 1440, both themes), gate with `--only`, commit. Then an independent review
(art lens and words lens), one fix round (which made no fix), a check by someone who had not drawn the figures, and
a final gate record by this wrap job. Per-lesson accounts are in `batch-11.parts/<slug>.md` (kept) and are copied
into the lesson sections below; the `no focal part:` lines the gate reads are in `../reports/<lesson>.md`.

`curriculum-quality-program` moved on to `399531bc7` (a test-timeout follow-up) after the cut; it was not merged
into this branch. The setup account counted 34 figure ids in the order; the order's capture list and the draw
accounts hold 31, and 31 are redrawn.

## Result

31 hand-drawn figures in 11 lessons are redrawn and committed. Final record (wrap job, 2026-12-21, on
`7fc26a1ed`): one unmodified `--only` gate run per figure, current ids, `--base
83974b99d8ba849b4bcd9b99b964f1b760bbe306`, `--url http://127.0.0.1:3211`, through `scripts/browser-slot.sh`, one at
a time, each with a 900 s timeout. No run needed a retry. No resource limit was reached (swap at most 9 GB of 12 GB, memory free 33% to 55%, disk at least 17 GB free).

**30 of 31 pass.** F2D_Reusable_Code_and_Parallelism `figure@2749` fails G2.

| Lesson | Figure (current id, was) | Gate's last line | Failing gate and cause |
|---|---|---|---|
| F2D_Reusable_Code_and_Parallelism | `figure@2749` | FAIL — 1 of 11 gates failed | G2: 1 source instances, default and revealed interactive figure strings, 1 differences (aria-hidden pictures, gate limit; item 1) |
| I-UVM-1C_UVM_Phasing | `svg@380` | PASS — every required gate passed |  |
|  | `svg@1223` (was `svg@1209`) | PASS — every required gate passed |  |
| I-UVM-1D_Reporting_and_Run_Control | `figure@116` | PASS — every required gate passed |  |
|  | `svg@1033` (was `svg@1009`) | PASS — every required gate passed |  |
| I-SV-2B_Advanced_Constrained_Randomization randomization-methods | `figure@20` | PASS — every required gate passed |  |
|  | `figure@333` (was `figure@183`) | PASS — every required gate passed |  |
|  | `figure@473` (was `figure@264`) | PASS — every required gate passed |  |
|  | `figure@720` (was `figure@429`) | PASS — every required gate passed |  |
|  | `figure@994` (was `figure@501`) | PASS — every required gate passed |  |
|  | `figure@1193` (was `figure@658`) | PASS — every required gate passed |  |
|  | `svg@1445` (was `svg@821`) | PASS — every required gate passed |  |
|  | `figure@1628` (was `figure@980`) | PASS — every required gate passed |  |
|  | `figure@2218` (was `figure@1406`) | PASS — every required gate passed |  |
| I-UVM-3B_Advanced_Sequencing_and_Layering virtual-sequences | `svg@1145` | PASS — every required gate passed |  |
| B-AMBA-2_Protocol_Intuition_and_Memory_Hooks | `figure@53` | PASS — every required gate passed |  |
|  | `figure@285` (was `figure@233`) | PASS — every required gate passed |  |
|  | `figure@1225` (was `figure@1119`) | PASS — every required gate passed |  |
| B-AXI-1_AXI_Channel_Architecture | `svg@388` | PASS — every required gate passed | passes, but the review's open fault: 10.08 px text at 1280 (finding 1); G6 measures 390 only |
|  | `figure@1321` (was `figure@1293`) | PASS — every required gate passed |  |
| B-AXI-2_AXI_Burst_Math | `figure@191` | PASS — every required gate passed |  |
|  | `figure@315` (was `figure@296`) | PASS — every required gate passed |  |
|  | `figure@594` (was `figure@517`) | PASS — every required gate passed |  |
|  | `figure@728` (was `figure@625`) | PASS — every required gate passed |  |
|  | `svg@829` (was `svg@690`) | PASS — every required gate passed |  |
| E-INT-1_Integrating_UVM_with_Formal_Verification | `svg@604` | PASS — every required gate passed |  |
| E-UVM-ML-1_Multi_Language_Verification | `figure@246` | PASS — every required gate passed |  |
|  | `figure@950` (was `figure@931`) | PASS — every required gate passed |  |
| E-PERF-1_UVM_Performance | `figure@59` | PASS — every required gate passed |  |
|  | `figure@132` (was `figure@107`) | PASS — every required gate passed |  |
|  | `figure@255` (was `figure@210`) | PASS — every required gate passed |  |

The gate reports are under `test-results/design-previews/codex/<slug>/` (ignored by git); the run log is kept
outside the repository with the wrap job's helper scripts.

## For the reviewer to decide (whole batch)

1. **F2D `figure@2749` fails G2, and will fail G1 in a full run.** Every svg in the figure is aria-hidden, so the
   gate finds no drawing; comparing the base with itself fails the same way (checked by the drawer and by the
   words reviewer). The heading also now carries `fig-titlebar`, which G2 rejects when its words are not a base
   `<title>`. The words reviewer's own ordered comparison found every word and its order unchanged (122 base
   tokens, 137 now, the 15 additions all `aria-hidden="true"`). Needs a recorded exception or a gate path for
   figures whose pictures are all aria-hidden (finding 18).
2. **`--only` runs do not check G1, and no full lesson gate was run in any of the eleven lessons** (finding 20).
   Expected to read as old look: E-PERF-1 `figure@59`, `figure@132`, `figure@255` (visible `<p>` title outside the
   svg, no `<title>`) and F2D `figure@2749`. No exception is recorded for them.
3. **A visible heading with no `<title>` got four treatments** (finding 17): F2D put `fig-titlebar` on its heading
   (G2 failure, item 1); E-PERF-1 built a look-alike strip by hand (a `<p>` with a tier `<span>` and an inline
   box-shadow); I-UVM-1D `figure@116` and B-AXI-1 `figure@1321` have no strip. The lead should pick one.
4. **Six recap pictures gained `data-recap-picture="wide"`** (I-UVM-1C `svg@380`, `svg@1223`, I-UVM-1D `svg@1033`,
   I-UVM-3B `svg@1145`, I-SV-2B `svg@1445`, E-INT-1 `svg@604`). That changes the whole recap card's grid (cells sit
   side by side only when each gets 360 px). No capture shows the cards at 768 or 1280 (finding 21). The one recap
   that did not get it, B-AXI-1 `svg@388`, draws its text at 10.08 px at 1280 (finding 1, the batch's fault, open).
5. **Waivers keyed by source line** (finding 19): F2D `figure@2749`, B-AMBA-2 `figure@1225`, B-AXI-1 `figure@1321`
   have no `<title>`, so their `no focal part:` lines name a line number. They match on this branch; re-check them
   after any merge that touches these lessons.
6. **Heights outside the 11 px rule** (findings 13 and 16). Many figures grew from the panel, the title strip and a
   changed width cap (440 or 480 to 500, 560 to 500), not only where text under 11 px at 390 had to become
   legible: B-AXI-2 `figure@191`, `figure@315` and E-PERF-1 `figure@255` had no small text at 390; at 1440 the
   eight randomization panels, I-UVM-1D `figure@116`, B-AMBA-2 `figure@53`, E-UVM-ML-1 `figure@246` and `@950`,
   B-AXI-2 `figure@594` and `@728` grew. B-AMBA-2 `figure@1225` is 142 px shorter at 1440 (two-by-two grid).
   Per-lesson tables are in the lesson sections. The order's rule does not mention panel chrome; the lead should
   rule whether it is allowed.
7. **Colours with no stated meaning were made neutral** (finding 14). Five randomization figures hold no hue
   inside the drawing; elsewhere cyan, violet and amber tints were dropped where the words gave them no meaning.
   Kept or added where a reading was taken: cyan for "active" (B-AMBA-2 `figure@53`, B-AXI-2 lanes, E-UVM-ML-1 5A
   bytes), indigo for data flow (I-UVM-3B, B-AMBA-2 `figure@285`, B-AXI-1 `figure@1321`), amber where the text
   names it (B-AXI-2) or for testbench (E-PERF-1 `figure@255`, E-INT-1 pill). The tier colour as a focal mark is
   violet in tier 3 and amber in tier 4, which collide with design and testbench (findings 8 and 9).
8. **The WaveDrom skin leaks a bare `text {}` rule** (finding 22) onto every page with a `ProtocolWaveform`
   (B-AXI-1 only in this batch). Both B-AXI-1 svgs override it with `[&_text]:[...:inherit]`, which makes the
   `fontSize`, `fontWeight` and `fillOpacity` attributes of their texts inert. The fix belongs in the component
   (`src/`, not editable by this batch); it should go on the backlog.
9. **Start lines moved.** Panels, gradients and phone compositions add source lines, so later figures in a lesson
   start lower than at base; the Result table gives both ids.
10. **HTML pictures.** B-AMBA-2 `figure@1225` and F2D `figure@2749` are HTML grids; G5, G6 and G17 measure nothing
    on `figure@1225` (0 samples), so its contrast rests on the token classes, not a measurement.

<!-- from batch-11.parts/T1_Foundational--F2D_Reusable_Code_and_Parallelism--index.md -->
## F2D_Reusable_Code_and_Parallelism (index)

One figure, the recall card. Gate base 83974b99d. Captures: `test-results/design-previews/batch-11/T1_Foundational--F2D_Reusable_Code_and_Parallelism--index/` (before, after; 390 and 1440, both themes).

### Figure

1. figure@2749 (still figure@2749; nothing above it changed) "F2D traps at a glance: check yourself afterwards".
   - Idea: a recall card. Nine traps from the page, one tile each, a small picture beside the rule.
   - Focal part: none. The caption reads the nine pictures as equals ("Nine rules from this page, one small picture each"). The waiver line is in `reports/F2D_Reusable_Code_and_Parallelism.md` (new file).
   - Changed: the card is a glass panel (`glass-liquid fig-panel`). The heading div keeps its id and words and now carries `fig-titlebar`, so the heading is the title strip (H10: no separate strip was added and no heading was removed). The nine tiles sit on a `fig-stage` as neutral glass plates (card at 70%, lit top edge, soft shadow from `--fig-obj-shadow`). Each picture keeps its viewBox (0 0 72 44) and is drawn at 90 by 55 instead of 72 by 44, so its 9-unit text is 11.25 px at every width (it was 9 px). Inside the pictures:
     - every literal `rgb()`/`rgba()` paint is gone, replaced by figure tokens;
     - chips are objects: an opaque card base, a body gradient at rest in their hue, a lit rim, one blurred shadow pass per picture;
     - emerald (match) is the right form: `automatic`, `$monitor b`, the two values `$fscanf` returns, the 0 to 9 boxes, threads A and B, and the "V" that matches. Rose (error) is the wrong or stopping one: the strikes through `int x = 0` and `$monitor a`, the -1, the negative range and the stop bar of `$fatal`. These hues are the same as before;
     - the strikes are thin `fig-solid` rects with `data-fig-strike` (they were lines);
     - the cyan "one time slot" band had no stated meaning, so it is now a neutral well. Its two ticks stay;
     - the amber column in the plusargs picture is now emerald ("matches"), for two reasons. Its outline crossed "+VECTORS=", and amber means testbench or Z. It is now a tint behind the lower "V", with a solid emerald tick above and below that column. The tint stops below "+VECTORS=" (G12);
     - the printed times (`%t`, `%0t`) are a log, so they now sit on the dark code screen in both themes. The screen has no outline (G5: the code border measured 1.51:1 in dark), as in I-SV-2A;
     - labels were moved to stay 3 units or more (3.75 px or more) clear of borders. The `$fatal` stop bar moved right of the text, the "new" slot widened and the A and B chips narrowed. Every string, and the order they come in, is unchanged.
   - H3: every connector, marker and arrowhead of the old pictures is kept: the `$error` arrow and head, the `$fatal` line and stop bar, the slot ticks, the dashed "replaced" and "empty" outlines, and the -9 / 0 / +9 scale. I compared BEFORE and AFTER captures part by part.
   - Gate (`--only figure@2749`, last run, unmodified after the last edit): "FAIL — 1 of 11 gates failed". G5, G6, G7, G11, G12, G13, G14, G15, G16 and G17 pass (G5: texts min 5.47:1, marks min 4.22:1). G2 fails with "figure: missing drawing or incorrect title strip". This is a gate fault, and it was there before the redraw:
     - every svg in this figure is `aria-hidden` (the pictures are decorative, and the words are HTML text beside them), so `handWords` finds no drawing and fails on `!a.versions.length`;
     - comparing the base figure with itself gives the same failure (checked with `inspectSource`/`compareWords` in node);
     - this is why the figure stayed in the old look in checkpoint 50;
     - for the same reason G2 compares none of the HTML words here. I checked them separately: every text string in the figure, in order, is identical to base;
     - G1 is not run by `--only`, but it will call this figure "old" for the same reason (`stale` when a drawing has no announced svg). It needs a reviewer exception for G1 and G2.
   - Attempts: 2 gate runs. Run 1 failed G2 (the gate fault), G5 (the code-screen outline at 1.51:1 in dark) and G12 (the emerald column crossed "+VECTORS="). The fix for run 2 was no outline on the code screen and a column starting below "+VECTORS=". There were three capture rounds. After round 1 the chips got an opaque card base, because the shadow showed through and made them grey in light.
   - Commit: 26ee2239c.

### Heights

The outer height changed only because the pictures grew from 72 by 44 to 90 by 55, so that text under 11 px at 390 became legible. The panel and title strip replace the old padded card and heading.
- 1440: 685 to 710 px (+25). The text column is 18 px narrower, so the "Printing time" tile wraps one more line.
- 390: 1290 to 1267 px (-23). The stage has less side padding than the old `p-4` card, so the tile text wraps less.

### For the reviewer (may overturn)

- G1 and G2 need an exception for this figure (the gate fault above). The alternative is to give the gate a path for a figure whose pictures are all `aria-hidden`.
- No 500 px column cap and no separate phone composition. This is an HTML grid that already reflows to one column, and every picture holds 11.25 px at 390.
- Plusargs column: amber changed to emerald (match). If you read amber as meant, it can return as a tint with no outline crossing the label.
- "One time slot": cyan changed to a neutral well.
- Printing time on the dark code screen (H6 reading: printed output is a log).
- Light mode: chips at rest are very pale, close to white with a coloured outline, because no part is focal.
- The caption now sits under the panel, flush with the column (as in F3A's card). It was inside the old card's padding.

### Unresolved

- G2 and G1 for figure@2749 stay failing until a reviewer exception or a gate change.
- No full lesson gate was run (not asked for in this job).

<!-- from batch-11.parts/T2_Intermediate--I-UVM-1C_UVM_Phasing--index.md -->
## I-UVM-1C_UVM_Phasing (index.mdx)

Route `/curriculum/T2_Intermediate/I-UVM-1C_UVM_Phasing/index`. Gate base 83974b99d. Both figures are recap pictures
inside a `VisualRecap` card, so neither has a panel or title strip: the recap card is already glass, as in batch 3
and batch 10. Neither had a `<title>` or visible title text outside the svg, so no sr-only copies were needed.
No word, aria-label or reading order changed (G2: 0 differences on both).

### Figures (page order)

1. svg@380 (id unchanged), recap picture of "Who keeps a phase alive" (aria-label "Objection count over time ...").
   - Idea: the phase does not end at the drop; it ends after the count has stayed at 0 through the drain time.
   - Focal: the drain period (`data-fig-focus="drain"`), the part the card's rule and the aria-label's "then a
     shaded drain period, then the phase ends" point at. Tier colour (it carries its own label "drain"), shaded,
     dashed outline at 2 px, soft glow.
   - Changed: the trace sits on a recessed screen (`fig-well`). The count is now a one-bit-style trace: slate where
     the count is 0, cyan where it is 1, with the cyan level fill and trace band under the high level (before: one
     cyan line). The drain was an amber literal tint with an amber dashed outline; amber means testbench or Z, so it
     is now the focal tier colour. The "phase ends" line stays dashed, neutral at 0.8. The zero axis is the
     secondary neutral at full strength. `data-recap-picture="wide"`; width cap kept at 360 px as a class. Text 10
     and 11 units raised to 11.5 (11.4 px at 390; before the 10-unit text was 9.9 px). To fit "■ phase ends" at
     11.5 units, the timeline was compressed: drop at x 176 (was 200), phase end at 222 (was 250); raise, drop,
     drain and end keep their order.
   - Gate (`--only svg@380`): run 1 FAIL G5 (the zero axis at 0.55 opacity measured 2.45:1 in light); fixed to full
     strength; run 2 "PASS — every required gate passed" (G5 20 texts min 8.09:1, 28 marks min 3.95:1).
   - Attempts: 2 capture rounds (second moved the caption from x 4 to x 6, off the edge), 2 gate runs.
   - Commit: e5fe4f8d0.
2. svg@1209 (now svg@1223), recap picture of "UVM phasing on one page" ("The nine common phases from top to bottom ...").
   - Idea: nine phases in order with their direction; the four at time 0, then run beside the twelve run-time
     phases, then the four that follow it.
   - Focal: the run box (`data-fig-focus="run"`): the card's rule and its code are about run_phase (beside the twelve
     run-time phases, ends on its objections). Neutral glass plate with a 2.5 px tier outline and a tier glow
     ring, as I-UVM-1B's recap does for CREATE.
   - Changed: every phase is a neutral glass plate (card base, quiet gradient, rim, shadow); run is the only raised
     part. The twelve run-time phases box was dashed cyan and is now a dashed neutral well (the dash kept; cyan had
     no stated meaning there). The t=0 and "when run_phase ends" brackets are the secondary neutral. Text 11 and 12
     units raised to 12 (11.15 px at 390; before 10.2 px). Plates widened from 160 to 171 units and rows from 18 to
     20 units so the longer names and arrows keep their clearance at 12 units.
   - Gate (`--only svg@1223`): run 1 "PASS — every required gate passed" (G5 72 texts min 11.57:1, 84 marks min 6.01:1).
   - Attempts: 1 capture round, 1 gate run (the reading order was checked against the original before the capture:
     t=0 and the run-time texts stay after "final", as in the source).
   - Commit: 061c4130a.

### Heights

Outer height of the recap svg in CSS px, before → after (width 316 at 390, 359 at 1440, unchanged):

| Figure | 390 | 1440 |
|---|---|---|
| svg@380 | 119 → 119 | 135 → 135 |
| svg@1209 → svg@1223 | 244 → 249 | 277 → 283 |

The only change is svg@1223: viewBox 340 × 262 → 340 × 268, because its text was 10.2 px at 390 and now is 11.15 px;
the 12-unit rows needed 6 more units.

### Decisions a reviewer may overturn

- Focal parts: the drain period in svg@380 and the run box in svg@1223 (no waiver lines; both declared with
  `data-fig-focus`). Either figure could be read as "no focal part" (a recap summary); the card's rule and code
  point at the drain and at run_phase, so I took them.
- Tier colour on the drain (svg@380) next to the cyan high level: tier 2 blue and cyan are close in hue; they are
  told apart by place (after the fall), the dash and the label "drain". If it reads as one colour, the drain can go
  neutral with a neutral glow.
- svg@380 trace on a recessed well, not the dark code screen: it was never a dark screen, and the recap examples of
  timing traces (B-AHB-1, F4C) use a well. H6 read as "keep dark screens dark".
- svg@380 timeline compressed (drop x 200 → 176, end 250 → 222) so the 11.5-unit "■ phase ends" fits inside the
  drawing.

### Unresolved

- No full lesson gate was run (only `--only` per figure). The lesson's interactives (`UvmPhasingDiagram` and
  others) were not looked at.

<!-- from batch-11.parts/T2_Intermediate--I-UVM-1D_Reporting_and_Run_Control--index.md -->
## I-UVM-1D Reporting and Run Control (figures batch 11)

Lesson `content/curriculum/T2_Intermediate/I-UVM-1D_Reporting_and_Run_Control/index.mdx`. Gate base `83974b99d8ba`.
BEFORE and AFTER captures (390 and 1440, both themes) in
`test-results/design-previews/batch-11/T2_Intermediate--I-UVM-1D_Reporting_and_Run_Control--index/`.

### Figures (page order)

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

### Heights (CSS px, figure element including caption)

- figure@116: 390: 385 to 390 (+5, the panel's frame and stage padding); 1440: 384 to 432 (+48: the column cap went
  from 440 to 500 px as in batch 3, plus the panel). Text was 10.5 to 11 px at 390 before (under the floor), so
  the change falls under the 11 px rule; the drawing's viewBox (340 x 244) is unchanged.
- svg@1033: unchanged (390: 316 x 191; 1440: 359 x 218). Same viewBox (340 x 206).

### Decisions a reviewer may overturn

1. Ruler, hidden rows: their dashed outline became a solid thin outline on a recessed well (ruling H2: the caption
   gives "dashed" to the maximum line only). The ✗ and the word "hidden" still carry the state, and the text keeps
   its 0.8 opacity from the base. If the dashed rows are read as a meaning of their own, it is a one-attribute change
   per row.
2. Ruler, the maximum line takes the tier colour (a hand-drawn focal mark that carries its own label, section 14
   rule 1). It was the foreground colour.
3. Ruler, the printing rows keep emerald (ok, ✓) at rest rather than turning neutral.
4. Recap, no focal part; the PASS chip could instead be read as the point ("Only then PASS"). It is at rest now.
5. Recap, the gates' cyan tint removed (no stated meaning).

### Unresolved

- Only `--only` gate runs were made; the full lesson gate (G1 and the lesson's kit figures and interactives) was
  not run in this job.
- The arrowheads of the recap's path touch the next box's border, as at base (the arrow lines are 13 units long);
  they were not moved.

<!-- from batch-11.parts/T2_Intermediate--I-SV-2B_Advanced_Constrained_Randomization--randomization-methods.md -->
## I-SV-2B_Advanced_Constrained_Randomization (randomization-methods)

Nine hand-drawn figures, all redrawn in the new figure look. Gate base 83974b99d. Each figure passed its own gate
(`--only <id>`, all 11 required gates, "PASS — every required gate passed") on an unmodified run after its last edit,
and was captured at 390 and 1440 in both themes and looked at next to its BEFORE capture. Captures:
`test-results/design-previews/batch-11/T2_Intermediate--I-SV-2B_Advanced_Constrained_Randomization--randomization-methods/`
(before, after). Waiver lines are in `reports/I-SV-2B_Advanced_Constrained_Randomization--randomization-methods.md`
(new file).

The lesson's colour story, used the same way in every figure:

- Changed, DIFF, a value that moves: rose, dashed where the old figure was dashed, with the ✕ kept (rose = mismatch).
- Kept, MATCH, legal: emerald, with the ✓ kept (emerald = match).
- Tickets, rolls, segments, chips, lifetimes and lanes: neutral glass plates (quiet body, `stroke-fig-generic`,
  lit rim, one blurred shadow pass). The old cyan, violet and amber tints had no stated meaning (cyan is active,
  violet is design, amber is testbench and Z, none of which these parts are), so they are neutral now (H2).
- A dashed or hollow outline keeps the meaning the caption or description gives it (T1's calls, S2's chips, the
  copied roll, lifetimes that end, excluded values, the empty bar).
- The one focal mark of figure 1 is in the tier colour (`stroke-tier-current`, glow), as in I-UVM-1B.
- Literal colour classes (`fill-cyan-500/15`, `stroke-rose-600`, `fill-rose-700` and so on) are gone; G7 found no new
  literal paints.

Every panel is `glass-liquid fig-panel` capped at 500 px, with a title strip that shows the figure's own `<title>`.
None of these figures had a visible title outside the svg, so no sr-only copies were needed, and no title strip was
removed (H10 not used). Desktop viewBoxes are unchanged. Every figure except the recap picture has a separate phone
composition (`sm:hidden`, ids ending `-s`) with text at 11.2 units or more; figures inside a `<details>` box are
320 units wide (their stage is about 322 px at 390), the others 332. Every word, title, description, caption and
aria attribute is unchanged, in the same order (G2 passed on each).

### Figures (page order)

1. figure@20 (now figure@20) "The ticket roll: three runs with the same seed".
   - Idea: inserting `x = new()` first hands a, b and c different tickets; adding it last changes nothing.
   - Focal part: run 2's inserted `x new` ticket #1 (caption: "inserting `x = new()` first hands a, b and c different
     tickets"), tier colour, 2.5 px, raised, glow, `data-fig-focus="inserted-x"`.
   - Changed: each run is a neutral glass roll and a row of ticket plates. Run 2's a, b, c tickets are rose at rest and
     dashed (✕); run 3's are emerald at rest (✓); run 3's `x new` is neutral (it was amber). The notes beside runs 2
     and 3 take rose and emerald text. Phone 332 x 264: notes under each row.
   - Gate: PASS, 1 run (2 capture rounds; the phone notes were respaced after the first). Commit f282f3e33.
2. figure@183 (now figure@333, inside details) "Legal values of int count under count < 10".
   - Idea: `count < 10` on a signed int admits every negative value, so 0 to 9 is a sliver.
   - Focal part: the magnified 0 … 9 callout, emerald at full strength, 2.5 px, raised, glow,
     `data-fig-focus="zero-to-nine"`.
   - Changed: the legal half is emerald at rest (was cyan), the excluded half a hollow dashed neutral box, the sliver a
     solid emerald mark, the magnifier lines neutral. Phone 320 x 230.
   - Gate: PASS, 1 run. Commit 3d816863b.
3. figure@264 (now figure@473, inside details) "The three randcase weightings as probability bars".
   - Idea: a branch's share is its weight over the sum; a zero weight has no width, all zeros leave nothing.
   - Focal part: none (waiver: the caption reads the three weightings as one rule).
   - Changed: each bar sits in a well; segments are neutral glass plates with a small gap (cyan, violet and amber had
     no meaning); the zero-width err mark stays a dashed line at the bar's end; the empty bar is a dashed well. Phone
     320 x 254: the weights and sum above each bar, bars full width.
   - Gate: PASS, 1 run (2 capture rounds: segment gaps and label clearance above the wells). Commit 193cb24bd.
4. figure@429 (now figure@720, inside details) "The six streams of rand join S1 S2".
   - Idea: rand join interleaves two lists and keeps each list's order: six streams.
   - Focal part: none (waiver: six equal streams).
   - Changed: S1 chips are raised neutral plates with a solid outline, S2 chips flat and dashed (the description says
     "solid chips" and "dashed chips"); each column of three streams sits in one well. Phone 320 x 186, same layout.
   - Gate: PASS, 1 run (3 capture rounds: per-stream wells touched each other, replaced by one well per column; the
     phone wells widened to clear the (0.0) and (1.0) tags). Commit 5024e3f54.
5. figure@501 (now figure@994, inside details) "Lifetime of k: automatic versus static".
   - Idea: an automatic k restarts on each pass; a static k lives for the run.
   - Focal part: none (waiver: the caption keys the dashed boxes; the two rows are a contrast).
   - Changed: three hollow dashed lifetimes against one raised neutral plate with a 2 px outline (was cyan). Phone
     320 x 130.
   - Gate: PASS, 1 run (2 capture rounds: a well around the dashed row was removed, it doubled the borders). Commit
     115a04434.
6. figure@658 (now figure@1193) "A shared object and a shallow copy, as ticket rolls".
   - Idea: two processes take turns on one object's RNG; a shallow copy repeats the same roll.
   - Focal part: none (waiver: two cases of equal weight).
   - Changed: rolls and tickets are neutral glass; the copy's roll and tickets stay hollow and dashed; the ✕ line takes
     `fill-fig-rose-text` (was a literal rose class). Phone 332 x 306: the run-order lines under the tickets, "same
     values until one is reseeded" at the bottom.
   - Gate: PASS, 1 run. Commit 1d4c73ab6.
7. svg@821 (now svg@1445), recap picture "Process P's ticket roll and the objects it seeds".
   - Idea: every new object, fork and process-level call takes the next ticket from P's roll; three of the four seed a
     roll of their own.
   - Focal part: none (waiver: the card states one rule for every kind of draw).
   - Changed: no panel (the recap card is the glass); `data-recap-picture="wide"` with the width rule of I-SV-2A's
     recap; one composition, viewBox 320 x 178 (was 345 x 170), text 11.2 to 12 units (was 9.5 to 10.5, about 8.7 px
     at 390); neutral glass tickets and roll boxes (the two cyan boxes had no meaning); the dashed seeds arrows and
     their marker are kept; the first "seeds" label sits left of its arrow so it clears "a value only".
   - Gate: PASS, 1 run (2 capture rounds: ticket and box labels were 3.5 px from their borders, so the tickets
     widened and the ticket labels went to weight 600). Commit ca52c92d1.
8. figure@980 (now figure@1628) "The bench output as a MATCH and DIFF grid".
   - Idea: read down a column; s never moves because it reseeds itself.
   - Focal part: column s (the figure's own line "Column s never moves"): its five MATCH cells at full emerald, 2.5 px,
     raised, one glow group, `data-fig-focus="column-s"` on the first.
   - Changed: MATCH cells emerald at rest (were cyan), DIFF cells rose at rest and dashed. Phone 332 x 336: each row's
     name and note on one line above its three cells.
   - Gate: PASS, 1 run (2 capture rounds: two phone row notes were moved clear of their names). Commit c1ab2c220.
9. figure@1406 (now figure@2218, inside details) "Edit 6 and edit 6 + 5 in run order: T0 and T1 take turns on A".
   - Idea: with the #0, T1 reaches A first, so T0's values from A change.
   - Focal part: T0's three calls in edit 6 + 5 (caption: "the ✕ marks the values that change"): rose bodies inside a
     rose 2.5 px frame with a glow, `data-fig-focus="t0-values-change"`.
   - Changed: T0's calls are raised neutral plates, T1's hollow and dashed (caption: "T1's calls are dashed"); the
     "#0: T0 blocked" box keeps its dotted outline; the "T0 ends" dividers stay dashed; "A's 4–6 ✕" takes
     `fill-fig-rose-text`. Lanes are drawn only where no box covers them. Phone 320 x 205.
   - Gate: PASS after 2 runs. Run 1 failed G5: four "line stroke-fig-generic" marks at 1.00:1, the lane lines measured
     where the opaque boxes cover them; run 2 passed after the lanes were split around the boxes (same look).
     Commit 6c2a2261c.

### Heights

The figure grew at every width (outer height of the figure element with its caption, in CSS px, before -> after):

| Figure | 390 | 1440 |
|---|---|---|
| figure@20 | 445 -> 568 | 372 -> 464 |
| figure@183 (now @333) | 383 -> 484 | 344 -> 435 |
| figure@264 (now @473) | 330 -> 483 | 309 -> 398 |
| figure@429 (now @720) | 310 -> 399 | 280 -> 366 |
| figure@501 (now @994) | 197 -> 282 | 190 -> 271 |
| figure@658 (now @1193) | 400 -> 590 | 350 -> 441 |
| svg@821 (now @1445) | 157 -> 177 | 178 -> 200 |
| figure@980 (now @1628) | 372 -> 564 | 330 -> 434 |
| figure@1406 (now @2218) | 411 -> 518 | 348 -> 438 |

- At 390 every old figure had text under 11 px (9.5 to 10.5 units in a 345 to 360 unit viewBox drawn 316 to 358 px
  wide: about 8.4 to 10.4 px). The phone compositions and the larger recap text are what make them taller.
- At 1440 no text was under 11 px; the growth there comes from the panel (title strip and stage padding) and the
  500 px cap (the old svgs were capped at 400 to 440 px). That is outside the letter of the height rule; it is the
  same panel and cap that batch 3 and batch 10 used. A reviewer who wants the desktop heights closer can cap these
  panels at 440 (one number per figure).

### Decisions a reviewer may overturn

- Figures 3, 4, 5, 6 and 7 are neutral apart from their protected marks: the old cyan, violet and amber tints had no
  meaning, and no part there carries a role or state. They read plainer than before; colour can come back only if
  the lesson gives a part a meaning.
- Figure 1's focal is the inserted ticket, drawn in the tier colour, not the three shifted tickets.
- Figure 8's focal part is a column of five cells, lit as one group.
- Figure 9's focal is a frame around three cells, not one cell.
- Figure 2's callout is emerald at full strength because it holds legal values; the two magnifier lines are neutral.
- The recap picture is one composition at 320 units with `data-recap-picture="wide"`; it relies on VisualRecap's
  360 px column rule, as I-SV-2A's recap does.

### Unresolved

- G1 was not run (`--only` runs do not check it); no full lesson gate was run, and the lesson's kit figures and
  interactives were not touched.
- The 1440 height growth noted above.

<!-- from batch-11.parts/T2_Intermediate--I-UVM-3B_Advanced_Sequencing_and_Layering--virtual-sequences.md -->
## I-UVM-3B Virtual Sequences (figures batch 11)

Lesson `content/curriculum/T2_Intermediate/I-UVM-3B_Advanced_Sequencing_and_Layering/virtual-sequences.mdx`. Gate base
`83974b99d8ba`. BEFORE and AFTER captures (390 and 1440, both themes) in
`test-results/design-previews/batch-11/T2_Intermediate--I-UVM-3B_Advanced_Sequencing_and_Layering--virtual-sequences/`.

### Figures (page order)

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

### Heights

Outer height of the recap svg in CSS px, before to after: 390: 149 to 180 (316 px wide both times); 1440: 169 to 205
(359 px wide both times). The viewBox went from 340 x 160 to 340 x 194. The growth comes from making the text
legible: the base text was 10 units, which is 9.3 px at 390. At 12 units it is 11.15 px, and the rows needed room
for it.

### Decisions a reviewer may overturn

1. Data bars take indigo (data flow) and cfg bars stay neutral. The lesson gives these two kinds of item no colour,
   and both are testbench items. The position words in the key ("top bar", "bottom bar") still carry the difference.
   If indigo reads as a claim about the data agent, the data bars can go neutral too, darker than the cfg bars.
2. The focal part is the in-order data bar, not the whole in-order row and not its body() tick.
3. Bars have no drop shadow, because shadows under solid bars break the gate's contrast reading (see attempts). Depth
   comes from the recessed lanes, the shade on each bar and the focal glow.
4. Four axis tick marks were added. They carry no words.
5. No state colours (pass emerald, fail rose) were used, although the page's waveforms mark the broken orders as
   fail. This figure has no ✓ or ✕ glyph, and adding one would add words.

### Unresolved

- Only the `--only` gate was run. The full lesson gate (G1 and the lesson's other visuals) was not run in this job.
- The other draw job's lesson file was modified in the same worktree during this job. It was not touched or staged.

<!-- from batch-11.parts/T3_Advanced--B-AMBA-2_Protocol_Intuition_and_Memory_Hooks--index.md -->
## B-AMBA-2_Protocol_Intuition_and_Memory_Hooks (index)

Lesson `content/curriculum/T3_Advanced/B-AMBA-2_Protocol_Intuition_and_Memory_Hooks/index.mdx`, gate base 83974b99d.
Three figures: two hand-drawn drawings and one HTML picture (the four hooks card grid). All three are in the new
figure look. Each passed its own gate (`--only <id>`, "PASS — every required gate passed") on an unmodified run after
its last edit, and was captured at 390 and 1440 in both themes and looked at next to its BEFORE capture. Captures:
`test-results/design-previews/batch-11/T3_Advanced--B-AMBA-2_Protocol_Intuition_and_Memory_Hooks--index/` (before,
after, with `compare--<id>--<theme>.png`). Ideas, focal parts and the two waiver lines are in
`reports/B-AMBA-2_Protocol_Intuition_and_Memory_Hooks.md` (new file).

Common to the two drawings: a `glass-liquid fig-panel` capped at 500 px, a title strip that shows the figure's own
`<title>` (neither figure had a visible title outside the svg, so no sr-only copies were needed and no strip was
removed), the desktop viewBox unchanged, and a separate phone composition (`sm:hidden`, ids ending `-s`) with text at
11.5 to 12.5 units. Every word, title, description, caption and aria attribute is unchanged and in the same order (G2
passed on each). No literal colour class or hex paint was added (G7).

### Figures (page order)

1. figure@53 (now figure@53) "The two-stage bridge: one AHB pipeline cycle".
   - Idea: in one AHB cycle the next transfer's address phase (the gate) runs while the current transfer's data phase
     (the bay) runs; on the next edge both move up one stage.
   - Focal part: none. Waiver: the point is the overlap of two equal stages; the caption names the gate and the bay
     as equals and moves both trucks together.
   - Changed: the gate and the bay are lit cyan plates at rest (cyan = active: both stages are in use in this one
     cycle; see decisions). The decoder and multiplexor boxes are neutral glass and keep their dashed outline (the
     caption: "The dashed boxes are the two interconnect blocks"). The links from each stage to its block are solid
     neutral lines now (they were dashed; the dash belongs to the boxes, H2). The "next edge" arrow keeps its filled
     head, neutral. Phone composition 332 x 222: the gate over the bay, each with its block beside it, the "next
     edge" arrow pointing down between them, each stage heading inside its plate (text was 9.9 px at 390).
   - Gate: PASS after 2 runs. Run 1 failed G2 (the phone copy's ids were `amba2-bridge-s-title`; the gate wants the
     base ids with `-s` at the end); run 2 passed after the ids became `amba2-bridge-title-s` and `amba2-bridge-desc-s`
     (no visible change). One capture round. Commit 9676af8b3 (with the new report file).
2. figure@233 (now figure@285, inside the details "Check: the five channels drawn ...") "Who drives VALID and READY on
   the five AXI channels".
   - Idea: VALID and the payload travel from source to destination, READY travels back; on B and R the slave is the
     source.
   - Focal part: the BREADY arrow (`data-fig-focus="bready"`), the answer to the lesson's "Predict first" question
     just above ("On the write response channel B, who drives BREADY?"). It stays dashed (dashed = READY), in the tier
     colour, 2.5 px, with a glow and its label at weight 600.
   - Changed: master and slave are neutral glass columns. The five solid VALID-and-payload arrows are indigo lit traces
     (indigo = data flow) with indigo heads; the other four dashed READY arrows are neutral. Every arrow, its
     direction and its head is kept. Payload labels moved 2 units up and READY labels 2 units down, so each keeps 4 px
     from its line and band. Phone composition 320 x 330 (the figure sits in a `<details>`, so its stage is about
     322 px at 390; text was about 10.9 px at 390).
   - Gate: PASS, 1 run (G17 16 views, 0 findings). Two capture rounds: the focal arrowhead was too large at 2.5 px
     (marker sized from the stroke) and the BREADY label sat 3.75 px from the focal line; the marker was made smaller
     and the READY labels moved down. Commit 709a4f184.
3. figure@1119 (now figure@1225) the four hooks card grid (no title; aria-labels "Hook 1: the two-stage bridge (AHB)"
   to "Hook 4 ..."). HTML picture: it stays HTML, as F3B's card grid did in batch 10.
   - Idea: each hook with its real rule and the place its picture breaks.
   - Focal part: none. Waiver: the caption reads the four cards as equals.
   - Changed: a glass panel with no title strip (the figure has no title) and a stage; the four `section` cards are
     neutral glass objects at rest (quiet gradient, 1.5 px `fig-generic` border, lit rim, resting shadow), two by two
     from 640 px (before: auto-fit, three in a row and the fourth alone under them at 1440, with empty space beside it),
     stacked in the same order on a phone. The small uppercase labels went from `text-muted-foreground` to
     `text-foreground/80`, as in F3B. Elements (`section`, `p`, `strong`), words, aria-labels and the caption are
     unchanged; only `div` wrappers and classes were added or changed.
   - Gate: PASS, 1 run. G5 and G6 measured nothing ("0 texts", the gate does not sample the text of an HTML picture);
     G17 0 views. One capture round. Commit 6602ccf49.

### Heights

Outer height of the figure element with its caption, in CSS px, before -> after (from the captures, light theme):

| Figure | 390 | 1440 |
|---|---|---|
| figure@53 | 321 -> 400 | 378 -> 423 |
| figure@233 (now @285) | 430 -> 547 | 570 -> 567 |
| figure@1119 (now @1225) | 1177 -> 1187 | 757 -> 615 |

- At 390 both drawings had text under 11 px (9.9 and about 10.9 px); the phone compositions are what make them taller.
- figure@53 at 1440 grew by 45 px from the panel and its title strip; no text there was under 11 px. That is outside
  the letter of the height rule, and it is the same panel the other jobs of this batch and batch 10 used.
- The card grid is 10 px taller at 390 (panel padding) and 142 px shorter at 1440 (two by two instead of three and one).

### Decisions a reviewer may overturn

- figure@53: the two stage plates are cyan at rest, read as "active: both stages are in use in this cycle". The
  lesson's words support it ("While truck A unloads at the bay ..., truck B stands at the gate"), but no word names a
  colour; if read as decoration they can go neutral with no word change.
- figure@53: the links from stage to block became solid (they were dashed with the boxes).
- figure@233: the focal BREADY arrow is drawn in the tier colour, which in tier 3 is the violet that also means design.
  It is a labelled focal mark (allowed by section 14), but a reviewer may prefer it neutral and heavier.
- figure@233: VALID-and-payload arrows are indigo as data flow; the caption names them only as "Solid arrows".
- The decoder and multiplexor stay neutral: the lesson calls them interconnect blocks, not part of a design it builds.

### Unresolved

- G1 was not run (`--only` runs do not check it); no full lesson gate was run. The lesson's kit figures and
  interactives were not touched.
- G5, G6 and G17 do not measure the HTML picture (figure@1225); its contrast rests on the tokens (the same classes as
  F3B's cards, measured by hand there), not on the gate.

<!-- from batch-11.parts/T3_Advanced--B-AXI-1_AXI_Channel_Architecture--index.md -->
## B-AXI-1_AXI_Channel_Architecture (index.mdx)

Route `/curriculum/T3_Advanced/B-AXI-1_AXI_Channel_Architecture/index`. Gate base 83974b99d. Two hand-drawn figures.
No word, aria-label or reading order changed (G2: 0 differences on both). Neither figure had a `<title>`, so neither
has a title strip and no sr-only copies were needed.

**Found on this page, not fixed here (see Unresolved):** the lesson's three `ProtocolWaveform` (WaveDrom) figures put
WaveDrom's skin CSS in a page-wide `<style>` whose first rule is a bare `text { font-size: 11pt; font-weight: normal;
fill-opacity: 1; font-family: Helvetica }`. It beats every presentation attribute, so on this page every hand-drawn
svg text was drawn at 14.67 user units in Helvetica, normal weight, full opacity, whatever the figure said (found
with Chrome's matched styles on the 390 page). Both redrawn svgs carry
`[&_text]:[font-family:inherit] [&_text]:[font-size:inherit] [&_text]:[font-weight:inherit] [&_text]:[fill-opacity:inherit]`
(the override B-AHB-1 already uses), and the few texts that are bold or at 0.85 set it in an inline `style`. So the
figures now draw in the site font at their own sizes. The BEFORE captures show the leaked Helvetica.

### Figures (page order)

1. svg@388 (id unchanged), the recap picture of "The handshake and its three dependencies" (aria-label "AW handshake
   and WLAST handshake both lead to BVALID; ...").
   - Idea: only three things wait across channels. BVALID waits for both the AW and the WLAST handshakes, RVALID waits
     for the AR handshake, and no arrow joins AW and W.
   - Focal: the "then BVALID may rise" plate (`data-fig-focus="bvalid-after-both"`), where the two arrows meet. The
     card's mistake line says a slave that answers on WLAST alone breaks AXI4. It is a neutral glass plate with a
     2.5 px outline in the tier colour, a tier glow ring and its text at 600. It is the only raised part.
   - Changed: the three handshake plates and the RVALID plate are neutral glass plates (card base, quiet gradient,
     rim, shadow). The old "then ... may rise" texts were loose; each now sits in a plate. The handshake boxes were
     cyan (AW, WLAST) and violet (AR) literal tints. No caption or text gives those hues a meaning, and violet means
     design and cyan means logic 1 or active, so they are neutral now. The three dashed arrows and their
     arrowheads are kept, in the strong neutral at 0.8, 1.5 px: two converge on BVALID and one runs from AR to
     RVALID. The old arrows crossed the text "handshake" in the WLAST box. They now start at the plates' right edge.
     The layout is the old one: two plates stacked on the left, converging right, with the read row under them.
     Text is 13 units (11.41 px at 390, 12.96 px at 1440). Width cap 405 px kept. No `data-recap-picture` (the old
     figure had none).
   - Gate (`--only svg@388`), last run after the last edit: "PASS — every required gate passed" (G2 0 differences;
     G5 24 texts min 10.70:1, 32 marks min 6.46:1; G6 0 under 11 px; G7, G11 to G17 0 findings).
   - Attempts: 3 capture rounds. Round 1 (12 units, 340 wide, rows stacked) was drawn while the leaked Helvetica
     rule still applied. Round 2 drew 13 units in a 340 × 136 box, 13 px taller than the old one. Round 3 went back to
     360 × 130 to keep the old height. 2 gate runs (after rounds 2 and 3), both PASS.
   - Commits: c58879b3c, then 2498d6460 (back to the old outer height).
2. figure@1293 (now figure@1321, because the recap above it gained 28 source lines), "AXI channels at a glance" (the
   recall card under Practice & Reinforce).
   - Idea: five one-way channels between master and slave (AW, W and AR out, B and R back), with the handshake and
     dependency rules under them.
   - Focal: none. Waiver line in `reports/B-AXI-1_AXI_Channel_Architecture.md`: "figure@1321 — no focal part: a recall
     card ...". The caption reads the channels and the rules as equals.
   - Changed: the bordered `<figure>` (rounded border, p-3) is now a `glass-liquid fig-panel` capped at 460 px, with a
     `fig-stage` and the caption under the panel. Master and Slave are neutral glass header plates over the two
     ends. Each channel name is on a small neutral glass chip at the master end. The five channel lines are indigo
     (data flow) with a trace band. Their arrowheads are solid indigo triangles (they were `<marker>`s in
     currentColor), and B and R still point back to the master. The descriptions sit above their lines as before.
     The three write channels and the two read channels each sit in a recessed well. The old divider line at 0.3
     became the top of a third well that holds the eight rule lines. One composition serves every width. Text is
     13 units (11.9 px at 390, about 15 px in the 460 px panel; the old 11-unit attributes would have been 9.6 px at
     390 without the leak). viewBox 380 × 352 became 380 × 399.
   - Gate (`--only figure@1321`), last run after the last edit: "PASS — every required gate passed" (G2 0
     differences; G5 84 texts min 9.17:1, 64 marks min 3.96:1; G6 0 under 11 px; G7, G11 to G16 0 findings; G17 0
     views, nothing to check). Run 1 failed G5: `fig-solid fill-fig-indigo` sat on the `<g>` that holds the five
     heads, and the gate sampled the group's whole box (1.00:1). Fixed by putting the class on each polygon.
   - Attempts: 6 capture rounds, one of them wasted: a generator error left the figure unchanged for round 3.
     Round 1 had a separate phone composition, sized with the leaked font. Descriptions
     lay on the channel chips, and one rule line was cut off at the right. After the font override, one composition
     fits. Later rounds moved the chips off the well border, put back the 4 px stage padding at 390, and tightened
     the rows. 3 gate runs: FAIL, PASS, PASS.
   - Commits: 15bfb756a (with the report waiver), then 44a8251e9 (tighter rows). The class move on the arrowheads
     came after the round-5 capture and before round 6. Round 6 is the final capture and shows it.

### Heights

Outer CSS px, before → after (from the capture records):

| Figure | 390 | 1440 |
|---|---|---|
| svg@388 | 316 × 114 → 316 × 114 | 359 × 130 → 359 × 130 |
| figure@1293 → figure@1321 | 358 × 422 → 358 × 463 | 800 × 509 → 800 × 530 |

figure@1321 is 41 px taller at 390 and 21 px taller at 1440. It now draws at its own sizes: 13 units in the site
font, which is 11.9 px at 390. With the old 11-unit sizes the text would be 9.6 px. The leaked rule hid that, and
the old figure measured 12.8 px only because of it. The extra height also holds the wells and the plate padding
(label clearance, H1). The recap card's height did not change.

### Decisions a reviewer may overturn

- Focal part of svg@388: the BVALID plate. The card's rule lists three equal dependencies, so "no focal part" is a
  fair reading too. I took the join because the card's mistake line is about it.
- The cyan and violet of the recap's handshake boxes (write and read) were dropped as hues with no stated meaning.
- The channel lines in figure@1321 are all indigo (data flow), with one colour for both directions. Direction is
  carried by the arrowheads, as before.
- The write and read wells in figure@1321 add a grouping (AW, W, B and AR, R) that the old drawing showed only by
  row order. They carry no words.
- No title strip on figure@1321: it has no `<title>`. The gate allows only strip text that is a base title, and
  "AXI channels at a glance" exists only in the aria-label and the caption.
- The font override classes on both svgs (see the top of this file).

### Unresolved

- The WaveDrom skin CSS leak (a bare `text {…}` rule from `ProtocolWaveform`) affects every other hand-drawn svg on
  this page and on any page with a `ProtocolWaveform`. It belongs to `src/components/mdx/ProtocolWaveform.tsx` or
  `WaveDromSurfaceStyle.tsx`, which this job may not edit. Until it is scoped, every hand-drawn figure on such a page
  needs the override classes.
- No full lesson gate was run, only the two `--only` runs. G1 is not checked by `--only`.
- Checked at 390 and 1440 only. At 768 the recap picture cell is narrower, so its text may be under 11 px there. G6
  checks 390 only, and the old figure had the same box.

<!-- from batch-11.parts/T3_Advanced--B-AXI-2_AXI_Burst_Math--index.md -->
## B-AXI-2_AXI_Burst_Math (figures batch 11)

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

### Figures (page order)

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

### Heights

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

### Decisions a reviewer may overturn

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

### Unresolved

- G1 was not run (`--only` runs do not check it); no full lesson gate was run. The lesson's kit figures,
  `TimingDiagram` and interactives were not touched.
- The gate records of the five runs are `test-results/design-previews/codex/B-AXI-2_AXI_Burst_Math/B-AXI-2_AXI_Burst_Math.only-{3,4,8,10,11}.json` (the folder the gate chooses); they were not committed.

<!-- from batch-11.parts/T4_Expert--E-INT-1_Integrating_UVM_with_Formal_Verification--index.md -->
## E-INT-1_Integrating_UVM_with_Formal_Verification (index)

This lesson has one figure, the recap picture in the "One library, two engines, two loops" card. Gate base 83974b99d. Captures are in `test-results/design-previews/batch-11/T4_Expert--E-INT-1_Integrating_UVM_with_Formal_Verification--index/` (before and after, 390 and 1440, both themes, with before|after compare sheets).

### Figure

1. svg@604 (still svg@604; nothing above it changed), the recap picture "fifo_props bound once and read by two engines: formal and simulation".
   - Idea: one bound property library feeds both engines. Each engine reports its own results, and two loops connect them: a counterexample (CEX) comes back as a replay test, and simulation checks every assumption.
   - Focal part: the `fifo_props, bound once` pill. The card's rule starts "One bound property library serves both engines", and the picture's aria-label starts "fifo_props is bound once and read by two engines". No waiver line was needed, so no report file was written.
   - What changed:
     - The pill is the one lit object. It is amber (testbench, its old colour), on an opaque card base with its body gradient at full strength, a 2.5 px outline, a lit rim, a raised shadow (offset 7) and the one glow. It carries `data-fig-focus="fifo-props"`. Its label is now 12.5 and weight 600.
     - The two engine boxes are neutral glass plates at rest: card base, the `fig-grad-quiet` gradient, a 1.5 px `stroke-fig-generic` outline, a lit rim and a shadow at offset 3. Before, they were a cyan tint (Formal tool) and an indigo tint (Simulation). Neither colour had a stated meaning, and cyan and indigo are protected (active, multi-bit data), so both were made neutral.
     - The branch lines from the pill are `stroke-fig-generic` at 1.5 px. Before, they were currentColor at 0.6.
     - The loops are still the strong neutral (currentColor at 0.75, was 0.7), now 1.5 px (was 1). The CEX loop is still solid and the assumption loop is still dashed (4 3). Both keep their arrowheads, directions and start and end columns.
     - Text went from 10 and 11 units to 12, and 12.5 for the two headings and the pill. The secondary lines ("every allowed trace", "only the traces run") are at 0.8 (they were 0.85).
     - The root now has `data-recap-picture="wide"` and the F3A width style (`maxWidth: 360` plus the `marginLeft` clamp). Without it, a 280 px recap cell would draw the 12-unit text under 11 px.
   - H3 check: I compared the before and after captures part by part. Every connector, arrowhead, dash and direction of the old figure is there: two branch lines, the solid CEX loop from Formal to Simulation, and the dashed loop from Simulation to Formal. Every string and their order are unchanged (G2: 0 differences).
   - H1 check: on the 390 and 1440 captures in both themes, every label is at least 4 px from every border and line. The closest is "assert: proven, bounded", about 8 px from the Formal plate's right edge at 390.
   - Gate (`--only svg@604`, one unmodified run after the last edit): "PASS — every required gate passed". Results: G2 0 differences; G5 60 texts (min 7.64:1), 28 marks (min 4.43:1), 0 below floor; G6 0 phone text samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings. G1 is not run by `--only`.
   - Attempts: 1 capture round and 1 gate run.
   - Commit: b7f9cf903.

### Heights

The viewBox went from 0 0 340 220 to 0 0 340 248, so the picture is 12.7% taller at any width. At 390 it is 316 by 231 px (was 316 by 205). At 1440 it is 359 by 263 px (was 359 by 233). The reason is text under 11 px at 390: the 10-unit lines drew at 9.3 px at 316 px, and at 12 units they draw at 11.15 px. The width did not change.

### Decisions a reviewer may overturn

- The focal part is the library pill. The other reading is "no focal part: the card names one rule across library, engines and loops", as batch 3 did for its recap pictures. Taking that reading is one edit: drop the glow and the focal outline, and add a waiver line.
- The cyan and indigo tints on the engine boxes were dropped (neutral glass). If either colour was meant to say something, it can come back without any word changing.
- The pill stays amber (testbench): `fifo_props` is checker code bound into the DUT. Its label is in the foreground colour, not amber text, so it keeps the strongest contrast on the lit body.
- `data-recap-picture="wide"` was added. It changes the recap card's grid: the two cells sit side by side only when each gets 360 px.

### Unresolved

- None for this figure. The full-lesson gate (with G1) was not run, as the job order asked for `--only`.

<!-- from batch-11.parts/T4_Expert--E-UVM-ML-1_Multi_Language_Verification--index.md -->
## E-UVM-ML-1_Multi_Language_Verification (index)

This lesson has two hand-drawn figures in this batch. Both sit inside a closed `<details>` block. Gate base 83974b99d. Captures are in `test-results/design-previews/batch-11/T4_Expert--E-UVM-ML-1_Multi_Language_Verification--index/` (before and after, 390 and 1440, both themes, with before|after compare sheets). Both figures have a focal part, so no waiver line was needed and no report file was written.

### Figures (page order)

1. figure@246 (still figure@246; nothing above it changed), "Client A waits after every call; client B makes three calls and waits once".
   - Idea: both clients end at 30 ns, but A lets simulation time advance three times and B only once. The text calls this temporal decoupling: "B let simulation time advance once instead of three times".
   - Focal part: client B's single bar, "one wait of 30 ns". The paragraph's point is B's one wait.
   - What changed:
     - The figure is in a `glass-liquid fig-panel`, capped at 500 px. The title strip shows the `<title>` text. There was no visible title before, so no sr-only copy was needed.
     - The wait bars are neutral glass plates. Each row is one card base with the `fig-grad-quiet` gradient, a lit rim and a shadow. Client A's three bars keep their own 1.5 px `stroke-fig-generic` outlines and still meet at 10 and 20 ns. A wait is a time span, which is a concept and has no role, so the bars are neutral.
     - B's bar is the focal part. It has a 2.5 px `stroke-tier-current` outline (the tier's focal mark, which carries its own label), a raised shadow (offset 7), the one glow and `data-fig-focus="one-wait"`. Its label "one wait of 30 ns" is now weight 600. The pattern (quiet body with a tier outline) is the one used for B-AXI-1's recap focal part.
     - The call dots are solid strong-neutral dots (r 4.5, was 4) with a card-coloured ring, so they read on top of the bar edges.
     - The axis and its ticks are `stroke-fig-generic` at 1.5 px (were currentColor at 1 px).
     - Text sizes went from 10 and 11 units to 12, and to 12.5 for the two row headings. The viewBox is unchanged (0 0 340 152), and so are all positions apart from the bar labels' baselines (37.2 and 89.2, centred in the 22-unit bars) and "3 calls" (x 51, was 50).
   - H3: every mark of the old figure is still there: four call dots, three abutting A bars, one B bar, the axis with four ticks, and every label in the same order.
   - H1: at 390 and 1440 in both themes, the closest pair is the B call dot and "3 calls", about 6 px apart at 390. Every label is inside its bar with more than 4 px clear.
   - Gate (`--only figure@246`, one unmodified run after the last edit): "PASS — every required gate passed". G2 0 differences; G5 48 texts (min 11.57:1), 52 marks (min 6.20:1), 0 below floor; G6 0 phone text samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings.
   - Attempts: 1 capture round, 1 gate run.
   - Commit: e6a82365e.

2. figure@931 (now figure@950; figure 1 added 19 lines), "The opcode byte ends up in addr[2] after memcpy on a little-endian host".
   - Idea: the byte 0x5A goes from the most significant position of the SV vector to host byte 3 and then into `addr[2]`, so `opcode` gets 0x34.
   - Focal part: the 5A box in the C struct row (`addr[2]`). The title and the caption say where the opcode byte "ends up": "memcpy puts ... 0x5A into addr[2]".
   - What changed:
     - The figure is in a `glass-liquid fig-panel`, capped at 500 px, with the `<title>` text in the title strip.
     - The caption says "Follow the shaded box", so the three 5A boxes are still the only shaded ones. They are now cyan bodies (followed or selected; see the decisions below). The SV and host-memory copies are at rest (`fig-grad-rest`, 1.5 px cyan outline). The `addr[2]` copy is at full strength, with a 2.5 px outline, a raised shadow (offset 7), the one glow and `data-fig-focus="opcode-in-addr2"`.
     - The other byte boxes are unshaded card plates with a 1.5 px `stroke-fig-generic` outline, a lit rim and a shadow. They have no body gradient, so "shaded" still points only at 5A.
     - The `opcode ✕` box (34) has a 1.5 px rose outline (mismatch, with the ✕ in its label as the non-colour cue) and no fill.
     - Boxes are 40 units tall (were 38), so the 12-unit sublabels stay 4 px or more above the bottom edge. Value baselines moved up 1 unit. The row headings moved up 1 unit (77 and 141), which centres them between the rows. The viewBox is unchanged (0 0 340 204).
     - Text sizes: sublabels went from 10 to 12 units, headings from 11 to 12.5. The 13-unit values are unchanged.
   - H3: the old figure had twelve boxes and no connectors. All twelve boxes are there, in the same places, with every label in the same order.
   - H1: at 390 in both themes, the headings are about 5 px from the boxes above and below. "addr 23:16" is about 6 px from its box's sides. No label touches a border.
   - Gate (`--only figure@950`, one unmodified run after the last edit): "PASS — every required gate passed". G2 0 differences; G5 108 texts (min 10.19:1), 48 marks (min 4.07:1), 0 below floor; G6 0 phone text samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings.
   - Attempts: 2 capture rounds (after the first, the headings sat about 4 px from the boxes below; they were moved up 1 unit), 1 gate run.
   - Commit: 8fd67270b.

### Heights

No viewBox changed, and neither figure has a separate phone composition. At 390 the 340-unit drawing is about 322 px wide, so the 12-unit text draws at about 11.4 px. The outer heights changed because of the panel and the title strip (which wraps to two lines at 390), and at 1440 because the width cap went from 560 to 500 px:
- figure@246: 390 from 332 x 236 to 332 x 312 px; 1440 from 774 x 298 to 774 x 351 px (the figure element; the drawing is narrower inside the panel).
- figure@950: 390 from 332 x 347 to 332 x 420 px; 1440 from 774 x 404 to 774 x 444 px.
No height changed in order to raise text above 11 px. The only geometry change was the byte boxes (38 to 40 units), which made room for the larger sublabels inside the same viewBox.

### Decisions a reviewer may overturn

- figure@246: the focal part is B's single wait. Another reading is "no focal part: the caption keys dots and bars across two equal rows". Taking that reading means dropping the glow and the tier outline and adding a waiver line.
- figure@246: the focal bar uses the tier colour (amber in tier 4) as an outline only, on a neutral body. Amber also means testbench. Client B is bench code, but client A is too and is drawn neutral, so the amber means focus here, not role.
- figure@950: the followed byte is cyan ("active": the byte the caption asks the reader to follow). Indigo (multi-bit value) was rejected because every byte in the figure is a multi-bit value. If cyan reads as logic 1 here, a tier outline on neutral bodies is the alternative, with no word changing.
- figure@950: the `opcode ✕` box got a rose outline (mismatch). Before, it was neutral.

### Unresolved

- The full-lesson gate (with G1) was not run, because the order asked for `--only` runs. The lesson's other visuals (kit figures, `DPIBoundaryInspector`) belong to other lanes and were not touched.
- In figure@246 the drawing leaves about 25 units of empty stage at the right of the 340-unit viewBox (the old figure's composition). It was kept because the method keeps the viewBox.

<!-- from batch-11.parts/T4_Expert--E-PERF-1_UVM_Performance--index.md -->
## E-PERF-1_UVM_Performance (figures batch 11)

Lesson `content/curriculum/T4_Expert/E-PERF-1_UVM_Performance/index.mdx`, route
`/curriculum/T4_Expert/E-PERF-1_UVM_Performance/index`. Gate base 83974b99d. Three hand-drawn figures, all redrawn
in the same viewBox and committed. Each passed its own `--only` gate run ("PASS — every required gate passed", 11
gates, G17 16 views), run after the last edit of that figure. Ideas and focal parts are in
`../../reports/E-PERF-1_UVM_Performance.md` (new file; no waiver lines, every figure names a focal part). BEFORE and
AFTER captures (390 and 1440, both themes) are in
`test-results/design-previews/batch-11/T4_Expert--E-PERF-1_UVM_Performance--index/`. The final AFTER captures were
taken after the last edit of all three figures, and I looked at them next to BEFORE.

Common treatment:
- **No title strip, visible title kept as text.** None of the three svgs has a `<title>`; each has an `aria-label`
  and a visible `<p>` title above it. The gate accepts a strip only when its words are a base `<title>`, so a
  `fig-titlebar` was not possible. The `<p>` keeps its words and its place (first in reading order, before the
  image) and is now the panel's head: inside `glass-liquid fig-panel`, a bottom border, and a lit indicator `<span>` in the
  tier colour with no text (the pattern of E-RISCV-1's "What a bmc pass at depth N covers"). The span has no
  `aria-hidden`: G2 counts that attribute as a changed wrapper aria (first gate run of figure 1).
- **G1 will likely read these figures as "old"** in the full lesson gate: G1 matches the rendered svg `<text>` against the
  source words, and the source words include the `<p>` title outside the svg. The `--only` runs do not check G1.
  Batch 3 moved such titles into an sr-only `<text>` and showed the `<title>` in the strip; here there is no
  `<title>` for a strip, and moving the only visible heading into the image would hide it from screen readers
  (the svg is `role="img"`), so I did not. This needs a reviewer's G1 exception or a ruling.
- Panels capped at 440 px (figure 1 was 480, figures 2 and 3 were 480 and 440); the stage uses 4 px sides under
  480 px (`max-[479px]:!px-1`). One composition each: at the new text sizes the smallest text at 390 is 11 px or
  more (G6: 0 samples under 11 px), so no phone copy was needed.
- Every word, its order, the `aria-label` and the caption are unchanged (G2 PASS). Each `figcaption` gained `mt-2`.

### Figures (page order)

1. figure@59 (still figure@59) "Three clocks of one regression job".
   - Idea: a job's wall-clock time splits into four parts, each shrunk by a different change; only "simulate" is
     CPU time that a performance fix reduces, and simulated time does not move.
   - Focal: the "simulate" part of the wall-clock bar (caption: "only the "simulate" part is the simulator's CPU
     time, the part a performance fix reduces"): neutral glass body, raised (deeper shadow), 2.5 outline in the tier
     colour, tier glow, label bold at 12. Its explanation row carries a solid tier rail beside it; the other three
     rows have quiet neutral rails (`fig-fx`).
   - Changed: the four parts are neutral glass objects with rims; they used an opacity ladder (0.1/0.2/0.3) that
     no word explained. Their x proportions are unchanged (0-70-120-300-340), and they now nearly touch, with 1 to
     2.5 units between them. I/O keeps its dashed outline. The simulated-time axis, its heading and its line sit in
     a recessed well; the well's top border takes the place of the old separator line at y 197 (H3: the separation
     is still drawn, as the well edge). The axis and its end ticks are `stroke-fig-generic` 1.5. Text went from 10
     to 11-12 units (it was about 10.5 px at 390). Second lines are at 0.85.
   - Gate: PASS. Attempts: 2 gate runs (run 1: G2 "caption or wrapper aria changed", from `aria-hidden` on the
     indicator span; removed), 2 capture rounds (round 1: "compile" touched its box at 11.5; the parts were
     widened to abut and labels set at 11).
   - Commit: 160f972a5.
2. figure@107 (now figure@132) "Five runs before the change, one after", inside the "Check your prediction" answer.
   - Idea: the one run after the change falls inside the spread of the five before, so the gain may be noise.
   - Focal: the open "after" dot (caption: "Open dot: the one run after the change, inside the spread"): still
     hollow (card fill), 2.5 outline in the tier colour, tier glow, raised; its row label "after" is bold.
   - Changed: the spread stays a shaded band at its exact limits (29.6 to 32.4), with a quiet glass gradient over
     the tint. Two dotted `fig-fx` guides drop from the spread's ends to the axis so "inside the spread" can be
     read on the after row. The five before dots are solid foreground marks (`fig-solid`) shaded toward the base
     with a soft shadow. The median bar is 2.5 wide with round caps. The axis and ticks are `stroke-fig-generic`
     1.5. Text went from 10 to 12 units. "33 s" is end-anchored at x 337 (it was centred on its tick at 330 and
     was cut at the svg edge before).
   - Gate: PASS. Attempts: 2 gate runs (run 1: G6 10.89 px, because the figure sits inside the `<details>` box
     and is narrower there, and G14 "missing a stage with depth" plus first-drawing pixels at 5.32% in light; text
     raised to 12, shade gradients added to the dots, quiet gradient added to the band), 3 capture rounds.
   - Commit: 3850c8146.
3. figure@210 (now figure@255) "Who owns the CPU time: baseline attribution".
   - Idea: the testbench owns most of the CPU time and causes most of the library time; the DUT is 3%.
   - Focal: the Testbench (TB) bar (lesson: "This bench is testbench-bound"; caption: "most "UVM library" time is
     caused by three lines of TB code"). It stays `testbench solid` (amber), with a 2.5 amber outline that carries
     `data-fig-focus`, amber glow, rim, shade, raised. Its label and "46.5%" are bold.
   - Changed: UVM library bar became `fig-solid fill-fig-generic` (it was `currentColor` at 0.4, 2.39:1 on the light
     page per DESIGN §13); DUT keeps `design solid` (violet), and its stroke opacity went from 0.7 to 1. Kernel and
     I/O stays a dashed hollow bar, now `stroke-fig-generic` 1.5. A zero line (`stroke-fig-generic` 1.5) runs at
     the bars' left edge. Every `data-fig` of the base is kept on the same elements. Text went from 11 to 11.5.
   - Gate: PASS. Attempts: 2 gate runs (run 1: G17 "focal part has no measurable outline", because the focus was
     on a filled rect with no stroke, so I added the outline rect; G5 one rect at 2.93:1 in light at 1440. The gate
     did not name which rect. I took it to be the DUT bar's 0.7 stroke and raised that to 1. After that, G5 found
     0 below the floor, with the lowest mark at 3.44:1), 1 capture round before the gate, then the final capture.
   - Commit: 56bdd1381.

### Heights (outer height of the figure, CSS px, before → after, dark)

- figure@59: 390 500 → 515; 1440 495 → 473.
- figure@132: 390 214 → 235; 1440 216 → 223.
- figure@255: 390 243 → 262; 1440 231 → 247.

The panel adds most of each change: the title is now a bordered strip with padding, and the stage has its own
padding. The rest comes from larger text at a fixed viewBox (figure 1 at 390). Text under 11 px at 390 had to become
legible only in figures 1 and 2. Figure 3's text was already about 11.5 px at 390, so its height change comes from
the panel alone. That goes beyond the brief's height rule, so a reviewer should decide whether the panel's chrome is
accepted.

### Decisions a reviewer may overturn

- The visible `<p>` title is kept as text in a strip-like head rather than moved into the drawing (see above; G1
  exception needed in the full gate).
- Focal of figure 3 is the testbench bar. The caption's last sentence is about "UVM library" time, but it gives
  that time's cause as TB code, so I lit the TB bar and not the neutral library bar. The other choice would be a
  waiver line ("no focal part: the chart reads four owners as a set").
- In light mode the neutral UVM library bar (`fill-fig-generic`) reads as a dark slate bar, heavier than its old
  40% grey. It holds its 3:1 floor and sits beside the amber focal bar. It is the secondary neutral that DESIGN §14
  gives to parts with no role.
- Figure 1's old separator line is now the top border of the well around the simulated-time axis.
- Figure 2's guides from the spread's ends to the axis are new (decoration, `fig-fx`, dotted). The caption gives
  dashed and dotted lines no meaning.
- Tier colour (T4 amber) marks the focal parts of figures 1 and 2. Figure 3 uses the testbench amber for its own
  role. Under DESIGN §14 the tier hue belongs to a focal mark with its own label, so in this lesson the same amber
  appears with both meanings, in different figures.

### Unresolved

- The full lesson gate was not run. G1 is expected to read all three as "old" because their titles are loose `<p>` text (above).
- The run-1 G5 finding in figure 3 named no element. My fix (DUT stroke opacity) was followed by a passing run, but
  I did not confirm which rect it was.

## Independent review

Two reviewers who drew none of the figures looked at the AFTER captures and fresh captures: one through the art
lens, one through the words lens. 23 findings: 1 fault, 22 minor. The fix round made no fix (its account is
empty), and the checker confirmed the one fault is still open: a fresh capture of B-AXI-1 `svg@388` at 1280 is
279 CSS px wide in both themes, so its 13-unit text draws at 13 x 279 / 360 = 10.08 px. The minor findings were not
worked in this batch. Ids are the current ids.

| # | Lesson | Lens | Severity | Finding | Outcome |
|---|---|---|---|---|---|
| 1 | B-AXI-1 | words | fault | recap `svg@388` at 1280: text about 10.1 px. The svg is not marked `data-recap-picture="wide"`, so its card cell is 279 px for a 360-unit viewBox with 13-unit text (before the redraw about 11.4 px, from the leaked WaveDrom rule). G6 measures 390 only, so the gate passes it | still open: not fixed, checked open by a fresh capture at 1280 in both themes |
| 2 | E-UVM-ML-1 | art | minor | `figure@950`: the caption says "Follow the shaded box", but the two resting 5A boxes are almost unshaded (fill 1.05:1 in light, 1.08:1 in dark against a plain box); only the focal box reads as shaded | minor, not worked |
| 3 | F2D | art | minor | `figure@2749` "Random range" tile: the range bars are resting gradient chips, not solid fills (H8); filled and empty bars differ by outline only (1.01:1 to 1.09:1) | minor, not worked |
| 4 | I-SV-2B randomization-methods | art | minor | `figure@473`: the dotted zero-width err mark sits 2.5 units from the well's right border and is as tall as the well, so it reads as a dotted inner border | minor, not worked |
| 5 | I-UVM-3B virtual-sequences | art | minor | `svg@1145`: the body() ticks of "in order" and "join_none" sit about 2.5 px from their lane well's side border (H1) and read as a doubled edge | minor, not worked |
| 6 | B-AXI-2 | art | minor | `figure@191`: the focal wrap arrowhead lies across the window well's bottom border, though the account says the well was made taller to clear it | minor, not worked |
| 7 | B-AXI-1 | art | minor | recap `svg@388`: the focal BVALID plate runs to the svg's right edge (no room for its glow); the handshake plates start about 1.5 px from the left edge | minor, not worked |
| 8 | B-AMBA-2 | art | minor | `figure@53`: GATE and BAY are cyan (active) while the lesson never calls a stage active; cyan separates a category, not a state | minor, not worked (drawer's own open decision) |
| 9 | E-PERF-1 | art | minor | amber is the tier focal mark in `figure@59` and `figure@132` and the testbench role in `figure@255`; the amber "simulate" part can be read as testbench time | minor, not worked (drawer's own open decision) |
| 10 | B-AXI-2 | art | minor | `figure@594`: the 4KB fence is now three pieces, one per bar row, and its label no longer joins it; a marker change (H3) not listed in the account | minor, not worked |
| 11 | F2D | art | minor | `figure@2749` "Plusargs match by prefix": the old column joining the two Vs is now two short ticks and a tint on the lower V only; the link is weak at 390 | minor, not worked |
| 12 | F2D | art | minor | `figure@2749` "Printing time": the printed times now sit on a black code screen (heaviest mark of a no-focal card in light, no visible edge in dark); the batch reads H6 two ways (I-UVM-1C kept a well) | minor, not worked |
| 13 | B-AXI-2, E-PERF-1, E-UVM-ML-1, I-SV-2B | art | minor | heights grew where no text under 11 px had to become legible (panel and title strip) | for the lead (item 6 of "For the reviewer to decide"), not worked |
| 14 | I-SV-2B randomization-methods | art | minor | five figures (`figure@473`, `@720`, `@994`, `@1193`, recap `svg@1445`) now hold no hue inside the drawing; in `figure@473` the old hues tied read, write and err across the bars | for the lead (item 7), not worked |
| 15 | E-UVM-ML-1 | art | minor | `figure@246` at 1440: the bars end about 40 px short of the stage's right side (old composition kept) | minor, not worked |
| 16 | whole batch | words | minor | the same height point as 13, with the full list: B-AXI-2 `figure@191`, `@315`, E-PERF-1 `figure@255` had no text under 11 px at 390; growth at 1440 in all eight randomization panels, I-UVM-1D `figure@116`, B-AMBA-2 `figure@53`, E-UVM-ML-1 `figure@246`, `@950`, B-AXI-2 `figure@594`, `@728`; B-AMBA-2 `figure@1225` is 142 px shorter at 1440 | for the lead (item 6), not worked |
| 17 | E-PERF-1 | words | minor | the three panels carry a hand-made copy of the title strip (a `<p>` with a tier `<span>` and an inline box-shadow) instead of `fig-titlebar`: round dot, weight 600, no tier field. The same case (visible heading, no `<title>`) got four treatments in the batch | for the lead (item 3), not worked |
| 18 | F2D | words | minor | `figure@2749` G2 (and G1 in a full run) fails because every svg in it is aria-hidden; base against base fails the same way. The reviewer's own ordered comparison found the words unchanged (only 15 `aria-hidden="true"` attributes added). The heading also carries `fig-titlebar`, which G2 rejects when its words are not a base `<title>` | for the lead (item 1): needs a recorded exception or a gate change |
| 19 | F2D, B-AMBA-2, B-AXI-1 | words | minor | three waiver lines (`figure@2749`, `figure@1225`, `figure@1321`) are keyed by source line; any edit above the figure or a merge makes G14 fail | not worked; re-check the lines after every merge (item 5) |
| 20 | all 11 lessons | words | minor | no full lesson gate was run; G1 is unchecked; E-PERF-1 `figure@59`, `@132`, `@255` and F2D `figure@2749` are expected to read as old look | still open (item 2) |
| 21 | I-UVM-1C, I-UVM-1D, I-UVM-3B, I-SV-2B, E-INT-1 | words | minor | six recap pictures gained `data-recap-picture="wide"`, which changes the whole recap card's grid; no capture shows the cards at 768 or 1280 (two pictures measured there hold 11 px) | minor, not worked (item 4) |
| 22 | B-AXI-1 | words | minor | `svg@388` and `figure@1321` carry `[&_text]:[...:inherit]` overrides against the WaveDrom skin's bare `text {}` rule, so `fontSize`, `fontWeight` and `fillOpacity` attributes on their `<text>` do nothing; the root cause is in a component the batch may not edit | for the backlog (item 8), not worked |
| 23 | E-UVM-ML-1, B-AXI-2 | words | minor | the title strips of `figure@246` and `figure@315` wrap at 1440 to a one-word or two-word last line ("once", "32-bit bus") | minor, not worked |

## Still open

- Fault: B-AXI-1 recap `svg@388` draws its text at 10.08 px at 1280 (finding 1). Fix candidates: mark it
  `data-recap-picture="wide"`, or raise its text so 11 px holds in a 280 px cell (units x 280 / 360 >= 11 needs
  14.2 units). Not fixed in this batch.
- Gate: 1 of 31 figures fail: F2D_Reusable_Code_and_Parallelism `figure@2749` (G2). F2D needs the lead's exception or a gate change (item 1); no job of this batch could edit the gate or its exceptions file.
- No full lesson gate (and so no G1 reading) in any of the eleven lessons (finding 20).
- Lead's rulings: the heading-without-`<title>` treatment (item 3), heights outside the 11 px rule (item 6), hue
  removal and the tier-colour collisions (item 7), the recap card grid change (item 4).
- Minor findings not worked: 2 to 12, 15, 19, 21 to 23.
- Backlog: scope the WaveDrom skin's `text {}` rule (finding 22).
- The lessons' interactives and kit figures were not in this batch and were not touched.
- 768 and 1280 were not captured by the drawers; the reviewers' probes at 1280 found finding 1.

## Gate changes (closing stage)

The gate job of the closing stage (rulings R2 and R13, and the recap check of finding 1). Commit `c46ec77dc`,
in `scripts/figure-gates/source.cjs`, `scripts/figure-gates/browser.cjs`, `scripts/figure-gates/audit.cjs` and
`scripts/figure-gates.cjs`, with 9 new tests in `tests/scripts/figure-gates.test.ts` (78 pass). No exception
entry was added or changed.

1. **G2 on a figure whose svgs are all aria-hidden.** Why the two figures differed: B-AMBA-2 `figure@1225` holds
   no svg, so the source reader files it as an HTML picture and compares its words in reading order. F2D
   `figure@2749` holds svgs, so it is filed as a drawing; `handWords` then skips every aria-hidden svg, finds
   no drawing and fails on "missing drawing", even for the base against itself. Now a drawing with no announced
   svg (at base and now) is compared as an HTML picture: its words, word-bearing attributes, role-giving
   elements and hidden word holders in reading order. Inside an aria-hidden svg only the words and what hides
   them count; its element names, gradient ids and other attributes are paint that assistive technology never
   reads. A figure whose announced drawing becomes hidden still fails (drawing count and words).
   - G1 for such a figure: a figure with no announced drawing was always "stale", so always old look. It is now
     fresh when the page shows no announced drawing and the figure's text is the source's words in order
     (whitespace aside); the other new-look evidence (panel, stage, tokens, a `fig-titlebar` strip) is unchanged.
     Checked on the page: F2D `figure@2749` reads "new look", not stale.
   - Tests: the base against itself passes; the redrawn shape (new paint in the hidden svgs, the heading made a
     strip, panel and stage wrappers) passes; one changed word, two words swapped, a word added inside a hidden
     svg, a changed heading and a changed `aria-labelledby` fail; an announced drawing that is now hidden fails;
     G1 reads the same words as new look and a changed word, swapped words, no page text or an announced drawing
     on the page as old.
2. **G2 on a title strip made from a visible heading.** A `fig-titlebar` element whose words are not a
   `<title>` of the figure's drawings is accepted when the base figure holds an element of the same name and id,
   not hidden, with the same words, at the same place in reading order (the same words before it and the same
   number of drawings before it). Its words are then read in that place, on both sides, so a strip that repeats
   words already shown, or whose words the base does not hold, still fails. A strip made from a `<title>` is
   read as before. A base that already holds the strip (after release) passes against itself and against the
   strip changed back to a plain heading. G1 needs no change for this: it already takes a `fig-titlebar` strip
   as its evidence, and with the heading's words in the strip the drawing's words match the page. Checked on the
   page with E-PERF-1's three `<p>` heads changed to `fig-titlebar` and the indicator span removed (source and
   page changed in memory only): all three read "new look"; as they stand (hand-made strip) all three read
   "old" (stale: the heading's words are loose words the page's drawing does not hold).
   - Tests: E-PERF-1's base shape (a plain `<p>` above an announced svg with no `<title>`) against the strip
     with and without the removed wordless indicator span passes; F2D's shape (a `div` with an id) passes; a
     changed strip word, a strip that repeats a shown heading (twice), a changed tag, an added id, the strip moved
     below the drawing, an `sr-only` strip, two strips, a strip made from an `sr-only` base heading and a strip in
     a base without the heading fail; the `<title>` strip still passes, and a changed one still fails.
3. **G6 on recap pictures at 1280.** In the 1280 light view the gate now reads the rendered size of every text
   with a letter or digit in each recap picture (an svg in a VisualRecap card) not marked
   `data-recap-picture="wide"`, and G6 fails a text under 11 px there; exceptions apply as for G6 at 390. The
   G6 line adds "recap pictures at 1280: N texts (min X px), M under 11 px" when the run measured any. Sizes
   are read in the browser, not from the source: about half of the recap texts in the curriculum take their
   size from CSS, not from a `fontSize` the source shows.
   - Tests: 13-unit text in a 360-unit viewBox in a 279 px cell (10.08 px) fails and 11.05 px passes; the
     light view is read, an exception clears the finding, no 1280 view measures nothing; in the page, an svg
     marked wide, or inside an element marked wide, is left out and a glyph-only text is not measured.
   - The check fires for every recap picture not marked wide that a gate run takes in. A source estimate
     (units x 280 / viewBox width, written for this job and not kept) found about 40 recap pictures not marked
     wide whose smallest readable text is under 11 px or whose sizes the source does not show; most are outside
     this batch. Those under 11 px in the browser will fail G6 when a run takes them in.

Gate lines, one `--only` run per figure through `scripts/browser-slot.sh`, 900 s timeout, at `c46ec77dc` with
the lessons as committed at `e31543d19`. Before is the wrap job's line in the Result table above.

| Lesson | Figure | Before | After |
|---|---|---|---|
| F2D_Reusable_Code_and_Parallelism | `figure@2749` | FAIL — 1 of 11 gates failed (G2) | PASS — every required gate passed (G2: 0 differences) |
| E-PERF-1_UVM_Performance | `figure@59` | PASS — every required gate passed | PASS — every required gate passed |
|  | `figure@132` | PASS — every required gate passed | PASS — every required gate passed |
|  | `figure@255` | PASS — every required gate passed | PASS — every required gate passed |
| B-AMBA-2_Protocol_Intuition_and_Memory_Hooks | `figure@1225` (control) | PASS — every required gate passed | PASS — every required gate passed |
| I-UVM-1C_UVM_Phasing | `svg@380` (control, marked wide) | PASS — every required gate passed | PASS — every required gate passed (no recap text measured: marked wide) |
| B-AXI-1_AXI_Channel_Architecture | `svg@388` (control) | PASS — every required gate passed | FAIL — 1 of 11 gates failed (G6: recap pictures at 1280: 6 texts, min 10.08 px, 6 under 11 px) |

F2D `figure@2749`: the other ten gates gave the same results as the wrap job's run (G5 texts min 5.47:1, marks
min 4.22:1). B-AXI-1 `svg@388` fails as it stands, as the brief requires; the R1 job fixes the figure.
E-PERF-1's three figures were run as committed (hand-made strip); the later job that puts `fig-titlebar` on
their heads should run them again.

### Closing review fixes

The closing review found that item 2 let a strip through when it was read differently from the base heading:
with the strip given `aria-hidden="true"`, an `aria-label`, `role="presentation"` or a `title`, or with its
words wrapped in a child span that is `aria-hidden`, `sr-only` or `hidden`, G2 returned no difference.
Reproduced with the reviewer's probe (seven cases gave no difference). Fix in commit `41f99737b`
(`scripts/figure-gates/source.cjs`): every holder now records how its words are read (for it and each child
holding words or a name: the role-giving element name, the word-bearing attributes with `aria-hidden`, and what
hides it; wordless children such as the removed indicator span are paint), and a strip made from a heading must
be read exactly as the base heading was. The comment above `fromHeading` now says a base strip is allowed. The
seven cases are new failing cases in `tests/scripts/figure-gates.test.ts` (78 pass). The probe now gives a
difference for all seven; the plain strip still passes.

Gate lines after the fix (`--only`, base `83974b99d`, lessons as committed): E-PERF-1 `figure@59`,
`figure@132`, `figure@255` and F2D `figure@2749`: PASS — every required gate passed (G2: 0 differences). No
figure was changed, so no new capture was taken.

## Closing stage (2026-12-21)

The lead reviewed the rendered pages and ruled (R1 to R14). Jobs: a gate job, four lesson jobs (F2D, randomization
methods, the two AXI lessons, the two expert lessons E-PERF-1 and E-UVM-ML-1) and a recap job (virtual
sequences, I-UVM-1C, I-UVM-1D, E-INT-1, B-AMBA-2). Then a closing review, one fix round (B-AXI-1, B-AXI-2,
randomization methods, the gate) and a check of those fixes. Then this wrap job. Each job's account is in the
lesson's part write-up (`batch-11.parts/<slug>.md`, "Closing stage" and "Closing review fixes"); the gate job's
account is the section "Gate changes (closing stage)" above.

### The lead's rulings (verbatim)

R1 (fault, B-AXI-1 recap svg@388). The recap picture holds 11 px text in its card cell at every width from 390 to 1440: mark it data-recap-picture="wide" or raise the text, whichever leaves the card closest to its old layout. Measure the text at 390, 768, 1280 and 1440 (font units x rendered width / viewBox width) and capture the whole recap card at 768 and 1280. Give the drawing a margin: no outline closer than 6 units to the viewBox edge on the focal side (room for the glow) and 4 units elsewhere.

R2 (a visible heading and no <title>). One treatment: the existing heading element keeps its tag, id and words and carries the real fig-titlebar class, as F2D figure@2749 does. No hand-made copy of the strip: E-PERF-1's three <p> heads take fig-titlebar and lose the hand-made indicator span and its inline box-shadow. A figure with no visible heading and no <title> (I-UVM-1D figure@116, B-AXI-1 figure@1321) gets no strip: accepted as drawn. The gate job makes G1 and G2 accept this (R13).

R3 (heights). Accepted: the panel, the stage padding and the title strip are part of the new look; the 11 px rule limits only growth that comes from text. No figure is redrawn for its height. Two title strips wrap to a last line of one or two words at 1440 (E-UVM-ML-1 figure@246, B-AXI-2 figure@315): give each the width cap it had at the base commit if its text still holds 11 px at 390.

R4 (hues that were removed). Accepted for randomization-methods figure@720, figure@994, figure@1193 and svg@1445: their series are not ordered, and dash and position carry them. figure@473 is ordered (branches are taken in declaration order): read, write and err take ramp steps 1, 2 and 3 as body fills (fig-ramp-N-body), the same step for the same branch in both bars, with text contrast held in both themes. No role hue (cyan, amber, violet, indigo) comes back anywhere.

R5 (tier colour next to a role hue). Accepted: a labelled focal mark may use the tier colour where it equals a role hue (violet in tier 3, amber in tier 4). E-PERF-1 keeps its amber focal marks and its amber testbench bar; I-UVM-1C svg@380 keeps the blue drain beside the cyan level; the B-AXI-2 and B-AMBA-2 focal arrows stay.

R6 (B-AMBA-2 figure@53). The cyan stage plates are accepted: both stages are in use in the cycle shown, which is the active role. No change.

R7 (F2D figure@2749). (a) "Random range" tile: ruling H8 applies: the filled bars are fig-solid fills in rose and emerald; the empty box stays dashed and unfilled. (b) "Plusargs match by prefix" tile: the two Vs read as linked: the same emerald mark on both Vs and one thin connector between them that keeps 4 px clear of the letters; no lone tick. (c) "Printing time" tile: not a code screen: mono text on a recessed neutral well in both themes. H6 keeps an existing dark screen dark; it does not add one to a small picture.

R8 (randomization-methods figure@473). The dotted err mark stands 4 units above and below its bar again and keeps at least 4 px clear of the well's border, in both compositions.

R9 (virtual-sequences svg@1145). The two body() ticks keep at least 4 px clear of their lane borders at 390 (widen the wells past the ticks). Nothing else changes.

R10 (B-AXI-2). figure@191: the focal arrowhead clears the well's border by 4 px, checked on the capture. figure@594: the fence in three pieces is accepted (it no longer crosses the row texts); its label sits directly above the top piece on the same x so the two read as one, and the write-up records it as a changed marker.

R11 (E-UVM-ML-1). figure@950: the caption says "the shaded box", so the three 5A boxes carry the same visible cyan shade, at least 1.3:1 against a plain box in both themes with their text at 4.5:1 or better; the focal addr[2] box adds its outline and glow. figure@246: the time axis and bars are scaled to end at the stage's right inset, with every word and tick value unchanged.

R12 (recap pictures marked wide: I-UVM-1C svg@380 and svg@1223, I-UVM-1D svg@1033, virtual-sequences svg@1145, randomization-methods svg@1445, E-INT-1 svg@604). Accepted in principle. Each whole recap card is captured at 768 and 1280 in light and looked at; a fix only where text falls under 11 px or the card breaks. Say what you saw.

R13 (gate). F2D figure@2749 fails G2 because of a gate limit, and a title strip made from a visible heading is rejected. These are gate fixes with tests, not exception entries.

R14 (duties and what is left alone). A waiver line in reports/*.md names its figure by tag and line: after your last edit, compare every waiver id of your lessons with "node scripts/figure-capture.cjs <lesson> --list" and correct the lines that moved. Left alone in this stage: the WaveDrom text rule that leaks from ProtocolWaveform (a component; backlog), the font override in B-AXI-1, the recap arrowheads of I-UVM-1D svg@1033 that touch the next box as at base, and the review's other minor findings.

### What each job did

| Ruling | Lesson, figure | Outcome | How (short; the part write-up has the measurements) |
|---|---|---|---|
| R13, R2 | gate | done | `c46ec77dc`: G2 compares a figure whose svgs are all aria-hidden as an HTML picture; G1 calls it fresh when the page text equals the source words; G2 accepts a `fig-titlebar` made from a visible base heading of the same tag, id, words and place. No exception entry. |
| finding 1 | gate | done | `c46ec77dc`: G6 also measures recap-picture text at 1280 in the browser (pictures not marked wide). |
| R1 | B-AXI-1 `svg@388` | done, then changed by the fix round | Closing job raised the text in proportion (viewBox 360 to 324, cap 405 to 365): 12.68 / 12.80 / 11.19 / 14.40 px at 390 / 768 / 1280 / 1440; margins 4.25 units generic, 6.75 on the focal side. The review found 9.75 to 11.03 px at viewports 600 to 679 (fault 1 below); the fix round marked the picture `data-recap-picture="wide"`. |
| R10 | B-AXI-2 `figure@191` | done | Well 53 to 62 high; arrowhead base 5.3 px above the well's inner border at 390, 7.4 px at 1440. |
| R10 | B-AXI-2 `figure@594` | done | Label directly above the top fence piece, same x; row 1 text moved above the label; recorded as a changed marker in the part write-up. |
| R3 | B-AXI-2 `figure@315` | blocked | The base cap (svg 480) gives a panel of 498 and a hyphen break ("32-" / "bit bus"); reverted; the strip still ends "32-bit bus". One line needs about 550 px. |
| R2 | E-PERF-1 `figure@59`, `@132`, `@255` | done | `<p className="m-0 fig-titlebar">`, words unchanged, indicator span and inline box-shadow removed; looks like the kit strip of `ArchitectureDiagram@295` on the same page. |
| R11 | E-UVM-ML-1 `figure@950` | done | `fill-fig-cyan-body/60` over the card on the three 5A boxes: 1.51 to 1.55:1 light, 1.33 to 1.47:1 dark against a plain box; text min 9.56:1; lowest mark 3.09:1. |
| R11, R3 | E-UVM-ML-1 `figure@246` | done | Axis and bars x 40 to 328 of 340; maxWidth back to 560 (base): strip on one line at 1440, about 11.4 px text at 390. |
| R7 | F2D `figure@2749` | done | (a) solid rose and emerald bars, shadows removed (with them G5 failed); (b) same emerald bar on both Vs and one connector; (c) recessed neutral well, mono text, gaps 4.4 to 4.5 px. |
| R4, R8 | randomization methods `figure@473` | done, then fixed by the fix round | Ramp steps 1, 2, 3 as body fills with `stroke-fig-ramp-N` outlines (phone outlines 2 units); err mark 4 units above and below its bar. The review found the phone mark's top 3 to 3.5 px from the well (fault 4); the fix round grew the phone well one unit up. |
| R12 | randomization methods `svg@1449` | no change | Card at 768 and 1280 light: one column, nothing breaks; min 11.06 / 12.6 / 12.6 / 12.56 px. |
| R9 | virtual sequences `svg@1145` | done | Wells x 67 to 291 (were 70 to 288): ticks about 5.1 px from the side borders at 390 (were 2.3). |
| R12 | virtual sequences `svg@1145`, I-UVM-1C `svg@380`, `svg@1223`, I-UVM-1D `svg@1033`, E-INT-1 `svg@604` | no change | Cards captured at 768 and 1280 light and looked at: no break, no overflow; smallest text 11.15 px or more at 390, 12.67 px or more at 768, 1280 and 1440. |
| R6 | B-AMBA-2 `figure@53` | no change | Full lesson gate only. |
| R14 | all lessons | done | Waiver ids compared with `--list` after the last edits: none moved (the randomization-methods ids moved by 4 lines, but its waiver lines name figures by title). |

Every job checked that no lesson text outside the figures changed (script against the base file) and that G2
reports 0 differences.

### Full lesson gate record

One full run per lesson (no `--only`), base `83974b99d8ba849b4bcd9b99b964f1b760bbe306`, url
`http://127.0.0.1:3211`, through `scripts/browser-slot.sh`, 900 s timeout. The three lessons changed by the fix
round were run again, unmodified, by this wrap job; the others use their job's run after its last edit. No
failure is in a figure of this batch. The wrap job's three runs needed no retry; before them swap was 9.3 to 9.4
GB of 10 GB used, memory free 43% to 49%, disk 17 GB free (load average about 30 from other batches' jobs).

Checks by the wrap job on `HEAD` before its write-up commit: `npx tsc --noEmit -p .` exit 0; `npm run
validate:content` (112 MDX files, 30 lab manifests; search index up to date); Vitest with `--maxWorkers 1` on
`tests/scripts/figure-gates.test.ts` and the ten test files that read these lessons (`tests/qa/sourceMetadataAudit.spec.ts`,
`tests/amba-curriculum-content.spec.ts`, `tests/amba-flashcards.spec.ts`, `tests/expert-flashcards.spec.ts`,
`tests/lib/axi-channel-model.test.ts`, `tests/lib/axi-burst-model.test.ts`, `tests/components/LessonMdxPipeline.test.tsx`,
`tests/lib/scenario-sorter-decks.test.ts`, `tests/lib/flashcard-registry.test.ts`, `tests/lib/practice-links.test.ts`):
11 files, 570 tests passed.

| Lesson | Run | Gate's last line | Failures and whose visual |
|---|---|---|---|
| F2D_Reusable_Code_and_Parallelism | F2D job, after `c6829afb9` | FAIL — 2 of 17 gates failed | G1 9 old (`figure@342`, `RunEndingExplorer@705`, `figure@713`, `@1054`, `@1389`, `@1949`, `@2078`, `@2191`, `@2276`) and G14 38 findings (0.00% changed) on the 19 visuals this batch did not take: old-look figures not in this batch and another lane's interactive. `figure@2749` has none. G6 recap at 1280 min 11.10 px. |
| I-SV-2B randomization methods | wrap job, after `def50f63b` | PASS — every required gate passed | none. G1 19/19, 0 old; G2 0 differences; G5 1052 texts min 5.54:1, 686 marks min 3.86:1; G6 0 under 11 px. |
| I-UVM-1C_UVM_Phasing | recap job, no edit | FAIL — 5 of 17 gates failed | G1, G5, G6 (min 4.82 px), G12, G14: `UvmPhasingDiagram@363` (redrawn by batch 8 after this base), G14 also `ForkJoinVisualizer@497`, `DebuggingSimulator@1148`: other lanes' interactives. |
| I-UVM-1D_Reporting_and_Run_Control | recap job, no edit | FAIL — 1 of 17 gates failed | G1 1 old: `TelemetryEventBusVisualizer@359` (batch 8, after this base). |
| I-UVM-3B virtual sequences | recap job, after `de7e5df77` | FAIL — 1 of 17 gates failed | G3 2 capture discrepancies on InteractiveCode #2 (another lane's interactive). |
| B-AMBA-2_Protocol_Intuition_and_Memory_Hooks | recap job, no edit | FAIL — 5 of 17 gates failed | G1 `AxiDeadlockSimulator@863`, `AxiChannelHandshakeVisualizer@539`; G5, G6 (min 8.33 px), G12, G14 in `AxiDeadlockSimulator@863` (batch 8, after this base). |
| B-AXI-1_AXI_Channel_Architecture | wrap job, after `b4aecce2f` | FAIL — 3 of 17 gates failed | G1 2 old (`AxiChannelHandshakeVisualizer@203`, `@367`); G5 32 below floor, all in ProtocolWaveform `@487` and `@533` (WaveDrom; left alone by R14); G14 6 findings (0.00% changed) on ProtocolWaveform `@178`, `@487`, `@533` at 1440: other lanes' visuals. G2 0 differences; G6 passes (`svg@388` is marked wide, so no recap text is measured at 1280). |
| B-AXI-2_AXI_Burst_Math | wrap job, after `bb8868e9a` | FAIL — 1 of 17 gates failed | G1 1 old: `AxiMemoryMathVisualizer@143` (another lane's interactive). G2 0 differences; G5 284 texts min 10.72:1, 288 marks min 3.98:1; G6 recap at 1280 12 texts min 11.45 px (the gate does not sample the 594 to 597 viewports of finding 2). |
| E-INT-1_Integrating_UVM_with_Formal_Verification | recap job, twice | did not finish | Both runs stopped at 15 min under load (every browser gate "Browser measurement incomplete"); G2, G4, G7, G8, G9 passed. The reviewer read G1 with the gate's own functions: `svg@604` is new look. |
| E-UVM-ML-1_Multi_Language_Verification | expert job, after `31f9689f9` | FAIL — 5 of 17 gates failed | G1, G5, G6, G12, G14 in `UvmPhasingDiagram@486` (batch 8, after this base); G6 recap at 1280 also fails kit `ArchitectureDiagram@1131` (9 texts, min 8.10 px) under the new 1280 check: another lane's visual, needs a ruling. |
| E-PERF-1_UVM_Performance | expert job, twice | did not finish | Both runs stopped at 15 min with the browser closed; G2, G4, G7, G8, G9 passed. The reviewer read G1 with the gate's own functions: `figure@59`, `@132`, `@255` new look, title strip found; the only old row is `AnalysisBroadcastVisualizer@538` (another lane). |

`--only` runs after the last edit of each changed figure all pass (the jobs' lines in the part write-ups and the
fix round's lines below).

### Closing review findings and how they were closed

| # | Lesson | Severity | Finding | Fix | Check |
|---|---|---|---|---|---|
| 1 | B-AXI-1 recap `svg@388` | fault | R1 not met at every width: in the narrowest two-column cell (viewports 600 to about 679) the picture is 243 px and its text 9.75 to 11.03 px | `b4aecce2f`: `data-recap-picture="wide"` on the svg root (raising the text to 14.7 units did not fit). The card now stacks where a cell would be under 360 px (390 to 760, 1030 to 1040, 1280 to 1360), so it is one column at 768 and 1280 where the base had two. Smallest text 12.68 px. | closed: swept 390 to 1440 (every 4 px from 584 to 720), smallest 12.68 px, no overflow; cards at 600, 768, 1280 light and 1440 dark looked at |
| 2 | B-AXI-2 recap `svg@829` | fault | the same defect: 9.94 px at 600, 10.43 at 640 | `bb8868e9a`: drawing moved 22 units left into empty space, viewBox 220x120 to 198x122, cap 280 to 252; no word or size changed | still open: the narrowest two-column cell is 280 px (viewport 594, picture 240 px), and there the text is 10.91 px; 10.91 to 10.98 px at viewports 594 to 597, 11 px from 598 up, both themes. A viewBox width of 196 or less would hold 11 px. |
| 3 | gate, `source.cjs` | fault | the heading-made strip let a changed aria value and hidden words through (aria-hidden, aria-label, role, title on the strip; a child with aria-hidden, sr-only or hidden) | `41f99737b`: each holder records how its words are read; a strip must be read as the base heading was; the seven cases are failing tests | closed: the seven and twelve more forms fail, the plain strip passes, 78 tests pass, the five lessons give 0 differences at source level |
| 4 | randomization methods `figure@473` | fault | phone composition: the err mark's top 3 to 3.5 px from the well's border (R8 asks 4) | `def50f63b`: phone well y 52 to 51, height 40 to 41; read and write labels y 48 to 46 | closed: about 4.5 px top, 5.6 bottom, 4.5 right at 390 in both themes, looked at |
| 5 | gate, G6 at 1280 | minor | the recap check measures only at 1280, not at the narrowest two-column cell (about 600) | not worked | finding 2 is the case it misses |
| 6 | gate, aria-hidden svg path | minor | words moved from visible HTML into an aria-hidden svg, in order, pass | not worked | — |
| 7 | E-UVM-ML-1 `figure@950` | minor | the strip wraps "host" alone at 1440 (R3 named only `figure@246` and `figure@315`) | not worked | — |
| 8 | B-AXI-2 `figure@315` | minor | R3 not achieved; the strip ends "32-bit bus" | not worked; needs the lead (a cap of about 550, or accept) | — |
| 9 | F2D `figure@2749` | minor | the Plusargs mark is very small (about 6.5 px tall) and reads like a text cursor; the lower bar is about 3.5 px above the lower V at 390 | not worked | — |
| 10 | B-AXI-2 `figure@594` | minor | row 1's sentence is now apart from its bar by the fence label, which can read as belonging to row 1 | not worked | — |
| 11 | E-UVM-ML-1 kit `ArchitectureDiagram@1131` | minor | recap text 8.10 px at 1024 to 1440; another lane's visual, now failing the new G6 check | not worked; needs a ruling (kit fix or exception) | — |
| 12 | E-PERF-1, E-INT-1 | minor | neither full lesson gate finished; G1 read by the reviewer with the gate's functions (new look) | not worked | — |

### Still open after the closing stage

- B-AXI-2 recap `svg@829`: text 10.91 to 10.98 px at viewports 594 to 597 (finding 2). Two more units off the
  viewBox width (196 or less), or marking it wide, would close it.
- Full lesson gate not finished for E-PERF-1 and E-INT-1 (two timeouts each under load); G3, G5 and G10 to G17
  over those lessons are not run. Needs a run on a quieter machine.
- B-AXI-2 `figure@315` title strip (R3 blocked) and E-UVM-ML-1 `figure@950` title strip: one- or two-word last
  line at 1440; the lead decides.
- E-UVM-ML-1 kit `ArchitectureDiagram@1131` fails the new G6 recap check at 1280 (8.10 px): a kit-lane fix or an
  exception. The new check will also fail other recap pictures not marked wide with text under 11 px (about 40
  candidates by a source estimate, most outside this batch) whenever a run takes them in.
- The G6 recap check samples 1280 only, not the narrowest two-column cell (finding 5); finding 6 (moved words
  into an aria-hidden svg) is not covered by a test.
- B-AXI-1 recap card is now one column at 768 and 1280 (two at base): a layout change the lead should know of.
- `fill-fig-cyan-body/60` in E-UVM-ML-1 `figure@950` is the first token-with-alpha fill in a lesson figure.
- Old-look visuals outside this batch fail G1 and G14 in the full runs (table above); the interactives redrawn by
  batch 8 after this base read as old here until this branch takes them in.
- Backlog, left alone by R14: the WaveDrom `text {}` rule from ProtocolWaveform, the B-AXI-1 font override, the
  I-UVM-1D `svg@1033` recap arrowheads, the review's other minor findings.
- Untracked gate output `reports/*.partial.json` and one `reports/*.json` are left uncommitted in the worktree.

## Lead's rulings after the closing review (2026-12-21)

The closing review found 4 faults and 8 minor findings. Three faults were fixed and checked closed in the closing stage; the checker left one open. The lead looked at the closing sheets of figure@473 (the ramp bars) and of the F2D recall card, then ruled:

- **B-AXI-2 recap svg@829 (the open fault): fixed by the lead.** The checker measured 10.91 to 10.98 px at viewports 594 to 597, where the picture is 240 px wide. The four lane numbers go from 9 to 9.2 units, which gives 11.15 px there (9.2 x 240 / 198). No word changed.
- **E-UVM-ML-1 figure@950 (title strip ending in the single word "host"): fixed by the lead.** The panel takes its base cap of 560 again, as figure@246 did under R3.
- **B-AXI-2 figure@315 (title strip ending in "32-bit bus"): accepted.** The base cap does not help, and a two-word last line reads.
- **F2D "Plusargs" tile (the link mark is small): accepted.** Both Vs carry the mark and nothing stands alone.
- **B-AXI-2 figure@594 (the fence label above row 1): accepted.**
- **randomization-methods figure@473 (ramp fills faint in light): accepted.** The ramp outlines carry the order in light and the fills carry it in dark.
- **B-AXI-1 recap card in one column at 768 and 1280: accepted** as the result of marking the picture wide.
- **`fill-fig-cyan-body/60` in E-UVM-ML-1 figure@950: accepted.** The body tokens carry no alpha of their own, so the value is valid.
- **Gate follow-ups, not blockers:** the recap text check measures 1280 only and should also measure the narrowest two-column cell (a viewport of about 600 px); add a test for words moved into an aria-hidden svg.
- **New backlog item:** the recap text check fails recap pictures outside this batch (kit ArchitectureDiagram@1131 in E-UVM-ML-1 draws "REF" at 8.10 px; a source estimate gives about 40 candidates). These are other lanes' visuals and do not block this batch. A sweep by script lists them first.

The lead's gate runs after these fixes and after the merge of main (checkpoint 57) are in "Lead's gate runs" below.

## Lead's gate runs (2026-12-21 and 2026-12-22)

Run at the branch head after the merge of main (checkpoint 57), base `83974b99d8ba`, one at a time through the browser slot.

Single figures, after the lead's two edits: B-AXI-2 `svg@829` and E-UVM-ML-1 `figure@950` pass every required gate.

Whole lessons:

| Lesson | Result | What fails, and whose it is |
|---|---|---|
| I-UVM-1D | PASS, 17 of 17 | |
| I-SV-2B randomization-methods | PASS, 17 of 17 | |
| E-INT-1 | PASS, 17 of 17 | |
| E-UVM-ML-1 | 1 of 17 fails | G6, new recap check at 1280: kit ArchitectureDiagram@1131 draws 9 texts under 11 px (min 8.10). A kit visual, not this batch. |
| B-AMBA-2 | 1 of 17 fails | G1 reads AxiDeadlockSimulator@863 and AxiChannelHandshakeVisualizer@539 as old. Batch 8 components. |
| B-AXI-2 | 2 of 17 fail | G1 reads AxiMemoryMathVisualizer@143 as old; G10 has a React warning in development mode from the same component (a `details` element open on the server). Batch 8 component. |
| B-AXI-1 | 3 of 17 fail | G1 reads AxiChannelHandshakeVisualizer@203 and @367 as old; G5 and G14 are in ProtocolWaveform @178, @487, @533 (the WaveDrom text rule, in batch 12). |
| I-UVM-1C | 1 of 17 fails | G14: ForkJoinVisualizer@497 and one more visual show no change, which is right: this batch did not touch them. |
| I-UVM-3B virtual-sequences | 2 of 17 fail | G3: InteractiveCode #2 capture differs (another lane). G9: one unit test timed out at 5 s on a loaded machine (`flashcard-registry`, 6.5 s); the test now has a 60 s limit. |
| F2D | 2 of 17 fail | G1 (9 old) and G14 (38) are all in visuals outside this batch: old-look figures of other lessons' lanes and RunEndingExplorer. |
| E-PERF-1 | did not finish | Five runs in all (two in the closing stage, three by the lead) ended with the browser closed or the time limit. The page is 53,000 px tall. Its three figures pass their single-figure gates, and the reviewer read G1 as new look with the gate's own functions. The live page was opened and is healthy: no script lag, no console error. |

No figure of this batch fails a gate.

Findings for other lanes, recorded for the backlog:

1. G1 reads three batch 8 components as old on the page (AxiChannelHandshakeVisualizer, AxiDeadlockSimulator, AxiMemoryMathVisualizer: no panel found), while the tracker counts them as new look. Batch 8 ran single-embed gates only, which skip G1.
2. The React warning in AxiMemoryMathVisualizer's frame (B-AXI-2, G10) needs one look on a clean server.
3. The E-PERF-1 full gate cannot finish on this machine. The gate needs a way to measure a very long page in parts.
4. A full E-PERF-1 run on 2026-12-21 ended while the disk read 0 GB free and swap was full. A guarded rerun did not repeat it (disk stayed at 18 to 20 GB), so the cause is not known. Gate runs by the lead now go through a guard that stops a run when disk or swap gets low.

## For the release

Files changed from the base (`git diff --name-only 83974b99d8ba849b4bcd9b99b964f1b760bbe306..HEAD`, after the
closing stage), 47 files with this write-up and its status file. The branch has merged nothing since the base, so
no file came in from `origin/main` (no file is in both this list and `git diff --name-only
83974b99d8ba849b4bcd9b99b964f1b760bbe306..origin/main`).

Lessons (11):
- `content/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx`
- `content/curriculum/T2_Intermediate/I-SV-2B_Advanced_Constrained_Randomization/randomization-methods.mdx`
- `content/curriculum/T2_Intermediate/I-UVM-1C_UVM_Phasing/index.mdx`
- `content/curriculum/T2_Intermediate/I-UVM-1D_Reporting_and_Run_Control/index.mdx`
- `content/curriculum/T2_Intermediate/I-UVM-3B_Advanced_Sequencing_and_Layering/virtual-sequences.mdx`
- `content/curriculum/T3_Advanced/B-AMBA-2_Protocol_Intuition_and_Memory_Hooks/index.mdx`
- `content/curriculum/T3_Advanced/B-AXI-1_AXI_Channel_Architecture/index.mdx`
- `content/curriculum/T3_Advanced/B-AXI-2_AXI_Burst_Math/index.mdx`
- `content/curriculum/T4_Expert/E-INT-1_Integrating_UVM_with_Formal_Verification/index.mdx`
- `content/curriculum/T4_Expert/E-PERF-1_UVM_Performance/index.mdx`
- `content/curriculum/T4_Expert/E-UVM-ML-1_Multi_Language_Verification/index.mdx`

Write-ups (13) under `docs/planning/site-design-refresh-2026-11-10/cloud/`:
- `batch-11.md`, `batch-11-status.md`
- `batch-11.parts/` (11), one per lesson:
  `T1_Foundational--F2D_Reusable_Code_and_Parallelism--index.md`,
  `T2_Intermediate--I-SV-2B_Advanced_Constrained_Randomization--randomization-methods.md`,
  `T2_Intermediate--I-UVM-1C_UVM_Phasing--index.md`, `T2_Intermediate--I-UVM-1D_Reporting_and_Run_Control--index.md`,
  `T2_Intermediate--I-UVM-3B_Advanced_Sequencing_and_Layering--virtual-sequences.md`,
  `T3_Advanced--B-AMBA-2_Protocol_Intuition_and_Memory_Hooks--index.md`,
  `T3_Advanced--B-AXI-1_AXI_Channel_Architecture--index.md`, `T3_Advanced--B-AXI-2_AXI_Burst_Math--index.md`,
  `T4_Expert--E-INT-1_Integrating_UVM_with_Formal_Verification--index.md`,
  `T4_Expert--E-PERF-1_UVM_Performance--index.md`, `T4_Expert--E-UVM-ML-1_Multi_Language_Verification--index.md`

Gate records (18) under `docs/planning/site-design-refresh-2026-11-10/reports/`:
- bases (11): `<slug>.83974b99d8ba.base.json` for B-AMBA-2, B-AXI-1, B-AXI-2, E-INT-1, E-PERF-1, E-UVM-ML-1, F2D,
  I-SV-2B (randomization-methods), I-UVM-1C, I-UVM-1D, I-UVM-3B (virtual-sequences);
- lesson reports with ideas, focal lines or waiver lines (7): `B-AMBA-2_Protocol_Intuition_and_Memory_Hooks.md`,
  `B-AXI-1_AXI_Channel_Architecture.md`, `B-AXI-2_AXI_Burst_Math.md`, `E-PERF-1_UVM_Performance.md`,
  `F2D_Reusable_Code_and_Parallelism.md`, `I-SV-2B_Advanced_Constrained_Randomization--randomization-methods.md`,
  `I-UVM-1D_Reporting_and_Run_Control.md`.

Gate scripts and their tests (5), from the closing stage (`c46ec77dc`, `41f99737b`):
- `scripts/figure-gates.cjs`, `scripts/figure-gates/audit.cjs`, `scripts/figure-gates/browser.cjs`,
  `scripts/figure-gates/source.cjs`
- `tests/scripts/figure-gates.test.ts`

No exceptions file, no component under `src/` and no diagram-kit file changed. The figure tracker files were not
regenerated. No captures are committed. The AFTER and CLOSE contact sheets stay in
`test-results/design-previews/batch-11/<slug>/after/` and `/close/` (ignored by git); the other evidence images
were deleted by the closing wrap job.
