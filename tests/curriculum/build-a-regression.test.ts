// @vitest-environment node
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * The runner that E-DBG-1/build-a-regression offers for download, run for real:
 * its verdicts, its exit codes, and every output the lesson prints.
 */
const downloads = path.join('public', 'downloads', 'regression');
const lesson = fs.readFileSync(
  'content/curriculum/T4_Expert/E-DBG-1_Advanced_UVM_Debug_Methodologies/build-a-regression.mdx',
  'utf8',
);
const fences = [...lesson.matchAll(/^```(\w+)\n([\s\S]*?)\n```$/gm)].map(([, lang, body]) => ({ lang, body }));
const FAKE_SIM = 'python3 fake_sim.py +UVM_TESTNAME={test} +seed={seed}';
const LIMIT = 90_000; // a run of the nightly list waits ten seconds for the hung test

let dir: string;
beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'regress-'));
  fs.cpSync(downloads, dir, { recursive: true });
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

const write = (name: string, text: string) => fs.writeFileSync(path.join(dir, name), text);

/** Runs a program in the test's folder. Not spawnSync: that would block the Vitest worker for seconds. */
function run(program: string, args: string[], input = '') {
  return new Promise<{ stdout: string; stderr: string; status: number | null }>((resolve, reject) => {
    const child = spawn(program, args, { cwd: dir });
    let stdout = '';
    let stderr = '';
    child.stdout.setEncoding('utf8').on('data', (text: string) => (stdout += text));
    child.stderr.setEncoding('utf8').on('data', (text: string) => (stderr += text));
    child.on('error', reject);
    child.on('close', (status) => resolve({ stdout, stderr, status }));
    child.stdin.end(input);
  });
}
/** True when a process has ended, or is only waiting to be collected. */
async function isGone(pid: number) {
  const state = (await run('ps', ['-o', 'stat=', '-p', String(pid)])).stdout.trim();
  return state === '' || state.startsWith('Z');
}
const bash = (script: string) => run('bash', ['-c', script]);

function regress(list: string, sim: string, ...options: string[]) {
  write('list.txt', list);
  return run('python3', ['regress.py', 'list.txt', '--sim', sim, ...options]);
}

type Log = [text: string, hung?: boolean, exitCode?: number];

/** The signature judge() gives each log, or null for a pass. One Python process judges them all. */
async function judge(...logs: Log[]): Promise<(string | null)[]> {
  const program = [
    'import json, sys, regress',
    'verdicts = [regress.judge(*log) for log in json.load(sys.stdin)]',
    'print(json.dumps([v and v[0] for v in verdicts]))',
  ].join('\n');
  const input = JSON.stringify(logs.map(([text, hung = false, exitCode = 0]) => [text, hung, exitCode]));
  const out = await run('python3', ['-c', program], input);
  expect(out.stderr).toBe('');
  return JSON.parse(out.stdout);
}

const cleanLog = (errors = 0, matches = 40) =>
  [
    'UVM_INFO @ 0: reporter [RNTST] Running test t...',
    `UVM_INFO @ 90: uvm_test_top.env.scb [SCB_SUMMARY] matches=${matches} mismatches=0`,
    '--- UVM Report Summary ---',
    '',
    `UVM_ERROR :    ${errors}`,
    'UVM_FATAL :    0',
    '',
  ].join('\n');

/** A clean log in which a second scoreboard reports its own counts. */
const secondScoreboard = (matches: number, mismatches: number) =>
  cleanLog().replace(
    '--- UVM',
    `UVM_INFO @ 90: uvm_test_top.env.scb2 [SCB_SUMMARY] matches=${matches} mismatches=${mismatches}\n--- UVM`,
  );

