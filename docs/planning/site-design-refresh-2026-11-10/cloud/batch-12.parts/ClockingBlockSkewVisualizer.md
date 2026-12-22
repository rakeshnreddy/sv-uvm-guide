# ClockingBlockSkewVisualizer (batch 12)

File: `src/components/visuals/ClockingBlockSkewVisualizer.tsx`.

## Closing stage

Job shadow-a. Commit `6d8b1613e` ("Figures batch 12: ClockingBlockSkewVisualizer closing fixes").

### F1: invalid shadow value

- Before: `inset_0_1px_hsl(var(--fig-obj-highlight)),inset_0_1px_4px_hsl(var(--fig-obj-shadow)/0.3)`, which is invalid CSS because the token already carries an alpha. The browser dropped the whole `box-shadow` declaration.
- Now: `inset_0_1px_hsl(var(--fig-obj-highlight)),inset_0_1px_4px_hsl(var(--fig-obj-shadow))`. The element: the waveform figure's well (`<figure className="fig-stage ...">`). The whole declaration was dropped, the highlight line included; both now paint.
- Default height unchanged (table below). grep at the end: no `fig-obj-shadow)/` or `fig-obj-highlight)/` left in the file.
- Words and behaviour: scratch Vitest (jsdom), the batch-head file (`e26d30a45`) rendered beside the new file, the same seeded clicks on both (buttons, radios, checkboxes, summaries, selects; five walks of 40 steps per configuration), comparing all text and every attribute except `class`, `style` and `data-fig-*` (ids, radio `name`s and `url(#id)` references normalised), input values, checked, disabled and open: **200 states, 0 differences**. A copy with one changed word gave a difference at every step (checked on ModportExplorer, FsmEdgeStepper and InterfaceSignalFlow). Not committed.
- Unit tests: the component's own spec and `tests/components/a11y-phase0.test.tsx` pass (7 files, 70 tests for the six components of this job). eslint is clean on the file. `npx tsc --noEmit -p .` reported 0 errors at the end of the job.
- Seen, not changed (for the lead): the result note at line 484 is an info-blue panel (`border-info/60 bg-fig-info-fill`), which S10 rules out as a figure state hue. Not in this brief.

### Looked at

- BEFORE (before the edit, on the dev server): `test-results/design-previews/batch-12/ClockingBlockSkewVisualizer/close/before/<lesson>/`, default plus 4 operated states, 390 and 1440, both themes. AFTER (after the edit): `close/after/<lesson>/`, the same states, with before|after compare sheets.
- I looked at the compare sheets and at 1440 crops of the waveform well in both themes. The inset shadow is soft and the 1 px top highlight is barely visible. The well stays recessed, and no ring appears. I did not soften it.

### Heights (default state, outer CSS px, from the AFTER captures; BEFORE identical)

| Embed | 390 dark / light | 1440 dark / light | Reserved mobile / desktop |
| --- | --- | --- | --- |
| @570 (F4C) | 1907 / 1907 | 1242 / 1242 | 1907 / 1242 |
| @66 (I-SV-3A coverage-options) | 1907 / 1907 | 1242 / 1242 | 1907 / 1242 |

### Gate (`--only`, unmodified run after the last edit, base `822afc439`, dev server)

- F4C `ClockingBlockSkewVisualizer@570`: FAIL G14 'first drawing pixels 0.00% changed (floor 5.5%)', 2 findings; every other gate passed. The same gate run against the live site (the base) gives the same FAIL line, so the failure was there before this edit. The drawing is the component's waveform, already in the new look (S1: recorded, not chased).
- I-SV-3A `ClockingBlockSkewVisualizer@66`: FAIL G14, the same line and cause as @570; every other gate passed.
