## SVSchedulerRegionVisualizer (batch 4b review fixes)

File: `src/components/visualizers/SVSchedulerRegionVisualizer.tsx`. The restyle itself is written up in
`../batch-4.parts/SVSchedulerRegionVisualizer.md`. Embeds: F3B `index.mdx` @524 and @827, F4C `index.mdx` @1152.
Base commit for every gate run: `42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Review fixes

**Fault (art): the focal region-map row was cyan whatever its family.** The row that holds the step on screen was
drawn as a cyan lit object with a cyan glow and lost its 3 px family edge, so with the step in Reactive (F4C @1152,
F3B @524 and @827) a reactive-set row read as an active-set row. DESIGN.md section 14 rule 1: a focal part keeps
its own colour. Reproduced in the reviewer's captures (`parts/TraceNarration/after-r2/F4C`, step "Next scheduler
step", 390 and 1440, both themes).

Fix (paint only; no word, `aria-*` value, role, test id or behaviour changed, no box changed size):

- The focal row now takes its family's hue at full strength: active set cyan (cyan outline, cyan body, cyan glow);
  reactive set violet (violet outline, the violet body gradient `--fig-violet-body` at `--fig-obj-top` and
  `--fig-obj-bottom`, violet glow); Observed the info hue (info outline, the info band tint, info glow). Each keeps
  its 3 px family edge, drawn in the same inset shadow as the raised shadow (offset 7) and the glow.
- A read-only focal row (Preponed, Postponed) stays dashed neutral glass (`fig-generic` outline, `--fig-quiet-*`
  body), raised, with a neutral glow (`--muted-foreground` at `--fig-glow`). It was a dashed cyan row.
- The entry of the step on screen (the button with ▶, always inside the focal row) follows the row: its outline
  and its Δ are violet in a reactive-set row, cyan in an active-set row; in an Observed row the outline is the info
  hue and in a read-only row a 70% primary outline, with the Δ in the primary colour. It was cyan in every row.
- `FOCAL_CYAN` is gone (no other user); `VIOLET_BODY`, `FOCAL_ROW` and `CURRENT_ENTRY` were added. All colours
  are figure tokens or protected role hues; no literal colour class.
- No operated state grew: only colours, gradients and shadows changed.

Seen on the page (dev server, device scale 2): a fresh capture of F4C @1152 at 390 and 1440 in both themes, all
operated states (`test-results/design-previews/batch-4b/SVSchedulerRegionVisualizer/review-fix/F4C`, with compare
sheets against the reviewer's `after-r2` capture); and a scratch script that revealed the map and selected a step
of each family at 390 and 1440 in both themes: F3B @827 step 9 (Observed), step 15 (Re-NBA) and step 1
(Preponed), F4C @1152 step 9 (Reactive). In every case the focal row's computed outline was its family's hue
(Observed `rgb(62, 189, 239)` dark, `rgb(9, 102, 149)` light; Re-NBA and Reactive `rgb(158, 119, 248)` dark,
`rgb(119, 60, 221)` light; Preponed dashed `rgb(165, 171, 182)` dark, `rgb(83, 89, 101)` light), and the Reactive
row, the narration's "Reactive" chip and the Re-Inactive and Re-NBA rails now read as one violet family.

Not changed, seen on the same screens: the ladder's current rung (shared `RegionLadder`, not this file) stays
cyan with a cyan glow when the step is in Reactive. Its own comment gives the reason ("Executing now is the active
state, so the current rung is cyan whatever its family"). A reviewer may want the two to agree.

Commit `2176fdae`. Checks: `tests/components/SVSchedulerRegionVisualizer.test.tsx` and
`tests/components/lazy-mdx-heights.test.ts` (98 tests) pass; eslint clean on the file; `tsc --noEmit` clean.

Gate, `node scripts/figure-gates.cjs <lesson> --base 42ed5f9d --only <id>` on the dev server, one run per embed:

- F3B @524: PASS. G2 0 differences; G5 232 texts (min 5.96:1), 124 marks (min 3.99:1), 0 below floor;
  G6 0 phone text samples under 11 px; G7 0 new literal paints; G11 to G13, G15 to G17 8 views, G14 2 views,
  0 findings.
- F3B @827: PASS. G2 0 differences; G5 232 texts (min 5.76:1), 112 marks (min 3.99:1), 0 below floor; G6 0;
  G7 0; G11 to G17 0 findings.
- F4C @1152: PASS. G2 0 differences; G5 232 texts (min 5.77:1), 112 marks (min 3.99:1), 0 below floor; G6 0;
  G7 0; G11 to G17 0 findings.
