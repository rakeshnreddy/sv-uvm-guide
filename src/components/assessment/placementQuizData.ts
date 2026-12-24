import type { PlacementRouteTarget } from '@/lib/learning-paths';

export type PlacementCategory = 'foundations' | 'methodology' | 'debug' | 'amba';

export type PlacementDifficulty = 'intro' | 'intermediate' | 'advanced';

export interface PlacementOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

export interface PlacementQuestion {
  id: string;
  prompt: string;
  category: PlacementCategory;
  difficulty: PlacementDifficulty;
  rationale: string;
  options: PlacementOption[];
}

export interface PlacementAnswer {
  questionId: string;
  optionId: string;
}

export interface CategoryScore {
  correct: number;
  total: number;
}

export interface PlacementResults {
  assessmentVersion: string;
  scoringVersion: string;
  answeredCount: number;
  invalidResponseCount: number;
  isComplete: boolean;
  totalQuestions: number;
  totalCorrect: number;
  categoryScores: Record<PlacementCategory, CategoryScore>;
  overallPercent: number;
  recommendedTier: PlacementTierRecommendation;
}

/** v4 added the race, clocking-block, assertion-implication and virtual-sequence questions; v5 added the AMBA area. */
export const PLACEMENT_ASSESSMENT_VERSION = 'placement-v5';
/** v4 of the scoring asks for the AMBA area in Tier 4 only; see calculatePlacementResults. */
export const PLACEMENT_SCORING_VERSION = 'placement-scoring-v4';

export interface PlacementTierRecommendation {
  /** The curriculum tier the learner is ready for (1–4). */
  tier: number;
  /** The manifest title of that tier, for example "Tier 2: Intermediate". */
  label: string;
  summary: string;
  focus: string;
  /** Where to start: a learning route, its start step and the steps to skim first (src/lib/learning-paths.ts). */
  route: PlacementRouteTarget;
}

export interface PlacementResource {
  label: string;
  href: string;
}

export interface PlacementCategoryFocus {
  title: string;
  summary: string;
  resources: PlacementResource[];
}

