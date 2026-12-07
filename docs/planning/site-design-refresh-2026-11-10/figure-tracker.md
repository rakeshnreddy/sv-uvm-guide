# Figure redesign tracker

- A reports/<slug>.released-baseline.json file marks a lesson as released. So does the explicit list (the F1A_The_Cost_of_Bugs index; F2A_Core_Data_Types/operators-and-expressions, released 2026-11-23 before its baseline file existed; and the F2B_Dynamic_Structures index, released 2026-12-06 on the same terms). Every visual in a released lesson is done.
- Other kit figures are kit-drawn. hasFocus records an explicit focus prop. Whether the caption calls for one needs review.
- An interactive has the new look when its source uses a fig-* class, a Tailwind figure utility or a --fig-* variable. A thin wrapper inherits the look of the component it renders, one level deep.
- A hand-drawn figure has the new look when its own class, style or paint attributes use those tokens. This includes the gate’s HTML pictures as well as SVG drawings.
- Other drawings and interactives have the old look. Left counts old-look visuals. Finished means zero left by these source rules. Rendered review and release are separate.
- InterviewQuestionPlayground is the gate’s controls-only embed. Its instances are listed separately and excluded from all visual counts.

112 lessons · 1796 visuals · 366 controls listed separately in figure-tracker.json.

| Kind | Done | Kit-drawn | New look | Old look | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| hand-drawn | 48 | 0 | 0 | 260 | 308 |
| kit | 33 | 1090 | 0 | 0 | 1123 |
| interactive | 93 | 0 | 44 | 228 | 365 |
| All | 174 | 1090 | 44 | 488 | 1796 |

16 of 1123 kit figures declare a focus, including released figures.

## T1_Foundational

| Lesson | Hand-drawn | Kit | Interactive | Left | Status |
| --- | ---: | ---: | ---: | ---: | --- |
| F1A_The_Cost_of_Bugs/index | 8 | 2 | 8 | 0 | finished |
| F1B_The_Verification_Mindset/index | 3 | 5 | 11 | 0 | finished |
| F1C_Why_SystemVerilog/index | 1 | 7 | 9 | 0 | finished |
| F2A_Core_Data_Types/index | 9 | 8 | 23 | 0 | finished |
| F2A_Core_Data_Types/operators-and-expressions | 5 | 3 | 20 | 0 | finished |
| F2A_Core_Data_Types/structs-unions-enums | 7 | 4 | 10 | 0 | finished |
| F2B_Dynamic_Structures/index | 15 | 4 | 12 | 0 | finished |
| F2C_Procedural_Code_and_Flow_Control/flow-control | 2 | 5 | 9 | 7 | open |
| F2C_Procedural_Code_and_Flow_Control/index | 4 | 6 | 16 | 9 | open |
| F2D_Reusable_Code_and_Parallelism/index | 14 | 6 | 14 | 28 | open |
| F2D_Reusable_Code_and_Parallelism/ipc | 4 | 9 | 9 | 11 | open |
| F2D_Reusable_Code_and_Parallelism/tasks-functions | 3 | 11 | 8 | 9 | open |
| F2E_First_Self_Checking_Testbench/index | 4 | 8 | 11 | 11 | open |
| F3A_Simulation_Semantics/index | 14 | 4 | 13 | 24 | open |
| F3B_Scheduling_Regions/index | 9 | 6 | 12 | 19 | open |
| F3C_Delta_Cycles_and_Race_Conditions/index | 6 | 11 | 6 | 11 | open |
| F4A_Modules_and_Packages/index | 0 | 15 | 1 | 0 | finished |
| F4B_Interfaces_and_Modports/index | 5 | 17 | 4 | 9 | open |
| F4C_Clocking_Blocks/index | 7 | 9 | 3 | 10 | open |

## T2_Intermediate

