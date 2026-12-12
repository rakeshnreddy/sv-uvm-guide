## RunEndingExplorer

Commit `49fbcfd7`. File: `src/components/visuals/RunEndingExplorer.tsx` (16 lines added, 4 changed). Base commit for every
gate run: `196de72c7eb51089720bba50e128d9bded559731`. No test, lesson, kit, gate, exceptions or baseline file was edited,
and no other source file. The shared loop view and the shared narration, log and ending pieces come from
`run-ending/SchedulerLoopView.tsx`, restyled in the part job (`2a771c99`, see `SchedulerLoopView.md`); the lanes and the
process table come from `ForkJoinVisualizer.tsx` (already in the new look). Neither file was edited here.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx` | line 558, `view="lanes" preset="severity-and-end"` | `PASS — every required gate passed` |
| `T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx` | line 630, `view="lanes" preset="watchdog-race"` | `FAIL — 1 of 11 gates failed` (G14 first drawing pixels, ruling S1; below) |
| `T1_Foundational/F3A_Simulation_Semantics/index.mdx` | line 603, `view="loop" preset="scheduler-loop"` | `PASS — every required gate passed` |

### Idea and focal part

- **F2D @558.** The words before the embed: "Notice which of the four statements returns to the `initial` block,
  whether the `final` summary prints, and how the `FAIL` count changes". Idea: `$error` returns, `$fatal` and
  `$finish` end the run (and `final` runs), `$stop` suspends it (and `final` does not run). The point is carried by the
  lanes as the reader steps: whether the `initial` lane goes on after t = 20 ns and whether a `final` lane appears.
  Focal part: the lanes' dashed cursor, the step the narration describes (`data-fig-focus="lanes-cursor"`, through
  `ProcessLanes`' own `focal` prop).
- **F2E @630.** The words: "Notice which runs never end, and why the watchdog cannot help in each." Idea: `join_any`,
  `disable fork` and the watchdog decide whether a verdict prints; a hang ends only through the watchdog's `$fatal`, a
  deleted `$finish` or a zero-delay loop never ends. Focal part: the same dashed cursor; at the last step it stands at
  the time the run stopped, beside the lanes that are still waiting (⏸).
- **F3A @603.** Unchanged by this commit: the view returns the part's loop view, whose focal part is the box executing
  now (`data-fig-focus="loop-box"`, part job).
- In both lanes embeds the narration, the log and the ending panel rest (part job), and the process table's row of the
  current process keeps its flat cyan tint (`ForkJoinVisualizer`). Exactly one focal declaration was found on the page in
  each of the 36 end states captured (below).

### What changed and why

- **Panel.** Both lanes views' `VisualFrame` gets `fig-panel` (the tier field). The loop view already had it.
- **The lanes on the amber card (S7).** The revealed lanes view sits inside the kit's amber `PredictionPrompt` card, and
  `ProcessLanes`' well is translucent (`--fig-well`, 12% in dark, 1.4% in light), so the card's amber showed through it.
  The drawer passes `bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))]` through the part's
  `className` prop: tailwind-merge replaces the translucent well colour with `bg-card`, and the well's tint lies over it
  as an image, as the part's flowchart tray does. Nothing inside the SVG changed.
- **The process table on the amber card (S7).** `ThreadTable` had no background, so the card showed through it. The grid
  that holds it gets `[&>:first-child]:bg-card`, which paints the table's own rounded box; no wrapper element was
  added, so the DOM is the same as before.
- **Focal declaration.** `ProcessLanes` gets `focal`, which puts `data-fig-focus="lanes-cursor"` on its dashed cursor
  (the drawing is the part's, unchanged; S1).
- **Controls on the code screen** (the line control of F2D's statement line). The select's focus ring was literal
  `ring-cyan-300` and is `ring-code-foreground` (the code screen's own foreground, as `SubroutineLab`); the checkbox was
  `accent-cyan-400` and is `accent-primary` (the site's control colour, as `PrintingLab`). They are controls, not figure
  objects (S2). Literal colour tokens in the file: 2 at the base, 0 now.
- No border width, padding, font size, weight or word changed; no element was added, removed or moved.

### Proof (words and behaviour)

In jsdom (scratch vitest config and test in the git-ignored `test-results/proof-ree/`, not committed; the harness of the
part job, pointed at this file): the base file (`git show 196de72c:src/components/visuals/RunEndingExplorer.tsx`) and
the working file, both over the HEAD `SchedulerLoopView` part, rendered side by side, each in its own `<form>`, the same
action applied to both, compared after every action: every element's own text, every `aria-*`, role, title, test id,
name, for, type, value, min/max/step, open, hidden, disabled, tabindex, id (normalised), input value and checked state,
the focused element and the whole text, plus one line per element, so an added or removed element counts as a
difference. Class, style and `data-fig-*` are left out. Fake timers, so Play is driven.

- Scripted: F3A loop view, 4 programs × 5 end answers × 5 jump answers, stepped to the end, then scrub, previous, Play,
  Pause, Reset (4,475 states); F2D lanes, every statement × `n_fail++` on and off × three answer modes, stepped to the
  end, then the same transport; F2E lanes, every way the run goes × three answer modes, the same (6,038 scripted
  states in all).
- Seeded random walks: the three embed configurations × 8 walks × 120 actions over every enabled control (4,084 states).
- **10,122 compared states, 0 differences.**
- Check of the check: with one word changed in a copy of the base file ("Counters after this step" to "Counters after
  the step"), the same run reported 2,068 of the 10,122 states, the first at the first revealed lanes state of F2D.

### Heights

CSS px of the visual. Default: from the capture tool's `index.json` files, before (setup's BEFORE set) and after.

| Embed | 390 dark | 390 light | 1440 dark | 1440 light | Reserved (mobile / desktop) |
|---|---|---|---|---|---|
| F2D @558 default, before | 1358 | 1358 | 928 | 928 | 1358 / 928 |
| F2D @558 default, after | 1358 | 1358 | 928 | 928 | |
| F2E @630 default, before | 2233 | 2233 | 1727 | 1727 | 2233 / 1727 |
| F2E @630 default, after | 2233 | 2233 | 1727 | 1727 | |
| F3A @603 default, before | 1277 | 1277 | 975 | 975 | 1277 / 975 |
| F3A @603 default, after | 1277 | 1277 | 975 | 975 | |

- Operated states from the capture tool (`--states all --max-states 30`): every state up to and including the first
  Play has the same height before and after, at both widths and in both themes (F2D s01 to s11, F2E s01 to s05; F3A
  s01 to s07, two past its first Play at s05, and every F3A state at 390 light). The later states follow a timed Play
  that stops on a different step in each run (for example F2D 1440 dark s14: step 4 of
  11 before, step 6 after), so the tool's pairs show different steps: 32 of 84 pairs differ in F2D, 32 of 60 in F2E,
  3 of 51 shared labels in F3A. They are not comparable and were not used.
- The end of every run, which the tool does not reach: a scratch Playwright script (through `scripts/browser-slot.sh`)
  revealed and scrubbed to the last step for F2D with `$error` (counter on and off), `$fatal`, `$stop` and `$finish`,
  and for F2E with each of the four ways the run goes, at 390 and 1440 in both themes: 36 states. For a BEFORE set the
  same script ran with the base file served by the dev server for about three minutes (the file was then restored; its
  SHA-1 before and after matched, and it was committed from that content). **36 of 36 end states have the same height
  before and after** (F2D 390: 2940 to 3202; F2E 390: 3539 to 3982; F2D 1440: 2032 to 2113; F2E 1440: 2608 to 2809).
- No operated state grew. No text size changed; nothing was under 11 px.

### Look (what was seen)

Images under `test-results/design-previews/batch-6/RunEndingExplorer/` (not committed): `after/<lesson>/` (the capture
tool, 390 and 1440, both themes, `--states all --max-states 30`, with `compare--…` sheets against setup's BEFORE set;
84, 60 and 74 captures, 0 errors), `after/extra/` and `before/extra/` (the 36 end states each, and the select with
keyboard focus at 1440), and `crops/` (side-by-side crops used to look).

1. Default (compare sheets, 390 and 1440, both themes): the tier field is the only visible change, and the checked box
   on the code screen is the primary blue (light blue in dark mode, dark blue with a white tick in light mode) instead
   of cyan. Both read against the dark code screen.
2. Revealed lanes (capture-tool states of F2D, steps 4 to 10 of 11, and F2E, steps 7 and 10 of 54, at 1440 and 390, both
   themes): the lanes' well and the
   process table are now opaque; in dark mode they read as neutral dark cards instead of brown-tinted ones, in light
   mode as white instead of a faint cream. The cursor is the one cyan line on the lanes.
3. End states (F2D `$fatal` 1440 dark, `$stop` 1440 light; F2E hang 390 light, zero-delay loop 390 dark, `$finish`
   deleted 1440 light before and after): the ending panels are the part's opaque emerald and caution panels; the lanes
   and the table are opaque beside them; the logs are the dark screen in both themes.
4. The select's focus ring (keyboard focus, 1440, both themes) is a light ring on the code screen in both themes.
   One round was enough; nothing was changed after the first captures.

### Unit tests and lint

- `tests/components/RunEndingExplorer.test.tsx`, `tests/components/lazy-mdx-heights.test.ts` and
  `tests/components/a11y-phase0.test.tsx`: 52 of 52 pass after the last edit; no expectation changed.
- `eslint --max-warnings 0` on the component and its test: clean. `npx tsc --noEmit -p .` once at the end: exit 0, no
  output.

### Gate result per embed

Each from an unmodified run after the last edit to the component (`--base 196de72c…`, `--url http://127.0.0.1:3210`,
`--only RunEndingExplorer@<line>`); the three runs were taken one after another in one browser slot.

