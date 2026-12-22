# AxiMemoryMathVisualizer (figures batch 8)

File: `src/components/visualizers/AxiMemoryMathVisualizer.tsx`. Base commit for every gate run:
`0d2a422a7783608ff53d3acfc566fb96ec3fe808`. Restyle commit: `98ead1110`.

## Idea and focal part

All three embeds are `<AxiMemoryMathVisualizer />` with no props, so the component is the same figure in each lesson
and can have only one focal part. The visual's own title is "Where does each transfer of a burst land?".

- **B-AXI-2 AXI Burst Math (`@143`).** Idea: the equations give every transfer's address and byte lanes, and only the
  first transfer of an INCR burst may be unaligned. The lesson says "write down the address of the last transfer
  (N = 4) and the byte lanes of transfer 1" and "answer its prediction question". Focal part: the transfer table
  (Address_N and lanes per transfer).
- **B-AMBA-F3 Interview Debug Clinic (`@405`).** Idea: the 4KB rule; an INCR burst from 0x0FF4 crosses 0x1000, a WRAP
  from 0x0FF8 does not. The lesson says "predict whether it is legal". The point is carried by the legality verdict
  (a state: rose error or emerald ok) and by the transfer table (the "✕ next page" row).
- **B-AXI-5 AXI Pitfalls (`@426`).** Idea: WSTRB may only be high on active lanes. The lesson says "predict which
  lanes are active ... open the strobe panel and toggle `1100`". The point is carried by the active lanes in the
  transfer table and by the WSTRB panel's verdict (a state).

Chosen focal part for all three: the transfer table, which answers the title. The two verdicts are states and keep
their hue at full strength (S3, S11); the table wins by its foreground outline. In the default state the results are
not shown yet (they sit inside the kit `PredictionPrompt`), so the focal part there is the prediction card and the
component adds no outline.

## What changed in the look

- The frame is a figure panel (`className="fig-panel"` on `VisualFrame`): the tier field behind the figure.
- The five equation results (Number_Bytes ... Bytes carried): neutral glass at rest on an opaque card base (quiet
  gradient, `border-border` hairline, lit rim, offset-3 shadow). They were `bg-background/50` with a faded border.
- Legality verdict: a state part at full strength, raised (offset 7): emerald body gradient and `border-fig-emerald`
  when legal, rose body gradient and `border-fig-rose` when illegal, on an opaque card base (it sits on the amber
  prediction card, S7). Its text is the foreground colour (S15); the ✓ / ✕ glyphs stay. Before: literal
  `emerald-500` / `rose-500` tints with `emerald-800/200`, `rose-800/200` text.
- Transfer table (focal): opaque `bg-card`, offset-7 shadow, `border-border` rim and a 2 px foreground outline just
  outside the rim (`outline-offset-0`; an outline takes no layout and sits in the prediction card's padding, S4,
  S13). Header band `bg-muted/40` as before. A row on the next 4KB page takes `bg-fig-rose-fill` and its "✕ next
  page" mark `text-fig-rose-text` (were `rose-500/10` and `rose-700/300`).
- Byte-lane cells: an active lane is cyan (1, active) through `border-fig-cyan bg-fig-cyan-fill text-fig-cyan-text`;
  an inactive lane `border-border`; a strobed inactive lane (the error) `border-fig-rose bg-fig-rose-fill
  text-fig-rose-text`. Were literal `cyan-500` and `rose-500` classes.
- "↺ wrapped" mark: `text-foreground font-semibold` (was `amber-700/300`). Amber means testbench or Z; a wrap is
  neither a role nor an error, so it rests neutral (S10); the glyph and word carry it.
- WSTRB panel (`fieldset`): a recessed, opaque tray (`bg-card` under the well tint, inset object shadow written
  `hsl(var(--fig-obj-shadow))` with no alpha, S18; `border-border`, S12). Lane toggle buttons keep their size
  (`h-10 min-w-10`), dashed border for an inactive lane, focus ring; their paint uses the lane state tokens above
  (on and active cyan, on and inactive rose), off is `border-border bg-card`. The verdict sentence is
  `text-fig-emerald-text` / `text-fig-rose-text`.
