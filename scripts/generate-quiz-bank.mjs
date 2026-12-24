#!/usr/bin/env node
/**
 * Copies every lesson quiz out of the MDX, one JSON file per module, so a page
 * outside the lesson can ask its questions (the review page does, through
 * src/lib/quiz-bank.ts). objectives.json beside them holds the numbered "You
 * will be able to" list of every lesson, which the questions' objective numbers
 * point into; the self-assessment page names weak objectives from it.
 *
 *   node scripts/generate-quiz-bank.mjs           write src/generated/quiz-bank/
 *   node scripts/generate-quiz-bank.mjs --check   exit 1 when the files on disk are stale
 *
 * `npm run generate:curriculum` runs it, from scripts/generate-curriculum-data.ts.
 *
 * A quiz is `<Quiz questions={[...]} />`. Its data is read from the parsed
 * expression, never executed, so only literal values are allowed: anything else
 * stops the run with the lesson's name. Questions go through toFormatted, the
 * function the lesson quiz itself uses.
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import matter from "gray-matter";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import ts from "typescript";
import { unified } from "unified";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const curriculumRoot = path.join(root, "content", "curriculum");
const outputDir = path.join(root, "src", "generated", "quiz-bank");

async function loadToFormatted() {
  const source = fs.readFileSync(path.join(root, "src/components/ui/quiz-questions.ts"), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  });
  return (await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`)).toFormatted;
}

/** The value of a literal expression: strings, numbers, booleans, arrays and objects of them. */
function literalValue(node) {
  switch (node?.type) {
    case "Literal":
      return node.value;
    case "TemplateLiteral":
      if (node.expressions.length === 0) return node.quasis[0].value.cooked;
      break;
    case "ArrayExpression":
      return node.elements.map(literalValue);
    case "ObjectExpression":
      return Object.fromEntries(
        node.properties.map((property) => {
          if (property.type !== "Property" || property.computed) throw new Error("a quiz object may hold only plain properties");
          return [property.key.name ?? String(property.key.value), literalValue(property.value)];
        }),
      );
  }
  throw new Error(`quiz data must be literal, found ${node?.type ?? "nothing"}`);
}

function collectQuizzes(node, found = []) {
  if (node.name === "Quiz" && node.type.startsWith("mdxJsx")) found.push(node);
  for (const child of node.children ?? []) collectQuizzes(child, found);
  return found;
}

const parser = unified().use(remarkParse).use(remarkMdx);

/** The plain text of a node: code without its backticks, bold without its asterisks. */
function plainText(node) {
  return node.value ?? (node.children ?? []).map(plainText).join("");
}

/** The lesson objectives: the numbered list right after "You will be able to:". */
function objectivesOf(tree) {
  const heading = tree.children.findIndex((node) => node.type === "paragraph" && plainText(node).trim() === "You will be able to:");
  const list = tree.children[heading + 1];
  if (heading === -1 || list?.type !== "list" || !list.ordered || (list.start ?? 1) !== 1) {
    throw new Error('no numbered list after "You will be able to:"');
  }
  return list.children.map((item) => plainText(item).replace(/\s+/g, " ").trim());
}

/** The authored questions of every quiz in a parsed MDX lesson body, in page order. */
function quizQuestionsOf(tree) {
  return collectQuizzes(tree).flatMap((quiz) => {
    const attribute = quiz.attributes.find((candidate) => candidate.name === "questions");
    return literalValue(attribute?.value?.data?.estree?.body[0]?.expression);
  });
}

/** Throws on a question that could not be asked again: no single right answer, or one that shares its text with another. */
function checkQuestions(questions, objectives) {
  const seen = new Set();
  for (const { question, options, correctAnswer, objective } of questions) {
    if (seen.has(question)) throw new Error(`two questions read "${question}"`);
    seen.add(question);
    if (new Set(options).size !== options.length) throw new Error(`"${question}" repeats an option`);
    if (!options.includes(correctAnswer)) throw new Error(`"${question}" has no right answer among its options`);
    if (objective > objectives.length) throw new Error(`"${question}" checks objective ${objective} of ${objectives.length}`);
  }
}

