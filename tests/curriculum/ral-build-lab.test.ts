import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { MILESTONES } from '@/lib/learning-paths';

/*
 * The M7 lab, ral-build-1. A simulator run is the real proof (the lab's README
 * holds the captured logs); these checks keep the files, the README and the
 * links in step with each other without one.
 */
const curriculum = path.resolve(__dirname, '../../content/curriculum');
const labDir = path.join(curriculum, 'labs/ral_advanced/lab2_build_ral');
const read = (file: string) => fs.readFileSync(path.join(labDir, file), 'utf8');
const manifest = JSON.parse(read('lab.json')) as {
  id: string;
  steps: { title: string }[];
  assets: { path: string; role: string; editable: boolean }[];
};
const WRITTEN = ['reg_model_pkg.sv', 'reg_env_pkg.sv'];

describe('ral-build-1: build a register model', () => {
  it('is the M7 milestone lab', () => {
    expect(manifest.id).toBe('ral-build-1');
    expect(MILESTONES.find((milestone) => milestone.id === 'M7')?.lab).toBe('ral-build-1');
  });

  it('lists every file of the lab, so the downloaded workspace compiles', () => {
    const files = fs
      .readdirSync(labDir, { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(svh?|md)$/.test(file))
      .sort();
    expect(manifest.assets.map((asset) => asset.path).sort()).toEqual(files);
  });

  it('leaves the model, the adapter, the predictor and the checks to the learner', () => {
    const model = read('work/reg_model_pkg.sv');
    const env = read('work/reg_env_pkg.sv');
    expect(model).not.toMatch(/\.configure\s*\(this|add_reg\s*\(|"W1C"|lock_model\s*\(\)/);
    expect(env).not.toMatch(/bus_in|set_sequencer\s*\(|UVM_CHECK|\.pulse\(|NO_REG_TESTS/);
    for (const source of [model, env]) expect(source).toContain('TODO step');
    for (const file of WRITTEN) expect(read(`solution/${file}`)).not.toContain('TODO');
  });

  it('declares the same classes in the starter and in the solution', () => {
    const classes = (source: string) => [...source.matchAll(/^\s*class (\w+) extends/gm)].map((match) => match[1]);
    for (const file of WRITTEN) expect(classes(read(`work/${file}`))).toEqual(classes(read(`solution/${file}`)));
  });

  it('supplies the three mutants and documents how to run each one', () => {
    const readme = read('README.md');
    expect(read('work/apb_reg_block.sv')).toMatch(/mut == 1[\s\S]*mut == 2/);
    expect(read('work/m7_tests.svh')).toContain('class m7_no_predict_test extends m7_test');
    for (const run of ['+MUT=1', '+MUT=2', '+UVM_TESTNAME=m7_no_predict_test']) expect(readme).toContain(`Vtb_top ${run}`);
  });

  it('has a README section for every step', () => {
    const readme = read('README.md');
    for (const step of manifest.steps) expect(readme).toContain(`## ${step.title}`);
  });

  it.each([
    'T3_Advanced/A-UVM-4A_RAL_Fundamentals/index.mdx',
    'T3_Advanced/A-UVM-4B_Advanced_RAL_Techniques/index.mdx',
    'T3_Advanced/B-APB-1_APB_Protocol_and_Verification/index.mdx',
  ])('is linked from %s', (lesson) => {
    expect(fs.readFileSync(path.join(curriculum, lesson), 'utf8')).toMatch(/labId="ral-build-1"|\/practice\/lab\/ral-build-1/);
  });
});
