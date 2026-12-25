/**
 * The testbench milestones M0 to M8
 * (docs/audit/2026-10-03-learning-outcomes/tb-mastery-progression.md).
 *
 * In a file of their own so a client component can name a milestone: the
 * routes in src/lib/learning-paths.ts import the practice map, and with it the
 * whole lab registry, which must not reach the browser.
 */

export type MilestoneId = 'M0' | 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6' | 'M7' | 'M8';

export interface Milestone {
  id: MilestoneId;
  name: string;
  /** The lab that practises the milestone, when one exists (it may still be coming soon). */
  lab?: string;
}

export const MILESTONES: readonly Milestone[] = [
  { id: 'M0', name: 'Self-checking directed testbench', lab: 'simple-dut-1' },
  { id: 'M1', name: 'Race-aware interface testbench with clocking blocks', lab: 'constructs-1' },
  { id: 'M2', name: 'Reusable UVM agent, active and passive', lab: 'uvm-mini-capstone' },
  { id: 'M3', name: 'Reference-model scoreboard with end-of-test accounting', lab: 'scoreboard-reference-model' },
  { id: 'M4', name: 'Coverage-driven environment with a closure loop', lab: 'coverage-advanced-1' },
  { id: 'M5', name: 'Multi-agent environment with virtual sequences', lab: 'multi-agent-vseq' },
  { id: 'M6', name: 'Out-of-order, ID-aware protocol verification', lab: 'axi-scoreboard-lab' },
  { id: 'M7', name: 'RAL-integrated environment with a predictor', lab: 'ral-build-1' },
  { id: 'M8', name: 'Subsystem or SoC capstone: reset, errors, concurrency, closure', lab: 'dma-capstone-1' },
];

const milestoneById = new Map(MILESTONES.map((m) => [m.id, m]));

export function milestoneName(id: string): string {
  return milestoneById.get(id as MilestoneId)?.name ?? id;
}
