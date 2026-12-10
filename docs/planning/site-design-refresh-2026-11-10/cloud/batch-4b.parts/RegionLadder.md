## RegionLadder (shared part)

Commit `54e6482a`. File: `src/components/visuals/scheduler/RegionLadder.tsx`. Users: `TimeSlotTraceVisualizer`,
`SVSchedulerRegionVisualizer` and `TimeSlotRegionMap` (batch components), and `RegionTraceExercise`. Base commit for
every gate run: `42ed5f9d484baa03af8888fb2a46a505ab9e8234`. One user component was edited (one wrapper class in
`RegionTraceExercise`, listed below).

### What it draws

The nine scheduler regions of one time slot as a ladder of rungs, top to bottom: Preponed, the active set (Active,
Inactive, NBA, Observed), the reactive set (Reactive, Re-Inactive, Re-NBA), Postponed. Each rung has a name and a tag
line ("<= updates"). A dashed loop beside each set, and an outer loop back to Active, show that the sets repeat.
Optional marks: ▶ on the region executing now, "↺ came from here" on the region where the event on screen was
scheduled, and "N queued" badges. With `onSelect` the rungs are buttons (`aria-pressed`) that pick a region.

What the lessons say around one embed of each user:

- `TimeSlotRegionMap`, F3B @316: "Select each rung below. Before you read its card, name one statement…". After
  the map: the dashed rungs, Preponed and Postponed, never change a value; the solid rungs between them are where
  work happens, and they repeat.
- `TimeSlotTraceVisualizer`, F3C @195: the highlighted line of code, the ▶ marker on the ladder and the waveform
  cursor move together.
- `SVSchedulerRegionVisualizer`, F3B @524: every event is filed under the region it was scheduled in, and the
  learner is asked where the loop goes next.
- `RegionTraceExercise`, F3B @1049: watch which rung of the region ladder each row runs on.

The point is which region holds the work now. In the three trace users that is carried by the current rung (▶).
In `TimeSlotRegionMap` it is the selected rung, read with the solid (does work, repeats) against dashed (read
only) distinction. The ladder does not declare a focal part (`data-fig-focus`); each user declares its own.

### What changed

- **Box.** The same 368 × 450 viewBox and the same classes on the `<svg>`
  (`block h-auto w-full min-w-[300px] max-w-[420px]`). The ladder is as tall as before at every width, so
  no reserved height moves. The ladder's bounding box measured on the page is the same before and after:
  314 × 384 at 390 and 362 × 443 at 1440 in `RegionTraceExercise`.
- **Layout inside the box.** The rungs are 38 units tall with 7-unit gaps, so a selection ring fits between
  them. A 72-unit gutter holds the loops. The two set labels wrap onto two rotated lines between the two rails.
  The loops are drawn as brackets that end in arrow markers clear of the ring.
- **Text for a phone.** The ladder never draws narrower than its 300 px floor (scale 0.815).
  `TimeSlotTraceVisualizer` on F3B @1442 draws it at that floor at 390 px. Names are 14 units (11.4 px at the
  floor). Tags, set labels, the loop label, "came from here" and the queue badge are 13.75 units (11.2 px). The ▶
  is 12 units; it has no letters.
- **Colour with meaning, through figure tokens only.**
  - Active-set rungs are cyan bodies with a `stroke-fig-cyan` outline.
  - Observed is an `info` body with a `stroke-info` outline. Info has no deep body token, so in dark mode its stops
    are taken at 30% (12% at rest). That keeps it level with the cyan and violet rungs and keeps light text on a
    dark body.
  - Reactive-set rungs are violet bodies.
  - Preponed and Postponed are dashed `fig-well` wells with a `stroke-fig-slate` outline, with no body, rim or
    shadow at rest: read only. When selected, one gets a neutral (tier) body and is raised like the others.
  - "came from here" uses `fill-fig-amber-text`.
  - Loop labels use `fill-fig-cyan-text`, `fill-fig-violet-text` and `fill-foreground/80`.
  - No literal colour class was added.
- **Depth.** Rest rungs are quiet bodies (the `rest` gradients) with a lit rim and a soft shadow (rise 3). The
  current rung (▶) and the selected rung are raised (rise 7) at full body strength with a 2.5 outline. The current
  rung is always drawn in cyan, whatever its set, and gets the cyan glow, so it reads as the one focal rung of the
  drawing. All shadow, glow, rim and base
  shapes are `fig-fx` (dropped in forced colours; blur dropped in print).
