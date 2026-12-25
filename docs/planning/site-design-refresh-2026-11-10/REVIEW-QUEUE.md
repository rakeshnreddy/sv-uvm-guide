# Figure review queue

- Last finished lesson · the F2C index (Procedural Code and Flow Control), in checkpoint 39 (the commit titled 'Checkpoint 39'); before it F2B Dynamic Structures, checkpoint 38 (`e99453a6`, 2026-12-06)
- Last release · checkpoint 39: the F2C index in the new look (cloud batch 2); nine shared components in the new look, 61 embeds in 35 lessons (cloud batch 1); 39 hand-drawn figures in F3A, F3B, F3C, F4B and F4C (cloud batch 3); one sequencer-model text fix; seven Antigravity diagram-spacing commits (KIT-REQUESTS-17 to 22 and 24; 23 withdrawn); the PROJECT_GUIDE rewrite
- Reviewed · all of the above, independently, on 2026-12-07: 12 reviewers, 54 findings (11 faults, 33 minor, 10 kit notes); every fault fixed and checked closed. Per part: `reports/F2C_Procedural_Code_and_Flow_Control.md`, `cloud/batch-1.md` and `cloud/batch-3.md` (last section of each)
- Waiting · the Codex commit `edc57d3a` on `codex/backlog-2026-12-07` (KIT-OVERLAP-COMPONENTS-1; flagged by its own reviewer, not reviewed by Claude, not in checkpoint 39); the later passes listed under "Still waiting" below; the remaining backlog task set (about 97 tasks, not started)
- Working tree · Counts per lesson and per kind: `figure-tracker.md` (200 of 1796 visuals done, 1084 kit-drawn, 210 new look, 302 old look, after checkpoint 46)
- Lessons finished in this window · 2 (F2B Dynamic Structures, the F2C index)

## Still waiting (after checkpoint 50, 2026-12-16)

- **Released 2026-12-16.** Checkpoint 49: figures batch 7 in part (`cloud/batch-7.md`, rulings D1 to D7; 13 minor findings of its closing review left for a later pass, listed there) and Codex task 4 (`reports/codex-task-4-2026-12-16.md`). Checkpoint 50: 35 Codex figures in 11 lessons (`reports/codex-figures-review-2026-12-16.md`). Checkpoint 51: 62 Codex figures in 16 lessons (`reports/codex-figures-review-2-2026-12-16.md`).
- **Waiting.** F2D index `figure@2749` (stuck on G2: nine aria-hidden SVGs); E-SOC-1 (blocked by a screenshot timeout); batch 7's four deferred components; `figures/interactivecode-2026-12-16` (re-gate locally); kit requests from batch 7 (BlockDiagram phone layout, PredictionPrompt option overflow, CycleWaveform labels under 11 px).

## Still waiting (after checkpoint 48)