| Lesson | Hand-drawn | Kit | Interactive | Left | Status |
| --- | ---: | ---: | ---: | ---: | --- |
| I-SV-1_OOP/constructors | 4 | 5 | 0 | 4 | open |
| I-SV-1_OOP/copying-and-cloning | 2 | 9 | 1 | 3 | open |
| I-SV-1_OOP/index | 2 | 8 | 5 | 7 | open |
| I-SV-1_OOP/parameterized-classes | 3 | 10 | 0 | 3 | open |
| I-SV-1_OOP/polymorphism-pitfalls | 5 | 5 | 2 | 7 | open |
| I-SV-2A_Constrained_Randomization_Fundamentals/constraint-blocks | 4 | 4 | 3 | 7 | open |
| I-SV-2A_Constrained_Randomization_Fundamentals/index | 13 | 2 | 6 | 19 | open |
| I-SV-2B_Advanced_Constrained_Randomization/advanced-constraints | 6 | 6 | 3 | 8 | open |
| I-SV-2B_Advanced_Constrained_Randomization/controlling-randomization | 0 | 10 | 1 | 1 | open |
| I-SV-2B_Advanced_Constrained_Randomization/index | 6 | 6 | 0 | 6 | open |
| I-SV-2B_Advanced_Constrained_Randomization/randomization-methods | 9 | 7 | 1 | 10 | open |
| I-SV-2B_Advanced_Constrained_Randomization/solver-debug | 5 | 6 | 3 | 7 | open |
| I-SV-3A_Functional_Coverage_Fundamentals/coverage-options | 1 | 5 | 2 | 3 | open |
| I-SV-3A_Functional_Coverage_Fundamentals/index | 12 | 4 | 2 | 14 | open |
| I-SV-3B_Advanced_Functional_Coverage/closure-workflow | 4 | 4 | 1 | 5 | open |
| I-SV-3B_Advanced_Functional_Coverage/coverage-apis | 0 | 5 | 0 | 0 | finished |
| I-SV-3B_Advanced_Functional_Coverage/index | 3 | 6 | 1 | 4 | open |
| I-SV-3B_Advanced_Functional_Coverage/linking-coverage | 2 | 5 | 0 | 2 | open |
| I-SV-4A_SVA_Fundamentals/immediate-vs-concurrent | 2 | 5 | 1 | 3 | open |
| I-SV-4A_SVA_Fundamentals/index | 4 | 12 | 2 | 5 | open |
| I-SV-4B_Advanced_Temporal_Logic/index | 0 | 14 | 2 | 1 | open |
| I-SV-4B_Advanced_Temporal_Logic/local-variables | 3 | 12 | 0 | 3 | open |
| I-SV-4B_Advanced_Temporal_Logic/multi-clocking | 10 | 3 | 1 | 11 | open |
| I-SV-4C_Checkers/index | 0 | 10 | 2 | 2 | open |
| I-SV-5_Synchronization_and_IPC/events | 2 | 11 | 1 | 2 | open |
| I-SV-5_Synchronization_and_IPC/index | 0 | 12 | 1 | 0 | finished |
| I-SV-5_Synchronization_and_IPC/mailboxes | 2 | 5 | 1 | 3 | open |
| I-SV-5_Synchronization_and_IPC/semaphores | 4 | 7 | 2 | 6 | open |
| I-SV-6_Compiler_Directives_and_Generates/index | 0 | 12 | 1 | 1 | open |
| I-SV-7_DPI_and_Foreign_Language_Interfaces/index | 2 | 14 | 1 | 3 | open |
| I-SV-8_Power_Intent_and_UPF/index | 0 | 15 | 1 | 1 | open |
| I-SV-9_Why_UVM/index | 4 | 12 | 3 | 7 | open |
| I-UVM-1A_Components/index | 3 | 5 | 1 | 4 | open |
| I-UVM-1B_The_UVM_Factory/index | 2 | 7 | 2 | 4 | open |
| I-UVM-1C_UVM_Phasing/index | 2 | 11 | 4 | 5 | open |
| I-UVM-1D_Reporting_and_Run_Control/index | 2 | 9 | 1 | 3 | open |
| I-UVM-2A_Component_Roles/index | 3 | 10 | 2 | 5 | open |
| I-UVM-2B_TLM_Connections/index | 1 | 13 | 6 | 7 | open |
| I-UVM-2C_Configuration_and_Resources/index | 1 | 8 | 1 | 2 | open |
| I-UVM-3A_Fundamentals/index | 1 | 8 | 4 | 5 | open |
| I-UVM-3B_Advanced_Sequencing_and_Layering/coordinated-attack-lab | 1 | 5 | 2 | 3 | open |
| I-UVM-3B_Advanced_Sequencing_and_Layering/index | 1 | 12 | 1 | 2 | open |
| I-UVM-3B_Advanced_Sequencing_and_Layering/interrupt-handling | 0 | 13 | 3 | 2 | open |
| I-UVM-3B_Advanced_Sequencing_and_Layering/layered-sequences | 1 | 12 | 2 | 3 | open |
| I-UVM-3B_Advanced_Sequencing_and_Layering/sequence-arbitration | 2 | 9 | 3 | 5 | open |
| I-UVM-3B_Advanced_Sequencing_and_Layering/sequence-libraries | 0 | 9 | 0 | 0 | finished |
| I-UVM-3B_Advanced_Sequencing_and_Layering/sequencer-driver-handshake | 3 | 8 | 1 | 4 | open |
| I-UVM-3B_Advanced_Sequencing_and_Layering/uvm-virtual-sequencer | 1 | 6 | 1 | 2 | open |
| I-UVM-3B_Advanced_Sequencing_and_Layering/virtual-sequences | 1 | 14 | 2 | 3 | open |
| I-UVM-3C_First_Complete_Testbench/index | 1 | 11 | 5 | 6 | open |
| I-UVM-4_UVM_Policy_Classes/index | 2 | 4 | 1 | 3 | open |
| I-UVM-5_UVM_Container_Classes/index | 1 | 9 | 2 | 3 | open |
| I-UVM-6_UVM_Recording_Classes/index | 1 | 7 | 1 | 2 | open |

