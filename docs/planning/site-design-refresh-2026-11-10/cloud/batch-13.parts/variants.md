# H11: which variants of a component are still in the old look

Read only. No source and no lesson was edited.

## Result

55 components draw a different picture, or start in a different place, depending on a prop. The lessons use 217 different prop sets of them.
207 were captured on the live site and 10 were judged from the source. **6 values, in 5 components, are in the old look.** All the others are in the new look.

| Component | Value | Embeds | What is old |
| --- | --- | --- | --- |
| DecisionLab | `mode="qualifiers"` | F2C flow-control.mdx:188 | The `QualifierLab` frame has no `fig-panel`. The case items, the ticket, the note and the outcome grid are flat, with literal emerald, rose and cyan classes. No well, no focal part. |
| TimingControlExplorer | `mode="wake"` | F3A index.mdx:205 | The wake-rules frame has no `fig-panel`. The four write cards are flat and the current one is literal `border-cyan-500 bg-cyan-500/10`. No figure token, no well, no focal part. |
| EventRegionGame | `items="first-read"` | F3B index.mdx:559 | The region sorter frame has no `fig-panel`. The nine regions are flat hairline rows. No figure token, no well, no focal part. |
| SvaSequenceWaveformVisualizer | `initialPreset="flop-output-low"` | F3B index.mdx:744 | The sampling lab frame has no `fig-panel`. The region lanes stand on the bare card, 10 to 11 px, with literal cyan, violet, emerald, rose and amber fills. No focal part. |
| ScoreboardMatchingVisualizer | no `mode`, no `variant` | A-UVM-6 index.mdx:407, E-RISCV-1 index.mdx:523 | The experiment frame has no `fig-panel`. After the reveal, the timeline has literal slate, cyan, teal, sky, violet and amber fills and 9 to 10.5 px text at 390; the step card and the queue chips are flat with literal borders. No well, no focal part. |
| ScoreboardMatchingVisualizer | `mode="debug"` | A-UVM-6 index.mdx:1762, B-AMBA-F3 index.mdx:356, B-AXI-6 index.mdx:522 | The debugging frame has no `fig-panel` and no figure token. The failing log is a plain `pre` that is not marked as the focal part. |

`FsmEdgeStepper` with `machine="traffic-light"`, the case that started this check, is in the new look.

## Method

- The embeds and their props were read from every `content/curriculum/**/*.mdx`, and each component's source was read for what the prop changes.
- One embed of each value was captured at 1440 dark and 390 light on the live site, one run per lesson page, through `scripts/browser-slot.sh`: 38 browser runs (budget 40), 37 lesson pages, no capture error.
- After the default capture a prediction was locked in, where there is one, and a second capture was taken. Many components show only code and a question before that, so the drawing was judged from the second capture where it was opened, and from measured classes and text sizes otherwise.
- 56 contact sheets were opened (budget 70). "New look (measured)" marks 5 values whose capture was not opened: same frame as an opened one, and the measurements agree.
- A panel was also checked by pixel: the frame's left edge carries the tier tint of `fig-panel`. Only the 6 values above lack it.
- `fig-panel` only shows that a frame was converted. A value called new look here can still have the small faults in "Notes".
- Headless Chromium has no WebGL, so `SystemVerilog3DVisualizer` was seen only in its flat view.

## Every value

"(+n)" is the number of further embeds with the same props. "None (default)" is an embed without a variant prop.

