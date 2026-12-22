# ConstraintSolverHeatmapVisualizer (batch 12)

## Closing stage

Item F2 (an outline joined through `cn()`), seven embeds: I-SV-2A index @1039, @2110, @2237, @2604; I-SV-2B
advanced-constraints @193, controlling-randomization @208, solver-debug @320.

- Measured on the dev server at 390 and 1440, both themes, after "Reveal without predicting": the focus cell
  (`[role="gridcell"][aria-selected="true"]`) does lose the bare `outline` class to tailwind-merge, but its base string
  holds `outline-none`, which in Tailwind 3 is `outline: 2px solid transparent`, so the outline style stays solid and
  `outline-2`, `outline-offset-1` and `outline-foreground` apply. Computed outline: `solid 2px rgb(234, 236, 241) off
  1px` (dark) and `solid 2px rgb(21, 27, 40) off 1px` (light) on every embed that shows the grid (the four scenarios
  coupling, dist, soft and implication). The debug scenario (@2604, @208, @320) ends unsatisfiable and shows no grid.
- The outline already paints, so by the brief nothing was changed and no gate was run for this component. No
  `fig-obj-shadow)/` or `fig-obj-highlight)/` in the file. Its unit tests (with tests/components/a11y-phase0.test.tsx)
  pass.

Default heights (slot, measured; reserved in lazy-mdx-interactives.ts), the same in both themes:

| Embed | 390 | 1440 | Reserved 390 / 1440 |
| --- | --- | --- | --- |
| I-SV-2A @1039 (coupling) | 1173 | 927 | 1173 / 927 |
| I-SV-2A @2110 (dist) | 1376 | 1019 | 1376 / 1019 |
| I-SV-2A @2237 (soft) | 1317 | 975 | 1317 / 975 |
| I-SV-2A @2604 (debug) | 1077 | 858 | 1077 / 858 |
| I-SV-2B advanced-constraints @193 (implication) | 1264 | 975 | 1264 / 975 |
| I-SV-2B controlling-randomization @208 (debug) | 1077 | 858 | 1077 / 858 |
| I-SV-2B solver-debug @320 (debug) | 1077 | 858 | 1077 / 858 |

No captures were taken: nothing in the component changed.