## T3_Advanced

| Lesson | Hand-drawn | Kit | Interactive | Left | Status |
| --- | ---: | ---: | ---: | ---: | --- |
| A-UVM-4A_RAL_Fundamentals/index | 1 | 14 | 1 | 2 | open |
| A-UVM-4B_Advanced_RAL_Techniques/built-in-ral-sequences | 0 | 9 | 0 | 0 | finished |
| A-UVM-4B_Advanced_RAL_Techniques/explicit-vs-implicit | 0 | 11 | 1 | 1 | open |
| A-UVM-4B_Advanced_RAL_Techniques/frontdoor-vs-backdoor | 2 | 8 | 1 | 3 | open |
| A-UVM-4B_Advanced_RAL_Techniques/index | 2 | 12 | 1 | 3 | open |
| A-UVM-5_UVM_Callbacks/index | 3 | 8 | 2 | 5 | open |
| A-UVM-6_Scoreboards_and_Reference_Models/index | 0 | 7 | 4 | 2 | open |
| A-UVM-7_VIP_Construction/index | 0 | 16 | 4 | 4 | open |
| A-UVM-8_Multi_Agent_Topologies/index | 0 | 15 | 2 | 2 | open |
| A-UVM-9_Reset_and_Error_Injection/index | 0 | 8 | 2 | 2 | open |
| B-AHB-1_AHB_Design_Timing_Mechanics/index | 3 | 11 | 3 | 6 | open |
| B-AHB-2_AHB_Pitfalls_and_Deadlocks/index | 0 | 26 | 3 | 3 | open |
| B-AHB-3_AHB_Verification/index | 2 | 12 | 1 | 3 | open |
| B-AMBA-1_Protocol_Families_and_Tradeoffs/index | 0 | 21 | 1 | 1 | open |
| B-AMBA-2_Protocol_Intuition_and_Memory_Hooks/index | 3 | 18 | 3 | 6 | open |
| B-AMBA-F1_Bridges_and_System_Integration/index | 1 | 20 | 1 | 2 | open |
| B-AMBA-F2_Future_Protocols_ACE_CHI/index | 0 | 16 | 0 | 0 | finished |
| B-AMBA-F3_Interview_Debug_Clinic/index | 0 | 26 | 5 | 4 | open |
| B-APB-1_APB_Protocol_and_Verification/index | 0 | 17 | 0 | 0 | finished |
| B-AXI-1_AXI_Channel_Architecture/index | 2 | 20 | 5 | 7 | open |
| B-AXI-2_AXI_Burst_Math/index | 5 | 7 | 1 | 6 | open |
| B-AXI-3_AXI_Ordering_and_IDs/index | 0 | 16 | 1 | 1 | open |
| B-AXI-4_AXI_Expert_Features_Cache_Atomics/index | 3 | 16 | 1 | 4 | open |
| B-AXI-5_AXI_Pitfalls_Interconnect_Deadlocks/index | 0 | 13 | 2 | 2 | open |
| B-AXI-6_AXI_Verification_Performance/index | 0 | 15 | 2 | 1 | open |

