import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { MILESTONES } from '@/lib/learning-paths';

/*
 * The M8 lab, dma-capstone-1. A simulator run is the real proof (the lab's
 * README holds the captured logs); these checks keep the files, the README and
 * the links in step with each other without one.
 */
const curriculum = path.resolve(__dirname, '../../content/curriculum');
const labDir = path.join(curriculum, 'labs/soc_level/lab3_dma_capstone');
const read = (file: string) => fs.readFileSync(path.join(labDir, file), 'utf8');
const manifest = JSON.parse(read('lab.json')) as {
  id: string;
  labPrerequisites: string[];
  steps: { title: string; instructions: string }[];
  assets: { path: string; role: string; editable: boolean }[];
};
const MUTANTS = [1, 2, 3, 4, 5];

/** The README as a learner sees it before opening any spoiler. */
const withoutSpoilers = (source: string) => source.replace(/<details>[\s\S]*?<\/details>/g, '');

describe('dma-capstone-1: build the whole bench', () => {
  it('is the M8 milestone lab, with the strategy lab as its planning step', () => {
    expect(manifest.id).toBe('dma-capstone-1');
    expect(MILESTONES.find((milestone) => milestone.id === 'M8')?.lab).toBe('dma-capstone-1');
    expect(manifest.labPrerequisites).toContain('soc-strategy-capstone');
    expect(read('README.md')).toContain('/practice/lab/soc-strategy-capstone');
  });

  it('lists every file of the lab, so the downloaded workspace compiles', () => {
    const files = fs
      .readdirSync(labDir, { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(svh?|md|txt)$/.test(file))
      .sort();
    expect(manifest.assets.map((asset) => asset.path).sort()).toEqual(files);
  });

  it('supplies no bench: the starter package only fails', () => {
    const starter = read('work/dma_bench_pkg.sv');
    expect(starter).toContain('`uvm_error("NO_BENCH"');
    expect(starter.match(/^ *class \w+ extends \w+/gm)).toEqual(['  class dma_smoke_test extends uvm_test']);
    for (const file of ['work/dma_dut.sv', 'work/dma_ifs.sv', 'work/tb_top.sv']) {
      expect(read(file), file).not.toMatch(/class \w+ extends/);
    }
  });

  it('supplies five mutants and keeps what they break behind spoilers', () => {
    const dut = read('work/dma_dut.sv');
    for (const mutant of MUTANTS) expect(dut).toMatch(new RegExp(`mut [!=]= ${mutant}\\b`));
    expect(new Set([...dut.matchAll(/mut [!=]= (\d+)/g)].map((match) => Number(match[1])))).toEqual(new Set(MUTANTS));

    const readme = read('README.md');
    const keyRow = (mutant: number) => new RegExp(`^\\| ${mutant} \\| .+\\| R\\d \\|`, 'm');
    const open = withoutSpoilers(readme) + manifest.steps.map((step) => step.instructions).join('\n');
    for (const mutant of MUTANTS) {
      expect(readme).toMatch(keyRow(mutant));
      expect(open).not.toMatch(keyRow(mutant));
      expect(open).not.toMatch(new RegExp(`\\*\\*Mutant ${mutant}\\*\\*`));
    }
  });

  it('has a rule in the specification for every row of the reference strategy', () => {
    const readme = read('README.md');
    const strategy = read('solution/strategy.md');
    for (let rule = 1; rule <= 9; rule += 1) {
      expect(readme).toContain(`- **R${rule}, `);
      expect(strategy).toMatch(new RegExp(`^\\| [^|]*\\bR${rule}\\b`, 'm'));
    }
  });

  it('reads STATUS and INT_STATUS back after a reset that found their bits set', () => {
    // uvm_reg_hw_reset_seq skips both registers: every field in them is volatile.
    const bench = read('solution/dma_bench_pkg.sv');
    const task = (name: string) => bench.match(new RegExp(`task ${name}\\([\\s\\S]*?endtask`))?.[0] ?? '';
    for (const register of ['STATUS', 'INT_STATUS']) {
      expect(task('check_reset_values')).toContain(`env.regs.${register}.read(`);
    }
    const pending = task('reset_with_bits_set');
    expect(pending).not.toMatch(/\back\(/);
    expect(pending).toMatch(/int_done[\s\S]*int_error[\s\S]*NOT_EXERCISED[\s\S]*pulse_reset\(\);\s*check_reset_values\(\);/);
    const resetSequence = bench.match(/class reset_vseq[\s\S]*?endclass/)?.[0] ?? '';
    for (const order of [0, 1]) expect(resetSequence).toContain(`reset_with_bits_set(${order});`);
  });

  it('has a reference regression that runs every test of the solution, the random ones over at least three seeds', () => {
    const list = read('solution/m8_regression.txt')
      .split('\n')
      .map((line) => line.split('#')[0].trim().split(/\s+/))
      .filter(([name]) => name);
    const bench = read('solution/dma_bench_pkg.sv');
    const tests = [...bench.matchAll(/`DMA_TEST\((\w+),|class (dma_all_test) /g)].map((match) => match[1] ?? match[2]);
    expect(list.map(([name]) => name).sort()).toEqual(tests.filter((name) => name !== 'NAME').sort());
    for (const [name, seeds] of list) {
      if (!/smoke|reg_test/.test(name)) expect(Number(seeds), name).toBeGreaterThanOrEqual(3);
    }
    // regress.py passes a run only when the scoreboard prints this line.
    expect(bench).toContain('"SCB_SUMMARY", $sformatf("matches=%0d mismatches=%0d');
  });

  it('has a README section for every step', () => {
    const readme = read('README.md');
    for (const step of manifest.steps) expect(readme).toContain(`## ${step.title}`);
  });

  it('is linked from E-SOC-1, which no longer says that the lab is missing', () => {
    const moduleDir = path.join(curriculum, 'T4_Expert/E-SOC-1_SoC-Level_Verification_Strategies');
    const pages = ['index.mdx', 'pss.mdx'].map((page) => fs.readFileSync(path.join(moduleDir, page), 'utf8'));
    expect(pages[0]).toContain('<LabLink labId="dma-capstone-1" />');
    expect(pages[1]).toContain('/practice/lab/dma-capstone-1');
    for (const page of pages) expect(page).not.toMatch(/no guided lab|not available yet/i);
  });
});
