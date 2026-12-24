/**
 * Other names engineers type for things the lessons call something else.
 * Lowercase words, one to three, separated by single spaces, and without the
 * stop words search ignores. searchWithFallback uses this list only when the
 * query as typed finds nothing, so an entry never changes a query that works.
 *
 * Add an entry only when the right-hand side finds the lesson that teaches it;
 * tests/search/search-recall.test.ts checks that each one finds something.
 */
export const SEARCH_SYNONYMS: Readonly<Record<string, string>> = {
  "4k": "4kb",
  "bad handle": "null handle",
  cfg: "config",
  crv: "constrained random",
  deadlocked: "deadlock",
  drv: "driver",
  fcov: "functional coverage",
  freeze: "hang",
  frozen: "hang",
  hung: "hang",
  installation: "install",
  installing: "install",
  iverilog: "icarus",
  "logic reg": "choosing logic",
  metastability: "cdc",
  "null object access": "null handle",
  "null pointer": "null handle",
  "null reference": "null handle",
  nullptr: "null handle",
  questasim: "questa",
  "race hazard": "race condition",
  "reg logic": "choosing logic",
  "register abstraction layer": "ral",
  "scoreboard mismatch": "scoreboard",
  "scoreboard mismatches": "scoreboard",
  "simulation freezes": "hang",
  "simulation stuck": "hang",
  sqr: "sequencer",
  stuck: "hang",
  "unmatched transaction": "scoreboard",
  "unmatched transactions": "scoreboard",
  vseq: "virtual sequence",
  vseqr: "virtual sequencer",
  vsqr: "virtual sequencer",
};