describe('regress.py: the verdict of one log', () => {
  it('passes a run that finished, compared something and found no error', async () => {
    // Questa starts every transcript line with "# ".
    expect(await judge([cleanLog()], [cleanLog().replace(/^/gm, '# ')], [secondScoreboard(5, 0)])).toEqual([
      null,
      null,
      null,
    ]);
  }, LIMIT);

  it('fails on the first UVM error, with the values removed from its signature', async () => {
    const log = [
      'UVM_INFO /tb/mon.sv(9) @ 5: uvm_test_top.env.mon [MON] error_inject=0',
      "UVM_ERROR /tb/mon.sv(212) @ 5000: uvm_test_top.env.agt[3].mon [AXI_PROTO] RVALID dropped: id='h3 beat 7",
      'UVM_FATAL @ 9000: reporter [PH_TIMEOUT] Explicit timeout of 9000 hit',
      cleanLog(1),
    ].join('\n');
    expect(await judge([log], ['UVM_ERROR @ 7: top.sqr [top.sqr] Get_next_item called twice'])).toEqual([
      'UVM_ERROR [AXI_PROTO] uvm_test_top.env.agt[N].mon: RVALID dropped: id={H} beat {N}',
      'UVM_ERROR [{PATH}] top.sqr: Get_next_item called twice',
    ]);
  }, LIMIT);

  it('fails on an error line that only the simulator printed', async () => {
    const lines = [
      '[5000] %Error: t.sv:3: Assertion failed in t: bad value 5', // Verilator 5.052, captured
      '[11000] %Fatal: t.sv:6: Assertion failed in t: stop here', // Verilator 5.052, captured
      '# ** Error: bad value 5',
      'xmsim: *E,ASRTST (./t.sv,3): (time 5 NS) Assertion t has failed',
    ];
    expect(await judge(...lines.map((line): Log => [`${line}\n${cleanLog()}`]))).toEqual([
      '%Error: t.sv:{N}: Assertion failed in t: bad value {N}',
      '%Fatal: t.sv:{N}: Assertion failed in t: stop here',
      '** Error: bad value {N}',
      'xmsim: *E,ASRTST (./t.sv,{N}): (time {N} NS) Assertion t has failed',
    ]);
  }, LIMIT);

  it('fails an empty, unfinished, hung, idle or inconsistent run', async () => {
    const started = 'UVM_INFO @ 0: reporter [RNTST] Running test t...\n';
    const cases: [Log, string][] = [
      [[''], 'EMPTY LOG'],
      [['\n \n'], 'EMPTY LOG'],
      [[started], 'NO SUMMARY'],
      [[started, true, -9], 'HUNG'],
      [['', true, -9], 'HUNG'],
      [[cleanLog(0, 0)], 'NO CHECKS'],
      [[cleanLog().replace('[SCB_SUMMARY]', '[OTHER]')], 'NO CHECKS'],
      [[cleanLog(2)], 'COUNTED ERRORS'],
      // Mismatches whose errors were demoted or never reported, in the first or in a later scoreboard.
      [[cleanLog().replace('matches=40 mismatches=0', 'matches=198 mismatches=2')], 'COUNTED MISMATCHES'],
      [[secondScoreboard(5, 1)], 'COUNTED MISMATCHES'],
      [[secondScoreboard(0, 1)], 'COUNTED MISMATCHES'],
      [[secondScoreboard(0, 0)], 'NO CHECKS'],
      [[cleanLog(), false, 3], 'EXIT CODE 3'],
    ];
    const verdicts = await judge(...cases.map(([log]) => log));
    expect(verdicts.map((verdict) => verdict?.split(':')[0])).toEqual(cases.map(([, name]) => name));
  }, LIMIT);

  it('reports the error of a run that was also killed', async () => {
    expect(await judge(['UVM_ERROR @ 7: top.scb [MISMATCH] wrong\n', true, -9])).toEqual([
      'UVM_ERROR [MISMATCH] top.scb: wrong',
    ]);
  }, LIMIT);
});

