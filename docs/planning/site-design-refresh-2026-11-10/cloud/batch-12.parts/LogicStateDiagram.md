# LogicStateDiagram (batch 12)

## Closing stage

Item F2 (an outline joined through `cn()`), four embeds: F2A index @225 and @1812, F2C flow-control @95 and @123.

- Measured before the edit (dev server, 1440, both themes, after "Reveal without predicting" on the operator tab of F2A
  @225): the truth table's current cell (`td[aria-current="true"]`) had the class list
  `border border-border/60 px-2 py-1 bg-fig-cyan-fill outline-2 -outline-offset-2 outline-fig-cyan`: tailwind-merge
  had dropped the bare `outline`. Computed outline: `none 0px`. The ring never painted.
- Fix: the ring classes sit in an exported plain-string constant `TABLE_CELL_CURRENT_OUTLINE`
  (`outline outline-2 -outline-offset-2 outline-foreground`), joined to the cell's classes by a template string, not
  through `cn()`. The ring is in the foreground colour (S11) rather than cyan over the cyan fill; it is inset 2 px, so
  it takes no layout and clears the neighbouring cells and the value chip. No word, aria value or behaviour changed.
- After the edit: computed outline `solid 2px rgb(234, 236, 241) off -2px` (dark) and `solid 2px rgb(21, 27, 40) off
  -2px` (light), at 390 and 1440.
- Unit test added in tests/components/LogicStateDiagram.test.tsx: after a reveal, the current cell's class list holds
  `outline`, `outline-2` and every class of the constant. The file's 30 tests pass; eslint clean; tsc clean.
- Words and behaviour: jsdom comparison of the batch-head file against the new file, default props and the
  vector-condition preset, 10 seeded random walks of 40 steps each: 800 states (18 with the truth table shown),
  0 differences; a planted one-word change was caught (800 differences).
- The table only appears on the operator tab after a reveal; the F2C embeds open on the control tab and never show it.

Default heights (slot, measured after the edit; reserved in lazy-mdx-interactives.ts):

| Embed | 390 | 1440 | Reserved 390 / 1440 |
| --- | --- | --- | --- |
| F2A @225 | 1469 | 953 | 1469 / 953 |
| F2A @1812 (vector-condition) | 1494 | 1049 | 1494 / 1049 |
| F2C @95 (one tab) | 1294 | 922 | 1294 / 922 |
| F2C @123 (case) | 1413 | 1029 | 1413 / 1029 |

Both themes gave the same heights.

Figure gate with `--only`, after the last edit, against the dev server:

- F2A @225: PASS (0 baseline, 0 new).
- F2A @1812: PASS (2 baseline, 0 new); G14 REVIEW "No focal part named in the released lesson records" at 1440 in both
  themes, accepted by S1.
- F2C @95: FAIL G14, 4 findings, "design declaration (missing a declared focal part or a report reason)". The same
  gate against the live site (base commit) fails the same way with 4 findings: it was there before this edit, and this
  embed never shows the edited cell. Recorded, not chased.
- F2C @123: FAIL G14, the same 4 findings; the live site fails the same way. Recorded, not chased.

Looked at (test-results/design-previews/batch-12/LogicStateDiagram/close/): the revealed operator tab and a crop of the
truth table at 390 and 1440, both themes, after the edit, beside the same crops from the live site. Before, the case
cell showed only its cyan fill; after, it carries a clear foreground ring inside its borders, the only ring in the
figure, clear of the value chip and the neighbouring cells. At 390 the table scrolls sideways inside its well as it
did at the base (S17).
