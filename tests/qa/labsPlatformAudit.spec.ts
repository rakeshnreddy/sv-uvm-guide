import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

import { getAllLabs } from '@/lib/lab-registry';
import { getLabRunInfo, LAB_RUN_IDS } from '@/lib/lab-run-commands';

const repoRoot = process.cwd();
const curriculumRoot = path.join(repoRoot, 'content', 'curriculum');

function walkFiles(dir: string, extension: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const nextPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return walkFiles(nextPath, extension);
    }
    return nextPath.endsWith(extension) ? [nextPath] : [];
  });
}

function findReadmes(assetLocation: string): string[] {
  const assetPath = path.join(repoRoot, assetLocation);
  if (!fs.existsSync(assetPath)) {
    return [];
  }

  if (fs.statSync(assetPath).isFile()) {
    return path.basename(assetPath) === 'README.md' ? [assetPath] : [];
  }

  return walkFiles(assetPath, '.md').filter((filePath) => path.basename(filePath) === 'README.md');
}

/** What decides whether a printed Verilator command builds the right thing: sources in order, include folders, top module. */
function verilatorInputs(command: string) {
  const words = command.replace(/\\\n/g, ' ').split(/\s+/);
  return {
    files: words.filter((word) => /\.svh?$/.test(word) && !word.includes('UVM_HOME')),
    includes: words.filter((word) => word.startsWith('-I') && !word.includes('UVM_HOME')),
    top: words[words.indexOf('--top-module') + 1],
  };
}

const labsRoot = path.join(curriculumRoot, 'labs');
const readText = (filePath: string) => fs.readFileSync(filePath, 'utf8');

/**
 * Wording that says the site itself runs a lab. The simulator service is off,
 * so the only true statement is that it does not.
 */
