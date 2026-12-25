# UvmPhasingDiagram (figures batch 13, H3: C5 and C6)

File: `src/components/diagrams/UvmPhasingDiagram.tsx`, with tests in `tests/components/UvmPhasingDiagram.test.tsx`.
Embeds: I-UVM-1C `@363`, A-UVM-6 `@495`, E-UVM-ML-1 `@486`. Base of every gate run:
`4fe22bf15d47fdaf6c74d3813f7ed90fcfabd9ce`. Only positions and the glow's strokes changed.

## What was done

- **C5, Healthy test.** The response label keeps the ring's row, on the ring's side of the end line. The end label no
  longer stands left of the line above it. At 768 and 1440 it fits right of the line (its width estimate was too wide:
  0.6 em a character against 0.51 measured, now 0.53). At 360 and 390 it does not fit there, so it caps the line: baseline
  at 12, line from 19, as far right as the drawing allows. The same rule serves edited variants (200 ns drain).
- **C6, ring and label.** The label starts 4 units past the ring's edge (was 2), on either side. The response label's
  width estimate went from 0.52 to 0.5 em a character (0.48 measured): with 0.52 the wider gap sent the 1440 Lost
  response label up over its ring although it fits beside it.
- **C6, second ▲.** It sits on 400 ns. At 360 and 390 the end line's glow would then be under 4 px away, so the glow
  gives way on the left side only, beside the ▲; the line itself is whole. In Lost response at 360 and 390 the glow
  gives way the same way beside the ring.

## Geometry probe (Chromium, glyph ink boxes, light)

| Measure | Before | After |
| --- | --- | --- |
| Healthy, right edges of end and response labels, 360 | 5 px apart | about 78 px apart |
| Lost response, ring to `✕`, 768 / 1440 (units) | 2.4 / 2.3 | 4.4 / 4.3 |
| Ring to `✓`, every scenario and width (units) | 2.4 to 3.1 | 4.4 to 5.1 |
| phase_ready_to_end, second ▲ to its step, 360 | 4.4 px left | 0 |
| The same ▲ to the glow, 360 | 5.2 px | 4 px or more |
| The same ▲ to the line's stroke, 360 | 8 px | 3.5 px |
| Lost response, ring to the glow, 360 / 390 | 0.6 / 2.4 px | 4 px or more |

Six scenarios at 360, 390, 768 and 1440: no mark touches another, no text is cut or under 11 px, every text is 4 px or
more from the glow. All 24 views draw the same texts in the same order, in a drawing of the same height, as before.
Four edited variants (200 ns drain; hook with 50 and 200 ns; default timeout) at 360, 390 and 1440 are clean as well.

## Heights, tests, gates

- Default outer height on I-UVM-1C: 2304 at 360, 2008 at 390, 1183 at 768, 1203 at 1440, both themes. Reserved: 2008,
  1183, 1203. The other two embeds use the same component and reserve; their heights were not measured separately.
- Unit tests: 14 pass (6 new, on these layouts). eslint and tsc: no errors.
- Gate with `--only`, after the last edit: each embed's last line is `FAIL — 1 of 11 gates failed`. The one failing
  gate is G14, `first drawing pixels (2.66% changed (floor 5.5%))`, recorded under S19. The other ten pass: G2 0
  differences, G5 64 texts min 5.49:1 and 62 marks min 3.45:1 or more, G6 0 under 11 px.

## Looked at

Healthy test, Lost response and phase_ready_to_end at 360, 390, 768 and 1440, before in light and after in both themes;
the other three scenarios at 390 light and 1440 dark; the four edited variants in light.

## Left as it was

- Healthy test at 360 and 390: the muted `drain` label is under `✓ response`, right edges 5 px apart, 14 px apart in y.
  It was so before and is not in C5; the two differ in colour and weight.
- phase_ready_to_end at 360 and 390: the two ▼ still stand left of their times, to keep clear of the glow.
- A ring that sits on the end line keeps 3 px from the line's two ends, as before.
