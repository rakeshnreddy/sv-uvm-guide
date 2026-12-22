# AxiIdOrderingVisualizer (batch 12)

File: `src/components/visualizers/AxiIdOrderingVisualizer.tsx`.

## Closing stage

Job shadow-a. Commit `55324b684` ("Figures batch 12: AxiIdOrderingVisualizer closing fixes").

### F1: invalid shadow value

- Before: `inset_0_2px_6px_hsl(var(--fig-obj-shadow)/0.5)`, which is invalid CSS because the token already carries an alpha. The browser dropped the whole `box-shadow` declaration.
- Now: `inset_0_2px_6px_hsl(var(--fig-obj-shadow))`. The element: `TRAY` (the 'Play the slave' tray and the read-after-write checker tray, both after the reveal). The tray keeps `border-border` and its opaque `bg-card` base under the well tint, so it stays opaque on the amber prediction card (S7).
- Default height unchanged (table below). grep at the end: no `fig-obj-shadow)/` or `fig-obj-highlight)/` left in the file.
- Words and behaviour: scratch Vitest (jsdom), the batch-head file (`e26d30a45`) rendered beside the new file, the same seeded clicks on both (buttons, radios, checkboxes, summaries, selects; five walks of 40 steps per configuration), comparing all text and every attribute except `class`, `style` and `data-fig-*` (ids, radio `name`s and `url(#id)` references normalised), input values, checked, disabled and open: **400 states, 0 differences**. A copy with one changed word gave a difference at every step (checked on ModportExplorer, FsmEdgeStepper and InterfaceSignalFlow). Not committed.
- Unit tests: the component's own spec and `tests/components/a11y-phase0.test.tsx` pass (7 files, 70 tests for the six components of this job). eslint is clean on the file. `npx tsc --noEmit -p .` reported 0 errors at the end of the job.
- Seen, not changed (for the lead): in the revealed state the waveform screen above the slave tray lets the amber card tint through (that is not `TRAY`, and not in this brief).

### Looked at

- BEFORE (before the edit, on the dev server): `test-results/design-previews/batch-12/AxiIdOrderingVisualizer/close/before/<lesson>/`, default plus 4 operated states, 390 and 1440, both themes. AFTER (after the edit): `close/after/<lesson>/`, the same states, with before|after compare sheets.
- I looked at the operated state after 'Lock in prediction' (s04) at 1440 in both themes, where the slave tray shows. The tray reads as recessed. The focal checker list inside keeps its ring, which is the strongest outline. The default state does not show the tray, and its compare sheets are the same as before.

### Heights (default state, outer CSS px, from the AFTER captures; BEFORE identical)

| Embed | 390 dark / light | 1440 dark / light | Reserved mobile / desktop |
| --- | --- | --- | --- |
| @294 (B-AXI-3) | 851 / 851 | 589 / 589 | 851 / 589 |
| @512 (B-AMBA-F3, interconnect) | 1089 / 1089 | 723 / 723 | 1089 / 723 |

### Gate (`--only`, unmodified run after the last edit, base `822afc439`, dev server)

- B-AXI-3 `AxiIdOrderingVisualizer@294`: PASS, every required gate.
- B-AMBA-F3 `AxiIdOrderingVisualizer@512`: PASS, every required gate.