/** Module folder -> { lessons: { [lesson path]: { title, questions, objectives } } }, in curriculum order. */
export async function buildQuizBank() {
  const toFormatted = await loadToFormatted();
  const manifest = JSON.parse(fs.readFileSync(path.join(curriculumRoot, "curriculum.manifest.json"), "utf8"));
  const bank = {};
  for (const tier of manifest.tiers) {
    for (const mod of tier.modules) {
      const lessons = {};
      for (const lesson of mod.lessons) {
        const { data, content } = matter(fs.readFileSync(path.join(curriculumRoot, tier.id, mod.id, `${lesson}.mdx`), "utf8"));
        if (data.redirect) continue;
        try {
          const tree = parser.parse(content);
          const questions = toFormatted(quizQuestionsOf(tree));
          if (questions.length === 0) continue;
          const objectives = objectivesOf(tree);
          checkQuestions(questions, objectives);
          lessons[`/curriculum/${tier.id}/${mod.id}/${lesson}`] = { title: data.title, questions, objectives };
        } catch (error) {
          throw new Error(`${tier.id}/${mod.id}/${lesson}.mdx: ${error.message}`);
        }
      }
      if (Object.keys(lessons).length > 0) bank[mod.id] = { lessons };
    }
  }
  return bank;
}

/** File name -> contents: one JSON per module, one question per line, the objectives of every lesson, and the loaders. */
export function serializeQuizBank(bank) {
  const files = {};
  for (const [moduleId, { lessons }] of Object.entries(bank)) {
    const rows = Object.entries(lessons).map(
      ([lessonPath, { title, questions }]) =>
        `${JSON.stringify(lessonPath)}:{"title":${JSON.stringify(title)},"questions":[\n${questions.map((question) => JSON.stringify(question)).join(",\n")}\n]}`,
    );
    files[`${moduleId}.json`] = `{"lessons":{\n${rows.join(",\n")}\n}}\n`;
  }
  const objectives = Object.values(bank).flatMap(({ lessons }) =>
    Object.entries(lessons).map(([lessonPath, lesson]) => `${JSON.stringify(lessonPath)}:${JSON.stringify(lesson.objectives)}`),
  );
  files["objectives.json"] = `{\n${objectives.join(",\n")}\n}\n`;
  const loaders = Object.keys(bank).map((moduleId) => `  ${JSON.stringify(moduleId)}: () => import("./${moduleId}.json"),`);
  files["index.ts"] = `// Generated by scripts/generate-quiz-bank.mjs. Do not edit.
/** Module folder -> its quiz questions, one chunk per module. Use src/lib/quiz-bank.ts. */
export const quizBankLoaders: Readonly<Record<string, () => Promise<{ default: unknown }>>> = {
${loaders.join("\n")}
};
`;
  return files;
}

function filesOnDisk() {
  if (!fs.existsSync(outputDir)) return {};
  return Object.fromEntries(fs.readdirSync(outputDir).map((name) => [name, fs.readFileSync(path.join(outputDir, name), "utf8")]));
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const bank = await buildQuizBank();
  const files = serializeQuizBank(bank);
  const current = filesOnDisk();
  const names = new Set([...Object.keys(files), ...Object.keys(current)]);
  const stale = [...names].filter((name) => files[name] !== current[name]);
  const summary = `${Object.keys(bank).length} modules`;
  if (process.argv.includes("--check")) {
    if (stale.length > 0) {
      console.error(`src/generated/quiz-bank/ is stale (${stale.join(", ")}). Run: node scripts/generate-quiz-bank.mjs`);
      process.exit(1);
    }
    console.log(`Quiz bank is up to date (${summary}).`);
  } else {
    fs.mkdirSync(outputDir, { recursive: true });
    for (const name of stale) {
      if (files[name] === undefined) fs.rmSync(path.join(outputDir, name));
      else fs.writeFileSync(path.join(outputDir, name), files[name]);
    }
    console.log(`Wrote src/generated/quiz-bank/: ${summary}.`);
  }
}
