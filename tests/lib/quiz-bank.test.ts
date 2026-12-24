import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';

import manifest from '../../content/curriculum/curriculum.manifest.json';
import { canonicalLessonPath, QUIZ_OBJECTIVE_MAX, quizQuestionId } from '@/lib/learner-store';
import { listQuizModules, loadLessonObjectives, loadQuizModule, moduleOfLessonPath } from '@/lib/quiz-bank';

const curriculumRoot = path.resolve(__dirname, '../../content/curriculum');
const STALE = 'src/generated/quiz-bank/ is stale: run npm run generate:curriculum';

/** The question texts of a lesson's quizzes, read line by line: not the generator's parser. */
function questionsInSource(body: string): string[] {
  const found: string[] = [];
  let inQuiz = false;
  let inFence = false;
  for (const line of body.split('\n')) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (inFence) continue;
    if (/<Quiz\b/.test(line)) inQuiz = true;
    if (!inQuiz) continue;
    for (const match of line.matchAll(/(?:^|[{,\s])["']?question["']?\s*:\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)/g)) {
      found.push(match[1].slice(1, -1).replace(/\\(.)/g, '$1'));
    }
    if (/\/>\s*$/.test(line)) inQuiz = false;
  }
  return found;
}

const lessons = manifest.tiers.flatMap((tier) =>
  tier.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      moduleId: mod.id,
      lessonPath: `/curriculum/${tier.id}/${mod.id}/${lesson}`,
      body: matter(fs.readFileSync(path.join(curriculumRoot, tier.id, mod.id, `${lesson}.mdx`), 'utf8')).content,
    })),
  ),
);

describe('quiz bank', () => {
  it('holds every quiz question of every lesson, as many as the MDX has', async () => {
    let total = 0;
    for (const { moduleId, lessonPath, body } of lessons) {
      const source = questionsInSource(body);
      const bank = (await loadQuizModule(moduleId))[lessonPath]?.questions.map((question) => question.question) ?? [];
      expect(bank, `${lessonPath}: ${STALE}`).toEqual(source);
      total += source.length;
    }
    expect(total).toBeGreaterThan(1000);
    const inBank = await Promise.all(
      listQuizModules().map(async (moduleId) =>
        Object.values(await loadQuizModule(moduleId)).reduce((sum, lesson) => sum + lesson.questions.length, 0),
      ),
    );
    expect(inBank.reduce((sum, count) => sum + count, 0), STALE).toBe(total);
    // Every lesson file is read; on a loaded machine that passes the 5 s default.
  }, 60_000);

  it('gives every question one id in its lesson, a right answer and a canonical lesson path', async () => {
    for (const moduleId of listQuizModules()) {
      for (const [lessonPath, lesson] of Object.entries(await loadQuizModule(moduleId))) {
        expect(canonicalLessonPath(lessonPath)).toBe(lessonPath);
        expect(moduleOfLessonPath(lessonPath)).toBe(moduleId);
        expect(lesson.title.length).toBeGreaterThan(0);
        expect(new Set(lesson.questions.map((question) => quizQuestionId(question.question))).size).toBe(lesson.questions.length);
        for (const question of lesson.questions) expect(question.options, question.question).toContain(question.correctAnswer);
      }
    }
  });

  it('holds the objectives of every lesson, and every objective number a question names', async () => {
    const objectives = await loadLessonObjectives();
    for (const { moduleId, lessonPath, body } of lessons) {
      const questions = (await loadQuizModule(moduleId))[lessonPath]?.questions ?? [];
      if (questions.length === 0) continue;
      const list = objectives[lessonPath] ?? [];
      // Counted in the source without the generator's parser.
      const after = body.split('**You will be able to:**')[1].trimStart().split(/\n\s*\n/)[0];
      expect(list.length, `${lessonPath}: ${STALE}`).toBe(after.match(/^\d+\. /gm)?.length);
      // A higher number would not be saved with the result.
      expect(list.length).toBeLessThanOrEqual(QUIZ_OBJECTIVE_MAX);
      for (const text of list) expect(text).toMatch(/^\S.{10,}/);
      for (const { objective, question } of questions) {
        if (objective !== undefined) expect(list[objective - 1], `${lessonPath}: ${question}`).toBeDefined();
      }
    }
    expect(objectives['/curriculum/T2_Intermediate/I-SV-4A_SVA_Fundamentals/index'][2]).toMatch(
      /^Write a reset-aware handshake check with \$rose, \$stable, \$past and disable iff,/,
    );
  }, 60_000);

  it('is empty for a module that is not in the curriculum', async () => {
    expect(await loadQuizModule('Gone_Module')).toEqual({});
    expect(await loadQuizModule('constructor')).toEqual({});
  });
});
