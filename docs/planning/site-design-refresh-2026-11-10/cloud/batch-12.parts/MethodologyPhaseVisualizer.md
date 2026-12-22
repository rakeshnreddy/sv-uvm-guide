# MethodologyPhaseVisualizer (batch 12)

File: `src/components/visuals/MethodologyPhaseVisualizer.tsx`.

## Closing stage

Job shadow-a. Commit `46fcb67bc` ("Figures batch 12: MethodologyPhaseVisualizer closing fixes").

### F1: invalid shadow value

- Before: `inset_0_2px_6px_hsl(var(--fig-obj-shadow)/0.5)`, which is invalid CSS because the token already carries an alpha. The browser dropped the whole `box-shadow` declaration.
- Now: `inset_0_2px_6px_hsl(var(--fig-obj-shadow))`. The element: `SCHEDULE_TRAY` (the two schedule trays shown after the reveal, at rest). The focal schedule (`SCHEDULE_FOCAL`) already had a valid shadow and is unchanged. The tray has `bg-card` under the well tint, so it is opaque on the amber card.
- Default height unchanged (table below). grep at the end: no `fig-obj-shadow)/` or `fig-obj-highlight)/` left in the file.
- Words and behaviour: scratch Vitest (jsdom), the batch-head file (`e26d30a45`) rendered beside the new file, the same seeded clicks on both (buttons, radios, checkboxes, summaries, selects; five walks of 40 steps per configuration), comparing all text and every attribute except `class`, `style` and `data-fig-*` (ids, radio `name`s and `url(#id)` references normalised), input values, checked, disabled and open: **200 states, 0 differences**. A copy with one changed word gave a difference at every step (checked on ModportExplorer, FsmEdgeStepper and InterfaceSignalFlow). Not committed.
- Unit tests: the component's own spec and `tests/components/a11y-phase0.test.tsx` pass (7 files, 70 tests for the six components of this job). eslint is clean on the file. `npx tsc --noEmit -p .` reported 0 errors at the end of the job.

### Looked at

- BEFORE (before the edit, on the dev server): `test-results/design-previews/batch-12/MethodologyPhaseVisualizer/close/before/<lesson>/`, default plus 4 operated states, 390 and 1440, both themes. AFTER (after the edit): `close/after/<lesson>/`, the same states, with before|after compare sheets.
- The capture tool's states do not reach the reveal, so a scratch Playwright script pressed 'Reveal without predicting' (default choices: the UVM_FATAL case) at 390 and 1440 in both themes: `close/after/revealed/MethodologyPhaseVisualizer@479--<width>-<theme>--reveal-common.png`. I looked at the 1440 crops in both themes and at the full 390 dark shot. Both trays read as recessed, with their hairline borders. The UVM_FATAL line stays the one focal part, with its ring, and the amber card does not show through the trays. The 390 shot taller than the window has the site's sticky header painted over one band (this is how the screenshot is taken, not the component).

### Heights (default state, outer CSS px, from the AFTER captures; BEFORE identical)

| Embed | 390 dark / light | 1440 dark / light | Reserved mobile / desktop |
| --- | --- | --- | --- |
| @479 (E-CUST-1) | 2149 / 2149 | 1279 / 1279 | 2149 / 1279 |

### Gate (`--only`, unmodified run after the last edit, base `822afc439`, dev server)

- E-CUST-1 `MethodologyPhaseVisualizer@479`: PASS, every required gate; REVIEW G14 'No drawing isolated in the default state or after the first reveal' at 1440 in both themes (S1).
