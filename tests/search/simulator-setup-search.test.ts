// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { prepareSearchDocuments, searchWithFallback, type SearchIndexData } from '@/components/search/search-engine';
import committedIndex from '@/generated/search-index.json';
import { SIMULATOR_SETUP_HREF } from '@/lib/site-links';
import { buildSearchIndex, buildSearchItems, checkIndexSize, serializeSearchIndex } from '../../scripts/generate-search-index.mjs';

type Item = { kind: string; href: string; title: string; description: string; keywords: string[] };

const QUERIES = ['verilator', 'install verilator', 'eda playground'];

const hrefs = (index: SearchIndexData, query: string) =>
  searchWithFallback(prepareSearchDocuments(index), query).results.map((result) => result.doc.href);

const topThree = (index: SearchIndexData, query: string) => hrefs(index, query).slice(0, 3);

let built: Promise<SearchIndexData> | undefined;
/** The index built from the sources, once for this file. */
const freshIndex = () => (built ??= buildSearchIndex().then(({ index }) => index as unknown as SearchIndexData));

describe('/practice/setup in search', () => {
  it('is indexed once, as a tool, with the words a learner types', async () => {
    const items = (await buildSearchItems()) as Item[];
    const entries = items.filter((item) => item.href === SIMULATOR_SETUP_HREF);
    expect(entries.map((item) => item.kind)).toEqual(['tool']);
    const [setup] = entries;
    expect(setup?.title).toBe('Set up a simulator');
    const words = [setup?.title, setup?.description, ...(setup?.keywords ?? [])].join(' ').toLowerCase();
    for (const word of ['verilator', 'install', 'installation', 'getting started', 'uvm-core', 'z3', 'eda playground', 'macos', 'linux', 'windows', 'wsl']) {
      expect(words, word).toContain(word);
    }
  }, 60_000);

  it('is in the top three for a simulator name, in an index built from the sources', async () => {
    const index = await freshIndex();
    for (const query of [...QUERIES, 'installation', 'getting started', 'wsl', 'install simulator on windows']) {
      expect(topThree(index, query), query).toContain(SIMULATOR_SETUP_HREF);
    }
  }, 120_000);

  it('comes with the lessons that use the tool', async () => {
    const index = await freshIndex();
    const pyuvm = '/curriculum/T4_Expert/E-PYUVM-1_Python_Based_Verification/index';
    for (const query of ['verilator', 'icarus', 'modelsim', 'gtkwave', 'cocotb']) {
      expect(hrefs(index, query).map((href) => href.split('#')[0]), query).toContain(pyuvm);
    }
    expect(hrefs(index, 'eda playground').some((href) => href.startsWith('/curriculum/'))).toBe(true);
    expect(checkIndexSize(serializeSearchIndex(index)).problem).toBeNull();
  }, 120_000);

  it('is in the top three for a simulator name, in the committed index the site ships', () => {
    for (const query of QUERIES) {
      expect(
        topThree(committedIndex as unknown as SearchIndexData, query),
        `${query}: if the page is missing, run npm run generate:curriculum`,
      ).toContain(SIMULATOR_SETUP_HREF);
    }
  });
});