| Component | Prop and value | Embed | Look | What is old |
| --- | --- | --- | --- | --- |
| FixPathDecisionLab | `mode="decide"` | F1A_The_Cost_of_Bugs/index.mdx:452 | new look |  |
| FixPathDecisionLab | `mode="decide" preset="custom"` | F1A_The_Cost_of_Bugs/index.mdx:1310 | new look |  |
| FixPathDecisionLab | `mode="kata"` | F1A_The_Cost_of_Bugs/index.mdx:1631 | new look |  |
| CounterBenchLab | `mode="mutation" preset="x-blind"` | F1B_The_Verification_Mindset/index.mdx:249 | new look |  |
| CounterBenchLab | `mode="coverage"` | F1B_The_Verification_Mindset/index.mdx:606 | new look |  |
| CounterBenchLab | `mode="matrix"` | F1B_The_Verification_Mindset/index.mdx:949 | new look |  |
| CounterBenchLab | `mode="mutation" preset="self-copy"` | F1B_The_Verification_Mindset/index.mdx:1033 | new look |  |
| VerificationMethodsExplorer | none (default) | F1B_The_Verification_Mindset/index.mdx:528 | new look |  |
| VerificationMethodsExplorer | `preset="f1b-assumptions"` | F1B_The_Verification_Mindset/index.mdx:1013 | new look |  |
| ScenarioSorter | `deck="verification-methods"` | F1B_The_Verification_Mindset/index.mdx:754 | new look |  |
| ScenarioSorter | `deck="uvm-name-layers"` | F1C_Why_SystemVerilog/index.mdx:345 | new look |  |
| ScenarioSorter | `deck="uvm-compile-triage"` | F1C_Why_SystemVerilog/index.mdx:357 | new look |  |
| ScenarioSorter | `deck="sv-features"` | F1C_Why_SystemVerilog/index.mdx:805 | new look |  |
| ScenarioSorter | `deck="ipc-tools"` | F2D_Reusable_Code_and_Parallelism/ipc.mdx:756 | new look |  |
| ScenarioSorter | `deck="function-body"` | F2D_Reusable_Code_and_Parallelism/tasks-functions.mdx:179 | new look |  |
| ScenarioSorter | `deck="task-or-function"` | F2D_Reusable_Code_and_Parallelism/tasks-functions.mdx:245 | new look |  |
| ScenarioSorter | `deck="regression-log"` | F2E_First_Self_Checking_Testbench/index.mdx:1359 | new look |  |
| OperatorExplorer | `family="bitcount"` | F1B_The_Verification_Mindset/index.mdx:984 | new look |  |
| OperatorExplorer | `family="equality"` | F2A_Core_Data_Types/index.mdx:469 (+2) | new look |  |
| OperatorExplorer | `family="reduction"` | F2A_Core_Data_Types/operators-and-expressions.mdx:276 | new look |  |
| OperatorExplorer | `family="inside"` | F2A_Core_Data_Types/operators-and-expressions.mdx:410 | new look |  |
| OperatorExplorer | `family="concat"` | F2A_Core_Data_Types/operators-and-expressions.mdx:581 | new look |  |
| OperatorExplorer | `family="shift"` | F2A_Core_Data_Types/operators-and-expressions.mdx:608 | new look |  |
| OperatorExplorer | `family="stream"` | F2A_Core_Data_Types/operators-and-expressions.mdx:800 | new look |  |
| OperatorExplorer | `family="conditional"` | F2A_Core_Data_Types/operators-and-expressions.mdx:901 | new look |  |
| SvaSequenceWaveformVisualizer | `initialPreset="req-gnt-2" modes={['learn']}` | F1C_Why_SystemVerilog/index.mdx:253 | new look |  |
| SvaSequenceWaveformVisualizer | `initialPreset="flop-output-low" modes={['learn']}` | F3B_Scheduling_Regions/index.mdx:744 | **old look** | No figure panel (only the kit waveform inside has figure tokens). The region lanes under it stand on the bare card, 10 to 11 px, with literal cyan, violet, emerald, rose and amber fills. No focal part. |
| SvaSequenceWaveformVisualizer | none (default) | E-AI-1_AI_Driven_Verification/index.mdx:390 (+2) | new look |  |
| KeywordSetExplorer | `mode="regions" preset="legacy_cnt"` | F1C_Why_SystemVerilog/index.mdx:510 | new look |  |
| KeywordSetExplorer | `mode="lineage"` | F1C_Why_SystemVerilog/index.mdx:592 | new look |  |
| KeywordSetExplorer | `mode="checker"` | F1C_Why_SystemVerilog/index.mdx:854 | new look |  |
| ProceduralBlocksSimulator | `scenario="decl-init-ready" scenarios={["decl-init-ready"]}` | F1C_Why_SystemVerilog/index.mdx:608 | new look |  |
| ProceduralBlocksSimulator | `scenario="procedures"` | F2C_Procedural_Code_and_Flow_Control/index.mdx:42 (+2) | new look |  |
| ProceduralBlocksSimulator | `scenario="comb-vs-star" scenarios={["comb-vs-star"]}` | F2C_Procedural_Code_and_Flow_Control/index.mdx:88 | new look |  |
| ProceduralBlocksSimulator | `scenario="nba-swap"` | F2C_Procedural_Code_and_Flow_Control/index.mdx:255 | new look |  |
| ProceduralBlocksSimulator | `scenario="edge-vs-level"` | F2C_Procedural_Code_and_Flow_Control/index.mdx:388 | new look |  |
| ProceduralBlocksSimulator | `scenario="fork-timing"` | F2C_Procedural_Code_and_Flow_Control/index.mdx:441 | new look |  |
| ProceduralBlocksSimulator | `scenario="time0-reset" scenarios={["time0-reset"]}` | F2C_Procedural_Code_and_Flow_Control/index.mdx:1062 | new look |  |
| ProceduralBlocksSimulator | `scenario="time0-race" scenarios={["time0-race"]}` | F3A_Simulation_Semantics/index.mdx:963 | new look |  |
| ProceduralBlocksSimulator | `scenarios={["comb-vs-star", "time0-reset"]} initialVariant="inputs-static"` | F3A_Simulation_Semantics/index.mdx:2163 | new look (measured) |  |
| LogicStateDiagram | none (default) | F2A_Core_Data_Types/index.mdx:225 | new look |  |
| LogicStateDiagram | `initialTab="control" initialConstruct="if" preset="vector-condition"` | F2A_Core_Data_Types/index.mdx:1812 | new look |  |
| LogicStateDiagram | `initialTab="control" initialConstruct="if" tabs={['control']}` | F2C_Procedural_Code_and_Flow_Control/flow-control.mdx:95 | new look |  |
| LogicStateDiagram | `initialTab="control" initialConstruct="case" initialValue="x0" tabs={['control']}` | F2C_Procedural_Code_and_Flow_Control/flow-control.mdx:123 | new look |  |
| DataTypeComparisonChart | `section="defaults"` | F2A_Core_Data_Types/index.mdx:251 | new look |  |
| DataTypeComparisonChart | `section="widths"` | F2A_Core_Data_Types/index.mdx:728 | new look |  |
| LiteralDecoder | `preset="hex-ff" presets={["decimal-12", "hex-ff", "signed-hex-ff", "binary-10x1", "binary-x", "hex-3x", "unsized-x", "sized-x", "fill-ones", "decimal-1"]}` | F2A_Core_Data_Types/index.mdx:448 | new look |  |
| LiteralDecoder | `preset="truncated-hex" presets={["truncated-hex", "unsized-x-40", "wide-unsized", "fill-display"]}` | F2A_Core_Data_Types/index.mdx:1803 | new look |  |
| NetResolutionSimulator | none (default) | F2A_Core_Data_Types/index.mdx:640 (+1) | new look |  |
| NetResolutionSimulator | `initialMode="legality" pattern="bitwise"` | F2A_Core_Data_Types/index.mdx:1664 | new look |  |
| NetResolutionSimulator | `initialMode="trireg"` | F2A_Core_Data_Types/index.mdx:1695 | new look |  |
| NetResolutionSimulator | `initialMode="drivers" preset="open-drain"` | F2A_Core_Data_Types/index.mdx:1736 | new look |  |
| SignednessVisualizer | `scenario="lost-carry" initialVariant="size-cast"` | F2A_Core_Data_Types/index.mdx:935 | new look |  |
| SignednessVisualizer | `scenario="casts"` | F2A_Core_Data_Types/index.mdx:1298 | new look |  |
| SignednessVisualizer | `scenario="shift-fill"` | F2A_Core_Data_Types/operators-and-expressions.mdx:482 | new look |  |
| SignednessVisualizer | `scenario="signed-compare"` | F2A_Core_Data_Types/operators-and-expressions.mdx:539 | new look |  |
| SignednessVisualizer | `scenario="part-select"` | F2A_Core_Data_Types/operators-and-expressions.mdx:545 | new look (measured) |  |
| SignednessVisualizer | `scenario="ashr-unsigned-context"` | F2A_Core_Data_Types/operators-and-expressions.mdx:1251 | new look |  |
| SignednessVisualizer | `scenario="x-arith"` | F2A_Core_Data_Types/operators-and-expressions.mdx:1258 | new look |  |
| SignednessVisualizer | `scenario="lost-carry"` | I-SV-2B_Advanced_Constrained_Randomization/advanced-constraints.mdx:404 | new look |  |
| SignednessVisualizer | `scenario="int-vs-logic"` | I-SV-2B_Advanced_Constrained_Randomization/solver-debug.mdx:472 | new look |  |
| ArraySelectExplorer | `mode="select" preset="packed-unpacked"` | F2A_Core_Data_Types/index.mdx:1021 | new look |  |
| ArraySelectExplorer | `mode="part-select" preset="indexed-part-select"` | F2A_Core_Data_Types/index.mdx:1033 | new look |  |
| ArraySelectExplorer | `mode="select" preset="mixed-dimensions"` | F2A_Core_Data_Types/index.mdx:1134 | new look |  |
| ArraySelectExplorer | `mode="query" preset="query-functions"` | F2B_Dynamic_Structures/index.mdx:1098 | new look |  |
| SystemVerilog3DVisualizer | `initialScene="mem-block" syncSceneToUrl={false}` | F2A_Core_Data_Types/index.mdx:1128 | new look |  |
| SystemVerilog3DVisualizer | `initialScene="queue" syncSceneToUrl={false}` | F2B_Dynamic_Structures/index.mdx:584 | new look |  |
| EnumMethodVisualizer | none (default) | F2A_Core_Data_Types/index.mdx:1191 (+1) | new look |  |
| EnumMethodVisualizer | `initialTab="declaration"` | F2A_Core_Data_Types/structs-unions-enums.mdx:941 | new look |  |
| EnumMethodVisualizer | `initialTab="casts"` | F2A_Core_Data_Types/structs-unions-enums.mdx:1016 | new look |  |
| PackedLayoutExplorer | `mode="struct" preset="cmd_t"` | F2A_Core_Data_Types/index.mdx:1266 (+1) | new look |  |
| PackedLayoutExplorer | `mode="union" preset="word_u"` | F2A_Core_Data_Types/structs-unions-enums.mdx:648 | new look |  |
| PackedLayoutExplorer | `mode="tagged"` | F2A_Core_Data_Types/structs-unions-enums.mdx:673 | new look |  |
| PackedLayoutExplorer | `mode="debug" preset="swapped-fields"` | F2A_Core_Data_Types/structs-unions-enums.mdx:1090 | new look |  |
| PackedLayoutExplorer | `mode="mutation"` | F2A_Core_Data_Types/structs-unions-enums.mdx:1302 | new look |  |
| PackedLayoutExplorer | `mode="debug" preset="empty-name-struct"` | F2A_Core_Data_Types/structs-unions-enums.mdx:1491 | new look (measured) |  |
| PackedLayoutExplorer | `mode="struct" preset="pkt_hdr_t"` | F2A_Core_Data_Types/structs-unions-enums.mdx:1610 | new look |  |
| XCheckLab | `mode="debug" preset="status-reg"` | F2A_Core_Data_Types/index.mdx:2112 | new look |  |
| XCheckLab | `mode="checker"` | F2E_First_Self_Checking_Testbench/index.mdx:530 | new look |  |
| XCheckLab | `mode="checker" preset="int-copy"` | F2E_First_Self_Checking_Testbench/index.mdx:1271 | new look |  |
| ExpressionTreeExplorer | `mode="precedence"` | F2A_Core_Data_Types/operators-and-expressions.mdx:202 | new look |  |
| ExpressionTreeExplorer | `mode="width" preset="s8-shift"` | F2A_Core_Data_Types/operators-and-expressions.mdx:463 | new look |  |
| ExpressionTreeExplorer | `mode="width" preset="flag-255"` | F2A_Core_Data_Types/operators-and-expressions.mdx:1212 | new look (measured) |  |
| ExpressionTreeExplorer | `mode="precedence" preset="power-chain"` | F2A_Core_Data_Types/operators-and-expressions.mdx:1236 | new look (measured) |  |
| DecisionLab | `mode="compare" preset="opcode-decoder"` | F2A_Core_Data_Types/operators-and-expressions.mdx:402 | new look |  |
| DecisionLab | `mode="qualifiers" preset="lesson-decoder"` | F2C_Procedural_Code_and_Flow_Control/flow-control.mdx:188 | **old look** | No figure panel: a flat card. Default is code and prompt only. After the reveal the three case items are flat hairline boxes, the running one a flat emerald tint; ticket, note and outcome grid use literal emerald, rose and cyan classes. No well, no focal part. |
| DecisionLab | `mode="compare" preset="casex-vs-inside"` | F2C_Procedural_Code_and_Flow_Control/flow-control.mdx:350 | new look |  |
| StreamPackLab | `mode="stream"` | F2A_Core_Data_Types/operators-and-expressions.mdx:796 | new look |  |
| StreamPackLab | `mode="cast"` | F2A_Core_Data_Types/operators-and-expressions.mdx:861 | new look |  |
| StreamPackLab | `mode="stream" preset="whole-vs-field"` | F2A_Core_Data_Types/operators-and-expressions.mdx:1277 | new look |  |
| DynamicStructureVisualizer | none (default) | F2B_Dynamic_Structures/index.mdx:208 | new look |  |
| DynamicStructureVisualizer | `initialKind='queue' initialPreset='slices'` | F2B_Dynamic_Structures/index.mdx:488 | new look |  |
| DynamicStructureVisualizer | `initialKind='assoc' initialPreset='access-semantics'` | F2B_Dynamic_Structures/index.mdx:750 | new look |  |
| DynamicStructureVisualizer | `initialKind='assoc' initialPreset='delete-walk'` | F2B_Dynamic_Structures/index.mdx:1209 | new look |  |
| QueueOperationLab | `initialScenario='mixed'` | F2B_Dynamic_Structures/index.mdx:457 | new look |  |
| QueueOperationLab | none (default) | F2B_Dynamic_Structures/index.mdx:637 | new look |  |
| ScoreboardMatchingVisualizer | `variant="plain-sv" traffic="f2b-lesson"` | F2B_Dynamic_Structures/index.mdx:1362 | new look |  |
| ScoreboardMatchingVisualizer | `variant="plain-sv" traffic="f2b-lesson" compare={["in-order", "per-id"]}` | F2B_Dynamic_Structures/index.mdx:2062 | new look |  |
| ScoreboardMatchingVisualizer | none (default) | A-UVM-6_Scoreboards_and_Reference_Models/index.mdx:407 (+1) | **old look** | No figure panel, no figure token in the default state. After the reveal the timeline uses literal slate, cyan, teal, sky, violet and amber fills with 9 to 10.5 px text at 390, the step card and queue chips are flat with literal borders. No well, no focal part. |
| ScoreboardMatchingVisualizer | `mode="debug"` | A-UVM-6_Scoreboards_and_Reference_Models/index.mdx:1762 (+2) | **old look** | No figure panel, no figure token, no focal part. The failing log is a plain `pre` that is not marked as the focal part (the debug views of other components mark it). |
| LoopTracer | `preset="for-continue-break" presets={['for-continue-break', 'repeat-x', 'while-zero', 'do-while-zero', 'forever-zero-delay', 'forever-clock']}` | F2C_Procedural_Code_and_Flow_Control/flow-control.mdx:442 | new look |  |
| LoopTracer | `preset="foreach-visit-order" presets={['foreach-visit-order']}` | F2C_Procedural_Code_and_Flow_Control/flow-control.mdx:476 | new look |  |
| LoopTracer | `preset="repeat-1101" presets={['repeat-1101', 'repeat-negative-int', 'repeat-x', 'for-x-condition', 'repeat-change-n']}` | F2C_Procedural_Code_and_Flow_Control/flow-control.mdx:986 | new look |  |
| FsmEdgeStepper | `machine="traffic-light"` | F2C_Procedural_Code_and_Flow_Control/flow-control.mdx:795 | new look |  |
| FsmEdgeStepper | `machine="seq-detect-101"` | F2C_Procedural_Code_and_Flow_Control/index.mdx:806 | new look |  |
| DeferredReportVisualizer | `preset="reset-nba-flush"` | F2C_Procedural_Code_and_Flow_Control/flow-control.mdx:884 | new look |  |
| DeferredReportVisualizer | `preset="assert-forms-glitch"` | F3B_Scheduling_Regions/index.mdx:1383 | new look |  |
| TimingControlExplorer | `preset="f2c-timing-controls"` | F2C_Procedural_Code_and_Flow_Control/index.mdx:384 | new look |  |
| TimingControlExplorer | `mode="intra" preset="f2c-intra-assignment"` | F2C_Procedural_Code_and_Flow_Control/index.mdx:1100 | new look |  |
| TimingControlExplorer | `preset="f2c-sensitivity-lists"` | F2C_Procedural_Code_and_Flow_Control/index.mdx:1218 | new look |  |
| TimingControlExplorer | `mode="wake" preset="f3a-wake-rules"` | F3A_Simulation_Semantics/index.mdx:205 | **old look** | No figure panel, no figure token, no well, no focal part. The four write cards are flat hairline boxes; the current one is literal `border-cyan-500 bg-cyan-500/10`. |
| EventRegionGame | none (default) | F2C_Procedural_Code_and_Flow_Control/index.mdx:415 (+1) | new look |  |
| EventRegionGame | `items="first-read"` | F3B_Scheduling_Regions/index.mdx:559 | **old look** | No figure panel, no figure token, no well, no focal part. The nine regions are flat hairline rows, with none of the region colours the ladder uses elsewhere. |
| ForkJoinVisualizer | `scenario="join-variants" scenarios={["join-variants"]} treeView=true` | F2C_Procedural_Code_and_Flow_Control/index.mdx:478 | new look |  |
| ForkJoinVisualizer | `scenario="fork-loop-capture" scenarios={["fork-loop-capture"]}` | F2C_Procedural_Code_and_Flow_Control/index.mdx:482 | new look |  |
| ForkJoinVisualizer | `scenario="timeout-disable-fork" scenarios={["timeout-disable-fork", "wrapper-begin-end", "named-disable", "wait-fork"]} treeView=true` | F2C_Procedural_Code_and_Flow_Control/index.mdx:514 | new look |  |
| ForkJoinVisualizer | `mode="debug"` | F2C_Procedural_Code_and_Flow_Control/index.mdx:1032 | new look |  |
| ForkJoinVisualizer | `scenario="finished-child-grandchild" scenarios={["finished-child-grandchild"]} treeView=true` | F2C_Procedural_Code_and_Flow_Control/index.mdx:1186 | new look |  |
| ForkJoinVisualizer | `scenario="event-race" scenarios={["event-race"]}` | F2D_Reusable_Code_and_Parallelism/ipc.mdx:227 (+3) | new look |  |
| PrintingLab | `mode="format"` | F2D_Reusable_Code_and_Parallelism/index.mdx:153 | new look |  |
| PrintingLab | `mode="monitor"` | F2D_Reusable_Code_and_Parallelism/index.mdx:484 | new look |  |
| PrintingLab | `mode="monitor" preset="replaced-list"` | F2D_Reusable_Code_and_Parallelism/index.mdx:1830 | new look |  |
| TimeSlotTraceVisualizer | `scenario="display-vs-strobe" scenarios={["display-vs-strobe"]}` | F2D_Reusable_Code_and_Parallelism/index.mdx:313 | new look |  |
| TimeSlotTraceVisualizer | `scenario="tb-nba-drive" scenarios={["tb-nba-drive", "tb-clocking-block"]}` | F2E_First_Self_Checking_Testbench/index.mdx:1326 | new look |  |
| TimeSlotTraceVisualizer | `scenario="f3a-one-edge" scenarios={["f3a-one-edge", "f3a-one-edge-zero-delay"]} regionView="folded"` | F3A_Simulation_Semantics/index.mdx:811 | new look |  |
| TimeSlotTraceVisualizer | `scenario="gclk-interleave" scenarios={['gclk-interleave','gclk-enable']}` | F3B_Scheduling_Regions/index.mdx:1444 | new look |  |
| TimeSlotTraceVisualizer | `scenario="shift-blocking" scenarios={["shift-blocking", "shift-nba", "display-vs-strobe", "tb-blocking-drive", "tb-nba-drive", "tb-clocking-block", "comb-after-nba", "pro` | F3C_Delta_Cycles_and_Race_Conditions/index.mdx:195 | new look |  |
| TimeSlotTraceVisualizer | `scenario="tb-blocking-drive" scenarios={["tb-blocking-drive", "tb-clocking-block"]}` | F4C_Clocking_Blocks/index.mdx:216 | new look |  |
| RunEndingExplorer | `view="lanes" preset="severity-and-end"` | F2D_Reusable_Code_and_Parallelism/index.mdx:705 | new look |  |
| RunEndingExplorer | `view="lanes" preset="watchdog-race"` | F2E_First_Self_Checking_Testbench/index.mdx:723 | new look |  |
| RunEndingExplorer | `view="loop" preset="scheduler-loop"` | F3A_Simulation_Semantics/index.mdx:603 | new look |  |
| TimescaleLab | `mode="read-time" preset="f2d-printing-time"` | F2D_Reusable_Code_and_Parallelism/index.mdx:857 | new look |  |
| TimescaleLab | `mode="rounding"` | F3A_Simulation_Semantics/index.mdx:1151 | new look |  |
| TimescaleLab | `mode="two-modules"` | F3A_Simulation_Semantics/index.mdx:1264 | new look |  |
| TimescaleLab | `mode="read-time"` | F3A_Simulation_Semantics/index.mdx:1666 | new look |  |
| TimescaleLab | `mode="read-time" preset="make-it-work"` | F3A_Simulation_Semantics/index.mdx:1975 | new look |  |
| TimescaleLab | `mode="which-unit"` | F3A_Simulation_Semantics/index.mdx:2182 | new look |  |
| TimescaleLab | `mode="global-precision"` | F3A_Simulation_Semantics/index.mdx:2359 | new look |  |
| TimescaleLab | `mode="cross-scope"` | F3A_Simulation_Semantics/index.mdx:2677 | new look |  |
| FileReadCursorVisualizer | `mode="cursor" preset="feeding-files"` | F2D_Reusable_Code_and_Parallelism/index.mdx:933 | new look |  |
| FileReadCursorVisualizer | `mode="plusargs" preset="lesson"` | F2D_Reusable_Code_and_Parallelism/index.mdx:1314 | new look |  |
| FileReadCursorVisualizer | `mode="bench" preset="worked-example"` | F2D_Reusable_Code_and_Parallelism/index.mdx:1770 | new look |  |
| FileReadCursorVisualizer | `mode="debug" preset="case-2"` | F2D_Reusable_Code_and_Parallelism/index.mdx:1930 | new look |  |
| FileReadCursorVisualizer | `mode="cursor" preset="robust-parsing"` | F2D_Reusable_Code_and_Parallelism/index.mdx:2170 | new look |  |
| FileReadCursorVisualizer | `mode="plusargs" preset="regression-scale"` | F2D_Reusable_Code_and_Parallelism/index.mdx:2183 | new look |  |
| MailboxSemaphoreGame | none (default) | F2D_Reusable_Code_and_Parallelism/ipc.mdx:604 | new look |  |
| MailboxSemaphoreGame | `mode="bench"` | F2D_Reusable_Code_and_Parallelism/ipc.mdx:977 | new look |  |
| MailboxSemaphoreGame | `mode="semaphore" initialProgram="same-time"` | F2D_Reusable_Code_and_Parallelism/ipc.mdx:1029 | new look |  |
| MailboxSemaphoreGame | `mode="mailbox"` | I-UVM-2B_TLM_Connections/index.mdx:335 (+1) | new look |  |
| MailboxSemaphoreGame | `mode="semaphore"` | I-SV-5_Synchronization_and_IPC/semaphores.mdx:206 | new look |  |
| MailboxSemaphoreGame | `mode="debug"` | I-SV-5_Synchronization_and_IPC/semaphores.mdx:257 | new look |  |
| IpcSmellClinic | `mode="deadlock"` | F2D_Reusable_Code_and_Parallelism/ipc.mdx:727 | new look |  |
| IpcSmellClinic | `mode="triage"` | F2D_Reusable_Code_and_Parallelism/ipc.mdx:746 | new look |  |
| IpcSmellClinic | `mode="kata"` | F2D_Reusable_Code_and_Parallelism/ipc.mdx:1352 | new look |  |
| SubroutineLab | `mode="lifetime"` | F2D_Reusable_Code_and_Parallelism/tasks-functions.mdx:344 | new look |  |
| SubroutineLab | `mode="lifetime" preset="initializers"` | F2D_Reusable_Code_and_Parallelism/tasks-functions.mdx:388 | new look |  |
| SubroutineLab | `mode="recursion"` | F2D_Reusable_Code_and_Parallelism/tasks-functions.mdx:505 | new look |  |
| SubroutineLab | `mode="directions"` | F2D_Reusable_Code_and_Parallelism/tasks-functions.mdx:627 | new look |  |
| SubroutineLab | `mode="formals"` | F2D_Reusable_Code_and_Parallelism/tasks-functions.mdx:659 | new look |  |
| SubroutineLab | `mode="debug"` | F2D_Reusable_Code_and_Parallelism/tasks-functions.mdx:1524 | new look |  |
| SelfCheckBenchLab | `mode="step" preset="smoke"` | F2E_First_Self_Checking_Testbench/index.mdx:379 | new look |  |
| SelfCheckBenchLab | `mode="matrix" scope="plan"` | F2E_First_Self_Checking_Testbench/index.mdx:564 | new look |  |
| SelfCheckBenchLab | `mode="debug"` | F2E_First_Self_Checking_Testbench/index.mdx:815 | new look |  |
| SelfCheckBenchLab | `mode="matrix"` | F2E_First_Self_Checking_Testbench/index.mdx:1632 | new look |  |
| SVSchedulerRegionVisualizer | `mode="next-region" scenario="comb-after-nba" scenarios={['comb-after-nba','zero-delay-prints','program-reactive','program-watcher']}` | F3B_Scheduling_Regions/index.mdx:524 | new look |  |
| SVSchedulerRegionVisualizer | `scenario="clocking-drive" scenarios={['clocking-drive']}` | F3B_Scheduling_Regions/index.mdx:829 | new look |  |
| SVSchedulerRegionVisualizer | `scenario="program-reactive" scenarios={["program-reactive"]}` | F4C_Clocking_Blocks/index.mdx:1152 | new look |  |
| RaceConditionDebugger | `bench="nba-writers"` | F3B_Scheduling_Regions/index.mdx:781 | new look |  |
| RaceConditionDebugger | none (default) | F3C_Delta_Cycles_and_Race_Conditions/index.mdx:319 | new look |  |
| RegionTraceExercise | `preset="f3b-worked-example"` | F3B_Scheduling_Regions/index.mdx:1051 | new look |  |
| RegionTraceExercise | `preset="f3b-kata"` | F3B_Scheduling_Regions/index.mdx:1676 | new look |  |
| ObjectHandleVisualizer | `scenario="aliasing" scenarios={["aliasing"]}` | I-SV-1_OOP/index.mdx:78 | new look |  |
| ObjectHandleVisualizer | `scenario="static-count" scenarios={["static-count"]}` | I-SV-1_OOP/index.mdx:199 | new look |  |
| ObjectHandleVisualizer | `scenario="null-and-garbage" scenarios={["null-and-garbage"]}` | I-SV-1_OOP/index.mdx:287 | new look |  |
| ObjectHandleVisualizer | `mode="bug"` | I-SV-1_OOP/index.mdx:1019 (+7) | new look |  |
| PolymorphismDispatchVisualizer | `section="dispatch"` | I-SV-1_OOP/index.mdx:472 (+1) | new look |  |
| PolymorphismDispatchVisualizer | `section="cast"` | I-SV-1_OOP/polymorphism-pitfalls.mdx:740 | new look |  |
| ConstraintSolverExplorer | `initialMode="size"` | I-SV-2A_Constrained_Randomization_Fundamentals/constraint-blocks.mdx:436 (+1) | new look |  |
| ConstraintSolverExplorer | `initialMode="soft"` | I-SV-2A_Constrained_Randomization_Fundamentals/constraint-blocks.mdx:579 | new look |  |
| ConstraintSolverExplorer | `initialMode="order"` | I-SV-2A_Constrained_Randomization_Fundamentals/constraint-blocks.mdx:612 | new look |  |
| ConstraintSolverExplorer | `initialMode="dist"` | I-SV-2A_Constrained_Randomization_Fundamentals/index.mdx:2840 | new look |  |
| ConstraintSolverExplorer | `initialMode="hole"` | I-SV-2B_Advanced_Constrained_Randomization/solver-debug.mdx:235 | new look |  |
| ConstraintSolverHeatmapVisualizer | `initialScenario="coupling" scenarios={["coupling"]}` | I-SV-2A_Constrained_Randomization_Fundamentals/index.mdx:1039 | new look |  |
| ConstraintSolverHeatmapVisualizer | `initialScenario="dist" scenarios={["dist"]}` | I-SV-2A_Constrained_Randomization_Fundamentals/index.mdx:2110 | new look |  |
| ConstraintSolverHeatmapVisualizer | `initialScenario="soft" scenarios={["soft"]}` | I-SV-2A_Constrained_Randomization_Fundamentals/index.mdx:2237 | new look |  |
| ConstraintSolverHeatmapVisualizer | `initialScenario="debug" scenarios={["debug"]}` | I-SV-2A_Constrained_Randomization_Fundamentals/index.mdx:2604 (+2) | new look |  |
| ConstraintSolverHeatmapVisualizer | `initialScenario="implication" scenarios={["implication"]}` | I-SV-2B_Advanced_Constrained_Randomization/advanced-constraints.mdx:193 | new look |  |
| CovergroupBuilder | `initialTab="sampling"` | I-SV-3A_Functional_Coverage_Fundamentals/coverage-options.mdx:47 | new look |  |
| CovergroupBuilder | none (default) | I-SV-3A_Functional_Coverage_Fundamentals/index.mdx:784 | new look |  |
| CoverageCrossExplorerVisualizer | none (default) | I-SV-3A_Functional_Coverage_Fundamentals/index.mdx:2453 | new look |  |
| CoverageCrossExplorerVisualizer | `mode="closure"` | E-AI-1_AI_Driven_Verification/index.mdx:249 (+2) | new look |  |
| CoverageCrossExplorerVisualizer | `initialStimulus="biased"` | E-AI-1_AI_Driven_Verification/index.mdx:193 (+1) | new look |  |
| DebuggingSimulator | `scenario="all"` | I-UVM-3C_First_Complete_Testbench/index.mdx:1958 (+2) | new look |  |
| AnalysisBroadcastVisualizer | none (default) | I-UVM-2B_TLM_Connections/index.mdx:407 | new look |  |
| AnalysisBroadcastVisualizer | `section="slow"` | I-UVM-2B_TLM_Connections/index.mdx:484 (+2) | new look |  |
| AnalysisBroadcastVisualizer | `section="trace"` | E-PERF-1_UVM_Performance/index.mdx:538 | new look |  |
| AnimatedUvmSequenceDriverHandshakeDiagram | none (default) | I-UVM-3A_Fundamentals/index.mdx:219 | new look |  |
| AnimatedUvmSequenceDriverHandshakeDiagram | `initialPreset="responses"` | I-UVM-3A_Fundamentals/index.mdx:386 | new look |  |
| AnimatedUvmSequenceDriverHandshakeDiagram | `initialPreset="missing_item_done"` | I-UVM-3C_First_Complete_Testbench/index.mdx:651 (+4) | new look |  |
| CallbackTimingVisualizer | none (default) | A-UVM-5_UVM_Callbacks/index.mdx:291 | new look |  |
| CallbackTimingVisualizer | `mode="debug"` | A-UVM-5_UVM_Callbacks/index.mdx:1116 | new look |  |
| MultiAgentCoordinationVisualizer | none (default) | A-UVM-8_Multi_Agent_Topologies/index.mdx:437 (+1) | new look |  |
| MultiAgentCoordinationVisualizer | `mode="debug"` | A-UVM-8_Multi_Agent_Topologies/index.mdx:795 | new look |  |
| AxiChannelHandshakeVisualizer | `focus="handshake"` | B-AXI-1_AXI_Channel_Architecture/index.mdx:203 (+2) | new look |  |
| AxiChannelHandshakeVisualizer | none (default) | B-AXI-1_AXI_Channel_Architecture/index.mdx:367 | new look |  |
| AxiIdOrderingVisualizer | `initialPreset="interconnect"` | B-AMBA-F3_Interview_Debug_Clinic/index.mdx:512 | new look |  |
| AxiIdOrderingVisualizer | none (default) | B-AXI-3_AXI_Ordering_and_IDs/index.mdx:294 | new look |  |

