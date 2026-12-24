// @vitest-environment node
import fs from 'node:fs';
import path from 'node:path';

import remarkMdx from 'remark-mdx';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { describe, expect, it } from 'vitest';

import { SEARCH_INDEX_BUDGET, checkIndexSize, collectTerms, identifiersIn } from '../../scripts/generate-search-index.mjs';

const terms = (text: string, code = true) => identifiersIn(text, code).map((found: { term: string }) => found.term);

describe('identifiersIn', () => {
  it('takes system tasks, directives, names with an underscore, capitals and language words from code', () => {
    expect(terms('seq_item_port.get_next_item(req); $cast(a, b); if (HRESP) x = 1;')).toEqual(['seq_item_port', 'get_next_item', '$cast', 'hresp']);
    expect(terms('`timescale 1ns/1ps')).toEqual(['timescale']);
    expect(terms('unique case (state)')).toEqual(['unique', 'case']);
  });

  it('leaves out plain words, short capitals and the digits of a based literal', () => {
    expect(terms("wait (done); DUT = 32'hffff_ffff;")).toEqual([]);
  });

  it('takes the names of tools from code and prose, and only as whole words', () => {
    expect(terms('Verilator and VCS run it; see EDA Playground.', false)).toEqual(['verilator', 'vcs', 'eda_playground']);
    expect(terms('make SIM=verilator')).toEqual(['verilator']);
    expect(terms('The questable surfers.', false)).toEqual([]);
  });

  it('reads a language word in prose as a word', () => {
    expect(terms('Each unique value calls get_next_item.', false)).toEqual(['get_next_item']);
  });
});

describe('collectTerms', () => {
  it('counts identifiers per indexed section and skips component props', () => {
    const source = [
      'Intro names early_name.',
      '',
      '## First',
      '',
      'The driver calls `get_next_item`.',
      '',
      '<Quiz code="hidden_name = 1;" />',
      '',
      '#### Not indexed',
      '',
      '```systemverilog',
      'port.get_next_item(req);',
      '```',
      '',
      '### Second',
      '',
      '```systemverilog',
      'port.item_done();',
      '```',
    ].join('\n');
    const tree = unified().use(remarkParse).use(remarkMdx).parse(source);
    // Headings 0 and 2 of the document are entries 0 and 1 of the index.
    const { uses } = collectTerms(tree, new Map([[0, 0], [2, 1]]));
    expect([...uses.keys()].sort()).toEqual(['get_next_item', 'item_done']);
    expect([...(uses.get('get_next_item')?.sections ?? [])]).toEqual([[0, 3]]);
    expect([...(uses.get('item_done')?.sections ?? [])]).toEqual([[1, 1]]);
  });
});

describe('search index size budget', () => {
  it('keeps the committed index within its budget', () => {
    const serialized = fs.readFileSync(path.resolve(__dirname, '../../src/generated/search-index.json'), 'utf8');
    expect(checkIndexSize(serialized).problem).toBeNull();
  });

  it('names the sizes when an index is over budget', () => {
    expect(SEARCH_INDEX_BUDGET).toEqual({ raw: 340 * 1024, gzip: 100 * 1024 });
    expect(checkIndexSize('x'.repeat(2048), { raw: 1024, gzip: 1024 }).problem).toMatch(/2\.0 KB .*budget is 1\.0 KB/);
  });
});
