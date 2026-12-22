# UvmPhasingDiagram (figures batch 12, F3)

File: `src/components/diagrams/UvmPhasingDiagram.tsx`. Embeds: I-UVM-1C `UvmPhasingDiagram@363`, A-UVM-6
`UvmPhasingDiagram@495`, E-UVM-ML-1 `UvmPhasingDiagram@467`. Base commit for every gate run:
`822afc4396c2d3ee127fafafc9a6f93a7dd96f83`. The look, the idea and the focal part are as closed in batch 8
(`cloud/batch-8.parts/UvmPhasingDiagram.md`).

## Closing stage

Component commit: "Figures batch 12: UvmPhasingDiagram closing fixes" (the component file only). The unit tests did not
change.

### What was done (F3)

- **Ticks.** In the narrow drawing the axis takes a coarser step (`timeTicks` with a smaller target) while two
  neighbouring tick labels would sit closer than 6 px (label width estimated at 0.53 em a character; measured about
  0.51). At 360 the 500 ns window now reads 0, 200, 400 ns (was 0 to 500 in steps of 100, labels 1.2 px apart). At 390
  the step of 100 stays (7.2 px apart). The wide drawing keeps its ticks.
- **Response label and end label.** Where the response label fits on the ring's side of the end line it stays there;
  where it does not (Lost response in the narrow drawing, 390 and 360), it stands above the ring in a band over the
  line's top, right-aligned, and the end line starts below that band. The end label then moves to the ring's row, left
  of the line. The end (and PH_TIMEOUT) label otherwise sits at the top of the line (y 16, was 27), so it no longer
  stacks 1 px above the response row: the two now have 12 px or more between them wherever they overlap in x.
- **Glow clearance.** Labels and marks keep 4 px clear of the focal line's 8-wide glow: the end and PH_TIMEOUT labels
  stand 9 units from the line (was 5); the response label's crossing test uses the same margin; a ▼ or ▲ that would
  fall within the glow moves to its edge plus 4. The glow lines now have butt caps, so the round cap no longer reaches
  down to the tick label under the line. In the wide drawing the axis starts at 46 (was 44) and the y-axis labels at
  x 2, so "count 1" keeps 4 px from the glow when run_phase ends at 0 ns.
- **Marks.** ▼ drops and ◆ phase_ready_to_end calls are spread so neighbours keep 3 units apart (the earlier one gives
  way to the left). At 360 in phase_ready_to_end the two ▼ overlapped by 1.1 px and the two ◆ touched; the end label's
  ■ overlapped the raise ▲ in Lost response at 360 (now the end label is on the ring's row, clear of it).
- **Wide height.** The wide drawing (685 px and up) is 144 units tall (was 170): the ◆ row is its lowest row, and the
  band under it is now 8 px at 1440 (was 41 px).

### Geometry probe (scratch Playwright, the batch-8 probe with checks added)

Six scenarios at 1440, 768, 390 and 360 (measured in light; the captures cover both themes): every text at 11 px or more (11.2 at 1440), no text cut by the
SVG edge, no two texts (glyph marks included) closer than 1.5 px, tick labels 6 px apart or more, every text 4 px or
more from the focal glow, the response dot 2 px or more from every text, and the end and response labels neither
sharing a right edge nor stacked within 6 px: **24 of 24 views, no issues**. Before the edit the probe's first version (which measured the
glow from the line's centre and counted a 2 px gap as touching) found issues in 15 of 24 views (ticks 1.2 px apart at 360, ▼ over ▼, ■ over ▲, labels stacked 1 px, Lost response's two
labels with right edges 3 px apart).

### Words and behaviour

Scratch Vitest (jsdom), the batch-head file (`HEAD` before this commit) against the new file, with batch 8's walks (one
scripted walk, five seeded walks of 120 clicks): no ResizeObserver, a 280 px box and a 600 px box: **834 states each, 0
differences**. A 250 px box (the 360 phone): 834 states, 43 differences, all of them tick label texts (the coarser
step, which the lead ruled are data, not lesson words); with tick label lines set aside, 0 differences. A copy of the
base with "response lost" changed gave 12 differences. The aria-label does not name ticks. G2 found 0 differences.

### Heights (outer height, CSS px, both themes equal)

| State | 360 | 390 | 768 | 1440 | Reserved |
| --- | --- | --- | --- | --- | --- |
| default (I-UVM-1C) | 2304 | 2008 | 1183 | 1203 | 2008 / tablet 1183 / 1203 |
| revealed, Healthy test | 2829 | 2493 | 1559 | 1609 | |
| revealed, Lost response | 2773 | 2481 | 1579 | 1609 | |
| revealed, phase_ready_to_end | 3109 | 2701 | 1747 | 1797 | |
| revealed, Never dropped | 2893 | 2557 | 1580 | 1609 | |

The default heights are those of batch 8. Revealed heights at 1440 fell by 32 px (1641 to 1609; 1829 to 1797) with the
shorter wide drawing; narrow revealed heights are unchanged.

### Gate results (each from an unmodified run after the last edit)

| Embed | Last line |
| --- | --- |
| I-UVM-1C `UvmPhasingDiagram@363` | `PASS — every required gate passed` |
| A-UVM-6 `UvmPhasingDiagram@495` | `PASS — every required gate passed` |
| E-UVM-ML-1 `UvmPhasingDiagram@467` | `PASS — every required gate passed` |

G2 0 differences; G5 64 texts min 5.49:1, 62 marks min 3.46:1 (3.45:1 at A-UVM-6 and E-UVM-ML-1); G6 0 under 11 px.

### Evidence and what was looked at

`test-results/design-previews/batch-12/UvmPhasingDiagram/close/`: the revealed timeline of all six scenarios at 1440,
768, 390 and 360 in both themes (48), `probe.txt` and `heights.json`. Looked at: Lost response 360 light, 390 dark,
1440 dark; Never dropped 360 dark, 1440 light; phase_ready_to_end 360 light. Seen: the response label above its ring at
390 and 360 with the end label on the ring's row; right of the ring at 1440; the coarser ticks at 360; the two ▼ and
the two ◆ apart; no empty band under the wide drawing.

### Left as it was

- At 390 and 360 in Healthy test the end label and "✓ response" (both left of the line) still end within 6 px of each
  other in x, now 12 px apart in y.
- The re-raise ▲ in phase_ready_to_end at 360 stands about 4 px left of its step, to keep clear of the end line's glow.
