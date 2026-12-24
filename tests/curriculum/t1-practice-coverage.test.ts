import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

// The practice every module owes a learner (learning audit 2026-12-24, item 13): each T1 module has a
// kata and three interview questions, and no module of any tier is without a question.
const contentRoot = path.resolve(__dirname, '../../content');
const curriculumRoot = path.join(contentRoot, 'curriculum');
const banksRoot = path.join(contentRoot, 'interview-questions');

const directories = (parent: string) =>
  fs
    .readdirSync(parent, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

interface Lesson {
  ref: string;
  source: string;
}

const modules = directories(curriculumRoot)
  .filter((tier) => /^T[1-4]_/.test(tier))
  .flatMap((tier) =>
    directories(path.join(curriculumRoot, tier)).map((folder) => ({
      tier,
      folder,
      lessons: fs
        .readdirSync(path.join(curriculumRoot, tier, folder))
        .filter((file) => file.endsWith('.mdx'))
        .map(
          (file): Lesson => ({
            ref: `${folder}/${file.replace(/\.mdx$/, '')}`,
            source: fs.readFileSync(path.join(curriculumRoot, tier, folder, file), 'utf8'),
          }),
        ),
    })),
  )
  .filter((entry) => entry.lessons.length > 0);
const t1 = modules.filter((entry) => entry.tier.startsWith('T1_'));

const questions = fs
  .readdirSync(banksRoot)
  .filter((file) => file.endsWith('.json'))
  .flatMap(
    (file) =>
      (JSON.parse(fs.readFileSync(path.join(banksRoot, file), 'utf8')) as { questions: { id: string; modules?: string[] }[] })
        .questions,
  );

const questionsFor = (matches: (ref: string) => boolean) =>
  questions.filter((question) => question.modules?.some(matches)).map((question) => question.id);

/** The kata sections of a lesson: each `### ... kata ...` heading with its text up to the next heading of that level or above. */
function kataSections(source: string) {
  const sections: { heading: string; body: string }[] = [];
  let fence: string | undefined;
  let open: { heading: string; body: string } | undefined;
  for (const line of source.split('\n')) {
    const marker = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
    if (marker) fence = fence === undefined ? marker : marker.startsWith(fence) ? undefined : fence;
    const heading = fence === undefined && !marker ? line.match(/^#{2,3}\s+(.*)$/)?.[1] : undefined;
    if (heading !== undefined) {
      open = line.startsWith('### ') && /\bkata\b/i.test(heading) ? { heading, body: '' } : undefined;
      if (open) sections.push(open);
    } else if (open) {
      open.body += `${line}\n`;
    }
  }
  return sections;
}

describe('T1 practice coverage', () => {
  it('finds the modules', () => {
    expect(t1.length).toBeGreaterThanOrEqual(14);
    expect(modules.length).toBeGreaterThanOrEqual(74);
  });

  it.each(t1.map((entry) => [entry.folder, entry] as const))('%s has a kata and at least 3 interview questions', (folder, entry) => {
    expect(entry.lessons.flatMap((lesson) => kataSections(lesson.source)).length).toBeGreaterThanOrEqual(1);
    expect(questionsFor((ref) => ref === folder || ref.startsWith(`${folder}/`)).length).toBeGreaterThanOrEqual(3);
  });

  it('gives every T1 lesson at least 2 interview questions', () => {
    const short = t1
      .flatMap((entry) => entry.lessons)
      .map((lesson) => [lesson.ref, questionsFor((ref) => ref === lesson.ref).length] as const)
      .filter(([, count]) => count < 2);
    expect(short).toEqual([]);
  });

  it('gives every T1 kata a collapsed solution, or says that it has none', () => {
    const missing = t1
      .flatMap((entry) => entry.lessons)
      .flatMap((lesson) => kataSections(lesson.source).map((kata) => ({ ...kata, ref: lesson.ref })))
      .filter((kata) => !/<details\b/.test(kata.body) && !/\bno (?:worked )?solution\b/i.test(kata.body))
      .map((kata) => `${kata.ref}: ${kata.heading}`);
    expect(missing).toEqual([]);
  });
});

describe('interview question coverage', () => {
  it('gives every module of every tier at least 1 question', () => {
    const empty = modules
      .map((entry) => entry.folder)
      .filter((folder) => questionsFor((ref) => ref === folder || ref.startsWith(`${folder}/`)).length === 0);
    expect(empty).toEqual([]);
  });
});

describe('the F1C keyword-clash kata', () => {
  const lesson = t1.find((entry) => entry.folder.startsWith('F1C_'))?.lessons[0];
  const [kata] = kataSections(lesson?.source ?? '');
  const blocks = [...kata.body.matchAll(/```systemverilog\n([\s\S]*?)```/g)].map((match) => match[1]);

  it('marks the broken starting file as a snippet and tags every solution block for the compile run', () => {
    expect(blocks[0]).toMatch(/^\/\/ snippet\b/);
    expect(blocks.slice(1).map((block) => block.split('\n')[0])).toEqual([
      '// compile: evt_cnt.v',
      '// compile: tb_top.sv',
      '// compile',
    ]);
  });

  it('keeps the vendor module byte for byte in fix 1, with the directives outside it', () => {
    const vendorModule = (code: string) => code.slice(code.indexOf('module evt_cnt'), code.indexOf('endmodule'));
    expect(vendorModule(blocks[1])).toBe(vendorModule(blocks[0]));
    expect(blocks[1]).toMatch(/`begin_keywords "1364-2001"\nmodule [\s\S]*endmodule\n`end_keywords\n$/);
  });

  it('shows the run without -Wno-fatal, because neither fix gives a warning', () => {
    expect(kata.body).toContain('verilator --binary --timing --top-module tb_top evt_cnt.v tb_top.sv');
    expect(kata.body).not.toContain('-Wno-fatal');
  });

  it('says what a failing run prints: Verilator stops at the first $error, on the line the bench has it', () => {
    const errorLine = blocks[2].split('\n').findIndex((line) => line.includes('$error(')) + 1;
    expect(kata.body).toContain(`%Error: tb_top.sv:${errorLine}: Verilog $stop`);
    expect(kata.body).toContain('+verilator+error+limit+100');
    expect(kata.body).toContain('Renaming only the first `do` and the first `final` still leaves five');
  });
});
