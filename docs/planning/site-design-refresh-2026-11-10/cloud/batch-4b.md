# Figures batch 4b: the shared scheduler parts, and the five batch-4 interactives that waited for them

Branch `figures/batch-4`, cut from `curriculum-quality-program` at `42ed5f9d`; batch 4b continues it from the batch 4
wrap (`d73a2604`). Base commit for every gate run: `42ed5f9d484baa03af8888fb2a46a505ab9e8234`. No new gate base was
needed: every lesson here already has `reports/<lesson>.42ed5f9d484b.base.json` from `fb359cdf`, and the F3B base lists
both `RegionTraceExercise` visuals. One commit per part and one write-up commit per part. State per component:
`batch-4b-status.md`.

Why this batch: on 2026-12-09 the lead released five of the ten batch-4 components in checkpoint 41 and held the other
five on this branch "until `RegionLadder` and `RegionStrip` are restyled and the Monaco findings of `InteractiveCode`
are ruled on" (the "Lead's decision" section of `batch-4.md` on `curriculum-quality-program`; this branch's copy of
`batch-4.md` predates it). Batch 4b does those three things. The restyles of the five components themselves are
written up in `batch-4.md` and `batch-4.parts/`; this file gives their state at the branch head.

## Lead's decision on the release (2026-12-10)

**Released in checkpoint 42.** The shared parts `RegionLadder`, `RegionStrip` and `TraceNarration`, and the four
components built on them: `SVSchedulerRegionVisualizer` (3 of 3 embeds pass), `TimeSlotRegionMap` (4 of 4),
`TestbenchDriveComparison` (2 of 2) and `TimeSlotTraceVisualizer` (1 of 8 pass; the other 7 fail only G14). The one
review fault (the region-map row of `SVSchedulerRegionVisualizer`) is fixed and checked closed. The lead looked at
the rendered before and after images of `TimeSlotTraceVisualizer@1442` (F3B, dark, 390 and 1440).
`RegionTraceExercise` gets only the small edit where it meets the restyled ladder; the rest of it is still in the
old look and is ordered in the next batch.

**Ruling on G14 for `TimeSlotTraceVisualizer`.** G14 takes the smallest pixel change over the figure's drawings. The
drawing that did not change is the diagram kit's `StepWaveform`, which the kit draws (the tracker counts kit drawings
as kit look, and this job may not edit the kit). The component's own frame, the ladder and the narration did change.
So the failure says nothing about the restyle: accepted for these 7 embeds. If the kit's waveform is restyled
later, the gate will pass again on its own.

**Held: `InteractiveCode`.** Its G11, G12 and G14 findings are the same on the live site (the Monaco editor's own
rows), and G5 now samples Monaco rows that the base did not. Clearing it needs either 72 G5 exception entries plus
entries that the gate does not read yet, or a gate change that skips text clipped by an ancestor or hidden under
Monaco's sticky rows. The gate change is the better fix and is a task of its own. The restyled file stays on
`figures/batch-4` (with fix `a2667cb9`).

**Minor findings B2 to B35.** The drawers' choices stand (the current ladder rung in cyan whatever its family, the
card hue of `TimeSlotRegionMap`, the chooser hue, the `RegionStrip` spill and stagger); they are listed under
"Independent review" for a later pass.

## Result

Three shared parts are restyled, each once for all its users, and two small fixes were made in the held components:

| Change | Commit (write-up) | File | Users |
|---|---|---|---|
| `TraceNarration` in the new look | `9f6f3a64` (`c7196681`) | `src/components/visuals/scheduler/TraceNarration.tsx` | `TimeSlotTraceVisualizer`, `SVSchedulerRegionVisualizer` |
| `RegionLadder` in the new look, plus one wrapper class in a user | `54e6482a` (`519b5694`) | `src/components/visuals/scheduler/RegionLadder.tsx`, `src/components/visuals/RegionTraceExercise.tsx` | `TimeSlotTraceVisualizer`, `SVSchedulerRegionVisualizer`, `TimeSlotRegionMap`, `RegionTraceExercise` |
| `RegionStrip` in the new look, plus `px-1` on the user's well | `8581dcc9` (`eca51912`) | `src/components/visuals/scheduler/RegionStrip.tsx`, `src/components/visuals/TestbenchDriveComparison.tsx` | `TestbenchDriveComparison` |
| `InteractiveCode` gate fix: the file-name strip's indicator moved into the strip's padding | `a2667cb9` (this file) | `src/components/ui/InteractiveCode.tsx` | |
| `SVSchedulerRegionVisualizer` review fix: the focal region-map row takes its family's hue | `2176fdae` (`4d5089db`) | `src/components/visualizers/SVSchedulerRegionVisualizer.tsx` | |

With them the five held components have every part they own or share in the new look. What is still old look inside
them is the kit (`StepWaveform`, `PredictionPrompt`, `ValueChip`, `OutcomeGroups`, `PlaybackControls`,
`SegmentedControl`, `CodeTrace`), which no job here may edit, and Monaco inside `InteractiveCode`. `RegionTraceExercise`
is not a batch component: it keeps its old look and now holds the new ladder in a well.

| Component | Embeds | Lessons |
|---|---|---|
| `visuals/TimeSlotTraceVisualizer.tsx` (+ `scheduler/FoldedSlotView.tsx`) | 8 | F2D, F2E, F3A, F3B, F3C, F4B, F4C, I-SV-4B multi-clocking |
| `visualizers/SVSchedulerRegionVisualizer.tsx` | 3 | F3B (2), F4C |
| `visuals/TimeSlotRegionMap.tsx` | 4 | F3B, F3C, I-SV-4A immediate-vs-concurrent, I-SV-4C |
| `visuals/TestbenchDriveComparison.tsx` | 2 | F2E, F3C |
| `ui/InteractiveCode.tsx` | 7 | F2D, F4B, I-SV-2B randomization-methods, I-UVM-3B virtual-sequences, B-AHB-2, E-INT-1, E-PERF-1 |
| `visuals/RegionTraceExercise.tsx` (other user of the ladder, not restyled) | 2 | F3B |

26 embeds in 15 lesson files.

### Gate record (wrap job, 2026-12-10)

One unmodified `--only` run per embed after every edit of the batch (head `4d5089db`), base `42ed5f9d`, against the
worktree's dev server, one at a time through `scripts/browser-slot.sh`, 05:26 to 05:38, 19 to 37 s each. **11 of 26
embeds pass.** Every failure is listed and ruled on under "Gate failures left".

