// @vitest-environment node
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';

/**
 * The benches of E-SOC-1/clock-reset-crossing. The code the lesson prints is the
 * code it offers for download. The benches take minutes, so they run only on request:
 *   LESSON_BENCH=1 npx vitest run tests/curriculum/clock-reset-crossing.test.ts
 * That needs Verilator on the PATH; .github/workflows/lab-references.yml does it in CI.
 * It runs every build command of the lesson and compares every printed output with the real one.
 * The outputs depend on the simulator's random numbers, so they are compared only
 * for the version they were captured with.
 */
const VERSION = '5.052';
const LIMIT = 900_000; // a build takes seconds on a free machine and minutes on a loaded one
const downloads = path.join('public', 'downloads', 'cdc');
const lesson = fs.readFileSync(
  'content/curriculum/T4_Expert/E-SOC-1_SoC-Level_Verification_Strategies/clock-reset-crossing.mdx',
  'utf8',
);
/** Fenced blocks, also those indented inside a numbered list. */
const fences = [...lesson.matchAll(/^( *)```(\w+)\n([\s\S]*?)\n\1```$/gm)].map(([, indent, lang, body]) => ({
  lang,
  body: body.split('\n').map((line) => (line.startsWith(indent) ? line.slice(indent.length) : line)).join('\n'),
}));
const files = fs.readdirSync(downloads).sort();
const read = (name: string) => fs.readFileSync(path.join(downloads, name), 'utf8').trimEnd();

