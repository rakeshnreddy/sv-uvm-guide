"use client";

import type { ReactNode } from "react";

import {
  createLazyComponentCache,
  InteractiveSlot,
  type InteractiveSlotProps,
  type InteractiveComponent,
  type InteractiveLoader,
  type InteractiveModule,
} from "./InteractiveSlot";
import {
  interactiveComponentProps,
  lazyMdxInteractivePlaceholder,
  type LazyMdxInteractiveName,
} from "./lazy-mdx-interactives";

type MdxInteractiveProps = Record<string, unknown> & { children?: ReactNode };

const asMdxModule = (component: unknown): InteractiveModule => ({
  default: component as InteractiveComponent,
});

const loaders = {
  AnimatedUvmSequenceDriverHandshakeDiagram: () => import("@/components/diagrams/AnimatedUvmSequenceDriverHandshakeDiagram").then(module => asMdxModule(module.AnimatedUvmSequenceDriverHandshakeDiagram)),
  DataTypeComparisonChart: () => import("@/components/charts/DataTypeComparisonChart").then(module => asMdxModule(module.default)),
  UvmPhasingDiagram: () => import("@/components/diagrams/UvmPhasingDiagram").then(module => asMdxModule(module.default)),
  AnimatedUvmTestbenchDiagram: () => import("@/components/diagrams/AnimatedUvmTestbenchDiagram").then(module => asMdxModule(module.default)),
  UvmVirtualSequencerDiagram: () => import("@/components/diagrams/UvmVirtualSequencerDiagram").then(module => asMdxModule(module.default)),
  InteractiveUvmArchitectureDiagram: () => import("@/components/diagrams/InteractiveUvmArchitectureDiagram").then(module => asMdxModule(module.default)),
  SystemVerilogDataTypesAnimation: () => import("@/components/animations/SystemVerilogDataTypesAnimation").then(module => asMdxModule(module.default)),
  InterfaceSignalFlow: () => import("@/components/animations/InterfaceSignalFlow").then(module => asMdxModule(module.default)),
  ProceduralBlocksSimulator: () => import("@/components/animations/ProceduralBlocksSimulator").then(module => asMdxModule(module.default)),
  DebuggingSimulator: () => import("@/components/ui/DebuggingSimulator").then(module => asMdxModule(module.default)),
  InteractiveCode: () => import("@/components/ui/InteractiveCode").then(module => asMdxModule(module.InteractiveCode)),
  CurriculumDataTypeExplorer: () => import("@/components/curriculum/f2/DataTypeExplorer").then(module => asMdxModule(module.default)),
  InteractiveCostOfBugGraph: () => import("@/components/curriculum/f1/InteractiveCostOfBugGraph").then(module => asMdxModule(module.default)),
  HallOfShameCarousel: () => import("@/components/curriculum/f1/HallOfShameCarousel").then(module => asMdxModule(module.default)),
  VerificationMethodologiesDiagram: () => import("@/components/curriculum/f1/VerificationMethodologiesDiagram").then(module => asMdxModule(module.default)),
  FirstBugHuntGame: () => import("@/components/curriculum/f1/FirstBugHuntGame").then(module => asMdxModule(module.default)),
  CurriculumDataTypeQuiz: () => import("@/components/curriculum/f2/CurriculumDataTypeQuiz").then(module => asMdxModule(module.default)),
  DynamicStructureVisualizer: () => import("@/components/curriculum/f2/DynamicStructureVisualizer").then(module => asMdxModule(module.default)),
  QueueOperationLab: () => import("@/components/curriculum/f2/QueueOperationLab").then(module => asMdxModule(module.default)),
  ConfigDbExplorer: () => import("@/components/curriculum/interactives/ConfigDbExplorer").then(module => asMdxModule(module.default)),
  PacketSorterGame: () => import("@/components/curriculum/f2/PacketSorterGame").then(module => asMdxModule(module.default)),
  SystemVerilog3DVisualizer: () => import("@/components/curriculum/f2/SystemVerilog3DVisualizer").then(module => asMdxModule(module.default)),
  VirtualSequencerExplorer: () => import("@/components/curriculum/interactives/VirtualSequencerExplorer").then(module => asMdxModule(module.default)),
  TelemetryEventBusVisualizer: () => import("@/components/visuals/TelemetryEventBusVisualizer").then(module => asMdxModule(module.default)),
  FormalVsSimulationVisualizer: () => import("@/components/visuals/FormalVsSimulationVisualizer").then(module => asMdxModule(module.default)),
  ModportExplorer: () => import("@/components/visuals/ModportExplorer").then(module => asMdxModule(module.ModportExplorer)),
  EventRegionGame: () => import("@/components/visuals/EventRegionGame").then(module => asMdxModule(module.default)),
  BoundaryProbe: () => import("@/components/curriculum/f1/BoundaryProbe").then(module => asMdxModule(module.default)),
  RegionTraceExercise: () => import("@/components/visuals/RegionTraceExercise").then(module => asMdxModule(module.default)),
  SignednessVisualizer: () => import("@/components/visuals/SignednessVisualizer").then(module => asMdxModule(module.default)),
  DesignGapChart: () => import("@/components/visuals/DesignGapChart").then(module => asMdxModule(module.default)),
  LogicStateDiagram: () => import("@/components/visuals/LogicStateDiagram").then(module => asMdxModule(module.default)),
  StringMethodExplorer: () => import("@/components/visuals/StringMethodExplorer").then(module => asMdxModule(module.default)),
  EnumMethodVisualizer: () => import("@/components/visuals/EnumMethodVisualizer").then(module => asMdxModule(module.default)),
  LiteralDecoder: () => import("@/components/visuals/LiteralDecoder").then(module => asMdxModule(module.default)),
  ArrayMethodExplorer: () => import("@/components/visuals/ArrayMethodExplorer").then(module => asMdxModule(module.default)),
  MailboxSemaphoreGame: () => import("@/components/visuals/MailboxSemaphoreGame").then(module => asMdxModule(module.default)),
  VerilogVsSystemVerilog: () => import("@/components/visuals/VerilogVsSystemVerilog").then(module => asMdxModule(module.default)),
  ConstraintSolverExplorer: () => import("@/components/visuals/ConstraintSolverExplorer").then(module => asMdxModule(module.ConstraintSolverExplorer)),
  ConstraintSolverVisualizer: () => import("@/components/curriculum/interactives/ConstraintSolverVisualizer").then(module => asMdxModule(module.default)),
  CovergroupBuilder: () => import("@/components/visuals/CovergroupBuilder").then(module => asMdxModule(module.CovergroupBuilder)),
  DPIBoundaryInspector: () => import("@/components/visuals/DPIBoundaryInspector").then(module => asMdxModule(module.default)),
  FactoryOverrideVisualizer: () => import("@/components/curriculum/interactives/FactoryOverrideVisualizer").then(module => asMdxModule(module.default)),
  InterviewQuestionPlayground: () => import("@/components/curriculum/interactives/InterviewQuestionPlayground").then(module => asMdxModule(module.default)),
  RALPredictorVisualizer: () => import("@/components/visuals/RALPredictorVisualizer").then(module => asMdxModule(module.default)),
  TemporalLogicExplorer: () => import("@/components/curriculum/interactives/TemporalLogicExplorer").then(module => asMdxModule(module.default)),
  TLMPortConnector: () => import("@/components/curriculum/interactives/TLMPortConnector").then(module => asMdxModule(module.default)),
  UVMTreeExplorer: () => import("@/components/curriculum/interactives/UVMTreeExplorer").then(module => asMdxModule(module.default)),
  MethodologyPhaseVisualizer: () => import("@/components/visuals/MethodologyPhaseVisualizer").then(module => asMdxModule(module.default)),
  VIPReuseVisualizer: () => import("@/components/visuals/VIPReuseVisualizer").then(module => asMdxModule(module.default)),
  BindDirectiveVisualizer: () => import("@/components/visuals/BindDirectiveVisualizer").then(module => asMdxModule(module.default)),
  GenerateElaborationVisualizer: () => import("@/components/visuals/GenerateElaborationVisualizer").then(module => asMdxModule(module.default)),
  UvmPolicyVisualizer: () => import("@/components/visuals/UvmPolicyVisualizer").then(module => asMdxModule(module.default)),
  UvmContainerVisualizer: () => import("@/components/visuals/UvmContainerVisualizer").then(module => asMdxModule(module.default)),
  TransactionRecordingVisualizer: () => import("@/components/visuals/TransactionRecordingVisualizer").then(module => asMdxModule(module.default)),
  PowerDomainVisualizer: () => import("@/components/curriculum/interactives/visuals/PowerDomainVisualizer").then(module => asMdxModule(module.default)),
  SVSchedulerRegionVisualizer: () => import("@/components/visualizers/SVSchedulerRegionVisualizer").then(module => asMdxModule(module.SVSchedulerRegionVisualizer)),
  TlmConnectionBuilderVisualizer: () => import("@/components/visualizers/TlmConnectionBuilderVisualizer").then(module => asMdxModule(module.TlmConnectionBuilderVisualizer)),
  FactoryOverrideExplorerVisualizer: () => import("@/components/visualizers/FactoryOverrideExplorerVisualizer").then(module => asMdxModule(module.FactoryOverrideExplorerVisualizer)),
  ConstraintSolverHeatmapVisualizer: () => import("@/components/visualizers/ConstraintSolverHeatmapVisualizer").then(module => asMdxModule(module.ConstraintSolverHeatmapVisualizer)),
  SvaSequenceWaveformVisualizer: () => import("@/components/visualizers/SvaSequenceWaveformVisualizer").then(module => asMdxModule(module.SvaSequenceWaveformVisualizer)),
  CoverageCrossExplorerVisualizer: () => import("@/components/visualizers/CoverageCrossExplorerVisualizer").then(module => asMdxModule(module.CoverageCrossExplorerVisualizer)),
  RalRegisterMapVisualizer: () => import("@/components/visualizers/RalRegisterMapVisualizer").then(module => asMdxModule(module.RalRegisterMapVisualizer)),
  UvmPhaseTimelineVisualizer: () => import("@/components/visualizers/UvmPhaseTimelineVisualizer").then(module => asMdxModule(module.UvmPhaseTimelineVisualizer)),
  UvmSequenceHierarchyVisualizer: () => import("@/components/visualizers/UvmSequenceHierarchyVisualizer").then(module => asMdxModule(module.UvmSequenceHierarchyVisualizer)),
  PssIntentMapVisualizer: () => import("@/components/visualizers/PssIntentMapVisualizer").then(module => asMdxModule(module.PssIntentMapVisualizer)),
  ProtocolWaveform: () => import("@/components/mdx/ProtocolWaveform").then(module => asMdxModule(module.ProtocolWaveform)),
  AmbaFamilyExplorer: () => import("@/components/visualizers/AmbaFamilyExplorer").then(module => asMdxModule(module.AmbaFamilyExplorer)),
  ProtocolAnalogyExplorer: () => import("@/components/visualizers/ProtocolAnalogyExplorer").then(module => asMdxModule(module.ProtocolAnalogyExplorer)),
  AhbPipelineBurstVisualizer: () => import("@/components/visualizers/AhbPipelineBurstVisualizer").then(module => asMdxModule(module.default)),
  AxiChannelHandshakeVisualizer: () => import("@/components/visualizers/AxiChannelHandshakeVisualizer").then(module => asMdxModule(module.default)),
  AxiMemoryMathVisualizer: () => import("@/components/visualizers/AxiMemoryMathVisualizer").then(module => asMdxModule(module.default)),
  AxiIdOrderingVisualizer: () => import("@/components/visualizers/AxiIdOrderingVisualizer").then(module => asMdxModule(module.default)),
  ExclusiveAccessVisualizer: () => import("@/components/visualizers/ExclusiveAccessVisualizer").then(module => asMdxModule(module.default)),
  AxiDeadlockSimulator: () => import("@/components/visualizers/AxiDeadlockSimulator").then(module => asMdxModule(module.default)),
  BridgeTranslationExplorer: () => import("@/components/visualizers/BridgeTranslationExplorer").then(module => asMdxModule(module.default)),
  TimeSlotRegionMap: () => import("@/components/visuals/TimeSlotRegionMap").then(module => asMdxModule(module.default)),
  TimeSlotTraceVisualizer: () => import("@/components/visuals/TimeSlotTraceVisualizer").then(module => asMdxModule(module.default)),
  RaceConditionDebugger: () => import("@/components/visuals/RaceConditionDebugger").then(module => asMdxModule(module.default)),
  TestbenchDriveComparison: () => import("@/components/visuals/TestbenchDriveComparison").then(module => asMdxModule(module.default)),
  RaceDebugChallenge: () => import("@/components/visuals/RaceDebugChallenge").then(module => asMdxModule(module.default)),
  NetResolutionSimulator: () => import("@/components/visuals/NetResolutionSimulator").then(module => asMdxModule(module.default)),
  OperatorExplorer: () => import("@/components/visuals/OperatorExplorer").then(module => asMdxModule(module.default)),
  PackedLayoutExplorer: () => import("@/components/visuals/PackedLayoutExplorer").then(module => asMdxModule(module.default)),
  SubroutineLab: () => import("@/components/visuals/SubroutineLab").then(module => asMdxModule(module.default)),
  ForkJoinVisualizer: () => import("@/components/visuals/ForkJoinVisualizer").then(module => asMdxModule(module.default)),
  ClockingBlockSkewVisualizer: () => import("@/components/visuals/ClockingBlockSkewVisualizer").then(module => asMdxModule(module.default)),
  ObjectHandleVisualizer: () => import("@/components/visuals/ObjectHandleVisualizer").then(module => asMdxModule(module.default)),
  PolymorphismDispatchVisualizer: () => import("@/components/visuals/PolymorphismDispatchVisualizer").then(module => asMdxModule(module.default)),
  AnalysisBroadcastVisualizer: () => import("@/components/visuals/AnalysisBroadcastVisualizer").then(module => asMdxModule(module.default)),
  ScoreboardMatchingVisualizer: () => import("@/components/visuals/ScoreboardMatchingVisualizer").then(module => asMdxModule(module.default)),
  CallbackTimingVisualizer: () => import("@/components/visuals/CallbackTimingVisualizer").then(module => asMdxModule(module.default)),
  MultiAgentCoordinationVisualizer: () => import("@/components/visuals/MultiAgentCoordinationVisualizer").then(module => asMdxModule(module.default)),
  SequencerArbitrationSandbox: () => import("@/components/exercises/SequencerArbitrationSandbox").then(module => asMdxModule(module.default)),
  ScenarioSorter: () => import("@/components/visuals/ScenarioSorter").then(module => asMdxModule(module.default)),
  DecisionLab: () => import("@/components/visuals/DecisionLab").then(module => asMdxModule(module.default)),
  SelfCheckBenchLab: () => import("@/components/visuals/SelfCheckBenchLab").then(module => asMdxModule(module.default)),
  TimescaleLab: () => import("@/components/visuals/TimescaleLab").then(module => asMdxModule(module.default)),
  KeywordSetExplorer: () => import("@/components/visuals/KeywordSetExplorer").then(module => asMdxModule(module.default)),
  CounterBenchLab: () => import("@/components/curriculum/f1/CounterBenchLab").then(module => asMdxModule(module.default)),
  RunEndingExplorer: () => import("@/components/visuals/RunEndingExplorer").then(module => asMdxModule(module.default)),
  FileReadCursorVisualizer: () => import("@/components/visuals/FileReadCursorVisualizer").then(module => asMdxModule(module.default)),
  XCheckLab: () => import("@/components/visuals/XCheckLab").then(module => asMdxModule(module.default)),
  LoopTracer: () => import("@/components/visuals/LoopTracer").then(module => asMdxModule(module.default)),
  EventMemoryMatrix: () => import("@/components/visuals/EventMemoryMatrix").then(module => asMdxModule(module.default)),
  PrintingLab: () => import("@/components/visuals/PrintingLab").then(module => asMdxModule(module.default)),
  ReadmemLoader: () => import("@/components/visuals/ReadmemLoader").then(module => asMdxModule(module.default)),
  TimingControlExplorer: () => import("@/components/visuals/TimingControlExplorer").then(module => asMdxModule(module.default)),
  FixPathDecisionLab: () => import("@/components/curriculum/f1/FixPathDecisionLab").then(module => asMdxModule(module.default)),
  IpcSmellClinic: () => import("@/components/visuals/IpcSmellClinic").then(module => asMdxModule(module.default)),
  ArraySelectExplorer: () => import("@/components/visuals/ArraySelectExplorer").then(module => asMdxModule(module.default)),
  ExpressionTreeExplorer: () => import("@/components/visuals/ExpressionTreeExplorer").then(module => asMdxModule(module.default)),
  VerificationMethodsExplorer: () => import("@/components/curriculum/f1/VerificationMethodsExplorer").then(module => asMdxModule(module.default)),
  ClosureBudgetLab: () => import("@/components/curriculum/f1/ClosureBudgetLab").then(module => asMdxModule(module.default)),
  ShiftLeftTimeline: () => import("@/components/curriculum/f1/ShiftLeftTimeline").then(module => asMdxModule(module.default)),
  StreamPackLab: () => import("@/components/visuals/StreamPackLab").then(module => asMdxModule(module.default)),
  FsmEdgeStepper: () => import("@/components/visuals/FsmEdgeStepper").then(module => asMdxModule(module.default)),
  DeferredReportVisualizer: () => import("@/components/visuals/DeferredReportVisualizer").then(module => asMdxModule(module.default)),
} satisfies Record<LazyMdxInteractiveName, InteractiveLoader>;

