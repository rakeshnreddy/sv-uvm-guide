## TimeSlotRegionMap

Commit `220ef5a4`. File: `src/components/visuals/TimeSlotRegionMap.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`. The ladder drawing inside it, `scheduler/RegionLadder.tsx`, is shared
with `SVSchedulerRegionVisualizer`, `TimeSlotTraceVisualizer` and `RegionTraceExercise`, so it was not edited.
`scheduler/region-guide.ts` (the card words) and the kit `FidelityBadge` were not edited either.

### Idea and focal part

The component has no props, so all four embeds render the same thing. In every embed the lesson's words say the same
thing: select a rung, name what lands there, then read its card. So the focal part is the region card for the
selected rung (`data-fig-focus="region-card"`).

- F3B `index.mdx` @316: "Select each rung below. Before you read its card, name one statement … that lands there."
  The point is which statements run in which region. Focal part: the region card.
- F3C `index.mdx` @141: "Picture this ladder … Select each rung and, before you read its card, name one statement from
  your own code that lands there." Focal part: the region card.
- I-SV-4A `immediate-vs-concurrent.mdx` @48: select Preponed, Active, Observed, Reactive and Postponed and say "which
  assertion activity you expect to find there before you read its card". Focal part: the region card.
- I-SV-4C `index.mdx` @801: "Select Observed, Reactive and Re-NBA in the map below to see where each sits in the time
  slot." Focal part: the region card (the selected rung is in the ladder, which this job did not edit).

### What changed

- Frame: the standard figure panel (`glass-liquid fig-panel`), with the tier field.
- Region card (focal): a lit cyan object (cyan means active; here, the selected rung), raised (shadow offset 7) with
  a soft glow. Before, it was a flat `bg-card` box with a plain border. The border width is unchanged (1 px), so
  nothing moves.
- Ladder: it sits in a well (fill plus an inset hairline, drawn with shadows, no padding), as in
  `TimeSlotTraceVisualizer`. The drawing itself is unchanged.
- Code example: still the dark code screen in both themes, with an inset shadow added.
- "In a testbench:" label: `text-fig-amber-text` (amber means testbench) in place of `text-foreground`.
- No literal palette class was added (G7: 0 new literal paints).

### Proof (words and behaviour)

In jsdom, the base file (`git show 42ed5f9d:<file>`, as an untracked scratch copy beside the component, so its
relative imports resolve) and the new file were rendered side by side and put through the same seeded walk. Each
step compared, for every element in DOM order, all text, every `aria-*` value, role, title, test id, name, type,
value, disabled flag, tabindex, `open` and the form values. The walk acted on every rung button and the
"Assumptions and limits" summary with clicks, Enter and Space.

- Coverage: one configuration (the component has no props; all four embeds are `<TimeSlotRegionMap />`), 12 seeded
  walks of 60 steps.
- Result: 720 states compared, 0 differences.
- The check does catch a change: with "In a testbench: " changed to "In a test bench: " in the base copy, all
  720 states reported a difference.
- The scripts and the base copy were scratch files. They were deleted and are not in the repository.

### Heights

