# array-select-explorer: ArraySelectExplorer, query mode

Job `array-select-explorer` on branch `figures/dynamic-structures`. Files edited:

- `src/components/visuals/ArraySelectExplorer.tsx` (only `DimColumn`, the chip classes and `QueryLayout`, all used by
  the query mode alone; `SelectMode`, `PartMode` and the shell are unchanged)
- `tests/components/ArraySelectExplorer.test.tsx` (one test added; no expectation changed)

No lesson file, no kit file, no reserved height and no other component was changed. No lesson-file request.

## Status

| # | Gate id | Name | Status | Attempts | Gate (final line) |
| --- | --- | --- | --- | --- | --- |
| 22 | `ArraySelectExplorer@1098` | Array select explorer, query functions | done | 1 | PASS — every required gate passed |

Attempt 1 ran on the final code and passed every gate: G2 0 differences (default and revealed), G5 48 texts
(min 6.22:1), 108 marks (min 4.07:1, the 2 px cyan outline of the chosen column in light at 1440), 0 below floor,
G6 0 phone text samples under 11 px, G7 0 new literal paints (note: 17 existing palette classes on untouched lines,
see below), G11 to G17 0 findings, no kit notes, no review decisions. G14 passed with its pixel floor (5.5% of the
first drawing changed against the before crop); the gate prints no number when it passes, so I have no figure for
the change. Log: `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/array-select-explorer/gate-1.log`;
JSON: `test-results/design-previews/codex/F2B_Dynamic_Structures/F2B_Dynamic_Structures.only-22.json`.

## Visual 22 · Array select explorer, query functions · `ArraySelectExplorer@1098`

One idea (plan): pick an array and a dimension: six query functions describe that dimension and two describe the
whole array. Seen on the page: matches.

Focal part (plan): the column of the chosen dimension (a state). Declared now: the chosen `DimColumn` carries
`data-fig-focus="dimension"`, one per state. When "N (beyond the last)" is chosen no column exists for it, so no part
is lit and nothing is declared (the drawing says there is no such dimension). A unit test proves the declaration
follows the choice (`dim 1` → `dim 2` → none → `dim 2: [$] queue` on `exp_by_id`). The layout root carries
`data-fig-art` (an HTML drawing).

### What the plan said holds today, against the page

Matches what I saw: seven arrays, one dimension choice per dimension plus one beyond the last, opens on `int f [7:0]`
dimension 1 with `dim 1: [7:0] unpacked` outlined, a rose ✕ summary for dimension 2 of `exp_by_id`. The trap in the
brief ("the before crop shows the state after the reveal") does not touch this visual: the gate's art crop is the
column layout, which does not change on reveal.

### What differs from BEFORE, and why it serves the idea

- **The chosen dimension is a lit object, lifted out of the row (the focal part).** Before it was a flat box: a 1 px
  cyan border over the cyan soft fill (rule 5: an outline around a box). Now it is an opaque card base with the cyan
  body gradient (`--fig-cyan-body` from `--fig-obj-top` to `--fig-obj-bottom`, lighter at the top in both themes),
  a 2 px `border-fig-cyan` outline, the lit rim, the raised shadow (offset 7) and a soft cyan glow
  (`--fig-glow`, spread −2 px). Cyan is "selected": the reader chose this dimension number. The 2 px outline takes
  1 px of the padding (`p-[7px]`), so the column keeps its size and nothing moves.
- **The other dimensions rest.** Neutral glass on an opaque card base (the quiet gradient, no hue), the rim and a
  resting shadow (offset 3). Before they were the same glass without the card base or a shadow.
- **The elements of the chosen dimension carry its colour wherever they are drawn.** Every chip of the chosen
  dimension (indices `[7]`…`[0]`, queue elements `[0] 10`…, keys `key 5`, the packed `[31:0] 32 bits`) takes the cyan
  outline; chips of other dimensions are neutral. This makes the one existing cyan case consistent: before, only the
  queue chips under the keys of `exp_by_id` turned cyan for dimension 2 (literal `border-cyan-500`, 2.3:1 on the light
  page), while the chips of every other chosen dimension stayed neutral. Now `[0] [31:0]` under each key is cyan when
  dimension 2 is chosen (`border-fig-cyan`), and so are the chips of any chosen column.
