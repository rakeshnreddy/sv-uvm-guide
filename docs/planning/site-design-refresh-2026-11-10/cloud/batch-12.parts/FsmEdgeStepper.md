# FsmEdgeStepper (batch 12)

File: `src/components/visuals/FsmEdgeStepper.tsx`.

## Closing stage

Job shadow-a. Commit `ac604c494` ("Figures batch 12: FsmEdgeStepper closing fixes").

### F1: invalid shadow value

- Before: `inset_0_1px_3px_hsl(var(--fig-obj-shadow)/0.35)`, which is invalid CSS because the token already carries an alpha. The browser dropped the whole `box-shadow` declaration.
- Now: `inset_0_1px_3px_hsl(var(--fig-obj-shadow))`. The element: the 101-detector's diagram well (`DetectorDiagram`, seq-detect-101 only; the traffic-light diagram does not use it). The shadow is the same `inset_0_1px_3px` as ConstraintSolverHeatmapVisualizer's well.
- Default height unchanged (table below). grep at the end: no `fig-obj-shadow)/` or `fig-obj-highlight)/` left in the file.
- Words and behaviour: scratch Vitest (jsdom), the batch-head file (`e26d30a45`) rendered beside the new file, the same seeded clicks on both (buttons, radios, checkboxes, summaries, selects; five walks of 40 steps per configuration), comparing all text and every attribute except `class`, `style` and `data-fig-*` (ids, radio `name`s and `url(#id)` references normalised), input values, checked, disabled and open: **400 states, 0 differences**. A copy with one changed word gave a difference at every step (checked on ModportExplorer, FsmEdgeStepper and InterfaceSignalFlow). Not committed.
- Unit tests: the component's own spec and `tests/components/a11y-phase0.test.tsx` pass (7 files, 70 tests for the six components of this job). eslint is clean on the file. `npx tsc --noEmit -p .` reported 0 errors at the end of the job.

### Looked at

- BEFORE (before the edit, on the dev server): `test-results/design-previews/batch-12/FsmEdgeStepper/close/before/<lesson>/`, default plus 4 operated states, 390 and 1440, both themes. AFTER (after the edit): `close/after/<lesson>/`, the same states, with before|after compare sheets.
- I looked at the compare sheets of both embeds in both themes and at 390 crops of the detector well in both themes. The well is faintly recessed, the `now` state keeps its ring as the only focal mark, and no ring was added. I did not soften it.

### Heights (default state, outer CSS px, from the AFTER captures; BEFORE identical)

| Embed | 390 dark / light | 1440 dark / light | Reserved mobile / desktop |
| --- | --- | --- | --- |
| @795 (F2C flow-control, traffic-light) | 2748 / 2748 | 2017 / 2017 | 2748 / 2017 |
| @806 (F2C index, seq-detect-101) | 2431 / 2431 | 1737 / 1737 | 2429 / 1737 (2 px, within 4) |

### Gate (`--only`, unmodified run after the last edit, base `822afc439`, dev server)

- F2C flow-control `FsmEdgeStepper@795`: FAIL G5 (60 texts min 5.32:1, 28 marks min 2.31:1, 4 below floor), FAIL G6 (24 phone text samples under 11 px, smallest 10.17 px), FAIL G14 (4 findings: design declaration missing a declared focal part or a report reason). The same gate against the live site gives the same three FAIL lines, so they were there before this edit; this embed (the traffic-light machine) does not render the well I changed. Recorded for the lead.
- F2C index `FsmEdgeStepper@806`: FAIL G14 'first drawing pixels 0.00% changed (floor 5.5%)', 2 findings; every other gate passed. The live site gives the same line. The drawing is the detector diagram, already in the new look (S1).

## Closing review fixes

Job closefix-fsm. Commit `27aeca8f8` ("Figures batch 12: FsmEdgeStepper (traffic-light variant) closing review fixes"). The fault: the traffic-light embed (F2C flow-control @795) was not in the new figure look. It had no focal part and no well, the states were painted in lamp colours (rose, emerald and amber), the 'loads 4'dN' text was under 11 px at 390, and the dashed arcs were faint. The base had the same faults; this stage did not cause them.

