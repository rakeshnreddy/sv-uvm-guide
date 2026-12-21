# I-SV-1_OOP polymorphism-pitfalls (figures batch 10)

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

## Figures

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

## Heights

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

## Decisions a reviewer may overturn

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

## Unresolved

- figure@390 needs a G2 exception for the split footer in its phone composition. I did not edit
  `scripts/figure-gates.exceptions.json`, as the order says.
- The full lesson gate was not run, because the order asks for `--only` per figure. The lesson's interactives
  (`PolymorphismDispatchVisualizer`, `InterviewQuestionPlayground`) were not touched.
- Another job's uncommitted edits to I-SV-2A were in this worktree during the run. I did not touch or commit them.

## Closing stage

Commit c3c5157d2. Position and size only; no word, title, desc, aria value, role or paint changed (a diff of the
changed lines with x, y, width, height and path d removed is empty on both sides).

1. figure@20, phone composition: the heading "OBJECT / what new built" moved from the top right (y 14 and 30) to
   y 84 and 99, at the same x (180), so it sits on the box it names, beside "the arrow is the / handle h" and after
   the pill and arrow. DOM order unchanged. Measured at 390: 5.4 px between "what new built" and the box's outer
   stroke, 61 px between the heading and the arrow's label. The wide composition was not changed.
2. figure@390, focal row "c.get_addr()": the row's plate was 18 units high (wide) and 22 (phone), with the text
   about 3 px from the inner border at the bottom. Now:
   - wide: b.addr and c.addr rows moved up 7 units (baselines 149 and 167, rule at 155.5), plate 173 to 196 (23
     high), row text baseline 188; glow and shadow moved with the plate. Measured at 1440: 4.79 px above and
     4.39 px below the text, inside the 2.25 border.
   - phone: rows moved up 4 units (baselines 142 and 166, rule at 150.5), plate 174 to 202 (28 high), row text
     baseline 191.6. Measured at 390: 4.57 px above and 4.67 px below. The viewBox heights (214 and 246) did not
     change; the footer keeps 5.6 px (1440) and 6 px (390) from the plate.
   - The measurements are the text's bounding box (font ascent and descent) against the border's inner edge, from a
     Playwright script on the dev server.
   - The stale AFTER sheet `after/sheet--figure@390.png` was replaced with the fresh capture.
- Captures: `test-results/design-previews/batch-10/T2_Intermediate--I-SV-1_OOP--polymorphism-pitfalls/close/`
  (`sheet--figure@20.png`, `sheet--figure@390.png`, 390 and 1440, both themes). Looked at them beside the after
  sheets: figure@20 at 390 now reads label, pill, arrow, then the OBJECT heading on the box; 1440 unchanged.
  figure@390's focal row is centred at both widths and both themes, with the rows above still evenly spaced; a crop
  of 390 light was checked up close.
- Gates (`--only`, after the last edit):
  - figure@20: "PASS — every required gate passed" (G2 0 differences; G5 92 texts min 6.59:1, 24 marks min 6.51:1).
  - figure@390: "PASS — every required gate passed" (KNOWN G2 reviewer exception for the split phone footer;
    G5 50 texts min 7.22:1, 32 marks min 6.49:1; G17 16 views 0 findings).
- Full lesson gate (no `--only`), one run after the last edit: "FAIL — 1 of 17 gates failed".
  - FAIL G9 "tsc 0, Vitest 0 (25 files), ESLint 0/1 (10 files)": ESLint cannot parse the lesson ("Parsing error:
    ... assert(code[lastAttrOffset] === attrQuote)" at 0:0). The same command on the lesson at the base commit
    626921f0eb5c, and at the batch head before this stage, gives the same error, so it was there before the batch.
    Not fixed here (the cause is not located, and lesson text outside the figures must not change).
  - PASS G1 (16 of 16, 0 old), G2 (0 differences, KNOWN reviewer exception), G3, G4, G5 (698 texts min 5.67:1,
    256 marks min 4.10:1), G6, G7, G8, G10, G11 to G17 (0 findings). Four REVIEW G14 lines for the
    `PolymorphismDispatchVisualizer` interactive (another lane's visual): "no drawing isolated".
- Prose: a script that replaces every `<figure>` and `<svg>` block with a placeholder finds the lesson outside them
  identical to the base 626921f0eb5c.
