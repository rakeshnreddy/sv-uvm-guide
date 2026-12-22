# ModportExplorer (batch 12)

File: `src/components/visuals/ModportExplorer.tsx`.

## Closing stage

Job shadow-a. Commit `ede4e335f` ("Figures batch 12: ModportExplorer closing fixes").

### F1: invalid shadow value

- Before: `inset_0_1px_hsl(var(--fig-obj-highlight)),inset_0_1px_4px_hsl(var(--fig-obj-shadow)/0.3)`, which is invalid CSS because the token already carries an alpha. The browser dropped the whole `box-shadow` declaration.
- Now: `inset_0_1px_hsl(var(--fig-obj-highlight)),inset_0_1px_4px_hsl(var(--fig-obj-shadow))`. The element: `well` (the module's view container, in the default state). The top highlight in the same declaration now paints too.
- Default height unchanged (table below). grep at the end: no `fig-obj-shadow)/` or `fig-obj-highlight)/` left in the file.
- Words and behaviour: scratch Vitest (jsdom), the batch-head file (`e26d30a45`) rendered beside the new file, the same seeded clicks on both (buttons, radios, checkboxes, summaries, selects; five walks of 40 steps per configuration), comparing all text and every attribute except `class`, `style` and `data-fig-*` (ids, radio `name`s and `url(#id)` references normalised), input values, checked, disabled and open: **200 states, 0 differences**. A copy with one changed word gave a difference at every step (checked on ModportExplorer, FsmEdgeStepper and InterfaceSignalFlow). Not committed.
- Unit tests: the component's own spec and `tests/components/a11y-phase0.test.tsx` pass (7 files, 70 tests for the six components of this job). eslint is clean on the file. `npx tsc --noEmit -p .` reported 0 errors at the end of the job.

### Looked at

- BEFORE (before the edit, on the dev server): `test-results/design-previews/batch-12/ModportExplorer/close/before/<lesson>/`, default plus 4 operated states, 390 and 1440, both themes. AFTER (after the edit): `close/after/<lesson>/`, the same states, with before|after compare sheets.
- I looked at the compare sheets in both themes and at 390 crops of the module view in both themes. The well is faintly recessed and the `bus.ready` row keeps the one focal ring. I did not soften it.

### Heights (default state, outer CSS px, from the AFTER captures; BEFORE identical)

| Embed | 390 dark / light | 1440 dark / light | Reserved mobile / desktop |
| --- | --- | --- | --- |
| @394 (F4B) | 2153 / 2153 | 1401 / 1401 | 2153 / 1401 |

### Gate (`--only`, unmodified run after the last edit, base `822afc439`, dev server)

- F4B `ModportExplorer@394`: PASS, every required gate; REVIEW G14 'No drawing isolated in the default state or after the first reveal' at 1440 in both themes (S1).
