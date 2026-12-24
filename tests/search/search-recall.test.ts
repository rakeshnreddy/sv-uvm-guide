import { describe, expect, it } from 'vitest';

import index from '@/generated/search-index.json';
import {
  editDistance,
  prepareSearchDocuments,
  searchCurriculum,
  searchWithFallback,
  type SearchIndexData,
} from '@/components/search/search-engine';
import { SEARCH_SYNONYMS } from '@/components/search/search-synonyms';
import { TOOL_NAMES } from '@/components/search/tool-names';

const data = index as unknown as SearchIndexData;
const docs = prepareSearchDocuments(data);

/** "/curriculum/T2_Intermediate/I-UVM-3A_Fundamentals/index#x" → "I-UVM-3A/index"; other pages keep their href. */
function place(href: string): string {
  const [, root, , mod, lesson] = href.split('#')[0].split('/');
  return root === 'curriculum' ? `${mod.split('_')[0]}/${lesson}` : href;
}

const top3 = (query: string) => searchWithFallback(docs, query).results.slice(0, 3).map((result) => place(result.doc.href));

/**
 * What engineers type, and a page that must be in the first three results.
 * The first group found nothing before index version 4 (docs/curriculum-quality/
 * learning-audit-2026-12-24.md, item 3).
 */
const FOUND_NOTHING_BEFORE: [query: string, expected: string][] = [
  ['get_next_item', 'I-UVM-3B/sequencer-driver-handshake'],
  ['item_done', 'I-UVM-3A/index'],
  ['try_next_item', 'I-UVM-3B/sequencer-driver-handshake'],
  ['get next item', 'I-UVM-3B/sequencer-driver-handshake'],
  ['seq_item_port', 'I-UVM-3B/sequencer-driver-handshake'],
  ['uvm_info', 'I-UVM-1D/index'],
  ['m_sequencer', 'I-UVM-3B/uvm-virtual-sequencer'],
  ['analysis_export', 'I-UVM-2B/index'],
  ['analysis port write', 'I-UVM-2B/index'],
  ['timescale', 'I-SV-6/index'],
  ['$rose', 'I-SV-4A/index'],
  ['HRESP', 'B-AHB-2/index'],
  ['HTRANS', 'B-AHB-1/index'],
  ['AWVALID', 'B-AXI-1/index'],
  ['4KB boundary', 'B-AXI-2/index'],
  ['4KB boundary crossing', 'B-AXI-2/index'],
  ['unique case', 'F2C/flow-control'],
  ['metastability', 'E-SOC-1/clock-reset-crossing'],
  ['logic vs reg', 'F2A/index'],
  ['null pointer', 'I-SV-1/index'],
  ['null object access', 'I-SV-1/index'],
  ['uvm_config_db get fails', 'I-UVM-2C/index'],
  ['UVM_FATAL NOVIF', 'I-UVM-2C/index'],
  ['SEQPRTZMB', 'I-UVM-3B/sequence-arbitration'],
  ['$cast fails', 'I-SV-1/polymorphism-pitfalls'],
  ['scoreboard mismatch', 'A-UVM-6/index'],
  ['unmatched transactions', 'A-UVM-6/index'],
  ['mailbox queue', 'I-SV-5/mailboxes'],
  ['objection not dropped', 'E-DBG-1/hang-lab'],
  ['simulation stuck', 'E-DBG-1/hang-lab'],
  ['always_comb time 0', 'F2C/index'],
  ['scorebord', 'A-UVM-6/index'],
  ['asertion', 'I-SV-4A/immediate-vs-concurrent'],
  ['covergruop', 'I-SV-3A/index'],
  ['uvm_confg_db', 'I-UVM-2C/index'],
  ['crv', 'I-SV-2A/index'],
  ['fcov', 'I-SV-3A/index'],
  ['cfg db', 'I-UVM-2C/index'],
  ['register abstraction layer', 'A-UVM-4A/index'],
  // Answered by a page that is not a lesson.
  ['eda playground', '/resources'],
  ['glossary', '/knowledge-hub'],
];

/** Queries that worked before, with the first result they gave then. It must stay first. */
const WORKED_BEFORE: [query: string, first: string][] = [
  ['4kb', 'B-AXI-2/index'],
  ['mailbox', 'I-SV-5/mailboxes'],
  ['test hangs', 'A-UVM-8/index'],
  ['race condition', 'F3C/index'],
  ['coverage hole', 'I-SV-2B/solver-debug'],
  ['randomize fails', 'I-SV-2A/index'],
  // The lesson about crossings, added after index version 4, is now first; multi-clocking was.
  ['clock domain crossing', 'E-SOC-1/clock-reset-crossing'],
  ['WSTRB', 'B-AXI-2/index'],
  ['set_drain_time', 'I-UVM-1C/index'],
  ['p_sequencer', 'I-UVM-3B/uvm-virtual-sequencer'],
  ['blocking vs nonblocking', 'F2C/index'],
  ['covergroup sample', 'I-SV-3A/coverage-options'],
  ['disable fork', 'I-SV-5/index'],
  ['uvm_error', 'A-UVM-9/index'],
  ['$urandom_range', 'F2D/index'],
  ['register model mirror', '/practice/lab/ral-mirror-bug'],
];

describe('search recall: what engineers type', () => {
  it.each(FOUND_NOTHING_BEFORE)('"%s" lists %s in the first three', (query, expected) => {
    expect(top3(query)).toContain(expected);
  });

  it.each(WORKED_BEFORE)('"%s" still lists %s first', (query, first) => {
    expect(top3(query)[0]).toBe(first);
    expect(searchWithFallback(docs, query).match).toBe('all');
  });

  it('finds the setup page for a simulator name once that page exists', () => {
    if (!data.items?.some((item) => item.href === '/practice/setup')) return;
    expect(top3('verilator')).toContain('/practice/setup');
    expect(top3('install verilator')).toContain('/practice/setup');
  });
});