| Lesson | Embed | Gate, last line | Failing gates |
|---|---|---|---|
| `T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx` | `TimeSlotTraceVisualizer@280` | `FAIL — 1 of 11 gates failed` | G14 (first drawing pixels 0.00%) |
| `T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx` | `TimeSlotTraceVisualizer@1191` | `FAIL — 1 of 11 gates failed` | G14 (same) |
| `T1_Foundational/F3A_Simulation_Semantics/index.mdx` | `TimeSlotTraceVisualizer@811` | `PASS — every required gate passed` | |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `TimeSlotTraceVisualizer@1442` | `FAIL — 1 of 11 gates failed` | G14 (same) |
| `T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx` | `TimeSlotTraceVisualizer@195` | `FAIL — 1 of 11 gates failed` | G14 (same) |
| `T1_Foundational/F4B_Interfaces_and_Modports/index.mdx` | `TimeSlotTraceVisualizer@437` | `FAIL — 1 of 11 gates failed` | G14 (same) |
| `T1_Foundational/F4C_Clocking_Blocks/index.mdx` | `TimeSlotTraceVisualizer@216` | `FAIL — 1 of 11 gates failed` | G14 (same) |
| `T2_Intermediate/I-SV-4B_Advanced_Temporal_Logic/multi-clocking.mdx` | `TimeSlotTraceVisualizer@325` | `FAIL — 1 of 11 gates failed` | G14 (same) |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `SVSchedulerRegionVisualizer@524` | `PASS — every required gate passed` | |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `SVSchedulerRegionVisualizer@827` | `PASS — every required gate passed` | |
| `T1_Foundational/F4C_Clocking_Blocks/index.mdx` | `SVSchedulerRegionVisualizer@1152` | `PASS — every required gate passed` | |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `TimeSlotRegionMap@316` | `PASS — every required gate passed` | |
| `T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx` | `TimeSlotRegionMap@141` | `PASS — every required gate passed` | |
| `T2_Intermediate/I-SV-4A_SVA_Fundamentals/immediate-vs-concurrent.mdx` | `TimeSlotRegionMap@48` | `PASS — every required gate passed` | |
| `T2_Intermediate/I-SV-4C_Checkers/index.mdx` | `TimeSlotRegionMap@801` | `PASS — every required gate passed` | |
| `T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx` | `TestbenchDriveComparison@252` | `PASS — every required gate passed` | (two G14 REVIEW notes) |
| `T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx` | `TestbenchDriveComparison@355` | `PASS — every required gate passed` | (two G14 REVIEW notes) |
| `T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx` | `InteractiveCode@1146` | `FAIL — 3 of 11 gates failed` | G11 (12), G12 (102), G14 |
| `T1_Foundational/F4B_Interfaces_and_Modports/index.mdx` | `InteractiveCode@335` | `FAIL — 4 of 11 gates failed` | G5 (8 texts, min 1.00:1), G11 (8), G12 (8), G14 |
| `T2_Intermediate/I-SV-2B_Advanced_Constrained_Randomization/randomization-methods.mdx` | `InteractiveCode@313` | `FAIL — 3 of 11 gates failed` | G11 (32), G12 (68), G14 |
| `T2_Intermediate/I-UVM-3B_Advanced_Sequencing_and_Layering/virtual-sequences.mdx` | `InteractiveCode@99` | `FAIL — 4 of 11 gates failed` | G5 (14 texts, min 1.00:1), G11 (8), G12 (8), G14 |
| `T3_Advanced/B-AHB-2_AHB_Pitfalls_and_Deadlocks/index.mdx` | `InteractiveCode@99` | `FAIL — 1 of 11 gates failed` | G14 |
| `T4_Expert/E-INT-1_Integrating_UVM_with_Formal_Verification/index.mdx` | `InteractiveCode@307` | `FAIL — 3 of 11 gates failed` | G11 (20), G12 (100), G14 |
| `T4_Expert/E-PERF-1_UVM_Performance/index.mdx` | `InteractiveCode@178` | `FAIL — 3 of 11 gates failed` | G5 (50 texts at 1.46:1, 8 unmeasured), G11 (14), G14 |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `RegionTraceExercise@1049` | `FAIL — 1 of 11 gates failed` | G14 (design declaration: no focal part) |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `RegionTraceExercise@1674` | `PASS — every required gate passed` | (two G14 REVIEW notes) |

Every run passed G2 (0 word differences against the base), G6 (0 phone text under 11 px) and G7 (0 new literal
paints). G5 passed everywhere outside Monaco: lowest text 4.66:1 (`TestbenchDriveComparison`, the amber `din` mark),
lowest mark 3.65:1 (`TimeSlotTraceVisualizer@1442`). Against the batch 4 record (8 of 31 pass) every failure that the
batch 4 wrap put on `RegionLadder` (G5, G6, G12, G15) and on `RegionStrip` (G5, G12) is gone; G14 on the seven trace
embeds and the Monaco findings remain. The InteractiveCode counts equal the counts the Monaco job measured after its fix
(`a2667cb9`), which in G11 and G12 equal the live site's (see InteractiveCode below). The gate's own output is under
`test-results/design-previews/batch-4b/gates-final/` (one `.log` and one `.json` per embed, not committed).

### Checks at the end of the job

- `npx tsc --noEmit -p .`: exit 0, no output (run once, after the gate record; no source file changed after it).
- `eslint --max-warnings 0` on every `.ts`/`.tsx` file changed from the base (16 files: the ten batch-4 components that
  differ from the base, `FoldedSlotView`, the three parts, `RegionTraceExercise`, `InteractiveCodeTheme.test.tsx`):
  exit 0.
- Unit tests (`NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1`), the files the part jobs touched
  or ran: `scheduler-visuals`, `RegionTraceExercise`, `SVSchedulerRegionVisualizer`, `home/scheduler-frame`,
  `lazy-mdx-heights`, `time-slot-scenario-url`, `app/home-page`, `lib/sv-scheduler-scenarios-extra`,
  `InteractiveCodeTheme`, `InteractiveCodeFallback`, `InteractiveCodeExtraction`, `CodeEditor`: 12 files, 221 of 221
  pass. No test file changed in batch 4b.
- No lesson MDX, kit file (`src/components/visual-system/**`), gate script, exceptions file, existing baseline or
  `TASKS.md` was edited. The figure tracker files were not regenerated (the lead does that at the release).

### Heights

Measured by the wrap job from the capture tool's `cssHeight` in the BEFORE and AFTER `index.json` files (both sets
described under How the evidence was taken), per visual, width, theme and state.

- **Default height: unchanged in all 24 visuals**, at 390 and 1440 in both themes (96 of 96 pairs equal).
- **Operated states**: 545 pairs equal, 90 differ, 15 could not be paired, 1 capture error.
  - InteractiveCode (7), TestbenchDriveComparison (2) and TimeSlotRegionMap (4): every operated state equal.
  - TimeSlotTraceVisualizer: F3A@811 and F3C@195 all equal. In the other six the differences come only in states taken
    after the tool pressed Play (Pause, Next scheduler step, the speed buttons), from -45 to +113 px. In F2E@1191 I
    cropped the two images: BEFORE had paused at step 2 of 14 and AFTER at step 3 of 14, and the ladder and narration
    are taller at that step. F4B@437 differs in 26 of 44 such states; batch 4 found the same on that embed.
  - SVSchedulerRegionVisualizer: all differences are after Play, from -89 to +121 px. The same state at the same width
    goes down in dark and up in light (F3B@524 at 390: -47 dark, +42 light), so these are the step playback stopped
    on, not the restyle. The 15 unpaired states (14 in @524, 1 in @1152) are where the tool's state walk took a
    different path after Play (it met a different set of buttons, such as Show your prediction or a speed button).
  - Capture error: TimeSlotTraceVisualizer@216 (F4C), 1440 dark, `page.screenshot: Timeout 90000ms exceeded`. That set
    has its default image and four operated states (it stopped after Play); the other three width and theme sets are complete.
- Reserves in `lazy-mdx-interactives.ts` were not changed. TimeSlotRegionMap (686 / 1024) and
  TestbenchDriveComparison (462 / 688) sit exactly on theirs. InteractiveCode sits on 661 / 701 at F2D, B-AHB-2 and
  I-SV-2B and 20 to 80 px off at the other four, and TimeSlotTraceVisualizer is off at five embeds, as before the
  restyle (B21, B22).

## How the evidence was taken

