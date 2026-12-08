# F2C: Procedural Code and Flow Control (index page)

Lesson file: `content/curriculum/T1_Foundational/F2C_Procedural_Code_and_Flow_Control/index.mdx`. Route: `/curriculum/T1_Foundational/F2C_Procedural_Code_and_Flow_Control/index`.

## Status

Drawn. On 2026-12-07 the five jobs of this plan ran on branch `figures/f2c-index-draw`, cut from `figures/f2c-index` at `f233a78a` (the gate's base), one subagent per job. Each job was pushed when it was proven. The lead looked at every job's rendered result at 390 and 1440 in both themes and made six fixes of its own (figure 16, the intra timeline, the Moore diagram, the lane bars, the lanes' time axis, the events drill's frame). Nothing was pushed to `main` or `curriculum-quality-program`, and no pull request was opened.

- 26 visuals: 20 done (4 hand-drawn figures and 16 interactive embeds of 5 components), 6 kit-drawn and not redesigned, none stuck.
- `--only` gates: 26 of 26 end in PASS (first table of "Results").
- Full lesson gate on the final code: `FAIL — 2 of 17 gates failed`. G1: the game's opening view holds no drawing and reads as old to the look survey. G10: a hydration warning that the gate's own order of events raises, there before the redraw. Both are under "The full lesson gate"; the other 15 gates pass.
- `scripts/check-mdx.mjs --render` on the lesson: 0 errors, 0 warnings; the render pass (`tests/curriculum/mdx-render-smoke.test.tsx`) passes, 2 of 2 tests. The full gate's G4 repeated it on the final code.
- Heights: on this page all 19 lazy interactives render at their reserved height at the three measured widths, except the stepper on a phone (2429 reserved, 2431 rendered, +2 px; the limit is 4). On the 15 other routes that embed a changed component, the 28 instances of a changed component, or of a component that draws the shared process views, all render at their reserved height, and none of the 158 instances measured there differs from its height before any edit.
- Test expectations changed: none. Unit tests of the five components: 217 of 217 pass in eleven test files, on the final code: the seven files of the five components (`FsmEdgeStepper` 16, `EventRegionGame` 26 in two files, `TimingControlExplorer` 21, `ForkJoinVisualizer` 20, `ProceduralBlocksSimulator` 20, `procedural-blocks-data` 47) and the four of the components that draw the shared process views or read the reserved heights (`MailboxSemaphoreGame` 20, `IpcSmellClinic` 9, `RunEndingExplorer` 10, `lazy-mdx-heights` 28). No test file differs from the base commit.
- Not edited: the diagram kit, the gate scripts, any exceptions or released-baseline file, `TASKS.md`, the MDX of any other lesson, the reserved-heights file.
- For the reviewer: the list under "Needs a reviewer decision" (items 2 to 22 are new).

What this report now holds beyond the plan: "Results" (new), a note under "Lesson-file edits", the "After the redraw" line of every caption contract, the self-review checklist, kit requests 6 to 9 and reviewer decisions 2 to 22. Everything else is the plan as written; its line numbers are those of the file at `ce14c8f2`, and the current gate ids are in "Results".

**The plan's own status, as written on 2026-12-06 (kept for the record).** Plan only, written on 2026-12-06 on branch `figures/f2c-index` (cut from `ce14c8f2`). No lesson source and no component was edited for this plan; nothing was drawn, gated or measured. No browser, server, build, type check or test was run. Two parsers of the gate were run on their own, without a browser: its source inspection on the lesson file, which confirmed the 26 ids and their order (and the three question cards after them), and its report-line reader on this report, which read the five `no focal part:` lines for the right visuals. Every row of the checklist is pending.

- 26 visuals: 4 hand-drawn, 6 kit figures, 16 interactive embeds of 5 components.
- Look now: 14 old look, 6 new look already (the six `ProceduralBlocksSimulator` embeds), 6 kit-drawn.
- The 6 kit figures are kit-drawn. None takes a lesson edit: no `focus` applies, and every node and participant already has its role.
- 3 lesson-file edits are listed below, not applied. All three are focal declarations on hand-drawn figures.
- 5 jobs: 4 component jobs and 1 lesson-figures job.
- 1 item under "Needs a reviewer decision" (what colour a blocked process is). A default is given, so no job waits for it.

**What the plan was written from.** The lesson file, read whole. The five component sources and their sub-components, their git history, and the two commits that restyled the simulator for Why SystemVerilog (`f671ae67`, `669f7d7b`). `scripts/figure-gates.cjs` (header), `scripts/figure-gates/source.cjs` (whole), and the parts of `audit.cjs` and `browser.cjs` that form ids, read focal declarations, reveal an interactive and isolate a drawing. `CODEX-TASK-2-2026-11-20.md` sections 3, 4, 5, 7.3 and 8, `DESIGN.md` sections 13 and 14, `docs/visual-learning/visual-language.md`, `FIGURES-PLAN.md` ("No visual left behind"), `REVIEW-QUEUE.md` ("Kit requests"), the plan part of the Dynamic Structures report on `figures/dynamic-structures`, and the kit requests of the Operators and Expressions and Why SystemVerilog reports.

**What was not seen.** The "before" captures were still being taken while the plan was written: only the 390 px dark captures of the first eleven visuals existed, and no contact sheet. Seven captures were opened: visuals 1 (after the reveal), 2 (after "Run every order of the ready processes"), 3, 6, 7 (after lock-in), 9 (after "Start Challenge") and 11 (after the reveal). "Look now" for every other visual, and for light mode and the wider widths of all of them, comes from the source alone. Text sizes on a phone are calculated, not measured. What the gate will print for this lesson is read from its source, not from a run.

## Results

Written by the lead of the cloud run on 2026-12-07, from the five jobs' final messages, the gate's output and its own look at the rendered page. Captures, gate logs and height measurements are in the run's evidence folder, which is not committed.

### One line per visual

Each `--only` run measures eleven gates for that one visual (G2, G5, G6, G7, G11 to G17) against base `f233a78a`. The ids are those of the lesson file as it is now; the numbers 1 to 26 are the plan's.

| # | Gate id now | Status | Last line of its `--only` gate |
| --- | --- | --- | --- |
| 1 | `ProceduralBlocksSimulator@42` | done (the plan's "new look already": proved, and its lanes, region badge and code-line chips redrawn) | `PASS — every required gate passed` |
| 2 | `ProceduralBlocksSimulator@88` | done (the plan's "new look already": proved, and its lanes, region badge and code-line chips redrawn) | `PASS — every required gate passed` |
| 3 | `drawing@120` | done | `PASS — every required gate passed` |
| 4 | `ProceduralBlocksSimulator@198` | done (the plan's "new look already": proved, and its lanes, region badge and code-line chips redrawn) | `PASS — every required gate passed` |
| 5 | `timing@221` | kit-drawn, not redesigned | `PASS — every required gate passed` |
| 6 | `drawing@257` | done | `PASS — every required gate passed` |
| 7 | `TimingControlExplorer@327` | done | `PASS — every required gate passed` |
| 8 | `ProceduralBlocksSimulator@331` | done (the plan's "new look already": proved, and its lanes, region badge and code-line chips redrawn) | `PASS — every required gate passed` |
| 9 | `EventRegionGame@358` | done | `PASS — every required gate passed` |
| 10 | `ProceduralBlocksSimulator@384` | done (the plan's "new look already": proved, and its lanes, region badge and code-line chips redrawn) | `PASS — every required gate passed` |
| 11 | `ForkJoinVisualizer@421` | done | `PASS — every required gate passed` |
| 12 | `ForkJoinVisualizer@425` | done | `PASS — every required gate passed` |
| 13 | `ForkJoinVisualizer@457` | done | `PASS — every required gate passed` |
| 14 | `architecture@469` | kit-drawn, not redesigned | `PASS — every required gate passed` |
| 15 | `architecture@489` | kit-drawn, not redesigned | `PASS — every required gate passed` |
| 16 | `drawing@544` | done | `PASS — every required gate passed` |
| 17 | `drawing@591` | done | `PASS — every required gate passed` |
| 18 | `timing@681` | kit-drawn, not redesigned | `PASS — every required gate passed` |
| 19 | `FsmEdgeStepper@701` | done | `PASS — every required gate passed` |
| 20 | `sequence@864` | kit-drawn, not redesigned | `PASS — every required gate passed` |
| 21 | `ForkJoinVisualizer@927` | done | `PASS — every required gate passed` |
| 22 | `ProceduralBlocksSimulator@957` | done (the plan's "new look already": proved, and its lanes, region badge and code-line chips redrawn) | `PASS — every required gate passed` |
| 23 | `TimingControlExplorer@995` | done | `PASS — every required gate passed` |
| 24 | `ForkJoinVisualizer@1081` | done | `PASS — every required gate passed` |
| 25 | `TimingControlExplorer@1113` | done | `PASS — every required gate passed` |
| 26 | `timing@1115` | kit-drawn, not redesigned | `PASS — every required gate passed` |

### The full lesson gate and the MDX check

The full gate (no `--only`) measures 17 gates against base `f233a78a`. Its last line on the final code: `FAIL — 2 of 17 gates failed`.

| Gate | Result | The gate's line |
| --- | --- | --- |
| G1 | FAIL | 29 source instances, 29 rendered; 1 old — EventRegionGame @358 |
| G2 | PASS | 29 source instances, default and revealed interactive figure strings, 0 differences |
| G3 | PASS | 12 model/data dependencies, 0 changed; 0 capture discrepancies |
| G4 | PASS | render exit 0; Checked 1 file(s): 0 error(s), 0 warning(s). |
| G5 | PASS | 1484 texts (min 5.06:1), 972 marks (min 3.19:1), 0 below floor, 0 unmeasured |
| G6 | PASS | 0 phone text samples under 11 px |
| G7 | PASS | 0 new literal paints in lesson visuals and 6 changed component files |
| G8 | PASS | 384 embeds across 33 pages, 0 outside ±4 px, 0 missing/failed |
| G9 | PASS | tsc 0, Vitest 0 (23 files), ESLint 0/0 (16 files) |
| G10 | FAIL | 8 theme/width pairs, 4 page errors or overflows |
| G11 | PASS | 208 visual views checked, 0 findings |
| G12 | PASS | 208 visual views checked, 0 findings |
| G13 | PASS | 208 visual views checked, 0 findings |
| G14 | PASS | 52 visual views checked, 0 findings |
| G15 | PASS | 208 visual views checked, 0 findings |
| G16 | PASS | 208 visual views checked, 0 findings |
| G17 | PASS | 192 visual views checked, 0 findings |

It also printed 2 review lines (G14, the game: "No drawing isolated in the default state or after the first reveal", at 1440 in each theme, as the plan expected) and 278 kit notes on kit-drawn parts (visuals 5, 14, 15, 18, 20 and 26, and the waveform inside the stepper). A kit note fails nothing.

The gate ran twice. The `--only` runs measure eleven of the 17 gates and leave out G1, G3, G4, G8, G9 and G10, so no job had seen those six. The first run ended `FAIL — 2 of 17 gates failed`: G1 with four embeds read as old (TimingControlExplorer @327, EventRegionGame @358, TimingControlExplorer @995, TimingControlExplorer @1113), and G10. The lead fixed three of the four, and the table above is the second run, on the final code.

**G1, the look survey.**

- The three `TimingControlExplorer` embeds, fixed in lead commit `8badc431`. The component wrapped its frame in a plain `div` that held the test id, and the survey looks for the panel on the embed's outer element. The frame now takes the test id through the kit's `testId` prop and the wrapper is gone. Captured with and without the wrapper at 390, 768 and 1440 in both themes, the three embeds here and the Simulation Semantics embed are the same pixel for pixel, except one row at the top edge of the six phone captures, where the capture tool's crop rounds differently; a page screenshot shows the frame's top border in place. Their three `--only` gates, the Simulation Semantics embed's gate, their heights and the component's 21 unit tests were run again on the change.
- The game (visual 9), not fixed. Its opening view holds one paragraph and "Start Challenge" and no drawing, so it holds no figure token. The started view is the redraw. Reviewer decision 20.

**G10, page errors.**

- In the second run 4 of the 8 theme and width pairs logged one console error each, every one a React hydration warning about a `<details>` that was opened before its interactive had hydrated. Three name the "Assumptions and limits" `<details>` of the kit's `FidelityBadge`. One, at 768 dark, names the stepper's own `<details>` ("Prop `open` did not match"), which is in `FsmEdgeStepper.tsx` at the base commit as well. No pair has a horizontal overflow.
- What the first run logged, in 6 of the 8 theme and width pairs: one console error each, React's hydration warning "Extra attributes from the server: open", at the `<details>` ("Assumptions and limits") of the kit's `FidelityBadge`, inside the frame of a process view. No pair had a horizontal overflow.
- The cause, from a probe the lead ran at 1440 dark. The gate opens every `<details>` of the lesson right after network idle. At that moment 5 to 8 of this page's 19 lazy interactives had hydrated. When React hydrates the next one it finds an `open` attribute it did not render and logs the warning, once per page load. The same page logs no console error and has no horizontal overflow when the details are opened after all 19 have hydrated, or are not opened.
- It was there before the redraw: with the base versions of all seven changed files the probe gives the same warning in the gate's order and none when hydration comes first. The frame and its `<details>` are the kit's. The recorded gate results of the released lessons pass G10. Kit request 9, reviewer decision 21.

- `node scripts/check-mdx.mjs --render` on the lesson file: 0 errors, 0 warnings; the render pass (`tests/curriculum/mdx-render-smoke.test.tsx`) passes, 2 of 2 tests. The full gate's G4 repeated it on the final code.

### What each job drew

**`lesson-figures-1`** (visuals 3, 6, 16, 17; commits `0c9f82a6`, `374f2576`, `5082e988`, `6ca80dbc`, lead fix `c05496b3`). Figure 3 was a plain line drawing and is now a waveform screen like the kit's timing figures, with `q` as the lit trace. Figure 6's three outlined boxes are three plates, the NBA rung raised. Figure 16's grey bars are neutral glass plates on a screen, with three dotted resume lines drawn alike. Figure 17 was a bare `<svg>` and is now a figure with a panel and a stage, glass states and one lit arc. Each is one drawing for all widths, with text at 11 px or more on a phone. Lead fix: in figure 16 the first dotted line ran 4 units beside the screen's left edge and read as a doubled edge, so the time origin moved 10 units right; the lengths 70, 140 and 210 are unchanged.

**`timing-control-explorer`** (visuals 7, 23, 25; commit `d1c91762`, lead fixes `33449d70` and `8badc431`). The events drill has a panel frame, "The change" in a well, and Table 9-2 as neutral glass cells with the cell of this change as the one lit cell. The intra timeline is on a well with fixed-size text, value segments as objects and the process row as a raised lane. Lead fix: faint rules between the timeline's rows ran through the labels and were removed. The lead drove all five intra forms through both reveals, because the capture tool reaches only the first form. Second lead fix, after the first full gate: the frame is now the embed's outer element (G1 under 'The full lesson gate').

**`event-region-game`** (visual 9; commit `b044296f`). The nine regions were a grid and are now one ladder of lit rungs between two rails on a well, in time-slot order, each in its family's encoding, with emerald and rose answer states. The sorter mode (used by F3B) is unchanged.

**`fsm-edge-stepper`** (visual 19; commit `cb29c836`, lead fix `13c4d1a9`). The state diagram is in a well, with glass states, a lit current state, neutral arcs and a lit taken arc, laid out as figure 17; its text is 11.5 px at 390 and 1440 (7.4 to 8.7 px at 390 before). Lead fix: in the four-state Moore variant the well scrolled sideways at 390 and the fourth state was cut off, where the old drawing had shown all four; a tighter four-state layout (33-unit circles, 18-unit gaps) fits the 322 px column with 11.1 px text. The three-state layout is unchanged. The traffic-light machine in the same file, which Flow Control embeds, was left as it was.

**`process-views`** (visuals 1, 2, 4, 8, 10, 22, 11, 12, 13, 21, 24; commit `ad9380fe`, lead fixes `42486a00` and `1e9bca73`). The lanes, which ten of the eleven embeds draw, have a recessed track and a glass label plate per process, lit bars, and a cyan band behind the dashed cursor; their text no longer scales with the drawing. The tree has lit plates on a recessed stage, with the current node raised and the caller outlined. The region badge is a rung of a three-rung ladder. The debug tab's symptom card is a lit rose stage. Palette literals in the step card, the thread table, the code-line chips and the cards were replaced by tokens. Lead fix: the blurred shadow under each lane bar was what the gate read as the bar's ground, and in light mode, in the second clinic embed of the IPC page, it took the emerald and cyan bars to 2.36:1 and 2.38:1 where they had passed before; the bars now cast no shadow and the lowest mark of that embed measures 3.29:1. Their depth is the shade toward the base and the rim. Second lead fix: at the last step of a run the mark after a bar that ends at the run's last time (✓, ✕ or ⏸) was cut by the drawing's right edge, as it was before the redraw (the time axis ended 10 units before the edge and the mark sits 5 units past the bar). The axis now ends 24 units before the edge and the track runs on to hold the mark, so every lanes drawing has a time scale 3% shorter. That also clears the G11 finding the IPC page's second clinic embed had from before any edit.

### Heights

Reserved height, rendered height and their difference in px, at the three widths the measuring script uses, for every lazy interactive on this page after the last edit. The limit is 4 px.

| Visual | Component | Preset | Desktop | Mid | Phone | Change from before |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `ProceduralBlocksSimulator` | procedures | 972 / 972 (0) | 992 / 992 (0) | 1342 / 1342 (0) | none |
| 2 | `ProceduralBlocksSimulator` | comb-vs-star | 895 / 895 (0) | 895 / 895 (0) | 1233 / 1233 (0) | none |
| 4 | `ProceduralBlocksSimulator` | nba-swap | 991 / 991 (0) | 991 / 991 (0) | 1411 / 1411 (0) | none |
| 7 | `TimingControlExplorer` | f2c-timing-controls | 711 / 711 (0) | 711 / 711 (0) | 1105 / 1105 (0) | none |
| 8 | `ProceduralBlocksSimulator` | edge-vs-level | 785 / 785 (0) | 785 / 785 (0) | 1179 / 1179 (0) | none |
| 9 | `EventRegionGame` | default | 334 / 334 (0) | 334 / 334 (0) | 370 / 370 (0) | none |
| 10 | `ProceduralBlocksSimulator` | fork-timing | 881 / 881 (0) | 881 / 881 (0) | 1163 / 1163 (0) | none |
| 11 | `ForkJoinVisualizer` | join-variants, tree | 1049 / 1049 (0) | 1049 / 1049 (0) | 1279 / 1279 (0) | none |
| 12 | `ForkJoinVisualizer` | fork-loop-capture | 809 / 809 (0) | 809 / 809 (0) | 1135 / 1135 (0) | none |
| 13 | `ForkJoinVisualizer` | timeout-disable-fork, tree | 1827 / 1827 (0) | 1864 / 1864 (0) | 2248 / 2248 (0) | none |
| 19 | `FsmEdgeStepper` | default | 1737 / 1737 (0) | 1785 / 1785 (0) | 2429 / 2431 (+2) | phone 2429 → 2431 |
| 21 | `ForkJoinVisualizer` | debug | 1015 / 1015 (0) | 1015 / 1015 (0) | 1199 / 1199 (0) | none |
| 22 | `ProceduralBlocksSimulator` | time0-reset | 929 / 929 (0) | 929 / 929 (0) | 1297 / 1297 (0) | none |
| 23 | `TimingControlExplorer` | f2c-intra-assignment, intra | 715 / 715 (0) | 710 / 710 (0) | 1242 / 1242 (0) | none |
| 24 | `ForkJoinVisualizer` | finished-child-grandchild, tree | 1517 / 1517 (0) | 1531 / 1531 (0) | 1802 / 1802 (0) | none |
| 25 | `TimingControlExplorer` | f2c-sensitivity-lists | 692 / 692 (0) | 711 / 711 (0) | 1105 / 1105 (0) | none |
| question card | `InterviewQuestionPlayground` | default | 594 / 594 (0) | 594 / 594 (0) | 839 / 839 (0) | none |
| question card | `InterviewQuestionPlayground` | default | 565 / 565 (0) | 565 / 565 (0) | 785 / 785 (0) | none |
| question card | `InterviewQuestionPlayground` | default | 594 / 594 (0) | 594 / 594 (0) | 893 / 893 (0) | none |

The largest difference on this page is 2 px. Measured after the second lanes fix. The route was measured again after the last edit (the frame of the timing-control explorer): all 19 gave the same numbers, and the full gate's G8 on the final code found no embed outside ±4 px.

Heights after a reveal are not reserved, and some grew: in visual 2 at 390 every view after the reveal is 24 px taller than before (a chip on a code line wraps now that its text is 11 px). Every other state the capture tool reaches without "play" is within 2 px of its height before, at 390 and at 1440. The game's started view (one column of rungs, assumptions panel open) went from 1024 to 1117 px at 390, from 790 to 1010 at 768, from 791 to 1010 at 1280 and from 714 to 994 at 1440; it was already taller than its 334 px and 370 px reservation before the redraw.

On the 15 other routes that embed a changed component, 158 instances were measured, 28 of them of a changed component or of a component that draws the shared process views. Every one of those renders at its reserved height. No rendered height on those routes differs from the measurement before any edit. Differences in components this run did not touch, the same as before any edit: `F1C_Why_SystemVerilog/index` `VerilogVsSystemVerilog` (default) desktop: reserved 994, rendered 995 (+1); `F1C_Why_SystemVerilog/index` `VerilogVsSystemVerilog` (default) mid: reserved 994, rendered 995 (+1); `F1C_Why_SystemVerilog/index` `VerilogVsSystemVerilog` (default) phone: reserved 1698, rendered 1700 (+2); `F2C_Procedural_Code_and_Flow_Control/flow-control` `DecisionLab` (casex-vs-inside, compare) desktop: reserved 692, rendered 694 (+2); `F2C_Procedural_Code_and_Flow_Control/flow-control` `DecisionLab` (casex-vs-inside, compare) mid: reserved 692, rendered 694 (+2); `F2C_Procedural_Code_and_Flow_Control/flow-control` `DecisionLab` (casex-vs-inside, compare) phone: reserved 1259, rendered 1261 (+2); `F2D_Reusable_Code_and_Parallelism/index` `InteractiveCode` (default) desktop: reserved 661, rendered 681 (+20); `F2D_Reusable_Code_and_Parallelism/index` `InteractiveCode` (default) mid: reserved 661, rendered 681 (+20); `F2D_Reusable_Code_and_Parallelism/index` `InteractiveCode` (default) phone: reserved 701, rendered 721 (+20); `F2E_First_Self_Checking_Testbench/index` `SelfCheckBenchLab` (smoke, step) desktop: reserved 2602, rendered 2618 (+16); `F2E_First_Self_Checking_Testbench/index` `OperatorExplorer` (equality) desktop: reserved 773, rendered 775 (+2); `F2E_First_Self_Checking_Testbench/index` `OperatorExplorer` (equality) mid: reserved 773, rendered 775 (+2); `F2E_First_Self_Checking_Testbench/index` `OperatorExplorer` (equality) phone: reserved 999, rendered 1001 (+2).

Those routes were measured after the second lanes fix and before the last edit (the frame of the timing-control explorer). The one other route that embeds that component, Simulation Semantics, was measured again after it: all 21 instances on it gave the same numbers.

### Other lessons that embed the changed components

Each embed was gated with `--only` before any edit and again after its component's last change. No gate that passed before fails now. The released Why SystemVerilog page shows no finding outside its released baseline, and the four baseline findings of its simulator embed no longer appear. In the embeds that pass G5 the lowest text is 5.14:1 (floor 4.5:1) and the lowest mark 3.19:1 (floor 3:1). The lanes' bars are measured as marks now and were not before any edit, so the count of marks grew and their minimum is the bars'.

| Lesson | Visual | Job | Gates failing before any edit | Gates failing now | Last line now |
| --- | --- | --- | --- | --- | --- |
| `F3A_Simulation_Semantics/index` | `TimingControlExplorer@131` | `timing-control-explorer` | none | none | `PASS — every required gate passed` |
| `F1C_Why_SystemVerilog/index` | `ProceduralBlocksSimulator@608` | `process-views` | none | none | `PASS (0 baseline, 0 new)` |
| `F3A_Simulation_Semantics/index` | `ProceduralBlocksSimulator@140` | `process-views` | G5, G14 | none | `PASS — every required gate passed` |
| `F3A_Simulation_Semantics/index` | `ProceduralBlocksSimulator@521` | `process-views` | G14 | none | `PASS — every required gate passed` |
| `F3A_Simulation_Semantics/index` | `ProceduralBlocksSimulator@1240` | `process-views` | G14 | none | `PASS — every required gate passed` |
| `F3A_Simulation_Semantics/index` | `RunEndingExplorer@325` | `process-views` | none | none | `PASS — every required gate passed` |
| `F3B_Scheduling_Regions/index` | `ProceduralBlocksSimulator@505` | `process-views` | G5, G14 | none | `PASS — every required gate passed` |
| `F2D_Reusable_Code_and_Parallelism/ipc` | `ForkJoinVisualizer@181` | `process-views` | G14 | none | `PASS — every required gate passed` |
| `F2D_Reusable_Code_and_Parallelism/ipc` | `MailboxSemaphoreGame@439` | `process-views` | G5, G14 | G14 | `FAIL — 1 of 11 gates failed` |
| `F2D_Reusable_Code_and_Parallelism/ipc` | `IpcSmellClinic@562` | `process-views` | G5, G6, G14 | G5, G6, G14 | `FAIL — 3 of 11 gates failed` |
| `F2D_Reusable_Code_and_Parallelism/ipc` | `IpcSmellClinic@581` | `process-views` | G11, G14 | G14 | `FAIL — 1 of 11 gates failed` |
| `F2D_Reusable_Code_and_Parallelism/ipc` | `MailboxSemaphoreGame@812` | `process-views` | none | none | `PASS — every required gate passed` |
| `F2D_Reusable_Code_and_Parallelism/ipc` | `MailboxSemaphoreGame@864` | `process-views` | G14 | G14 | `FAIL — 1 of 11 gates failed` |
| `F2D_Reusable_Code_and_Parallelism/ipc` | `IpcSmellClinic@1187` | `process-views` | none | none | `PASS — every required gate passed` |
| `F2D_Reusable_Code_and_Parallelism/index` | `RunEndingExplorer@558` | `process-views` | none | none | `PASS — every required gate passed` |
| `F2E_First_Self_Checking_Testbench/index` | `RunEndingExplorer@630` | `process-views` | G5, G14 | G14 | `FAIL — 1 of 11 gates failed` |
| `F3C_Delta_Cycles_and_Race_Conditions/index` | `ForkJoinVisualizer@994` | `process-views` | G14 | none | `PASS — every required gate passed` |
| `I-SV-5_Synchronization_and_IPC/index` | `ForkJoinVisualizer@781` | `process-views` | G14 | none | `PASS — every required gate passed` |
| `I-SV-5_Synchronization_and_IPC/events` | `ForkJoinVisualizer@149` | `process-views` | G14 | none | `PASS — every required gate passed` |
| `I-SV-5_Synchronization_and_IPC/mailboxes` | `MailboxSemaphoreGame@151` | `process-views` | G14 | G14 | `FAIL — 1 of 11 gates failed` |
| `I-SV-5_Synchronization_and_IPC/semaphores` | `MailboxSemaphoreGame@164` | `process-views` | G5, G14 | G14 | `FAIL — 1 of 11 gates failed` |
| `I-SV-5_Synchronization_and_IPC/semaphores` | `MailboxSemaphoreGame@215` | `process-views` | none | none | `PASS — every required gate passed` |
| `I-UVM-1C_UVM_Phasing/index` | `ForkJoinVisualizer@483` | `process-views` | G14 | none | `PASS — every required gate passed` |
| `I-UVM-2B_TLM_Connections/index` | `MailboxSemaphoreGame@335` | `process-views` | G14 | G14 | `FAIL — 1 of 11 gates failed` |
| `I-UVM-3B_Advanced_Sequencing_and_Layering/interrupt-handling` | `ForkJoinVisualizer@1023` | `process-views` | G14 | none | `PASS — every required gate passed` |
| `F2C_Procedural_Code_and_Flow_Control/flow-control` | `FsmEdgeStepper@720` | `fsm-edge-stepper` | G5, G6, G14 | G5, G6, G14 | `FAIL — 3 of 11 gates failed` |
| `F3B_Scheduling_Regions/index` | `EventRegionGame@441` | `event-region-game` | none | none | `PASS — every required gate passed` |
| `F3B_Scheduling_Regions/index` | `EventRegionGame@1449` | `event-region-game` | none | none | `PASS — every required gate passed` |

What still fails there failed before any edit, and none of it is in this plan's files: the two `IpcSmellClinic` embeds and the `MailboxSemaphoreGame` embeds of the IPC page (text and marks of those components, and their lesson's missing focal declarations), and Flow Control's traffic-light machine (lamp colours, phone text, no focal declaration).

### Tests, lint and types

- Unit tests: 217 of 217 pass in eleven test files, on the final code: the seven files of the five components (`FsmEdgeStepper` 16, `EventRegionGame` 26 in two files, `TimingControlExplorer` 21, `ForkJoinVisualizer` 20, `ProceduralBlocksSimulator` 20, `procedural-blocks-data` 47) and the four of the components that draw the shared process views or read the reserved heights (`MailboxSemaphoreGame` 20, `IpcSmellClinic` 9, `RunEndingExplorer` 10, `lazy-mdx-heights` 28). No test file differs from the base commit.
- `npx eslint` on the changed component files: clean on the six changed component files (`ForkJoinVisualizer.tsx`, `ProcessTreeView.tsx`, `ProceduralBlocksSimulator.tsx`, `TimingControlExplorer.tsx`, `FsmEdgeStepper.tsx`, `EventRegionGame.tsx`), on the final code. On the lesson's MDX file it reports 30 `react/jsx-no-undef` errors for components the page supplies (reviewer decision 18).
- `npx tsc --noEmit -p .`, once at the end: exit 0, no output.
- The full gate's own G9 ran the type check, the unit tests and the linter as well: `PASS G9 tsc 0, Vitest 0 (23 files), ESLint 0/0 (16 files)`.

### Test expectations changed

None, in any job. One job kept a drawing choice inside what the tests look up: in the events drill "The change" stays one line of text, because four tests find it as one text.

### How it was looked at

Before any edit every visual was captured at 390, 768, 1280 and 1440 in both themes, with every state the capture tool reaches. Each job compared its result with those captures. The lead then looked at each job's result at 390 and 1440 in both themes, at full size, against the same captures, and drove by script the states the capture tool does not reach: the five intra forms through both reveals, the stepper's reveals, review, presets and Moore variant, a wrong pick on a read-only rung of the game, and the last step of five process-view embeds (finished, killed and waited-for processes), at 390 and 1440 in both themes.

### Notes on the run

The cloud machine's pre-installed browser is a newer Chromium than the project's Playwright asks for, a screenshot of an element taller than the viewport was slow enough to time the gate out, and about one gate run in six stopped receiving animation frames and sat idle. Every browser job therefore ran through wrappers kept outside the repository: a preload that grows the viewport for the length of a screenshot, and a watchdog that stops an idle gate run and starts it again, taking no result from a stopped run. No script in the repository was edited. The machine was restarted several times, which stops processes and keeps files; two subagents had to be resumed. The details are in `cloud/batch-2-status.md`.

## Visual inventory and teaching intent

The gate id is what `--only` takes: the gate's key (`drawing`, `timing`, `architecture`, `sequence`, or the component name) plus the line in the current file. The capture tool names the same visuals by tag (`figure@120`, `svg@220`, `TimingDiagram@184`); `--only` accepts either. Lines are those of the file at `ce14c8f2`; they move as the lesson file is edited. The gate also lists the three question cards (lines 1043, 1054, 1065) as "controls only", after visual 26, so visuals 1 to 26 keep these numbers in the gate.

| # | Gate id | Name | Kind | Component | One idea | Focal part | Look now |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `ProceduralBlocksSimulator@42` | Procedures over time (`scenario="procedures"`, picker of four programs) | interactive | `src/components/animations/ProceduralBlocksSimulator.tsx`, `SingleRunLab`. Draws its picture itself: after the prediction, `ProcessTraceView` from `src/components/visuals/ForkJoinVisualizer.tsx` (step narration, thread table, the lanes as an `<svg>`, output log). Kit parts inside: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip` | A clock, a counter, a test and a `final` report over simulation time: the counter sleeps between rising edges, each `<=` update lands in the NBA region of its edge's time slot, and `final` runs once at 22 ns in zero time. | The current step on the lanes: the dashed cursor (a state; the lanes' own caption: "The dashed cursor marks the current step"; the Why SystemVerilog report records the same part for this component). The words tell the learner to watch the counter lane (line 46; the component's "What to notice"). It exists only after the reveal. | new look already |
| 2 | `ProceduralBlocksSimulator@88` | `always_comb` against `always @*` at time 0 (`scenario="comb-vs-star"`, one program) | interactive | Same file, `TimeZeroLab`. Draws its picture itself: the code with the choice inside a code line (kit `CodeTrace`); after the prediction the step-through with the lanes; after "Run every order of the ready processes" the outcome cards (kit `OutcomeGroups`) and one value waveform per outcome (`ValueTimeline`, own `<svg>`) | At time 0 `always_comb` runs once and `always @*` waits for a change, so `y1` is x and `y2` is 1 until `a` falls at 10 ns. | The current step's cursor on the lanes (a state), as in visual 1. The words point at the `y1`/`y2` trace, "x and 1 at t = 0" (line 634), and at the comb lane (the component's "What to notice"). | new look already |
| 3 | `drawing@120` | The latch over time | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | `q` follows `d` only while `en` is 1, holds its last value while `en` is 0, and is x until the latch first opens. | The `q` trace: every sentence of the caption says what `q` does (copies, keeps, is still x), and the drawing already gives it the heavier line (2.4 against 1.6). | old look |
| 4 | `ProceduralBlocksSimulator@161` | The swap, `<=` against `=` (`scenario="nba-swap"`) | interactive | As visual 1, with the Assignments switch | With `<=` both right-hand sides are read before either update lands, in the NBA region of the same time slot: `$display` prints 1 2 and `$strobe` 2 1 at the same 10 ns. With `=` there is no swap. | The current step's cursor on the lanes (a state). The component's words name the region badge of the step ("Look at the region badge"; summary: "the region badge shows where in a time step each update lands"). | new look already |
| 5 | `timing@184` | Two-stage shift register: nonblocking versus blocking | kit | diagram kit, `<TimingDiagram>` (`CycleWaveform`) | Two flops written with `=` race: when stage A runs first, `q2` already equals `q1` and one stage of delay is lost; with `<=`, `q2` is `d` delayed by two edges. | The `q2 A→B` row at edge 2, where the stage is lost (caption; the figure's one marker, `tone: "fail"`, a state; line 636: "`q2 A→B` loses a stage"). `TimingDiagram` has no `focus`, so it cannot be declared | kit-drawn |
| 6 | `drawing@220` | Recap picture: one time slot in three rungs | hand-drawn | the lesson file (hand-drawn `<svg>`, the child of `<VisualRecap>`; the card is `src/components/visual-system/VisualRecap.tsx`, part of the kit) | In one time slot `<=` reads in Active and writes in NBA, so `$display` prints the old values and `$strobe`, in Postponed, the new ones. | The NBA rung, where the write lands (the card's rule: "writes in the NBA region of the same time slot"; line 635: "`<=` reads now and writes in the NBA region of the same time slot") | old look |
| 7 | `TimingControlExplorer@274` | Edge detector drill, opens on the reset x → 0 (`preset="f2c-timing-controls"`) | interactive | `src/components/visuals/TimingControlExplorer.tsx`, `EventsLab`. Draws its picture itself in HTML, with no `<svg>`: the change as a line of text, a checklist of `@` controls, and after the reveal one verdict per control and Table 9-2 as a `<table>` with the cell of this change marked. Kit parts: `SegmentedControl`, the kit's value styles on the bit buttons | For one value change, which `@` controls wake follows from the Table 9-2 cell of the least significant bit, and from the guard. | The Table 9-2 cell of this change (prose: "compare with the rule and the Table 9-2 cell"; a state: `aria-current`). It exists only after the reveal. | old look |
| 8 | `ProceduralBlocksSimulator@278` | Edge against level (`scenario="edge-vs-level"`) | interactive | As visual 1 | `wait (ready)` checks a level and passes at once; `@(posedge ready)` needs a change while it waits, and the edge at 10 ns came before the wait at 20 ns, so it never passes. | The current step's cursor on the lanes (a state). The words name two lanes of equal standing ("Compare the two waiter lanes after t = 20 ns"; line 637: "only `wait (ready)` gets through"). | new look already |
| 9 | `EventRegionGame@305` | The scheduler game (the region quiz) | interactive | `src/components/visuals/EventRegionGame.tsx`, `RegionQuiz`. Draws its picture itself in HTML, with no `<svg>`: after "Start Challenge", a code listing (kit `CodeTrace`) and the nine regions as buttons in time-slot order, each outlined in its region family's colour | Place each event on the nine-region ladder. For this lesson: blocking writes in Active, nonblocking updates in NBA, `$strobe` and `$monitor` in Postponed. | none named before an answer (nine regions of equal standing; the learner picks one). After an answer the correct region and a wrong pick are states | old look |
| 10 | `ProceduralBlocksSimulator@331` | Fork timing (`scenario="fork-timing"`) | interactive | As visual 1 | Every delay in a `fork … join` counts from the moment the fork starts, so `a` is set at 10 ns, `b` at 15 ns, and "join done" prints at 15 ns, not 20. | The current step's cursor on the lanes (a state). The component's words: "Both delays count from the moment the fork starts (t = 5 ns), not from each other." | new look already |
| 11 | `ForkJoinVisualizer@368` | Join variants, with the process tree (`scenario="join-variants"`, `treeView`) | interactive | `src/components/visuals/ForkJoinVisualizer.tsx`, `ExploreMode` and `ProcessTraceView`; the tree is `src/components/visuals/fork-join/ProcessTreeView.tsx`. The tree and the lanes are each an own `<svg>`; no kit drawing. Kit parts: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip` | The join keyword decides when the parent resumes (0, 10 or 30 ns), and every forked statement is a child process of its own that starts only once the parent blocks. | In the tree, the node of the process the current step is about (a state: the accent marker). The words name the parent's lane ("Watch when the parent's lane resumes"; line 638) and the child nodes under the parent (line 366). It exists only after the reveal. | old look |
| 12 | `ForkJoinVisualizer@372` | Fork in a loop (`scenario="fork-loop-capture"`) | interactive | As visual 11, without the tree | `join_none` children start only after the loop has ended, so all three read the loop variable's final value: 3, 3, 3. | The current step's cursor on the lanes (a state). The words point at the three printed values (line 370). | old look |
| 13 | `ForkJoinVisualizer@404` | Timeout cleanup, four scenarios, with the process tree (`scenario="timeout-disable-fork"`, picker of four, `treeView`) | interactive | As visual 11. The run opens without a prediction and pauses before each `disable fork`, `wait fork` and `disable guard`, where the learner taps nodes of the tree | `disable fork` reaches every descendant of the process that calls it. `fork begin … end join` gives the race a parent of its own, `begin … end` does not, `disable guard` ends every activation, and `wait fork` waits for immediate children only. | In the tree, the process that calls the statement, once playback pauses before it (a state: "◆ caller" and the heavier outline; line 414: "`disable fork` reaches everything below the process that calls it"). Before the first pause, the node of the current step. After the reveal the reached nodes carry their marks (states). | old look |
| 14 | `architecture@416` | Without the wrapper: disable fork reaches every descendant of test | kit | diagram kit, `<ArchitectureDiagram>` (`BlockDiagram`) | Without the wrapper `disable fork` runs in `test` and kills every descendant of `test`: the losing timer and the monitor. | The `monitor` node (caption: "and also the monitor, which goes silent with no error"; line 639: "the monitor dies without the wrapper"). It is drawn in a state (`error`, badge `killed`), as the timer is, and the kit ignores `focus` on a part in a state, so it cannot be declared or told apart from the timer | kit-drawn |
| 15 | `architecture@436` | With the wrapper: disable fork reaches only the race | kit | diagram kit, `<ArchitectureDiagram>` (`BlockDiagram`) | With the wrapper `disable fork` runs in a new parent whose only descendants are `rsp` and `timer`, so the monitor survives. | The `wrapper` node (caption: "The wrapper, fork begin … end join, is a new parent"). It is already the one part in the `active` state, with the badge `disable fork`; nothing to declare | kit-drawn |
| 16 | `drawing@491` | Recap picture: three children and three resume times | hand-drawn | the lesson file (hand-drawn `<svg>`, the child of `<VisualRecap>`) | With `join_none` the parent resumes at 0, with `join_any` when the first child ends (10), with `join` when the last one ends (30). | none named (three resume lines of equal standing, one per join keyword) | old look |
| 17 | `drawing@517` | State diagram of the 101 detector | hand-drawn | the lesson file (a bare hand-drawn `<svg>`: no `<figure>`, no caption, no title) | Three states in a row; the one arc with an output is `S_GOT_10` to `S_GOT_1` on `din` = 1, which raises `detected` and starts the next match. | The arc from `S_GOT_10` to `S_GOT_1`, labelled `1 / detected = 1` (description: "S_GOT_10 goes to S_GOT_1 on din 1 with detected equal to 1"; the drawing already gives it the heavier line, 2.5 against 1.5) | old look |
| 18 | `timing@580` | The 101 detector on the worked bench's input pattern | kit | diagram kit, `<TimingDiagram>` (`CycleWaveform`) | `detected` is 1 exactly at the edges where `state` is `S_GOT_10` and `din` is 1, and matches may overlap. | Edge 4, the overlapping second match (caption: "Edge 4 shows an overlap"). It is one of three `pass` markers drawn alike, and `TimingDiagram` has no `focus`, so it cannot be declared | kit-drawn |
| 19 | `FsmEdgeStepper@600` | 101 detector, edge by edge (`machine="seq-detect-101"`) | interactive | `src/components/visuals/FsmEdgeStepper.tsx`, `DetectorStepper`. The state diagram is its own `<svg>` (`DetectorDiagram`). The waveform that gains one column per revealed edge is the kit's `CycleWaveform`. Also kit: `CodeTrace`, `SegmentedControl`, `ValueChip` | One rising edge at a time: the current state and `din` pick the `case` item, which gives `state_next` and `detected`; `detected` is 1 only where `state` is `S_GOT_10` and `din` is 1. | The current state's bubble, marked `now` (a state; it is on screen from the opening view). After a reveal the taken arc is marked as well (summary: "then reveal: the taken arc, the case item that ran and one new waveform column") | old look |
| 20 | `sequence@763` | The worked bench: who forks whom, and who ends first | kit | diagram kit, `<SequenceDiagram>` | The order in which the bench's five processes fork, start and end: nothing starts until `test` blocks, the race ends at 95 ns, the watchdog is killed, and the monitor runs until `$finish`. | none named (the caption is about an order of forks and endings, a flow; the one message with `tone: "error"`, "disable fork kills it", is a state) | kit-drawn |
| 21 | `ForkJoinVisualizer@826` | Debug: the monitor that went silent (`mode="debug"`) | interactive | `src/components/visuals/ForkJoinVisualizer.tsx`, `DebugMode`. No `<svg>` and no lanes: a symptom card with the failing log, the code with a suspect button on some lines (kit `CodeTrace`), a hint ladder (kit `HintLadder`), then the fix choices and two graded runs side by side | Find the line that kills the monitor, then pick a fix that holds with one transfer and with two concurrent transfers. | none named in the opening state (the learner has to find the line; marking one would give the answer away). After a pick the chosen line is a state ("✓ culprit" or "✕ not it") | old look |
| 22 | `ProceduralBlocksSimulator@856` | Reset at time 0 (`scenario="time0-reset"`, one program) | interactive | As visual 2 (`TimeZeroLab`) | Whether a flop sees a reset applied at time 0 depends on how the bench applies it: `=` leaves it to the start order, `<=` works in every order, and a declaration initializer makes no event. | The current step's cursor on the lanes (a state). The words point at `state` at t = 0 in the outcome groups (line 866: "What the outcome groups showed") | new look already |
| 23 | `TimingControlExplorer@894` | Intra-assignment timing (`mode="intra"`, `preset="f2c-intra-assignment"`) | interactive | `src/components/visuals/TimingControlExplorer.tsx`, `IntraLab`. The timeline is its own `<svg>` (`Timeline`): rows for `clk`, the signal that is read, the process and `a` over a time axis. Kit parts: `CodeTrace`, `PredictionPrompt`, `SegmentedControl` | Where the timing control sits decides when the right-hand side is read, when `a` is written and whether the process waits. | The process row, dashed while the process is blocked (prose: "notice which ones make the process wait"; the component's caption: "Dashed: the process is blocked"). It exists only after both predictions are revealed | old look |
| 24 | `ForkJoinVisualizer@980` | Finished child, running grandchild (`scenario="finished-child-grandchild"`, `treeView`) | interactive | As visual 13 | `disable fork` reaches G through its finished parent C; `wait fork` does not wait for G, a grandchild. | G's node in the tree (prose, line 978: "watch G's node"; the component's "What to notice": "Watch G's node"). G exists only once C has forked it; until then the component can mark only the current step's node, and at the pause the caller | old look |
| 25 | `TimingControlExplorer@1012` | Edge detector drill, opens on the bus change (`preset="f2c-sensitivity-lists"`) | interactive | As visual 7 | An edge is detected on the least significant bit only, a change that leaves the expression's value unchanged is no event, and an `iff` guard is evaluated when the event happens. | The Table 9-2 cell of this change, as in visual 7. It exists only after the reveal | old look |
| 26 | `timing@1014` | A clocked iff guard: the procedure wakes only at edges where en is 1 | kit | diagram kit, `<TimingDiagram>` (`CycleWaveform`) | `always @(posedge clk iff en)` wakes only at rising edges where `en` is 1; `en` changing between edges wakes nothing. | none named (four wake edges of equal standing, ✓ at edges 0, 2, 3 and 5; the caption's last sentence points at edge 1, where nothing is drawn to mark) | kit-drawn |

### Not visuals

- `<InterviewQuestionPlayground>` × 3 (lines 1043, 1054, 1065). Read `src/components/curriculum/interactives/InterviewQuestionPlayground.tsx`: a title, a question, option buttons and a feedback box. Its only pictures are lucide interface icons. The gate lists each as "controls only" and skips it. It is embedded in 111 lessons, the six frozen ones among them, and is not edited.
- `<Quiz>` (line 1080). Read `src/components/ui/Quiz.tsx`: questions, answer buttons and feedback as text. It draws nothing. The gate does not list it.
- `<BeforeYouStart />` (line 24). Read `src/components/mdx/BeforeYouStart.tsx`: one line of text with links.
- `<NextLesson />` (line 1382). Read `src/components/mdx/NextLesson.tsx`: one line of text with links (a pager).
- The two `<VisualRecap>` cards themselves (lines 209 and 478). The card's rule, code, mistake and testbench text are words. Their pictures are visuals 6 and 16.
- Markdown tables (the procedure tables, Table 9-2 at line 263, the region table at line 292, "Blocks and processes at a glance", the one-glance table at line 632, the pitfall and debugging tables, and the rest). Text. None is drawn as a figure. The one-glance table names six pictures of this page by position; it draws none.
- The four `<details>` blocks (lines 814, 954, 1209, 1285). Each holds text, a table or code. None holds a drawing.
- Code blocks and expected-output listings. Text.
- The flashcards the lesson mentions (line 1357). Not in the lesson file: the page adds them after the article, outside what the gate inventories.

## What the protected colours give this lesson

The four hand-drawn figures are monochrome today (the latch figure has one rose hatch). Each of them restates what an interactive or a kit figure on the same page shows, so the component jobs (HTML and SVG in components) and the lesson-figures job (SVG in the lesson) should draw the same part the same way. No caption or sentence of the lesson names a hue. The appearance words that bind are "shaded" and "hatched" (visual 3), "filled head", "open head", "dashed arrow" (visual 20), "Dotted lines" (visual 16, inside the drawing), and four captions inside components (listed in the contracts): "Dashed segment", "amber while blocked", "dashed cursor"; "Hatched = unknown (x)"; "Circle … Diamond … Triangle … Dashed"; "indented under the process that forked it".

| Part | Row in visual-language.md | So |
| --- | --- | --- |
| A process or thread: a lane, a tree node, a lifeline, a child's bar | Testbench code or component: amber, rounded pill, TB tag. Only where words place it in bench code and a tag or role says so | The kit figures already give every process `role: "testbench"` (the two trees, the sequence diagram), and `CodeTrace` tags each code line TB or DUT. In the components' own drawings and in recap picture 16 a process is neutral glass, told apart by its label; its state carries the colour. |
| The process or step that runs now | Executing now: cyan, ▶ | Cyan with ▶: the lanes' cursor, the tree's current node, the code-line chip, the step's kind chip. In the detector, the current state (`now`) and the taken arc. |
| A finished process | Match, ok: emerald, ✓ | Emerald with ✓, as the lanes draw it. In recap picture 16 the three ✓ marks. |
| A killed process | Mismatch, error: rose, ✕ | Rose with ✕ and the struck name, as the lanes, the tree and the two kit trees draw it. |
| A blocked (waiting) process | none | See "Needs a reviewer decision". Default: the lanes keep amber, because their own caption says "amber while blocked" and the released Why SystemVerilog page shows it; everywhere else neutral with ⏸ (the tree does this already), and dashed in the intra-assignment timeline, whose caption says "Dashed: the process is blocked". |
| Spawned but not started; ready | none | Neutral: dashed with ◌ (the lanes' caption says "Dashed segment ◌ = spawned but not started"); ● for ready. The thread table's sky for "ready" goes: sky means Observed. |
| The order of processes that are ready together | Scheduler choice: amber, badge and option list | Amber, as it is: the "Scheduler choice" chip of the narration and the order picker. |
| A prediction | Prediction: amber, "Predict" chip | The kit's `PredictionPrompt`. The components' own predict cards (visuals 7, 19, 25) keep amber, from tokens. |
| Active, Inactive and NBA regions | Active region set: cyan, solid rung | Cyan, solid: the Active and NBA rungs of recap picture 6, the game's rungs (visual 9), the simulator's region badge. |
| Postponed and Preponed | Read-only scheduler region: slate, dashed outline | Slate, dashed. Recap picture 6 already draws Postponed dashed, and its description calls it "a read-only region". |
| Observed; the Reactive set | Observed: sky. Reactive region set: violet | Only in the game (visual 9), as its buttons already encode them. |
| A read and a write of a variable | Read vs write location: violet ▼, amber ◆ | The glyphs are already in recap picture 6 ("▼ reads b = 2 and a = 1", "◆ a becomes 2, b becomes 1"). In the intra-assignment timeline (visual 23) the read is a circle and the write a diamond by its caption; today they are amber and emerald, which are not these meanings. Both jobs take the row (read violet, write amber) or both stay neutral: the first to draw decides and passes it on through the lead. |
| A one-bit level (`en`, `d`, `q`, `ready`) | Logic 0: slate, low line. Logic 1: cyan, high line | The latch waveform (visual 3) draws its traces as the kit's timing figures do: slate where low, cyan where high. A clock stays neutral. |
| x (`q` before the latch opens, `y1` at time 0, `state` before reset, an x bit in the drill) | Unknown X: rose, diagonal hatch, "x" | Rose hatch, as the latch figure, the simulator's waveforms and the kit already draw it. |
| z (a bit in the drill) | High-Z: amber, dashed border, "Z" | As the kit's value styles draw it. |
| A value of several bits (`count`, a state name, `b` and `d` in the timeline) | Multi-bit value: indigo, bus shape with its value | Indigo in the kit timing figures and the timeline's value segments. The simulator's outcome waveforms keep neutral plates for known values (decided for Why SystemVerilog: the variables can be one bit wide). |
| A detected 101; a pass marker | Match: emerald, ✓ | The kit's `pass` markers (visual 18, and the stepper's waveform). The arc `1 / detected = 1` of visual 17 has no ✓ and no word "match", so it does not take emerald: it is that figure's focal mark and may take the tier colour with its label (`DESIGN.md` section 14, rule 1). |
| The lost stage of delay | Mismatch: rose, ✕ | The kit's `fail` marker (visual 5). |
| An FSM state; a transition arc | none (concepts) | Neutral glass circles and neutral arcs in visual 17 and in the stepper. A transition carries no data, so an arc is never drawn as an indigo data line. Cyan is kept for the stepper's current state and taken arc, so visual 17 uses no cyan. |
| posedge and negedge cells of Table 9-2 | none | Neutral, told apart by ↑, ↓, – and the word (today cyan and violet text). The cell of this change is a state (`aria-current`): the one lit cell. |
| A control that wakes; one that does not | none ("active" for a process that wakes) | ● wakes as the active state, ○ does not wake neutral. Emerald and rose only for "your tick ✓" and "your tick ✕" and for the verdict line. |
| A window of time (the latch is open); the moment the parent resumes | none (concepts) | Neutral. The window is a shaded band (the caption says "shaded"), not the cyan attempt band. The resume lines stay dotted (the drawing says "Dotted lines"). |

## Focal declarations

The gate reads the focal part of a lesson that is not frozen from the source: `focus` on a kit architecture figure, `data-fig-focus` on one element of a hand-drawn figure or of an interactive. At most one may be visible in a visual at a time. Where the words name none, it reads a `no focal part:` line from this report, matched by the visual's key and current line.

**In the lesson source** (the edit list below): `data-fig-focus` on visuals 3, 6 and 17. The attribute has no style of its own, so it changes nothing on screen until the figure is redrawn; the lesson-figures job carries it onto the redrawn focal part, once in each composition.

**In the component source**, by the component's job: visuals 1, 2, 4, 8, 10, 12 and 22 (the cursor on the lanes); 11, 13 and 24 (a node of the tree); 7 and 25 (the Table 9-2 cell); 19 (the current state); 23 (the process row).

**Named, but the kit cannot declare it:** visuals 5 and 18 (`TimingDiagram` has no `focus`), 14 (`focus` is ignored on a part in a state) and 15 (already the one active part). The gate prints its G14 line for them as a KIT NOTE.

**None named.** These lines are what the gate reads. Keep each id's line number equal to the visual's line in the current lesson file.

- EventRegionGame@415 — no focal part: nine regions of equal standing until the learner answers; marking one would give the answer away, and after an answer the correct region and a wrong pick are states
- drawing@601 — no focal part: three resume lines of equal standing, one per join keyword
- sequence@969 — no focal part: the caption is about an order of forks and endings between five processes, a flow, and the one error message is already a state
- ForkJoinVisualizer@1032 — no focal part: the learner has to find the line that kills the monitor; marking a part first would give the answer away, and after a pick the chosen line is a state
- timing@1220 — no focal part: four wake edges of equal standing, marked ✓ at edges 0, 2, 3 and 5

## Lesson-file edits, not applied

**Applied.** The three edits below went into the lesson file in commit `7bf13022`, before any job started; job `lesson-figures-1` then carried each attribute onto the redrawn focal part. The table is the plan's, with the plan's line numbers.

Every edit to the lesson file that follows from the words alone. No visible word changes. Line numbers are those of the file at `ce14c8f2`; apply from the bottom up, or find each line by its quoted text.

| Visual | Line | Edit | The words that justify it |
| --- | --- | --- | --- |
| 3 | 135 | Wrap lines 135 to 137 (the hatched x box of `q`, its `x` text, and the `q` path `M112,86 H148 V106 H184 V86 H328`) in `<g data-fig-focus="q-trace">` … `</g>`: the opening tag on a new line before line 135, the closing tag on a new line after line 137. | Caption, line 145: "`q` copies every change of `d`", "`q` keeps its last value, even when `d` changes", "nothing has assigned `q`, so it is still x (hatched)". Every sentence that describes the drawing says what `q` does. |
| 6 | 233 | Add the attribute `data-fig-focus="nba-rung"` to the `<rect x="8" y="94" width="304" height="34" …>` on line 233 (the NBA rung). | The card's rule, line 211: "<= reads its right-hand side now and writes in the NBA region of the same time slot". Description, line 220: "NBA: a becomes 2 and b becomes 1." Line 635: "`<=` reads now and writes in the NBA region of the same time slot". |
| 17 | 539 | Add the attribute `data-fig-focus="detect-arc"` to the `<path d="M 316 139 C 296 172, 234 172, 214 139" …>` on line 539 (the arc from `S_GOT_10` to `S_GOT_1`). | Description, line 517: "S_GOT_10 goes to S_GOT_1 on din 1 with detected equal to 1". Line 551: "`S_GOT_1`, with `detected` = 1". Line 598: "`detected` is 1 only on an edge where `state` is `S_GOT_10` and `din` is 1". |

No `focus` and no role is added to a kit figure:

- Visuals 14 and 15: all nine nodes already have `role: "testbench"`. In visual 14 every node is in a state, and in visual 15 the focal `wrapper` is; `BlockDiagram` (line 613) uses a `focus` only on a part in the normal state, so the attribute would draw nothing.
- Visual 20: all five participants already have `role: "testbench"`, and `SequenceDiagram` takes no `focus`.
- Visuals 5, 18 and 26: `TimingDiagram` takes no `focus` and has no roles; `scripts/check-mdx.mjs` rejects a `focus` on it.

No `kind`, `tone`, `cellWidth` or other prop can be added or changed: G2 accepts only `focus` and a `design` or `testbench` role on a kit figure, and the placeholder heights on an interactive.

## Caption contracts

Rule 4. Every sentence of the caption, the description and the nearby prose that describes the drawing, copied from the lesson file by line. The hand-drawn figures have no `<title>` and no `<desc>`: the svg's `aria-label` is the description. For an interactive, the words inside the component that describe its drawing are copied too; G2 compares an interactive's default and revealed strings and aria, so they cannot change either. "Holds today" names what in the present drawing makes the sentences true. "After the redraw" is filled in by the job that draws the visual.

### 1 · Procedures over time · line 42

Gate id `ProceduralBlocksSimulator@42`. Kind: interactive. Look now: new look already.

Line 40, prose:

> **Predict first.** The simulator below opens on a program with a clock, a counter, a test that calls `$finish` at 22 ns, and a `final` report. Decide what the `final` procedure prints, and when, before you step through it.

Lines 46 to 48, prose:

> - The counter lane sleeps between rising clock edges (5 ns and 15 ns), so `count` is 2 when the test ends the run at 22 ns.
> - Each `count <= count + 1` lands in the NBA region **of the same time slot** as its clock edge, never at a later time.
> - `final` runs exactly once, at 22 ns, the moment `$finish` ends the run, and takes no simulation time.

In the component (shared by visuals 1, 4, 8 and 10):

> Pick a program, predict its output, then step through it. Lanes show each procedure over simulation time; the region badge shows where in a time step each update lands.

> Horizontal axis: simulation time (ns). Dashed segment ◌ = spawned but not started; bar = alive (amber while blocked); ● = printed; ✓ finished; ✕ killed; ⏸ still waiting. The dashed cursor marks the current step.

Holds today:

- Opens on the program "initial · always · final", first of a picker of four; the code is read-only and each line carries a TB or DUT tag.
- Nothing is drawn until the prediction is locked in or revealed. Then: the step card with a kind chip, a region badge and `t = … ns`; the playback controls; the code with a chip on the line each live process is at; the thread table; the value chips; the lanes; the output log.
- Lanes: one row per process, time left to right, a tick line per labelled time, a dashed cyan cursor at the current step's time. A bar is cyan while alive, amber while blocked, emerald when finished, rose when killed, with ✓, ✕ or ⏸ after its end; a printed line is a small ring on the lane; a spawned process that has not started is a dashed grey segment.

After the redraw (`process-views`): every sentence holds. The lanes are still one row per process, time left to right, a tick line per labelled time. Each row is a recessed track and its label a neutral glass plate, indented under the process that forked it. A bar is a lit body (rim, shade toward its base) in the caption's state colours: cyan while alive, amber while blocked ("amber while blocked"), emerald when finished, rose when killed, with ✓, ✕ or ⏸ after its end. The spawned-but-not-started segment is still dashed with ◌ ("Dashed segment ◌"), a printed line still a ring on the lane. The cursor is still dashed ("The dashed cursor marks the current step"), now on a cyan band, and it carries the focal declaration (`data-fig-focus="lanes-cursor"`). "The region badge shows where in a time step each update lands": the badge is a three-rung ladder in front of its words, with the step's rung drawn as a thick bar. "The counter lane sleeps between rising clock edges": the counter's bar is amber with ⏸ while it waits and cyan on the step it runs.

### 2 · always_comb against always @* at time 0 · line 88

Gate id `ProceduralBlocksSimulator@88`. Kind: interactive. Look now: new look already.

Line 86, prose:

> **Predict first.** The simulator runs this listing. Before you step, decide `y1` and `y2` at t = 0 (once time 0 settles) and at t = 10 ns. Then run every order of the ready processes, switch *a falls* to *a static*, and open *Show advanced* to start `a` with `initial a = 1'b1;` instead of the initializer.

Lines 97 and 98, prose:

> - With *a static*, `a` never changes after its initializer, so `always @*` never runs: `y1` stays x for the whole run, while `y2` is 1 (§9.2.2.2.2).
> - With `initial a = 1'b1;`, `y1` depends on whether the `@*` block starts before that `initial` (§9.2). `y2` ends time 0 at 1 in every order

Line 634, the one-glance table:

> The `y1`/`y2` trace in Choosing an RTL procedure: x and 1 at t = 0

In the component (shared by visuals 2 and 22):

> Horizontal axis: simulation time (ns), value at the end of each time step. The dashed line is the run's last time step; each last value is drawn on past it. Hatched = unknown (x).

Holds today:

- The choice "What happens to a after time 0" sits inside a code line; "Show advanced" opens a second choice.
- After the prediction: a verdict line (✓ same outcome, or ⚠ race), the button "Run every order of the ready processes", and the step-through of the default order with the lanes.
- After that button: one outcome card per outcome with a "Selected" mark, and under them one waveform per outcome: a row per watched variable, a neutral plate for a known value with the value on it, a rose hatch for x, a dashed line at the run's last time step.

After the redraw (`process-views`): every sentence holds. The lanes as in visual 1, the cursor focal. The outcome waveforms keep their form: a row per watched variable, a neutral plate for a known value with the value on it, a rose hatch for x ("Hatched = unknown (x)"), a dashed line at the run's last time step with each last value drawn on past it. With the default choices `y1` is the hatched plate and `y2` the plate 1 from 0 to 10 ns ("x and 1 at t = 0"). Their text now holds about 12 px instead of scaling with the drawing. The button "Run every order of the ready processes" is lit amber (scheduler choice).

### 3 · The latch over time · line 120

Gate id `drawing@120`. Kind: hand-drawn. Look now: old look.

Line 121, description (the svg's aria-label):

> Waveform of always_latch if (en) q <= d, with time running left to right and no clock. At the start en is 0: the latch is closed, and q is still unknown (x) because nothing has assigned it yet. While en is 1, the latch is open: q follows d, falling and rising each time d does. When en falls to 0, the latch closes and q holds its last value, 1, even when d falls afterwards.

Line 145, caption:

> **The latch above, over time.** Time runs left to right; there is no clock. In the shaded window `en` is 1, so the latch is open (transparent) and `q` copies every change of `d`. Outside it the latch is closed and `q` keeps its last value, even when `d` changes. Before the latch first opens, nothing has assigned `q`, so it is still x (hatched).

Text in the drawing, in source order (10 strings; G2 compares the list, so the strings and their order stay):

> `en` `d` `q` `x` `closed` `q still x` `open (en = 1)` `q follows d` `closed` `q holds 1`

Holds today:

- Three rows, top to bottom: `en`, `d`, `q`. Time runs left to right. No clock row.
- A shaded band between two dashed vertical lines covers the span where `en` is high and runs through all three rows.
- Before the band, `q` is a hatched box outlined in rose with `x` on it. From the band's left edge `q` is a line drawn 2.4 wide (`en` and `d` are 1.6): it falls and rises once inside the band, exactly where `d` does, and stays high to the right end although `d` falls after the band.
- Under the three spans: `closed` / `q still x`, `open (en = 1)` / `q follows d`, `closed` / `q holds 1`.

Note. The figure scan warns that the caption says "shaded": the window must stay a shaded band. "(hatched)" binds the x span. The bold lead-in is caption text, not a title, so there is no title strip.

After the redraw (`lesson-figures-1`): every sentence holds. "Time runs left to right; there is no clock": rows `en`, `d`, `q` on one recessed screen with a label column, and no clock row. "In the shaded window en is 1, so the latch is open": a neutral band with dashed edges across all three rows, over `en`'s high level. "q copies every change of d": inside the band `q` falls and rises where `d` does. "q keeps its last value, even when d changes": after the band `q` stays high while `d` falls. "still x (hatched)": a rose hatch with `x` before the band. `q` is the lit trace (heavier line, trace band, soft glow) and carries the focal declaration (`data-fig-focus="q-trace"`); `en` and `d` rest.

### 4 · The swap, <= against = · line 161

Gate id `ProceduralBlocksSimulator@161`. Kind: interactive. Look now: new look already.

Line 159, prose:

> **Predict first.** The simulator opens on the swap program. At t = 10 ns one process runs `a <= b; b <= a;` with a = 1 and b = 2, then calls `$display`, then `$strobe`, then prints again 1 ns later. Predict the first two lines and step through. Then switch the assignments to `=` and predict again.

Lines 165 and 166, prose:

> - With `<=`, `$display` prints a=1 b=2: both right-hand sides were read and neither update has landed yet. `$strobe` prints a=2 b=1 at the same t = 10 ns.
> - With `=`, the first statement overwrites `a` at once, so `b = a` copies 2 back. Both lines print 2 2, and there is no swap.

In the component: the summary and the lanes' caption of visual 1, and "What to notice":

> Look at the region badge: the <= updates land in the NBA region at t = 10 ns — the same time step — after $display has already printed.

Holds today:

- Opens on the program "<= versus =" with the Assignments switch showing `a <= b; b <= a;` and `a = b; b = a;`.
- After the reveal the step card's region badge reads "Active region", "NBA region" or "Postponed region" as the learner steps; the output log marks `$strobe` lines with "($strobe)".

After the redraw (`process-views`): every sentence holds. The lanes as in visual 1, the cursor focal. "Look at the region badge": the badge on the step card is a three-rung ladder in front of the words "Active region", "NBA region" or "Postponed region"; the step's rung is a thick bar, cyan in a solid cyan frame for Active and NBA, slate in a dashed frame for Postponed (a read-only region), as in recap picture 6 and in the game. It changes rung as the learner steps. The output log still marks `$strobe` lines with "($strobe)".

### 5 · Two-stage shift register: nonblocking versus blocking · line 184

Gate id `timing@184`. Kind: kit. Look now: kit-drawn.

Line 186, caption:

> Column k is the value sampled at rising edge k. The bench drives d with a nonblocking assignment just after each edge, and q1 is the same in every version. q2 NBA is the race-free version: q2 is d delayed by two edges. q2 A→B is the blocking version when stage A runs first: q2 already equals q1, so one stage of delay is lost. q2 B→A is the blocking version when stage B runs first. It looks correct, which is why this bug survives code review.

Line 196, the marker's label:

> Stage A first: q2 already equals q1, so one stage of delay is lost

Holds today:

- Six rows in this order: `clk`, `d`, `q1`, `q2 NBA`, `q2 A→B`, `q2 B→A`; five edges.
- `q2 A→B` has the same values as `q1`; `q2 B→A` has the same values as `q2 NBA`.
- One marker, at edge 2, with the `fail` tone.

After the redraw: kit-drawn, not redesigned (rule 7). Nothing was edited for it, in the lesson file or in the kit; its picture is the one of the plan. Its `--only` gate ends: `PASS — every required gate passed`.

### 6 · Recap picture: one time slot in three rungs · line 220

Gate id `drawing@220`. Kind: hand-drawn. Look now: old look.

Line 211, the card's rule:

> = writes before the next statement runs. <= reads its right-hand side now and writes in the NBA region of the same time slot, so every process that runs before then still reads the old value.

Line 220, description (the svg's aria-label):

> One time slot at t = 10 ns, drawn as three rungs from top to bottom, starting with a = 1 and b = 2. Active: a <= b; b <= a; reads both right-hand sides, and $display prints 1 2 because nothing has been updated yet. NBA: a becomes 2 and b becomes 1. Postponed, a read-only region: $strobe prints 2 1, still at t = 10 ns. With blocking assignments instead, a = b; b = a; prints 2 2 and there is no swap.

Line 635, the one-glance table:

> The three-rung recap in Blocking and nonblocking assignments: `$display` 1 2, `$strobe` 2 1

Text in the drawing, in source order (10 strings):

> `One time slot: t = 10 ns, a = 1, b = 2` `Active` `a <= b; b <= a;` `▼ reads b = 2 and a = 1` `$display → 1 2` `NBA` `◆ a becomes 2, b becomes 1` `Postponed` `$strobe → 2 1` `With = instead: a = b; b = a; prints 2 2`

Holds today:

- Three boxes from top to bottom, Active, NBA, Postponed, with a downward arrow between each pair; one heading line above and one line below.
- Active and NBA have a solid outline and a faint fill; Postponed has a dashed outline and no fill.
- `<=` is drawn as two characters (the svg sets `fontVariantLigatures: "none"`).

After the redraw (`lesson-figures-1`): every sentence holds. "Three rungs from top to bottom": the Active, NBA and Postponed plates with a neutral arrow between each pair. "Active: … reads both right-hand sides, and $display prints 1 2": the texts on the Active plate (cyan, at rest). "NBA: a becomes 2 and b becomes 1": the raised NBA plate (full cyan body, heavier outline, deeper shadow, glow), which carries the focal declaration (`data-fig-focus="nba-rung"`). "Postponed, a read-only region: $strobe prints 2 1": the dashed slate plate, flat. "With blocking assignments … prints 2 2": the last line. `<=` is still two characters.

### 7 · Edge detector drill, opens on the reset · line 274

Gate id `TimingControlExplorer@274`. Kind: interactive. Look now: old look.

Line 272, prose:

> Try the edge table on concrete changes. The explorer opens on that reset: `rst_n` goes from x to 0. Tick the `@` controls you expect to wake, lock in your prediction, then compare with the rule and the Table 9-2 cell. Then pick the 1 → z, bus and `iff` presets and notice that only the least significant bit makes an edge, and what a guard of x does.

In the component (shared by visuals 7 and 25):

> Set a value change, predict which @ controls wake, then check the rule and the Table 9-2 cell.

> Table 9-2 (IEEE 1800-2023 §9.4.2): rows are the LSB before, columns the LSB after.

Holds today:

- Opens on the first preset; "The change" is one line of mono text (`name: before → after, en = …`).
- Before the reveal: a card with a "Predict" chip and one tick box per `@` control.
- After the reveal: a verdict line, one line per control ("● wakes" or "○ does not wake", with "your tick ✓" or "your tick ✕"), then Table 9-2 with rows 0, 1, x, z (before) and columns 0, 1, x, z (after); each cell shows ↑ posedge, ↓ negedge or – no edge; the cell of this change has an amber ring and is `aria-current`.

After the redraw (`timing-control-explorer`): every sentence holds. "The change" is still one line of mono text, now in a recessed well (the picture the gate isolates). After the reveal Table 9-2 keeps rows 0, 1, x, z (before) and columns 0, 1, x, z (after) ("rows are the LSB before, columns the LSB after"); its cells are neutral glass, told apart by ↑ posedge, ↓ negedge and – no edge. "The Table 9-2 cell" of this change is the one lit cell (cyan body, 2 px outline, raised, soft glow; it had an amber ring), still `aria-current`, and carries the focal declaration (`data-fig-focus="table-9-2-cell"`). A control that wakes is in the active state (cyan tick box, "● wakes"); "your tick ✓" and "your tick ✕" are emerald and rose.

### 8 · Edge against level · line 278

Gate id `ProceduralBlocksSimulator@278`. Kind: interactive. Look now: new look already.

Line 276, prose:

> **Predict first.** The simulator opens on the edge-versus-level program: `ready` rises at 10 ns, and two processes start waiting for it at 20 ns, one with `@(posedge ready)` and one with `wait (ready)`. Which ones get through?

Lines 282 and 283, prose:

> - `wait (ready)` passes at once. It checks a level, and `ready` is already 1.
> - `@(posedge ready)` never passes. The edge happened at 10 ns, before the process started waiting, and an event control does not remember past events.

Line 637, the one-glance table:

> The edge-versus-level lanes in Timing controls: only `wait (ready)` gets through

In the component: the summary and the lanes' caption of visual 1, and "What to notice":

> Compare the two waiter lanes after t = 20 ns: one waits for a change, the other checks a level.

Holds today: opens on the program "@(posedge) vs wait()"; after the reveal the lanes show a driver, an edge waiter and a level waiter.

After the redraw (`process-views`): every sentence holds. The lanes as in visual 1, the cursor focal. "Compare the two waiter lanes after t = 20 ns": at the last step the level waiter's bar is emerald with ✓ at 20 ns and the edge waiter's bar is amber with ⏸ to the end of the run (driven to the last step by the lead at 390 and 1440 in both themes).

### 9 · The scheduler game · line 305

Gate id `EventRegionGame@305`. Kind: interactive. Look now: old look.

Line 303, prose:

> The game places events on the full nine-region ladder. Some of its questions involve clocking blocks and program blocks, which arrive in F3B and F4C. Answer the questions about blocking writes, nonblocking updates and `$strobe` now; treat the rest as a preview and come back after F3B.

Line 307, prose:

> Debrief: three answers matter for this module. Blocking writes, like all procedure statements, run in Active. Nonblocking updates land in NBA, in the same time slot. `$strobe` and `$monitor` print in Postponed.

In the component:

> Place each event on the time-slot ladder. Every answer is computed by the same scheduler model as the F3B and F3C visuals.

Holds today:

- Opens on an intro: one paragraph and the button "Start Challenge". No region is drawn before it is pressed.
- After it: "Question n/12" and the score, a code listing, the question, then nine buttons in time-slot order (Preponed, Active, Inactive, NBA, Observed, Reactive, Re-Inactive, Re-NBA, Postponed), each with a one-line tag. The group's accessible name is "Scheduling regions, in time-slot order".
- The buttons sit in a grid that fills as many columns as fit (two on a phone), so the order reads left to right, then down. Preponed and Postponed have a dashed outline; the others are solid, tinted cyan, sky or violet by family.
- After an answer the correct region is emerald with ✓, a wrong pick rose with ✕, the others at half strength, and a feedback card follows.

After the redraw (`event-region-game`): every sentence holds. "The full nine-region ladder", "Place each event on the time-slot ladder": after "Start Challenge" the nine regions are one column of rungs in time-slot order (Preponed to Postponed) between two neutral rails on a recessed well; they were a grid of two to five columns. Each rung is a lit plate in its family's encoding, at rest until an answer: Preponed and Postponed slate and dashed (read-only); Active, Inactive and NBA cyan; Observed sky; Reactive, Re-Inactive and Re-NBA violet; name and tag on one line. After an answer the correct rung is a raised emerald plate with ✓, a wrong pick a raised rose plate with ✕ (a read-only rung keeps its dashed outline), and the others dim to 60%. The group's accessible name and the order of the buttons are unchanged. No focal part is declared.

### 10 · Fork timing · line 331

Gate id `ProceduralBlocksSimulator@331`. Kind: interactive. Look now: new look already.

Line 329, prose:

> **Predict first.** The simulator opens on the fork-timing program: after 5 ns, a `fork … join` starts two branches with delays of 5 ns and 10 ns. When does "join done" print?

Line 333, prose:

> Debrief: "join done" prints at 15 ns. Both branches start at 5 ns, so `a` is set at 10 ns and `b` at 15 ns, and `join` waits for the later one.

In the component: the summary and the lanes' caption of visual 1.

Holds today: opens on the program "fork…join timing"; after the reveal the lanes show the stimulus process and its two branches.

After the redraw (`process-views`): every sentence holds. The lanes as in visual 1, the cursor focal: the stimulus process and, indented under it, its two branches, whose bars both start at 5 ns.

### 11 · Join variants, with the process tree · line 368

Gate id `ForkJoinVisualizer@368`. Kind: interactive. Look now: old look.

Line 364, prose:

> **Predict first.** The visualizer opens on a parent that forks A (`#10`), B (`#30`) and C (`#20`) and then prints "parent continues". Predict the print time for `join`, `join_any` and `join_none`.

Line 366, prose:

> The picture above the lanes is a **process tree**: each process sits under the process that forked it. As you step, notice that every statement of the fork becomes a child node of its own under the parent

Lines 376 to 378, prose:

> - `join_none`: the parent prints at 0 ns, before A, B and C have even started.
> - `join_any`: the parent resumes at 10 ns, when A ends. B and C keep running until something stops them (next section).
> - `join`: the parent resumes at 30 ns, when the slowest child, B, ends.

Line 638, the one-glance table:

> The join-variants lanes in Fork and join: the parent prints at 0, 10 or 30 ns

In the component (shared by visuals 11, 12, 13 and 24): the lanes' caption of visual 1, and

> Predict first, then step through simulation time. Each lane is one process; the code highlights where every process is waiting.

> One row per process, indented under the process that forked it. ◌ not started · ● ready · ▶ running · ⏸ blocked · ✓ finished · ✕ killed.

Holds today:

- A Variant switch with `join`, `join_any`, `join_none`; the code, then the prediction. Nothing is drawn until the reveal.
- After the reveal the tree comes first and the lanes under it ("The picture above the lanes").
- Tree: one rounded box per process, a child one step to the right of and below its parent, joined by an elbow line; the state glyph at the right end of the box; a short bar at the left edge of the current step's process; a killed process has its name struck through.

After the redraw (`process-views`): every sentence holds. The tree is still above the lanes ("The picture above the lanes"). "One row per process, indented under the process that forked it": each process is a neutral glass plate (body, rim, shadow) on a recessed stage, a child one step to the right of and below its parent, joined by a neutral elbow line. The state glyph is still at the right end of the plate, in the caption's order (◌ ● ▶ ⏸ ✓ ✕): running is cyan, finished emerald, killed rose with the name struck through, blocked neutral. The process the current step is about is the raised plate with the cyan bar at its left edge and a soft glow, and carries the focal declaration (`data-fig-focus="tree-node"`); on a step with no current node the lanes' cursor carries it. The lanes as in visual 1; "the parent's lane" resumes at 0, 10 or 30 ns by variant.

### 12 · Fork in a loop · line 372

Gate id `ForkJoinVisualizer@372`. Kind: interactive. Look now: old look.

Line 370, prose:

> **Predict next.** Now try *fork in a loop*, the most common fork bug in real testbenches: a `for` loop forks one child per pass with `join_none`, and each child prints the loop variable. Predict the values the three children print before you step.

Line 379, prose:

> - **Fork in a loop.** A `for` loop has one loop variable. `join_none` children start only after the loop has ended, so all of them read its final value: 3, 3, 3.

In the component: the summary of visual 11 and the lanes' caption of visual 1.

Holds today: one scenario with a Variant switch, no Scenario picker, no tree; the lanes and the output log appear after the reveal.

After the redraw (`process-views`): every sentence holds. The lanes as in visual 1 (no tree), the cursor focal: the three children are indented under the parent, and the output log shows the three printed values.

### 13 · Timeout cleanup, four scenarios, with the process tree · line 404

Gate id `ForkJoinVisualizer@404`. Kind: interactive. Look now: old look.

Line 400, prose:

> **Predict first.** The visualizer opens on a test that forks a background monitor, then runs a transfer whose response races a timer with `join_any`, and cleans up with `disable fork`. Predict which processes `disable fork` kills.

Line 402, prose:

> With the process tree drawn, each run pauses just before `disable fork`, `wait fork` or a disable by name (`disable guard`): tap the nodes you think the statement reaches, then lock your answer and step on. The *Wrappers and disable fork* scenario puts the same race inside two wrappers, `fork begin … end join` and `begin … end`, and with no wrapper; predict for each whether the monitor survives, and count the nodes under test.

Lines 408 to 412, prose:

> - Plain `disable fork` kills the timer **and the monitor**, because the test forked both.
> - With the isolation wrapper, `disable fork` runs inside a new parent whose only descendants are the response and the timer, so the monitor survives.
> - A `begin … end` wrapper changes nothing: it creates no process (§9.5), so `disable fork` still runs in test and the monitor dies. Only `fork begin … end join` adds a node under test.
> - `disable guard` with two concurrent calls ends both activations of the block
> - `wait fork` returns at 20 ns, when the last immediate child ends. It does not wait for the grandchild G.

In the component: the captions of visual 11, and after a reveal a line "Marks: what … reached at t = … ns."

Holds today:

- A Scenario picker with four entries in the order the lesson gives them; a Variant switch on the scenarios that have variants (`wait fork` has none).
- No prediction up front: the tree and the lanes are on screen from the first step, the tree above the lanes.
- At a pause a prompt names the statement; the nodes that can be picked show a tick box and are also listed as buttons under the tree; the caller has a heavier outline and "◆ caller" beside it.
- After the reveal each reached node carries "✕ killed", "⧖ waited for" or "↩ forced out" beside it, and a list says why each process was or was not reached.

After the redraw (`process-views`): every sentence holds. Tree and lanes as in visual 11, on screen from the first step. At a pause the caller has the heavier outline and "◆ caller" beside it and carries the focal declaration; the nodes that can be picked still show a tick box and are listed as buttons under the tree. After the reveal each reached node carries "✕ killed", "⧖ waited for" or "↩ forced out" beside it, and a killed plate is rose with its name struck through. The order picker and the prediction prompt are lit amber (scheduler choice, prediction); the checkpoint's feedback is emerald or rose by result.

### 14 · Without the wrapper · line 416

Gate id `architecture@416`. Kind: kit. Look now: kit-drawn.

Line 414, prose:

> The two pictures below freeze the first scenario at 15 ns, the moment the response wins, as a process tree like the one in the lab above. The lanes add the transfer's id to the names (`rsp 1`, `timer 1`, `wrapper 1`). `disable fork` reaches everything below the process that calls it.

Line 418, caption:

> Each line joins a parent (above) to a process it forked (below), at 15 ns. test forked the monitor earlier with join_none, then raced rsp against timer with join_any. disable fork runs in test itself, so it kills every descendant of test (§9.6.3): the losing timer, and also the monitor, which goes silent with no error.

Holds today:

- `test` in the top row; `monitor`, `rsp`, `timer` in the row below it, left to right; three plain lines from `test` down to them (`legend={false}`, so the caption says what the lines mean).
- `test` is in the `active` state with the badge `disable fork`; `monitor` and `timer` are in the `error` state with the badge `killed`; `rsp` is dimmed with the badge `finished`.

After the redraw: kit-drawn, not redesigned (rule 7). Nothing was edited for it, in the lesson file or in the kit; its picture is the one of the plan. Its `--only` gate ends: `PASS — every required gate passed`.

### 15 · With the wrapper · line 436

Gate id `architecture@436`. Kind: kit. Look now: kit-drawn.

Line 438, caption:

> Each line joins a parent (above) to a process it forked (below), at 15 ns. The wrapper, fork begin … end join, is a new parent whose only descendants are rsp and timer. Its disable fork kills the timer and cannot reach the monitor, a child of test (§9.3.2, §9.6.3). A begin … end alone creates no process (§9.5), so it could not play the wrapper's part.

Holds today:

- Three rows: `test`; `monitor` and `wrapper`; `rsp` and `timer` under the wrapper. Plain lines from `test` to `monitor` and `wrapper`, and from `wrapper` to `rsp` and `timer`.
- `wrapper` is in the `active` state with the badge `disable fork`; `monitor` is in the `ok` state with the badge `survives`; `timer` is in the `error` state with the badge `killed`; `rsp` is dimmed with the badge `finished`; `test` has no state.

After the redraw: kit-drawn, not redesigned (rule 7). Nothing was edited for it, in the lesson file or in the kit; its picture is the one of the plan. Its `--only` gate ends: `PASS — every required gate passed`.

### 16 · Recap picture: three children and three resume times · line 491

Gate id `drawing@491`. Kind: hand-drawn. Look now: old look.

Line 480, the card's rule:

> join waits for all children, join_any for the first, join_none for none, and forked children start only once the parent blocks or ends. disable fork kills every descendant of the process that calls it.

Line 491, description (the svg's aria-label):

> A parent forks three children: A ends at 10, C at 20, B at 30. With join_none the parent resumes at 0, with join_any at 10, when A ends, and with join at 30, when B ends.

Text in the drawing, in source order (11 strings):

> `parent` `A #10` `✓` `C #20` `✓` `B #30` `✓` `join_none` `join_any` `join` `Dotted lines: when the parent resumes`

Holds today:

- Four rows, top to bottom: `parent`, `A #10`, `C #20`, `B #30` (the children in the order they end).
- The parent's row is a dashed horizontal line. Each child is a bar that starts at the same left edge (time 0) and is one, two and three units long, with ✓ after its end.
- Three dotted vertical lines: at the common left edge, at the end of A and at the end of B, labelled `join_none`, `join_any` and `join` under them. No line stands at the end of C.
- The last line of text says the lines are dotted.

After the redraw (`lesson-figures-1`): every sentence holds. "A ends at 10, C at 20, B at 30": three neutral glass plates 70, 140 and 210 units long on a screen with a label column, each ending in an emerald ✓. "join_none … resumes at 0": a dotted line at the plates' shared left edge. "join_any at 10, when A ends": a dotted line at the end of A. "join at 30, when B ends": a dotted line at the end of B. "Dotted lines: when the parent resumes": the three lines are drawn alike, dotted, each with its label under it. No focal part is declared.

### 17 · State diagram of the 101 detector · line 517

Gate id `drawing@517`. Kind: hand-drawn. Look now: old look.

Line 517, description (the svg's aria-label):

> State diagram of the 101 detector. Reset enters S_IDLE. S_IDLE stays on din 0 and goes to S_GOT_1 on din 1. S_GOT_1 stays on din 1 and goes to S_GOT_10 on din 0. S_GOT_10 goes to S_GOT_1 on din 1 with detected equal to 1, and to S_IDLE on din 0.

Line 545, prose:

> The same machine as a table (arrow labels are the value of `din`):

Text in the drawing, in source order (10 strings):

> `S_IDLE` `S_GOT_1` `S_GOT_10` `reset` `0` `1` `1` `0` `1 / detected = 1` `0`

Holds today:

- Three circles in a row, left to right: `S_IDLE`, `S_GOT_1`, `S_GOT_10`. An arrow labelled `reset` enters `S_IDLE` from the left.
- A loop above `S_IDLE` labelled 0 and one above `S_GOT_1` labelled 1; straight arrows `S_IDLE` to `S_GOT_1` (1) and `S_GOT_1` to `S_GOT_10` (0).
- Under the row: a short arc from `S_GOT_10` back to `S_GOT_1`, drawn 2.5 wide, labelled `1 / detected = 1`; a long arc from `S_GOT_10` back to `S_IDLE`, labelled 0.
- Every arrow has a label and a filled head.

Note. The figure has no caption and no title, so it gets no title strip and no new caption (rule 12).

After the redraw (`lesson-figures-1`): every sentence holds. "Reset enters S_IDLE": the reset arrow. "S_IDLE stays on din 0 and goes to S_GOT_1 on din 1": the loop labelled 0 and the straight arrow labelled 1. "S_GOT_1 stays on din 1 and goes to S_GOT_10 on din 0": the loop labelled 1 and the arrow labelled 0. "S_GOT_10 goes to S_GOT_1 on din 1 with detected equal to 1": the one heavier arc in the tier colour with a glow and its label `1 / detected = 1`, which carries the focal declaration (`data-fig-focus="detect-arc"`). "And to S_IDLE on din 0": the long lower arc labelled 0. The states are neutral glass circles; the label of the focal arc no longer overlaps the long arc.

### 18 · The 101 detector on the worked bench's input pattern · line 580

Gate id `timing@580`. Kind: kit. Look now: kit-drawn.

Line 582, caption:

> Column k is rising edge k of the worked bench in Make It Work (t = 25 + 10k ns), which samples input bit k + 1. Each value is the one sampled at that edge. detected is 1 exactly when state is S_GOT_10 and din is 1. Edge 4 shows an overlap: the 1 that completes the first match starts the second.

Holds today:

- Four rows: `clk`, `din`, `state` (a bus), `detected`; eight edges.
- Three markers with the `pass` tone, at edges 2, 4 and 7. `detected` is 1 at those edges and nowhere else, and `state` is `S_GOT_10` with `din` 1 at each of them.

After the redraw: kit-drawn, not redesigned (rule 7). Nothing was edited for it, in the lesson file or in the kit; its picture is the one of the plan. Its `--only` gate ends: `PASS — every required gate passed`.

### 19 · 101 detector, edge by edge · line 600

Gate id `FsmEdgeStepper@600`. Kind: interactive. Look now: old look.

Line 598, prose:

> The stepper below runs the same detector on the same bench pattern, one rising edge at a time. Before each step, say which `case` item runs and what `state_next` and `detected` will be, then step to check. Afterwards pick the *10101 overlap*, *1001* and *111* streams, or toggle your own bits, and notice that `detected` is 1 only on an edge where `state` is `S_GOT_10` and `din` is 1.

In the component:

> At each edge, predict the next state and detected from the code, then reveal: the taken arc, the case item that ran and one new waveform column.

> Column k is rising edge k; each value is the one sampled at that edge. ✓ marks a detection. … edges revealed. Select an edge number to review it.

Holds today:

- A preset picker and one button per `din` bit; the state diagram beside the code; a prediction card per edge; after the first reveal a waveform that gains one column per edge.
- Diagram: the states in a row, the current state filled and outlined in cyan with the word `now` above its name; after a reveal the taken arc is cyan, 3 wide, with ▶ before its label; an arc that raises the output is labelled `/ det=1`.
- The diagram's accessible name ends "The table below lists every arc.": the text table of every arc stays under the diagram.

After the redraw (`fsm-edge-stepper`): every sentence holds. The diagram sits in a recessed well beside the code. The states are neutral glass circles in a row (the layout of figure 17); the current state has a cyan body, a 3 px cyan outline, a deeper shadow and a soft glow, with the word `now` above its name, and carries the focal declaration (`data-fig-focus="current-state"`). "The taken arc": after a reveal it is a 2.5 px cyan lit trace with ▶ before its label; the other arcs are neutral; an arc that raises the output is still labelled `/ det=1`, and that label no longer crosses the long return arc. The text table of every arc stays under the diagram. "One new waveform column": the waveform (kit `CycleWaveform`, not redesigned) gains one column per edge, with ✓ on a detection.

### 20 · The worked bench: who forks whom, and who ends first · line 763

Gate id `sequence@763`. Kind: kit. Look now: kit-drawn.

Line 761, prose:

> The bench's processes, and the order in which they fork, run and end, before the step-by-step walk-through:

Line 765, caption:

> Each lifeline is one process of tb_top; the clock and the DUT's two procedures are not drawn. A solid arrow with a filled head is a fork whose join its sender waits at. An open head is a fork nobody waits for (join_none), or the kill. A dashed arrow is a child ending, which lets its parent's join return. Times are simulation times; the clock's rising edges are at 5, 15, 25 … 95 ns.

Holds today:

- Five lifelines, left to right: `monitor`, `test`, `wrapper`, `drive_and_check()`, `watchdog`.
- Three calls (solid, filled head): the wrapper's fork and the two forks of the race. Two async sends (open head): the monitor's `fork … join_none`, and "disable fork kills it", which has the `error` tone. Two returns (dashed): `drive_and_check()` to the wrapper and the wrapper to `test`.
- Three notes, two dividers and five self-messages.

Note. The figure scan warns that the caption says "filled": the heads stay as the kit draws them.

After the redraw: kit-drawn, not redesigned (rule 7). Nothing was edited for it, in the lesson file or in the kit; its picture is the one of the plan. Its `--only` gate ends: `PASS — every required gate passed`.

### 21 · Debug: the monitor that went silent · line 826

Gate id `ForkJoinVisualizer@826`. Kind: interactive. Look now: old look.

Line 824, prose:

> A test forks a coverage monitor, then runs a transfer with a timeout. The monitor stops reporting after the first transfer, and nothing fails. Find the line that kills it, then pick a fix. The model reruns your fix with one transfer and with two concurrent transfers, so a fix that only works in the simple case is caught.

Holds today:

- A Mode switch ("Explore scenarios", "Debug: disable fork") opened on the debug tab; a "Symptom" card with the failing run's log; the code with a "suspect" button on the lines that can be picked.
- A picked line shows "✓ culprit" or "✕ not it". Once the culprit is found, the fix choices appear, then two cards side by side ("One call", "Two concurrent calls"), each with ✓ or ✕ per criterion and its log, then the fixed code.

After the redraw (`process-views`): the sentence holds. The "Symptom" card is a lit rose stage with the failing run's log on it, and is the picture the gate isolates (`data-fig-art`); no focal part is declared. A "suspect" button is a neutral chip in the code panel's own colours; a picked line still shows "✓ culprit" (a solid bold chip) or "✕ not it" (a dashed quiet chip), with the feedback line under the code in emerald or rose; a chosen fix is lit cyan; the two result cards are neutral glass plates that keep ✓ or ✕ per criterion and their logs; the review line is a lit emerald or rose plate (it was amber).

### 22 · Reset at time 0 · line 856

Gate id `ProceduralBlocksSimulator@856`. Kind: interactive. Look now: new look already.

Line 854, prose:

> **Predict first.** The simulator builds a flop with `always_ff @(posedge clk or negedge rst_n)`, a clock with `always #5 clk = ~clk;`, and a bench that applies reset at time 0. Does `state` become `S_IDLE` at t = 0? Answer for `=` and run every order of the ready processes, then switch the reset line to `<=` and to the declaration initializer.

Line 866, prose, and the table under it:

> What the outcome groups showed (`clk` starts at 0, so the first posedge is at 5 ns):

In the component: the waveform caption of visual 2 and the lanes' caption of visual 1.

Holds today: the choice "How the bench applies reset" sits inside a code line and moves to the declaration line for the initializer form. The lesson's table gives two outcomes for `=` (`S_IDLE` or x at t = 0), so that form's outcome view holds more than one card and waveform; this was read from the lesson, not seen.

After the redraw (`process-views`): every sentence holds. As visual 2: the lanes with the cursor focal, and one outcome card and one waveform per outcome. In the time-zero trace the chips on the code lines use the code panel's colours and their text went from 10 px to 11 px.

### 23 · Intra-assignment timing · line 894

Gate id `TimingControlExplorer@894`. Kind: interactive. Look now: old look.

Line 892, prose:

> Check yourself without looking back at the table. The lab opens on `a = #5 b;`: predict when the next statement runs and what value `a` ends with, then step the timeline. Switch to the nonblocking, `repeat` and `a <= 0; a <= 1;` forms and notice which ones make the process wait.

In the component:

> Pick a form. Predict the value a ends with and when the next statement runs, then see the timeline.

> Circle: right-hand side read. Diamond: a written. Triangle: the next statement starts. Dashed: the process is blocked.

Holds today:

- The code beside the timeline. Before both predictions are revealed the timeline shows the time axis, the row of the signal that is read as value segments, and, for the `repeat` form, a `clk ↑` row with numbered edge ticks.
- After both: the `process` row, dashed and labelled `blocked` up to the next statement and solid after it (or solid throughout, labelled `runs on, no wait`); a triangle under the row where the next statement starts; a circle on the signal row where it is read; a diamond on the `a` row for each write.

After the redraw (`timing-control-explorer`): every sentence holds. "Circle: right-hand side read. Diamond: a written. Triangle: the next statement starts. Dashed: the process is blocked.": the circle, the diamond and the triangle are solid neutral marks (they were amber and emerald; the caption names shapes, not colours); the process row is a raised neutral lane whose line is dashed and labelled `blocked` up to the next statement, and cyan with a trace band after it (or cyan throughout, labelled `runs on, no wait`). The value segments of the signal that is read are indigo objects (body, rim, shadow). The process row carries the focal declaration (`data-fig-focus="process-row"`); the empty lane is drawn before the reveals, so the part exists in the state the gate sees.

### 24 · Finished child, running grandchild · line 980

Gate id `ForkJoinVisualizer@980`. Kind: interactive. Look now: old look.

Line 978, prose:

> To see the finished-children rule in the tree, try the lab below: parent forks C with `join`, C forks its own child G with `join_none` and finishes, and later parent runs the cleanup statement. Run it once with `disable fork` and once with `wait fork`, and watch G's node: before you lock in each answer, predict what each statement does to G, then check (§9.6.1, §9.6.3).

Line 991, prose:

> `wait fork` and `disable fork` follow the dynamic parent-child tree, the one the process-tree pictures above draw.

In the component: the captions of visual 11.

Holds today: one scenario with a Variant switch for the cleanup statement; the tree above the lanes; G sits two steps in, under C, which sits under `parent`.

After the redraw (`process-views`): every sentence holds. As visual 11: G's plate sits two steps in, under C, under `parent` ("watch G's node"); the caller is focal at the pause, and after the reveal G's plate carries the statement's mark.

### 25 · Edge detector drill, opens on the bus change · line 1012

Gate id `TimingControlExplorer@1012`. Kind: interactive. Look now: old look.

Line 1010, prose:

> The explorer below opens on `bus` changing from `4'b0001` to `4'b0011`. Predict which controls wake before you reveal, then try the `@(a & b)` preset, where `b` changes but `a & b` does not, and the preset where `iff` meets `or`.

Line 1007, prose:

> - An edge event is detected on the least significant bit only, and a change in an operand that leaves the expression's value unchanged is no event (§9.4.2). `@(posedge bus)` on a vector watches `bus[0]`.

In the component: as visual 7.

Holds today: as visual 7, opened on the bus preset.

After the redraw (`timing-control-explorer`): every sentence holds. As visual 7, opened on the bus preset: the same drawing and the same focal declaration.

### 26 · A clocked iff guard · line 1014

Gate id `timing@1014`. Kind: kit. Look now: kit-drawn.

Line 1016, caption:

> Code: always @(posedge clk iff en) count <= count + 1; with int count starting at 0. Column k is rising edge k. en changes just after an edge, like a flop output, so its value at edge k is the one drawn just before that edge. The procedure wakes only at edges where en is 1 (✓: edges 0, 2, 3 and 5), and count steps up just after each of them, reaching 4 after edge 5. At edges 1, 4 and 6 en is 0, so count holds. en rising just after edge 1 wakes nothing: the guard is evaluated when clk rises, not when en changes (§9.4.2.3).

Holds today:

- Three rows: `clk`, `en`, `count` (a bus); seven edges.
- Four markers with the `pass` tone (✓), at edges 0, 2, 3 and 5; no marker at edges 1, 4 and 6.

After the redraw: kit-drawn, not redesigned (rule 7). Nothing was edited for it, in the lesson file or in the kit; its picture is the one of the plan. Its `--only` gate ends: `PASS — every required gate passed`.

## Routes embedding the interactives

From `grep -rl "<Name" content/curriculum` and the imports under `src`. Frozen lessons: `F1A`, `F1B`, `F1C`, the Core Data Types index, Structs, Unions and Enums, and Operators and Expressions. The Dynamic Structures index counts as released too; it embeds none of these components.

- `ProceduralBlocksSimulator` · `src/components/animations/ProceduralBlocksSimulator.tsx` · new look already (commits `f671ae67` and `669f7d7b`, for Why SystemVerilog): the frame is a `fig-panel`, the lanes sit in a well and use the figure tokens, and the time-zero waveforms use neutral plates and the rose hatch
  - `T1_Foundational/F1C_Why_SystemVerilog/index.mdx`: 1 (line 608, `scenario="decl-init-ready"`, the time-zero view) (released, frozen)
  - `T1_Foundational/F2C_Procedural_Code_and_Flow_Control/index.mdx`: 6 (lines 42, 88, 161, 278, 331, 856)
  - `T1_Foundational/F3A_Simulation_Semantics/index.mdx`: 3 (lines 140, 521, 1240)
  - `T1_Foundational/F3B_Scheduling_Regions/index.mdx`: 1 (line 505)
  - Also the page `/practice/visualizations/procedural-blocks`.
  - What the earlier work did not reach, and this lesson shows in four embeds: the single-run view. Its step card, thread table and code-line chips are in `ForkJoinVisualizer.tsx` and use palette literals; the lanes' bars are flat fills with no body, rim or shadow.
  - The released baseline of Why SystemVerilog holds four findings for `ProceduralBlocksSimulator@608`: G14 "missing a stage with depth" and G14 "first drawing pixels" (0.41% dark, 0.12% light, floor 5.5%), each in both themes. For this lesson the same findings would be failures, not baseline.
- `ForkJoinVisualizer` · `src/components/visuals/ForkJoinVisualizer.tsx` with `src/components/visuals/fork-join/ProcessTreeView.tsx` · old look (the frame is not a `fig-panel`; the tree sits on a card with border-coloured outlines; the explore and debug views use palette literals). The lanes inside it were restyled with the simulator
  - `T1_Foundational/F2C_Procedural_Code_and_Flow_Control/index.mdx`: 5 (lines 368, 372, 404, 826, 980)
  - `T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc.mdx`: 1 (line 181)
  - `T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx`: 1 (line 994)
  - `T2_Intermediate/I-SV-5_Synchronization_and_IPC/index.mdx`: 1 (line 781)
  - `T2_Intermediate/I-SV-5_Synchronization_and_IPC/events.mdx`: 1 (line 149)
  - `T2_Intermediate/I-UVM-1C_UVM_Phasing/index.mdx`: 1 (line 483)
  - `T2_Intermediate/I-UVM-3B_Advanced_Sequencing_and_Layering/interrupt-handling.mdx`: 1 (line 1023)
  - Also the page `/practice/visualizations/concurrency`.
  - Only this lesson uses the process tree (`treeView`) and the debug tab opened by `mode="debug"`. None of the other six lessons is released.
  - The file is also the source of the shared views `ProcessLanes`, `ProcessNarration`, `ThreadTable`, `ProcessLog`, `IpcPanel` and `ProcessTraceView`. Besides the simulator, three components that are in no job here import them: `IpcSmellClinic` (`F2D` ipc, lines 562, 581, 1187), `MailboxSemaphoreGame` (`F2D` ipc, lines 439, 812, 864; `I-SV-5` semaphores, lines 164, 215; `I-SV-5` mailboxes, line 151; `I-UVM-2B`, line 335) and `RunEndingExplorer` (`F2D` index, line 558; `F2E`, line 630; `F3A`, line 325). None of those lessons is released.
- `TimingControlExplorer` · `src/components/visuals/TimingControlExplorer.tsx` · old look (no figure token in the file)
  - `T1_Foundational/F2C_Procedural_Code_and_Flow_Control/index.mdx`: 3 (lines 274, 894, 1012)
  - `T1_Foundational/F3A_Simulation_Semantics/index.mdx`: 1 (line 131, `mode="wake"`)
  - Only this lesson uses the `events` and `intra` modes; only `F3A` uses the `wake` mode, a third view in the same file.
- `FsmEdgeStepper` · `src/components/visuals/FsmEdgeStepper.tsx` · old look (no figure token in the file); the waveform inside it is the kit's `CycleWaveform`
  - `T1_Foundational/F2C_Procedural_Code_and_Flow_Control/index.mdx`: 1 (line 600, `machine="seq-detect-101"`)
  - `T1_Foundational/F2C_Procedural_Code_and_Flow_Control/flow-control.mdx`: 1 (line 720, `machine="traffic-light"`)
  - The two machines are separate functions and separate diagrams in the one file. Flow Control is the next lesson in the list and is not released.
- `EventRegionGame` · `src/components/visuals/EventRegionGame.tsx` · old look (no figure token in the file)
  - `T1_Foundational/F2C_Procedural_Code_and_Flow_Control/index.mdx`: 1 (line 305, the quiz)
  - `T1_Foundational/F3B_Scheduling_Regions/index.mdx`: 2 (line 441, `items="first-read"`, the sorter; line 1449, the quiz as here)
  - The quiz and the sorter are separate functions in the one file. `F3B` is not released.
- `InterviewQuestionPlayground` (not a visual) · `src/components/curriculum/interactives/InterviewQuestionPlayground.tsx` · controls only
  - 111 lessons; 3 in this lesson. Listed so nobody edits it: all six frozen lessons embed it.

## Job list

No two jobs edit the same file. Kit figures 5, 14, 15, 18, 20 and 26 need no job. The four component jobs are independent of each other; there is one lesson-figures job, so it has no order to keep.

| Job | Kind | Visuals | Files |
| --- | --- | --- | --- |
| `process-views`: the lanes and the tree, in `ForkJoinVisualizer` and `ProceduralBlocksSimulator` | component | 1, 2, 4, 8, 10, 22, 11, 12, 13, 21, 24 | `src/components/visuals/ForkJoinVisualizer.tsx`<br>`src/components/visuals/fork-join/ProcessTreeView.tsx`<br>`src/components/animations/ProceduralBlocksSimulator.tsx`<br>`src/components/animations/procedural-blocks-data.ts` (the waveform's layout numbers only)<br>`tests/components/ForkJoinVisualizer.test.tsx`<br>`tests/components/ProceduralBlocksSimulator.test.tsx`<br>`tests/lib/procedural-blocks-data.test.ts` |
| `timing-control-explorer`: `TimingControlExplorer`, events and intra modes | component | 7, 23, 25 | `src/components/visuals/TimingControlExplorer.tsx`<br>`tests/components/TimingControlExplorer.test.tsx` |
| `fsm-edge-stepper`: `FsmEdgeStepper`, the 101 detector | component | 19 | `src/components/visuals/FsmEdgeStepper.tsx`<br>`tests/components/FsmEdgeStepper.test.tsx` |
| `event-region-game`: `EventRegionGame`, the quiz | component | 9 | `src/components/visuals/EventRegionGame.tsx`<br>`tests/components/EventRegionGame.test.tsx`<br>`tests/components/visuals/EventRegionGame.test.tsx` |
| `lesson-figures-1`: hand-drawn figures 3, 6, 16, 17 | lesson-figures | 3, 6, 16, 17 | `content/curriculum/T1_Foundational/F2C_Procedural_Code_and_Flow_Control/index.mdx` |

Not in any job's files: `src/components/mdx/lazy-mdx-interactives.ts` (the reserved heights of every component) and `tests/components/lazy-mdx-heights.test.ts`. A job keeps its component within 4 px of the reserved height; if a height has to change, it reports the measured numbers instead of editing those files. Also in no job's files: anything under `src/components/visual-system/` (the kit), the models under `src/lib/` (a drawing never invents state), `src/components/visuals/scheduler/` (shared with the F3B and F3C ladders), and the three components that import the shared process views (`IpcSmellClinic.tsx`, `MailboxSemaphoreGame.tsx`, `RunEndingExplorer.tsx`).

### `process-views`

Two components, one job, because the simulator imports its lanes, step card, thread table, log and trace view from `ForkJoinVisualizer.tsx`. Shared with `F1C` (released), `F2D` (index, ipc), `F2E`, `F3A`, `F3B`, `F3C`, `I-SV-5` (index, events, semaphores, mailboxes), `I-UVM-1C`, `I-UVM-2B`, `I-UVM-3B` interrupt-handling, and two practice pages.

What matters:

- The lanes are this lesson's recurring picture: ten of the eleven embeds draw them, and the one-glance table cites them twice. The tree is the picture of the cleanup section. Lanes, tree, the two kit trees (visuals 14, 15) and recap picture 16 should read as one family: a process is neutral glass with its label; its state carries the colour (running cyan ▶, finished emerald ✓, killed rose ✕ with the struck name).
- The simulator has the new look already: prove its six presets and fix what they show. From the source and the one capture opened, that is the single-run view: palette literals in the step card, the thread table, the code-line chips and the IPC panel; sky for "ready"; flat bars. The Why SystemVerilog baseline's two G14 findings must not appear for this lesson: the lanes need a stage with depth (bars as lit bodies with a rim and a shade, in a well) and a first drawing that differs from the before crop.
- `ForkJoinVisualizer` is old look: the frame, the tree (lit plates in a well, the caller raised, elbow lines as neutral structure), the explore view's verdict and order picker, and the debug view's cards.
- In visual 4 the words name the region badge. Draw the badge as a rung of the time-slot ladder (Active and NBA: active region set, cyan, solid; Postponed: read-only, slate, dashed), so that it visibly changes rung as the learner steps, and agrees with recap picture 6 and the game.

Traps:

- One declared focal part per embed. Lanes alone: the cursor. Tree and lanes together (368, 404, 980): a node of the tree, and the cursor then carries no declaration. The opened capture of 368 shows one node (`parent`) at the first step after the reveal, so a node exists from the start there; check 404 and 980. In 980 the prose names G's node, which does not exist at the first step.
- The words are frozen: the captions of the lanes, the tree and the waveform, every `aria-label` and the tree's hidden outline. "amber while blocked" binds the blocked bar's colour (see "Needs a reviewer decision"); "Dashed segment", "dashed cursor" and "Hatched" bind those marks.
- The exported views are drawn by three components outside this job and on thirteen other lesson pages. Keep their props compatible; a new option must default to today's behaviour. Released `F1C` (`ProceduralBlocksSimulator@608`) must gate at 0 new against its released baseline.
- What the gate reaches (read from its source, not run): it presses only buttons named "Reveal without predicting", "Reveal answer" or "Show without predicting". The lanes of the single-run view appear after that press; the outcome waveforms of visuals 2 and 22 are behind "Run every order of the ready processes", which it does not press; in visuals 13 and 24 the reveal button appears only at a pause, so the gate sees the first step only; visual 21 has no `<svg>`, so the job must mark its picture (`data-fig-art` on a stage) or the gate will report "No drawing isolated".
- Text scales with the drawing (rule 2): the lanes are 620 units wide with 12-unit text and a 620 px minimum, so the text grows above 12 px on a wide column; the tree may grow to 1.25 times its viewBox; the outcome waveform is 300 units with a 280 px minimum (12-unit text is about 11.2 px there) and its caption is 11 px. Not measured.
- Kit parts inside (not edited, recorded as kit-drawn parts under rule 7): `CodeTrace`, `PlaybackControls`, `PredictionPrompt`, `SegmentedControl`, `ValueChip`, `OutcomeGroups`, `HintLadder`, `VisualFrame`.
- Reserved heights are pinned per preset (for example 1827 px for the four-scenario tree embed, 1049 px for join variants, 809 px for fork in a loop, 1015 px for the debug tab).
- Amber is already "scheduler choice" in the step card and the order picker, and "testbench" in the code tags. Do not add a fourth use.

### `timing-control-explorer`

Three embeds, two modes. Shared with `F3A` (the `wake` mode, a third view in the same file). No released lesson embeds it.

What matters:

- Events mode (visuals 7, 25): the picture is the change and Table 9-2. Today the change is a line of text and the table is flat. The focal part is the table's cell for this change. Cells are neutral, told apart by ↑, ↓, – and the word; the current cell is the one lit mark. The before and after values can be drawn with the kit's value encodings (0 slate, 1 cyan, x rose hatch, z amber dashed) as long as the text keeps the same characters in the same order.
- Intra mode (visual 23): the picture is the timeline. The focal part is the process row, dashed while blocked. Value segments are multi-bit values (indigo). The read and write marks follow the "Read vs write location" row or stay neutral, in agreement with recap picture 6 (see the colour table).

Traps:

- Events mode has no `<svg>`, no `role="img"` and no stage, so the gate has nothing to isolate. The job gives the picture a stage and marks it (`data-fig-art`).
- In intra mode the focal part appears only after two reveals; the second prediction mounts after the first is revealed, and the gate presses the reveal buttons it finds once. Check what G14 sees, and declare the focal part where it is visible after one reveal, or report it for a line in this report.
- Text scales with the drawing (rule 2): the timeline is 340 units wide with 10 and 11-unit text, in a two-column grid whose cells can be 280 px wide (about 8.2 and 9.1 px there) and up to 560 px (about 18 px). Use `src/hooks/useSvgFontSize.ts`. Not measured.
- The caption binds the shapes: circle, diamond, triangle, dashed. Colours are free; today the read is amber and the write emerald, which are not their protected meanings.
- The "wakes" border after the reveal is emerald today: emerald means match, not "wakes". The notes are cyan-bordered; cyan means active.
- Shared helpers in the file (`Note`, `BitButton`, `Fold`, the button classes) also draw the `wake` mode of `F3A`: capture that embed before and after. Its own lanes and table are left for `F3A`'s lesson.
- Reserved heights: 711 px (events), 715 px (intra), 692 px (the sensitivity preset); 1105 and 1242 px on a phone.

### `fsm-edge-stepper`

One embed. Shared with Flow Control (the traffic light, a separate machine in the same file). No released lesson embeds it.

What matters:

- The state diagram is the picture, and it is the same machine as hand-drawn figure 17 a few lines above. The two must agree: neutral glass states, neutral labelled arcs, the same layout idea (three states in a row, loops above, returns below). Cyan belongs to the stepper's states: the current state (`now`) is the focal part, and after a reveal the taken arc is lit with it.
- The frame, the stream bits, the prediction card and the feedback card take the tokens; the prediction stays amber.

Traps:

- The waveform under the diagram is the kit's `CycleWaveform`: kit-drawn, not redesigned (rule 7). It appears after the first revealed edge, so the gate's revealed state holds one own drawing and one kit drawing.
- Text scales with the drawing (rule 2), and is small: state names 10 units, "det=1" and "now" 8.5 units, arc labels 11 units in a drawing 344 units wide (412 for the four-state Moore variant, which has its own sizes), capped at 520 px and placed in a two-column grid whose cells can be 300 px wide (about 8.7 and 7.4 px there). Use `useSvgFontSize`. Not measured.
- The diagram's accessible name says "The table below lists every arc.": the table stays below it.
- The traffic-light diagram in the same file fills its lamps with rose, emerald and amber, protected hues used as categories. That is Flow Control's question; here, only what the two machines share (button classes, the predict chip, the verdict line, the choice group) may change, and Flow Control's embed is captured before and after.
- Reserved height: 1737 px (2429 px on a phone).

### `event-region-game`

One embed. Shared with `F3B` (one sorter embed and one quiz embed). No released lesson embeds it.

What matters:

- The lesson calls the picture "the full nine-region ladder" and the component says "Place each event on the time-slot ladder", but the nine buttons sit in a grid that fills two to five columns, so they read as a grid. Draw them as the ladder: rungs in time-slot order, each a lit plate in its family's encoding from `visual-language.md` (read-only slate and dashed; active set cyan; Observed sky; reactive set violet), at rest until an answer. After an answer: correct emerald ✓, a wrong pick rose ✕, the rest dimmed. No focal part before an answer.
- It is the same ladder as recap picture 6 (three of its rungs) and the simulator's region badge.

Traps:

- The picture is behind "Start Challenge", which the gate does not press, and the opening view holds no drawing. Expect a "No drawing isolated" decision line from G14; the capture tool's `--states all` does reach the started state (the "before" captures show it). The job proves the started state by capture at four widths in both themes.
- Adding the ladder to the opening view would add visible words there (G2).
- A one-column ladder is taller than the grid. The reserved height (334 px, 370 px on a phone) covers the opening view only; say what the started state measures.
- The sorter (`RegionSorter`, `F3B` line 441) is in the same file with its own rungs. It is not in this lesson: change only what the two share, and capture both `F3B` embeds before and after.
- The file has literal palette classes throughout (cyan-700 on the start button, emerald and rose on the feedback).

### `lesson-figures-1`

Four hand-drawn figures, in page order: 3 (line 120), 6 (line 220), 16 (line 491), 17 (line 517). Apply the three edits of the edit list first, or carry them onto the redrawn parts.

What matters:

- Each figure restates a picture that a component or the kit draws on the same page, so it uses that picture's vocabulary: figure 3 the kit's timing figures (a screen as a well, a label column, one-bit traces slate low and cyan high, the rose hatch for x); figure 6 the time-slot ladder (the game and the simulator's region badge); figure 16 the lanes; figure 17 the stepper's state diagram.
- Figure 3: `q` is the lit trace and `en` and `d` rest. The open window is a neutral shaded band across all three rows, with its dashed edges. The `x` sits on a knockout over the hatch.
- Figure 6: three rungs as plates, the NBA rung raised as the focal part; Active and NBA solid in the active set's cyan, Postponed slate and dashed and flat. Keep `<=` as two characters (ligatures off).
- Figure 16: no focal part and no glow. The three children are quiet solid marks with their ✓ in emerald; the three dotted resume lines carry the idea and are drawn alike.
- Figure 17: neutral glass states and neutral arcs; the focal arc heavier, in the tier colour with a glow, with its label in the tier's text colour (`DESIGN.md` section 14, rule 1: a hand-drawn focal mark that carries its own label). No cyan and no emerald.

Traps:

- No figure has a `<title>`, so none gets a title strip (rule 12). Figure 17 has no caption either and gets none.
- Figure 17 is a bare `<svg>`. With two compositions the gate would count two drawings unless both sit in one `<figure>`: wrap it in a `<figure>` with the panel, with no role or aria attribute on the wrappers, and keep the blank lines around it.
- Figures 6 and 16 are the children of `<VisualRecap>`, which is already glass: no panel of their own, one composition each, as in the released recaps. The card's picture cell can be 280 px wide; `data-recap-picture="wide"` on the svg asks for 360 px cells.
- Text is 10 to 12 units in drawings 320 to 400 units wide, capped at 360 to 440 px. By calculation it is under 11 px on a 390 px phone in figure 17 (400 units in about 340 px: 10-unit text is about 8.5 px) and in the recap pictures (10-unit text at about 1:1), and on a desktop the figures fill about half of the lesson column. Not measured. Rule 2 and `DESIGN.md` section 14 ("Compose to the column, and again for a phone") apply to figures 3 and 17.
- G2 compares each drawing's list of text strings and their order, and the `aria-label`, in every composition. A legend chip with words would add words.
- Pattern, marker and gradient ids must be unique per composition (`f2c-latch-x`, `f2c-rung-arrow`, `f2c-fsm-arrow` exist today; the phone copy's ids end in `-s`).
- Every added line moves the line numbers of the visuals below it: update the `no focal part:` lines of this report and tell the lead the new ids.

## Self-review checklist

Rules are numbered as in section 3 of `CODEX-TASK-2-2026-11-20.md`. Each cell becomes "ok" or a note with what changed. Filled in on 2026-12-07 by the lead, from each job's final message and its own look. Embeds of one component share their notes. "ok against BEFORE" means the visual was compared with its capture from before any edit. A kit figure was not edited, so its cells say so.

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 · Procedures over time | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the time axis ends 24 units before the edge, so the mark after a bar at the run's last time is not cut | lanes text set with `useSvgFontSize`: 12 px at 390, 13 px at 1440, measured (it scaled with the drawing) | ok: every mark keeps its colour and dash, so the lanes' caption stays true | ok: see "After the redraw" | lanes: label plates and bars are lit bodies (rim, shade) in recessed tracks; a bar casts no shadow (lead fix) | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip` | blocked is amber in the lanes only (option A) and neutral in the thread table; the running chip on a code line is neutral; palette literals replaced by tokens | running cyan ▶, blocked amber ⏸, finished emerald ✓, killed rose ✕; read in both themes | ok: the cursor's glow is a band behind the dashed line; G17 passes | ok: no ordered shading | ok: G2 passes |
| 2 · always_comb against always @* at time 0 | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the time axis ends 24 units before the edge, so the mark after a bar at the run's last time is not cut | lanes text set with `useSvgFontSize`: 12 px at 390, 13 px at 1440, measured (it scaled with the drawing); outcome waveform text holds about 12 px | ok: every mark keeps its colour and dash, so the lanes' caption stays true | ok: see "After the redraw" | lanes: label plates and bars are lit bodies (rim, shade) in recessed tracks; a bar casts no shadow (lead fix) | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip`, `OutcomeGroups` | blocked is amber in the lanes only (option A) and neutral in the thread table; the running chip on a code line is neutral; palette literals replaced by tokens | running cyan ▶, blocked amber ⏸, finished emerald ✓, killed rose ✕; read in both themes | ok: the cursor's glow is a band behind the dashed line; G17 passes | ok: no ordered shading | ok: G2 passes |
| 3 · The latch over time | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; same viewBox | ok: 11.5 to 12 units in a 400 px drawing, 11.5 to 12 px at 390 (one drawing, no phone copy) | ok: the caption names the shaded window and the hatch, both kept; no legend | ok: see "After the redraw" | a waveform screen: recessed screen, label column, `q` the lit trace (heavier line, level gradient, trace band) | ok against BEFORE; open glass beside the 400 px drawing at wide widths (reviewer) | hand-drawn, no kit part | one-bit traces slate low and cyan high as the kit's timing figures; x rose hatch; the window neutral | x (hatched) against known; open window against closed | soft glow: with the full glow the `q` outline fell to 2.85:1 in light, so the outline was put first | ok: no ordered shading | ok: G2 passes |
| 4 · The swap, <= against = | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the time axis ends 24 units before the edge, so the mark after a bar at the run's last time is not cut | lanes text set with `useSvgFontSize`: 12 px at 390, 13 px at 1440, measured (it scaled with the drawing) | ok: every mark keeps its colour and dash, so the lanes' caption stays true | ok: see "After the redraw" | lanes: label plates and bars are lit bodies (rim, shade) in recessed tracks; a bar casts no shadow (lead fix) | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip` | blocked is amber in the lanes only (option A) and neutral in the thread table; the running chip on a code line is neutral; palette literals replaced by tokens | running cyan ▶, blocked amber ⏸, finished emerald ✓, killed rose ✕; read in both themes; the region badge shows the step's rung (solid cyan frame, or dashed slate for Postponed) | ok: the cursor's glow is a band behind the dashed line; G17 passes | ok: no ordered shading | ok: G2 passes |
| 5 · Two-stage shift register | not edited | not edited | not edited | not edited | not edited | not edited | kit-drawn, not redesigned (`TimingDiagram`) | not edited | not edited | not edited | not edited | ok: G2 passes, nothing edited |
| 6 · Recap picture: one time slot in three rungs | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; `data-recap-picture="wide"` keeps the card at 360 px or more | ok: 11.5 to 12.5 units, 11 px or more at 390 | ok: no legend; ▼ and ◆ neutral | ok: see "After the redraw" | three plates: Active at rest, NBA raised (full body, heavier outline, deeper shadow), Postponed flat and dashed | ok against BEFORE | the card is the kit's `VisualRecap`, not edited; the picture is hand-drawn | cyan = active region set (Active, NBA); slate dashed = read-only (Postponed); arrows neutral | the NBA rung reads as the lit one in both themes | ok: glow under the NBA plate, outline 2.5; G17 passes | ok: no ordered shading | ok: G2 passes |
| 7 · Edge detector drill, the reset | ok: looked at 390 and 1440 in both themes; G11 and G12 pass | ok: HTML text, no `<svg>`; nothing under 11 px at 390 (G6) | the cell of this change went from an amber ring to the one lit cyan cell; no key or sentence names its colour | ok: see "After the redraw" | "The change" in a recessed well; Table 9-2 cells neutral glass on a well, the cell of this change a lit body | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `SegmentedControl`, the kit's value styles on the bit buttons | posedge and negedge were cyan and violet as categories: now neutral glass told apart by ↑ ↓ – and the word; cyan = wakes (active); emerald and rose = your tick | wakes against does not wake, your tick ✓ against ✕, the current cell; read in both themes | ok: soft glow on the lit cell, 2 px outline; G17 passes | ok: no ordered shading | ok: G2 passes |
| 8 · Edge against level | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the time axis ends 24 units before the edge, so the mark after a bar at the run's last time is not cut | lanes text set with `useSvgFontSize`: 12 px at 390, 13 px at 1440, measured (it scaled with the drawing) | ok: every mark keeps its colour and dash, so the lanes' caption stays true | ok: see "After the redraw" | lanes: label plates and bars are lit bodies (rim, shade) in recessed tracks; a bar casts no shadow (lead fix) | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip` | blocked is amber in the lanes only (option A) and neutral in the thread table; the running chip on a code line is neutral; palette literals replaced by tokens | running cyan ▶, blocked amber ⏸, finished emerald ✓, killed rose ✕; read in both themes | ok: the cursor's glow is a band behind the dashed line; G17 passes | ok: no ordered shading | ok: G2 passes |
| 9 · The scheduler game | one column of rungs instead of a grid: the started state is taller (see "Heights"); G11 and G12 pass | ok: HTML text, no `<svg>` | ok: no legend; each family keeps its encoding (slate dashed, cyan, sky, violet) | ok: see "After the redraw" | nine lit rungs (body, rim, shadow) between two rails on a recessed well | ok against BEFORE at 390 and 1440; dimmed rungs are at 60% (50% before) | kit part inside not edited: `CodeTrace` | region families as in the F3B ladder; Observed uses the `--info` hue (no sky figure token: kit request); answer states emerald and rose | correct: raised emerald plate with ✓; wrong: raised rose plate with ✕, a read-only rung keeps its dashed outline; the rest dimmed | ok: no glow; raised by body and shadow | ok: time-slot order top to bottom, no shading scale | ok: G2 passes |
| 10 · Fork timing | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the time axis ends 24 units before the edge, so the mark after a bar at the run's last time is not cut | lanes text set with `useSvgFontSize`: 12 px at 390, 13 px at 1440, measured (it scaled with the drawing) | ok: every mark keeps its colour and dash, so the lanes' caption stays true | ok: see "After the redraw" | lanes: label plates and bars are lit bodies (rim, shade) in recessed tracks; a bar casts no shadow (lead fix) | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip` | blocked is amber in the lanes only (option A) and neutral in the thread table; the running chip on a code line is neutral; palette literals replaced by tokens | running cyan ▶, blocked amber ⏸, finished emerald ✓, killed rose ✕; read in both themes | ok: the cursor's glow is a band behind the dashed line; G17 passes | ok: no ordered shading | ok: G2 passes |
| 11 · Join variants, with the process tree | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the time axis ends 24 units before the edge, so the mark after a bar at the run's last time is not cut | lanes text set with `useSvgFontSize`: 12 px at 390, 13 px at 1440; the tree's text is 13 px or more at both, measured | ok: every mark keeps its colour and dash, so the lanes' caption stays true | ok: see "After the redraw" | lanes: label plates and bars are lit bodies (rim, shade) in recessed tracks; a bar casts no shadow (lead fix); tree: lit plates on a recessed stage, the current node raised | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip` | blocked is amber in the lanes only (option A), neutral in the tree and the thread table; elbow lines neutral; order picker and prediction amber (scheduler choice, prediction) | running cyan ▶, blocked amber ⏸, finished emerald ✓, killed rose ✕; read in both themes; in the tree the current node is raised and the caller has the heavier outline | ok: soft glow under the current node, its outline stays heavier; G17 passes | ok: no ordered shading | ok: G2 passes |
| 12 · Fork in a loop | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the time axis ends 24 units before the edge, so the mark after a bar at the run's last time is not cut | lanes text set with `useSvgFontSize`: 12 px at 390, 13 px at 1440, measured (it scaled with the drawing) | ok: every mark keeps its colour and dash, so the lanes' caption stays true | ok: see "After the redraw" | lanes: label plates and bars are lit bodies (rim, shade) in recessed tracks; a bar casts no shadow (lead fix) | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip` | blocked is amber in the lanes only (option A) and neutral in the thread table; the running chip on a code line is neutral; palette literals replaced by tokens | running cyan ▶, blocked amber ⏸, finished emerald ✓, killed rose ✕; read in both themes | ok: the cursor's glow is a band behind the dashed line; G17 passes | ok: no ordered shading | ok: G2 passes |
| 13 · Timeout cleanup, four scenarios | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the time axis ends 24 units before the edge, so the mark after a bar at the run's last time is not cut | lanes text set with `useSvgFontSize`: 12 px at 390, 13 px at 1440; the tree's text is 13 px or more at both, measured | ok: every mark keeps its colour and dash, so the lanes' caption stays true | ok: see "After the redraw" | lanes: label plates and bars are lit bodies (rim, shade) in recessed tracks; a bar casts no shadow (lead fix); tree: lit plates on a recessed stage, the current node raised | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip` | blocked is amber in the lanes only (option A), neutral in the tree and the thread table; elbow lines neutral; order picker and prediction amber (scheduler choice, prediction) | running cyan ▶, blocked amber ⏸, finished emerald ✓, killed rose ✕; read in both themes; in the tree the current node is raised and the caller has the heavier outline; reached nodes carry ✕ killed, ⧖ waited for or ↩ forced out | ok: soft glow under the current node, its outline stays heavier; G17 passes | ok: no ordered shading | ok: G2 passes |
| 14 · Without the wrapper | not edited | not edited | not edited | not edited | not edited | not edited | kit-drawn, not redesigned (`ArchitectureDiagram`) | not edited | not edited | not edited | not edited | ok: G2 passes, nothing edited |
| 15 · With the wrapper | not edited | not edited | not edited | not edited | not edited | not edited | kit-drawn, not redesigned (`ArchitectureDiagram`) | not edited | not edited | not edited | not edited | ok: G2 passes, nothing edited |
| 16 · Recap picture: three children and three resume times | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the time origin moved 10 units right, clear of the screen's edge | ok: 11.5 units, `data-recap-picture="wide"`, 11 px or more at 390 | ok: "Dotted lines: when the parent resumes" stays true, the three lines are dotted and alike | ok: see "After the redraw" | children are neutral glass plates (outline, rim, shadow) on a screen with a label column | ok against BEFORE after the lead fix (the first dotted line had doubled the screen's edge) | the card is the kit's `VisualRecap`, not edited; the picture is hand-drawn | children neutral; ✓ emerald (finished); the parent row dashed; no amber for blocked (option A) | finished ✓ reads in both themes | ok: no glow, no focal part | ok: no ordered shading | ok: G2 passes |
| 17 · State diagram of the 101 detector | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; same viewBox; arcs re-routed so no label overlaps an arc | ok: 13.5 units in a 400-unit drawing, about 11.5 px at 390 (one drawing, no phone copy) | ok: no legend | ok: see "After the redraw" | states are glass circles with rim and shadow; the detecting arc is the lit trace | better than BEFORE: `1 / detected = 1` overlapped the long arc there | hand-drawn, no kit part; the figure gets a panel and a stage, no title strip | states and arcs neutral; the focal arc in the tier colour, not cyan, emerald or indigo | the one heavier arc reads as the focal one in both themes | ok: glow under the arc, 3 px line; G17 passes | ok: no ordered shading | ok: G2 passes; no caption or title added |
| 18 · The 101 detector on the worked bench's input pattern | not edited | not edited | not edited | not edited | not edited | not edited | kit-drawn, not redesigned (`TimingDiagram`) | not edited | not edited | not edited | not edited | ok: G2 passes, nothing edited |
| 19 · 101 detector, edge by edge | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the four-state Moore diagram fits a 322 px column without scrolling | diagram text set with `useSvgFontSize`: 11.5 px at 390 and 1440 (7.4 to 8.7 px at 390 before); Moore variant 11.1 px at 390 | ok: the current state stays cyan with `now`, the taken arc cyan with ▶; no key names another colour | ok: see "After the redraw" | states are glass circles (body, rim, shadow) in a recessed well; the current state a lit cyan body | better than BEFORE at 390 (text was under 9 px); ok at 1440 | `CycleWaveform` inside is kit-drawn, not redesigned; `CodeTrace` not edited | arcs neutral, never indigo; cyan = current state and taken arc (active) and the logic-1 keys; amber = prediction and the pending edge | current state, taken arc, pressed key, correct and wrong feedback; read in both themes | ok: soft glow, 3 px outline; G17 passes | ok: no ordered shading | ok: G2 passes |
| 20 · The worked bench: who forks whom | not edited | not edited | not edited | not edited | not edited | not edited | kit-drawn, not redesigned (`SequenceDiagram`) | not edited | not edited | not edited | not edited | ok: G2 passes, nothing edited |
| 21 · Debug: the monitor that went silent | ok: looked at 390 and 1440 in both themes; G11 and G12 pass | ok: HTML text, no `<svg>` in the debug tab | ok: no legend | ok: see "After the redraw" | the symptom card is a lit rose stage; the fix choices, the result cards and the review line are plates (cyan when chosen, neutral, emerald or rose) | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `CodeTrace`, `SegmentedControl` | rose = the failing symptom, "Not this one" and a failed review; emerald = "Found it" and a passed review (the review line was amber); a chosen fix cyan; suspect chips neutral, in the code panel's colours | picked line ✓ culprit or ✕ not it; chosen fix; ✓ or ✕ per criterion; read in both themes | ok: no glow | ok: no ordered shading | ok: G2 passes |
| 22 · Reset at time 0 | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the time axis ends 24 units before the edge, so the mark after a bar at the run's last time is not cut | lanes text set with `useSvgFontSize`: 12 px at 390, 13 px at 1440, measured (it scaled with the drawing); outcome waveform text holds about 12 px; chips in the time-zero trace 11 px (10 px before) | ok: every mark keeps its colour and dash, so the lanes' caption stays true | ok: see "After the redraw" | lanes: label plates and bars are lit bodies (rim, shade) in recessed tracks; a bar casts no shadow (lead fix) | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip`, `OutcomeGroups` | blocked is amber in the lanes only (option A) and neutral in the thread table; the running chip on a code line is neutral; palette literals replaced by tokens | running cyan ▶, blocked amber ⏸, finished emerald ✓, killed rose ✕; read in both themes | ok: the cursor's glow is a band behind the dashed line; G17 passes | ok: no ordered shading | ok: G2 passes |
| 23 · Intra-assignment timing | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the faint rules between the rows ran through the labels and were removed | timeline text set with `useSvgFontSize`: 12 to 12.5 px at 390 and 1440 in all five forms (10-unit text before) | the read circle, the write diamond and the next-statement triangle are neutral (were amber and emerald): the key names shapes and "Dashed", all kept | ok: see "After the redraw" | value segments are objects (body, rim, shadow); the process row is a raised lane on a recessed well | ok against BEFORE at 390 and 1440 in both themes | kit part inside not edited: `SegmentedControl` | indigo = data values; blocked is a dashed neutral line (was amber); running cyan; the clock neutral | blocked (dashed) against running (cyan, trace band); read in both themes | ok: trace band behind the running line; G17 passes | ok: no ordered shading | ok: G2 passes |
| 24 · Finished child, running grandchild | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; lead fix: the time axis ends 24 units before the edge, so the mark after a bar at the run's last time is not cut | lanes text set with `useSvgFontSize`: 12 px at 390, 13 px at 1440; the tree's text is 13 px or more at both, measured | ok: every mark keeps its colour and dash, so the lanes' caption stays true | ok: see "After the redraw" | lanes: label plates and bars are lit bodies (rim, shade) in recessed tracks; a bar casts no shadow (lead fix); tree: lit plates on a recessed stage, the current node raised | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `CodeTrace`, `PredictionPrompt`, `PlaybackControls`, `SegmentedControl`, `ValueChip` | blocked is amber in the lanes only (option A), neutral in the tree and the thread table; elbow lines neutral; order picker and prediction amber (scheduler choice, prediction) | running cyan ▶, blocked amber ⏸, finished emerald ✓, killed rose ✕; read in both themes; in the tree the current node is raised and the caller has the heavier outline; G's plate carries the statement's mark after the reveal | ok: soft glow under the current node, its outline stays heavier; G17 passes | ok: no ordered shading | ok: G2 passes |
| 25 · Edge detector drill, the bus change | ok: looked at 390 and 1440 in both themes; G11 and G12 pass; same drawing as visual 7 | ok: HTML text, no `<svg>`; nothing under 11 px at 390 (G6) | the cell of this change went from an amber ring to the one lit cyan cell; no key or sentence names its colour | ok: see "After the redraw" | "The change" in a recessed well; Table 9-2 cells neutral glass on a well, the cell of this change a lit body | ok against BEFORE at 390 and 1440 in both themes | kit parts inside are not edited: `SegmentedControl`, the kit's value styles on the bit buttons | posedge and negedge were cyan and violet as categories: now neutral glass told apart by ↑ ↓ – and the word; cyan = wakes (active); emerald and rose = your tick | wakes against does not wake, your tick ✓ against ✕, the current cell; read in both themes | ok: soft glow on the lit cell, 2 px outline; G17 passes | ok: no ordered shading | ok: G2 passes |
| 26 · A clocked iff guard | not edited | not edited | not edited | not edited | not edited | not edited | kit-drawn, not redesigned (`TimingDiagram`) | not edited | not edited | not edited | not edited | ok: G2 passes, nothing edited |

## Kit requests

From reading the source; nothing here was measured. None goes to a job.

1. `TimingDiagram` (`src/components/mdx/DiagramKit.tsx`, over `CycleWaveform`): no focal declaration. Visual 5's focal part is one row at one edge (`q2 A→B` at edge 2) and visual 18's is one edge of three marked alike (edge 4). Request: a `focus` that names a signal, an edge or both, drawn as the kit's focal treatment, and G2 and `scripts/check-mdx.mjs` accepting it as they accept `focus` on an architecture figure.
2. `BlockDiagram` (`src/components/visual-system/BlockDiagram.tsx`, line 613): `focus` is used only on a part in the normal state. In visual 14 the caption's part, the monitor, is in the `error` state like the timer, so the two killed parts are drawn alike. Request: a way to raise the focal one among parts in a state (the heavier outline and the deeper shadow, keeping the state's colour).
3. `SequenceDiagram`: no `focus`. Visual 20 names no focal part, so this lesson adds no new case; the request stands from the Operators and Expressions report ("Kit requests", visual 28, items 1 to 3).
4. `ValueChip` (`src/components/visual-system/ValueChip.tsx`), in "Values after this step" of the process views: an `int` such as `count` holding 0 or 1 is drawn as a logic-0 or logic-1 bit. The request stands from the Dynamic Structures report ("Kit requests", `array-method-explorer`, item 1): a way to draw a value as a multi-bit value whatever it holds.
5. `CycleWaveform` inside `FsmEdgeStepper` (visual 19): kit-drawn part, not redesigned. No request until the stepper's job has measured it.

Added after the draw (2026-12-07):

6. A sky figure token. The game (visual 9) draws the Observed region in sky, the family colour the F3B ladder uses, and the figure tokens have none. The job used the `--info` hue (`border-info` and a low-alpha `hsl(var(--info) / …)` body), which follows the theme and passes G7; in light mode it reads grey-blue rather than sky. Request: `fig-sky` with its fill and text tokens, or a ruling that Observed takes another encoding.
7. `PredictionPrompt` (kit): its amber is written as palette literals. The process views' own prediction and order cards now take amber from the figure tokens, so the kit's prompt is the one amber card on these pages that does not follow the tokens. Request: the same tokens in the kit's prompt.
8. Item 5, now measured by the full gate: it prints kit notes for the waveform inside the stepper (visual 19), of the same kind as for the kit's timing figures on this page (visuals 5, 18 and 26). For the stepper: the state label `S_IDLE` at 2.54:1 in dark and 2.10:1 in light (G5) and at 10.5 px on a phone, a tick label at 10 px on a phone (G6), and the label crossing a grid line (G12). They are notes and fail nothing. The job did not change the waveform. Request: the waveform's labels at 11 px on a phone and at the text floor.
9. `FidelityBadge` (kit) and the gate's order of events, which is what fails G10 on this page (under "The full lesson gate"). The badge's "Assumptions and limits" is a `<details>`. The gate opens every `<details>` of the lesson right after network idle, before React has hydrated most of the page's lazy interactives, and React then logs "Extra attributes from the server: open". Request, one of two: the gate waits until every lazy interactive has hydrated before it opens them, or the kit's `<details>` carries `suppressHydrationWarning`. The stepper's own `<details>` raised the same kind of warning in one pair of the second run; the first way covers it, the second needs the same attribute there (one line in `FsmEdgeStepper.tsx`, not made in this run because G10 would still fail on the kit's).

## Needs a reviewer decision

1. **What colour is a blocked process?** The lanes (`ProcessLanes`) draw a blocked process's bar and its ⏸ in amber, and their caption says so: "bar = alive (amber while blocked)". The thread table writes "blocked" in amber too. `visual-language.md` gives amber to Z, testbench, scheduler choice, prediction and event origin, and has no row for a waiting process, so this is a protected hue used for a category (rule 8). It cannot simply go: the caption is component text that G2 protects, and the released Why SystemVerilog page shows the lanes with it. On this page the same amber also means testbench (the code tags, and the resting parts of the two kit trees) and scheduler choice (the step card and the order picker). The tree (`ProcessTreeView`) already draws blocked neutral, with ⏸, and says why in a comment.
   - Option A: amber means blocked only where the caption says so (the lanes' bar and ⏸); the thread table, the tree and recap picture 16 are neutral with ⏸.
   - Option B: amber means blocked in every process view (lanes, table, tree), which is consistent inside the component and spreads the category use.
   - Option C: the lanes' caption loses "(amber while blocked)" and blocked becomes neutral everywhere. This changes visible words of a shared component and the released page's drawing, so it needs the owner.
   - Default if no ruling comes before `process-views` starts: option A.

Added after the draw (2026-12-07). Each item is something the jobs or the lead decided and a reviewer may overrule.

2. **Blocked colour: option A was taken**, the default of item 1. Amber means blocked only on the lanes' bar and its ⏸. The thread table writes "blocked" in neutral text, the tree draws a blocked plate neutral, and recap picture 16 has no amber.
3. **The running chip on a code line is neutral, not cyan.** The code panel is dark in both themes, so a chip in the figure's cyan would follow the page theme and lose contrast in light mode. The chip of the running process is bold and filled in the code panel's own colours; the line's cyan band and the thread table's cyan "▶ running" are unchanged.
4. **The lanes' frame is a faint hairline.** Tick labels scrolled out of view inside the lanes were measured against the frame's edge and failed G5 on two embeds; with the hairline they pass, and the well's ground carries the stage. The tree's frame keeps the stronger outline, so the two frames of a tree embed differ.
5. **A lane bar casts no shadow** (lead fix). The gate measures a solid mark against what remains when the mark is hidden, and a blurred shadow remained. The plates still cast one.
   The lanes' time axis is also 3% shorter (second lead fix, under "What each job drew"): this moves every tick and bar of every lanes drawing on the 15 lesson pages and two practice pages that draw them, by up to 14 units of 620.
6. **Tree embeds: the focal part falls back to the lanes' cursor** on a step where no node of the tree is current, so there is always exactly one.
7. **Debug tab (visual 21):** the review line went from amber to emerald or rose by result, and the "Model assumption" chip from amber to a neutral dashed chip, so that amber is not given one more meaning on this page.
8. **Literal colour classes left on untouched lines.** The full gate notes 36 of them on lines the redraw did not change; none is new, so G7 passes. By file: 7 in `ProceduralBlocksSimulator.tsx` (one chip group in the dark code panel), 1 in `ForkJoinVisualizer.tsx` (`text-cyan-200` in the output log), 10 in `TimingControlExplorer.tsx` (buttons, checkboxes and sliders, two of them in the wake lab that this lesson does not embed) and 18 in `FsmEdgeStepper.tsx` (the amber button, rose text, and the traffic light's lamps and arcs, which were left as they were). The amber of the kit's `PredictionPrompt` is kit request 7.
9. **States after a reveal are taller in places** (numbers under "Heights"). The reserved heights are for the opening view and are met.
10. **Events drill (visuals 7, 25):** the before and after values in "The change" are not drawn as value encodings, because that would split a line that four tests find as one text. The cell of this change is cyan (active), where it had an amber ring.
11. **Intra timeline (visual 23):** the read circle, the write diamond and the next-statement triangle are neutral, where they were amber and emerald; the caption names their shapes. An empty process lane is drawn before the reveals, so that the focal part exists in the state the gate sees; it shows nothing of the answer.
12. **Figure 3:** the glow under `q` is the soft one, because the full glow took the trace's outline under 3:1 in light mode. At wide widths the 400 px drawing sits centred in a full-width panel with open glass on both sides, as the released figures of F2A do.
13. **Figure 16:** the lead moved the time origin 10 units right (see "What each job drew").
14. **The game (visual 9):** the started state is one column and so taller than the grid was. Observed uses the `--info` hue (kit request 6). Dimmed rungs are at 60%. The gate prints a REVIEW line for G14, "No drawing isolated", at 1440: the ladder is behind "Start Challenge", which the gate does not press, as the plan's risks said.
15. **The stepper (visual 19):** the 1 keys of the input stream are solid cyan, bright in dark mode, and the 0 keys are quiet with slate text; the job gives gate G15 as the reason (3:1 between an active key and an inactive sibling). On a phone the opening view is 2 px taller than its reserved height. The lead tightened the Moore layout (see "What each job drew").
16. **The traffic light.** `FsmEdgeStepper.tsx` also holds Flow Control's machine. Its frame was left unchanged: with the new panel behind the lamps, that lesson's G5 minimum fell from 2.31:1 to 2.24:1. Its three failing gates are those from before any edit.
17. **Failures in other lessons that this run did not cause and did not fix** are listed under "Other lessons that embed the changed components". They are in files outside this plan.
18. **`npx eslint` on the lesson's MDX file** reports 30 `react/jsx-no-undef` errors for components the page supplies (`BeforeYouStart`, `ProceduralBlocksSimulator`, `VisualRecap` and others). They are not in the figures, and `check-mdx` is the check that applies to the file.
19. **What the capture tool reaches.** Its "all states" pass presses the first controls it finds, and "play" depends on time, so the step it stops on differs from run to run, and it switches programs in a picker. It never reaches a late step, a second reveal or the stepper's presets. The lead's driven states cover those; a reviewer who wants every state of every program has to drive them.
20. **The game's opening view reads as "old" to the full gate's look survey (G1).** The opening view is one paragraph and "Start Challenge" inside the new panel. It holds no drawing, so it holds no figure token, and the survey asks one of every embed. G14 has a review line for this case ("No drawing isolated"); G1 has none. The plan kept the ladder out of the opening view because it would add visible words there, and "No region is drawn before it is pressed" is in the plan's contract for this visual. Ways out, each for a reviewer: a picture of the ladder without words in the opening view (it changes the opening view, and its reserved height unless it fits beside the button); an exception in the gate; or G1 left failing on this embed. The quiz embed of Scheduling Regions has the same opening view.
21. **G10 fails on a warning that the gate's own order of events raises**, not on a fault of the page (under "The full lesson gate"). It was there before the redraw. It needs the kit or the gate: kit request 9.
22. **The gate's JSON of the full run is not committed.** The gate writes `F2C_Procedural_Code_and_Flow_Control.partial.json` beside this report. It holds a temporary folder path of the cloud machine, so it stays with the run's evidence; its 17 lines are in "Results".

## Risks

- **One file, many pages.** `ForkJoinVisualizer.tsx` holds the views that `ProceduralBlocksSimulator` and three components outside this plan draw. A change there shows on the released Why SystemVerilog page, on thirteen other lesson pages and on two practice pages.
- **What the gate can reach.** Read from the gate's source, not run: the game's ladder is behind "Start Challenge"; the intra timeline's focal part needs two reveals; the debug tab and the events mode have no element the gate isolates as a drawing; the outcome waveforms are behind "Run every order of the ready processes"; the tree embeds are seen at their first step only. Expect "decision" lines from G14 for some of these, and check each `data-fig-focus` at the state the gate looks at.
- **Frozen words inside components.** Four captions and many accessible names describe the drawing ("amber while blocked", "Dashed segment", "dashed cursor", "Hatched", "Circle … Diamond … Triangle … Dashed", "indented under"). G2 compares them; a redraw that makes one false fails rule 4 even if the gate passes.
- **Line numbers.** The gate ids and the `no focal part:` lines carry line numbers. The lesson-figures job adds lines from line 120 down, so every id below moves; component jobs working from an older copy of the lesson file see the old numbers.
- **Reserved heights.** One file for all components, in no job's files, with a test that pins the numbers. The tree, the ladder and larger text all change heights.
- **Phone text.** Calculated, not measured: under 11 px today in figure 17 and both recap pictures, in the stepper's diagram (8.5-unit text) and in the intra timeline (10-unit text).
- **Before captures.** Only the 390 px dark captures of visuals 1 to 11 existed when the plan was written. "Look now" for visuals 12 to 26 is from the source alone, and no light-mode or desktop capture was seen for any visual.
- **Other lists.** `F3A`, `F3B` and `F3C` embed four of these five components and are on the list Codex takes from the end upward (`codex/figures-t1`; at its last commit it holds no change to these files). Check that branch again before each component job starts.
- **The traffic light.** `FsmEdgeStepper.tsx` also holds Flow Control's machine, whose lamp colours are a rule 8 question for that lesson. A shared change made here shows there first.
- **Machine.** 16 GB of memory: one server and at most two browser jobs at a time, so the five jobs cannot all gate at once.

## Independent review and closing (2026-12-07)

The F2C index is part A of checkpoint 39. Three reviewers looked at it on one shared capture set (design and truth
for visuals 1 to 13 and 14 to 26; robustness, the gate log and the whole page), and one art director looked at
parts A and B together. None of them drew any part of the lesson. Then one fix round per component, a check by
someone who had not made the fixes, a closing round, and a re-gate of every changed visual on 2026-12-08.

- Decisions: the three reviewers gave 33 rulings and art direction 17 (parts A and B). None overturned a decision
  of this lesson; option A for the blocked colour stands.
- Findings: 15, none of them a fault: 9 minor (2 for the lesson, 2 for `ForkJoinVisualizer`, 2 for
  `FsmEdgeStepper`, 3 for the gate) and 6 kit notes.
- Closing round: 4 more items (RA.1 to RA.4), all closed.

| Finding | Visual | What | Outcome |
|---|---|---|---|
| F1.2 | process views | The lanes drew a print as a hollow ring; the caption says "● = printed" | fixed (`e427cfdb`) |
| F10.2 | 11 and the tree embeds | Focal tree plate outlined in near-white, not its state hue | fixed (`e427cfdb`) |
| F2.1, F10.1 | 17 (and 3) | Drawing centred in a full-width panel with empty glass beside it | fixed: a column composition (`69589369`) |
| F3.2 | 19 | Moore well scrolled sideways by 2 px at 768 | fixed (`a2edc91b`) |
| F3.3 | Flow Control traffic light | Old look; its G5, G6 and G14 failures were there before this work | blocked: left for that lesson's redraw |
| F1.1, F3.1 | 9, the game | G1 and G14 read the game's opening view, which holds no drawing | gate: G1 exception for `EventRegionGame@415` (`c4e562e3`) |
| F3.5 | page | The gate and captures missed embeds that draw the changed process views | gated in the re-gate; see below |
| RA.1 | report | Focal-waiver ids in this report were stale | fixed: ids updated, G14 passes for all five (`c4e562e3`) |
| RA.2 | process tree | Current-process stripe stayed cyan on a finished plate | fixed (`16a7094c`) |
| RA.3 | 17 | Column drawing still sat left in its panel | fixed (`2f923d2b`) |
| RA.4 | 19 | Moore labels about 3 px from the well's edge at 390 | fixed (`8aca45f0`) |

### Rulings on the gate

- **G1, the game (`EventRegionGame@415`).** It is redesigned; the opening view is a paragraph and a button, as it
  was before. A G1 exception is recorded for this embed only (art direction: do not add a wordless ladder to the
  opening view). G14's "No drawing isolated" line on it is a reading of the gate, not a fault.
- **Flow Control traffic light (`FsmEdgeStepper@720`).** G5, G6 and G14 fail as they did before any edit
  (0.00% pixel change from live). Ruled "there before this work".
- **G7 note** (36 literal classes on untouched lines), **G10** and the **kit notes** on visuals 5, 14, 15, 18, 20, 26
  and the waveform in 19: there before this work.

### Gates on the candidate (re-gate, 2026-12-08)

- Whole lesson: every gate passes except G9. G1 prints the known exception and then 0 old. G9 fails on a type
  error in `tests/scripts/figure-gates.test.ts` (from the gate change `c4e562e3`), not in the lesson. Lead's ruling
  (2026-12-08): fixed before the release; the two callback parameters are typed at the source and `tsc` is clean.
- The 13 embeds of `MailboxSemaphoreGame`, `IpcSmellClinic` and `RunEndingExplorer` that draw the changed process
  views (finding F3.5) were gated with `--only` for the first time: 5 pass, 8 fail G14 for a missing design
  declaration, and `IpcSmellClinic@562` (F2D ipc) also fails G5 and G6 on marks in `ipc/WaitForGraph.tsx`, a file
  this work did not change (0.00% pixel change from live). Lead's ruling (2026-12-08): there before this work and
  not part of this redesign. These three components are still in the old look and wait for their own pass; the
  changed process views render inside them with no word change (G2 passes on all 13) and no new clipping, overlap
  or contrast finding. They stay on the tracker as old look.
- Heights: 825 measurements on 37 lessons; one over 4 px, in a component this work did not change
  (`InterviewQuestionPlayground`, I-SV-3B, phone, -27 px). Lead's ruling: not a component or lesson of this work;
  a follow-up in `../REVIEW-QUEUE.md`.

### Open or deferred

- Deferred to later passes: the traffic light in the Flow Control sub-lesson; `EventRegionGame`'s sorter mode in
  F3B (the same opening view; no G1 exception recorded there).
- The ten kit notes of this review (six of them from this lesson) are listed once in `../REVIEW-QUEUE.md`, under
  "Kit requests".
