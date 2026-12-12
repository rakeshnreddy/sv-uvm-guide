# DeferredReportVisualizer in the new figure look (figures batch 6)

Component: `src/components/visuals/DeferredReportVisualizer.tsx`. Commit on figures/batch-6: d6a0f629 (the restyle). No
test file changed; no lesson, kit, gate, exceptions, baseline or other source file was edited. Base commit for every
gate run: `196de72c7eb51089720bba50e128d9bded559731`. The visualizer has no parts of its own under `src/components`:
it imports only kit parts (`VisualFrame`, `SegmentedControl`, `CodeTrace`, `PredictionPrompt`, `PlaybackControls`,
`ValueChip`, `OutcomeGroups`, `ownerStyles`), which keep their own look (S8). Its region strip, lanes, report tickets
and printed log are drawn in the component file itself.

## Idea and focal part per embed

Both embeds have no drawing in the default state (the scenario controls, the kit code screen and the kit prediction
card). The drawing, the time slot stepped region by region with each process's report queue, appears after a
prediction is locked in or skipped.

| Embed | Lesson words the figure serves | Idea | Focal part (`data-fig-focus`) |
| --- | --- | --- | --- |
| F2C `flow-control.mdx` @809, `preset="reset-nba-flush"` (six presets in the picker) | "Watch the queue in time slot 0 of the traffic-light bench. Start with the reset driven by `<=` at t = 0 and step until the change of `state` flushes both decoders' pending reports" | a violation report waits on its process's queue until the Observed region, and a flush point discards it | the report queues: the tray that holds the processes and their pending-report trays (`report-queues`) |
| F3B `index.mdx` @1381, `preset="assert-forms-glitch"` (one preset, no picker) | "Pick an assertion, predict whether it reports, then step the regions and watch each queued report get flushed or mature." | an immediate assertion reports at once, a deferred one queues and is flushed or matures | the same tray (`report-queues`) |

Both paragraphs point at the queue, and both decoders' queues (@809) are part of it, so the focal part is the tray of
all the lanes rather than one lane. It is paint only and the same in every scenario.

## What changed