## Judged from the source only

To stay within 40 runs, these were not captured. Each uses the same frame and the same drawing code as a captured value of the same component, with another starting value. No old-look sign was found.

| Component | Prop and value | Embed |
| --- | --- | --- |
| ForkJoinVisualizer | `scenario="timeout-disable-fork" scenarios={["timeout-disable-fork", "named-disable"]}` | I-SV-5_Synchronization_and_IPC/index.mdx:781 |
| ForkJoinVisualizer | `scenario="timeout-disable-fork" scenarios={["timeout-disable-fork"]}` | I-UVM-3B_Advanced_Sequencing_and_Layering/interrupt-handling.mdx:1024 |
| TimeSlotTraceVisualizer | `scenario="tb-clocking-block" scenarios={["tb-clocking-block"]}` | F4B_Interfaces_and_Modports/index.mdx:437 |
| TimeSlotTraceVisualizer | `scenario="shift-nba" scenarios={["shift-nba"]}` | I-SV-4B_Advanced_Temporal_Logic/multi-clocking.mdx:357 |
| ObjectHandleVisualizer | `scenario="shallow-copy" scenarios={["aliasing", "shallow-copy", "deep-copy", "static-count"]}` | I-SV-1_OOP/copying-and-cloning.mdx:218 |
| ObjectHandleVisualizer | `scenario="shallow-copy" scenarios={["shallow-copy", "deep-copy"]}` | I-UVM-5_UVM_Container_Classes/index.mdx:931 |
| DebuggingSimulator | `scenario="hang"` | I-UVM-3B_Advanced_Sequencing_and_Layering/interrupt-handling.mdx:525, I-UVM-3B_Advanced_Sequencing_and_Layering/sequence-arbitration.mdx:1186 |
| AnimatedUvmSequenceDriverHandshakeDiagram | `initialPreset="double_get"` | I-UVM-3B_Advanced_Sequencing_and_Layering/layered-sequences.mdx:910, E-DBG-1_Advanced_UVM_Debug_Methodologies/effective-debug.mdx:1189 |
| AnimatedUvmSequenceDriverHandshakeDiagram | `initialPreset="response_hang"` | E-DBG-1_Advanced_UVM_Debug_Methodologies/hang-lab.mdx:270 |
| AnimatedUvmSequenceDriverHandshakeDiagram | `initialPreset="basic"` | E-PYUVM-1_Python_Based_Verification/index.mdx:450 |