- Unchanged: the inputs, the "Show all N transfers" text button, the kit parts (VisualFrame, SegmentedControl,
  PredictionPrompt, CodeTrace: the driver view stays the dark code screen, S5, S8), every word, attribute and
  behaviour, the DOM order. The 29 literal palette classes are gone; no literal colour class was added (G7: 0).

## Proof that words and behaviour are unchanged

jsdom (Vitest), base file from `0d2a422a7` in a scratch copy rendered beside the new file; at each step every
`aria-*` value, role, title, test id, id (React ids normalised), for, name, type, tabindex, disabled, hidden, open,
value, min, max, input value and checked state, and all text compared. One configuration (no props; it is the
configuration of all three embeds). 12 seeded walks of 150 actions over every enabled button, input, radio and
summary (clicks, and typed values for the hex and number fields, including invalid ones): **1,800 states, 0
differences**; 229 of them with the WSTRB panel revealed. The check catches a change: a copy with one word changed in
a revealed sentence reported 166 differences. The scripts were scratch files, removed, not committed.

## Heights (outer height of the component, CSS px)

From the capture tool (`--states all --max-states 20`, widths 390 and 1440, both themes), the same 12 states as
BEFORE: default, assumptions open, INCR4 aligned, AxSIZE 0, FIXED, 32-bit, AXI4, 0x1000, lock in prediction, and the
three WSTRB inactive-lane toggles. All three embeds: **before = after in all 144 captures (48 per embed).**

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 1330 | 1330 | 787 | 787 |
| assumptions open | 1534 | 1534 | 895 | 895 |
| INCR4 aligned / AxSIZE 0 | 1479 | 1479 | 840 | 840 |
| FIXED / 32-bit / AXI4 / 0x1000 | 1424 | 1424 | 840 | 840 |
| lock in prediction (revealed) | 2694 | 2694 | 1628 | 1628 |
| WSTRB toggles | 2754 | 2754 | 1648 | 1648 |

The default matches the reserved heights (height 787, mobileHeight 1330). No state grew. Extra AFTER states from a
scratch Playwright script (no BEFORE pair): "Crosses 4KB" revealed 2701 (390) / 1659 (1440); "WRAP4 at 0x1008"
revealed 2732 / 1662; "WRAP of 3" revealed 1994 / 1160. In the 390 dark run of that script the first preset click
did not take, so `extra--cross--390-dark.png` shows the opening preset revealed (2716), not "Crosses 4KB"; the 390
light image shows "Crosses 4KB".

## Evidence

- `test-results/design-previews/batch-8/AxiMemoryMathVisualizer/after/<lesson>/`: 48 captures per embed, 0 errors,
  sheets and before|after compare sheets.
- `.../after/extra/`: Crosses 4KB, WRAP4 and WRAP of 3 revealed, 390 and 1440, both themes (the site's sticky header
  covers the top of the 390 shots; that is the scratch capture, not the component).
- Looked at: B-AXI-2 1440 dark and light WSTRB-toggle state (twice, round 1 and round 2), 390 dark lock-in, dark
  compare sheet; extra Crosses 4KB 1440 light, WRAP4 390 dark, the opening preset revealed 390 dark (final file).
- Rounds: round 1 drew the focal ring as `ring-inset` (hidden under the header band) and the results' rims in
  `border-fig-generic`, as bright as the focal part; round 2 moved the focal mark to an outline and the results to
  the hairline; round 3 (after the first gate run) moved the outline outside the rim and the table rim to the
  hairline (see the gate note below).

## Gate results (each from an unmodified run after the last edit)

- `AxiMemoryMathVisualizer@143` (B-AXI-2): **PASS**. G2 0 differences; G5 148 texts (min 6.16:1), 120 marks (min
  3.91:1); G6 0 phone samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings.
- `AxiMemoryMathVisualizer@405` (B-AMBA-F3): **PASS**, same numbers.
- `AxiMemoryMathVisualizer@426` (B-AXI-5): **PASS**, same numbers.
- Each run prints two REVIEW G14 notes "No drawing isolated in the default state or after the first reveal"
  (accepted under S1).
