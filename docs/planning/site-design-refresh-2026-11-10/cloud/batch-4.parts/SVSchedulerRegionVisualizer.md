## SVSchedulerRegionVisualizer

Commit `e2af68df`. File: `src/components/visualizers/SVSchedulerRegionVisualizer.tsx`. Base commit for every gate
run: `42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | line 524, `mode="next-region"`, four scenarios | `FAIL — 4 of 11 gates failed` (G5, G6, G12, G14; all in `RegionLadder`, see below) |
| same | line 827, `scenario="clocking-drive"` | `FAIL — 4 of 11 gates failed` (same four, same cause) |
| `T1_Foundational/F4C_Clocking_Blocks/index.mdx` | line 1152, `scenario="program-reactive"` | `FAIL — 4 of 11 gates failed` (same four, same cause) |

Each line comes from an unmodified `--only` run taken after the last edit to the component. Passing in all three:
G2 (0 differences), G7, G11, G13, G15, G16 and G17.

**The four failing gates measure `src/components/visuals/scheduler/RegionLadder.tsx`, not this file.** The ladder is
the SVG drawn after the reveal. It is shared with `RegionTraceExercise`, `TimeSlotRegionMap` and
`TimeSlotTraceVisualizer`, and another job of this batch is working on the scheduler folder, so it was not edited
here (the task allows edits to this component's file only). What the gates found, the same in all three embeds:

- G5, 18 below floor: every item is a ladder part. Rung outlines in literal `cyan-400`, `cyan-600/70`, `sky-600/70`
  and `slate-400` (1.67 to 2.35:1 in light), the loop path `stroke-cyan-600/70` (2.34:1 light), and the rotated
  labels "reactive set · repeat" (2.88 to 2.98:1 dark), "active set + Observed · loop" and "sample values" at 8 to
  9 px.
- G6: 42 phone text samples under 11 px, smallest 7.67 px. All are ladder labels (rung names, sublabels, the
  rotated loop labels, the queue badge).
- G12: the rotated label "reactive set · repeat" crosses the loop path at 1280.
- G14, "first drawing pixels 0.23% changed (floor 5.5%)": the first drawing in the visual is the ladder, which this
  change does not repaint. The 0.23% is the new well behind it.

None of these was caused by this restyle, and the component was not bent to them. One gate failure was caused by the
restyle and fixed (see G17 below).

One fix round. The first gate runs also failed G17, "revealed focal part has no measurable outline": the focal
mark was the current entry of the region map, a `<button>`, and the gate does not measure marks inside a button.
The focal part is now the row of the region map that holds the current step (an `<li>`). G17 then passed in all
three embeds.

### Idea and focal part

The visual runs one time slot on the scheduler model: the learner reads the code, predicts, then steps through the
slot while the ladder, the narration and the region map show where each event was filed.

- F3B line 524 (next-region mode, four scenarios). From the words: "Every event is filed under the region it was
  scheduled in, and Δ counts each return to an earlier region", and "the run also pauses each time the executing
  region runs dry and asks where the loop goes next, so name the region before you step on." The point is which
  region holds the work at each step. Focal part: the region-map row that holds the step on screen
  (`data-fig-focus="current-region"`).
- F3B line 827 (clocking drive). From the words: "notice the region where the drive's update is filed and which
  `din` the flop's `q <= din` read." Focal part: the same row; when the step is the drive's update, it is the Re-NBA
  row.
- F4C line 1152 (program block). From the words: "Predict what the program reads before you reveal the answer", and
  the debrief that program code runs in Reactive and its `cmd <= 1` lands in Re-NBA. Focal part: the same row; at the
  step `seen = q` it is the Reactive row.

The component has no prop for a focal part, so one rule serves all three embeds. Before the reveal, and at steps
that the region map does not list, there is no focal part.

### What changed and why

- **Frame.** `VisualFrame` takes `fig-panel`.
- **Region names (default state).** They were literal cyan, sky, violet and slate. They now use the figure tokens and
  keep the hues of the lesson's own hand-drawn picture of the loop ("to Active" cyan, "to Reactive" violet) and of
  the ladder: the active-set rungs are cyan objects at rest (40% body, lit rim, shadow), the reactive-set rungs
  violet objects at rest, Observed the info hue (sky) at rest, and the read-only rungs (Preponed, Postponed) dashed
  and hollow. Sizes are unchanged.
- **Ladder column.** The ladder sits in a recessed well (`--fig-well` with a 1 px inset hairline and an inner
  shadow, drawn as box shadows so the column keeps its size).
- **Region map.**
  - Each row carries a 3 px leading edge in its family's hue (cyan, info, violet; none for read-only), drawn as an
    inset shadow, so nothing moves. The words "active set", "between the sets", "reactive set" and "read-only"
    beside each name carry the same thing.
  - A row with entries is neutral glass at rest (`--fig-quiet-*`, rim and shadow); an empty row stays flat; a
    read-only row stays dashed and hollow.
  - The focal row (the one holding the current step) is a cyan object at full strength: cyan outline, the cyan
    body gradient, raised shadow (offset 7) and the cyan glow. A read-only focal row keeps its dash.
  - Entries: past steps are neutral glass objects with a full-strength neutral outline (`border-fig-generic`); the
    current entry has the cyan outline and its Δ in cyan text; future entries stay dashed and flat.
- **Queues at the gate** (next-region mode): the queue list is a well; each queued event is a neutral glass chip.
- **Buttons.** "Continue stepping" was literal cyan; it is a cyan object (token body, outline, rim). "Try the
  decisions again" is neutral glass.
- **Simulation log.** It stays the dark code screen in both themes; it got a neutral outline and an inner shadow.
- **No literal colour classes are left** in the file.
- **Not changed.** The kit parts inside (`CodeTrace`, `PredictionPrompt`, `SegmentedControl`, `ValueChip`,
  `PlaybackControls`, `TraceNarration`) and `RegionLadder`; every word, `aria-*` value, role, title and test id; the
  DOM order; all behaviour. No border width, padding, font size or weight changed.

### Proof that words and behaviour did not change

In jsdom, the base file (`git show 42ed5f9d…:src/components/visualizers/SVSchedulerRegionVisualizer.tsx`, a scratch
copy outside the tracked files) and the new file were rendered side by side, for the three embed configurations.

- **What was compared at each state:** every `aria-*` value, role, title, test id, id, `for`, type, value, min, max,
  `disabled`, `hidden`, input value and checked state, and all text, in document order.
- **Scripted walk:** for each scenario of each configuration, six runs (reveal without predicting, or lock in option
  1 to 5 of each prediction and each next-region decision), then Next to the last step, continuing every gate, then
  the predictions toggle, a jump from the region map and "Try the decisions again". 943 states (688, 130, 125).
- **Seeded walks:** 16 seeded walks of 160 actions per configuration over whatever controls are on screen (clicks,
  arrow keys, the scrubber, the speed select), with playback timers advanced between actions, the same walk on both
  files: 7,680 steps.
- **Result:** 0 differences, on the committed file.
- **Check of the check:** a copy with one word changed ("Region map of this slot" to "Region map of the slot") was
  caught by the scripted walk in all three configurations.

The scripts are scratch files and are not committed.

### Heights

Default state: after equals before and the reserved height (`lazy-mdx-interactives.ts`) at both widths and in both
themes, within 1 px (captures measure at device scale 2):

| Embed | 390 reserved / before / after | 1440 reserved / before / after |
|---|---|---|
| F3B 524 (next-region) | 1232 / 1233 / 1233 | 775 / 776 / 776 |
| F3B 827 (clocking-drive) | 1640 / 1641 / 1641 | 993 / 994 / 994 |
| F4C 1152 (program-reactive) | 1134 / 1135 / 1135 | 793 / 794 / 794 |

Operated states: measured step by step with a scratch Playwright script on the dev server (reveal without
predicting, then Next to the last step, revealing and continuing every gate), once with the new file and once with
the base file in its place (then the committed file was written back; the gate runs above were taken on the same
bytes). 212 measurements (3 embeds, 390 and 1440, both themes, 17 or 18 states each): 0 px difference. Ranges, the
same in both themes:

| Embed | 390 operated min to max | 1440 operated min to max |
|---|---|---|
| F3B 524 | 2500 to 3397 | 2142 to 2530 |
| F3B 827 | 1684 to 3670 | 1009 to 2353 |
| F4C 1152 | 2664 to 3131 | 1964 to 2167 |

No operated state grew. In the capture tool's sets, the states that do not depend on timing (assumptions open,
picks, lock-in, reveal) have the same height before and after; the states after Play and Pause land on different
steps from run to run (they differ between the two themes of the BEFORE set too), so those pairs are not
comparable and the step-by-step measurement above is the evidence.

### Gate result per embed

- F3B line 524: `FAIL — 4 of 11 gates failed` (G5, G6, G12, G14: `RegionLadder`).
- F3B line 827: `FAIL — 4 of 11 gates failed` (same).
- F4C line 1152: `FAIL — 4 of 11 gates failed` (same).

### Captures

BEFORE and AFTER, 44 per embed (10 operated states plus default, 390 and 1440, both themes), in
`test-results/design-previews/batch-4/SVSchedulerRegionVisualizer/{before,after}/`, with compare sheets. Looked at:
the compare sheets of all three embeds in both themes, and full-size revealed and gate states at 390 and 1440 in
both themes. One look-driven fix: in light mode the first wells (queue list, region-map rows) had a dark border plus
a dark inset hairline and read heavy; the queue list and the rows went back to the base's `border-border/70`.

### Test expectations changed

None. `tests/components/SVSchedulerRegionVisualizer.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`: 104 of
104 pass. `eslint` is clean on the component and its test. `npx tsc --noEmit -p .`: 0 errors (it was run twice, not
once: the first run's output was filtered to this component's files only).

### Decisions a reviewer may overturn

- **Region families keep cyan for the active set and violet for the reactive set.** Cyan's protected meaning is
  "active" and violet's is "design", and reactive-set code is testbench code. The lesson's own figure and the shared
  ladder already use these two hues for the two sets, and the family words stand beside every use, so the map
  matches the picture above it. Changing it means changing the lesson figure and `RegionLadder` together.
- **Observed is the info hue (sky)**, as before, so it stays between the two sets.
- **The focal part is the row of the region that holds the current step, not the entry itself.** The entry is a
  button, and the gate does not measure marks inside a button. The entry keeps a cyan outline inside the lit row.
- **No focal part before the reveal.** Before the reveal the component shows only the code, the region names and
  the predictions, and the predictions must not be answered by a highlight.

### Unresolved

- **`RegionLadder` keeps the old look and fails G5, G6, G12 and G14 in every embed.** It needs its own restyle (figure
  tokens for rung outlines and the loop paths, text at 11 px or more at 390, the rotated label clear of the loop
  path). It is shared with three other components, so it belongs to a job that owns the scheduler folder.
- **The next-region walk of the height script covers only the first scenario** ("NBA → combinational") of line 524;
  the other three scenarios were compared for words and behaviour (jsdom walks), not for height.
- 768 and 1280 were not captured (the task asked for 390 and 1440); the gate runs cover all four widths.