## Notes on values in the new look

These are not old look. They are recorded for a later pass.

- `StreamPackLab` (operators-and-expressions.mdx:796, 861 and 1277): in the light theme its code block is a light well. Rule S5 asks for the dark code screen in both themes.
- Literal palette classes remain on small parts that appear after a reveal: the taken steps of the triage tree in `FixPathDecisionLab`, the note in `CounterBenchLab`, the regions chip and row highlight in `KeywordSetExplorer`, the statement rows of `PackedLayoutExplorer` (struct and union), the result rows of `RegionTraceExercise` (rose and emerald), and the ticket, note and grid that `DecisionLab` shares between its two modes.
- Text under 11 px at 390 comes mostly from kit parts. The kit block diagram: `AnalysisBroadcastVisualizer` 5.1 px and `FileReadCursorVisualizer` `bench` 7.0 px after the reveal; `MultiAgentCoordinationVisualizer` 6.8 px already in the default state. The kit waveform: 9 to 10.5 px in `SelfCheckBenchLab`, `CovergroupBuilder` `sampling`, `AxiChannelHandshakeVisualizer`, `AxiIdOrderingVisualizer`, `TimeSlotTraceVisualizer`, `RaceConditionDebugger` and `FsmEdgeStepper` after the reveal.
- `ScenarioSorter` shows its picture parts only after a card is answered. That state was not captured; the source has literal classes in those parts.
- Many default states show no drawing at all, only code and a question, so they have no focal part until the reveal.
