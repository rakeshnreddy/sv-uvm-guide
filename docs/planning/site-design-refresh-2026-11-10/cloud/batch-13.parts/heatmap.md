# heatmap (batch 13, H6, finding C9)

Files: `src/components/visualizers/ConstraintSolverHeatmapVisualizer.tsx`,
`tests/components/ConstraintSolverHeatmapVisualizer.test.tsx`. No edits from the interrupted run were in these files.

## What changed

- **`outline` survives.** The cursor's classes are a constant, `GRID_CURSOR_OUTLINE`, joined to the class list outside
  `cn()`, so tailwind-merge no longer drops the bare `outline`.
- **The ring paints above its neighbours.** The marked cell takes `z-10`; the grid takes `isolate`, so the raised cell
  cannot rise above anything outside the grid. Before, the cells to the right and below covered part of the ring.
- **On a phone the ring hugs the cell** (offset 0 under 640 px, offset 1 from 640 px as before). With the ring on top at
  offset 1, the line stood about half a pixel from a neighbour's `25.0` at 390 (S16). At offset 0 it covers only the
  neighbour's 1 px border and stands about 1.5 px from the value. This goes a little past the brief.
- **Unit test.** Exactly one cell holds `outline` (with `outline-2` and `z-10`), it is the selected one, and the mark
  moves with the cursor to a legal and to an illegal cell. 9 of 9 tests in the file pass.
- No word, aria value or behaviour changed (G2: 0 differences on the four gated embeds).

## Measured (Chromium, local server, light and dark)

| | before | after, 390 | after, 1440 |
| --- | --- | --- | --- |
| outline of the marked cell | solid 2px, offset 1px | solid 2px, offset 0px | solid 2px, offset 1px |
| class `outline` present | no | yes | yes |
| z-index / grid isolation | auto / auto | 10 / isolate | 10 / isolate |

The colour is the foreground: rgb(21, 27, 40) in light, rgb(234, 236, 241) in dark. After two ArrowLeft presses the
newly focused cell matches `:focus-visible` and shows the same ring.

Default heights equal the reserved heights at 390 / 1440: coupling 1173 / 927, implication 1264 / 975,
dist 1376 / 1019, soft 1317 / 975, debug 1077 / 858 (all three debug embeds).

## Gates (`--only`, base 4fe22bf15d47, after the last edit)

All four embeds: G2, G5, G6, G7, G11, G12, G13, G15, G16, G17 pass. G14 fails only on the pixel-change floor, which S19
records: I-SV-2A `@1039` 0.00%, advanced-constraints `@193` 0.06%, controlling-randomization `@208` 0.00%,
solver-debug `@320` 0.00%. The other three embeds (I-SV-2A `@2110`, `@2237`, `@2604`) were not gated: the brief asks for
one per lesson. eslint is clean on both files; tsc is clean.

## Looked at

- After the last edit: coupling at 390 in both themes and 1440 light (middle cell, three edge cells, an illegal cell);
  solver-debug at 390 light, enlarged, beside a `25.0` cell.
- Before the phone offset was added, which does not touch 1440: coupling at 1440 dark, and implication, dist, soft and
  debug at 1440 dark and 390 light.
- The ring is whole on all four sides and touches no row or column label.

## Left

- Implication, dist and soft were not captured again at 390 after the phone offset; they use the same cell code.
- The practice page randomization-explorer shows the same component and was not opened.
- Widths between 390 and 1440, and under 390, were not checked.
- The ring on a never-generated value (`0.0%` in the P(x) table) already forces `outline-style: solid` by its own class; not changed.