- **Key chips are neutral.** They were `border-violet-500/60 bg-violet-500/10`: violet means design, and a key has
  no protected colour (rule 8). They are now the neutral chip, told apart from an index by their word ("key 5").
- **Chips are small objects.** Each chip has the lit rim and a 1 px shadow. The "empty" and "no keys" chips stay
  hollow and dashed with no shadow and no card face: there is no element.
- **Unchanged.** Every word, every control and what it does, the prediction form (amber is the protected meaning of a
  prediction there), the grading and the rose summary, every aria attribute (G2: 0 differences), the layout and the
  outer size (heights below).

Looked at: the capture tool, four widths, both themes, `--states all`, compared with BEFORE
(`draw/array-select-explorer/after-2/compare--ArraySelectExplorer@1098--{dark,light}.png`, sheets beside them;
`after-1` is an earlier capture before the chip rule was added). Full-size crops of the columns at 390 and 1440 in
both themes, before and after. The tool reaches only `int f [7:0]` dimension 1 (it takes the first option of each
radio group), so in the app's browser pane I also operated and looked at: `int f` dimension 2 and "3 (beyond the
last)"; `int q[$] = '{10, 20, 30}` dimension 1; `int q[$] (empty)` dimension 1; `int aa[int] (keys 5 and 9)`
dimension 1; `int aa[int] (empty)` dimension 1; `exp_by_id` dimensions 1, 2, 3 and "4 (beyond the last)";
`exp_by_id[5]` dimension 1; `exp_by_id` dimension 2 revealed (rose ✕ summary, unchanged), at 700 px dark, and
`exp_by_id` dimensions 1 and 2 at 390 light. Legibility did not go down at any width: no text changed size, weight
or colour; the chips keep their size and text; G5 min text 6.22:1.

### Caption contract

| Sentence (source) | What makes it true now |
| --- | --- |
| "The explorer below holds the five arrays from the prediction above, plus `exp_by_id` and the queue under one of its keys, `exp_by_id[5]`" (line 1096) | The `Array` control, unchanged: seven options in the same order. |
| "pick an array and a dimension number, predict all eight functions, then check." (line 1096; the frame summary says the same) | The two controls and the form, unchanged; the column of the picked dimension is the lifted cyan object (`data-fig-focus="dimension"`), its chips cyan-outlined. |
| "Does `$right` on the associative array change between keys 5 and 9 and no keys at all?" (line 1096) | `int aa[int] (keys 5 and 9)` draws `key 5` and `key 9` as neutral chips (cyan-outlined while dimension 1 is chosen), with the gap and open-ended rows as text; `int aa[int] (empty)` draws the hollow dashed `no keys` chip. |
| "What happens when you ask about dimension 2 of `exp_by_id`?" (line 1096) | The `dim 2: [$] queue` column lifts; the queue chips `[0] [31:0]`, `[1] [31:0]` under each key take the cyan outline; after the check the summary is rose with ✕ (unchanged). |
| "6 functions describe the chosen dimension; `$dimensions` and `$unpacked_dimensions` describe the whole array (§20.7)." (component) | One column, the chosen dimension, is lifted and lit; the row of all the columns is the whole array. |
| Group name "…: dimensions as nested columns, dimension 1 first" (component, aria) | Columns in the same order, dimension 1 first; unchanged. |
| Plan, "Holds today": "`dim 1: [7:0] unpacked` (outlined as the chosen one)" | Still outlined, now 2 px, and lifted. |

## Self-review checklist (section 3 rules)

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 22 · Array select explorer, query functions | ok: no position or size changed (the 2 px outline takes 1 px of padding); looked at 390, 768, 1280, 1440 both themes; G11, G12 pass; heights unchanged | ok: HTML text, no size changed; G6 none under 11 px | ok: no legend; cyan is named by the chosen radio ("dimension N") and the column's own title | caption table above; all true | chosen column: opaque base, cyan body gradient, rim, raised shadow, glow; resting columns: card base, quiet gradient, rim, resting shadow; chips: rim and 1 px shadow | ok: G5 min 6.22:1 text, 4.07:1 marks; compared with BEFORE at every width | n/a: this mode draws no kit part (`SegmentedControl` and the frame untouched) | violet key chips → neutral; literal `border-cyan-500` → `border-fig-cyan`; cyan only for the chosen dimension | chosen column lifted, 2 px, cyan, glowing; others resting; beyond the last: none lit; G15 pass | glow spread −2 px, outside the 2 px outline; G17 pass (focal outline ≥ 3:1 in every view) | n/a (no ordered scale) | ok: no word added or removed; G2 0 differences |

