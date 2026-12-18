## ConfigDbExplorer

Commit `85de0dc74`. File: `src/components/curriculum/interactives/ConfigDbExplorer.tsx` (only this file). Base commit
for every gate run: `ff51a6869521559c155978b386b2cc50b2cb9067`. Its kit parts (`VisualFrame`, `SegmentedControl`,
`HintLadder`, `PredictionPrompt`, `CodeTrace`) keep their own look. No test, lesson, kit, gate, exceptions or baseline
file was edited.

### Idea and focal part per embed

Both embeds are `<ConfigDbExplorer />` with no props, so the component has one configuration.

- **I-UVM-2C `index.mdx` @296.** The words before it: the explorer lists the `set()` and `get()` calls in execution
  order; "Before you click Reveal, predict the value the `get()` returns and which rule decides it". The debrief names,
  for each scenario, which `set()` wins and why. Idea: several `set()` calls compete for one `get()`, and the lookup
  returns one database entry (or none). Focal part: before the reveal, the `get()` call being predicted
  (`data-fig-focus="get-call"`); after the reveal, the database entry the `get()` returned
  (`data-fig-focus="returned-entry"`).
- **A-UVM-7 `index.mdx` @210.** The words: choose "Debug: type mismatch" and predict why `get()` misses although field
  name and path match; the debrief: "the database matches on the exact type". Idea: the same lookup, here missing on the
  type alone. Focal part: before the reveal, the `get()` call; after the reveal no entry is returned, so the focal part
  is the nearest miss, the first entry the lookup considered (`data-fig-focus="nearest-miss"`), whose rose
  "✕ type ..." chip names the cause.
- With an empty database at the moment of `get()` the `get()` call stays the focal part after the reveal. One focal
  declaration in every state (checked in the reveal captures: `get-call`, `returned-entry` or `nearest-miss`).

### What changed in the look

- **Panel.** `VisualFrame` takes `fig-panel`. No size change.
- **Focal ring.** An empty `aria-hidden` span with `data-fig-focus`, `absolute inset-0` on the part's own border
  (2.5 px `border-fig-generic`, soft shadow and glow), so it takes no layout, reaches past no column (S13) and is not on
  a button or `<figure>` (S4). In the `get()` row it is the last child, so the row's `space-y-2` margins do not move
  (a first-child ring added 8 px in round 1; fixed).
- **`get()` row.** Was sky (info, not a figure hue, S10). Now the active call, cyan: the cyan body gradient at full
  strength and raised while it is the focal part; after the reveal the body rests at 40% and the rim keeps full
  `border-fig-cyan` (at `/70` the rim measured 2.65:1 in light in the gate; full strength clears it). Its `get` chip:
  `bg-fig-cyan-fill text-fig-cyan-text`.
- **`set()` rows.** Were `bg-background/60` (see-through). Now opaque neutral glass at rest (`bg-card`, quiet gradient,
  lit rim, soft shadow, `border-border`): a `set()` call has no protected meaning. Chip text set to the foreground.
- **Database entries** (on the amber prediction card, so all opaque, S7). Returned: emerald (ok) object, full strength,
  raised, with the focal ring; "★ Returned" in `text-fig-emerald-text`. "Matches, loses": was amber (testbench/Z, no
  such meaning), now a neutral readout with foreground text. Not matching: was transparent at 80% opacity, now a
  recessed opaque well with muted text, except the nearest miss when nothing is returned, which is a readout under the
  ring.
- **Match marks.** ✓ chips `border-fig-emerald bg-fig-emerald-fill text-fig-emerald-text`; ✕ chips the rose
  equivalents, so the field, type or scope that causes a miss carries the error hue (S15). Glyphs and words kept.
- **Trace disclosure.** A recessed opaque well (was transparent); the log inside stays the dark code screen (S5).
- **Reach tree.** Opaque neutral readout at rest. Found chip: emerald fill and text. "— get returns 0": dashed
  `border-fig-slate` (logic 0), was literal `slate-400`.