- **BEFORE** was captured from the live site (`https://sv-uvm-guide.rakesh-n99.workers.dev`, `--url`), which serves
  `origin/main` at `88464d67`. The setup job checked that none of these differ between `42ed5f9d` and `88464d67`: the
  five component files, `src/components/visuals/scheduler/`, `RegionTraceExercise.tsx`, `lazy-mdx-interactives.ts`,
  `CodeEditor.tsx`, `src/lib/monaco-themes.ts`, `globals.css` and the 15 lesson files. 23 (component, lesson) runs,
  390 and 1440, both themes, `--states all`, 0 capture errors.
- **Part captures**: each part job captured its users before and after its own change (`parts/<Part>/`), and the
  reviewers and the checker took their own. These were taken at different moments of the batch.
- **AFTER** (wrap job): the same 23 runs with the same tool at the branch head on the dev server, with `--compare`
  against BEFORE, after the last source commit. Run on 2026-12-10 from 05:39 to 07:37 at `4d5089db` (the source head is `2176fdae`; `4d5089db` adds a doc only), 390
and 1440, both themes, `--states all`, one run at a time through `scripts/browser-slot.sh`. 23 runs, 1 capture error
(see Heights). I looked at the compare and state sheets of TimeSlotTraceVisualizer (F2D, F3B), SVSchedulerRegionVisualizer
(F3B@827, F4C@1152 at 390 in both themes), TimeSlotRegionMap (F3B@316), TestbenchDriveComparison (F3C@355 at 390 and
1440) and InteractiveCode (F2D@1146, F4B@335).
- **Gate**: the record above. The InteractiveCode gate was also run against the live site (the base component) by the
  Monaco job; see InteractiveCode.
- **Words and behaviour**: each part job proved them in jsdom with the base files rendered next to the new ones (see
  each part). The two later fixes (`a2667cb9`, `2176fdae`) change class strings, a comment and class-name constants only
  (read in their diffs); no walk was run for them.
- At the end of the job the images were pruned: only the AFTER contact sheets and compare sheets under
  `test-results/design-previews/batch-4b/<Component>/after/` are kept (not committed). The image paths named inside the
  part sections below (`parts/`, `before/`, `review-fix/`, `review-check/`, `after-gatefix/`) no longer exist.

## Rules applied to all

- No word, `aria-*` value, role, title, test id, form value or behaviour changes in any state. Proof in jsdom, base
  next to new, all text and every attribute compared at each step, with a check of the check:
  `TraceNarration` 486 part states and 10,560 user states; `RegionLadder` 4,604 states (3,467 with a ladder on screen);
  `RegionStrip` 101 part states and 1,296 user states. 0 differences in each. The scripts were scratch files and are
  not committed.
- The default state keeps its outer height. No part changed a box: the ladder keeps its 368 × 450 viewBox and its
  `<svg>` classes; the strip's list items stay 64 px (90 px with two marks); the narration adds outlines as inset
  shadows. No operated state grew; no text was enlarged past its box.
- Paint, depth and layout inside the same box only. The ladder's rungs, loops and labels were re-laid inside its box;
  the strip went from a row of boxes to a rail with the names under it, inside the same list items.
- Colour only through figure tokens and the protected role and state hues; no literal colour class is left in the three
  parts (G7: 0 new literal paints in every run). Code and logs stay the dark code screen in both themes.
- A shared part declares no focal part (`data-fig-focus`); each user keeps its own. A part may light the piece that
  carries its point (the ladder's current rung, the strip's meeting region, the narration's kind chip) without a
  declaration.
- Not edited: the kit, `Button`, `CodeEditor`, the Monaco theme, `globals.css`, `lazy-mdx-interactives.ts`, the lesson
  MDX, the gate and its exceptions file.

## Decisions a reviewer may want to overturn

- **The ladder's current rung is cyan whatever its family** (raised, glowing): "executing now" is the active state.
  Since the review fix, `SVSchedulerRegionVisualizer`'s focal map row takes its family's hue (violet in Reactive), and
  the narration's region chip carries the family edge, so with the step in Reactive the ladder says cyan while the map
  and the chip say violet (finding B2). This and the region family hues of batch 4 (R10, which the lead tied to the
  ladder restyle) are one decision.
- **Read-only regions differ between the two parts**: the ladder draws Preponed and Postponed as dashed `fig-slate`
  wells; the strip uses the secondary neutral (`fig-generic`) because slate means logic 0 in the figure roles. One of
  the two should give way.
- **Ladder text is sized for its 300 px floor** (14 and 13.75 units, 11.2 to 11.4 px at the floor), not for the 314 to
  332 px it draws at in most embeds. Info (Observed) is damped in dark mode with stop-opacity multipliers, because it
  has no deep body token.
- **The strip is a rail with the names under it, staggered in two rows at every width**, including 1440 where one row
  fits; the rose meeting box reaches 10 px past its column; the segments under the marks are solid violet and amber
  (new colour, named by the legend line); the neutral segments are structure under 3:1.
- **The narration's region chip** has primary text (was secondary) and a 3 px family edge (new colour); the kind chip
  is cyan for every kind except a scheduler choice, lit but not raised or glowing.
- **`SVSchedulerRegionVisualizer`'s focal row takes its family's hue** (cyan, violet, info; dashed neutral for
  read-only), reversing batch 4's "cyan for every row". Violet is design's protected hue; here it stands for the
  reactive set, as in the lesson's loop picture.
- **`InteractiveCode`**: the 72 proposed G5 exceptions for Monaco rows were written but not applied, and G14 was not
  pointed at a declared part (`data-fig-art`); both are the lead's call (see Gate failures left).
- **`RegionTraceExercise`'s ladder wrapper** became a well (`bg-[hsl(var(--fig-well))]` for `bg-card`), so the ladder
  sits as it does in the other users; the component is otherwise old look.

## Parts

One section per part, as each part job wrote it (`batch-4b.parts/<Part>.md`, kept). Gate lines in these sections are
the part job's own runs; the wrap job's record is the table under Result. "I" in a section is that part's job.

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

## RegionStrip (shared part)

Commit `8581dcc9`. File: `src/components/visuals/scheduler/RegionStrip.tsx`. User: `TestbenchDriveComparison` (no
other component imports it; `DeferredReportVisualizer` has a private function of the same name, not this part). Base
commit for every gate run: `42ed5f9d484baa03af8888fb2a46a505ab9e8234`. One user edit (below).

### What it draws

One time slot as nine scheduler regions, left to right (Preponed to Postponed, short names "Prep" to "Post"), and
where two events of the bench land in it: the DUT's read of `din` (▼, label `q<=din`) and the testbench's write of
`din` (◆, label `din`). `TestbenchDriveComparison` draws one strip in each of its three cards (`din = 7`,
`din <= 7`, `cb.din <= 7`), once the prediction is locked in or revealed.

- F2E `index.mdx` @252: "The strip in each card names scheduler regions that F3B teaches; for now, read only the
  verdict and the values." After it: "`din = 7` is a race."
- F3C `index.mdx` @355: "`din = 7` writes in Active, the region where the flop reads `din`, so the flop captures 3
  or 7 depending on the order. `din <= 7` and the clocking-block drive both put the write after the flop's read: in
  NBA for the first, in Re-NBA for the second."

The piece that carries the point is the region where the read and the write meet (Active in the `din = 7` card): the
part's own comment says "Same-region read and write means order decides". In the other two cards the point is the
distance between the two marks: the write lands to the right of the read.

### What changed

- **Layout inside the same box.** The nine bordered boxes (name on top, marks under it) became a rail of nine
  segments (`::before` of each list item, 6 px tall, 2 px apart): the marks stand above their segment, the region
  names sit under the rail. The names keep their 12 px size and move to two staggered rows (regions 1, 3, 5, 7 and 9
  are shifted 12 px down with a transform), so a name may be wider than its 24 to 34 px column without meeting the
  next one. The name span is first in the DOM, as before; `order-last` draws it under the marks. Every list item is
  64 px (90 px with two marks in one region), as before.
- **Segments.** A region with no mark is neutral (the secondary colour at 20 to 34% with a 40% hairline). Preponed and
  Postponed keep a dashed outline, now in the secondary neutral at full strength (`border-fig-generic`; it was
  `slate-400/50`). The segment under a read is solid `fig-violet` (design), under a write solid `fig-amber`
  (testbench), each with a lit top rim.
- **The meeting region (focal piece).** The segment is solid `fig-rose` (error; the state wins over the two role
  hues) with a rose glow, and a rose box (`fig-rose-fill`, 1 px `fig-rose` outline, lit rim) holds both marks above
  it. The box reaches 10 px past its column on each side, so `q<=din` sits inside it at every width. Before: a rose
  border and a 10% rose fill on the whole cell.
- **Marks.** `text-fig-violet-text` for a read, `text-fig-amber-text` for a write (were literal violet and amber
  700/300). Size, weight and the two lines (glyph, then label) unchanged; `leading-3` instead of the inherited 16 px.
- **Names.** A region that holds a mark has its name in the primary colour at 600; the others stay secondary.
- The legend line under the strip is unchanged.
- No literal colour class is left in the file. Props, DOM order, every word, `aria-label`, role and behaviour are as
  they were.

User edit, `TestbenchDriveComparison.tsx` only: the well around the strip (`well`) gets `px-1`, so the end segments
and the end names keep 4 px off the well's edge. No vertical padding; the comment above `well` says so.

### Proof (words and behaviour)

In jsdom (scratch vitest file, not committed), the base files (`git show 42ed5f9d:<file>` for the part and for
`TestbenchDriveComparison`, as untracked copies with the base user importing the base part) were rendered next to
the new ones. At each state the check compared, for every element in document order, its own text, every `aria-*`
value, role, title, test id, id (normalised), name, type, value, `for`, `open`, `hidden`, disabled, tabindex,
min/max/step, href, input value and checked state, and the whole text content.

- The part alone: no marks; a read and a write in every pair of regions (81, 9 of them in one region); a read alone
  and a write alone in each region; one case with three marks: 101 states, 0 differences.
- The user: 16 seeded walks of 80 actions (click, Enter or Space on whatever control is on screen), the same walk on
  both sides: 1,296 states, 0 differences. The three strips were on screen in 1,225 of them.
- Check of the check: with "DUT reads" changed to "DUT read" in the base output, all 101 part states differed; with
  "Testbench read of q" changed to "Testbench read of Q", all 1,225 user states that show the cards differed.
- The copies were deleted before the gate runs.

### Heights

No height changed. Measured in the browser after "Reveal without predicting", per strip (list, then list with the
legend line), before and after:

| Width | `din = 7` strip | `din <= 7` and `cb.din <= 7` strips | Component after the reveal |
|---|---|---|---|
| 390 | 90 / 110 | 64 / 84 | 2549 |
| 768 | 90 / 110 | 64 / 84 | 1726 |
| 1280 | 90 / 126 | 64 / 100 | 1778 |
| 1440 | 90 / 110 | 64 / 84 | 1685 |

(At 1280 the legend line wraps, before and after. 390, 1280 and 1440 were measured on the final code; 768 in round 2,
before the last change, which moved only the painted rail and box.) The capture tool's states (default, "Assumptions and limits",
"Only the clocking block", "Lock in prediction") give the same heights as the setup's BEFORE sets in all 32 captures
(2 embeds, 390 and 1440, both themes): 688 / 1040 / 1040 / 3009 at 390 and 462 / 638 / 638 / 1909 at 1440. No text
was under 11 px before or after.