describe('regress.py: a whole regression', () => {
  it('returns 0 only when runs were started and all passed', async () => {
    const green = await regress('smoke_test 2\n', FAKE_SIM);
    expect(green.stdout).toContain('2 passed, 0 failed');
    expect(green.status).toBe(0);
    expect((await regress('smoke_test 1\nempty_test 1\n', FAKE_SIM)).status).toBe(1);
    expect((await regress('# nothing here\n', FAKE_SIM)).status).toBe(2);
    expect((await regress('smoke_test 0\n', FAKE_SIM)).status).toBe(2);
    expect((await regress('smoke_test\n', FAKE_SIM)).status).toBe(2);
    expect((await regress('smoke_test 1\n', 'no-such-simulator {test} {seed}')).status).toBe(2);
  }, LIMIT);

  it('gives a test with n seeds base to base + n - 1, and logs seed, build and command', async () => {
    const result = await regress('smoke_test 2 +A=1\nsmoke_test 1\n', FAKE_SIM, '--base-seed', '20', '--build', 'abc123');
    expect(result.status).toBe(0);
    expect(fs.readdirSync(path.join(dir, 'logs')).sort()).toEqual([
      '001_smoke_test_20.log',
      '002_smoke_test_21.log',
      '003_smoke_test_20.log',
    ]);
    expect(fs.readFileSync(path.join(dir, 'logs', '002_smoke_test_21.log'), 'utf8').split('\n')[0]).toBe(
      'regress: build=abc123 command=python3 fake_sim.py +UVM_TESTNAME=smoke_test +seed=21 +A=1',
    );
  }, LIMIT);

  it('kills what a hung wrapper script started, not only the wrapper', async () => {
    write('wrapper.sh', 'sleep 300 &\necho "child $!"\nwait\n');
    const result = await regress('t 1\n', 'bash wrapper.sh {test} {seed}', '--time-limit', '3');
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('HUNG');
    const child = Number(/^child (\d+)$/m.exec(fs.readFileSync(path.join(dir, 'logs', '001_t_1.log'), 'utf8'))?.[1]);
    expect(child).toBeGreaterThan(0);
    expect(await isGone(child)).toBe(true);
  }, LIMIT);

  it.each([['SIGINT', 130], ['SIGTERM', 143]] as const)('ends the simulations in flight on %s', async (name, code) => {
    write('list.txt', 't 4\n');
    write('hang.sh', 'echo "child $$"\nexec sleep 300\n');
    const args = ['regress.py', 'list.txt', '--sim', 'bash hang.sh {test} {seed}', '--jobs', '2'];
    const runner = spawn('python3', args, { cwd: dir, stdio: 'ignore' });
    const ended = new Promise<number | null>((resolve) => runner.on('close', resolve));
    const logs = () => {
      const folder = path.join(dir, 'logs');
      return fs.existsSync(folder) ? fs.readdirSync(folder).map((log) => fs.readFileSync(path.join(folder, log), 'utf8')) : [];
    };
    const children = () => logs().flatMap((log) => /^child (\d+)$/m.exec(log)?.[1] ?? []).map(Number);
    try {
      await vi.waitFor(() => expect(children()).toHaveLength(2), { timeout: 30_000, interval: 100 });
    } finally {
      runner.kill(name);
    }
    expect(await ended).toBe(code);
    expect(logs()).toHaveLength(2); // the two waiting runs never started
    for (const child of children()) {
      await vi.waitFor(async () => expect(await isGone(child)).toBe(true), { timeout: 10_000, interval: 100 });
    }
  }, LIMIT);
});

describe('build-a-regression lesson', () => {
  const file = (name: string) => fs.readFileSync(path.join(downloads, name), 'utf8').trimEnd();
  /** The output printed after the command block that starts with `start`. */
  const printed = (start: string) => {
    const at = fences.findIndex((f) => f.lang === 'bash' && f.body.startsWith(start));
    expect(at, start).toBeGreaterThanOrEqual(0);
    expect(fences[at + 1].lang).toBe('text');
    return { command: fences[at].body, output: fences[at + 1].body };
  };
  const diffs = fences.filter((f) => f.lang === 'diff').map((f) => f.body);
  const patch = async (diff: string) => {
    write('kata.diff', `${diff}\n`);
    expect((await bash('patch -p0 < kata.diff')).status).toBe(0);
  };

  it('prints the files it offers for download', () => {
    expect(fences.some((f) => f.lang === 'python' && f.body === file('regress.py'))).toBe(true);
    expect(fences.some((f) => f.lang === 'text' && f.body === file('nightly.txt'))).toBe(true);
    for (const [, href] of lesson.matchAll(/href="(\/downloads\/[^"]+)"/g)) {
      expect(fs.existsSync(path.join('public', href)), href).toBe(true);
    }
  });

  it.each(['python3 regress.py nightly.txt', 'python3 fake_sim.py', 'python3 regress.py smoke.txt'])(
    'prints the real output of "%s"',
    async (start) => {
      const { command, output } = printed(start);
      expect((await bash(command)).stdout.trimEnd()).toBe(output);
    },
    LIMIT,
  );

  it('kata 1: the typo passes before the change and fails after it', async () => {
    write('typo.txt', 'typo_test  1\nsmoke_test  1\n');
    const { command, output } = printed('python3 regress.py typo.txt');
    expect((await bash(command)).stdout.trimEnd()).toBe(output);
    await patch(diffs[0]);
    const after = (await bash(command)).stdout.trimEnd();
    expect(after).toContain('exit code 1');
    expect(fences.map((f) => f.body)).toContain(after);
  }, LIMIT);

  it('kata 2: --known names the known bucket and marks the other one NEW', async () => {
    write('two.txt', 'add_rand_test  4\nassert_test  1\n');
    write('known.txt', `${fences.find((f) => f.body.endsWith('\tBUG-17'))?.body}\n`);
    await patch(diffs[1]);
    const { command, output } = printed('python3 regress.py two.txt');
    expect((await bash(command)).stdout.trimEnd()).toBe(output);
  }, LIMIT);
});