- **Figures batch 6 (checkpoints 44 to 46, closed).** Every component is live: `LoopTracer`, `DeferredReportVisualizer`, `SelfCheckBenchLab`, `RunEndingExplorer` with the shared `SchedulerLoopView`, and `TimescaleLab` (20 embeds), with the follow-up rulings U2, U3, U4, U7, U8 and U9 (checkpoint 46; `cloud/batch-6.md`, "The follow-up, carried out"). U1 (scroll `TimescaleLab`'s focal lane into view at phone width, inside its own scroller, never the page), W21 (checkpoint 47 for the prediction step; checkpoint 48 for the kit transport, whose disabled button now hands focus to its scrubber, or to Next after Reset), W22 and W23 are fixed in checkpoint 48 (Antigravity backlog lane, reviewed in Chromium). Also fixed there: the scheduler loop's "Jump to the next time slot" button now hands focus to the loop scrubber. Kit requests from batch 6: `MutationMatrix` (literal colours, no prop to mark a column, faint dashed cells on a plate, W13), the `SegmentedControl` gap, a rose line and a selected-suspect tone in the code-screen token set (W16, C8), and for `ForkJoinVisualizer.tsx` an opaque base for `ProcessLanes` and `ThreadTable` and a lane focal hook.
- **`InteractiveCode`, held on `figures/batch-4`.** Its gate findings were Monaco's own rows (the same on the live site). Checkpoint 47 changes the gate: Monaco's editor is a code screen for G11, G12 and G14, and G5 skips Monaco rows past the editor's edge or under its sticky header; the live F4B embed passes every gate with it. Next: take the component onto a branch from checkpoint 47, capture the gate base there (the older F4B base files may hold Monaco minimap crops), gate the seven embeds, release. Minor findings B2 to B35 of batch 4b are listed in `cloud/batch-4b.md`.
- **Figures batch 5 (released in checkpoint 43).** Eight interactives and the shared `WaitForGraph`, 29 embeds; `RegionTraceExercise` now has its own restyle. Rulings R1 to R14 and the lead's answers are in `cloud/batch-5.md` ("Closing stage" and "Lead's decision on the release"). Minor findings left: V7 remainder, C2, C3, C8, C9, C10, and the pre-existing keyboard and target-size findings V12 to V15, all fixed (V13 in checkpoint 47; V12, V14 and V15 in checkpoint 48). Two nits from the checkpoint 48 review stay open: Safari does not focus a button on a mouse click, so `MailboxSemaphoreGame`'s focus hook also moves focus after a mouse click there; `SubroutineLab`'s corrected-log `pre` is a tab stop even when it does not scroll.
- **Gate change, one task (from batches 4b and 5).** Monaco's part is done in checkpoint 47 and G5's in checkpoint 48: samples are clipped to the visible box of scrolling or clipping ancestors (an absolutely positioned box only at or above its containing block); the live `TimescaleLab@1151`, `@1975` and `SubroutineLab@604` pass G5 with it. Left: G14: leave out a drawing that is unchanged since the base when the figure's own parts changed (settles the kit `StepWaveform`, `BlockDiagram` and the released `ProcessLanes` and `RegionLadder` cases ruled in batches 4b and 5).
- **Antigravity lanes (2026-12-15).** Released in checkpoint 48: six backlog tasks (W21 kit transport, V12, V14, V15, W22, W23, U1, the G5 part of the gate change) and two hand-drawn figures, I-UVM-3B index figure@314 (a wide and a phone drawing, one shown at each width) and layered-sequences svg@1166 (one nit: in dark mode every box has a bright amber outline, so the focal `xlate` stands out less than in light mode). Not run yet, both stopped at the 50% Gemini line: the G14 kit task and `TASKS.md` row 12 (`agy-backlog-tasks-2026-12-15.json`), and the other hand-drawn lessons in `agy-figures-tasks-2026-12-15.json`. Notes: `docs/curriculum-quality/workflows/agy-backlog-2026-12-15.md`.
- **Kit pass, one task (requests from batches 4, 4b and 5).** `ValueChip`'s literal cyan triangle (V11, V26), `OutcomeGroups`' time stamps under 4.5:1 (V16), literal colours in `PredictionPrompt` and `CodeTrace`, and the old look of `StepWaveform`, `SegmentedControl`, `PlaybackControls`, `ReorderList` and the frame's fidelity badge. One look for every control (C5: secondary buttons drawn as figure objects). A code-screen token set for the tones on the dark code screen (V28).
- **Figures batch 4 (released in checkpoints 41 and 42).** Nine of its ten components are live; the minor review findings are listed in `cloud/batch-4.md` and `cloud/batch-4b.md`, "Independent review".
- **Old-look visuals left for later passes.** The traffic-light `FsmEdgeStepper` in the F2C flow-control sub-lesson; `EventRegionGame`'s sorter mode in F3B; the fixed/open cards figure in F3B (`figure@785`) and the rules cards figure in F3C (`figure@1131`); the interactives and kit figures of F3A, F3B, F3C, F4B and F4C.
- **Gate rulings on the re-gate of 2026-12-08 (lead, 2026-12-08).** Each is written in the report it belongs to: the type error (G9) and the 13 missed process-view embeds in `reports/F2C_Procedural_Code_and_Flow_Control.md`; `VIPReuseVisualizer` and `CoverageCrossExplorerVisualizer@931` in `cloud/batch-1.md`; the F3A `always @*` description in `cloud/batch-3.md`. The ruling on the eight kit diagrams of KIT-REQUESTS-17 to 22 and 24 is no longer needed: since checkpoint 40, G2 leaves numeric layout props out of the compared words, and those lessons compare equal.
- **Follow-ups from the re-gate, still open:**
  - The capture tool's shot of an element taller than the viewport gives tiled frames and blocks a long page for about 25 s.
  - The gate's word collector should skip subtrees that are not rendered (`display: none`). The stored bases hold rendered words, so the bases of the lessons it touches must be captured again in the same change.
  - A G1 exception for the two `EventRegionGame` quiz embeds in F3B when that lesson gets a whole-lesson gate.
  - Kit text under 11 px at desktop width (a kit-wide decision).
  - Heights: `InterviewQuestionPlayground` on the I-SV-3B index at phone width is 27 px shorter than reserved.
- **Closed in checkpoint 40 (2026-12-09):** G2 no longer counts `gapX`, `gapY`, `cellWidth`, `cellHeight`, `cycleWidth` and `columnWidth` of kit diagrams as prose when their value is a number; the gate's KNOWN line names the figure and line of a G1 entry; the heights tool exits at once when a `--lessons` path matches no lesson; the Codex commit `edc57d3a` was reviewed by Claude and adopted (its `VIPReuseVisualizer` part dropped, because that file had changed); the kit focal parts of the 91 Tier 2 to Tier 4 lessons (`reports/kit-focus-2026-12-09.md`).
- **Kit note from the focal-parts pass (2026-12-09).** `focus` on a node that carries a state is drawn as the state, not as a focal part (`BlockDiagram.tsx`, by rule 1 of `DESIGN.md` section 14). 12 of the 26 attributes set in checkpoint 40 are of that kind and change nothing on the page (`reports/kit-focus-2026-12-09.md`). Open question for the kit: should `scripts/check-mdx.mjs` say so when a focus names a node in a state?
- **`TASKS.md` rows checked on 2026-12-09 and not done:** 7 (no released baseline for Operators and Expressions), 12 (the three flashcard files of removed modules still exist; nothing in `src`, `scripts` or `tests` names them), 15 (the F1B tablet height, at the next F1B unfreeze), 16 (the stream-agent lab step is not built).

Checkpoint 32 is in `origin/curriculum-quality-program` at `669f7d7b`.

## Reviewer's verdict (2026-11-21)

The gate tooling and these planning files are released to `main` with this commit. No lesson and no site code
changed, so nothing a learner sees is different. No lesson was finished in this round.

- **Checked.** The diff since checkpoint 32 touches only `docs/planning`, `scripts/figure-gates*` and
  `tests/scripts`. The exceptions file is unchanged. `--write-released-baseline` works for the five frozen
  lessons only. The 3:1 state threshold is unchanged. The gate's 12 unit tests pass and every script parses.
- **Not checked.** The gate's logic was not read line by line, and no gate run was repeated.
- **"Look at these first".** The crops of the cost graph (@265) and `OperatorExplorer` (@984) at 390 light were
  inspected. Both selected controls read as selected: a tinted fill, a coloured border and heavier text, and the
  cost graph adds the ▶ mark. G15 compares fill with fill only. These are not faults and stay in the baseline.
  The methodologies diagram (@532) uses the same chip as the cost graph and was not viewed.
- **Gate note for later.** G15 should accept a border in another colour together with a glyph or a heavier
  weight as a state cue. Do not change it now.
- **One thing seen in the crop.** In `OperatorExplorer` at 390 wide, the sentence above the §20.9 table runs past
  the right edge of the card. Check in the Operators and Expressions lesson that it wraps or scrolls.
- **Local paths.** The ten gate reports held this machine's folder paths. They are replaced by `<repo>` and
  `node`, and the gate now writes reports that way.
- **G9 timeouts.** The two tests pass alone and in CI. Run G9 with nothing else running on the machine.

Next, in this order: the Core Data Types baseline; Operators and Expressions visuals 21 to 28 from the saved
patch; then `F2B` onward as in the brief.

**Update, 2026-11-23.** Operators and Expressions is released (checkpoint 33, `c13a9c71`). The three G1 causes
are fixed: `StreamPackLab` has the standard `fig-panel` frame; `DecisionLab` no longer wraps its frame (its test
id moved to an optional `testId` on `VisualFrame`, which changes nothing for other visuals); and the figure at
line 695 renders the words its source has. Carried forward, not fixed in this lesson: visual 11 (the signedness
decision diagram) is cut off at 390 and visual 28 (the short-circuit sequence diagram) is unchanged, both
kit-drawn; the "Add parentheses" button label differs from the prose "Rewrite as meant" (a text decision).
Three lessons for the loop. Run one full lesson gate before the review, because G1 never runs with `--only`.
When the machine is short of memory, G10 (a hydration warning from a disclosure the gate opens early), G15 (one
selected-chip reading) and G16 (samples on elements taller than the viewport) report findings that are not in
the drawing; rerun at normal load before treating one as real. (Since batch 13 the gate waits for hydration before
it opens a disclosure, so G10 shows that warning only after a `NOTE hydration` line.) And a fix made for a review finding can undo
what a gate requires, so the gate must run again after the fixes, in full.

**Update, 2026-11-22, evening.** Operators and Expressions is not released yet. State of `figures/operators`
at `d7f48c1d`: 28 visuals drawn; five reviewers found 19 faults, 16 minor items and 8 kit notes; 36 findings
were sent to fixers and all are fixed and independently checked except three that a rule blocks (a button label
that differs from the prose, also on the live page; and two kit-drawn figures, visual 11 cut off at 390 and
visual 28 unchanged, which wait for the kit step). The full gate passes 16 of 17. G1 fails on five visuals, for
three mechanical reasons that no `--only` run can see, because G1 runs only in a full lesson run:
`DecisionLab` has a class-less wrapper between its slot and `section.fig-panel`; `StreamPackLab` has no
`fig-panel` on its outer section; and the figure at line 695 reads as stale because its rendered words no longer
match the source after a `tspan` edit. The released Verification Mindset lesson passes with 0 new. One visible
change reaches released lessons: the pressed preset chip in `OperatorExplorer` is a solid cyan fill in light
theme, which clears the 1.97:1 finding. Lesson for the loop: run one full lesson gate before the review, not
only `--only` runs.

**Update, 2026-11-22.** The Core Data Types baseline is recorded (see the table below). Claude has taken
Operators and Expressions and, after it, `F2B` index, `F2C` index and `F2C` flow-control, in that order. Codex
works from the end of Tier 1 upward (section 8 of its brief).

## Ready for review

The Addendum 3 gate corrections start at `66fe2d08`. All five released visual baselines are recorded; the Core Data Types one was added on 2026-11-22. The F1A scratch proof reported exactly one new finding, a clipped label at 390 px in light mode.

The Operators and Expressions patch is available for an interim review in `test-results/design-previews/codex/F2A_Core_Data_Types--operators-and-expressions/wip/task-2-operators-and-expressions.patch`. The same folder has `task-2-report-draft.md`, `task-2-baselines/` and `task-2-gate-logs/`. The adjacent before and after folders contain the captures. The full lesson gate and commit remain pending. The conditional operator is the next visual.

## Found in released lessons

Each baseline comes from one full run with the calibrated gate. F1A is the approved reference. G3 and the G14 pixel comparison are skipped for F1A because it has no comparable historical capture. The G14 depth and focal declarations were still checked.

| Released lesson | Gate result | Baseline |
| --- | --- | --- |
| F1A The Cost of Bugs | PASS (25 baseline, 0 new) for visual findings. G9 failed in the capture run. | [Findings](reports/F1A_The_Cost_of_Bugs.released-baseline.json) |
| F1B The Verification Mindset | PASS (21 baseline, 0 new) | [Findings](reports/F1B_The_Verification_Mindset.released-baseline.json) |
| F1C Why SystemVerilog | PASS (8 baseline, 0 new) | [Findings](reports/F1C_Why_SystemVerilog.released-baseline.json) |
| F2A Core Data Types | PASS (27 baseline, 0 new); G9 passed | [Findings](reports/F2A_Core_Data_Types.released-baseline.json) |
| F2A Operators and Expressions | PASS, 17 of 17 gates (released 2026-11-23) | [Report](reports/F2A_Core_Data_Types--operators-and-expressions.md) |
| F2A Structs, Unions, and Enums | PASS (6 baseline, 0 new) for visual findings. G9 failed in the capture run. | [Findings](reports/F2A_Core_Data_Types--structs-unions-enums.released-baseline.json) |

### Look at these first

#### F1A The Cost of Bugs

| Gate | Visual | Setting | Finding | Crop |
| --- | --- | --- | --- | --- |
| G15 | InteractiveCostOfBugGraph@265 | 390 light | ▶ RTL simulation · 2.45:1 against an inactive sibling | [After reveal](../../../test-results/design-previews/codex/released/F1A_The_Cost_of_Bugs/265-390-light-revealed.png) |

#### F1B The Verification Mindset

| Gate | Visual | Setting | Finding | Crop |
| --- | --- | --- | --- | --- |
| G15 | VerificationMethodologiesDiagram@532 | 390 light | ▶ Formal property verification · 2.45:1 against an inactive sibling | [After reveal](../../../test-results/design-previews/codex/released/F1B_The_Verification_Mindset/532-390-light-revealed.png) |
| G15 | OperatorExplorer@984 | 390 light | 0100 (legal one-hot) · 1.97:1 against an inactive sibling | [After reveal](../../../test-results/design-previews/codex/released/F1B_The_Verification_Mindset/984-390-light-revealed.png) |
| G15 | OperatorExplorer@984 | 768 light | 0100 (legal one-hot) · 1.97:1 against an inactive sibling | [After reveal](../../../test-results/design-previews/codex/released/F1B_The_Verification_Mindset/984-768-light-revealed.png) |

### Then check legend and drawing declarations

#### F1A The Cost of Bugs

| Gate | Visual | Setting | Finding | Crop |
| --- | --- | --- | --- | --- |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 768 light | 149,24,112 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1280 light | 149,24,112 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1440 light | 149,24,112 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 768 light | 161,43,130 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1280 light | 161,43,130 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1440 light | 161,43,130 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 768 light | 171,63,146 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1280 light | 171,63,146 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1440 light | 171,63,146 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 768 dark | 173,103,159 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1280 dark | 173,103,159 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1440 dark | 173,103,159 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 768 light | 174,91,158 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1280 light | 174,91,158 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1440 light | 174,91,158 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 768 dark | 198,108,177 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1280 dark | 198,108,177 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1440 dark | 198,108,177 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 768 dark | 223,119,195 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1280 dark | 223,119,195 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1440 dark | 223,119,195 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 768 dark | 241,131,208 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1280 dark | 241,131,208 / none · meaningful mark has no matching swatch or direct label | — |
| G13 | The DV career ladder: four rungs and what each one owns@905 | 1440 dark | 241,131,208 / none · meaningful mark has no matching swatch or direct label | — |

#### F1B The Verification Mindset

| Gate | Visual | Setting | Finding | Crop |
| --- | --- | --- | --- | --- |
| G14 | CounterBenchLab@249 | 1440 dark | first drawing pixels · 0.00% changed (floor 5.5%) | — |
| G14 | CounterBenchLab@249 | 1440 light | first drawing pixels · 0.00% changed (floor 5.5%) | — |
| G14 | VerificationMethodsExplorer@528 | 1440 dark | design declaration · missing a stage with depth | — |
| G14 | VerificationMethodsExplorer@528 | 1440 light | design declaration · missing a stage with depth | — |
| G14 | CounterBenchLab@606 | 1440 dark | design declaration · missing a stage with depth | — |
| G14 | CounterBenchLab@606 | 1440 light | design declaration · missing a stage with depth | — |
| G14 | Expected coverage against the number of random samples, for 16 common bins and one rare bin@664 | 1440 dark | design declaration · missing a stage with depth | — |
| G14 | Expected coverage against the number of random samples, for 16 common bins and one rare bin@664 | 1440 light | design declaration · missing a stage with depth | — |
| G14 | ClosureBudgetLab@712 | 1440 dark | design declaration · missing a declared focal part or a report reason | — |
| G14 | ClosureBudgetLab@712 | 1440 light | design declaration · missing a declared focal part or a report reason | — |
| G14 | ScenarioSorter@754 | 1440 dark | design declaration · missing a declared focal part or a report reason | — |
| G14 | ScenarioSorter@754 | 1440 light | design declaration · missing a declared focal part or a report reason | — |
| G14 | OperatorExplorer@984 | 1440 dark | design declaration · missing a declared focal part or a report reason | — |
| G14 | OperatorExplorer@984 | 1440 light | design declaration · missing a declared focal part or a report reason | — |
| G14 | VerificationMethodsExplorer@1013 | 1440 dark | design declaration · missing a stage with depth | — |
| G14 | VerificationMethodsExplorer@1013 | 1440 light | design declaration · missing a stage with depth | — |
| G14 | CounterBenchLab@1033 | 1440 dark | first drawing pixels · 0.06% changed (floor 5.5%) | — |
| G14 | CounterBenchLab@1033 | 1440 light | first drawing pixels · 2.78% changed (floor 5.5%) | — |

#### F1C Why SystemVerilog

| Gate | Visual | Setting | Finding | Crop |
| --- | --- | --- | --- | --- |
| G14 | VerilogVsSystemVerilog@268 | 1440 dark | design declaration · missing a declared focal part or a report reason | — |
| G14 | VerilogVsSystemVerilog@268 | 1440 light | design declaration · missing a declared focal part or a report reason | — |
| G14 | uvm_pkg, the UVM library whose API IEEE 1800.2-2020 defines, sits on top of IEEE 1800-2023 SystemVerilog. The SystemVerilog box contains a design half, a verification half and the whole Verilog base, IEEE 1364-2005, merged in 2009.@379 | 1440 dark | design declaration · missing a declared focal part or a report reason | — |
| G14 | uvm_pkg, the UVM library whose API IEEE 1800.2-2020 defines, sits on top of IEEE 1800-2023 SystemVerilog. The SystemVerilog box contains a design half, a verification half and the whole Verilog base, IEEE 1364-2005, merged in 2009.@379 | 1440 light | design declaration · missing a declared focal part or a report reason | — |
| G14 | ProceduralBlocksSimulator@608 | 1440 dark | design declaration · missing a stage with depth | — |
| G14 | ProceduralBlocksSimulator@608 | 1440 light | design declaration · missing a stage with depth | — |
| G14 | ProceduralBlocksSimulator@608 | 1440 dark | first drawing pixels · 0.41% changed (floor 5.5%) | — |
| G14 | ProceduralBlocksSimulator@608 | 1440 light | first drawing pixels · 0.12% changed (floor 5.5%) | — |

#### F2A Structs, Unions, and Enums

| Gate | Visual | Setting | Finding | Crop |
| --- | --- | --- | --- | --- |
| G14 | A packed struct is one vector; an unpacked struct is separate members@241 | 1440 dark | design declaration · missing a declared focal part or a report reason | — |
| G14 | A packed struct is one vector; an unpacked struct is separate members@241 | 1440 light | design declaration · missing a declared focal part or a report reason | — |
| G14 | cmd_t layout: op in bits 31 to 28, addr in 27 to 16, data in 15 to 0@406 | 1440 dark | design declaration · missing a declared focal part or a report reason | — |
| G14 | cmd_t layout: op in bits 31 to 28, addr in 27 to 16, data in 15 to 0@406 | 1440 light | design declaration · missing a declared focal part or a report reason | — |
| G14 | cmd_u: three names for the same 32 bits; word_u: members right-justified@567 | 1440 dark | design declaration · missing a declared focal part or a report reason | — |
| G14 | cmd_u: three names for the same 32 bits; word_u: members right-justified@567 | 1440 light | design declaration · missing a declared focal part or a report reason | — |

### Kit observations

| Released lesson | Count |
| --- | ---: |
| F1A The Cost of Bugs | 265 |
| F1B The Verification Mindset | 532 |
| F1C Why SystemVerilog | 654 |
| F2A Structs, Unions, and Enums | 528 |
| F2A Core Data Types | 796 |

The Core Data Types baseline holds 27 findings and none of the "look at these first" kind (no G15): eight G12 rows
on the bit strips of the five width-and-sign steps (@759, a label meets a painted mark), 18 G14 declaration rows
across nine visuals, and one G16 row on the anatomy of two declarations (@24). The rows are in the baseline file.

## Kit requests

The released lesson reports retain the kit requests. The full gate reports in the local released evidence folders include the current per-visual kit readings.

**Done 2026-12-03 (kit fixes, checkpoint 36).** Six kit items, with the rules in `DESIGN.md` sections 13 and 14:

- Light panels: the stage field reaches 1.75 times as far in light; dark is unchanged.
- Timing bands: the info band is drawn with tokens, its outline at 80%; marker short labels clear the band's top
  outline; a band's side outline leaves a gap where it crosses a bus value's text.
- Cost chart: labels 11.5 px at every width; the selected ▼ on its own line over its bar.
- Bit strips: neutral segments, the sign bit an inset neutral ring plus S, marks at 11 px (`visual-language.md`
  section 2).
- Phones: below 640 px kit diagrams keep 11 px text and scroll, with a hint line and an edge fade.
- Block diagrams: text fits its part, edge labels leave borders and lines, container name bands rise, and a
  `container-overlap` warning.

No gate rule changed. In Operators and Expressions, the signedness decision diagram ("Is this expression signed?")
now keeps 11 px text at 390 and scrolls with the cue; its answer column starts off-screen, which is the recorded
cost of the phone layout.

**Gates on the fixed build, 2026-12-03.** The five frozen lessons pass with 0 new findings: F1A (24 baseline; G3
skipped as documented), F1B (18), F1C (8), F2A index (27; the first try gave one false G15 row on
`NetResolutionSimulator` while the machine was loaded, the second passed) and F2A structs (6). Operators and
Expressions is gated strictly against `11cc5cc6` and passes 15 of 17. G2 reports the one wording change released
in checkpoint 35, and G16 reports ramp rows on `SignednessVisualizer` that differ from run to run. Both fail the
same way on the code that was live before the kit fixes, so neither comes from the kit. The lesson needs a new
base or a released baseline before its gate can pass again (tooling; no gate rule was changed here). Three
things changed so that the gates pass. Light `--fig-cyan` went from 34% to 33.5% lightness (`DESIGN.md` section
13), after the wider light field took an `OperatorExplorer` cell outline to 2.98:1. The acknowledged cost-bar-rtl
value at 390 dark went up to 2.72:1 and was acknowledged again at that value. The unchanged "tape-out" label in
`ShiftLeftTimeline` got two exception rows, because it is now measured at a different sub-pixel position. 22
exception rows for the old cost chart were no longer used and were removed.

**Kit notes from the checkpoint 39 review (2026-12-07).** Listed here once; the three report sections point here.
Not faults of the lessons; they go to the kit backlog.

- F1.3 (F2C visual 5): kit timing figure: the lost-stage × sits above the clock, not on the row the caption names; tick labels 10 px on a phone.
- F1.4 (F2C visual 4 and every process view): `ValueChip` draws an `int` holding 0 or 1 as a bit.
- F2.2 (F2C visuals 18, 26 and the waveform in 19): kit timing waveform: phone labels under 11 px, crowded state labels.
- F2.3 (F2C visual 14): the kit tree cannot raise the caption's focal part among parts in a state.
- F2.4 (F2C visual 20): kit sequence diagram: faint amber call lines in light mode, labels cut on a phone.
- F3.4 (F2C visual 18 and the waveform in 19, `CycleWaveform`): at 390 bus labels clipped, text under 11 px, faint grid.
- F4.5 (`ConstraintSolverExplorer`, `ConstraintSolverHeatmapVisualizer`): the prediction card is still in literal palette colours.
- F6.2 (`AnalysisBroadcastVisualizer` call trace, @407 and @473): still the kit's block diagram; about 6 px text and cut off on a phone.
- F10.4 (`AnalysisBroadcastVisualizer`, `VIPReuseVisualizer`, F2C visuals 14 and 15): resting kit parts drawn at full role strength.
- F10.5 (every interactive with a prediction): the prediction card's frame wraps the revealed drawing, a box inside a box.

**Open after the kit fixes.** One line each:

- 28 figures still have an edge label across a container border; fixing them needs a lesson edit (the Codex lesson
  work owns lessons). None is in a lesson released in the new look. Look first at F2D tasks-functions. List:
  `tests/lib/diagram-kit-known-issues.json` (`label-on-border`).
- I-UVM-3C "The second bench": older faults remain: the port labels "ap" and "item_export" overlap, and the cov
  sublabel lines overlap. [Picture](../../../test-results/design-previews/kit-fixes/checks/blk-iuvm3c-second-bench-1440-light.png)
- F2E "The self-checking loop": "predict" moved below the REF chip and no longer sits level with "DUT" beside it
  (BS-1; not released in the new look). [Picture](../../../test-results/design-previews/kit-fixes/block-subtitle/pairs/f2e-selfcheck-loop-1280-light.png)
- `StreamPackLab`: segment names sit closer to the next row than to their own bits (BIT-2). [Picture](../../../test-results/design-previews/kit-fixes/bitstrip/pairs/T5-F2Aops-streampack-390-light.png)
- Bit strips in light: the changed ring and the sign ring look alike; only the glyph tells them apart (BIT-3). [Picture](../../../test-results/design-previews/kit-fixes/bitstrip/pairs/T4-F2Asue-union-run-1440-light.png)
- The phone edge fade is painted in the card colour, not the panel's tinted field: a faint lighter column in light, a
  darker one in dark. [Picture](../../../test-results/design-previews/kit-fixes/checks/cue-f1a-two-loops-390-dark-first-screen.png)
- The CSS condition that decides whether the phone cue shows copies the `.fig-stage` side padding from `globals.css`
  (`--kit-stage-px` in `BlockDiagram.tsx`), and no test ties the two together.
- The `KIT_TEXT` guard test pins the `text-[Npx]` literals in source order (review note F6;
  `tests/lib/diagram-layout.test.ts`).
- Tooling: the figure gate reports false G10, G15 and G16 findings when the machine is loaded (see the 2026-11-23
  update above). The G10 hydration warning is fixed in batch 13; G15 and G16 are not.
- Tooling: the capture scripts should hide the sticky "On this page" bar, which covers some captures. [Picture](../../../test-results/design-previews/kit-fixes/block-subtitle/pairs/f2a-sue-bus-pkg-390-dark.png)

**Kit requests from figures batch 13 (2026-12-24, `TASKS.md` row 18).** Left as requests; batch 13 edited no kit
drawing part for them. The record is `cloud/batch-13.md`.

- **Done 2026-12-25 (kit floor by frame width):** the floor goes by the frame the drawing sits in (under 606 px, a
  container query), and timing axis numbers are 11 px. The request was: Recap cards: 28 kit-drawn recap pictures show text under 11 px from a 640 px viewport up to desktop widths: 25
  `BlockDiagram` (6.2 to 9.5 px at 1280), 1 `SequenceDiagram` (I-UVM-3B interrupt-handling @1123, 6.24 px) and 2
  timing diagrams (B-APB-1 @623 and E-PYUVM-1 @545, 10 px at every width). The kit's phone floor goes by the viewport
  (under 640 px) and not by the width of the frame the drawing sits in, so in a 279 px recap picture at 1280 the
  drawing is scaled down instead of keeping 11 px and scrolling. Request: the floor goes by the container's width,
  and timing diagram text is 11 px. List: `reports/recap-text-sweep-2026-12-24.md`. The 40 hand-drawn pictures on
  that list are fixed in batch 13 (the card's two-column minimum raised from 280 to 318 px, and three pictures
  redrawn with larger text).
- Kit block diagrams inside interactives at 390: `AnalysisBroadcastVisualizer` 5.1 px (F6.2 above) and
  `FileReadCursorVisualizer` `bench` 7.0 px after the reveal, `MultiAgentCoordinationVisualizer` 6.8 px in the default
  state. Request: a kit diagram inside an interactive keeps the 11 px floor as well.
- Kit waveform text 9 to 10.5 px at 390 after the reveal in `SelfCheckBenchLab`, `CovergroupBuilder` `sampling`,
  `AxiChannelHandshakeVisualizer`, `AxiIdOrderingVisualizer`, `TimeSlotTraceVisualizer`, `RaceConditionDebugger` and
  `FsmEdgeStepper`; in the sampling lab of `SvaSequenceWaveformVisualizer` (F3B @744) the axis numbers are 10 px and
  the "q≠" note 9 px. Since 2026-12-25 the axis numbers and the bus values are 11 px (a value too wide for its
  cell is condensed to it, by at most 4.5%). Marker short labels (9 px) are still open.
- `<details>` in kit frames (`FidelityBadge.tsx:24`, `SequenceDiagram.tsx:285`): React's dev build warns when one is
  opened before the page has hydrated. The gate now waits for hydration, so G10 no longer reports it; the kit could
  also carry `suppressHydrationWarning` on the two elements.
- The segmented control of the sampling lab ("q before edge 0") keeps the kit's cyan selected look next to a neutral
  figure; a neutral selected tone would match.
- `FsmEdgeStepper`: its prediction button could be the kit's prediction part (a tidy-up, not a fault).
- Still open from earlier batches: a wider gap for one column (E-EMU-1), a neutral `CycleWaveform` highlight tone,
  `BlockDiagram` `focusId` for a container part, a `fig-generic` tone for marks on a code screen.

## Needs a reviewer decision

The released lesson records supply the focal declarations where available. The entries below identify the visuals for which the gate needs a design decision.

### F1B The Verification Mindset

- Reading same-edge and next-edge implication, disable iff and cover on the counter @130 · No focal part named in the released lesson records.
- The load-priority bug: ld and en together at count 7 @267 · No focal part named in the released lesson records.
- ClosureBudgetLab @712 · No focal part named in the released lesson records.
- ScenarioSorter @754 · No focal part named in the released lesson records.
- CounterBenchLab @949 · No drawing isolated in the default state or after the first reveal. [dark](../../../test-results/design-previews/codex/released/F1B_The_Verification_Mindset/949-1440-dark-revealed.png), [light](../../../test-results/design-previews/codex/released/F1B_The_Verification_Mindset/949-1440-light-revealed.png)
- OperatorExplorer @984 · No focal part named in the released lesson records.

### F1C Why SystemVerilog

- VerilogVsSystemVerilog @268 · No focal part named in the released lesson records.
- uvm_pkg, the UVM library whose API IEEE 1800.2-2020 defines, sits on top of IEEE 1800-2023 SystemVerilog. The SystemVerilog box contains a design half, a verification half and the whole Verilog base, IEEE 1364-2005, merged in 2009. @379 · No focal part named in the released lesson records.
- Nested begin_keywords pairs across a file boundary @545 · No focal part named in the released lesson records.
- KeywordSetExplorer @592 · No drawing isolated in the default state or after the first reveal. [dark](../../../test-results/design-previews/codex/released/F1C_Why_SystemVerilog/592-1440-dark-revealed.png), [light](../../../test-results/design-previews/codex/released/F1C_Why_SystemVerilog/592-1440-light-revealed.png)

### F2A Structs, Unions, and Enums

- A packed struct is one vector; an unpacked struct is separate members @241 · No focal part named in the released lesson records.
- cmd_t layout: op in bits 31 to 28, addr in 27 to 16, data in 15 to 0 @406 · No focal part named in the released lesson records.
- cmd_u: three names for the same 32 bits; word_u: members right-justified @567 · No focal part named in the released lesson records.
- An unreset state variable with two base types @767 · No focal part named in the released lesson records.
- Putting a number into an enum: choose by where the value comes from @992 · No focal part named in the released lesson records.
- PackedLayoutExplorer @1090 · No drawing isolated in the default state or after the first reveal. [dark](../../../test-results/design-previews/codex/released/F2A_Core_Data_Types--structs-unions-enums/1090-1440-dark-revealed.png), [light](../../../test-results/design-previews/codex/released/F2A_Core_Data_Types--structs-unions-enums/1090-1440-light-revealed.png)
- Is x = y legal? Three questions, asked in order @1363 · No focal part named in the released lesson records.
- PackedLayoutExplorer @1491 · No drawing isolated in the default state or after the first reveal. [dark](../../../test-results/design-previews/codex/released/F2A_Core_Data_Types--structs-unions-enums/1491-1440-dark-revealed.png), [light](../../../test-results/design-previews/codex/released/F2A_Core_Data_Types--structs-unions-enums/1491-1440-light-revealed.png)

## Gate notes

The released baseline files record finding identities. Future reports surface added findings and print cleared entries without updating those files.

- F1A's expert-index test and the Structs run's root-metadata test timed out on their serial retries. G9 remains failed for those runs. Their complete visual readings are recorded separately from G9.
- The F1A scratch run failed with exactly one `NEW` line. The added SVG clip cut `timing reveal?` at 390 px in light mode. [Mutation proof](../../../test-results/design-previews/codex/released/F1A_The_Cost_of_Bugs/mutation-proof.log)
- The Core Data Types baseline was recorded on 2026-11-22 with `node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2A_Core_Data_Types/index.mdx --base f671ae67 --write-released-baseline`. All seventeen gates passed, G9 included (tsc, 36 test files, ESLint).

## Finished lessons

Task B has reached 20 focused passes in Operators and Expressions. The [run log](CODEX-RUN-LOG.md) contains the resume commands and the full acceptance command.