Captures at 390 and 1440 in both themes, default plus the one operated state the capture tool finds ("open
Assumptions and limits"), 8 per embed, 32 in all. Every AFTER height is equal to its BEFORE height (0 px), the same
in all four embeds:

| State | 390 before | 390 after | 1440 before | 1440 after |
|---|---|---|---|---|
| default | 1024 | 1024 | 686 | 686 |
| open "Assumptions and limits" | 1156 | 1156 | 770 | 770 |

The default matches the reserved heights in `lazy-mdx-interactives.ts` (mobile 1024, desktop 686). The capture tool
does not operate the ladder's rungs (they are SVG buttons), so I also took one extra capture of I-SV-4C with
Playwright, selecting Reactive and Preponed (`after-extra/`): 390 px gives 981 (Reactive) and 1024 (Preponed); 1440
gives 686 for both, the same in both themes. The card's height comes from each region's text, which is
unchanged. No operated state grew.

### What I looked at

The contact sheets and the state sheets of all four embeds, at 390 and 1440 in both themes. I also looked at
F3C 390 dark (with Assumptions open) at full size, and at the extra captures of Reactive (390 light) and Preponed
(1440 dark). The card reads as the lit part in both themes. Its text and the amber "In a testbench:" label are
legible on the card in both modes, and the code screen stays dark.

### Gates (unmodified `--only` runs after the last edit, base `42ed5f9d`)

| Embed | Last line | Failing gates |
|---|---|---|
| F3B @316 | FAIL — 5 of 11 gates failed | G5, G6, G12, G14, G15 |
| F3C @141 | FAIL — 5 of 11 gates failed | G5, G6, G12, G14, G15 |
| I-SV-4A @48 | FAIL — 5 of 11 gates failed | G5, G6, G12, G14, G15 |
| I-SV-4C @801 | FAIL — 5 of 11 gates failed | G5, G6, G12, G14, G15 |

All four pass G2 (0 differences), G7 (0 new literal paints), G11, G13, G16 and G17.

I checked every remaining finding in the gate JSON (F3B). Each is inside the `RegionLadder` SVG, which this job did
not change.

- G5, 17 below floor: rung outlines in literal `slate-400`, `cyan-600/70`, `sky-600/70` and the `amber-400` selection
  ring (1.55 to 2.53:1 in light mode); the loop path `stroke-cyan-600/70` (2.32:1 in light mode); the rotated labels
  "reactive set · repeat" (2.94 to 2.98:1 in dark mode) and "active set + Observed · loop" (4.04:1 at 8.9 px in light
  mode). Measured parts of this file: the card outline, focal, is at 8.70:1 in dark mode and 3.85:1 in light mode;
  "Active region set" is at 5.49:1 and the card body text at 5.68:1. None is below its floor.
- G6: 42 phone text samples under 11 px, the smallest 7.67 px. All are ladder labels.
- G12: the rotated label "reactive set · repeat" crosses its loop path.
- G14, "first drawing pixels 0.23% changed (floor 5.5%)": the first drawing is the ladder. The 0.23% is the new well
  behind it.
- G15, "Active: = writes · process wake-ups (1.00:1 against an inactive sibling)": the selected rung has the same
  fill as the other rungs in its set. Only its ring differs (amber in light mode, a heavier cyan stroke in dark
  mode). The rung is drawn by `RegionLadder`. In `TimeSlotTraceVisualizer` and `SVSchedulerRegionVisualizer` the
  ladder has no selectable rung, which explains why G15 does not fire there.

The component was not changed to fit these gates.

### Checks

- Unit tests: `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`, 47 of 47
  pass. No test was changed.
- `eslint --max-warnings 0` is clean on the component.
- `npx tsc --noEmit -p .` printed nothing (exit 0) for the whole tree at that moment.

### Decisions a reviewer may overturn

- The focal part is the card, not the selected rung. The rung is in the shared ladder, which this job could not
  edit, and the lessons' words send the learner to "its card".
- The card is cyan for every region, including the reactive and read-only ones. Cyan means the selected (active)
  choice, as for the selected tabs and orders in `TimeSlotTraceVisualizer`. Taking the rung's family colour would
  make the reactive card violet, and violet means design.
- "In a testbench:" is amber text (testbench) in place of the primary colour.

### Unresolved

- `RegionLadder.tsx` (shared) still has the old look: literal palette colours, rung strokes under 3:1 in light mode,
  text down to 7.67 px at 390, a label crossing its path, and a selected rung marked only by its ring. It causes G5,
  G6, G12, G14 and G15 in all four embeds. It needs one restyle that is coordinated with its other three users.
- In light mode the ladder marks the selected rung with a literal amber ring, while the card is cyan. The two do not
  match until the ladder is restyled.
- The capture tool pins only one operated state (Assumptions open). Rung selections were looked at only in the
  extra Playwright capture (I-SV-4C, Reactive and Preponed), not for every rung or every embed.
- Captures are not committed (`test-results/design-previews/batch-4/TimeSlotRegionMap/{before,after,after-extra}`).