## Shared checks

Run once at the end, after the last change, from the worktree, one browser job at a time.

- **Other lessons:** the released Core Data Types index embeds the select and part-select modes (lines 1021, 1033,
  1134), whose code did not change. Re-gated each with `--only`:
  - `ArraySelectExplorer@1021`: PASS (0 baseline, 0 new)
  - `ArraySelectExplorer@1033`: PASS (0 baseline, 0 new)
  - `ArraySelectExplorer@1134`: PASS (0 baseline, 0 new)
  The same as before any edit (`shared-lessons.md`). Logs: `draw/array-select-explorer/shared-F2A-{1021,1033,1134}.log`;
  the gate JSONs were moved to `draw/array-select-explorer/shared-F2A-out/`. The gate wrote them into
  `test-results/design-previews/codex/F2A_Core_Data_Types/`; that folder was backed up before the runs and checked
  after them (the `review-decisions/` crops are byte-identical; the three new `only-*.json` files were moved out), so
  the other lesson's evidence is as it was.
- **Heights:** `NODE_PATH=$PWD/node_modules node scripts/measure-lazy-interactive-heights.cjs --base http://127.0.0.1:3210 --lessons T1_Foundational/F2B_Dynamic_Structures/index,T1_Foundational/F2A_Core_Data_Types/index --bands desktop,mid,phone,tablet --concurrency 1 --out test-results/design-previews/codex/F2B_Dynamic_Structures/draw/array-select-explorer/heights.json`.
  - F2B `query-functions`: desktop 1183 (reserved 1183, delta 0), mid 1183 (0), phone 1737 (0), tablet 1243 (+60), all
    the same as `before/heights.json`. No other F2B instance differs from `before/heights.json`.
  - F2A `packed-unpacked` 752/752/1108 (0/0/0), `indexed-part-select` 719/719/1043 (0/0/0), `mixed-dimensions`
    1132/1132/1398 (0/0/0). Tablet 788 (+36), 774 (+55), 1167 (+35): these modes' code did not change; the tablet
    band was already over for many instances (it was not part of the registry's bands at `7195ee2b`). The script exits
    1 for the tablet band, as before.
- **Unit tests:** `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 2 tests/components/ArraySelectExplorer.test.tsx` → 21 passed (20 existing, unchanged; 1 added).
- **tsc:** `npx tsc --noEmit -p .` → exit 0, no errors at all (run once, at the end).
- **ESLint:** `npx eslint --max-warnings 0 src/components/visuals/ArraySelectExplorer.tsx tests/components/ArraySelectExplorer.test.tsx` → clean.
- **Test expectations changed:** none.

## Kit requests

None. The query mode draws no kit part.

## Needs a reviewer decision

1. **Palette classes left in the query form.** G7 notes 17 existing palette classes on untouched lines of the file.
   In the query mode they are the prediction form (`border-amber-500/40 bg-amber-500/[0.06]`, the `bg-amber-500
   text-slate-950` button), the grade text (`text-emerald-700 dark:text-emerald-300`, `text-rose-700
   dark:text-rose-300`) and the illegal summary (`text-rose-700 dark:text-rose-300`); the rest are the shared `Notes`
   (amber), the part-select slider (`accent-cyan-500`) and the shell's unknown-preset note (rose), which the released
   Core Data Types index shows. Each keeps its protected meaning (amber
   prediction, emerald match, rose error); they are controls and feedback, not the drawing, and the brief scoped this
   job to the drawing, so I left them. Moving them to tokens would touch the released lesson's two other modes.
2. **No focal part beyond the last dimension.** With "N (beyond the last)" chosen, no column is lit and nothing is
   declared focal, because the chosen dimension does not exist. Drawing an empty slot for it would add a part with no
   words. The gate checks only the opening state, so this is recorded here.
