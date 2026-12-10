## TraceNarration (shared part)

Commit `9f6f3a64`. File: `src/components/visuals/scheduler/TraceNarration.tsx`. Users: `TimeSlotTraceVisualizer`
and `SVSchedulerRegionVisualizer` (no other component imports it). Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`. No user component was edited.

### What it draws

The narration card of a scheduler trace: what the current step did, where, and why. A row of chips (the step's
kind, such as "Value changes", "Executes" or "Scheduler choice"; the region, such as "Active" or "NBA event,
executing in Active"; the Δ count; the slot time), then the "what" sentence and the "Why:" sentence.

- `TimeSlotTraceVisualizer`, F2D `index.mdx` @280: the lesson says `$display` printed `q=0` because "the update
  from `q <= d` was scheduled but had not happened", while `$strobe` waited for the settled slot. The narration
  carries exactly that, step by step ("$strobe is deferred to Postponed").
- `SVSchedulerRegionVisualizer`, F3B `index.mdx` @524: "Every event is filed under the region it was scheduled
  in, and Δ counts each return to an earlier region." The region chip and the Δ chip carry that; the "what"
  sentence says what happened there.

The piece that carries the point is the "what" sentence, read with the region chip. The one lit piece of the card
is the kind chip: it marks the step on screen. The card adds no glow and no raised shadow, so the focal part of
each user (the verdict line, the region-map row) stays the only raised, glowing part of the figure.

### What changed

- **Card.** It keeps `bg-card` and its border and gets the lit rim and the soft object shadow (offset 3), the same
  as the detail card of the folded view in `TimeSlotTraceVisualizer`.
- **Kind chip** (was literal `bg-cyan-500/15 text-cyan-800 dark:text-cyan-200`). A cyan object at full strength:
  the cyan body gradient (`--fig-cyan-body` at `--fig-obj-top` and `--fig-obj-bottom`), text `text-fig-cyan-text`,
  a 1 px `--fig-cyan` outline, the lit rim and the soft shadow. Cyan keeps its meaning (active: the step on
  screen).
- **Scheduler choice chip.** It keeps the warning tokens (`bg-warning-subtle text-warning`) and gets the same
  depth, with a 1 px `--warning` outline.
- **Region chip.** Neutral glass (`--fig-quiet-top` and `-bottom` over the card, lit rim), soft outline
  `border-border/70` as before, text now the primary colour (it was the secondary colour). It carries a 3 px
  leading edge in the executing region's family hue, the same families and hues as the ladder and the region map
  of `SVSchedulerRegionVisualizer`: active set cyan, Observed the info hue, reactive set violet, none for Preponed
  and Postponed. The family comes from `regionGuideById` (the scheduler folder's own data file). For
  "NBA event, executing in Active" the edge follows the executing region (Active), as the words do.
- **Δ chip.** Neutral glass and rim, soft outline, secondary text, as before.
- Every new outline and edge is an inset shadow, so no box changes size. No border width, padding, font size or
  weight changed. No literal colour class is left in the file.

### Proof (words and behaviour)

In jsdom (scratch vitest file, not committed), the base files (`git show 42ed5f9d:<file>` for the part, both users
and the scheduler folder) were rendered next to the new ones. At every state the check compared all text and every
`aria-*` value, role, title, test id, id (normalised), name, type, value, min/max/step, disabled, hidden, `for`,
`open`, input value and checked state, in document order. On the new side the users and the scheduler folder are
the worktree files, except `RegionLadder.tsx`, which was taken as committed at `HEAD` (equal to the base): another
job was editing it during this run, and its new SVG gradients would otherwise show up as differences that are not
this part's.

- The part alone: every step of every trace scenario and every region-map scenario, under every legal ordering:
  486 states, 0 differences. All four region edges occurred (none, cyan, info, violet).
- The users: the 11 embed configurations, 8 seeded walks of 120 actions each over every enabled control (clicks,
  arrow keys, slider and select changes, playback timers advanced 0 to 1.5 s between actions), the same walk on both
  sides: 10,560 states, 0 differences. The narration was on screen in 7,604 of them; `F3A` @811 (folded view) never
  shows it.
- Check of the check: with one word changed in a base copy ("Why: " to "Why? "), the part check reported all 486
  states, and in every user configuration that shows the narration each walk reported it at the first state with
  the narration on screen (2 walks of 60 actions per configuration in that check).
- Each copy rendered inside its own `<form>`: radio inputs of the same name in the two copies otherwise joined one
  group in the shared jsdom document (that showed as false differences in the first run).

### Heights

No box changed size. Captures (390 and 1440, both themes) against the BEFORE sets of setup: the default state and
every state that does not depend on playback timing have equal heights (0 px), including the first state with the
narration on screen in `SVSchedulerRegionVisualizer` F4C @1152 (`s03`, 3820 px at 390, 2520 px at 1440):

| Embed | 390 default before / after | 1440 default before / after |
|---|---|---|
| `TimeSlotTraceVisualizer` F2D @280 | 1708 / 1708 | 1068 / 1068 |
| `SVSchedulerRegionVisualizer` F4C @1152 | 1135 / 1135 | 794 / 794 |

No operated state grew; no text was under 11 px.

### Look (what was seen)

Captures in `test-results/design-previews/batch-4b/parts/TraceNarration/` (`after-r1`, `after-r2` = final, and
`pairs/` with before and after crops of the card side by side). Two rounds:

1. First round: the region and Δ chips took the strong `border-fig-generic` outline of the folded view's chips.
   Side by side, at 390 and 1440 in both themes, the three outlined chips read as buttons, and the lit kind chip no
   longer stood out among them.
2. Second round: region and Δ keep their soft outline. Seen at 390 and 1440, dark and light, in F2D (Initial state
   in Preponed, Executes in Active) and F4C (Value changes in "NBA event, executing in Active", Wakes in Reactive):
   one lit cyan chip, the region tag with its family edge matching the ladder's rung colours, the Δ tag quiet, the
   card lifted by its rim. At 390 the slot time (and in F4C the Δ chip) wraps to a second row, as before.

### Unit tests and lint

- `eslint --max-warnings 0` on the part: clean.
- `scheduler-visuals`, `SVSchedulerRegionVisualizer`, `time-slot-scenario-url`, `home/scheduler-frame`,
  `app/home-page`, `lazy-mdx-heights`: 139 of 139 passed. A first run while a browser capture was running had four
  `SVSchedulerRegionVisualizer` next-region tests fail; the same file passed 70 of 70 alone right after, and all
  six files passed on the machine at rest.
- `npx tsc --noEmit -p .` at the end: clean. (It ran twice: the first run's exit code was lost in a pipe.)

### Gate result per embed

Unmodified `--only` runs after the last edit to the part, in the order listed (03:28 to 03:43).

| Embed | Gate, last line | Failing gates |
|---|---|---|
| F2D `index.mdx` `TimeSlotTraceVisualizer@280` | `FAIL — 1 of 11 gates failed` | G14 |
| F2E `index.mdx` `TimeSlotTraceVisualizer@1191` | `FAIL — 1 of 11 gates failed` | G14 |
| F3A `index.mdx` `TimeSlotTraceVisualizer@811` | `PASS — every required gate passed` | |
| F3B `index.mdx` `TimeSlotTraceVisualizer@1442` | `FAIL — 2 of 11 gates failed` | G6, G14 |
| F3C `index.mdx` `TimeSlotTraceVisualizer@195` | `FAIL — 1 of 11 gates failed` | G14 |
| F4B `index.mdx` `TimeSlotTraceVisualizer@437` | `FAIL — 1 of 11 gates failed` | G14 |
| F4C `index.mdx` `TimeSlotTraceVisualizer@216` | `FAIL — 1 of 11 gates failed` | G14 |
| I-SV-4B `multi-clocking.mdx` `TimeSlotTraceVisualizer@325` | `FAIL — 1 of 11 gates failed` | G14 |
| F3B `index.mdx` `SVSchedulerRegionVisualizer@524` | `PASS — every required gate passed` | |
| F3B `index.mdx` `SVSchedulerRegionVisualizer@827` | `PASS — every required gate passed` | |
| F4C `index.mdx` `SVSchedulerRegionVisualizer@1152` | `PASS — every required gate passed` | |

G2 (0 differences), G5 (0 below floor; text minimum 5.45:1 to 6.12:1), G7, G11, G12, G13, G15, G16 and G17 pass in
all eleven. None of the failures comes from this part:

- **G14, "first drawing pixels 0.00% changed (floor 5.5%)"**, in seven `TimeSlotTraceVisualizer` embeds. G14
  compares the first SVG drawings of the visual (the region ladder and the step waveform) with the base. The
  narration card is HTML with no drawing, so this change cannot move it. The same seven embeds failed G14 the same
  way after the batch 4 restyle of the component (`batch-4.parts/TimeSlotTraceVisualizer.md`).
- **G6 in F3B @1442**: 28 phone text samples at 10.60 px, all labels of `RegionLadder` ("active set +",
  "sample values", "#0 resumes" and the other rung labels). That file was being restyled by another job of this
  batch while these runs took place (uncommitted edits in the worktree), so this records its state at that moment,
  not a finding of this part. The other seven `TimeSlotTraceVisualizer` embeds pass G6.
- The G5, G6 and G12 failures recorded for `RegionLadder` in batch 4 do not appear in these runs; they ran against
  the other job's edits to it, not against `HEAD`.

### Decisions a reviewer may want to overturn

- The region chip's text went from the secondary to the primary colour, because the lessons point at the region.
- The family edge on the region chip is new colour; it repeats the ladder's and the region map's family hues and
  is always beside the region's name.
- The kind chip stays cyan for every kind except a scheduler choice; the kinds carry no protected meaning of their
  own, so they are told apart by their words, and cyan means the step on screen.
- The kind chip is lit at full strength but not raised and not glowing, so it does not compete with each user's
  focal part.

### Unresolved

- G14 in seven `TimeSlotTraceVisualizer` embeds belongs to the drawings of `RegionLadder` and `StepWaveform`.
- G6 in F3B @1442 belongs to `RegionLadder` and should be read again once that job's edits are committed.
- The gate runs above measured the page with another job's uncommitted `RegionLadder` edits in place; the part's
  own results (G2, G5, G7, G11 to G13, G15 to G17) do not depend on them.
