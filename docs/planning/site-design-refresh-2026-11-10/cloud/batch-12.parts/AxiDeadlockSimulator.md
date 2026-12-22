# AxiDeadlockSimulator (figures batch 12, F4)

File: `src/components/visualizers/AxiDeadlockSimulator.tsx`. Embeds: B-AXI-5 `AxiDeadlockSimulator@122`, B-AMBA-2
`AxiDeadlockSimulator@757`, B-AMBA-F3 `AxiDeadlockSimulator@394`. Base commit for every gate run:
`822afc4396c2d3ee127fafafc9a6f93a7dd96f83`. The look, the idea and the focal part are as closed in batch 8
(`cloud/batch-8.parts/AxiDeadlockSimulator.md`).

## Closing stage

Component commit: "Figures batch 12: AxiDeadlockSimulator closing fixes" (the component file only). The unit tests did
not change.

### What was done (F4)

The badge placement in `layoutEdges` (view only; the edges, their order and their numbers come from the model as
before):

- Clearances, in drawing units, measured with the phone radius (10): a badge's disc keeps 6 from every other disc and 4
  from every line that is not its own, measured from the stroke's edge (half the widest line, 1.25), and 2 from every
  node. Before: 2 from lines and discs.
- A badge looks first for a place along its line with 6 units of room to spare beyond those clearances (nearest the
  base's place, t 0.35, first), then for the first clear place, then for the place with most room. Candidates run from
  t 0.10 to 0.90 in steps of 0.02 (were 11 places from 0.20 to 0.70). The badges are placed in number order, then each
  is placed again against all the others (four rounds), so an early badge can give way to a later one.
- While a crowded graph still has a badge without a clear place, each line in turn may bow by another amount (18 as
  before; else 26, 10, 34, 2, 42 or -8), kept when the least room in the graph grows (three passes at most). The room
  tables are computed once per curve, and each graph's layout is kept in a module-level map, so a graph is laid out once.
- At 390 in the B-channel graph badges 3 and 4 now sit where lines 3 and 4 have spread apart (discs about 13 units
  apart, were about 3), and badge 2 is on its own stretch of the loop line: no cluster.

Badge geometry over every graph (all 256 subsets of the eight waits, scratch Vitest reading the layout and the drawn
curves, each line's real half width): badge to badge at least 6.2 units in all 256; badge to other lines at least 4 in
252. **Four graphs fall short** (policy masks 119, 127, 247 and 255, six, seven, seven and eight of the eight waits checked): badge
to a crossing line 2.5 to 3.8 units. More bow amounts, more passes and a wider t range (0.06 to 0.94) did not clear them;
I did not try a joint search over two lines' bows. For the lead: accept, or plan that search. All four presets meet both clearances. Before this edit 1,080 shortfalls in the same count (badge to
badge down to 2.4, badge to line down to -3.8).

### Words and behaviour

The batch-8 jsdom comparison (scratch, git-ignored `test-results/proof-b12-polish-deadlock/`), the batch-head file
(`git show HEAD:` before this commit) against the new file: twelve seeded walks of 150 actions and the scripted walk over
all 256 subsets x 3 predictions, then the presets; inside the SVG geometry attributes (d, cx, cy, x, points, r) are left
out as in batch 8. **7,192 steps, 2,871 distinct states, 0 differences**, at most one `data-fig-focus`. With the badge
numbers changed in a copy of the base the scripted walk reports 12,288 differences.

### Tests

`tests/components/AxiDeadlockSimulator.test.tsx`, `tests/components/InteractiveSlot.test.tsx`,
`tests/amba-curriculum-content.spec.ts`, `tests/components/a11y-phase0.test.tsx` (with the UvmPhasingDiagram test): 59
of 59 pass. `eslint --max-warnings 0` on the component: clean. `npx tsc --noEmit -p .`: 0 errors.

### Heights (default state, component root, both themes equal)

| Embed | Reserved 390 | 390 | Reserved 1440 | 1440 |
| --- | --- | --- | --- | --- |
| B-AXI-5 @122 | 1340 | 1342 | 822 | 823 |
| B-AMBA-2 @757 | 1340 | 1342 | 822 | 823 |
| B-AMBA-F3 @394 | 1292 | 1294 | 787 | 788 |

The same as at batch 8's close. Revealed presets at 390 / 1440 on @122: classic 2484 / 1636, legal 2338 / 1581, latent
2580 / 1691, B-channel 2524 / 1636 (unchanged).

### Gates (each an unmodified run after the last edit)

- B-AXI-5 `AxiDeadlockSimulator@122`: FAIL G14 "first drawing pixels (2.43% changed (floor 5.5%))", 2 findings; every
  other gate passed (G2 0 differences; G5 164 texts min 6.05:1, 100 marks min 3.59:1; G6 0; G12 8 views, 0 findings).
  The same gate against the live site (the base) gives FAIL G14 "0.00% changed": the failure was there before this
  edit. The drawing is the component's own, already in the new look since batch 8 (recorded as S1, not chased).
- B-AMBA-2 `AxiDeadlockSimulator@757`: FAIL G14 "2.43% changed", 2 findings; every other gate passed (G12 0, G2 0).
- B-AMBA-F3 `AxiDeadlockSimulator@394`: FAIL G14 "2.37% changed", 2 findings; every other gate passed (G12 0, G2 0).

### Evidence and what was looked at

`test-results/design-previews/batch-12/AxiDeadlockSimulator/close/<lesson>-<line>/`: the default state and each preset
revealed, 390 and 1440, both themes, for all three embeds (60), with `heights.json`. Looked at: @122 390 light
B-channel before (live) and after, side by side; @122 1440 dark classic. Seen: badges 3 and 4 apart on their own lines;
no line through a disc; no badge on a node; the graph otherwise as at batch 8.

## Closing review fixes

Component commit: "Figures batch 12: AxiDeadlockSimulator closing review fixes" (the component file only).

The fault: four crowded learner-built graphs (all eight waits; all but the fourth master wait; all but the fourth slave
wait; all but both, policy masks 255, 119, 247 and 127) kept a badge 2.5 units from a crossing line, short of F4's 4.
Reproduced with a scratch Vitest probe over all 256 subsets (each line's real half width, the disc radius 10): those
four at 2.51, every other graph 4.11 or more.

What was done (`computeLayout`, view only): after the one-line bow passes, a graph that is still not clear tries pairs of
lines bowed together (every pair of lines, every pair of the seven bows, two passes at most); the first pair that clears
the graph ends the search. Each line's curve at each bow and the room table between two lines at two bows are now
computed once per graph and reused (the same numbers as before). Only the four crowded graphs change: the other 252
layouts are the same, value for value.

- Probe, all 256 graphs: badge to another line at least 4.11 units (the four crowded graphs 4.37), badge to badge at
  least 6.25 (the four crowded graphs 12.21). No line leaves the drawing (y 23 to 189) and none crosses a node.
- On the page (B-AXI-5 @122, revealed, 390 and 1440, both themes, path lengths sampled in the browser): the four graphs
  4.37 to a line and 12.21 between badges in all 16 views. Looked at: all eight waits at 390 light and 1440 dark, all but
  both fourth waits at 1440 light, all but the fourth master wait at 390 dark. Each badge stands on its own line where
  the lines are apart; the line 7 arc bows higher, clear of the Master and Slave labels.
- Layout time in the Vitest probe: the crowded graphs take about 0.4 to 0.8 s once each (cached), as before this edit
  (0.36 to 0.69 s).

Words and behaviour: the batch-8 jsdom comparison (git-ignored `test-results/proof-b12-closefix-deadlock/`), the
batch-head file against the new file: 7,192 steps, 2,871 distinct states, 0 differences, at most one `data-fig-focus`.
Tests: `AxiDeadlockSimulator`, `InteractiveSlot`, `amba-curriculum-content`, `a11y-phase0`: 51 of 51 pass. eslint
clean; `tsc --noEmit`: 0 errors.

Gates (each an unmodified run after this edit, `--only`, base 822afc4): B-AXI-5 @122, B-AMBA-2 @757 and B-AMBA-F3 @394
each FAIL G14 "first drawing pixels" only (2.43%, 2.43%, 2.37% changed, floor 5.5%; 0.00% against the live site, as
recorded above, S1), every other gate passed: G2 0 differences, G5 0 below floor (marks min 3.59:1, 3.92:1, 3.92:1), G6
0, G12 0 findings in 8 views each. The crowded graphs are learner-built states the gate does not reach; the probe and the
captures above cover them.
