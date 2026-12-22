# InterfaceSignalFlow (batch 12)

File: `src/components/animations/InterfaceSignalFlow.tsx`.

## Closing stage

Job shadow-a. Commit `16eaf9621` ("Figures batch 12: InterfaceSignalFlow closing fixes").

### F1: invalid shadow value

- Before: `inset_0_2px_6px_hsl(var(--fig-obj-shadow)/0.5)`, which is invalid CSS because the token already carries an alpha. The browser dropped the whole `box-shadow` declaration.
- Now: `inset_0_2px_6px_hsl(var(--fig-obj-shadow))`. The element: `WELL` (the signal-path list and the direction table). The dropped declaration also held the well's `inset_0_0_0_1px` border ring, so the edit paints both for the first time: a hairline in `--border` (no brighter than the parts' rims) and a soft inset shadow at the top. Nothing in the well is focal, so the ring is not a focal ring.
- Default height unchanged (table below). grep at the end: no `fig-obj-shadow)/` or `fig-obj-highlight)/` left in the file.
- Words and behaviour: scratch Vitest (jsdom), the batch-head file (`e26d30a45`) rendered beside the new file, the same seeded clicks on both (buttons, radios, checkboxes, summaries, selects; five walks of 40 steps per configuration), comparing all text and every attribute except `class`, `style` and `data-fig-*` (ids, radio `name`s and `url(#id)` references normalised), input values, checked, disabled and open: **200 states, 0 differences**. A copy with one changed word gave a difference at every step (checked on ModportExplorer, FsmEdgeStepper and InterfaceSignalFlow). Not committed.
- Unit tests: the component's own spec and `tests/components/a11y-phase0.test.tsx` pass (7 files, 70 tests for the six components of this job). eslint is clean on the file. `npx tsc --noEmit -p .` reported 0 errors at the end of the job.
- Seen, not changed (for the lead): `WELL` uses `-m-2` with `p-2` to keep its box. Now that its edge paints, the well reaches 8 px past the column on both sides (the table well past the prediction card's edges; the path well past the right edge of the code row). That is what S13 rules out. Removing the negative margin either adds 16 px of height per well or leaves the content touching the hairline, so I did not restructure it under this item.

### Looked at

- BEFORE (before the edit, on the dev server): `test-results/design-previews/batch-12/InterfaceSignalFlow/close/before/<lesson>/`, default plus 4 operated states, 390 and 1440, both themes. AFTER (after the edit): `close/after/<lesson>/`, the same states, with before|after compare sheets.
- I looked at the compare sheets in both themes and at 1440 crops of the signal-path well. The well now reads as a recessed tray, and its hairline is fainter than the four step boxes' rims. The shadow is not heavy (the same `inset_0_2px_6px` as AxiChannelHandshakeVisualizer's tray), so I did not soften it.

### Heights (default state, outer CSS px, from the AFTER captures; BEFORE identical)

| Embed | 390 dark / light | 1440 dark / light | Reserved mobile / desktop |
| --- | --- | --- | --- |
| @556 (F4B) | 2608 / 2608 | 1692 / 1692 | 2576 / 1692 |

At 390 the default is 2608, 32 px over the reserved 2576. The BEFORE capture measured the same 2608, so this edit did not cause it; it was already there at the batch head.

### Gate (`--only`, unmodified run after the last edit, base `822afc439`, dev server)

- F4B `InterfaceSignalFlow@556`: PASS, every required gate (G2 0 differences, G5 min 5.79:1 text and 4.10:1 marks, G6 0 under 11 px, G11 to G17 0 findings); REVIEW G14 'No drawing isolated in the default state or after the first reveal' at 1440 in both themes (accepted by S1).

## Closing review fixes

Commit `b6575dd0e` ("Figures batch 12: InterfaceSignalFlow closing review fixes").

- Fault (S13): `WELL` was `-m-2 ... p-2`, so both wells (the signal path and the 'Direction per modport' table) reached 8 px past the column on each side, and after the F1 edit their hairline painted there. Fixed: `WELL` no longer has a margin. The signal-path list takes `-mb-2`; its grid now uses `gap-x-4 gap-y-2` in place of `gap-4`, so when the columns stack the well still sits 8 px below the code screen, as before. The table well keeps `!mt-2 !-mb-2`. At 1440 the path well's top now lines up with the code screen's top (before, it sat 8 px above it).
- Probe (dev, both themes, default and revealed): the wells now sit 0 px outside the column on both sides at 360, 390, 768 and 1440 (before: 8 px on each side). Default frame height is unchanged at 390 (2607.7), 768 (1810) and 1440 (1692). At 360 it grows by 16 px (2703.7 to 2719.7): the well's content is 16 px narrower, so the note under the table wraps one more line. 360 is not a reserved variant, and the base was already 128 px over the mobile reservation there. At 360 the table scrolled before the edit (327 px of content in a 318 px box) and still scrolls (327 in 302), so more of the drv column now sits behind the scroller edge. At 390 it does not scroll.
- Words and behaviour: scratch jsdom comparison of the batch-head file and the new file, five seeded walks of 40 clicks, comparing all text and every attribute except class, style and data-fig-*: 200 states, 0 differences. Not committed.
- Unit tests: the component's spec and `tests/components/a11y-phase0.test.tsx` pass. eslint is clean on the file. No `fig-obj-shadow)/` or `fig-obj-highlight)/` left.
- Looked at: default and revealed states at 360, 390, 768 and 1440 in both themes. The wells line up with the code screen and the prediction card, and the hairline no longer reaches past them.
- Gate (`--only InterfaceSignalFlow@556`, base `822afc439`, dev server): PASS, every required gate (G2 0 differences, G5 min 5.79:1 text and 4.10:1 marks, G6 0, G7 0, G11 to G17 0 findings). REVIEW G14 'No drawing isolated in the default state or after the first reveal' at 1440 in both themes is accepted under S1.

## Closing review fixes (reserved heights)

Commit `7cbf989de` ("Figures batch 12: InterfaceSignalFlow, InteractiveCode, ProtocolWaveform (reserved heights) closing review fixes").

- Fault: at 390 the default state rendered 2608 px against a reserved 2576 (32 px over), on the live site and on dev alike. Reproduced with `scripts/measure-lazy-interactive-heights.cjs` on F4B (dev, client navigation): phone 2576 reserved, 2608 rendered; mid 1692/1692; tablet 1810/1810; desktop 1692/1692.
- Fixed in the registry, not the component: `InterfaceSignalFlow.mobileHeight` in `src/components/mdx/lazy-mdx-interactives.ts` is now 2608. The other bands are unchanged. No word, attribute or paint of the component changed.
- After: phone 2608 reserved, 2608 rendered (delta 0, footprint delta 0); desktop 1692/1692.
- Looked at: the default state at 390 and 1440 in both themes on dev (2607.7 and 1692.0 px); it renders as before.
- Tests: `lazy-mdx-heights`, `InteractiveSlot` and `InterfaceSignalFlow` specs pass (60 tests). eslint clean on the registry file.
- Gate (`--only InterfaceSignalFlow@556`, base `822afc439`, dev): PASS, every required gate; REVIEW G14 'No drawing isolated...' at 1440 in both themes (S1).