- **Selection.** Each interactive rung has a `data-fig-indicator` ring: `stroke-foreground` when
  `aria-pressed=true`, none otherwise. The ring is not `fig-fx`, so the selected state survives forced colours.
  Keyboard focus shows the ring in `stroke-ring` (`focus-visible`).
- **Badge.** A `fill-card` pill with a hairline (`fig-fx`) and `N queued` in mono.
- **Motion.** The old transition classes were removed; nothing animates.
- **Unchanged.** Every word, `aria-label`, `role`, `tabIndex`, `aria-pressed`, `onClick` and `onKeyDown` is the
  same as before.

### User edits

- `src/components/visuals/RegionTraceExercise.tsx`, the wrapper of the ladder: `bg-card` became
  `bg-[hsl(var(--fig-well))]`, so the ladder sits in a well like it does in the other three users. Border,
  radius, padding and geometry are unchanged.

### Proof (jsdom, base next to new)

One scratch test, not committed. It rendered the 42ed5f9d copies of the ladder and of the four users next to
the new files, one at a time. It walked each one with a seeded script: buttons, rungs, tabs, radios, ranges and
selects, with click, Enter or Space, and fake timers advanced 0 to 1600 ms. After each step it compared the text
nodes, the text of each SVG `<text>`, the aria-*, role, title, test id, tabindex and name/type/value/disabled
attributes, and form values.

- **Coverage:** 15 runs and 4604 states. 3467 of those states have a ladder on screen:
  - the ladder alone, over every current × source × count set, interactive or not (320 states);
  - the eight `TimeSlotTraceVisualizer` embeds, the three `SVSchedulerRegionVisualizer` embeds,
    `TimeSlotRegionMap`, and the two `RegionTraceExercise` presets.
- **Result:** 0 differences.
- **Sensitivity:** a base copy changed to "new design event → Active" gave 22 differences, so the check does
  catch a changed word.
- **Gaps:** the walk reached no ladder state for `TimeSlotTraceVisualizer` F3A @811 or for `RegionTraceExercise`
  @1674. Both use the same ladder props that the other runs cover.
- **Vitest error:** vitest reported one unhandled "Timeout calling onTaskUpdate" error from its worker RPC (a
  long synchronous test on a loaded machine). All 16 tests passed, and the process exit code was 1 because of
  that error.

### Unit tests and checks

- **Vitest** with `--maxWorkers 1`: 7 files, 157 of 157 passed after the last edit. The files were
  `scheduler-visuals`, `RegionTraceExercise`, `SVSchedulerRegionVisualizer`, `home/scheduler-frame`,
  `lazy-mdx-heights`, `time-slot-scenario-url` and `app/home-page`.
- **ESLint** with `--max-warnings 0` on the two changed files: clean.
- **`npx tsc --noEmit -p .`:** clean. It was run once, at the end.

### Heights

- **Default state:** the outer heights of the F3B embeds are the same as the BEFORE captures from the live site at
  390 and 1440, both themes:
  - `TimeSlotRegionMap` @316: 1024 at 390, 686 at 1440. These equal the reserved `mobileHeight` and `height`.
  - `SVSchedulerRegionVisualizer` @524: 1232 at 390, 775 at 1440.
  - `TimeSlotTraceVisualizer` @1442: 870 at 390, 659 at 1440.
- **Operated states:** the ladder box does not change, so the ladder adds no height. The capture walk's
  play/pause states differ in height between the two runs (for example +42 or +87 at 390). Those states depend on
  how far playback ran in real time, and the two runs' state sequences differ there. They are not ladder growth.
- **Growth for legibility:** none. The text sizes rose inside the fixed box, so no state grew.

### Images

- **BEFORE:** `test-results/design-previews/batch-4b/<Component>/before/` (live site). For the states the
  capture tool does not reach, `parts/RegionLadder/before-extra` and `before-extra2` (live site). These cover
  rung selections, the revealed `RegionTraceExercise` trace, and stepped traces with "came from here" and queue
  badges.
- **AFTER:** `parts/RegionLadder/after-r1` (F3B, four users, `--states all`, plus `extra` and `extra2`) and
  `parts/RegionLadder/after-r2` (`extra` and `extra2` after the text-size fix).
- **What I saw:** I looked at 390 and 1440 in both themes, side by side with BEFORE.
  - Round 1: the dark Observed body was brighter than the cyan and violet rungs. Fixed with the dark-only
    multipliers.
  - Round 2: the gate's G6 found text at 10.6 px at the 300 px floor. Fixed with the 13.75-unit sizes. I looked
    again at the floor case (`TimeSlotTraceVisualizer` @1442, 390, both themes) with "2 queued" and "came from
    here" on screen. The badge and the tag do not touch, and the two-line set labels sit between the rails.