- The diagram (`TrafficDiagram`) now sits on a recessed, opaque well (`fig-stage`, `--fig-well`, 1 px `border-border`, inset shadow with no alpha on the token, no padding). The well is 362 px wide at most, so the default height stays the same.
- The states are neutral glass circles: a depth gradient, a rim, and a shadow pass, the same as the 101 detector's states. No state takes a lamp hue, so rose, emerald and amber keep their figure meanings. The state names still say which light each state is.
- There is one focal part, with a cyan 3-unit ring, a cyan body and a soft glow, and `data-fig-focus`. Before stepping, it is the reset state RED ("Reset is released before edge 0 with state RED"). Once stepping, it is the current state, whose name takes the cyan text hue. The other states rest at tier strength.
- The arcs are solid `stroke-fig-generic` lines with filled arrowheads, replacing the dashed `muted-foreground` lines. The 'timer == 0' labels are 11 units and each sits in its own band. At 390 each label is at least 6.4 px from every line and 5.0 px from every circle.
- The in-circle text is 11 and 12 units (was 9.5 and 10). The radius went from 40 to 42 so that 'loads 4'dN' fits inside the circle. The drawing renders at 11.7 px at 390 and 12.8 px at 1440, and at 10.65 px at 360 (the base was 10.17 px at 390).
- Other traffic-only parts: the frame takes `fig-panel`, like the detector. The prediction card is `border-fig-amber/60 bg-fig-amber-fill` with the card rim, matching the detector's card. A selected edge chip is `border-fig-amber bg-fig-amber-fill`. The current table row is `bg-fig-cyan-fill`. The timer chip is a neutral `border-border bg-muted/40`, because the timer is not a warning. I did not change the shared `ChoiceGroup` or `primaryBtn` (the amber `bg-amber-500` button), because the detector embed @806 also uses them. A move to `bg-primary` (S2, S14) is left for the lead.
- Heights: I measured the frame on the dev server and on the live base. Default state, light, the same in dark:

| Width | Live base | After | Reserved |
| --- | --- | --- | --- |
| 390 | 2747.7 | 2748.2 | 2748 |
| 768 | 2065 | 2065 | 2065 |
| 1024 | 2089 | 2089 | (same as base) |
| 1440 | 2017 | 2017 | 2017 |

- Words and behaviour: a scratch jsdom proof compared the batch-head file with the new file. It ran 400 states over the lesson and break-yellow presets, five seeded walks of 40 steps each, and found 0 differences. The proof compares all text, every attribute except class, style and data-fig-*, and the values, checked, disabled and open states. Inside the svg it keeps the words and the role and aria attributes, and it treats the new plain wrapper div as no line. A planted word change gave 400 differences of 400.
- Unit tests: `tests/components/FsmEdgeStepper.test.tsx` and `tests/components/a11y-phase0.test.tsx` pass (30 tests). eslint is clean. grep finds no `fig-obj-shadow)/` or `fig-obj-highlight)/` left in the file.
- Looked at: the default and revealed diagram at 360, 390, 768, 1024 and 1440 in both themes (scratch probe), the full revealed frame at 390 light, and the before|after compare sheets. BEFORE is `close/after/` from job shadow-a, taken at the batch head; the traffic embed had not changed since the base. AFTER is `test-results/design-previews/batch-12/FsmEdgeStepper/closefix/after/F2C_Procedural_Code_and_Flow_Control_flow-control/`. The capture tool does not reach the revealed states; the scratch probe captured those.
- Gate (`--only FsmEdgeStepper@795`, base `822afc439`, dev server): PASS G2, G5 (132 texts min 6.11:1, 28 marks min 4.01:1, 0 below floor), G6 (0 phone text samples under 11 px), G7, G11 to G17 (G14 0 findings). "PASS — every required gate passed". The KIT NOTE lines (G5 `stroke-border/70` and `stroke-muted-foreground/25` grid lines, G6 10.5 px waveform values at 390) come from the kit's CycleWaveform, so they are kit requests (S8).