### Look (what was seen)

Images in `test-results/design-previews/batch-4b/parts/RegionStrip/`: `head-before/` (the strips as the worktree drew
them before this job), `r1`, `r2`, `r3` (rounds; `r3` is final) with `pairs-*.png` (before beside after, every strip),
and `after/<lesson>/` (the capture tool's sets with `compare--*` sheets against the setup's BEFORE).

1. Round 1: the rail, the staggered names and the rose box read as intended at 390 and 1440, in both themes. The end
   segments and the names "Prep" and "Post" touched the well's edge.
2. Round 2 (`px-1` on the well): edges fixed. At 1280, where a column is about 24 px, `q<=din` touched both sides of
   the rose box.
3. Round 3: the box reaches 10 px past its column (was 8) and the rail sits 1 px lower, so the box ends 1 px above
   it. Seen at 390, 1280 and 1440 in both themes, and in the full component (states sheets at 1440): in the race card
   one rose box over one glowing rose segment, with the violet ▼ and the amber ◆ inside it; in the other two cards a
   violet segment under ▼ at Act and an amber segment under ◆ at NBA or ReNBA, to its right. No name touches another.
   Before, at 1280, "ReIn", "ReNBA" and "Post" ran into each other and `q<=din` crossed its cell's borders.

### Unit tests and lint

- `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`: 47 of 47 passed. No
  test was changed.
- `eslint --max-warnings 0` on the part and on `TestbenchDriveComparison.tsx`: clean.
- `npx tsc --noEmit -p .`: exit 0, no errors, once at the end (after the gate runs).

### Gate result per embed

Unmodified `--only` runs after the last edit to the part and the user (04:05 to 04:07, one after the other, each
about 35 s).

| Embed | Gate, last line | Failing gates |
|---|---|---|
| F2E `index.mdx` `TestbenchDriveComparison@252` | `PASS — every required gate passed` | |
| F3C `index.mdx` `TestbenchDriveComparison@355` | `PASS — every required gate passed` | |