- The first @143 run failed G5: the "Why" text of row 4 at 390 measured 2.47:1 (dark) and 2.99:1 (light). That text
  runs behind the table scroller's right edge (it did so in the base, S17); the measured background was the table's
  rim, which round 2 had made `border-fig-generic`. With the rim back to `border-border` the text measures 6.16:1 or
  more. Fixed in the component, not in the gate.

## Decisions a reviewer may overturn

- One focal part, the transfer table, for all three lessons, because the embeds have no props and lesson MDX may not
  be edited. In F3 and B-AXI-5 the lesson's point is mostly in the two verdicts, which are lit as states.
- The legality verdict keeps a full-strength state body and offset-7 shadow beside the focal table (S11: the table
  wins by its foreground outline).
- "↺ wrapped" is neutral foreground, no longer amber.
- The WSTRB lane toggles are buttons but carry lane state (active / error); their paint uses the cyan and rose state
  tokens rather than a plain control look. Not filled primary buttons (S2, S14 read as applying to action buttons).
- The focal outline sits 2 px outside the table's rim, in the prediction card's padding, rather than inset, so it
  never lies over the cells that scroll behind the edge.

## Unresolved

- At 390 px the transfer table scrolls sideways and the "Why" column is mostly behind the edge, as in the base (S17).
- Kit parts in the old look (S8, kit requests, not changed here): the amber `PredictionPrompt` card and its option
  tints use literal `amber-500`, `emerald-500` and `rose-500` classes; `SegmentedControl` chips keep their own look.
- `tests/components/a11y-phase0.test.tsx` timed out once on its 'Reveal without predicting' case (18 s on a loaded
  machine); it passed on rerun (14 of 14 with a 60 s timeout). Not related to this file.
- The extra revealed states have no BEFORE pair; their heights are not compared against the base.
- Component unit tests (`tests/components/AxiMemoryMathVisualizer.test.tsx`, `tests/amba-curriculum-content.spec.ts`)
  pass unchanged; no test file was edited. `npx tsc --noEmit -p .` reported 0 errors in the whole worktree at the
  time of the run.

## Review fixes

Both review faults were the same defect: the focal transfer table had no outline on the page. Reproduced: the
project's tailwind-merge (through `cn()`) returns the focal class list without the bare `outline`, because it reads
`outline` and `outline-2` as a conflict; in Tailwind 3.4 `outline-2` sets only the width, so `outline-style` stayed
`none`. The write-up above described the outline, but it was never painted, and the legality verdict read as the
strongest part.

- Fix: the table's wrapper joins its classes with a template string instead of `cn()`, so `outline` stays; a comment
  at the class constant and at the element says why. No other class, word, attribute or behaviour changed.
- New unit test in `tests/components/AxiMemoryMathVisualizer.test.tsx`: after a reveal, the `data-fig-focus` element
  carries `outline`, `outline-2` and `outline-foreground`. 8 of 8 pass; `a11y-phase0` 14 of 14.
- On the page (scratch Playwright, Chromium, through browser-slot): computed style of `[data-fig-focus=transfer-table]`
  is `solid 2px rgb(21, 27, 40)` in light and `solid 2px rgb(234, 236, 241)` in dark, offset 0, in 8 views: B-AXI-2
  "Crosses 4KB" revealed at 1440 and 390 in both themes, B-AXI-5 WSTRB `[2]` toggled at 1440 both themes and WRAP4
  revealed at 390 light, B-AMBA-F3 WRAP4 revealed at 1440 dark. Looked at the B-AXI-2 1440 light, B-AXI-5 1440 dark
  and B-AXI-5 390 light images: the table now carries a dark (light theme) or light (dark theme) 2 px ring and is the
  strongest outline in the figure; the verdict keeps its hue border. Heights unchanged (Crosses 4KB 1659 / 2701,
  WRAP4 1662 / 2732, as before); an outline takes no layout. WebKit was not run.
- Not checked: the same `outline outline-2` through `cn()` the reviewer saw in ConstraintSolverHeatmapVisualizer and
  LogicStateDiagram (outside this component).
- Gates after the fix (base `0d2a422a7`, `--only` each embed): `@143` **PASS** (the first run stopped on a
  `page.screenshot` timeout, measurement incomplete; the retry passed), `@405` **PASS**, `@426` **PASS**. Each: G2 0
  differences; G5 148 texts (min 6.16:1), 120 marks (min 3.91:1); G6 0; G7 0; G11 to G17 0 findings; two REVIEW G14
  "No drawing isolated" notes (accepted, S1). `npx tsc --noEmit -p .`: 0 errors. eslint clean.

