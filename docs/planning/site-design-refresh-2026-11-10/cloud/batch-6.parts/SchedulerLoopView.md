## SchedulerLoopView (shared part)

Commit `2a771c99`. File: `src/components/visuals/run-ending/SchedulerLoopView.tsx`. User: `RunEndingExplorer` (no other
file in `src` or `tests` imports the part). Base commit for every gate run: `196de72c7eb51089720bba50e128d9bded559731`.
No user component, test, lesson, kit, gate, exceptions or baseline file was edited. The kit parts the file uses
(`VisualFrame`, `CodeTrace`, `PlaybackControls`, `PredictionPrompt`, `SegmentedControl`) keep their own look.

### What it draws

The file holds two things:

- **The loop view** (its default export, the whole visual of F3A `index.mdx` @603, `view="loop"
  preset="scheduler-loop"`): the §4.5 scheduler loop as a flowchart of six boxes, synced to a model run, with a
  prediction before every jump of time, the events of the current time slot, the wake-ups booked for later, the
  simulation output and, at the last step, how the run ended. The lesson's words around the embed: "Notice that the
  box 'Move to the first nonempty time slot' lights up only when time moves, and that the zero-delay program never
  gets back to the check." Idea: time moves in one box only. The piece that carries the point is the box executing
  now, the one that "lights up". That box is the focal part.
- **Pieces shared with RunEndingExplorer's lanes view** (F2D `index.mdx` @558, `severity-and-end`; F2E `index.mdx`
  @630, `watchdog-race`): `RunNarration` (what happened at the step and why, with a kind chip, a "where" tag and
  caution tags), `RunLog` (the simulation output, a code screen), `EndingPanel` (how the run ended, at the last step
  only), plus `RevealSignal` and `codeLines`, which draw nothing. In the lanes view the drawing is the shared
  `ProcessLanes` (already in the new look, not a part of this job). F2D: "Notice which of the four statements returns
  to the initial block, whether the final summary prints"; F2E: "Notice which runs never end, and why the watchdog
  cannot help in each". The point is carried by the lanes and by the ending panel; these pieces therefore rest and
  declare no focal part, so the RunEndingExplorer drawer can name the lanes' focal part without a second declaration.

### What changed

