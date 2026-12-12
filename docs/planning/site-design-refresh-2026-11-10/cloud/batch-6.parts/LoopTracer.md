# LoopTracer in the new figure look (figures batch 6)

Component: `src/components/visuals/LoopTracer.tsx`. Commit on figures/batch-6: db8229b1 (the restyle). No test
file changed; no lesson, kit, gate, exceptions or baseline file was edited. Base commit for every gate run:
`196de72c7eb51089720bba50e128d9bded559731`. The kit parts the tracer uses (`VisualFrame`, `CodeTrace`,
`PlaybackControls`, `PredictionPrompt`, `SegmentedControl`, `ValueChip`, `bitClassName`) keep their own look (S8).

## Idea and focal part per embed

All three embeds are in F2C `flow-control.mdx`. The tracer has no drawing in its default state (the inputs, the code
and the prediction); the drawing, the flowchart, appears after a prediction is locked in or skipped.

| Embed | Lesson words the figure serves | Idea | Focal part (`data-fig-focus`) |
| --- | --- | --- | --- |
| @393 `for-continue-break` (6 loops in the menu) | "Commit to its pass count, then step it and watch the flowchart: on the `continue` pass the step `i++` still runs, and on the `break` pass the loop ends with `i` still 3." | which box of the loop runs at each step | the flowchart box executing now (`flow-box`, the box with `aria-current="step"`): cyan (active) at full strength, raised, glowing |
| @427 `foreach-visit-order` (1 loop) | "Predict its output, then step it and notice that `m`, the rightmost index, changes fastest and that `break` ends the whole loop." | the order of the index pairs | the loop variables `k` and `m` (`loop-vars`): raised neutral glass round the label and the chips |
| @911 `repeat-1101` (5 loops in the menu) | "Switch the *Type of n* … type x or z into one bit, and predict the pass count before each run." | the pass count a declaration gives | the pass counter (`passes`): raised neutral glass |

The focal part is chosen by the preset the tracer opens on (`FOCAL_BY_OPENING`; the default opening is the flowchart
box), so changing the loop in the menu keeps the embed's focal part. It is paint only. The loop variables and the
pass counter have no protected role, so they are neutral when focal (a heavier outline in the secondary neutral,
offset 7 shadow, neutral glow), as TimescaleLab's readings table is.

## What changed

- **Panel.** `fig-panel` on the `VisualFrame` (the tier field behind it). No size change.
- **Inputs** (the Loop menu, the type of n, the bits, N or c): a recessed tray, opaque (`bg-card` under the
  `--fig-well` tint), inset shade, a soft hairline (`border-border`; it holds controls, not the drawing). Before: a
  plain card. Controls keep the site look.
- **Flowchart** (`data-fig-art="flowchart"`): a recessed, opaque tray with the secondary neutral as its border
  (`border-fig-generic`), so the amber prediction card does not show through it (S7). Its 1 px border and 5 px padding
  sit in a 6 px negative margin, so it takes no layout (proved below); it reaches 6 px into the gaps round it.
  - A box at rest: neutral glass (quiet gradient over `bg-card`), lit rim, soft shadow (offset 3), its soft hairline.
    Before: a plain card.
  - The box executing now: cyan. As the focal part (@393) at full strength, a 2.5 px outline (1 px border plus a 1.5 px
    ring; the 2 px left edge it had before is kept), raised (offset 7) and a cyan glow. Where another part is focal
    (@427, @911) it is cyan at rest (40% of the body), 1 px cyan outline, rim and soft shadow, no glow. Before: a
    `primary` left edge on `bg-muted`. "Now" is `text-fig-cyan-text` (was `text-primary`).
  - The loop-back box and the exit branch keep their dashes, now in the secondary neutral (`border-fig-generic`) so the
    dashes read (before: `border-border`, barely visible).
  - The jump tag (`↪ continue`, `⇥ break`) is a neutral glass chip.
- **Loop state chips** (Passes, Sim time, Statements at t) and the **variable chips**: neutral glass at rest
  (quiet gradient over `bg-card`, rim, soft shadow) instead of `bg-muted`. A variable that just changed keeps its
  2 px ring and ▲, now in the active hue (`ring-fig-cyan`, `text-fig-cyan-text`; were `ring-primary`, `text-primary`).
  The literal-bit cells are the kit's `bitClassName` (unchanged).
- **What happened at this step** (the narration and the rule): opaque neutral glass with the rim and soft shadow.
- **Input error** ("Type exactly four bits…"): an error at rest, 1 px rose outline (`border-fig-rose`) over the rose
  body at 40%, rim and soft shadow; the text stays `text-danger`. Before: a plain card.