## T4_Expert

| Lesson | Hand-drawn | Kit | Interactive | Left | Status |
| --- | ---: | ---: | ---: | ---: | --- |
| E-AI-1_AI_Driven_Verification/index | 4 | 6 | 3 | 6 | open |
| E-CUST-1_UVM_Methodology_Customization/index | 0 | 11 | 2 | 2 | open |
| E-DBG-1_Advanced_UVM_Debug_Methodologies/effective-debug | 0 | 10 | 1 | 1 | open |
| E-DBG-1_Advanced_UVM_Debug_Methodologies/hang-lab | 0 | 13 | 2 | 2 | open |
| E-DBG-1_Advanced_UVM_Debug_Methodologies/index | 0 | 8 | 2 | 2 | open |
| E-EMU-1_Emulation_Aware_Verification/index | 2 | 12 | 1 | 3 | open |
| E-INT-1_Integrating_UVM_with_Formal_Verification/index | 1 | 16 | 2 | 3 | open |
| E-PERF-1_UVM_Performance/index | 3 | 12 | 2 | 5 | open |
| E-PSS-1_Portable_Stimulus_Standard/index | 3 | 11 | 1 | 4 | open |
| E-PWR-1_Power_Aware_Verification/index | 0 | 12 | 2 | 2 | open |
| E-PYUVM-1_Python_Based_Verification/index | 0 | 15 | 2 | 2 | open |
| E-RISCV-1_RISC_V_Verification_Methodology/index | 1 | 14 | 1 | 1 | open |
| E-SOC-1_SoC-Level_Verification_Strategies/index | 1 | 15 | 1 | 2 | open |
| E-SOC-1_SoC-Level_Verification_Strategies/pss | 0 | 12 | 0 | 0 | finished |
| E-UVM-ML-1_Multi_Language_Verification/index | 2 | 13 | 2 | 4 | open |

## Old-look components

