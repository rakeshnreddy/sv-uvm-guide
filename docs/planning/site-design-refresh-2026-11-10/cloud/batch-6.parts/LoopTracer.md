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