Both runs: G2 0 differences; G5 464 texts (lowest 4.66:1, the amber `din` label at 1440 in light), 36 marks (lowest
3.86:1 in F2E, 3.85:1 in F3C), 0 below floor, 0 unmeasured; G6 0 phone text under 11 px; G7 0 new literal paints;
G11 to G17 0 findings. Each run also prints two `REVIEW G14` lines ("No drawing isolated in the default state or after
the first reveal"), review items, not failures; the component draws no SVG.

Against the batch 4 runs of the same embeds (`batch-4.parts/TestbenchDriveComparison.md`): G5 had 20 texts below
floor in each embed, all in this strip (the violet `q<=din` read mark at 1.93:1 at its lowest, the amber `din` write
mark at 3.35:1, and "ReNBA" at 390), and G12 had 6 overlaps in each ("ReIn / ReNBA" and "ReNBA / Post" at 390 and
1280). Both are gone.

### Decisions a reviewer may want to overturn

- The strip is a rail with the marks above it and the names under it, where it was a row of boxes with the names on
  top. The names had to move: nine names of up to five letters do not fit in one row at 12 px in a 24 px column (at
  1280 the three cards share the row), and below 11 px they would fail the phone floor.
- The names are staggered at every width, also where one row would fit (1440, 34 px columns), so the strip looks the
  same in every card and at every width.
- A mark's label may be wider than its column and spills over its neighbours' empty space above the rail; the rose
  box spills 10 px past its column. Two marks in neighbouring regions would meet; no user draws that today.
- The segments under the marks are solid violet and amber. That is new colour on the rail, in the marks' own hues,
  named by the legend line ("▼ DUT reads din · ◆ testbench write of din lands").
- The neutral segments are structure (the names say which region is which) and are under 3:1, like the edge guides
  of the kit's timing figures. Preponed and Postponed take the secondary neutral, not the `fig-slate` that
  `RegionLadder` uses for its dashed read-only rungs: slate means logic 0 in the figure roles.
- The legend line's glyphs stay in the secondary colour. Colouring them would need new elements around the glyphs.

### Unresolved

- Forced colours were not tried. In that mode the solid segments and the box fill are not drawn; the dashed outlines,
  the box's outline, the glyphs and the names remain, and each list item's `aria-label` still says "read and write in
  the same region".
- The plain segments were not measured (the gate does not see `::before` paint); they are structure, see Decisions.
- The capture tool walks one prediction path (a wrong answer, then lock). "Reveal without predicting" was walked by
  this job's own strip script and in the jsdom proof; the cards and strips render the same in every reveal path.
- `RegionStrip` has no unit test of its own; `scheduler-visuals` covers it only through `TestbenchDriveComparison`.
- Captures are not committed.

## The five held components at the branch head

Each was restyled in batch 4; its write-up is the section of the same name in `batch-4.md` (and
`batch-4.parts/<Component>.md`). These sections give what changed since, the gate at the head, and which lines of the
batch-4 write-up no longer hold. Findings B1 to B36 are this batch's review (below); R1 to R38 are batch 4's.

## TimeSlotTraceVisualizer

Restyle `f2c4849f` (with `scheduler/FoldedSlotView.tsx`), write-up `dbce67cb`. Not edited in batch 4b. Its narration
card (`TraceNarration`) and its ladder (`RegionLadder`) are now in the new look.

- **Gate**: 1 of 8 embeds pass (F3A @811, folded view). The other seven fail only G14 "first drawing pixels 0.00%"
  (Gate failures left, 1). G5, G6 and G12, which failed in those seven at batch 4, now pass in all eight.
- **No longer holds in the batch-4 write-up**: its Unresolved lines on `RegionLadder` (old look; G5, G6, G12) and on
  `TraceNarration` (literal cyan kind chip). Its reading of G14 ("the first drawing the gate isolates is the ladder SVG,
  and it is unchanged") does not fit the head: the ladder has changed and G14 still reads 0.00%. The ladder job's reading
  ("the first drawing is this component's own") does not fit either; see Gate failures left, 1.
- **Heights**: see Result, Heights.
- **Review findings**: B4, B5 (= B31), B6, B17, B18, B20, B21, B25, B28. Batch 4's R1 (the ladder) is closed by
  `54e6482a`; R5 (the ladder as the largest saturated object), R6, R7, R23, R24 and R34 are still open (B4 is the
  same complaint as R5, seen on the new ladder).

## SVSchedulerRegionVisualizer

Restyle `e2af68df`, write-up `02295d59`. Batch 4b: review fix `2176fdae`, write-up `4d5089db` (below, as the fix job
wrote it in `batch-4b.parts/SVSchedulerRegionVisualizer.md`). Its narration card and its ladder are now in the new look.

- **Gate**: 3 of 3 pass (at batch 4, 0 of 3, all four failing gates in the ladder).
- **No longer holds in the batch-4 write-up**: "`RegionLadder` keeps the old look and fails G5, G6, G12 and G14"; the
  focal row is no longer "a cyan object at full strength" in every family.
- **Review findings**: B1 (fault, closed), B2, B7, B8, B30 (= R32). Batch 4's R10 (region family hues, a decision for
  the lead) and R33 ("Continue stepping" at full cyan beside the focal row) are still open.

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

## TimeSlotRegionMap

Restyle `220ef5a4`, write-up `665aa859`. Not edited in batch 4b. Its main drawing, the ladder, is now in the new look.

- **Gate**: 4 of 4 pass (at batch 4, 0 of 4: G5, G6, G12, G14 and G15, all in the ladder). G15 passes because the
  selected rung is now raised at full body strength with a ring, where before only its ring differed.
- **No longer holds in the batch-4 write-up**: its Unresolved lines on `RegionLadder`, and "in light mode the ladder
  marks the selected rung with a literal amber ring, while the card is cyan" (R4): the selection ring is now
  `stroke-foreground` in both themes. Seen in the ladder job's crop of F3B @316 with Reactive selected, 1440 light
  (dark ring, violet body, no amber).
- **Review findings**: B3, B24. Batch 4's R13 (code example clipped in the card) is still open.

## TestbenchDriveComparison

Restyle `0e02a931`, write-up `a8eaaede`. Batch 4b: one class in `8581dcc9` (`px-1` on the well around the strip, no
vertical padding). Its strip is now in the new look.

- **Gate**: 2 of 2 pass, each with two G14 REVIEW notes (no drawing isolated: the component draws no SVG). At batch 4,
  0 of 2: G5 (20 texts) and G12 (6 overlaps), all in the strip.
- **No longer holds in the batch-4 write-up**: its Unresolved line on `RegionStrip`. Batch 4's R11 (labels collide)
  and R22 (literal amber `din` mark at 3.65:1) are closed by `8581dcc9` (G12 0 findings; the mark is
  `text-fig-amber-text`, lowest text 4.66:1).
- **Review findings**: B9, B10, B11, B16, B19, B35.

## InteractiveCode

Restyle `e7f1cbc0` and `b2707405`, write-up `e4ff17ff`. Batch 4b: gate fix `a2667cb9`, made by the Monaco job, which
also gated the component on the base. That job did not update `batch-4.parts/InteractiveCode.md`; what it did and
found is here.

### Monaco job (2026-12-10)

The lead's condition for this component was a gate run on the base. The job ran the gate (`--only`, base `42ed5f9d`)
on all seven embeds against the live site, which serves the base `InteractiveCode` (the setup job checked that
`InteractiveCode.tsx`, `CodeEditor.tsx`, `monaco-themes.ts` and `globals.css` are the same at `42ed5f9d` and
`88464d67`), and against the branch, one at a time through `browser-slot`.

1. **G11 and G12 were already failing on the live site**, except for one fault the restyle had added: the lit
   indicator in the file-name strip used a flex gap, which pushed the file name 14 px right. That gave F2D 8 new G12
   overlaps and made 22 existing overlaps wider (F4B, I-SV-2B, I-UVM-3B, E-INT-1), every one the file name against
   Monaco rows clipped above the editor's top. **Fix `a2667cb9`**: the indicator is placed absolutely in the strip's
   existing 16 px left padding (`relative ... before:absolute before:left-[5px] before:top-[calc(50%_-_3px)] ...`);
   the file name is back where it was. Class strings and a comment only. After it, G11 and G12 match live finding for
   finding on all seven embeds (live / branch before the fix / branch after: F2D G11 12/12/12, G12 102/110/102; F4B
   8/8/8 and 8/8/8 with 4 wider before the fix; I-SV-2B 32/32/32 and 68/68/68; I-UVM-3B 8/8/8 and 8/8/8; E-INT-1
   20/20/20 and 100/100/100; E-PERF-1 14/14/14 and 0; B-AHB-2 none). The wrap job's record has the same counts.
2. **G14 fails on live too.** The isolated drawing is Monaco's canvas (minimap, rulers), unchanged by rule, so it reads
   0.00%. On live G14 also failed "missing a stage with depth"; the branch passes that check.
3. **G5 cannot be compared with live.** Live measured 0 texts. On the branch the gate measures the code screen because
   the screen's well shadow is a class containing `--fig-well`, which the gate's region collector takes as a figure
   region; it then samples Monaco rows hidden under the sticky-scroll rows, 1.00 to 1.46:1, the same in both themes.
   F4B (8), I-UVM-3B (14) and E-PERF-1 (50, plus 8 unmeasured) fail. Settling it in the component would mean hiding the
   screen from the gate or changing Monaco, so it was not done.
4. **The exceptions file cannot settle most of this**: the gate reads it only for G1, G2, G5, G6 and G7. The job wrote
   the proposed entries (72 for G5, read by the gate; 14 for G14, 94 for G11 and 286 for G12, not read) to
   `tools/batch-4b/ic-gates/proposed-exceptions.json` in the project's Claude tools folder (not in the repository) and
   did not apply them. The `element` labels contain U+00A0 and must be copied from that file.

Where in the DOM (from the gate output and the code, not probed in a browser): G11 labels are Monaco line numbers and
tokens reported 13 to 17 px past Monaco's own overflow container; G12 is (a) the file-name strip text against Monaco
rows clipped above the editor and (b) sticky-scroll copies of rows over the real rows; neither shows on screen in the
before or after images.

Checks after the fix: the 10 InteractiveCode unit tests pass; `tsc` clean (run twice, the first exit code was lost);
F2D default 701 at 390 and 661 at 1440 in both themes, equal to live; F2D before|after looked at, 390 and 1440, both
themes (file name in its base place, indicator centred to its left). The job used 22 browser runs against 16
budgeted. Also seen, not new: at F2D 1440 step 1 the highlighted line 14 is under Monaco's sticky rows, the same on
live.

- **Gate (wrap record)**: 0 of 7 pass; same findings as above (Gate failures left, 2).
- **No longer holds in the batch-4 write-up**: "these were judged from the findings, not proved by a gate run on the
  base" (G11, G12 and G14 are now shown on the base; G5 is not comparable); its proof and height table predate
  `a2667cb9` (class strings only; heights after it: Result, Heights).
- **Review findings**: B12, B13, B14, B22, B23, B27, B29, B34. Batch 4's R14, R16, R36 and R37 are still open.

## RegionTraceExercise (other user of the ladder)

Not a batch component and not restyled: it is old look in the tracker. `54e6482a` changed one class, the wrapper of
its ladder (`bg-card` to `bg-[hsl(var(--fig-well))]`), so its ladder sits in a well like in the other users; border,
radius, padding and geometry unchanged.

- **Gate**: @1674 passes (two G14 REVIEW notes: no drawing in the default state or after the first reveal). @1049
  fails G14 "design declaration (missing a declared focal part or a report reason)": after the first reveal the gate
  finds the ladder as its drawing, and the component declares no focal part (Gate failures left, 3).
- The ladder's jsdom walk covered its two presets but reached no ladder state at @1674.

## Independent review

The review looked at the captures and the diffs through three lenses: **art** (the rendered look against DESIGN.md
sections 13 and 14), **robust** (probes on the rendered pages: heights, contrast, sizes, keyboard) and **code** (the
diffs and the write-ups). 36 findings: 1 fault and 35 minor. B26 and B36 repeat B15; B31 repeats B5; B30 repeats batch
4's R32. The fault was fixed and checked closed.

### Fault

| # | Component | Lens | What | How it was handled | Checker's verdict |
|---|---|---|---|---|---|
| B1 | SVSchedulerRegionVisualizer | art | The region-map row holding the current step was a cyan lit object with a cyan glow whatever its family, and it lost its 3 px family edge. With the step in Reactive (F4C @1152; same code in F3B @524 and @827) the reactive-set row read as an active-set row, while the narration chip "Reactive" and the Re-Inactive and Re-NBA rails were violet. New in batch 4 (the base had no row highlight). DESIGN.md section 14 rule 1: a focal part keeps its own colour. | Fixed in `2176fdae`: the focal row takes its family's hue at full strength (`FOCAL_ROW`: cyan, violet with a new `VIOLET_BODY`, info; read-only rows dashed neutral glass with a neutral glow) and keeps its 3 px edge; the current entry follows the row (`CURRENT_ENTRY`); `FOCAL_CYAN` removed. Class names only; no box changed size. Unit tests (98) pass, eslint and tsc clean, gate PASS on all three embeds. | **closed**. Fresh capture of F4C @1152, 390 and 1440, both themes, all states: at 1440 dark and light the Reactive row has a violet outline, body and glow and keeps its violet edge; the entry's outline and Δ are violet; the active-set rails stay cyan. Limits stated by the checker: its 390 dark capture landed on step 6/17 (no focal row), it did not open 390 light, and F3B was not captured again (same code). The ladder's current rung stays cyan (B2). |

### Minor findings

| # | Component | Lens | What | Outcome |
|---|---|---|---|---|
| B2 | RegionLadder | art | The current rung is cyan with a cyan glow whatever its family, so "▶ Reactive" is drawn in the active set's hue beside violet Re-Inactive and Re-NBA and the violet "reactive set · repeat" label. The base did the same (literal cyan); the restyle makes it stronger, and it now disagrees with the narration chip's violet edge and B1's violet focal row. | open: decision for the lead, with R10 |
| B3 | TimeSlotRegionMap | art | The focal region card is a cyan lit object for every selection, while the ladder uses cyan for the active set only. Read from the code; no capture of the card with a non-active selection was seen. | open: decision for the lead (batch 4 chose cyan = selected) |
| B4 | TimeSlotTraceVisualizer | art | F3B @1442 after lock-in and Play: the selected ordering radio, the "b = 1" outcome card (about 3 px cyan outline, kit `OutcomeGroups`), the changed value chip (kit `ValueChip`), the current rung's glow, the cursor and Pause are all lit; the eye goes to the outcome card, not to the focal verdict. | open |
| B5 | TimeSlotTraceVisualizer | art | The ordering picker went from amber to a neutral tray with the chosen order cyan, so it no longer shares a hue with the "Scheduler choice" marks (folded view, narration chip, kit `OutcomeGroups`) that it controls. | open: decision for the lead (a batch 4 decision) |
| B6 | TimeSlotTraceVisualizer | art | The first view of the seven embeds that fail G14 shows little of the new look; next to BEFORE it differs by the panel field and small depth on chips. G14 reads it as "first drawing pixels 0.00%". | open: Gate failures left, 1 |
| B7 | SVSchedulerRegionVisualizer | art | Light theme: rows with entries get a grey gradient body and empty rows stay white, an uneven banding with no stated meaning. | open |
| B8 | SVSchedulerRegionVisualizer | art | Observed's info hue sits very close to the active set's cyan; at 390 dark its rail is hard to tell from the three cyan rails. The words "between the sets" carry it. | open |
| B9 | TestbenchDriveComparison | art | The race card carries four rose-lit marks inside one another (card, "race" chip, the strip's meeting box and segment, the ring on "q 7"); in dark the card is a block of saturated rose. Each is an error state. | open |
| B10 | RegionStrip | art | The rose meeting box reaches 10 px past the Act column on each side, so at 390 it stands over the Prep and Inact segments too and can read as the marks covering three regions. | open (a RegionStrip decision) |
| B11 | RegionStrip | art | The staggered names: lower-row names are a line away from their segment, and at 1280 "Inact" and "Obs" are wider than their segment; the stagger is also used at 1440 where one row fits. | open (a RegionStrip decision) |
| B12 | InteractiveCode | art | F2D @1146, default, 1440: the focal step card's cyan edge is meant to answer Monaco's bar beside the step's lines, but those lines are under the sticky-scroll rows (the same scroll on BEFORE). | open (Monaco, R14) |
| B13 | InteractiveCode | art | The step card has about twice as much empty space above its heading as below its text; BEFORE had the same gap on a flat box. | open |
| B14 | InteractiveCode | art | The 6 px tier indicator on the dark file-name strip is hardly visible (light theme most) and puts a tier colour with a glow on the code screen's chrome. | open: decision for the lead |
| B15 | all five | art | No AFTER folder existed under `batch-4b/<Component>/`; no capture showed a trace user with all three parts committed. | closed by the wrap job: AFTER sets at the head, see How the evidence was taken |
| B16 | RegionStrip | robust | The empty segments are below 3:1: about 2.1 to 2.2:1 on the race card in light, 2.8 to 3.0:1 in dark (one pixel row sampled per image). The names under them carry the regions. | open (a RegionStrip decision: structure) |
| B17 | TimeSlotTraceVisualizer | robust | The waveform axis labels ("step 1", "step N") are 10 px, under the 11 px floor; they are the kit `StepWaveform`'s. | open: kit request |
| B18 | TimeSlotTraceVisualizer | robust | F3B @1442: Enter on "Lock in prediction" leaves focus on the page body. Not in the diff (R25). | open (predates the batch) |
| B19 | TestbenchDriveComparison | robust | Same focus loss while the panel grows from 462 to 1733 px (688 to 2657 at 390). Class-only diff (R25). | open (predates the batch) |
| B20 | TimeSlotTraceVisualizer | robust | The scenario tabs (`role=tab`, kit `SegmentedControl`) take no arrow keys; every tab is a Tab stop (R24). | open (kit, predates) |
| B21 | TimeSlotTraceVisualizer | robust | The default height is more than 4 px off the reserve in five of nine configurations (F3B @1442, F3A @811, F4B @437, F4C @216, F2E @1191); the same as BEFORE. | open (needs `lazy-mdx-interactives.ts`) |
| B22 | InteractiveCode | robust | Four of seven embeds are 20 to 80 px off the single reserve (661 / 701); the same as BEFORE (R16, R37). | open (needs `lazy-mdx-interactives.ts`) |
| B23 | InteractiveCode | robust | The panel height changes by 20 px between steps as the step text wraps, so Previous and Next move under the pointer. `min-height` unchanged from the base. | open (likely predates) |
| B24 | TimeSlotRegionMap | robust | At 390 the panel height follows the selected rung (detail card under the ladder), from 958 to 1049 px. | open (likely predates) |
| B25 | TimeSlotTraceVisualizer | robust | The Reset, Previous and Next icon buttons' borders are 1.05 to 1.25:1 against the panel; Play is 1.6:1 in light (kit `PlaybackControls`). | open: kit request |
| B26 | all five | robust | Same as B15; the component write-ups are in `batch-4.parts`, not `batch-4b.parts`. | closed as B15; the component sections above give the state at the head |
| B27 | InteractiveCode | code | The gate fails on every embed at the head; the write-up attributed it to Monaco without a base run. | answered: the Monaco job's live run (above). G11, G12, G14 are on the base; G5 is new as a measurement. Gate failures left, 2 |
| B28 | TimeSlotTraceVisualizer | code | G14 "first drawing pixels 0.00%" in seven embeds has no owner: the component write-up blames the ladder, the ladder write-up the component. | answered by the wrap job: Gate failures left, 1 |
| B29 | InteractiveCode | code | The write-up's proof and heights predate `a2667cb9`; AFTER images existed for F2D only. | answered: `a2667cb9` changes two class strings and a comment (read in the diff); AFTER sets of all seven embeds at the head (Result, Heights) |
| B30 | SVSchedulerRegionVisualizer | code | The rest body classes are built with a template string (`--fig-${hue}-body`), which Tailwind cannot see; they compile only because the same literal class is written in other files (for violet, one unrelated file). Same as R32. | open |
| B31 | TimeSlotTraceVisualizer | code | Same as B5, from the diff. | open (as B5) |
| B32 | RegionLadder | code | The queue badge starts 276 units in and the longest tags end about 270 units in: about 6 units (under 5 px at the floor) between them; "N queued" with a two-digit count is about 74 units in a 76-unit badge. No overlap in the captures (counts of 1). | open |
| B33 | RegionLadder | code | The proof walk reached no ladder state in `RegionTraceExercise` @1674 and ended with vitest exit 1 ("Timeout calling onTaskUpdate", 16 of 16 passed); `RegionTraceExercise` @1049 fails G14. | open: Gate failures left, 3 |
| B34 | InteractiveCode | code | The changed test expectation ("glass-liquid fig-panel", "no backdrop blur") checks only that the class string lacks `backdrop-blur`; the absence of blur rests on `globals.css` and is not tested. | open |
| B35 | TestbenchDriveComparison | code | The new rose ring on a captured `q` that differs from the pre-edge `din` has no unit test of which chips get it. | open |
| B36 | four components | code | Same as B15 and B26, and the batch-4 write-ups still list the ladder and the strip as old look and failing G5, G6 and G12. | closed as B15; the component sections above say which lines no longer hold |

## Gate failures left

1. **`TimeSlotTraceVisualizer`, G14 "first drawing pixels 0.00% changed (floor 5.5%)"** in seven embeds (F2D @280,
   F2E @1191, F3B @1442, F3C @195, F4B @437, F4C @216, I-SV-4B @325), both themes.
   - What: G14 isolates every visible `svg`, `canvas` or `img` of the visual (outside buttons, code and legends) in the
     state it captures, and reports the smallest change of any of them against the base
     (`scripts/figure-gates/audit.cjs`, `artworkDifference`: "A new decorative child cannot mask an unchanged main
     drawing"). In these embeds the kit `StepWaveform` (`data-figure-kit="timing"`) is drawn below the ladder, in the
     default state or, in F3B @1442, after the reveal. The kit is unchanged by rule, so the smallest change is 0.00%,
     however much the ladder changed. F3A @811 (folded view, no waveform) passes. This is read from the gate's code and
     the reviewers' notes that the waveform is on screen in those states; it was not probed drawing by drawing.
   - Caused by the restyle: **no**. The same seven failed the same way at batch 4.
   - Proposed ruling: accept for the release with the lead's note (the exceptions file cannot carry G14), as batch 1's
     lead did for `VIPReuseVisualizer`'s G2, and add `StepWaveform` to the kit requests (old look; its axis labels are
     10 px, B17). A kit restyle of `StepWaveform` would make G14 pass here. Pointing G14 at the ladder with a
     `data-fig-art` declaration in the component would also pass it, but it would hide the old-look waveform from the
     gate; not proposed.
2. **`InteractiveCode`, Monaco**: G14 in all seven (0.00%, Monaco's canvas); G11 in six (all but B-AHB-2); G12 in five
   (F2D, F4B, I-SV-2B, I-UVM-3B, E-INT-1); G5 in three (F4B 8 texts, I-UVM-3B 14, E-PERF-1 50 plus 8 unmeasured).
   - Caused by the restyle: G11, G12 and G14 **no**, shown by the Monaco job's gate runs on the live site (the base
     component): the same findings, count for count, after `a2667cb9`. G5 **not as paint**: the text and its colours are
     Monaco's and unchanged, but the restyle's well shadow class made the code screen a G5 region, so the gate now
     samples rows hidden under Monaco's sticky-scroll rows.
   - Proposed ruling: accept G11, G12 and G14 as present on the base (the lead's note; the exceptions file cannot carry
     them). For G5, either apply the 72 proposed G5 entries (E-PERF-1 would still fail on 8 unmeasured texts) or ask
     the gate to leave out text inside `.monaco-editor` that is clipped or under the sticky widget, and Monaco's
     canvases in G14. The second settles all four gates for every Monaco user at once. Monaco's sticky scroll hiding
     the current step (R14, B12) is a real fault for a learner and needs its own task (an editor option).
3. **`RegionTraceExercise` @1049, G14 "design declaration (missing a declared focal part or a report reason)"**, both
   themes.
   - What: after the first reveal the gate finds the ladder as this component's drawing; the component declares no
     focal part, and the ladder may not declare one for its users.
   - Caused by the restyle: **no** as far as the code shows: the component had no focal declaration at the base and
     the ladder was in it there too. Not proved by a gate run on the base (the batch 4 wrap did not gate this
     component).
   - Proposed ruling: queue `RegionTraceExercise` for its own restyle (it is old look; its focal part would be the row
     on screen or the ladder well). Until then either accept with the lead's note, or record a reason in
     `reports/F3B_Scheduling_Regions.md` in the form the gate reads (`RegionTraceExercise@1049 — no focal part:
     <reason>`), as batch 1 did for `CoverageCrossExplorerVisualizer@931`.
4. **G14 REVIEW notes** (not failures): "No drawing isolated in the default state or after the first reveal" at 1440
   in both themes for `TestbenchDriveComparison` @252 and @355 and `RegionTraceExercise` @1674. Proposed ruling:
   accept, as batches 1 and 4 did.

## Still open

- **Decisions for the lead**: the ladder's cyan current rung against family hues (B2, with R10); read-only regions in
  slate (ladder) or the secondary neutral (strip); the cyan region card for every selection (B3); the order chooser's
  hue (B5); the tier dot on the code screen (B14); the strip's layout choices (B10, B11, B16).
- **Kit parts still in the old look** inside these components: `StepWaveform` (the G14 cause above; 10 px labels,
  B17), `PlaybackControls` (B25), `SegmentedControl` (arrow keys, B20), `PredictionPrompt`, `ValueChip` (R23),
  `OutcomeGroups` (B4). Kit requests, as in batches 1 and 4.
- **Monaco** inside `InteractiveCode`: the gate change or the G5 entries (Gate failures left, 2); sticky scroll hiding
  the current step (R14, B12).
- **`RegionTraceExercise`**: old look, G14 at @1049; the proof walk never reached its ladder at @1674.
- **Heights off the reserve before any batch**: `TimeSlotTraceVisualizer` in five configurations (B21) and
  `InteractiveCode` in four embeds (B22). Both need `src/components/mdx/lazy-mdx-interactives.ts`.
- **Minor findings not fixed**: B4, B7, B8, B9, B13, B23, B24, B30, B32, B34, B35; batch 4's R5 to R7, R13, R33, R34
  for these components. Keyboard: B18, B19 (R25), B20 (R24).
- **Proof gaps**: the jsdom scripts are not committed (R38); `a2667cb9` and `2176fdae` were checked by their diffs, not
  by a walk; `RegionStrip` in forced colours was not tried; `RegionStrip` has no unit test of its own.
- **Release mechanics**: `curriculum-quality-program` carries a newer `batch-4.md` and `batch-4-status.md` (the lead's
  decision section and release note of checkpoint 41) than this branch. Take those two from
  `curriculum-quality-program`, not from here.

## For the release

Files changed from `42ed5f9d484baa03af8888fb2a46a505ab9e8234` to the branch head (`git diff --name-only`), 50
files.

- `=` (26): already on `curriculum-quality-program` with the same content (released in checkpoint 41: the five
  released components, their baselines and part write-ups).
- `cqp` (2): newer on `curriculum-quality-program` (the lead's decision and release note); take them from there, not
  from this branch.
- `here` (11): changed by batch 4 or 4b; `curriculum-quality-program` still has the base version, and it has not
  changed these files since the base.
- `new` (11): not on `curriculum-quality-program` (part write-ups of the held five and of 4b, and this write-up and
  its status file).

```
cqp  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4-status.md
cqp  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.md
=    docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/ClockingBlockSkewVisualizer.md
new  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/InteractiveCode.md
=    docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/InterfaceSignalFlow.md
=    docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/ModportExplorer.md
=    docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/RaceConditionDebugger.md
=    docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/RaceDebugChallenge.md
new  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/SVSchedulerRegionVisualizer.md
new  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/TestbenchDriveComparison.md
new  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/TimeSlotRegionMap.md
new  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4.parts/TimeSlotTraceVisualizer.md
new  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4b-status.md
new  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4b.md
new  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4b.parts/RegionLadder.md
new  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4b.parts/RegionStrip.md
new  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4b.parts/SVSchedulerRegionVisualizer.md
new  docs/planning/site-design-refresh-2026-11-10/cloud/batch-4b.parts/TraceNarration.md
=    docs/planning/site-design-refresh-2026-11-10/reports/B-AHB-2_AHB_Pitfalls_and_Deadlocks.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/E-INT-1_Integrating_UVM_with_Formal_Verification.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/E-PERF-1_UVM_Performance.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/F2D_Reusable_Code_and_Parallelism.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/F2E_First_Self_Checking_Testbench.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/F3A_Simulation_Semantics.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/F3B_Scheduling_Regions.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/F3C_Delta_Cycles_and_Race_Conditions.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/F4B_Interfaces_and_Modports.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/F4C_Clocking_Blocks.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/I-SV-2B_Advanced_Constrained_Randomization--randomization-methods.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/I-SV-3A_Functional_Coverage_Fundamentals--coverage-options.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/I-SV-4A_SVA_Fundamentals--immediate-vs-concurrent.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/I-SV-4B_Advanced_Temporal_Logic--multi-clocking.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/I-SV-4C_Checkers.42ed5f9d484b.base.json
=    docs/planning/site-design-refresh-2026-11-10/reports/I-UVM-3B_Advanced_Sequencing_and_Layering--virtual-sequences.42ed5f9d484b.base.json
=    src/components/animations/InterfaceSignalFlow.tsx
here src/components/ui/InteractiveCode.tsx
here src/components/visualizers/SVSchedulerRegionVisualizer.tsx
=    src/components/visuals/ClockingBlockSkewVisualizer.tsx
=    src/components/visuals/ModportExplorer.tsx
=    src/components/visuals/RaceConditionDebugger.tsx
=    src/components/visuals/RaceDebugChallenge.tsx
here src/components/visuals/RegionTraceExercise.tsx
here src/components/visuals/TestbenchDriveComparison.tsx
here src/components/visuals/TimeSlotRegionMap.tsx
here src/components/visuals/TimeSlotTraceVisualizer.tsx
here src/components/visuals/scheduler/FoldedSlotView.tsx
here src/components/visuals/scheduler/RegionLadder.tsx
here src/components/visuals/scheduler/RegionStrip.tsx
here src/components/visuals/scheduler/TraceNarration.tsx
here tests/components/InteractiveCodeTheme.test.tsx
```

Proposed checkpoint message:

```
Checkpoint 42: figures batch 4b, the shared scheduler parts in the new figure look, and the five batch-4 interactives that waited for them

RegionLadder, RegionStrip and TraceNarration restyled once for all their users, and with them
TimeSlotTraceVisualizer (with FoldedSlotView), SVSchedulerRegionVisualizer, TimeSlotRegionMap,
TestbenchDriveComparison and InteractiveCode from figures batch 4: 24 embeds in 15 lessons
(RegionTraceExercise keeps its old look around the new ladder, in a well). Paint, depth and layout inside
the same box; words and behaviour proved unchanged in jsdom against 42ed5f9d; default heights unchanged.
Independent review: 1 fault (the SVSchedulerRegionVisualizer focal row was cyan whatever its family)
fixed and checked closed; 35 minor findings. Gate record: 11 of 26 embeds pass; the failures are G14 on
the unchanged kit StepWaveform (7 trace embeds), Monaco inside InteractiveCode, the same on the base
(7), and RegionTraceExercise's missing focal declaration (1); see cloud/batch-4b.md.
```
