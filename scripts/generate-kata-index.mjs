#!/usr/bin/env node
/**
 * Builds the kata index: every heading in a lesson that names a kata, for the
 * Katas section of /practice (src/components/practice/kata-items.ts reads it).
 *
 *   node scripts/generate-kata-index.mjs           write src/generated/kata-index.json
 *   node scripts/generate-kata-index.mjs --check   exit 1 when the file on disk is stale
 *
 * `npm run generate:curriculum` runs it, from scripts/generate-curriculum-data.ts.
 *
 * Order and membership come from content/curriculum/curriculum.manifest.json.
 * Anchors come from src/lib/curriculum/remark-heading-ids.ts, the plugin the
 * lesson page itself runs, transpiled on the fly.
 *
 * An entry's id is built from its module code, lesson and anchor, never from
 * its position, so adding or moving a kata leaves the other ids unchanged.
 * Renaming a kata's heading changes its anchor, and with it the id.
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import matter from "gray-matter";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import ts from "typescript";
import { unified } from "unified";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const curriculumRoot = path.join(root, "content", "curriculum");
const outputPath = path.join(root, "src", "generated", "kata-index.json");
export const KATA_INDEX_VERSION = 1;

/** "Kata: …", "Kata 2 (debug): …", "Extension kata: …", "Kata extensions". */
const KATA_HEADING = /\bkatas?\b/i;

/** A TypeScript module of the repo as a data: URL, with its runtime imports replaced by `imports`. */
function tsModuleUrl(relativePath, imports = {}) {
  let { outputText } = ts.transpileModule(fs.readFileSync(path.join(root, relativePath), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  });
  for (const [specifier, url] of Object.entries(imports)) outputText = outputText.replaceAll(`"${specifier}"`, `"${url}"`);
  return `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`;
}

function collectHeadings(node, found = []) {
  if (node.type === "heading") found.push(node);
  else for (const child of node.children ?? []) collectHeadings(child, found);
  return found;
}

export async function buildKataIndex() {
  const { headingText, remarkHeadingIds } = await import(
    tsModuleUrl("src/lib/curriculum/remark-heading-ids.ts", { "@/lib/heading-slug": tsModuleUrl("src/lib/heading-slug.ts") })
  );
  const manifest = JSON.parse(fs.readFileSync(path.join(curriculumRoot, "curriculum.manifest.json"), "utf8"));
  const processor = unified().use(remarkParse).use(remarkMdx).use(remarkGfm).use(remarkHeadingIds);
  const katas = [];

  for (const tier of manifest.tiers) {
    for (const mod of tier.modules) {
      for (const lesson of mod.lessons) {
        const file = path.join(curriculumRoot, tier.id, mod.id, `${lesson}.mdx`);
        const { data, content } = matter(fs.readFileSync(file, "utf8"));
        if (data.redirect || !KATA_HEADING.test(content)) continue;
        for (const heading of collectHeadings(processor.runSync(processor.parse(content)))) {
          const title = headingText(heading).replace(/\s+/g, " ").trim();
          if (!KATA_HEADING.test(title)) continue;
          const anchor = heading.data.hProperties.id;
          katas.push({
            id: `kata:${mod.id.split("_")[0]}/${lesson}#${anchor}`,
            title,
            tier: tier.id,
            module: mod.id,
            lesson,
            anchor,
          });
        }
      }
    }
  }
  return { version: KATA_INDEX_VERSION, katas };
}

/** One kata per line keeps diffs readable. */
export function serializeKataIndex(index) {
  return `{"version":${index.version},"katas":[\n${index.katas.map((kata) => JSON.stringify(kata)).join(",\n")}\n]}\n`;
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const index = await buildKataIndex();
  const serialized = serializeKataIndex(index);
  if (process.argv.includes("--check")) {
    const current = fs.existsSync(outputPath) ? fs.readFileSync(outputPath, "utf8") : "";
    if (current !== serialized) {
      console.error("src/generated/kata-index.json is stale. Run: node scripts/generate-kata-index.mjs");
      process.exit(1);
    }
    console.log(`Kata index is up to date (${index.katas.length} katas).`);
  } else {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, serialized);
    console.log(`Wrote ${path.relative(root, outputPath)}: ${index.katas.length} katas.`);
  }
}