/** The lazy components, shared by every slot on the page; Retry drops a failed one. */
export const lazyMdxComponentCache = createLazyComponentCache<LazyMdxInteractiveName>(loaders);

/**
 * The slot's props, with the reserved heights for 1024 to 1279 px
 * (`midHeight`, see MID_BAND in lazy-mdx-interactives.ts) and for 640 to
 * 1023 px (`tabletHeight`, see TABLET_BAND), which the placeholder applies as
 * its min-height in those bands.
 */
export type LazyMdxSlotProps = InteractiveSlotProps<LazyMdxInteractiveName> & { midHeight: number; tabletHeight: number };

export function lazyMdxSlotProps(name: LazyMdxInteractiveName, props: MdxInteractiveProps): LazyMdxSlotProps {
  const { title, height, midHeight, tabletHeight, mobileHeight } = lazyMdxInteractivePlaceholder(name, props);
  return {
    name,
    title,
    height,
    midHeight,
    tabletHeight,
    mobileHeight,
    cache: lazyMdxComponentCache,
    componentProps: interactiveComponentProps(props),
  };
}

/**
 * An MDX interactive by name: loaded on demand, inside an error boundary with
 * Retry, and held in place by its server HTML or a placeholder of its expected
 * height while its code loads (see InteractiveSlot). An instance can state its
 * own placeholder heights with `placeholderHeight`, `placeholderMidHeight`,
 * `placeholderTabletHeight` and `placeholderMobileHeight`; those props are not passed on to the interactive.
 */
export function LazyMdxInteractive({ name, ...props }: MdxInteractiveProps & { name: LazyMdxInteractiveName }) {
  return <InteractiveSlot {...lazyMdxSlotProps(name, props)} />;
}