const IN_BROWSER_RUN = [
  /\bin[- ]browser (?:run(?:ner|s)?|simulat\w*|compil\w*)\b/i,
  /\bbrowser(?:'s|’s)? (?:runner|simulator)\b/i,
  /\b(?:the|this) (?:site|platform|lab page) (?:runs|compiles|simulates|offers)\b/i,
  /\bsimulators? (?:that )?(?:the|this) (?:site|platform) (?:offers|runs|provides)\b/i,
  /\b(?:run|compile|simulate)s? (?:it |the lab |your code )?in (?:the|your) browser\b/i,
];

function browserRunClaims(source: string): string[] {
  const text = source.replace(/\s+/g, ' ');
  return IN_BROWSER_RUN.flatMap((pattern) => pattern.exec(text)?.[0] ?? []);
}

describe('W8 labs platform audit', () => {
  it('gives every available lab a tested free-tool command or a stated reason for having none', () => {
    const labs = getAllLabs().filter((lab) => lab.status === 'available');
    const problems = labs.flatMap((lab) => {
      const info = getLabRunInfo(lab);
      if (!info) return [`${lab.id}: no entry in content/curriculum/labs/run-commands.json`];
      if (info.kind === 'none') {
        return info.reason.length >= 40 && info.instead.length >= 40 ? [] : [`${lab.id}: say why no free tool runs it, and what to use`];
      }
      // Every file a command names must be in the workspace the learner downloads.
      const files = new Set(lab.assets.map((asset) => asset.path));
      return [info.starter, info.solution].flatMap((run) => {
        if (!run) return [];
        const missing = (run.build.match(/[\w./-]+\.svh?\b/g) ?? [])
          .filter((file) => !file.startsWith('UVM_HOME/') && !files.has(file));
        return missing.map((file) => `${lab.id}: the command names ${file}, which lab.json does not list`);
      });
    });
    expect(problems).toEqual([]);

    const known = new Set(getAllLabs().map((lab) => lab.id));
    expect(LAB_RUN_IDS.filter((id) => !known.has(id)), 'run-commands.json entries for labs that do not exist').toEqual([]);
  });

  it('gives the same tested command in the guide that travels with the download', () => {
    const problems = getAllLabs().filter((lab) => lab.status === 'available').flatMap((lab) => {
      const info = getLabRunInfo(lab);
      if (info?.kind !== 'tested') return [];
      const guide = lab.assets.find((asset) => asset.role === 'guide');
      const source = guide ? readText(path.join(repoRoot, lab.assetLocation, guide.path)) : '';
      if (!source.includes('verilator --binary')) return [`${lab.id}: no Verilator command in ${guide?.path}`];
      const differs = [`${lab.id}: the guide's Verilator command differs from the lab page`];
      const marker = source.indexOf('**Free tool: Verilator.**');
      if (marker >= 0) return source.slice(marker).includes(`${info.starter.build}\n${info.starter.run}\n`) ? [] : differs;

      // Guides with a command of their own may use other switches and run
      // arguments, but must build the same files and top module.
      const page = verilatorInputs(info.starter.build);
      const printed = source.match(/verilator --binary(?:[^\n`]*\\\n)*[^\n`]*/)?.[0] ?? '';
      const own = verilatorInputs(printed);
      if (printed.includes('<files>')) {
        // The command stands for a Makefile recipe, so the Makefile names the files.
        const makefile = readText(path.join(repoRoot, lab.assetLocation, 'Makefile'));
        own.files = page.files.filter((file) => makefile.includes(file));
      }
      return JSON.stringify(own) === JSON.stringify(page) ? [] : differs;
    });
    expect(problems).toEqual([]);

    // The comparison sees a wrong source file, a missing include folder and a wrong top module.
    const good = verilatorInputs('verilator --binary -Iwork \\\n  work/a.sv work/tb.sv --top-module tb');
    expect(good).toEqual({ files: ['work/a.sv', 'work/tb.sv'], includes: ['-Iwork'], top: 'tb' });
    expect(verilatorInputs('verilator --binary work/b.sv work/tb.sv --top-module tb_top'))
      .toEqual({ files: ['work/b.sv', 'work/tb.sv'], includes: [], top: 'tb_top' });
  });

  it('never says that the site compiles or runs a lab', () => {
    const sources = [...walkFiles(labsRoot, '.md'), ...walkFiles(labsRoot, 'lab.json')];
    const claims = sources.flatMap((file) =>
      browserRunClaims(readText(file)).map((claim) => `${path.relative(repoRoot, file)}: "${claim}"`));
    expect(claims).toEqual([]);

    // The passages this rule was written for, and wording that must stay allowed.
    expect(browserRunClaims('The in-browser run compiles the three editable files.')).not.toEqual([]);
    expect(browserRunClaims('The in-browser runner offers Icarus and Verilator.')).not.toEqual([]);
    expect(browserRunClaims('the open-source simulators the platform offers')).not.toEqual([]);
    expect(browserRunClaims('Run it in your browser.')).not.toEqual([]);
    expect(browserRunClaims('The site does not compile or run this lab.')).toEqual([]);
  }, 30_000);

  it('keeps registered labs mapped to real asset locations with unique ids and route slugs', () => {
    const labs = getAllLabs();
    const seenIds = new Set<string>();
    const seenRouteSlugs = new Set<string>();

    labs.forEach((lab) => {
      expect(seenIds.has(lab.id), `duplicate lab id detected: ${lab.id}`).toBe(false);
      seenIds.add(lab.id);

      expect(
        seenRouteSlugs.has(lab.routeSlug),
        `duplicate lab route slug detected: ${lab.routeSlug}`,
      ).toBe(false);
      seenRouteSlugs.add(lab.routeSlug);

      const assetPath = path.join(repoRoot, lab.assetLocation);
      expect(fs.existsSync(assetPath), `asset path should exist for lab ${lab.id}: ${lab.assetLocation}`).toBe(true);
    });
  });

  it('keeps LabLink MDX usages on registered lab ids', () => {
    const mdxFiles = walkFiles(curriculumRoot, '.mdx');
    const registeredLabIds = new Set(getAllLabs().map((lab) => lab.id));
    const invalidLinks: string[] = [];

    mdxFiles.forEach((filePath) => {
      const source = fs.readFileSync(filePath, 'utf8');
      const labLinkTags = source.match(/<LabLink\b[\s\S]*?\/>/g) ?? [];

      labLinkTags.forEach((tag) => {
        const labId = tag.match(/\blabId=["']([^"']+)["']/)?.[1];
        const relativePath = path.relative(repoRoot, filePath);

        if (!labId) {
          invalidLinks.push(`${relativePath}: LabLink must use labId`);
          return;
        }

        if (!registeredLabIds.has(labId)) {
          invalidLinks.push(`${relativePath}: unknown labId ${labId}`);
        }
      });
    });

    expect(invalidLinks, `invalid LabLink usages: ${invalidLinks.join('; ')}`).toEqual([]);
  });

  it(
    'makes every available lab discoverable from curriculum content through a stable link',
    () => {
      const mdxFiles = walkFiles(curriculumRoot, '.mdx');
      const missingInboundLinks = getAllLabs()
        .filter((lab) => lab.status === 'available')
        .map((lab) => {
          const hasLink = mdxFiles.some((filePath) => {
            const source = fs.readFileSync(filePath, 'utf8');
            return (
              source.includes(`/practice/lab/${lab.id}`) ||
              source.includes(`<LabLink labId="${lab.id}"`) ||
              source.includes(`<LabLink labId='${lab.id}'`) ||
              source.includes(`labId="${lab.id}"`) ||
              source.includes(`labId='${lab.id}'`)
            );
          });

          return hasLink ? null : lab.id;
        })
        .filter((labId): labId is string => Boolean(labId));

      expect(
        missingInboundLinks,
        `available labs should be linked from curriculum MDX via /practice/lab/<id> or <LabLink />, missing: ${missingInboundLinks.join(', ')}`,
      ).toEqual([]);
    },
    30_000,
  );

  it(
    'keeps lab owning-module metadata aligned with module ids explicitly referenced in source lab READMEs',
    () => {
      const mismatches = getAllLabs().flatMap((lab) => {
        const readmes = findReadmes(lab.assetLocation);
        if (readmes.length !== 1) {
          return [];
        }

        const source = fs.readFileSync(readmes[0], 'utf8');
        const referencedModule = source.match(/\b(?:F\d[A-Z]?|[IAE]-[A-Z]+-\d[A-Z]?)\b/)?.[0];

        if (!referencedModule || referencedModule === lab.owningModule) {
          return [];
        }

        return [`${lab.id}: registry=${lab.owningModule}, readme=${referencedModule}, file=${path.relative(repoRoot, readmes[0])}`];
      });

      expect(
        mismatches,
        `lab registry metadata should not conflict with module ids called out in the canonical lab README: ${mismatches.join('; ')}`,
      ).toEqual([]);
    },
  );
});