- **F2D @558: `PASS — every required gate passed`.** REVIEW G14 at 1440 dark and light: "No drawing isolated in the
  default state or after the first reveal" (accepted under S1). The gate's reveal presses only the "Reveal without
  predicting" buttons on screen at that moment; F2D nests its second question inside the first, so the lanes never
  render in the gate: G5 measured 0 texts and G17 checked 0 views for this embed. The same lanes in F2E were measured.
- **F2E @630: `FAIL — 1 of 11 gates failed`.** G14 "first drawing pixels (0.00% changed (floor 5.5%))" at 1440 dark and
  light. The view declares no `data-fig-art`, so the gate isolates the physical SVG after the reveal, which is
  `ProcessLanes`' lanes drawing, a shared part already in the new look and unchanged here: ruling S1, recorded, not
  chased. Every other gate passes: G5 68 texts (min 6.07:1) and 28 marks (min 3.40:1); G17 8 views, 0 findings (the
  focal cursor's outline measured).
- **F3A @603: `PASS — every required gate passed`.** G5 140 texts (min 5.51:1), 24 marks (min 4.07:1).
- All three: G7 notes 2 existing palette classes on untouched lines, `text-cyan-200` and `text-amber-200` in
  `SchedulerLoopView.tsx` (the log's newest line and severity placeholder on the code screen, kept by the part job).

### Decisions a reviewer may overturn

- **The focal part is the cursor, not a lane.** The words point at the `initial` lane (F2D) and at the lanes still
  waiting at the end (F2E). `ProcessLanes` exposes only the cursor as a focal hook; naming a lane would need an edit to
  `ForkJoinVisualizer.tsx`, which is not this job's file. The cursor sits on the lane the narration is about at each
  step.
- **Opaque well through `className`.** It relies on tailwind-merge dropping `ProcessLanes`' `bg-[hsl(var(--fig-well))]`
  in favour of `bg-card`. If the part ever adds its own opaque base, the drawer's class should go.
- **The table painted through a child variant** (`[&>:first-child]:bg-card` on the grid) instead of a wrapper element,
  to keep the DOM identical. It depends on `ThreadTable` staying the grid's first child; a reviewer may prefer an opaque
  base inside `ThreadTable` itself (a `ForkJoinVisualizer` change).
- **Control colours.** `accent-primary` for the checkbox and `ring-code-foreground` for the select, not a figure hue:
  they are controls (S2). In light mode the primary accent (200 88% 31%) on the code screen is the weakest of the two.

### Kit requests (kit parts seen in the old look; not overridden here)

- `PredictionPrompt`: 15 literal colour tokens (the amber card both lanes views sit on, option states, the lock button,
  the feedback text). In F2D the second card is nested inside the first, amber on amber.
- `PlaybackControls`: 3 (Play and the slider in literal cyan). `SegmentedControl`: 2 (F2E's selected way, literal cyan).
  `CodeTrace`: 3 (the executing line). `ValueChip`: 3 (the changed counter).
- For the owner of `ForkJoinVisualizer.tsx` (shared part, not kit): an opaque base for `ProcessLanes`' well and for
  `ThreadTable` when they sit on a coloured card, so drawers need not paint them; a focal hook for a lane, for lessons
  whose words name a process rather than the current step.

### Unresolved

- G14 on F2E @630 (first drawing pixels 0.00% changed): the drawing is `ProcessLanes`, ruling S1.
- F2D's lanes are never seen by the gate (nested prediction, above); only the capture tool, the scratch script and the
  F2E run show them.
- At 390 the lanes keep their 620 px minimum and scroll sideways (`ProcessLanes`); in later steps the focal cursor is
  outside the visible part until the reader scrolls. At the last step it stands on the axis' end, over the ✓ and ⏸
  marks. Both were so before.
- At 390, F2D's statement line wraps into a narrow column beside the line control (`CodeTrace` with
  `renderLineControl`, the control is `max-w-[11rem]`). It was so before; narrowing the control would change the
  default height.
- The capture tool's states after a timed Play land on different steps before and after, so their heights were not
  compared; the 36 end states were compared instead.

### Closing stage (2026-12-11)

`RunEndingExplorer.tsx` was not edited in the closing stage. Its endings, narration and the F3A loop view are drawn by
the shared `SchedulerLoopView` part, changed in `e833132f` (rulings T7, T8 and T9; see that part's closing section).

- **T12 (W11).** No change, as ruled: the lanes' focal part stays `ProcessLanes`' dashed cursor. At 390 it is still
  outside the visible part of the lanes scroller in later steps, and at 1440 it is the thin dashed line at the axis'
  end beside full-strength bars (seen again in the F2E end states). A lane focal hook is a request for the owner of
  `ForkJoinVisualizer.tsx`, with the opaque base request (S1, S8).
- **T1.** G14 on F2E @630 ("first drawing pixels 0.00% changed", the drawing is the unchanged `ProcessLanes`): recorded
  under S1, not chased.
- **T3.** The G14 REVIEW notes on F2D @558 ("No drawing isolated in the default state or after the first reveal",
  1440, both themes): accepted under S1.
- **What the shared part's change shows here.** F2E @630: "$finish deleted" now ends on the neutral horizon panel with
  a neutral "Model horizon" chip, "zero-delay wait loop" on the rose panel with a rose "Time stopped" chip; "normal
  run" and "run hangs on a wait that never completes" stay emerald. F2D @558: the `$finish`, `$fatal` and `$error`
  endings stay emerald and the `$stop` ending stays caution (not ruled; see the part's Unresolved).

**Heights** (scratch script, `VisualFrame` section height; dark equal to light). Default: F2D @558 1358 / 928, F2E @630
2233 / 1727, F3A @603 1277 / 975 (390 / 1440), each equal to its reserve in `lazy-mdx-interactives.ts`. End states:
F2E @630 at 390 3538.88, 3827, 3783.13, 3981.5 and at 1440 2608, 2718, 2698.38, 2808.5 (normal, hang, `$finish`
deleted, zero-delay); F2D @558 `$stop` 3045.75 and 2031.52: equal, to the rounding, to the batch's BEFORE and AFTER
readings of the same states (`before/extra/` and `after/extra/heights.json`).

**Looked at** (`test-results/design-previews/batch-6/RunEndingExplorer/close/`, not committed): the default of F2D
@558 and F2E @630, the four F2E endings and the F2D `$stop` ending, at 390 and 1440 in both themes, with crops of the
ending panel and the narration (the light 390 crop of the `$stop` panel was not written; the whole frame was looked
at instead). The F3A @603 states are under `batch-6/SchedulerLoopView/close/`.

**Unit tests and lint.** `RunEndingExplorer.test.tsx`, `lazy-mdx-heights.test.ts` and `a11y-phase0.test.tsx`: 52 of
52 pass. `eslint --max-warnings 0` on `RunEndingExplorer.tsx` and `SchedulerLoopView.tsx`: exit 0. `npx tsc --noEmit
-p .`: exit 0, no output.

**Gate** (`node scripts/figure-gates.cjs <lesson> --base 196de72c7eb51089720bba50e128d9bded559731 --url
http://127.0.0.1:3210 --only RunEndingExplorer@<line>`, each through `scripts/browser-slot.sh`, after the last source
edit `e833132f`):

| Embed | Gate, last line | Notes |
|---|---|---|
| F2D @558 | `PASS — every required gate passed` | G5 0 texts and 0 marks, G17 0 views (the gate never sees the nested lanes); two G14 REVIEW notes (T3). The first try ended `FAIL — 9 of 11 gates failed` with a partial JSON (a measurement that did not complete, load average about 25); the retry, from an unmodified run, passed. |
| F2E @630 | `FAIL — 1 of 11 gates failed` | G14 first drawing pixels 0.00% changed (floor 5.5%), `ProcessLanes` (T1, S1); G5 68 texts (min 6.07:1), 28 marks (min 3.40:1); G17 8 views. |
| F3A @603 | `PASS — every required gate passed` | G5 140 texts (min 5.51:1), 24 marks (min 4.07:1); G17 8 views (the box executing now). |

Each result equals the wrap job's record gate for gate and number for number. The gate reaches no ending, so the
ending panels changed in this stage are measured by no gate; they were looked at instead.