- **Current line and Console**: unchanged, the dark code screen in both themes (S5).
- No word, font size, weight, padding or border width changed. The only new boxes are the two trays above, each in a
  negative margin of its own size.

## Proof that words and behaviour did not change

jsdom (scratch vitest config and test in the git-ignored `test-results/proof-looptracer/`, not committed): the base
file (`git show 196de72c:src/components/visuals/LoopTracer.tsx`) and the new file rendered side by side, each in its
own `<form>`, the same action applied to both, compared after every action: every element's own text, every
`aria-*`, role, title, test id, name, for, type, value, open, hidden, disabled, tabindex, href, min, max, step, id
(normalised), live input, select and checked state, the last focused element and the whole text. Fake timers, so Play
is driven. Configurations: the three embeds' props and the default opening.

- Scripted: every loop in each embed's menu (23 openings), each answer locked in and the reveal without predicting,
  then every step with Next, Restart, Play with six timer ticks, Pause, and the scrubber at its end, start and middle:
  1,754 compared states, 0 differences.
- Seeded: 8 walks of 120 random actions per configuration over whatever controls are on screen (clicks, selects,
  sliders, typed bits and numbers including invalid ones, timer ticks): 3,872 compared states, 0 differences.
- The check catches a change: with three phrases altered on the base side ("back to the test", "Statements at t = 5",
  "just changed"), 1,603 of the 5,626 states differ.

