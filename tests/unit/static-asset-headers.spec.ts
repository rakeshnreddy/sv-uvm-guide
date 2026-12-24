// @vitest-environment node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = path.resolve(__dirname, '../..');
const read = (file: string) => readFileSync(path.join(root, file), 'utf8');

/**
 * Reads the part of Cloudflare's `_headers` format this repository uses: `#`
 * comments, URL patterns at the start of a line, and indented `Name: value`
 * lines below them.
 */
function parseHeaderRules(text: string): { pattern: string; headers: [string, string][] }[] {
  const rules: { pattern: string; headers: [string, string][] }[] = [];
  for (const line of text.split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      rules.push({ pattern: line.trim(), headers: [] });
      continue;
    }
    const colon = line.indexOf(':');
    const rule = rules.at(-1);
    if (colon === -1 || !rule) throw new Error(`Not a header line under a URL pattern: "${line}"`);
    rule.headers.push([line.slice(0, colon).trim().toLowerCase(), line.slice(colon + 1).trim()]);
  }
  return rules;
}

describe('public/_headers', () => {
  it('lets browsers keep hashed build files for a year, and sets nothing for any other path', () => {
    // Pages and files in public/ keep their URL between deploys, so a long
    // cache on them would leave learners with an old version.
    expect(parseHeaderRules(read('public/_headers'))).toEqual([
      {
        pattern: '/_next/static/*',
        headers: [['cache-control', 'public, max-age=31536000, immutable']],
      },
    ]);
  });

  it('is applied by the deployment: assets are served without running the Worker first', () => {
    // Cloudflare ignores _headers for responses that Worker code generates.
    const config = read('wrangler.jsonc').replace(/^\s*\/\/.*$/gm, '');
    const { assets } = JSON.parse(config) as { assets: Record<string, unknown> };
    // OpenNext copies public/ into this folder, so the file lands at its root.
    expect(assets.directory).toBe('.open-next/assets');
    expect(assets).not.toHaveProperty('run_worker_first');
  });
});