- **Panel.** `fig-panel` on the `VisualFrame` (the tier field behind it). No size change.
- **Scenario controls** (the scenario picker @809; the assertion picker and the program-writes toggle @1381): a
  recessed tray of controls on the panel's field: opaque (`bg-card` under the `--fig-well` tint), an inset shade, a
  soft hairline (it holds controls, not the drawing). Its 1 px border and 5 px padding sit in a 6 px negative margin
  (`!mt-2.5 -mx-1.5 !-mb-1.5`; the frame's `space-y-4` sets the top margin), so nothing moves. The scenario picker is
  the kit `SegmentedControl` with its existing `className` prop; the `control_type` picker of the `$assertcontrol`
  scenario stays plain. Before: no tray. This is the default state's one well, and the gate's G14 needs one (see the
  gate results).
- **Report queues (focal, `data-fig-art="report-queues"`).** The lanes list is now a tray that sits lower than the
  lanes on it: an opaque page-colour floor (`bg-background`, so the amber prediction card does not show through it,
  S7), an inset shade, the secondary neutral as its border (`border-fig-generic`), and as the focal part a 1.5 px
  `muted-foreground` ring (2.5 px outline in all, no layout) and a soft neutral glow. Its 1 px border and 5 px padding
  sit in a 6 px negative margin (`!mt-1.5 -mx-1.5 !-mb-1.5`), so the lanes keep their place and width and nothing below
  moves (proved below). Neutral, because a queue has no role. Before: a plain grid with no frame.
- **Lanes** (one per process): neutral glass at rest (quiet gradient over `bg-card`, lit rim, offset-3 shadow, soft
  hairline). The lane running now: cyan (active) at rest, 40% of the body, its 2 px `border-fig-cyan` (the 2 px border
  it had before is kept), not raised and not glowing; "running now" is `text-fig-cyan-text`. Before: `bg-background/50`
  with a literal cyan border.
- **Owner tag** (TB, DUT): 11 px (was 9 px, under the 11 px floor), with 2 px side padding instead of 4 px, so the tag
  keeps about its width and the lane header wraps as before (measured below: no height change). Its colours are the
  kit's `ownerStyles` (S8).
- **Report tickets.** A report here is a violation or failure report, so its hue is rose (error), with the state carried
  by strength and line style as before:
  - pending (on the queue): rose at rest (40% of the body), 1 px `border-fig-rose`; queued (joined at this step): the
    same, dashed; may still mature: the same, dotted 2 px (the 2 px it had);
  - matured (it is printed): rose at full strength, 2 px `border-fig-rose` (kept), still at rest height (one raised
    part per figure);
  - flushed and flushed by Kill: neutral glass, `border-fig-generic`, muted text struck through (kept);
  - not queued: a dashed `border-fig-generic` ghost on `bg-card`, no body.
  - The status word is `text-fig-rose-text` on a live or matured report and muted on a discarded one; the detail
    ("state = x") is `text-muted-foreground` (it was the ticket colour at 80% opacity).
  - Before: amber (queued, pending, may still mature), emerald (matured), slate (flushed), rose (flushed by Kill),
    all literal. Amber means Z and testbench and emerald means match in the figure language; a matured violation report
    is not a match.
- **Empty queue slot:** dashed `border-fig-generic` on `bg-card` (was `border-border/70`, barely visible).
- **Region strip** (Active, NBA, Observed, Reactive, Postponed): each cell neutral glass at rest with a soft hairline;
  Postponed keeps its dashes. The current region: cyan (active) at rest, its 2 px `border-fig-cyan` kept, no glow.
  "✉ report" is `text-fig-rose-text`. Before: literal cyan and rose.
- **Narration** (`deferred-narration`): opaque neutral glass with the rim and soft shadow (was `bg-muted/30`).
- **Printed so far** (the log of reports): an opaque `bg-card` with a hairline, the lit rim and the soft shadow, and no
  glass or gradient over its lines (S5). A certain report is `text-fig-rose-text`, a possible one (`?`) is
  `text-muted-foreground` (it was literal amber).
- **Program-writes toggle** (@1381): pressed, it takes the pressed look of the segmented control beside it from the
  tokens (`border-fig-cyan bg-fig-cyan-fill`); it was literal violet, which means design. Its `min-h-9` and every word
  and attribute are unchanged; it is a control and stays a control (S2).
- **Code** stays the kit's dark code screen (S5). Literal colour classes: 40 in the base, 0 now.
- No word, font size other than the owner tag, weight, padding (other than the tag's sides) or border width changed.
  The two new frames are the controls tray and the queues tray above, each in a negative margin of its own size.

## Proof that words and behaviour did not change

jsdom (scratch vitest config and test in the git-ignored `test-results/proof-drv/`, not committed): the base file
(`git show 196de72c:src/components/visuals/DeferredReportVisualizer.tsx`) and the new file rendered side by side, each
in its own `<form>`, the same action applied to both, compared after every action: every element's own text, every
`aria-*`, role, title, test id, name, for, type, value, open, hidden, disabled, tabindex, href, min, max, step, id
(normalised), input, select and checked state, the last focused element and the whole text. Fake timers, so Play is
driven. Configurations: the two embeds' props.

- Scripted: every scenario in each embed's picker (6 for @809, 1 for @1381), every variant (control_type 4 and 5 for
  the `$assertcontrol` race; a1, a2, a3 each with the program-writes toggle off and on for @1381), each answer locked
  in and the reveal without predicting; after the reveal every outcome and every order, every step with Next, Previous,
  Reset, Play with six timer ticks, Pause, the scrubber at its end, start and middle, and the assumptions disclosure:
  3,437 compared states, 0 differences.
- Seeded: 8 walks of 120 random actions per configuration over whatever controls are on screen (clicks, selects,
  the scrubber, timer ticks): 1,936 compared states, 0 differences.
- Total 5,373 compared states, 0 differences, on the final file. The check catches a change: with three phrases altered
  on the base side ("running now", "flushed by Kill", "Nothing printed yet"), 3,517 of the 5,373 states differ.

Layout (Playwright on the dev server, scratch script `test-results/proof-drv/measure.cjs`): for both embeds, every
scenario and variant above, revealed, every outcome, every order and every step, at 390 and 1440 in both themes, the
visual's height and the top, height and width of every part with a test id, every lane, ticket, list and paragraph
and every button were measured; then the base box model was put back (the queues tray: the 12 px gap above and no
margin, padding or border beyond it; the controls tray: the 16 px gap above and no margin, padding or border beyond
it; the owner tag at 9 px with 4 px side padding) and they were measured again.

- On the final file (`d6a0f629`), dark, 390 and 1440, every scenario and variant in its default state and then every
  step after the reveal: 1,814 states, 0 differences.
- On the file before the controls tray was added (the rest identical), both themes, 390 and 1440, every step after the
  reveal: 3,576 states (@809 2,112, @1381 1,464), 0 differences. An earlier version with the tag at 11 px and its 4 px padding moved "▶ running now" to a second line in
one lane of @809 at 390 (24 px taller); the 2 px padding is the fix, and this measurement is from after it.

Unit tests: `tests/components/DeferredReportVisualizer.test.tsx` 9 of 9, `tests/components/InteractiveSlot.test.tsx`
27 of 27, `tests/components/lazy-mdx-heights.test.ts` 28 of 28, `tests/components/a11y-phase0.test.tsx` 14 of 14.
eslint clean on the component and its test.

## Heights (CSS px)

Default state, both themes equal, against the reserved height (`lazy-mdx-interactives.ts`: `mobileHeight` at 390,
`height` at 1440; @1381 is the `assert-forms-glitch` variant):

| Embed | Reserved 390 / 1440 | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- | --- |
| @809 | 1478 / 1076 | 1478 | 1478 | 1076 | 1076 |
| @1381 | 1146 / 772 | 1146 | 1146 | 772 | 772 |

Operated states, from the capture tool's walk (the same states BEFORE and AFTER, 390 and 1440, both themes):
@809 50 of 64 states and @1381 36 of 72 have the same height. The others are all
states reached after Play (Pause, Play again, Next after Play, the speed choices): the step the walk stops on depends on
timing, so BEFORE and AFTER stop on different steps (for example @1381 at 1440, BEFORE stopped on step 7 of 19 and
AFTER on step 10). The deterministic operated states match exactly, for example after "Lock in prediction": @809 at
390 and 1440 and @1381 at 390 and 1440 equal their BEFORE heights, as do the scenario choices, the assertion choices,
the program-writes toggle and the open assumptions.

The step-by-step layout measurement above is the proof that no operated state grows. One text under 11 px existed
before (the 9 px owner tag, after the reveal); it is now 11 px and no state grew for it.

## Gate results (`--only`, base 196de72c, unmodified runs after the last edit)

Each an unmodified run of `node scripts/figure-gates.cjs <lesson.mdx> --base 196de72c7eb51089720bba50e128d9bded559731 --url http://127.0.0.1:3210 --only '<id>'`
through `scripts/browser-slot.sh`, on the working tree after the last edit (the component file then was byte-identical
to `d6a0f629`). The machine was quiet (load average 5 to 7, memory free 45 to 50%).

| Embed | Result | Notes |
| --- | --- | --- |
| F2C @809 | PASS, every required gate | G5: 78 texts (min 6.06:1), 12 marks (min 6.73:1); G14 and G17 pass, 0 findings |
| F3B @1381 | PASS, every required gate | G5: 62 texts (min 6.07:1), 8 marks (min 6.73:1); G14 and G17 pass, 0 findings |

No G14 REVIEW note was printed. Reports (not committed):
`test-results/design-previews/codex/F2C_Procedural_Code_and_Flow_Control--flow-control/*.only-16.json` and
`test-results/design-previews/codex/F3B_Scheduling_Regions/F3B_Scheduling_Regions.only-24.json`.

An earlier run of @1381, before the controls tray, failed G14 "design declaration (missing a stage with depth)": the
gate looks for a well (`.fig-stage`, `.fig-well` or a `--fig-well` class) and the component had none, since the queues
tray leaves the `--fig-well` token out so the gate can measure its outline (G17 does not measure an element whose class
names the well). The controls tray is that well. Every other gate passed in that run.

Type check: `npx tsc --noEmit -p .` on the tree after the gates exited 0 with no errors.

## Decisions a reviewer may overturn

1. The focal part is the tray of all the lanes (the report queues), not one lane or one ticket: both paragraphs say
   "watch the queue", and @809 asks for both decoders' queues.
2. Reports are rose: on a queue at rest (40%), matured at full strength, discarded neutral. The base had amber for
   waiting reports and emerald for a matured one; in the figure language amber is Z and testbench and emerald is match,
   and a matured violation report is printed as an error. "Flushed by Kill" is neutral like "flushed" (the base had it
   rose); the words tell the two apart.
3. A possible report in "Printed so far" is muted rather than amber; the `?` glyph carries "possibly", as before.
4. "Printed so far" stays a light opaque card in light mode rather than becoming the dark code screen: S5 keeps a log
   that is a dark screen dark; this one was not, and a dark block under the queues in light mode competed with them.
5. The pressed program-writes toggle is cyan like the segmented control beside it (it was violet, which means design).
6. The owner tag is 11 px with 2 px side padding (was 9 px with 4 px), so it reaches the floor without moving the lane
   header.
7. The queues tray reaches 6 px past the lanes on each side, into the gaps above and below and into the prediction
   card's padding, so no box grows; the controls tray reaches 6 px into the frame's padding and the gaps round it.
8. The queues tray has no well tint (an opaque `bg-background` floor and an inset shade instead), so its outline is a
   mark the gate measures; the controls tray carries the well tint.
9. The `control_type` picker of the `$assertcontrol` scenario has no tray: a second tray 4 px under the first looked
   cramped.

## Unresolved

1. The default state (before a prediction) has no drawing and no focal part: the scenario controls, the kit code screen
   and the kit prediction card. Its new look is the panel's field only. Giving it a drawing would add elements, which
   this job may not do.
2. Kit parts keep their old look (S8), listed as kit requests: `PredictionPrompt` (literal amber card, emerald and rose
   verdicts, the amber lock button), `ValueChip` (literal value colours), `SegmentedControl` (literal cyan selected
   look), `OutcomeGroups` (literal cyan selected card and amber "first difference" and "Scheduler choice" badges),
   `PlaybackControls`, `ownerStyles` (literal violet and amber tags) and `VisualFrame`'s assumptions disclosure.
3. AFTER captures (not committed): `after/F2C_Procedural_Code_and_Flow_Control--flow-control` and
   `after/F3B_Scheduling_Regions` from the capture tool (with before|after compare sheets), and `after/extra/` (the
   stepper the first time each ticket status appears, and the whole visual at the last step, per embed, width and
   theme) from the measurement script. The capture tool's folders
   were taken on the final file (third round). `after/extra/` was taken on the file before the controls tray was added;
   the tray is above the stepper, so the stepper crops there show the final look, and the whole-visual images there
   show the scenario controls without their tray.
4. The capture tool's walk on @809 switches to the "Standard's unique if glitch" scenario at its second state, so its
   stepped states are of that scenario; the reset-with-`<=` flush the lesson names, and every ticket status, were looked
   at in `after/extra/` instead. No BEFORE capture of those states exists to compare with.

## Closing stage (2026-12-11)

The lead's rulings T14, T11 and W33 (cloud/batch-6.md, "Lead's decision"), carried out on `figures/batch-6`. One source
file changed: `src/components/visuals/DeferredReportVisualizer.tsx` (commit `d009ee2c`). No test, lesson, kit, gate,
exceptions or baseline file was edited. No word, attribute, text size, weight or border width changed.

- **T14, W15: matured solid at full strength, pending dashed at 40%.** A pending report (`⏳ pending`) was a solid 1 px
  rose outline over the rose body at 40%; it is dashed now, like a report that joined the queue at this step
  (`＋ queued`); the glyph and the word tell the two apart. A matured report is unchanged: a solid 2 px rose outline
  over the rose body at full strength, at rest height. Its ✓ glyph had no colour of its own and takes the ticket's
  `text-foreground`; measured on the page, it is `rgb(234, 236, 241)` in dark and `rgb(21, 27, 40)` in light, the
  foreground (no code change was needed for the glyph). The status word stays `text-fig-rose-text`. Looked at the first
  matured reports of @809 (scenario 2, step 9) at 390 and 1440, both themes, with a crop of the ticket: in light the
  matured ticket is a solid rose-bordered pink chip and the pending and queued tickets (@1381, step 7) dashed pale ones.
  The capture walk did not reach a matured report in @1381 (assertions a1 to a3 with the toggle off, every outcome);
  the ticket styles are the same table in both embeds.
- **T14, W16: "Printed so far" is the dark code screen.** It was an opaque light card with the lit rim. It is now
  `border-code-border bg-code-surface text-code-foreground` in both themes, with no rim or gradient (S5); its label and
  "Nothing printed yet." are `text-code-muted`. A certain report line was `text-fig-rose-text`: that token is a dark rose
  for light surfaces in light mode, there is no rose token for the code screen and no literal colour may be added, so a
  certain line is `text-code-foreground` and a possible one `text-code-muted` (it was `text-muted-foreground`); the ✉ and
  ? glyphs and the screen-reader "possibly:" carry the difference, as before. Box model unchanged (`rounded-lg border
  p-2`).
- **T11 (W17): no tray reaches past the column.**
  - Controls tray (`CONTROLS_TRAY`, the scenario picker @809 and the assertion picker and toggle @1381): the 6 px
    negative side margins are gone, so its sides line up with the code screen below. It keeps the 10 px top margin and
    the −6 px bottom margin (border and padding taken from the gaps above and below, as before). With 5 px side padding
    inside the column the scenario buttons wrapped into a fourth row at 390 (default 1526 against the 1478 reserve); the
    side padding is 2 px (`px-[2px] py-[5px]`). With that, choosing the third or fourth scenario (whose bold label is
    wider) still wrapped (+48 px at 390), so in the tray the scenario buttons sit 4 px apart side by side (`gap-x-1`,
    passed through the kit `SegmentedControl`'s own `className`; 8 px between rows as before). Seen: the buttons sit
    3 px inside the tray at the sides.
  - Queues tray (`QUEUES_TRAY`, focal): the 6 px negative side margins are gone; its sides line up with the narration
    above and "Printed so far" below. Its focal ring is drawn inside it now (`inset 0 0 0 1.5px`, `--muted-foreground`),
    with the inset shade moved below the ring; top and bottom as before. Side padding 3 px. Below `sm` each lane's side
    padding is 4 px (`px-1 py-2 sm:px-2`, it was 8), so a lane's content is as wide as before on a phone: with the lanes
    unchanged, 323 operated states of @809 at 390 were 16 to 64 px taller (lane headers such as "▶ running now"
    wrapped).
- **W33.** The doc comment of the focal queues tray sat above `CONTROLS_TRAY`; each constant now has its own, and the
  header comment describes the two trays, the inset focal outline, the code-screen log and the report hues as they are.

**Proof (words and behaviour).** The batch's jsdom harness, copied to `test-results/proof-close-small/drv/`
(git-ignored) with the batch-head file (`a70381fc`) on the left and the final file on the right: 5,373 compared states
(3,437 scripted, 1,936 seeded), **0 differences**. Check of the check: with the harness's three altered phrases on the
left, 3,008 of 3,921 states differ.

**Layout, every scenario and step.** The batch's measuring script, adapted (`test-results/proof-close-small/close.cjs`,
mode `drv` with measuring on): both embeds, every scenario and variant in its default state, then after "Reveal without
predicting" every outcome, order and step, at 390 and 1440 (dark): the visual's height and the top and height of every
part with a test id, lane, ticket, list, paragraph and button; then the batch-head box model put back with a style sheet
(both trays with 6 px negative side margins and 5 px side padding, lanes with 8 px side padding, the scenario buttons
8 px apart) and read again: 1,814 states, **0 differences**.

**Heights.** Default, from the closing captures (both themes equal), against the reserve (390 / 1440): @809 1478 / 1076,
@1381 1146 / 772, each equal to it.

**Unit tests and lint.** `tests/components/DeferredReportVisualizer.test.tsx`, `tests/components/a11y-phase0.test.tsx`
and `tests/components/lazy-mdx-heights.test.ts` pass. eslint clean on the file. On the final files: the five test files together, 157 of 157; `npx tsc --noEmit -p .`, 0 errors.

**Gates** (unmodified `--only` runs after the last edit, base `196de72c`, through `scripts/browser-slot.sh`):

| Embed | Result | Notes |
| --- | --- | --- |
| F2C @809 | PASS, every required gate | G5: 70 texts (min 6.06:1), 12 marks (min 6.73:1); G14 (2 views) and G17 (8 views) 0 findings |
| F3B @1381 | PASS, every required gate | G5: 54 texts (min 6.07:1), 8 marks (min 6.73:1); G14 and G17 0 findings |

No G14 REVIEW note. G5 samples 8 texts fewer than the batch's runs (78 and 62). Read from the gate's code, not from its
report: the gate samples text only inside elements whose class names a figure token (`fig-`), and "Printed so far" lost
its only such class (the lit rim's `--fig-obj-highlight`) when it became the code screen, so its label and "Nothing
printed yet." in four views are no longer sampled. Reports (head `d009ee2c`, not committed):
`test-results/design-previews/codex/F2C_Procedural_Code_and_Flow_Control--flow-control/*.only-16.json` and
`test-results/design-previews/codex/F3B_Scheduling_Regions/F3B_Scheduling_Regions.only-24.json`.

**Looked at** (`test-results/design-previews/batch-6/DeferredReportVisualizer/close/`, not committed; 390 and 1440,
both themes): each embed's default (the controls tray) and last step; the stepper the first time each ticket status
appears (@809: queued, pending, flushed; @1381: printed, queued, pending, flushed) and the first matured report of @809
with a crop of the ticket.

**Unresolved.**

- No matured report of @1381 was captured (above).
- A certain report in "Printed so far" lost its rose text: the code screen has no rose token in both themes. A
  code-screen error token would bring it back.
- The scenario buttons in the controls tray are 4 px apart side by side where every other segmented control is 8 px.
- Both trays keep their 6 px negative margin at the bottom (into the gap below, not past the column's sides).