| Component | Old-look embeds | Lessons |
| --- | ---: | ---: |
| ObjectHandleVisualizer | 13 | 10 |
| AnimatedUvmSequenceDriverHandshakeDiagram | 11 | 10 |
| TimeSlotTraceVisualizer | 8 | 8 |
| TimescaleLab | 8 | 2 |
| ConstraintSolverHeatmapVisualizer | 7 | 4 |
| InteractiveCode | 7 | 7 |
| MailboxSemaphoreGame | 7 | 4 |
| ConstraintSolverExplorer | 6 | 4 |
| CoverageCrossExplorerVisualizer | 6 | 5 |
| FileReadCursorVisualizer | 6 | 1 |
| ProtocolWaveform | 6 | 3 |
| SubroutineLab | 6 | 1 |
| AnalysisBroadcastVisualizer | 5 | 4 |
| DebuggingSimulator | 5 | 5 |
| AxiChannelHandshakeVisualizer | 4 | 3 |
| SelfCheckBenchLab | 4 | 1 |
| SequencerArbitrationSandbox | 4 | 4 |
| TimeSlotRegionMap | 4 | 4 |
| TimingControlExplorer | 4 | 2 |
| VIPReuseVisualizer | 4 | 4 |
| AhbPipelineBurstVisualizer | 3 | 3 |
| AxiDeadlockSimulator | 3 | 3 |
| AxiMemoryMathVisualizer | 3 | 3 |
| DPIBoundaryInspector | 3 | 3 |
| EventRegionGame | 3 | 2 |
| IpcSmellClinic | 3 | 1 |
| LoopTracer | 3 | 1 |
| MultiAgentCoordinationVisualizer | 3 | 2 |
| PolymorphismDispatchVisualizer | 3 | 2 |
| PrintingLab | 3 | 1 |
| RunEndingExplorer | 3 | 3 |
| SVSchedulerRegionVisualizer | 3 | 2 |
| TelemetryEventBusVisualizer | 3 | 3 |
| UvmPhasingDiagram | 3 | 3 |
| AnimatedUvmTestbenchDiagram | 2 | 2 |
| AxiIdOrderingVisualizer | 2 | 2 |
| BridgeTranslationExplorer | 2 | 2 |
| CallbackTimingVisualizer | 2 | 1 |
| ClockingBlockSkewVisualizer | 2 | 2 |
| ConfigDbExplorer | 2 | 2 |
| CovergroupBuilder | 2 | 2 |
| DeferredReportVisualizer | 2 | 2 |
| FsmEdgeStepper | 2 | 2 |
| PowerDomainVisualizer | 2 | 2 |
| RALPredictorVisualizer | 2 | 2 |
| RaceConditionDebugger | 2 | 2 |
| RalRegisterMapVisualizer | 2 | 2 |
| RegionTraceExercise | 2 | 1 |
| TemporalLogicExplorer | 2 | 2 |
| TestbenchDriveComparison | 2 | 2 |
| UvmSequenceHierarchyVisualizer | 2 | 2 |
| VirtualSequencerExplorer | 2 | 2 |
| AmbaFamilyExplorer | 1 | 1 |
| BindDirectiveVisualizer | 1 | 1 |
| ConstraintSolverVisualizer | 1 | 1 |
| EventMemoryMatrix | 1 | 1 |
| ExclusiveAccessVisualizer | 1 | 1 |
| FactoryOverrideExplorerVisualizer | 1 | 1 |
| FactoryOverrideVisualizer | 1 | 1 |
| FormalVsSimulationVisualizer | 1 | 1 |
| GenerateElaborationVisualizer | 1 | 1 |
| InteractiveUvmArchitectureDiagram | 1 | 1 |
| InterfaceSignalFlow | 1 | 1 |
| MethodologyPhaseVisualizer | 1 | 1 |
| ModportExplorer | 1 | 1 |
| ProtocolAnalogyExplorer | 1 | 1 |
| PssIntentMapVisualizer | 1 | 1 |
| RaceDebugChallenge | 1 | 1 |
| ReadmemLoader | 1 | 1 |
| TLMPortConnector | 1 | 1 |
| TlmConnectionBuilderVisualizer | 1 | 1 |
| TransactionRecordingVisualizer | 1 | 1 |
| UVMTreeExplorer | 1 | 1 |
| UvmContainerVisualizer | 1 | 1 |
| UvmPhaseTimelineVisualizer | 1 | 1 |
| UvmPolicyVisualizer | 1 | 1 |
| UvmVirtualSequencerDiagram | 1 | 1 |