Layout (Playwright on the dev server, scratch script): for every embed, every loop in its menu and every step after the
reveal, at 390 and 1440 (dark), the tracer's height and the top and height of every element with a test id were
measured, then the base's box model was put back on the two trays (flowchart: no margin, padding or border; loop
variables: the column's 12 px gap above and nothing else) and measured again: 330 states, 0 differences. An earlier
version of the loop-variables tray grew @427 by 6 px at 390 (the column's `space-y-3` also sets the bottom margin);
the bottom margin is now `!-mb-1.5`, and this measurement is from after that fix.

Unit tests: `tests/components/LoopTracer.test.tsx` 25 of 25, `tests/components/lazy-mdx-heights.test.ts` 28 of 28,
`tests/components/a11y-phase0.test.tsx` 14 of 14. eslint clean on the component and its test.

## Heights (CSS px)

Default state, both themes equal, against the reserved height (`lazy-mdx-interactives.ts`: mobile at 390,
`height` at 1440):

| Embed | Reserved 390 / 1440 | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- | --- |
| @393 | 1024 / 807 | 1024 | 1024 | 807 | 807 |
| @427 | 955 / 719 | 955 | 955 | 719 | 719 |
| @911 | 1099 / 811 | 1099 | 1099 | 811 | 811 |

Operated states, from the capture tool's walk (the same 212 states BEFORE and AFTER, 390 and 1440, both themes):
149 have the same height. The other 63 are all states reached after Play (Pause, Play again, Next after Play, the
speed choices): the step the walk stops on depends on timing, so the two runs stop on different steps. Their heights
come from the same small set on both sides (for example @393 at 390: 2170 or 2190), except three values the BEFORE
walk never stopped on (@427: 1882 at 1440 and 2681 at 390; @911: 2578 at 390). The deterministic operated states
match exactly, for example after "Lock in prediction": @393 2190 (390) and 1476 (1440), @427 2697 and 1852, @911 2558
and 1836, and every Loop-menu choice and the open assumptions.

The step-by-step layout measurement above (330 states, every step of every loop in every embed, 390 and 1440) is the
proof that no operated state grows: no state of the tracer changed height. No text was under 11 px at 390 before
(the smallest is `text-xs`, 12 px), so no state was allowed to grow, and none did.

States the capture tool does not reach, captured by a scratch script into `after/extra/` (390 and 1440, both
themes): the continue and break passes with the jump tag and the last step (@393), bits x101 after the reveal and the
input error (@911). Looked at; no BEFORE capture of them exists to compare heights with.

## Gate results (`--only`, base 196de72c, unmodified runs after the last edit)

Each an unmodified `node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2C_Procedural_Code_and_Flow_Control/flow-control.mdx --base 196de72c7eb51089720bba50e128d9bded559731 --url http://127.0.0.1:3210 --only 'LoopTracer@<line>'`,
run on the working tree after the last edit to the component (the file then was identical to db8229b1; the gate
report names HEAD 915faa4b because the restyle was not yet committed). The machine was quiet (load average 4 to 9).

| Embed | Result | Notes |
| --- | --- | --- |
| @393 | PASS, every required gate | G5: 152 texts (min 6.01:1), 36 marks (min 4.07:1); G14 and G17 pass, 0 findings |
| @427 | PASS, every required gate | G5: 160 texts (min 6.01:1), 40 marks (min 4.25:1); G14 and G17 pass, 0 findings |
| @911 | PASS, every required gate | G5: 160 texts (min 5.57:1), 32 marks (min 4.25:1); G14 and G17 pass, 0 findings |

No G14 REVIEW note was printed for any embed. Reports:
`test-results/design-previews/codex/F2C_Procedural_Code_and_Flow_Control--flow-control/*.only-7.json`, `only-9`,
`only-17` (not committed).

Type check: `npx tsc --noEmit -p .` on the tree after the gates exited 0 with no errors.

## Decisions a reviewer may overturn

1. The focal part is chosen by the opening preset: the box executing now (@393), the loop variables (@427), the pass
   counter (@911). One component, three focal parts, because the three paragraphs point at three different readouts.
2. The loop variables and the pass counter are neutral when focal (no protected role); the alternative was cyan,
   which means active.
3. The box executing now is cyan at rest where it is not the focal part (@427, @911): it is in the active state, and
   the lesson's stepping depends on seeing it; it is neither raised nor glowing there.
4. The two trays reach 6 px past the content they hold (into the gap round the flowchart, and into the column gap
   and the 12 px gaps above and below the loop variables), so no box grows. Seen on the page: the flowchart tray's
   left edge sits 6 px left of the Current line screen and of the narration card.
5. The inputs tray has a soft hairline rather than the secondary neutral of the flowchart tray: it holds controls,
   and with the stronger border it competed with the code screen in the default state.

## Unresolved

1. The default state (before a prediction) has no drawing and no focal part: the inputs, the kit code screen and the
   kit prediction card. Its new look is the panel's field and the recessed inputs tray, a small change on the page.
   Giving the default state a drawing would add elements, which this job may not do.
2. Kit parts keep their old look (S8), listed as kit requests: `PredictionPrompt` (literal amber card, emerald and rose
   verdicts, the amber lock button), `ValueChip` (literal slate, cyan, rose, amber and indigo value colours, the
   `ring-cyan-400` change ring), `bitClassName` from `BitStrip` (the same literal value colours on the literal-bit
   cells of a `logic` variable), `SegmentedControl`, `PlaybackControls` and `VisualFrame`'s assumptions disclosure.
3. AFTER captures (not committed): `after/F2C_Procedural_Code_and_Flow_Control--flow-control` (212 captures, 0
   errors, with before|after compare sheets) and `after/extra/` (20 captures) were both taken after the last edit to
   the component. `after/extra/` holds no @427 state; the @427 loop-variables tray was looked at in the capture
   tool's states sheets.
4. The 63 operated states reached after Play are compared by height only in the step-by-step measurement, not
   against BEFORE images of the same step: the capture tool's Play timing stopped BEFORE and AFTER on different
   steps.

## Closing stage (2026-12-11)

The lead's rulings T10 and T11 (cloud/batch-6.md, "Lead's decision"), carried out on `figures/batch-6`. One source file
changed: `src/components/visuals/LoopTracer.tsx` (commit `1a268dc7`). No test, lesson, kit, gate, exceptions or baseline
file was edited. No word, attribute, text size, weight or border width changed.

- **T10 (W9), @911: the focal chip's ring is the strongest outline.** The focal pass counter's 1.5 px ring was
  `--muted-foreground`, the same colour as the flowchart tray's border beside it; it is now `--foreground`, the
  strongest neutral (near white in dark, near black in light). Its 1 px border stays `border-fig-generic`, so the gate
  still finds it as a figure mark (the gate counts an element as a mark by a `border-fig-*` class). Its glow and its
  drop shadow are unchanged. The flowchart box executing at this step is unchanged: it keeps its 1 px cyan border and
  2 px left edge (S3: an active part may stay at full strength). Looked at @911 after "bits x101" and the reveal at 1440 (both themes) and 390
  (both themes): the chip's ring is the brightest outline in dark and the darkest in light; the cyan box and the
  tray's 1 px border read weaker.
- **T11 (W10): no tray reaches past the column.**
  - Loop variables (@427, focal): no negative margin at all. The tray is `!mt-1.5 rounded-xl border p-[5px]` on the
    column's edges, and the Console under it takes a 6 px top margin while the loop variables are focal (it was 12);
    so the tray's 12 px of border and padding come out of the two 12 px gaps and the column keeps its height. Its
    outline is the 1 px border and a 1.5 px ring drawn inside it (`FOCAL_TRAY`, inset, in the foreground), so it reaches
    into no gap: 6 px of clear space above the Console. Its sides now line up with the Console below (looked at, 1440
    light and 390 dark).
  - Flowchart: the 6 px negative margin is gone at the sides (`-m-1.5` became `-my-1.5`), so the tray's left edge
    lines up with the Current line screen above and the narration card below (looked at, 390 and 1440, both themes).
    It keeps the 6 px negative margin at the top and bottom, into the 16 px gaps above and below the grid, as before, so
    the grid row keeps its height. With the 5 px side padding inside the column, a probe at 1440 found one more wrapped
    flowchart line in `for-continue-break` (@393) and in the `foreach` loop (@427), 16 px taller. Now: side padding 3 px
    (`px-[3px] py-[5px]`) and the grid's column gap 10 px instead of 16 (`gap-x-2.5 gap-y-4`; the row gap is unchanged, and
    the trace now takes two columns from 530 px wide instead of 536), which gives each column 3 px back; the probe found no wrap
    change in any loop then. Seen on the page: the boxes sit 3 px inside the tray at the sides and 5 px at the top and
    bottom; @393's focal cyan ring comes within about 1.5 px of the tray's side.

