import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';

type Step = { run?: string };
type Job = { steps: Step[]; strategy?: { matrix?: { shard?: number[] } } };

const root = path.resolve(__dirname, '..');
// gray-matter is the YAML reader this project already depends on.
const source = fs.readFileSync(path.join(root, '.github/workflows/quality-gates.yml'), 'utf8');
const workflow = matter(`---\n${source}\n---\n`).data as { jobs: Record<string, Job> };
const scripts = (JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')) as { scripts: Record<string, string> }).scripts;
const jobs = Object.values(workflow.jobs);
const runs = jobs.flatMap((job) => job.steps.flatMap((step) => (step.run ? [step.run.trim()] : [])));

/** 'npm run x', 'npm test' and 'ANALYZE=true npm run x' as the script name. */
const scriptOf = (command: string) => /npm (?:run )?([\w:-]+)/.exec(command)?.[1];

describe('Required quality gates workflow', () => {
  it('runs every gate of test:ci, the migration rehearsal and both browser suites', () => {
    const ran = new Set(runs.map(scriptOf));
    const gates = scripts['test:ci'].split('&&').map((command) => scriptOf(command.trim()));
    expect(gates.length).toBeGreaterThan(5);
    for (const gate of [...gates, 'test:migration-rehearsal', 'test:e2e:release', 'test:e2e:accounts']) {
      expect(ran, `${gate} has no step in quality-gates.yml`).toContain(gate);
    }
  });

  it('starts every shard of a split suite', () => {
    const sharded = jobs.filter((job) => job.steps.some((step) => step.run?.includes('--shard')));
    expect(sharded.length).toBe(2);
    for (const job of sharded) {
      const shards = job.strategy?.matrix?.shard ?? [];
      expect(shards).toEqual(shards.map((_, index) => index + 1));
      const run = job.steps.find((step) => step.run?.includes('--shard'))?.run;
      expect(run).toMatch(new RegExp(`--shard=\\$\\{\\{ matrix\\.shard \\}\\}/${shards.length}$`));
    }
  });
});