describe('searchWithFallback', () => {
  it('says how the results relate to the query', () => {
    expect(searchWithFallback(docs, 'mailbox')).toMatchObject({ match: 'all' });
    expect(searchWithFallback(docs, 'null pointer')).toMatchObject({ match: 'instead', shownFor: 'null handle' });
    expect(searchWithFallback(docs, 'drv')).toMatchObject({ match: 'instead', shownFor: 'driver' });
    expect(searchWithFallback(docs, 'scorebord')).toMatchObject({ match: 'instead', shownFor: 'scoreboard' });
    expect(searchWithFallback(docs, 'mailbox zzzzqqq')).toMatchObject({ match: 'some' });
  });

  it('does not repeat a word when another name is already in the query', () => {
    const outcome = searchWithFallback(docs, 'unmatched transaction in scoreboard');
    expect(outcome).toMatchObject({ match: 'instead', shownFor: 'scoreboard' });
    expect(outcome.results).toEqual(searchCurriculum(docs, 'scoreboard'));
    expect(top3('unmatched transaction in scoreboard')).toContain('A-UVM-6/index');
  });

  it('does not correct the name of a tool', () => {
    for (const name of TOOL_NAMES) {
      const { match, shownFor } = searchWithFallback(docs, name);
      // Another name of the same tool is fine: "iverilog" is Icarus Verilog.
      if (match === 'instead') expect(shownFor, name).toBe(SEARCH_SYNONYMS[name]);
    }
    expect(searchWithFallback(docs, 'modelsim').match).not.toBe('instead');
  });

  it('does not correct a word by only cutting two letters off it', () => {
    // One word to find, so nothing else is near what is typed.
    const lesson = { slug: 'index', title: 'Scoreboard', description: '', headings: [] };
    const small = prepareSearchDocuments({
      version: 4,
      tiers: [{ id: 'T1', title: 'Tier', modules: [{ id: 'X1', title: 'Scoreboard', track: 'core', lessons: [lesson] }] }],
    });
    expect(searchWithFallback(small, 'scoreboardqq')).toEqual({ results: [], match: 'some' });
    expect(searchWithFallback(small, 'scoreboardq')).toMatchObject({ match: 'instead', shownFor: 'scoreboard' });
    // Two edits that do more than cut letters are still corrected.
    expect(searchWithFallback(small, 'scorbord')).toMatchObject({ match: 'instead', shownFor: 'scoreboard' });
    expect(searchWithFallback(small, 'skorebaord')).toMatchObject({ match: 'instead', shownFor: 'scoreboard' });
  });

  it('gives exactly the results of searchCurriculum when every word matches', () => {
    for (const query of ['mailbox', 'phase', 'uvm_config_db', 'axi', 'I-SV-5']) {
      expect(searchWithFallback(docs, query).results).toEqual(searchCurriculum(docs, query));
    }
  });

  it('returns nothing for nonsense and for queries that are too short', () => {
    for (const query of ['zzzz', 'qqxqz', 'zzqqxx', 'zzzz qqxqz', '', ' ', 'a', '??']) {
      expect(searchWithFallback(docs, query).results, query).toEqual([]);
    }
  });

  it('keeps the per-lesson cap and the limit when any word may match', () => {
    const { results, match } = searchWithFallback(docs, 'mailbox zzzzqqq', 50);
    expect(match).toBe('some');
    const perLesson = new Map<string, number>();
    for (const { doc } of results) perLesson.set(doc.lessonHref, (perLesson.get(doc.lessonHref) ?? 0) + 1);
    expect(Math.max(...perLesson.values())).toBeLessThanOrEqual(3);
    expect(searchWithFallback(docs, 'mailbox zzzzqqq', 5).results).toHaveLength(5);
  });

  it('reads an index written before identifiers and key terms existed', () => {
    const old: SearchIndexData = {
      version: 3,
      tiers: data.tiers.map((tier) => ({
        ...tier,
        modules: tier.modules.map((mod) => ({
          ...mod,
          lessons: mod.lessons.map(({ terms: _terms, topics: _topics, ...lesson }) => lesson),
        })),
      })),
      items: data.items,
    };
    const oldDocs = prepareSearchDocuments(old);
    expect(oldDocs).toHaveLength(docs.length);
    expect(place(searchWithFallback(oldDocs, 'mailbox').results[0].doc.href)).toBe('I-SV-5/mailboxes');
  });
});

describe('SEARCH_SYNONYMS', () => {
  it.each(Object.entries(SEARCH_SYNONYMS))('"%s" → "%s" finds something', (phrase, replacement) => {
    expect(phrase).toMatch(/^[a-z0-9_$]+( [a-z0-9_$]+){0,2}$/);
    expect(searchCurriculum(docs, replacement).length).toBeGreaterThan(0);
    // A phrase that already finds something would never be replaced. A single word may still help beside others ("driver hung").
    if (phrase.includes(' ')) expect(searchCurriculum(docs, phrase)).toHaveLength(0);
  });
});

describe('editDistance', () => {
  it('counts insertions, deletions, replacements and swapped neighbours, up to the maximum', () => {
    expect(editDistance('scoreboard', 'scoreboard', 2)).toBe(0);
    expect(editDistance('scorebord', 'scoreboard', 2)).toBe(1);
    expect(editDistance('covergruop', 'covergroup', 2)).toBe(1);
    expect(editDistance('mailbix', 'mailbox', 1)).toBe(1);
    expect(editDistance('driver', 'monitor', 2)).toBe(3);
    expect(editDistance('a', 'abcd', 2)).toBe(3);
  });
});