describe('clock-reset-crossing lesson', () => {
  it('prints every file it offers for download, and links each one', () => {
    for (const name of files) {
      expect(lesson, name).toContain(`href="/downloads/cdc/${name}"`);
      const printed = fences.find((fence) => fence.body.startsWith(`// compile: ${name}\n`));
      expect(printed?.body, name).toBe(`// compile: ${name}\n${read(name)}`);
    }
    expect([...lesson.matchAll(/href="\/downloads\/cdc\/([^"]+)"/g)].map(([, name]) => name).sort()).toEqual(files);
  });

  it('keeps the planted bug out of the good build', () => {
    expect(read('async_fifo.sv').match(/`ifdef BUG_BINARY_PTR/g)).toHaveLength(2);
    for (const name of files) expect(read(name)).not.toContain('`define');
  });

  it('is linked from the bridge lesson', () => {
    const bridge = 'content/curriculum/T3_Advanced/B-AMBA-F1_Bridges_and_System_Integration/index.mdx';
    expect(fs.readFileSync(bridge, 'utf8')).toContain('E-SOC-1_SoC-Level_Verification_Strategies/clock-reset-crossing');
  });
});

const runBenches = process.env.LESSON_BENCH === '1';
if (runBenches) {
  // Asked for, so a missing simulator is an error and not a silent skip.
  const found = spawnSync('verilator', ['--version'], { encoding: 'utf8' });
  if (found.status !== 0 || !found.stdout.includes(`Verilator ${VERSION}`)) {
    throw new Error(`LESSON_BENCH=1 needs Verilator ${VERSION} on the PATH. ${found.stderr || found.stdout || found.error}`);
  }
}

describe.runIf(runBenches)('clock-reset-crossing benches, run with Verilator', () => {
  let dir: string;
  beforeAll(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cdc-'));
    fs.cpSync(downloads, dir, { recursive: true });
  });
  afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));

  /** Runs a command in the test's folder. Not spawnSync: that would block the Vitest worker for minutes. */
  const bash = (command: string) =>
    new Promise<{ status: number | null; log: string }>((resolve, reject) => {
      const child = spawn('bash', ['-c', `${command} 2>&1`], { cwd: dir });
      let log = '';
      child.stdout.setEncoding('utf8').on('data', (text: string) => (log += text));
      child.on('error', reject);
      child.on('close', (status) => resolve({ status, log }));
    });
  /** The lesson's own build command for one output folder, without optimization to save time. */
  const build = async (folder: string, edit = (command: string) => command) => {
    const command = fences
      .filter((fence) => fence.lang === 'bash')
      .flatMap((fence) => fence.body.replace(/\\\n\s*/g, '').split('\n'))
      .find((line) => line.startsWith('verilator') && line.includes(`-Mdir ${folder} `));
    expect(command, folder).toBeDefined();
    const result = await bash(edit(command!).replace('--binary', '--binary -CFLAGS -O0'));
    expect(result.status, result.log).toBe(0);
  };
  /** Runs a simulation and leaves out Verilator's closing lines, as the lesson says it does. */
  const simulate = async (command: string) => {
    const { status, log } = await bash(command);
    return { status, output: log.split('\n').filter((line) => !/^(- |bash: )/.test(line)).join('\n').trimEnd() };
  };
  const printed = () => fences.filter((fence) => fence.lang === 'text').map((fence) => fence.body);

  it('the good FIFO passes with and without skew, and a reset of one side breaks it', async () => {
    await build('good');
    for (const [options, passes] of [
      ['', true],
      ['+skew_pct=90', true],
      ['+skew_pct=90 +mid_reset', true],
      ['+mid_reset +one_sided_reset=1', false],
      ['+skew_pct=300', false],
    ] as const) {
      const { status, output } = await simulate(`./good/Vtb_fifo ${options} +verilator+seed+1`);
      expect(status === 0, options).toBe(passes);
      expect(printed(), options).toContain(output);
    }
  }, LIMIT);

  it('the binary-pointer mutant passes without skew and fails with it', async () => {
    await build('bug');
    const clean = await simulate('./bug/Vtb_fifo +verilator+seed+1');
    expect(clean.status).toBe(0);
    expect(printed()).toContain(clean.output);
    const skewed = await simulate('./bug/Vtb_fifo +skew_pct=90 +verilator+seed+1');
    expect(skewed.status).not.toBe(0);
    expect(printed()).toContain(skewed.output);
  }, LIMIT);

  it('the clock ratio table: either pointer can break the mutant, if its skew is longer than the receiving period', async () => {
    const loop = fences.find((fence) => fence.lang === 'bash' && fence.body.includes('$(seq 1 100)'))!.body;
    const failing = async (period: number, folder = 'bug') => {
      const { log } = await bash(loop.replace('./bug/', `./${folder}/`).replace('=13000', `=${period}`));
      return log.trimEnd();
    };
    const rows = [...lesson.matchAll(/^\| ([\d.]+) ns \| 9 ns \| [\d.]+ ns \| (\d+) of 100 \|$/gm)];
    expect(rows.map(([, period]) => period)).toEqual(['3.1', '7.3', '9.5', '13']);
    await build('bug');
    for (const [, period, failures] of rows) {
      const seeds = await failing(Number(period) * 1000);
      expect(seeds.split('\n').filter(Boolean), `reader period ${period} ns`).toHaveLength(Number(failures));
      if (period === '13') expect(printed()).toContain(seeds);
    }
    // At 13 ns the read pointer is the cause: without its skew no seed fails.
    const bench = read('tb_fifo.sv');
    const noReadSkew = bench.replace('max_skew_ps = rper_ps * skew_pct / 100', 'max_skew_ps = 0');
    expect(noReadSkew).not.toBe(bench);
    fs.writeFileSync(path.join(dir, 'tb_no_read_skew.sv'), `${noReadSkew}\n`);
    await build('bug', (command) =>
      command.replace('-Mdir bug', '-Mdir no_read_skew').replace('tb_fifo.sv', 'tb_no_read_skew.sv'),
    );
    expect(await failing(13000, 'no_read_skew')).toBe('');
  }, LIMIT);

  it('the one-bit assertion finds the mutant with no skew', async () => {
    await build('checked');
    const { status, output } = await simulate('./checked/Vtb_fifo +verilator+seed+1');
    expect(status).not.toBe(0);
    expect(output).toContain('a_wptr_one_bit');
    expect(printed()).toContain(output);
  }, LIMIT);

  it('kata 2: the handshake survives skew that breaks separate synchronizers', async () => {
    await build('mode');
    for (const skew of [0, 90]) {
      const { status, output } = await simulate(`./mode/Vtb_mode +skew_pct=${skew} +verilator+seed+1`);
      expect(status).toBe(0);
      expect(printed()).toContain(output);
    }
  }, LIMIT);

  it('kata 2: the shortcut fails with a slow destination, and the assertion finds it at the default ratio', async () => {
    const good = read('cdc_handshake.sv');
    const short = good.replace('assign src_ready = !req && !ack_src;', 'assign src_ready = !req;');
    expect(short).not.toBe(good);
    fs.writeFileSync(path.join(dir, 'cdc_handshake.sv'), `${short}\n`);
    await build('mode', (command) => command.replace('-Mdir mode', '-Mdir short'));
    expect((await simulate('./short/Vtb_mode +verilator+seed+1')).status).toBe(0);
    const slow = await simulate('./short/Vtb_mode +dst_ps=23000 +verilator+seed+1');
    expect(slow.status).not.toBe(0);
    expect(printed()).toContain(slow.output);
    await build('mode', (command) =>
      command.replace('-Mdir mode', '-Mdir short_checked').replace('tb_mode.sv', 'handshake_checks.sv tb_mode.sv'),
    );
    const checked = await simulate('./short_checked/Vtb_mode +verilator+seed+1');
    expect(checked.status).not.toBe(0);
    expect(printed()).toContain(checked.output);
  }, LIMIT);
});