- **Kept.** All buttons (`↑ ↓ ✕`, "+ Add set()") keep their secondary look, class constant and size (S2, S9); the
  inputs and selects keep theirs. All 21 literal palette classes (sky, emerald, rose, amber, slate) removed, none added.
- No word, aria value, role, title, test id, form value, border width, padding or element order changed. Added
  elements: the `FocalRing` span (one at a time). The `get()` row and each entry `li` took `relative`.

### Proof (words and behaviour)

In jsdom (scratch, not committed): the base file (`git show ff51a686:src/components/curriculum/interactives/ConfigDbExplorer.tsx`
into the git-ignored `test-results/proof-configdb/`) and the new file rendered side by side. Compared after every
action: every element's own text, every attribute except `class`, `style` and `data-fig-*` (React `useId` values
mapped in order of first appearance), input value, checked and disabled state, and the whole text. The `FocalRing`
span is skipped (the check fails if it ever holds text or children or is not `aria-hidden`).

- Eight seeded walks of 150 actions over every enabled control (scenario radios, prediction options, lock in, reveal,
  hints, the trace and assumptions disclosures, every select with a random option, every text field with a value from a
  list of field names, scopes and values, the move, remove and add buttons): **1,200 steps, 515 distinct states,
  43 steps in a revealed state, 0 differences.**
- A scripted walk: each of the 8 scenarios, each prediction option locked in, the trace opened, then reveal without
  predicting and the hint: **108 steps, 0 differences.**
- The check catches a change: with one character added to the base tree's snapshot at step 5, all 8 walks reported it.
- Run again after the last edit: same counts, 0 differences.

Unit tests `tests/components/ConfigDbExplorer.test.tsx`, `tests/components/InteractiveSlot.test.tsx` and
`tests/components/a11y-phase0.test.tsx`: 46 of 46 pass, unchanged. `eslint --max-warnings 0` on the file: clean.
`npx tsc --noEmit -p .`: 0 errors (run twice: the first run reported only my scratch proof test, which I then moved
out of the tree).

### Heights

Reserved: height and midHeight 1404, tabletHeight 1551, mobileHeight 2293. Measured with `scripts/figure-capture.cjs`
(`--states all --max-states 14`, 390 and 1440, both themes) against the BEFORE captures.

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 2293 | 2293 | 1404 | 1404 |
| "Assumptions and limits" open | 2593 | 2593 | 1576 | 1576 |
| "Test vs env (build)" | 2593 | 2593 | 1576 | 1576 |
| tb_top (cntxt null) chosen | 2547 | 2547 | 1576 | 1576 |
| uvm_test_top (this) | 2593 | 2593 | 1576 | 1576 |
| env (this) / agt0 (this) / build_phase / int | 2545 | 2545 | 1622 | 1622 |
| run_phase | 2617 | 2617 | 1622 | 1622 |
| bit [31:0] / apb_config | 2569 | 2569 | 1622 | 1622 |
| uvm_active_passive_enum | 2585 | 2585 | 1638 | 1638 |
| virtual apb_if / virtual apb_if.drv_mp | 2585 | 2585 | 1622 | 1622 |

@296: 56 of 56 captures that have a BEFORE are equal to the pixel, both themes (the four 1440 light states with no
BEFORE equal their 1440 dark BEFORE). @210: every capture equal to its BEFORE where one exists (390) and to the @296
BEFORE of the same state at 1440. Round 1 was 8 px taller everywhere (ring as first child of a `space-y` row, and two
chip borders I had added): fixed, recaptured.