## Closing stage

Component commit: "Figures batch 8: AxiMemoryMathVisualizer closing fixes" (`1facce354`,
`src/components/visualizers/AxiMemoryMathVisualizer.tsx` only). The unit tests did not change; the focal table's
outline is still joined with a template string, and its test still passes.

### What was done per ruling

- **V3, the legality verdict rests (findings 4, 29, 34).** `STATE_RAISED` is gone. `VERDICT_OK` and `VERDICT_ERROR` are
  now the hue border, the hue body gradient at 0.4 of the object alphas over `bg-card`, and `AT_REST` (the offset-3
  shadow), as `TelemetryEventBusVisualizer`'s verdicts; the text stays `text-foreground`. The focal table is the one
  raised object. Computed in Chromium: border `rgb(4,139,96)` (ok) and `rgb(212,28,68)` (error) in light,
  `rgb(44,201,143)` and `rgb(245,81,109)` in dark; body alphas 0.04 to 0.09 (light) and 0.35 to 0.14 (dark).
- **V4, the WSTRB legend (finding 2).** The legend is `float-left w-full mb-2` (its words and element unchanged), so it is
  not the fieldset's rendered legend and sits inside the tray; the row after it takes `clear-both`. Measured from the
  tray's top edge: legend 13 to 33 px at 1440 (one line), 13 to 53 px at 390 (two lines); the next row starts 8 px
  below it. A scratch test page showed a floated legend in a block fieldset placed the same way in Chromium 145 and
  WebKit 26 (both 13 px from the top edge); the component itself was not captured in WebKit.

### Proof that words and behaviour are unchanged

Scratch Vitest (jsdom), the batch-head file against the new file: eight seeded walks of 60 actions (clicks on every
button, radio and summary; changes to the address and number inputs), all text and every attribute but `class`,
`style` and `data-fig-*` (ids normalised), input values, checked and disabled compared: **488 states, 0 differences**.
A head copy with one changed legend word gave 24 differences (the walks reach the revealed WSTRB tray in 24 states).
Not committed.

### Heights (outer height, CSS px, Chromium)

| State | 390 | 1440 | Reserved |
| --- | --- | --- | --- |
| default, all three embeds, both themes | 1330 | 787 | 1330 / 787 |
| revealed (INCR from 0x1003) | 2725 | 1644 | n/a |
| Crosses 4KB, revealed | 2710 | 1668 | n/a |

The revealed states are a few pixels taller than before the fix, from the legend's own band (not measured against a
BEFORE).

### Gates (each an unmodified run after the last edit)

- `AxiMemoryMathVisualizer@143` (B-AXI-2): `PASS — every required gate passed` (82 s).
- `AxiMemoryMathVisualizer@405` (B-AMBA-F3): `PASS — every required gate passed` (78 s).
- `AxiMemoryMathVisualizer@426` (B-AXI-5): `PASS — every required gate passed` (57 s).

Each: G2 0 differences; G5 148 texts (min 6.16:1), 120 marks (min 3.91:1); G6 0; G7 0; G11 to G17 0 findings. Two
REVIEW G14 "No drawing isolated…" notes per embed at 1440 (accepted, S1).

### Looked at

Captures in `test-results/design-previews/batch-8/AxiMemoryMathVisualizer/close/` (all three embeds, 390 and 1440, both
themes): default, revealed, Crosses 4KB revealed, and crops of the tray and the verdict in each. Read: B-AXI-2 revealed
1440 light, Crosses 4KB revealed 1440 dark, the tray at 390 light (the legend wraps to two lines, clear of the rim), the
error verdict at 390 dark, B-AXI-5 default 390 dark. The verdicts read as quiet state panels under the table's
foreground outline; the legend has its own band inside the tray.

### Checks

Unit tests (`AxiMemoryMathVisualizer`, `TelemetryEventBusVisualizer`, `a11y-phase0`): 28 of 28 pass. eslint
`--max-warnings 0` on the file: clean. tsc: see the Telemetry closing section (one run at the end of the job).