export const placementQuestions: PlacementQuestion[] = [
  {
    id: 'foundations-logic-range',
    prompt:
      "When modelling a register file entry that must track X/Z values during reset, which SystemVerilog data type keeps four-state behaviour without falling back to legacy reg declarations?",
    category: 'foundations',
    difficulty: 'intro',
    rationale: 'Use `logic` for single-driver variables that still need X/Z tracking; `bit` collapses to two states.',
    options: [
      { id: 'bit', label: '`bit [7:0] data_q;`', isCorrect: false },
      { id: 'byte', label: '`byte data_q;`', isCorrect: false },
      { id: 'logic', label: '`logic [7:0] data_q;`', isCorrect: true },
      { id: 'reg', label: '`reg [7:0] data_q;`', isCorrect: false },
    ],
  },
  {
    id: 'foundations-always-block',
    prompt: 'Which procedural block infers its own sensitivity list and asks tools to warn when its body would infer a latch?',
    category: 'foundations',
    difficulty: 'intro',
    rationale: '`always_comb` infers its sensitivity from what the body reads, and tools should warn when latched behaviour can be inferred (IEEE 1800-2023 §9.2.2.2). A path that leaves an output unassigned still infers a latch, so assign every output at the top of the block. See F2C, Procedural Code and Flow Control.',
    options: [
      { id: 'always_ff', label: '`always_ff`', isCorrect: false },
      { id: 'always_comb', label: '`always_comb`', isCorrect: true },
      { id: 'always', label: '`always @(posedge clk)`', isCorrect: false },
      { id: 'initial', label: '`initial begin ... end`', isCorrect: false },
    ],
  },
  {
    id: 'foundations-race',
    prompt:
      'A two-stage pipeline is written as two `always @(posedge clk)` blocks: one runs `b = a;` and the other runs `c = b;`. `c` should get the value `b` had before the edge, but on some simulators it gets the new value. Why, and what is the fix?',
    category: 'foundations',
    difficulty: 'intermediate',
    rationale:
      'At the edge both blocks wake in the Active region, and the standard lets the simulator run them in any order (IEEE 1800-2023 §4.4.2.2, §4.7), so `c = b;` can read `b` before or after `b = a;` writes it. A nonblocking assignment reads its right side at once and schedules the update in the NBA region (§4.9.4), so every block reads the old values first. `#0` only moves the read into the Inactive region (§4.4.2.3), so `c` always gets the new `b`, and `always_ff` adds rules that tools check but does not change the order (§9.2.2.4). See F3C, "What a race is".',
    options: [
      {
        id: 'source_order',
        label: 'Simulators run `always` blocks in source order, so move the block that reads `b` above the block that writes it',
        isCorrect: false,
      },
      {
        id: 'zero_delay',
        label: 'The read can run before the write in the same region. Put `#0` before `c = b;` so the read always waits until `b` has been written',
        isCorrect: false,
      },
      {
        id: 'always_ff',
        label: 'Plain `always` blocks have no defined order, but `always_ff` blocks run in data-flow order, so declare both blocks `always_ff`',
        isCorrect: false,
      },
      {
        id: 'nonblocking',
        label: 'Both blocks wake in the Active region in no defined order. Write `b <= a;` and `c <= b;`: each right side is read at once and the updates wait for the NBA region',
        isCorrect: true,
      },
    ],
  },
  {
    id: 'foundations-interface',
    prompt:
      'You are connecting a synthesizable interface between a driver and monitor. How do you expose the correct directions to each component without duplicating declarations?',
    category: 'foundations',
    difficulty: 'intermediate',
    rationale: 'Define modports on the interface so each component sees only the signals and directions it needs.',
    options: [
      { id: 'modport', label: 'Declare modports on the interface and import them in each component', isCorrect: true },
      { id: 'typedef', label: 'Wrap the interface signals in a typedef struct', isCorrect: false },
      { id: 'virtual', label: 'Use a virtual interface but pass it without modports', isCorrect: false },
      { id: 'alias', label: 'Create alias wires inside every component', isCorrect: false },
    ],
  },
  {
    id: 'foundations-clocking',
    prompt:
      'A testbench reaches the DUT through `clocking cb @(posedge clk); input #1step dout; output #2ns din; endclocking`. What do the two skews mean?',
    category: 'foundations',
    difficulty: 'advanced',
    rationale:
      'Input skews count back from the clock and output skews count forward (IEEE 1800-2023 §14.3, §14.4). A `#1step` input gives the value from just before the edge, the same as sampling in the Preponed region (§4.4.2.1), so it never sees the DUT\'s updates at that edge; only an explicit `#0` input samples after them, in the Observed region (§14.13). A step is the global time precision, not one time unit (§3.14.3). An output with a 2 ns skew changes its signal 2 ns after the clock edge (§14.4, §14.16). See F4C, "Sampling: the photo" and "Driving: the delivery".',
    options: [
      {
        id: 'after_nba',
        label: '`cb.dout` returns the value after the DUT\'s nonblocking updates at the edge; `cb.din <= v` changes `din` 2 ns before the next edge, as a setup margin',
        isCorrect: false,
      },
      {
        id: 'one_unit',
        label: '`cb.dout` is sampled one time unit before the edge, so a change in that last unit is missed; `cb.din <= v` changes `din` at the edge and holds it for 2 ns',
        isCorrect: false,
      },
      {
        id: 'skews',
        label: '`cb.dout` returns the value `dout` had just before the edge, as if sampled in the Preponed region; `cb.din <= v` at the edge changes `din` 2 ns after the edge',
        isCorrect: true,
      },
      {
        id: 'both_after',
        label: 'Both skews count forward from the edge: `cb.dout` is sampled one step after the edge, and `cb.din <= v` changes `din` 2 ns after it',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'foundations-constraint',
    prompt:
      "A randomize call needs to bias transaction IDs toward the range 8'h80–8'hFF while still touching the lower half occasionally. Which construct best captures that intent?",
    category: 'foundations',
    difficulty: 'advanced',
    rationale: 'Use a `dist` constraint so the upper range carries higher weight but lower values remain legal.',
    options: [
      { id: 'randc', label: 'Change the field to `randc`', isCorrect: false },
      { id: 'dist', label: "`constraint { id dist { [8'h80:8'hFF] := 4, [8'h00:8'h7F] := 1 }; }`", isCorrect: true },
      { id: 'foreach', label: 'Iterate with `foreach` to push preferred values', isCorrect: false },
      { id: 'constraint_mode', label: 'Toggle `constraint_mode(0)` on disfavoured constraints', isCorrect: false },
    ],
  },
  {
    id: 'methodology-driver',
    prompt:
      'Your driver drives an item, loops back to `get_next_item()`, and receives the same item again. The sequence never returns from `finish_item()`, and the test ends only at the phase timeout. Which fix aligns with the UVM handshake contract?',
    category: 'methodology',
    difficulty: 'intermediate',
    rationale: 'Each `get_next_item()` needs exactly one `seq_item_port.item_done()`. Without it the item stays in the sequencer FIFO and `get_next_item()` returns it again. See I-UVM-3A, "The classic mistake: a missing item_done()".',
    options: [
      { id: 'grab', label: 'Use `seq_item_port.grab()` before every item', isCorrect: false },
      { id: 'disable', label: 'Disable the sequencer arbitration by forcing mode to lock', isCorrect: false },
      { id: 'raise_objection', label: 'Raise an objection before pulling the next item', isCorrect: false },
      { id: 'item_done', label: 'Call `seq_item_port.item_done()` once for every `get_next_item()`', isCorrect: true },
    ],
  },
  {
    id: 'methodology-config',
    prompt:
      'A passive monitor at `uvm_test_top.env.agt.monitor` still observes default configuration values even after your test (`uvm_test_top`) calls `uvm_config_db#(my_cfg)::set(this, "env.agt.monitor", "cfg", cfg)`. What did you likely miss?',
    category: 'methodology',
    difficulty: 'advanced',
    rationale: 'Nothing reads a config_db entry until the component calls `uvm_config_db#(my_cfg)::get()`, normally in `build_phase`. The get() finds the entry only if the field name and type are the same and the stored scope (the setter\'s full name, a dot, then the pattern) matches the caller\'s path. See I-UVM-2C, "What a get() can see: three filters".',
    options: [
      { id: 'get_build', label: 'Calling `uvm_config_db::get()` in the monitor `build_phase`', isCorrect: true },
      { id: 'set_time', label: 'Moving the `set` call into `end_of_elaboration_phase`', isCorrect: false },
      { id: 'factory', label: 'Registering the config type with the factory', isCorrect: false },
      { id: 'analysis', label: 'Publishing the config on an analysis port', isCorrect: false },
    ],
  },
  {
    id: 'methodology-passive',
    prompt: 'You need a passive UVM agent for scoreboarding only. Which component state keeps the driver from driving pins?',
    category: 'methodology',
    difficulty: 'intro',
    rationale: 'Setting `is_active` to `UVM_PASSIVE` skips driver+sequencer construction while keeping the monitor.',
    options: [
      { id: 'disable_run', label: 'Disable the driver `run_phase` using objections', isCorrect: false },
      { id: 'build_phase', label: 'Avoid constructing the driver inside `build_phase` manually', isCorrect: false },
      { id: 'passive', label: 'Set the agent `is_active` field to `UVM_PASSIVE`', isCorrect: true },
      { id: 'factory_override', label: 'Factory override the driver with `uvm_null_component`', isCorrect: false },
    ],
  },
  {
    id: 'methodology-virtual-sequence',
    prompt:
      'A test must program the DUT through its APB agent, then send traffic through its AXI agent. Each agent has its own sequencer and driver. How does a virtual sequence coordinate them?',
    category: 'methodology',
    difficulty: 'advanced',
    rationale:
      'A virtual sequence starts other sequences and sends no items of its own. Each child runs on the sequencer passed to its `start()` (IEEE 1800.2-2020 §14.2.3.1), so its items go through that agent\'s sequencer and driver, and the order across agents comes from the statements in `body()`. A virtual sequencer only holds the handles, which a sequence running on it reaches through `p_sequencer` (Annex B.3.3); it has no connection to the drivers and decides no order. A child started with `start(null, this)` gets its parent\'s sequencer in the reference implementation, never another agent\'s. See I-UVM-3B, "A virtual sequence starts sequences; it sends no items".',
    options: [
      {
        id: 'forward_items',
        label: 'It sends both kinds of item to a virtual sequencer, which forwards each item to the matching agent\'s driver over a TLM connection',
        isCorrect: false,
      },
      {
        id: 'start_children',
        label: 'Its `body()` starts an APB sequence on the APB sequencer, then an AXI sequence on the AXI sequencer, through handles in a virtual sequencer or set by the test',
        isCorrect: true,
      },
      {
        id: 'vsqr_arbitrates',
        label: 'It runs on a virtual sequencer, whose arbitration grants the APB agent first and the AXI agent once programming is done',
        isCorrect: false,
      },
      {
        id: 'null_inherit',
        label: 'It starts each child with `start(null, this)`, and UVM finds the agent sequencer whose item type matches the child',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'debug-coverage',
    prompt:
      'Functional coverage shows a gap on cross bins that only trigger when errors occur. How do you close coverage without faking successes?',
    category: 'debug',
    difficulty: 'advanced',
    rationale: 'Author targeted negative tests or targeted sequences that legitimately exercise the error scenarios.',
    options: [
      { id: 'ignore_bins', label: 'Mark the cross bins as `ignore_bins`', isCorrect: false },
      { id: 'targeted_test', label: 'Write targeted negative tests that hit the error paths intentionally', isCorrect: true },
      { id: 'force_coverage', label: 'Use `$set_coverage_db_name` to merge with older runs', isCorrect: false },
      { id: 'weight_zero', label: 'Set the bin weight to zero and call coverage done', isCorrect: false },
    ],
  },
  {
    id: 'debug-assertion-vacuity',
    prompt:
      'In a regression where `req` never goes high, `assert property (@(posedge clk) req |=> gnt);` reports no failures. Which statement is right?',
    category: 'debug',
    difficulty: 'intermediate',
    rationale:
      '`|=>` starts the check at the clock tick after the left side matches, so `req |=> gnt` is the same check as `req |-> ##1 gnt`; `|->` starts it at the same tick (IEEE 1800-2023 §16.12.7). When the left side does not match, the implication succeeds without looking at `gnt` (§16.12.7). That is a vacuous success, and the standard does not count it as a pass or a failure of the assertion (§16.14.8). Cover the trigger, for example `cover property (@(posedge clk) req);`, to show the check ran (§16.14.3). See I-SV-4A, "Properties and implication" and "Vacuity: green does not mean checked".',
    options: [
      {
        id: 'same_tick',
        label: '`gnt` must be high in the same clock tick as each `req`. With no `req`, every attempt succeeded vacuously, so the run checked nothing about `gnt`',
        isCorrect: false,
      },
      {
        id: 'would_fail',
        label: '`gnt` must be high one clock tick after each `req`. An attempt with `req` low counts as a failure, so `req` must have gone high after all',
        isCorrect: false,
      },
      {
        id: 'reversed',
        label: '`gnt` must be high in the same clock tick as each `req`. No failures shows that `gnt` never rose without a `req` before it',
        isCorrect: false,
      },
      {
        id: 'vacuous',
        label: '`gnt` must be high one clock tick after each `req`. With no `req`, every attempt succeeded vacuously, so the run checked nothing about `gnt`',
        isCorrect: true,
      },
    ],
  },
  {
    id: 'debug-objections',
    prompt:
      'A passive scoreboard still has pending comparisons when the stimulus sequence finishes. Which ownership model keeps phase completion predictable?',
    category: 'debug',
    difficulty: 'intermediate',
    rationale: 'The test owns the main objection and drops it when its stimulus ends. Only the scoreboard knows what is still outstanding, so it raises its own objection in phase_ready_to_end (IEEE 1800.2-2020 §13.1.4.3.2) and drops it when idle or after a bounded wait. A permanent objection hangs the run, and a fixed delay is a guess. See I-UVM-1C (Ending cleanly) and A-UVM-6 (End-of-test accounting and draining).',
    options: [
      { id: 'scoreboard_drain', label: 'The test drops its objection when stimulus ends; the scoreboard raises a temporary objection in phase_ready_to_end while comparisons are pending and drops it when idle or after a bounded timeout', isCorrect: true },
      { id: 'scoreboard_owned', label: 'Give the passive scoreboard a permanent run-phase objection', isCorrect: false },
      { id: 'global', label: 'Force-clear all objections when stimulus ends', isCorrect: false },
      { id: 'fixed_delay', label: 'Add a fixed delay before dropping the test objection', isCorrect: false },
    ],
  },
  {
    id: 'debug-waveform',
    prompt:
      'A regression failure only shows up with back-pressure enabled and disappears when randomization is rerun. Which debug tactic narrows root cause fastest?',
    category: 'debug',
    difficulty: 'intro',
    rationale: 'Use the saved seed together with focused waveform captures around the failing handshake.',
    options: [
      { id: 'disable_backpressure', label: 'Disable back-pressure permanently', isCorrect: false },
      { id: 'increase_timeout', label: 'Increase timeout to mask the failure', isCorrect: false },
      { id: 'seed_waveform', label: 'Re-run with the captured seed and take focused waveform dumps', isCorrect: true },
      { id: 'random_seed', label: 'Keep randomizing until the failure goes away', isCorrect: false },
    ],
  },
  {
    id: 'amba-apb-wait',
    prompt:
      'During an APB write, `PSEL` and `PENABLE` are high and `PREADY` is low at a rising clock edge. What does this mean?',
    category: 'amba',
    difficulty: 'intro',
    rationale:
      'With `PENABLE` high the transfer is in its access phase, and the peripheral keeps `PREADY` low to add wait states. Until `PREADY` is high at a clock edge, the address, direction, write data, `PSEL` and `PENABLE` stay unchanged (Arm IHI 0024E §3.1.2, §4.1). The setup phase comes earlier, with `PENABLE` low. An error is reported on `PSLVERR` and counts only in the last cycle, when `PSEL`, `PENABLE` and `PREADY` are all high (§3.4). See B-APB-1, "One write and one read, edge by edge".',
    options: [
      {
        id: 'setup',
        label: 'The transfer is still in its setup phase: the bus bridge may change the address and the write data until `PREADY` goes high',
        isCorrect: false,
      },
      {
        id: 'rejected',
        label: 'The peripheral has refused the write: the bus bridge must drop `PSEL` and send the transfer again',
        isCorrect: false,
      },
      {
        id: 'done',
        label: 'The write is already complete: a low `PREADY` only delays the next transfer, so the next address can go on the bus',
        isCorrect: false,
      },
      {
        id: 'wait_state',
        label: 'The peripheral is adding a wait state: the bus bridge must hold the address, data and controls until `PREADY` is high at an edge',
        isCorrect: true,
      },
    ],
  },
  {
    id: 'amba-ahb-pipeline',
    prompt:
      'On AHB, transfer A is in its data phase while the master drives the address of transfer B with `HTRANS` = NONSEQ. At the next rising edge `HREADY` is low and `HRESP` is OKAY. What happens to B?',
    category: 'amba',
    difficulty: 'intermediate',
    rationale:
      'The address phase of B overlaps the data phase of A, so extending the data phase of A also extends the address phase of B (Arm IHI0033B.b §3.1). A slave samples the select, address and control signals only when `HREADY` is high (§4.2), and once `HTRANS` is NONSEQ the master holds it and the address until then (§3.6). `HREADY` is common to all slaves, so it makes no difference which slave B addresses. See B-AHB-1, "Wait states: what HREADY low holds".',
    options: [
      {
        id: 'held',
        label: 'B waits too: the master must hold its address and control signals until an edge where `HREADY` is high',
        isCorrect: true,
      },
      {
        id: 'accepted',
        label: 'B is accepted at that edge: the bus is pipelined, so `HREADY` low delays only the data of A',
        isCorrect: false,
      },
      {
        id: 'other_slave',
        label: 'It depends on the address: B waits if it goes to the same slave as A, and is accepted if it goes to another slave',
        isCorrect: false,
      },
      {
        id: 'cancelled',
        label: 'B is cancelled: the master must drive IDLE until A completes, and then send B again',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'amba-axi-handshake',
    prompt:
      'An AXI4 write hangs. The master keeps `WVALID` low until it sees `AWREADY` high. The slave keeps `AWREADY` low until it sees `WVALID` high. Which side breaks the protocol?',
    category: 'amba',
    difficulty: 'intermediate',
    rationale:
      'A master must not wait for `AWREADY` or `WREADY` before it raises `AWVALID` or `WVALID`, while a slave may wait for `AWVALID`, `WVALID` or both before it raises `AWREADY` (Arm IHI0022E §A3.3.1). The specification gives this exact deadlock as a caution. Only the receiving side may wait, so the two waits cannot form a loop. Write data may even arrive before its address (§A3.3). See B-AXI-1, "Why a source never waits for READY".',
    options: [
      {
        id: 'slave',
        label: 'The slave: it must accept the address before any write data can move, so `AWREADY` may not depend on `WVALID`',
        isCorrect: false,
      },
      {
        id: 'both',
        label: 'Both: AXI4 forbids any signal on one channel from waiting for a signal on another channel',
        isCorrect: false,
      },
      {
        id: 'master',
        label: 'The master: it must offer the write data without waiting for `AWREADY`, while the slave is allowed to wait for `WVALID`',
        isCorrect: true,
      },
      {
        id: 'neither',
        label: 'Neither: each side may wait for the other, and the system needs a timeout to recover from the deadlock',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'amba-axi-ordering',
    prompt:
      'An AXI4 master issues three burst reads in this order: read 1 with `ARID` 3, read 2 with `ARID` 3, read 3 with `ARID` 5. Which order of read data must your scoreboard accept?',
    category: 'amba',
    difficulty: 'advanced',
    rationale:
      'Reads with the same `ARID` return their data in the order the addresses were issued, whichever slaves they go to; reads with different IDs have no order between them, and their beats can be interleaved (Arm IHI0022E §A5.3, §A5.3.1). AXI4 removed interleaving for write data, not for read data (§A5.4). So a scoreboard keeps one queue of expected reads per ID and does not assume that a burst arrives in one piece. See B-AXI-3, "Rule 2: different IDs, any order, and read data may interleave".',
    options: [
      {
        id: 'whole_bursts',
        label: 'Read 3 may overtake reads 1 and 2, but AXI4 does not allow interleaving, so its beats can never fall between the beats of another read',
        isCorrect: false,
      },
      {
        id: 'per_id',
        label: 'All of read 1 before any of read 2; the beats of read 3 may come at any point, even between the beats of read 1',
        isCorrect: true,
      },
      {
        id: 'issue_order',
        label: 'Read 1, read 2, read 3: data always returns in the order of the addresses, and the ID only names the master',
        isCorrect: false,
      },
      {
        id: 'any_order',
        label: 'Any order at all if the reads go to different slaves, because the ID orders reads only inside one slave',
        isCorrect: false,
      },
    ],
  },
];

const difficultyWeight: Record<PlacementDifficulty, number> = {
  intro: 1,
  intermediate: 1.2,
  advanced: 1.4,
};

/**
 * One entry per curriculum tier, highest first. Labels are the manifest tier
 * titles (tests/placement-links.spec.ts checks them), and each tier maps to a
 * route step whose first lesson is the recommended start.
 */
const tierThresholds: PlacementTierRecommendation[] = [
  {
    tier: 4,
    label: 'Tier 4: Expert',
    summary:
      'You apply UVM, coverage and debug patterns reliably, and you know how the AMBA buses behave. Go straight to the expert material: debug at scale, methodology, formal, portable stimulus, power and SoC strategy.',
    focus: 'When a Tier 4 lesson assumes something you have not met, the expert index and each lesson’s prerequisites point back to it.',
    route: { tier: 4, routeId: 'expert', startStepId: 'debug-methodology', skimStepIds: [] },
  },
  {
    tier: 3,
    label: 'Tier 3: Advanced',
    summary:
      'Your SystemVerilog and UVM fundamentals are solid. Next come complete environments: scoreboards, VIP, callbacks, multi-agent topologies, register models and the AMBA protocols.',
    focus:
      'The quiz asks only one question on scheduling races and one on clocking blocks, so skim those Tier 1 lessons first, even if you got both right. Then skim the Tier 2 deep dives you have not met at work: A-UVM-8 builds on the virtual sequences in I-UVM-3B, and A-UVM-6 on the comparer policy in I-UVM-4. Starting here skips milestone M4, the coverage closure loop of the SystemVerilog deep dives.',
    route: {
      tier: 3,
      routeId: 'practitioner',
      startStepId: 'environments',
      skimStepIds: ['check-level', 'deeper-sv', 'deeper-uvm'],
    },
  },
  {
    tier: 2,
    label: 'Tier 2: Intermediate',
    summary:
      'The SystemVerilog basics are in place. Next come class-based testbenches, constrained random stimulus, coverage and assertions, then your first UVM testbench.',
    focus: 'If a foundations answer surprised you, skim the Tier 1 language and timing lessons before you start.',
    route: { tier: 2, routeId: 'junior', startStepId: 'class-based-tb', skimStepIds: ['language', 'time-and-races'] },
  },
  {
    tier: 1,
    label: 'Tier 1: Foundations',
    summary:
      'Start at the beginning: why verification exists, SystemVerilog data and procedural code, then time, races and interfaces.',
    focus: 'Follow the Junior route from its first lesson; every step ends with practice.',
    route: { tier: 1, routeId: 'junior', startStepId: 'why-verify', skimStepIds: [] },
  },
];

/** The four tier recommendations, highest tier first. The placement page resolves each to a starting lesson. */
export const placementTierRecommendations: readonly PlacementTierRecommendation[] = tierThresholds;

const categoryFocus: Record<PlacementCategory, PlacementCategoryFocus> = {
  foundations: {
    title: 'SystemVerilog foundations',
    summary:
      'Reinforce data types, procedural blocks, scheduling and races, interfaces, clocking blocks and constraints so RTL corner cases stay controlled.',
    resources: [
      { label: 'F2A: Core Data Types', href: '/curriculum/T1_Foundational/F2A_Core_Data_Types/index' },
      {
        label: 'F2C: Procedural Code and Flow Control',
        href: '/curriculum/T1_Foundational/F2C_Procedural_Code_and_Flow_Control/index',
      },
      {
        label: 'F3C: Delta Cycles and Race Conditions',
        href: '/curriculum/T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index',
      },
      {
        label: 'F4B: Bundling Signals with Interfaces and Modports',
        href: '/curriculum/T1_Foundational/F4B_Interfaces_and_Modports/index',
      },
      {
        label: 'F4C: Synchronizing with Clocking and Program Blocks',
        href: '/curriculum/T1_Foundational/F4C_Clocking_Blocks/index',
      },
      {
        label: 'I-SV-2A: Constrained Randomization Fundamentals',
        href: '/curriculum/T2_Intermediate/I-SV-2A_Constrained_Randomization_Fundamentals/index',
      },
      { label: 'Interactive: SystemVerilog data types', href: '/practice/visualizations/systemverilog-data-types' },
    ],
  },
  methodology: {
    title: 'Verification methodology',
    summary:
      'Deepen your UVM fluency across agent roles, configuration, the sequencer-driver handshake and virtual sequences.',
    resources: [
      {
        label: 'I-UVM-2A: Component Roles and the Testbench Hierarchy',
        href: '/curriculum/T2_Intermediate/I-UVM-2A_Component_Roles/index',
      },
      {
        label: 'I-UVM-2C: Configuration and Resources',
        href: '/curriculum/T2_Intermediate/I-UVM-2C_Configuration_and_Resources/index',
      },
      { label: 'I-UVM-3A: Basic UVM Sequences and Items', href: '/curriculum/T2_Intermediate/I-UVM-3A_Fundamentals/index' },
      {
        label: 'I-UVM-3B: Virtual Sequences and Sequencers',
        href: '/curriculum/T2_Intermediate/I-UVM-3B_Advanced_Sequencing_and_Layering/virtual-sequences',
      },
      { label: 'Sequencer arbitration sandbox', href: '/exercises/sequencer-arbitration' },
    ],
  },
  debug: {
    title: 'Debug and coverage habits',
    summary:
      'Sharpen coverage closure, assertions that really check, end-of-test control and failure triage so regressions converge faster.',
    resources: [
      {
        label: 'I-SV-3B: The Coverage Closure Loop',
        href: '/curriculum/T2_Intermediate/I-SV-3B_Advanced_Functional_Coverage/closure-workflow',
      },
      { label: 'I-SV-4A: SVA Fundamentals', href: '/curriculum/T2_Intermediate/I-SV-4A_SVA_Fundamentals/index' },
      { label: 'I-UVM-1C: UVM Phasing and Synchronization', href: '/curriculum/T2_Intermediate/I-UVM-1C_UVM_Phasing/index' },
      {
        label: 'E-DBG-1: Advanced UVM Debug Methodologies',
        href: '/curriculum/T4_Expert/E-DBG-1_Advanced_UVM_Debug_Methodologies/index',
      },
      { label: 'Interactive: Coverage closure lab', href: '/practice/visualizations/coverage-analyzer' },
    ],
  },
  amba: {
    title: 'AMBA protocols',
    summary:
      'Practise wait states on APB and AHB, and the handshake and ordering rules of AXI. Tier 3 teaches AMBA, so a score under 75% here rules out a Tier 4 result but does not lower your tier any further.',
    resources: [
      { label: 'B-APB-1: APB Protocol & Verification', href: '/curriculum/T3_Advanced/B-APB-1_APB_Protocol_and_Verification/index' },
      {
        label: 'B-AHB-1: AHB Protocol Design & Timing',
        href: '/curriculum/T3_Advanced/B-AHB-1_AHB_Design_Timing_Mechanics/index',
      },
      {
        label: 'B-AXI-1: AXI4 Channel Architecture & Handshake Protocol',
        href: '/curriculum/T3_Advanced/B-AXI-1_AXI_Channel_Architecture/index',
      },
      { label: 'B-AXI-3: AXI Transaction Ordering & IDs', href: '/curriculum/T3_Advanced/B-AXI-3_AXI_Ordering_and_IDs/index' },
    ],
  },
};

/**
 * Scores the quiz. The overall percentage covers every question, weighted by
 * difficulty. AMBA is taught in Tier 3, so its area counts only for Tier 4:
 * Tiers 1 to 3 are chosen from the other areas, and a learner who has never
 * met AMBA is not sent back to material they already know.
 */
export const calculatePlacementResults = (
  questions: PlacementQuestion[],
  answers: PlacementAnswer[],
): PlacementResults => {
  const categoryScores: Record<PlacementCategory, CategoryScore> = {
    foundations: { correct: 0, total: 0 },
    methodology: { correct: 0, total: 0 },
    debug: { correct: 0, total: 0 },
    amba: { correct: 0, total: 0 },
  };

  let weightedCorrect = 0;
  let weightedTotal = 0;
  let coreCorrect = 0;
  let coreTotal = 0;
  let invalidResponseCount = 0;
  const questionMap = new Map(questions.map((question) => [question.id, question]));
  const answerMap = new Map<string, string>();
  const duplicateQuestionIds = new Set<string>();

  for (const answer of answers) {
    const question = questionMap.get(answer.questionId);
    if (!question || !question.options.some((option) => option.id === answer.optionId)) {
      invalidResponseCount += 1;
      continue;
    }
    if (answerMap.has(answer.questionId) || duplicateQuestionIds.has(answer.questionId)) {
      invalidResponseCount += 1;
      answerMap.delete(answer.questionId);
      duplicateQuestionIds.add(answer.questionId);
      continue;
    }
    answerMap.set(answer.questionId, answer.optionId);
  }

  questions.forEach((question) => {
    const response = answerMap.get(question.id);
    const correctOption = question.options.find((option) => option.isCorrect);
    const weight = difficultyWeight[question.difficulty];
    const isCore = question.category !== 'amba';
    weightedTotal += weight;
    if (isCore) coreTotal += weight;
    categoryScores[question.category].total += 1;

    if (response && correctOption && response === correctOption.id) {
      weightedCorrect += weight;
      if (isCore) coreCorrect += weight;
      categoryScores[question.category].correct += 1;
    }
  });

  const overallPercent = weightedTotal > 0 ? weightedCorrect / weightedTotal : 0;
  const corePercent = coreTotal > 0 ? coreCorrect / coreTotal : 0;
  const answeredCount = answerMap.size;
  const categoryPercents = Object.fromEntries(
    Object.entries(categoryScores).map(([category, score]) => [
      category,
      score.total > 0 ? score.correct / score.total : 0,
    ]),
  ) as Record<PlacementCategory, number>;
  const tier4Eligible =
    overallPercent >= 0.85 &&
    categoryPercents.foundations >= 0.75 &&
    categoryPercents.methodology >= 0.75 &&
    categoryPercents.debug >= 0.75 &&
    categoryPercents.amba >= 0.75 &&
    answeredCount >= 9;
  const tier3Eligible =
    corePercent >= 0.65 &&
    categoryPercents.foundations >= 0.5 &&
    categoryPercents.methodology >= 0.5 &&
    categoryPercents.debug >= 0.5 &&
    answeredCount >= 7;
  const recommendedTierNumber = tier4Eligible ? 4 : tier3Eligible ? 3 : corePercent >= 0.4 ? 2 : 1;
  const recommendedTier = tierThresholds.find((tier) => tier.tier === recommendedTierNumber) ?? tierThresholds[tierThresholds.length - 1];

  return {
    assessmentVersion: PLACEMENT_ASSESSMENT_VERSION,
    scoringVersion: PLACEMENT_SCORING_VERSION,
    answeredCount,
    invalidResponseCount,
    isComplete: answeredCount === questions.length && invalidResponseCount === 0,
    totalQuestions: questions.length,
    totalCorrect: [...answerMap].reduce((total, [questionId, optionId]) => {
      const question = questionMap.get(questionId);
      return total + (question?.options.some((option) => option.id === optionId && option.isCorrect) ? 1 : 0);
    }, 0),
    categoryScores,
    overallPercent,
    recommendedTier,
  };
};

export const placementCategoryFocus: Readonly<Record<PlacementCategory, PlacementCategoryFocus>> = categoryFocus;