### Gate result per embed (`--only`, from unmodified runs after the last edit)

| Embed | Lesson | Result | Failing |
| --- | --- | --- | --- |
| `TimeSlotTraceVisualizer@280` | F2D `index.mdx` | FAIL | G14 first drawing pixels 0.00% |
| `TimeSlotTraceVisualizer@1191` | F2E `index.mdx` | FAIL | G14 first drawing pixels 0.00% |
| `TimeSlotTraceVisualizer@811` | F3A `index.mdx` | PASS | |
| `TimeSlotTraceVisualizer@1442` | F3B `index.mdx` | FAIL | G14 first drawing pixels 0.00% |
| `TimeSlotTraceVisualizer@195` | F3C `index.mdx` | FAIL | G14 first drawing pixels 0.00% |
| `TimeSlotTraceVisualizer@437` | F4B `index.mdx` | FAIL | G14 first drawing pixels 0.00% |
| `TimeSlotTraceVisualizer@216` | F4C `index.mdx` | FAIL | G14 first drawing pixels 0.00% |
| `TimeSlotTraceVisualizer@325` | I-SV-4B `multi-clocking.mdx` | FAIL | G14 first drawing pixels 0.00% |
| `SVSchedulerRegionVisualizer@524` | F3B `index.mdx` | PASS | |
| `SVSchedulerRegionVisualizer@827` | F3B `index.mdx` | PASS | |
| `SVSchedulerRegionVisualizer@1152` | F4C `index.mdx` | PASS | |
| `TimeSlotRegionMap@316` | F3B `index.mdx` | PASS | |
| `TimeSlotRegionMap@141` | F3C `index.mdx` | PASS | |
| `TimeSlotRegionMap@48` | I-SV-4A `immediate-vs-concurrent.mdx` | PASS | |
| `TimeSlotRegionMap@801` | I-SV-4C `index.mdx` | PASS | |
| `RegionTraceExercise@1049` | F3B `index.mdx` | FAIL | G14 design declaration |
| `RegionTraceExercise@1674` | F3B `index.mdx` | PASS | |

The runs were made at head `c7196681` plus the uncommitted part. That code is the same as commit `54e6482a`.

- **Fixed (caused by this job):** the first full run failed G6 on `TimeSlotTraceVisualizer` @1442 with 28 text
  samples at 10.6 px, all ladder text at the 300 px floor. It was fixed with the 13.75-unit text, and G6 now
  passes there (0 samples under 11 px). G5 passes there too: texts at least 6.12:1, marks at least 3.65:1. So
  does G12 (0 findings).
- **`TimeSlotTraceVisualizer`, G14 first drawing pixels 0.00% (pre-existing):** the ladder appears only after the
  reveal. The first drawing of this component is its own, and its restyle is the batch component job. This part
  cannot change it.
- **`RegionTraceExercise` @1049, G14 design declaration (pre-existing):** after the first reveal the gate finds
  the ladder as a drawing, and `RegionTraceExercise` declares no focal part. It had none at the base either. The
  ladder must not declare one, because the users declare their own. @1674 passes because no drawing is shown
  there in the default state or after the first reveal.

### Decisions

- The `<svg>` box and classes were kept exactly, so every reserved height holds. All restyling is inside the
  368 × 450 box.
- The text is sized for the 300 px floor (scale 0.815), not for the 314 to 332 px seen in most embeds.
- The ladder declares no `data-fig-focus`. The current rung is made visually focal (raised, glow), and the users
  keep their own declarations.
- Selection is shown by a non-`fig-fx` `data-fig-indicator` ring in `stroke-foreground`, not by colour alone.
- Info (Observed) is damped in dark mode with stop-opacity multipliers, because it has no deep body token.
- Read-only rungs are wells: dashed, slate, no body. This keeps the lesson's "dashed rungs never change a value".
- The `RegionTraceExercise` focal declaration was not added: that is that component's own design, and it is
  outside "where it meets the part".

### Unresolved

- `RegionTraceExercise` @1049 fails G14 (design declaration) until `RegionTraceExercise` declares a focal part,
  for example the ladder well or the step card.
- The seven `TimeSlotTraceVisualizer` embeds above fail G14 (first drawing pixels) until that component's own
  restyle changes its default drawing.
- The proof walk reached no ladder state in `TimeSlotTraceVisualizer` F3A @811 or `RegionTraceExercise` @1674.
- The proof run ended with vitest's "Timeout calling onTaskUpdate" unhandled error (exit code 1, 16 of 16 tests
  passed).
