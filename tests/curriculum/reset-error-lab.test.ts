import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { getRoute } from '@/lib/learning-paths';

/*
 * The A-UVM-9 lab, reset-error-1. A simulator run is the real proof (the lab's
 * README holds the captured logs); these checks keep the files, the README and
 * the links in step with each other without one.
 */
const curriculum = path.resolve(__dirname, '../../content/curriculum');
const labDir = path.join(curriculum, 'labs/reset_error/lab1_survive_reset');
const read = (file: string) => fs.readFileSync(path.join(labDir, file), 'utf8');
const manifest = JSON.parse(read('lab.json')) as {
  id: string;
  owningModule: string;
  steps: { title: string }[];
  assets: { path: string; role: string; editable: boolean }[];
};
const starter = read('work/mem_bench_pkg.sv');
const solution = read('solution/mem_bench_pkg.sv');
const readme = read('README.md');

describe('reset-error-1: survive a reset, account for an error', () => {
  it('belongs to A-UVM-9, which links it, and sits on the Practitioner route', () => {
    expect(manifest).toMatchObject({ id: 'reset-error-1', owningModule: 'A-UVM-9' });
    const lesson = fs.readFileSync(path.join(curriculum, 'T3_Advanced/A-UVM-9_Reset_and_Error_Injection/index.mdx'), 'utf8');
    expect(lesson).toContain('<LabLink labId="reset-error-1" />');
    expect(lesson).not.toContain('Runnable lab for this module: planned');
    const step = getRoute('practitioner').steps.find((s) => s.modules.some((m) => m.id.startsWith('A-UVM-9_')));
    expect(step?.practice).toContainEqual({ kind: 'lab', labId: 'reset-error-1' });
  });

  it('lists every file of the lab, so the downloaded workspace compiles', () => {
    const files = fs
      .readdirSync(labDir, { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(svh?|md)$/.test(file))
      .sort();
    expect(manifest.assets.map((asset) => asset.path).sort()).toEqual(files);
  });

  it('compiles the starter and the solution from the same files except the one the learner changes', () => {
    const units = JSON.parse(fs.readFileSync(path.join(curriculum, 'labs/compile-units.json'), 'utf8')) as {
      labs: Record<string, { name: string; files: string[] }[]>;
    };
    const unit = (name: string) => units.labs['reset_error/lab1_survive_reset'].find((u) => u.name === name)!.files;
    expect(unit('starter').map((file) => file.replace('work/mem_bench_pkg', 'solution/mem_bench_pkg'))).toEqual(unit('solution'));
    expect(readme).toContain(`${unit('starter').join(' ')} --top-module tb_top\n./obj_dir/Vtb_top\n`);
  });

  it('leaves the reset handling, the error prediction and the catcher to the learner', () => {
    expect(starter).not.toMatch(/continue;|rst_ap\.write|try_get\(t\)\) check|exp_err|set_severity\(|n_demoted\+\+|n_released\+\+/);
    for (const step of [2, 3, 4, 5, 6]) expect(starter).toContain(`TODO step ${step}`);
    expect(solution).not.toContain('TODO');
    const classes = (source: string) => [...source.matchAll(/^\s*class (\w+) extends/gm)].map((match) => match[1]);
    expect(classes(starter)).toEqual(classes(solution));
  });

  it('supplies the two mutants and the broad catcher, and documents how to run each one', () => {
    expect(read('work/mem_dut.sv')).toMatch(/mut != 2[\s\S]*mut == 1/);
    expect(read('work/mem_test_pkg.sv')).toContain('class mem_broad_test extends mem_reset_err_test');
    for (const run of ['+MUT=1', '+MUT=2', '+UVM_TESTNAME=mem_broad_test +MUT=1']) expect(readme).toContain(`Vtb_top ${run}`);
  });

  it('has a README section for every step', () => {
    for (const step of manifest.steps) expect(readme).toContain(`## ${step.title}`);
  });
});