**Proof (words and behaviour).** The batch's jsdom harness, copied to `test-results/proof-close-small/looptracer/`
(git-ignored) with the batch-head file (`a70381fc`) as the left side and the final file as the right: 5,626 compared
states (1,754 scripted, 3,872 seeded), **0 differences**. Check of the check: with the harness's three altered phrases on
the left, 1,145 of 2,722 states differ.

**Layout, every loop and step.** A scratch Playwright script (`test-results/proof-close-small/close.cjs`, mode `loop`
with measuring on): for each embed, every loop in its menu (6, 1 and 5), the default state and every step after "Reveal
without predicting", at 390 and 1440 (dark), it read the tracer's height and the top and height of every element with a
test id, every list, paragraph and code element and both trays; then it put the batch-head box model back with a style
sheet (flowchart tray: 6 px negative side margins, 5 px side padding, 16 px column gap; loop-variables tray: 6 px
negative side and bottom margins, the Console's 12 px top margin) and read them again. 354 states:

- 390: 177 states, 0 differences.
- 1440: 177 states, 72 differ, none taller. 52 are `forever-zero-delay` (@393) from step 9 on, 27 px shorter: there the
  three loop-state chips (Passes, Sim time, Statements at t = 0) wrapped to two rows in the batch head's right column
  and fit one row in the 3 px wider one. 20 (`forever-clock` at @393 from step 3, 11 states; `repeat-1101` at @911 from
  step 20, 9 states) have the same height, with the top or height of at least one part different; the script does not
  record which part (the right column is the only part whose width grew).

**Heights.** Default, from the closing captures (both themes equal), against the reserve (390 / 1440): @393 1024 / 807,
@427 955 / 719, @911 1099 / 811, each equal to it.

**Unit tests and lint.** `tests/components/LoopTracer.test.tsx`, `tests/components/a11y-phase0.test.tsx` and
`tests/components/lazy-mdx-heights.test.ts` pass (run with the SelfCheckBenchLab and DeferredReportVisualizer tests: 157
of 157 after the SelfCheckBenchLab test change). eslint clean on the file. On the final files: the five test files together, 157 of 157; `npx tsc --noEmit -p .`, 0 errors.

**Gates** (unmodified `--only` runs after the last edit, base `196de72c`, through `scripts/browser-slot.sh`):

| Embed | Result | Notes |
| --- | --- | --- |
| @393 | PASS, every required gate | G5: 152 texts (min 6.01:1), 36 marks (min 4.07:1); G14 (2 views) and G17 (8 views) 0 findings |
| @427 | PASS, every required gate | G5: 160 texts (min 6.01:1), 40 marks (min 4.25:1); G14 and G17 0 findings |
| @911 | PASS, every required gate | G5: 160 texts (min 5.57:1), 32 marks (min 4.25:1); G14 and G17 0 findings |

The same numbers as the batch's runs. No G14 REVIEW note. Reports (head `d009ee2c`, not committed):
`test-results/design-previews/codex/F2C_Procedural_Code_and_Flow_Control--flow-control/*.only-7.json`, `only-9`,
`only-17`.

**Looked at** (`test-results/design-previews/batch-6/LoopTracer/close/`, not committed; 390 and 1440, both themes): every
embed's default; @393 revealed, at the first `continue` pass (jump tag) and at the last step; @427 revealed at step 3,
with a crop of its right column; @911 revealed, and with bits `x101` revealed at step 2, with a crop of the grid.

**Unresolved.**

- At 1440, 52 operated states of `forever-zero-delay` are 27 px shorter than before (above): a layout change in an
  operated state, though not growth.
- The flowchart tray keeps its 6 px negative margin at the top and bottom (into the gaps above and below the grid, not
  past the column's sides). Taking that room from inside the tray instead would cut the gaps between the flowchart's
  own lines.
- Keyboard finding W21 (kit) is not part of this stage.