Revealed states (scratch Playwright, after only; the capture tool's states never lock in a prediction): Test vs env
locked in on "= 20" 3189 / 2030; Debug: type mismatch locked in with the trace open 2658 / 1779; Set after get revealed
2921 / 1884; How far does * reach? revealed 2569 / 1565 (390 / 1440, both themes equal). No class that sets a size
changed; no operated state grew.

### Gate result per embed

From unmodified runs after the last edit:

- **ConfigDbExplorer@296:** PASS, every required gate (G2, G5 min marks 3.39:1, G6, G7, G11 to G17). G14 REVIEW
  notes "No drawing isolated in the default state or after the first reveal" (1440 dark and light), accepted under S1.
- **ConfigDbExplorer@210:** PASS, same gates and the same two G14 REVIEW notes.
- Before the last edit G5 failed on both embeds: the resting `get()` rim at `border-fig-cyan/70` measured 2.65:1 in
  light. That was my restyle; fixed by keeping the full cyan rim.

### Evidence

`test-results/design-previews/batch-9/ConfigDbExplorer/after/` (not committed): `ConfigDbExplorer-296/` and
`ConfigDbExplorer-210/` (all states, sheets and before|after compare sheets) and `revealed/` (the revealed states,
`heights.json`). Looked at: the @296 dark compare sheet (round 1), 1440 light default, 390 dark Test vs env locked in
(lower half), 1440 light type mismatch locked in with the trace, 1440 dark How far does * reach? revealed (lower half),
and the gate's 1440 light revealed image after the last edit. The `after/` captures were taken with the `/70` cyan rim;
the last edit changed only that rim's alpha (seen in the gate image). The revealed images of a visual taller than the
window show the site's sticky header painted over part of it: the screenshot method, not the component.

### Decisions a reviewer may overturn

- The `get()` call is cyan (active), not amber (testbench), although a testbench component makes it; cyan marks it as
  the call under question, and every part being testbench would leave amber meaning nothing here. `set()` rows are
  neutral for the same reason.
- When `get()` returns 0, the focal part is the nearest miss (the first entry in the list's own order), not the whole
  list. With an empty database the `get()` call stays focal.
- In "How far does * reach?" the reach tree arguably carries the point; the focal part stays the returned entry, so the
  focal rule is the same in every scenario. The reach tree's emerald chips are chips, not raised objects.
- "+ Add set()" keeps the secondary button look, not the filled `bg-primary` action look (S14): it is a minor editor
  action beside the icon buttons, and the primary look would compete with Lock in prediction. Its class constant is
  shared with the icon buttons and read by the a11y test.

### Kit requests

- `PredictionPrompt`: "Lock in prediction" is `bg-amber-500 ... text-slate-950` (literal palette, seen in the reveal
  script's locator log).
- `CodeTrace`: its active line is a cyan band on the code screen; kept as is.

### Unresolved

- The `after/` capture folders predate the final rim alpha edit (no size change); no third capture round was run.
- BEFORE captures for @210 at 1440 and for @296 1440 light s11 to s14 were never taken; those rows are compared with
  the matching @296 or dark BEFORE instead.

### Review fixes

- **Fault (art): the get() card's focal ring sat 8 px below the card's top edge** in the default state of both embeds.
  Cause: `FocalRing` (`absolute inset-0`) was the last child of the row's `space-y-2`, so space-y gave the ring itself
  `margin-top: 0.5rem`, which moves an absolutely placed inset-0 box down. Fix: the row's two parts (the call line and
  the field grid) now sit in their own `space-y-2` wrapper, and the ring is a sibling of that wrapper, so no margin
  reaches it. Nothing else changed: same words, controls, classes on the parts, and the same outer height (the 1440 dark
  and 390 light default images are 2810 and 4588 device px tall before and after). The entry cards' rings were already
  outside a space-y parent and are unchanged.
- Looked at: fresh default captures of @296 and @210 at 390 and 1440 in both themes (`fix/` beside `after/`). The ring
  now lies on the cyan border on all four sides, and the `if (!uvm_config_db` line no longer touches it.
- Checks: `tests/components/ConfigDbExplorer.test.tsx` and `tests/components/a11y-phase0.test.tsx` pass (19 tests),
  eslint clean, tsc clean. Gate with `--only` against `ff51a6869521559c155978b386b2cc50b2cb9067`: @296 PASS and @210 PASS
  (G2, G5 min marks 3.39:1, G6, G7, G11 to G17), each with the two accepted G14 REVIEW notes ("No drawing isolated").