Every colour is a figure token, a protected state hue or a site status token. Literal colour tokens in the file
(the gate's own count): 38 at the base, 2 now, both kept unchanged on the dark code screen (below); none added.

- **Panel.** The loop view's `VisualFrame` gets `fig-panel` (the tier field behind it). No size change.
- **Flowchart** (`data-fig-art` on its `<figure>`). A recessed tray: opaque (`bg-card` under the `--fig-well` tint),
  an inset shade, the secondary neutral (`border-fig-generic`) as its border. Before: a plain card with a hairline.
  - A box at rest is neutral glass (no role): the quiet gradient over `bg-card`, the lit rim, the soft shadow
    (offset 3), a soft hairline (`border-border`, a box that holds its own text). Before: a transparent box with
    `border-border/70`.
  - The decision box ("Is any time slot nonempty?") keeps its dashed outline, now in the secondary neutral at rest
    so the dashes read (round 2; at `border-border` they were barely visible in both themes).
  - The box executing now (`aria-current="step"`), the focal part, `data-fig-focus="loop-box"` on that `<div>` (not
    a button, not the figure): cyan (active) at full strength, a 2.5 px outline (the 1 px `border-fig-cyan` and a
    1.5 px ring, so the box does not grow), raised (offset 7) and a cyan glow. Its ▶ takes `text-fig-cyan-text`, its
    detail line the primary colour at 80% (the kit's sublabel rule on a lit part), and its note (for example "The
    slot never empties: …") the primary colour, medium weight (it was amber text). Before: `cyan-500` at 15%.
  - The check the loop passed on its way into final procedures ("↳ passed just now · …"): cyan at rest (40% of the
    body), 1 px cyan outline, rim and soft shadow; its note `text-fig-cyan-text`.
  - The arrows between boxes ("↓ yes", "↺ slot empty …", "↓ then the run is over") are unchanged secondary text.
- **"This time slot" and "Booked for later".** Opaque neutral glass readouts (quiet gradient over `bg-card`, rim,
  soft shadow), so the amber prediction card does not show through (S7). A pending item ("… is ready to run
  (pending)") was literal sky and takes `text-info`; done items stay secondary, the item "now" stays bold primary.
- **RunNarration.** The card keeps `bg-card` and its border and gets the lit rim and the soft shadow. The kind chip
  is an object at rest height: cyan for a step that runs, rose for a disable ("Disable"), the caution hue
  (`--warning`) for "Model horizon", each with its 1 px inset outline, rim and soft shadow. The "where" tag is
  neutral glass with its soft outline. The scheduler-choice and "Model assumption" tags were literal amber and take
  `bg-warning-subtle text-warning` (flat tags). Font weights and sizes unchanged.
- **EndingPanel.** Opaque (`bg-card`) with its state at rest, a 1 px outline in the state's hue, rim and soft
  shadow: ended through `$finish` emerald (`--fig-emerald` and its body at 40%), ended by itself (was sky) the info
  hue, suspended, hung or cut at the model horizon (was amber) the caution hue. Before: translucent tints over the
  amber card.
- **"Jump to the next time slot".** The one action after a jump prediction is now the site's filled primary button
  (ruling R4 of batch 5), from a cyan-tinted outline button. It keeps `h-10` and a 1 px (transparent) border, so its
  box is the same size.
- **RunLog.** Unchanged: the dark code screen in both themes. The newest printed line (`text-cyan-200`) and the
  severity placeholder (`text-amber-200/90`) keep their literal colours, as `SubroutineLab`'s log does on the same
  page; there is no code-screen token for them yet (batch 5 R14, V28).
- No border width, padding, font size, weight or word changed. Every new outline is a ring or an inset shadow.

### Proof (words and behaviour)

In jsdom (scratch vitest config and test in the git-ignored `test-results/proof-slv/`, not committed): the base
part (`git show 196de72c:…/SchedulerLoopView.tsx`) inside the base `RunEndingExplorer`, and the new part inside
`RunEndingExplorer` as committed at `HEAD` (equal to the base), rendered side by side in one document, each in its
own `<form>`, the same action applied to both, compared after every action: every element's own text, every
`aria-*`, role, title, test id, name (radio group names normalised), for, type, value, min/max/step, open, hidden,
disabled, tabindex, id (normalised in order of appearance), input value and checked state, fieldset and button
disabled state, the focused element, and the whole text. Class, style and `data-fig-*` are left out. Fake timers,
so Play is driven.

- F3A loop view, scripted: 4 programs × the end question answered with each of its 4 options or revealed without
  predicting × every jump question answered with option 0, 1, 2 or 3 or revealed; at every jump the Jump button,
  otherwise "Next loop step" to the last step; then scrub to the end, the start and the middle, previous, Play with
  4.2 s of timers, Pause, Reset: 4,475 states.
- F2D lanes, scripted: every statement at 20 ns × the `n_fail++` box on and off × three answer modes, stepped to the
  end, then the same transport: F2E lanes: every way the run goes × three answer modes, the same. With the loop
  walks, 6,038 scripted states.
- Seeded random walks: the three embed configurations × 8 walks × 120 actions over every enabled control (clicks,
  slider and select changes, the assumptions summary, timers advanced 0 to 1.5 s): 4,084 states.
- **10,122 compared states, 0 differences.** Every loop box was the active one in some state; every ending occurred
  (`$finish`, nothing left booked, model horizon, zero-delay loop, `$stop`); 408 states showed the Jump button.
- Check of the check: with two words changed in a copy of the base part ("Why: " to "Why? ", "Booked for later" to
  "Booked for later on"), the same run reported 6,758 of the 10,122 states, the first at the first state with the
  narration on screen.
- The proof ran again on the committed file after the last edit: 10,122 states, 0 differences.

### Heights

From the capture tool's index files, CSS px of the visual.

| F3A @603 | 390 dark | 390 light | 1440 dark | 1440 light | Reserved (mobile / desktop) |
|---|---|---|---|---|---|
| default, before | 1277 | 1277 | 975 | 975 | 1277 / 975 |
| default, after | 1277 | 1277 | 975 | 975 | |

- Operated states with the same label before and after are equal at both widths and in both themes from s01 to s07
  (assumptions open, program picked, option picked, prediction locked in, Play, Pause), and at 390 dark in all 17.
  The later states follow Play, which stops at a jump gate after a time that differs between runs: the tool labels
  them differently or catches a different step (for example s14 at 390 light, step 8 of 29 before and step 9 after),
  so their heights are not comparable. One such pair was looked at side by side (s14 at 390 light: a different step,
  the same boxes); the others were not checked one by one.
- F2D @558 and F2E @630: the part draws nothing in their default state (all its pieces sit inside the prediction
  card), so their default heights cannot change by this commit. They were not captured again with the capture tool.
- The revealed end states (ending panels, passed check, Disable chip) have no BEFORE measurement: neither the
  capture tool nor setup reaches them. From the diff no box can grow: no padding, border width or text size
  changed, and the Jump button keeps `h-10` and its 1 px border.
- No operated state grew for legibility; the smallest text is `text-xs` (12 px), as before.

### Look (what was seen)

Images under `test-results/design-previews/batch-6/parts/SchedulerLoopView/` (not committed): `after-r1/F3A_Simulation_Semantics`
(the capture tool, 390 and 1440, both themes, `--states all --max-states 30`, 74 captures, 0 errors, with
`compare--…` sheets against setup's BEFORE set), `after-r2/extra` (36 images from a scratch Playwright script, through
`scripts/browser-slot.sh`: in F3A each program to its last step, the jump prompt with the Jump button, the passed
check of the blocked waiter; in F2E the Disable step and the end of a normal run and of "$finish deleted"; 390 and
1440, both themes), and `crops/` (crops and side-by-side montages used to look).

1. Round 1 (capture tool, F3A). Default: the tier field is the only change, as intended. Revealed, at 390 and 1440,
   dark and light: one lit, raised, glowing cyan box in a recessed tray; the other boxes quiet glass; the readouts
   and the narration opaque on the amber card; the Jump button filled primary. Fault seen: the decision box's dashed
   outline was barely visible in both themes. Fixed (dashes in the secondary neutral at rest).
2. Round 2 (scratch script, after the fix): dashes read in both themes; the passed check is a quiet cyan box with
   its dashed cyan outline under the lit "final procedures" box; the four endings read emerald, info blue, caution
   amber (horizon) and caution amber (zero-delay), each opaque on the amber card; in F2E the "Disable" chip is rose
   and the "Active region" tag quiet; the logs are the dark screen in both themes. No third round was needed.

### Unit tests and lint

- `tests/components/RunEndingExplorer.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`: 38 of 38 pass, run
  after the last edit; no expectation changed. `tests/components/a11y-phase0.test.tsx` does not read this file.
- `eslint --max-warnings 0` on the part: clean. `npx tsc --noEmit -p .` once at the end: exit 0, no output.

### Gate result per embed

No embed was assigned to this part job (the list was empty); the three `RunEndingExplorer` embeds (F2D @558, F2E
@630, F3A @603) are gated later by that component's drawer, from the bases `a80ab119` committed. No gate was run here.
For the drawer: in F3A the flowchart carries `data-fig-art` and, once revealed, exactly one `data-fig-focus` (the
box executing now, with a 1 px `border-fig-cyan` the focal-outline check can sample); the lanes embeds get no focal
declaration and no `data-fig-art` from this part.

### User edits

None. No line of `RunEndingExplorer.tsx` changed.

### Decisions a reviewer may overturn

- **Ending hues.** Ended through `$finish` (also the implicit one of `$fatal`) is emerald (ok); ended by itself was
  sky and is the info hue; suspended, hung (zero-delay loop) and cut at the model horizon were amber and are the
  caution hue (`--warning`), not testbench amber. The zero-delay hang stays caution, not rose.
- **Caution tags.** "Model horizon", the scheduler-choice tag and "Model assumption" take the warning tokens, as
  `TraceNarration` draws a scheduler choice; `ForkJoinVisualizer`'s narration uses `fig-amber` for the same tag.
  Both read amber; a reviewer may want one of the two everywhere.
- **The note on the box executing now** was amber text and is the primary colour: it has no protected meaning, and
  amber on the lit cyan body has no tested floor.
- **Pending slot items** were sky and are `text-info` (the precedent of batch 4b, sky to info for Observed).
- **Tray border** at full secondary neutral, as DESIGN section 14 sets tray borders. In dark mode it is the brightest
  frame in the lower half of the visual.
- **Ending panel outline** at full strength in its hue. At 1440 dark the info-blue outline of "Ended at t = 22 ns:
  nothing left booked" sits close in hue to the focal cyan box above it; it is neither raised nor glowing.
- **Jump button** filled primary (R4). It is the only filled accent button on screen while it shows.

### Kit requests (kit parts seen in the old look; not overridden here)

- `PredictionPrompt`: 15 literal colour tokens (the amber card, option states in amber, emerald and rose, the lock
  button, the feedback text). Every piece of the loop view sits on this card.
- `PlaybackControls`: the Play button and slider in literal cyan (3 tokens).
- `SegmentedControl`: the selected program in literal cyan (2 tokens; also requested in batch 1).
- `CodeTrace`: 4 literal tokens (the executing line's cyan).
- A code-screen token set, so `RunLog`'s newest line and severity prefix can leave their literal colours (batch 5
  R14, V28).

### Unresolved

- No gate run (none assigned); the drawer's runs will be the first gate result for these embeds.
- F2D @558 was not captured AFTER at all, and F2E @630 only in the three states of the scratch script; the shared
  pieces look the same there as in F2E, but the F2D lanes with `$error`, `$fatal` and `$stop` were not looked at.
- The revealed end states have no BEFORE capture to set beside the AFTER ones (see Heights).
