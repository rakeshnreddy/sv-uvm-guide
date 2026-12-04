# lesson-figures-3: hand-drawn figures 19, 20, 21, 23

Job `lesson-figures-3` on branch `figures/dynamic-structures`. File edited: `content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx` only (plus this fragment).

## Status

| # | Gate id | Name | Status | Attempts | Gate (final line) |
| --- | --- | --- | --- | --- | --- |
| 19 | `drawing@920` | What with (...) does to bit [7:0] a[$] | done | 2 draws, 1 gate run | PASS — every required gate passed |
| 20 | `drawing@989` | Recap picture: three containers, three rules | done | 2 draws, 1 gate run | PASS — every required gate passed |
| 21 | `drawing@1058` | Dimension order, and $high against $right | done | 2 draws, 1 gate run | PASS — every required gate passed |
| 23 | `drawing@1135` | By value and by ref: zero_first(q) | done | 2 draws, 1 gate run | PASS — every required gate passed |

"Draws" counts drawings: each figure was drawn, captured and looked at, changed once for what the look showed (listed per visual below), captured again, and then gated. Each gate run passed the first time.

Commits: `6e7e042b` (visual 19), `39bce61a` (visual 20), `e70f82fb` (visual 21), `afe1b73f` (visual 23), then this fragment.

## Line numbers

Each figure was written to the same number of source lines it had at `7195ee2b` (visual 19: 55 lines, figure to figure; visual 20: 40 lines, `<svg>` to `</svg>`; visual 21: 37; visual 23: 33). The file still has 2138 lines, and `git diff 99b9218b` of the lesson has four hunks, each with equal counts (`-917,59 +917,59`, `-986,45 +986,45`, `-1055,41 +1055,41`, `-1132,37 +1132,37`). Checked after the last edit: line 920 is visual 19's `<figure>`, 989 visual 20's `<svg>`, 1058 and 1135 the `<figure>` of visuals 21 and 23, 1098 `ArraySelectExplorer`, 1209 `DynamicStructureVisualizer`, 1238 `ArchitectureDiagram`. The report's `no focal part:` lines for `drawing@920`, `drawing@989`, `drawing@1058` and `drawing@1135` still match; the report needs no line change.

## How the figures were drawn

Same shapes as lesson-figures-1 (its table "The shapes this job sets") and lesson-figures-2, the same build and tokens: wells (`fig-well stroke-fig-generic`), indigo element cells at rest (card base, `text-fig-indigo-body fig-grad-rest` body, `stroke-fig-indigo` 1.5, rim, blurred shadow), neutral glass (`fig-grad-quiet`, `stroke-fig-generic`), the rose dashed hatched x cell with its card knockout, visual 1's neutral post, visual 1's drawers, visual 9's ref pin, the cyan "just written" ring of visuals 13 and 15 (1.5 wide). ✓ notes `fill-fig-emerald-text`, ✕ notes `fill-fig-rose-text`, other notes the primary colour at 0.8. No figure has a focal part, so nothing glows.

Visuals 19, 21 and 23 have two compositions each, as in the earlier jobs: a column composition 600 units wide (`hidden h-auto w-full sm:block`, text 12 to 14.5 units) and a phone composition 336 units wide (`block h-auto w-full sm:hidden`, text 11.5 to 12.5 units), each with its own ids (`f2b-with`/`-s`, `f2b-dims`/`-s`, `f2b-byref`/`-s`), both keeping the svg's `role="img"` and `aria-label`. The `<figure>` lost its frame classes (`rounded-xl border … p-3`) and the svg its `style` width cap; it sits in `glass-liquid fig-panel` > `fig-stage`. No `<title>`, so no title strip. The figcaption lines are unchanged.

Visual 20 is the recap picture: one composition, 320 units, inside the `VisualRecap` card (no panel of its own), with `data-recap-picture="wide"` and `className="mx-auto block h-auto w-full max-w-[360px]"` in place of `style={{ width: "100%", maxWidth: 360 }}`.

New in this job:

| Part | Drawing |
| --- | --- |
| Width gauge (visual 19, panel 3) | One solid neutral square per bit of the `with` expression's result (`currentColor` at 0.62, 4 by 5 units, 1.2 apart): 8, 1 and 32 squares. The width is read from the count and the length; the label above it says `(8b)`, `(1b)`, `(32b)`. |
| Sort-key bar (visual 19, panel 2) | Under each cell a 4-unit bar on a faint track (`fig-fx`), its length the cell's key out of 15 (3, 8, 15), in the primary colour at 0.72. The bars grow left to right, which is the sort order. |
| Filtered-out element (visual 19, panel 1) | The `15` as a hollow-bodied neutral cell (quiet glass, dashed `stroke-fig-generic`), its value struck through at 0.8. Not rose: `find` loses nothing, `a` keeps 15. |
| Numbering order (visual 21, panel 1) | A dashed neutral path with a dot under `dim 1` and `dim 2`, then back under the declaration to an arrowhead under `dim 3 (packed)`. |
| Loop ranges (visual 21, panel 2) | Two range marks under the axis, each starting at `key 5`: emerald, solid, 2 wide, with end ticks, ending at `key 9`; rose, dashed, 2 wide, with an arrowhead at the `2147483647` box. Each has its ✓ or ✕ note right under it. |
| A copy that is thrown away (visual 23) | The copy's container is a dashed rose outline (1.5, dash 5 3) in place of a well; its cells stay indigo. |

## Visual 19 · What with (...) does to bit [7:0] a[$] · `drawing@920`

One idea: the same `with` clause is a filter for a locator, a sort key for an ordering method, and both the value and the width for a reduction. No focal part (four numbered panels of equal standing); the report's `drawing@920 — no focal part:` line is what the gate reads.

What changed: four panel wells under the title. Panel 1: `a` is an inner well of three cells, `15` filtered out (hollow, dashed, struck); `→`; the result is a second, separate well holding `200` and `99`: a new queue. Panel 2: one well (`a` itself, in place) holding `99 (3)`, `200 (8)`, `15 (15)`, each with a sort-key bar. Panel 3: three cards, each with its expression, a width gauge (8, 1, 32 squares) and its result; the two wrong sums are rose cards at rest with rose results, the exact one a neutral card with an emerald result. Panel 4: the mapped array as a well of three cells and `int elements (§7.12.5)`. Cyan (kept cells), violet (sorted cells) and amber (mapped cells) are gone: all elements are indigo values. On a phone the three cards of panel 3 are rows (expression left, result right, gauge under the expression).

Look and fix: in the first draw the 1-bit gauge (an outlined 4 by 8 box) read as a `0` beside `item > 20 (1b)`, and at 390 the phone cells of panel 2 were tight round `200 (8)`. Before the gate run I made the gauges solid squares and widened the phone cells from 56 to 60 units; the phone title went from 11.5 to 12.5 units.

Caption contract after the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "One input array bit [7:0] a[$] = '{200, 15, 99} and what each with clause does to it." (description) | The title line; every panel starts from the same three values. |
| "1. Locator: a.find with (item > 20) filters 200 (yes), 15 (no), 99 (yes) and returns a new queue '{200, 99}." (description) | Panel 1: `200` and `99` are indigo cells, `15` is hollow, dashed and struck; after `→` a second well holds `200`, `99`; `new [$] (§7.12.1)`. |
| "2. Ordering: a.sort() with (item[3:0]) sorts in place by the low 4 bits (3, 8, 15), leaving '{99, 200, 15}." (description) | Panel 2: one well, `99 (3)`, `200 (8)`, `15 (15)` left to right, key bars 3, 8, 15 growing left to right; `reorders a (§7.12.2)`. |
| "3. Reduction: a.sum() without with wraps to 8-bit 58; a.sum() with (item > 20) sums 1-bit booleans and wraps 1+0+1 to 0; a.sum() with (int'(item)) sums in 32-bit int to 314;" (description) | Panel 3: `no with (8b)` with 8 squares and `58 ✕ wrap`; `item > 20 (1b)` with 1 square and `0 ✕ 1+0+1`; `int'(item) (32b)` with 32 squares and `314 ✓ exact`. |
| "a.sum() with (int'(item > 20)) counts 2." (description) | Not drawn, as before: the drawing has no text for it, and a word cannot be added (rule 12). See "Needs a reviewer decision" 1. |
| "4. Transform: a.map() with (int'(item)) returns a 32-bit array '{200, 15, 99}." (description) | Panel 4: a well of `200`, `15`, `99` and `int elements (§7.12.5)`. |
| "On the same three-byte input `'{200, 15, 99}`" (caption) | The title line. |
| "a `find`-family locator uses `with` as a Boolean filter and returns a queue" (caption) | Panel 1: one element filtered out, the others in a new well. |
| "an ordering method uses `with` as a sort key and reorders in place" (caption) | Panel 2: the key bars, and only one well (no new container). |
| "a reduction takes both the value and the bit width of its `with` expression" (caption) | Panel 3: each card carries a width (the gauge) and a value (the result). |
| "count matches with `int'(item > 20)` (giving `2`), never bare `(item > 20)`" (caption) | The bare `(item > 20)` card is rose, one square wide, `0 ✕ 1+0+1`. The `int'(item > 20)` count and its `2` are not drawn, as before. |
| Report, "Holds today": four numbered panels top to bottom; panel 1 with 15 struck through, an arrow, 200 and 99; panel 2 three cells left to right; panel 3 three boxes left to right; panel 4 three cells | Kept, in the same order; on a phone panel 3's boxes are stacked rows. |

Gate (`--only 'drawing@920'`), one run: PASS. G2 0 differences; G5 100 texts (min 5.38:1), 92 marks (min 5.02:1); G6 0 under 11 px; G7 0; G11 to G16 0 findings; G17 0 views (no focal part). Captures: `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/lesson-figures-3/v19-a2/` (first draw in `v19-a1/`). Looked at 390 and 1440 in both themes at full size and at 768 and 1280 on the sheet: every word present, no overlap.

## Visual 20 · Recap picture: three containers, three rules · `drawing@989`

One idea: one strip per container, each at its rule: copy then pad, discard past the bound, iterate in key order. No focal part (three strips of equal standing); the report's `drawing@989 — no focal part:` line is what the gate reads.

What changed: three wells, each with its heading inside, drawn with the shapes of the visuals they repeat. Strip 1 (visual 4's `new[6](buffer)` row): four indigo cells in an inner well and two x cells at rest (rose, dashed, hatched, the `x` on a card knockout), then `← padded`. Strip 2 (visual 15's row): four indigo cells on a belt, the written `9` with the cyan ring, visual 1's neutral post with `$:3` under its foot, and past it, lower than the belt, the rose struck `4` with a dotted fall path and `✕ discarded` in rose. Strip 3 (visual 1's cabinet): three drawers with handles in a cabinet well, then `index order →`. The two last lines are notes. Cyan cells, the amber bound and the violet keys are gone.

Layout: `data-recap-picture="wide"` is set, so the card's two cells sit side by side only when each gets 360 px. Measured: the picture is 316 px wide at 390 and 360 px at 768, 1280 and 1440. In the Browser pane the card stacks at 768 (card 705 px, picture centred above the rule, card 844 px tall) and at 1280 (card 625 px, 904 px tall), and the capture's 360 px at 1440 is the side-by-side cell. Before: side by side at 768 and 1280 with the picture at 319 and 279 px, its 10.5-unit text then about 9.2 px at 1280.

Look and fix: in the first draw the cap of the post touched the heading `q.push_front(9) on a full int q[$:3]`. I moved strip 2's row 4 units down and started the post 3 units above the cells instead of 6, before the gate run.

Caption contract after the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Three strips." (description) | Three wells, top to bottom. |
| "Dynamic array after new[6](mem): 0, 10, 20, 30, x, x." (description) | Strip 1: four indigo cells and two hatched x cells. |
| "Bounded queue int q[$:3] after push_front(9): 9, 1, 2, 3; the old 4 is discarded past the bound." (description) | Strip 2: `9, 1, 2, 3` on the belt before the post, `$:3` under its foot, the struck rose `4` past it with `✕ discarded`. |
| "Associative array with string keys iterates Gamma, alpha, beta in index order, never by insertion." (description) | Strip 3: drawers `"Gamma"`, `"alpha"`, `"beta"` left to right and `index order →`; the last line `Order: by index, never by insertion`. |
| "its size changes when you call new[] (destructive) or new[N](arr) (copy, then pad)" (card rule) | Strip 1: the copied values are indigo, the pad is the two x cells, `← padded`. |
| "a [$:N] bound discards whatever lands past index N, with a warning" (card rule) | Strip 2: the discarded cell lies past the post. |
| "integral and string keys iterate in key order" (card rule) | Strip 3. |
| Report, "Holds today": two x cells with a dashed outline; a vertical line with `$:3` under it; a dashed hollow cell with a struck 4 and `✕ discarded` | The x cells keep the dashed outline (and gain the hatch of visual 4). The line is the post, `$:3` under its foot. The discarded cell is now a solid-outlined rose object, as in visuals 1 and 15, still struck through. |

Gate (`--only 'drawing@989'`), one run: PASS. G2 0 differences; G5 92 texts (min 6.57:1), 104 marks (min 4.16:1); G6 0 under 11 px; G7 0; G11 to G16 0 findings. Captures: `…/draw/lesson-figures-3/v20-a2/` (first draw in `v20-a1/`). Looked at 390 and 1440 in both themes at full size, and at the whole card at 768 (light) and 1280 (dark) in the Browser pane.

## Visual 21 · Dimension order, and $high against $right · `drawing@1058`

One idea: unpacked dimensions are numbered before packed ones, and on an associative array `$high` stops at the largest key while `$right` is the largest possible index. No focal part (two numbered panels, one caption sentence each); the report's `drawing@1058 — no focal part:` line is what the gate reads.

What changed: two wells. Panel 1 follows the declaration left to right: `bit [31:0]` is an indigo object (the 32-bit element value), `exp_by_id` bold mono, `[int]` neutral glass, `[$]` a hollow dashed box (variable size); the dim labels under them; the numbering path from `dim 1` to `dim 2` and back to `dim 3 (packed)`; then the three notes, the ✕ in rose and the ✓ in emerald. Panel 2 is one axis left to right: a dot at `$left=0`, `key 5` and `key 9` as neutral objects under `$low=5` and `$high=9`, a `//` break (not to scale), the dashed `2147483647` box under `$right`. Under the axis, the two loop ranges with their notes. Amber, violet, cyan and the rose `[$]` and `2147483647` boxes are gone: none of those parts has a protected meaning. The scan's warnings on "dim" and "empty" are false alarms, as the plan says.

Look and fix: in the first draw the column's `✕` note sat on the bottom border of panel 2, and on a phone the `2147483647` box ran close to the well's right edge. I closed the two range lanes up (lane gap 40 to 36), made panel 2 four units taller and moved the phone box 4 units left, before the gate run.

Caption contract after the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Unpacked dimensions are numbered left to right before packed dimensions" (prose, line 1056) | Panel 1: the path starts under `dim 1` (`[int]`), goes to `dim 2` (`[$]`), then back to `dim 3 (packed)` under `bit [31:0]`. |
| "For `bit [31:0] exp_by_id [int][$]`, `$dimensions` is 3 … and `$unpacked_dimensions` is 2." (prose) | `$unpacked_dimensions = 2 · $dimensions = 3`. |
| "`$size(exp_by_id, 2)` is illegal, so ask the element instead with `exp_by_id[id].size()`" (prose) | The rose `✕` note and the emerald `✓` note. |
| "Panel 1: … [int] is dimension 1, [$] is dimension 2 …, and [31:0] is dimension 3." (description) | The dim labels under each box. |
| "Panel 2: For int aa[int] holding keys 5 and 9, $left is 0, $low is 5, $high is 9, and $right is 2147483647, so a loop from $low to $right runs away." (description) | The axis, left to right: `$left=0` dot, `key 5`, `key 9`, break, `2147483647` under `$right`; the rose dashed range from `key 5` ends in an arrowhead at `2147483647`, `✕ … loops to 2147483647`. |
| "Top: unpacked dimensions are numbered left to right before packed dimensions (§20.7, §20.7.1)." (caption) | Panel 1, above panel 2. |
| "Bottom: on `int aa[int]`, `$high(aa)` stops at the largest stored key (`9`) while `$right(aa)` sits at the maximum `int` (`2147483647`)." (caption) | Panel 2: the emerald range stops at `key 9` under `$high=9`; `$right` stands over the box at the far end, past the break. |
| Report, "Holds today": panel 1 above panel 2; boxes in declaration order with `[$]` dashed; one axis with `2147483647` dashed | Kept. |

Gate (`--only 'drawing@1058'`), one run: PASS. G2 0 differences; G5 80 texts (min 5.67:1), 68 marks (min 4.04:1); G6 0; G7 0; G11 to G16 0 findings. Captures: `…/draw/lesson-figures-3/v21-a2/` (first draw in `v21-a1/`). Looked at 390 and 1440 in both themes at full size.

## Visual 23 · By value and by ref: zero_first(q) · `drawing@1135`

One idea: by value the write lands in a copy that is thrown away; by ref it lands in the caller's queue. No focal part (two halves of equal standing); the report's `drawing@1135 — no focal part:` line is what the gate reads.

What changed: two wells, by value above by ref. Top: `q (caller)` in a well with `1, 2, 3` and `unchanged`; under it `a (copy)` in its own container, drawn as a dashed rose outline because it is thrown away on return, with `0` (cyan "just written" ring), `2`, `3`, and `✕ write lost on return` in rose. Bottom: one well only, `q (caller)` with `0` ringed, `2`, `3`, and `▲ write lands here` in cyan text (the ▲ and the ring are the visual language's "value just changed"); a ref pin on q's well with its leader to `a (ref) is another name for q: no copy`. Amber (the written 0) and cyan (the cells) are gone; the copy's cells are no longer hollow, because a copy holds values until it is discarded, and the whole container now says "discarded".

Look and fix: in the first draw the pin's dot sat on the corner of q's well. I moved it 8 units in along the bottom edge (6 on a phone), before the gate run.

Caption contract after the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Arrays pass to subroutines **by value** … the subroutine gets a copy" (prose, line 1104) | Top half: two containers, `q (caller)` and `a (copy)`. |
| "Writes inside the subroutine change only the copy" (prose) | The ringed `0` is in the copy; q still shows `1, 2, 3`, `unchanged`. |
| "**`ref`** passes the array itself: no copy, and writes land in the caller's array (§13.5.2)." (prose) | Bottom half: one well, the ringed `0` in q, `▲ write lands here`. |
| "By value: q stays 1, 2, 3 while the copy a becomes 0, 2, 3 and is discarded when the function returns." (description) | The copy's dashed rose container and `✕ write lost on return`. |
| "By ref: a is another name for q, so the write makes q 0, 2, 3." (description) | The pin on q's well and its note; q holds `0, 2, 3`. |
| "By value, the function writes into its own copy, which disappears when it returns." (caption) | The write's ring is inside the copy, and the copy's container is the one drawn as discarded. |
| "With ref there is only one array." (caption) | The lower half draws one well; `a` is a pin on it, not a second array. |
| Report, "Holds today": the written 0 drawn differently (heavier) in both halves; only one array in the bottom half | The written `0` carries the cyan ring in both halves (no heavier outline, which would read as focal). One array below, kept. |

Gate (`--only 'drawing@1135'`), one run: PASS. G2 0 differences; G5 72 texts (min 6.37:1), 72 marks (min 3.92:1); G6 0; G7 0; G11 to G16 0 findings. Captures: `…/draw/lesson-figures-3/v23-a2/` (first draw in `v23-a1/`). Looked at 390 and 1440 in both themes at full size.

## Self-review checklist

Rules as numbered in section 3 of `CODEX-TASK-2-2026-11-20.md`.

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 19 · What with (...) does to bit [7:0] a[$] | new viewBoxes (600 × 382, 336 × 410); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; text 12 to 14.5 units in the column, 11.5 to 12.5 on a phone; G6: 0 under 11 px | no legend: the gauges and key bars are read from the `(8b)` and `(3)` labels beside them (see "Needs a reviewer decision" 2); ✕ and ✓ results coloured like their glyph | contract above, every sentence true except the fourth sum, not drawn as before | panels and arrays are wells; cells and cards are lit objects with shadows | before: 10.5 units in 340, capped at 420 px (≈10.3 px at 390, 13 px at 1440); now ≥ 11.5 px at 390 and ≈ 15.6 px at 1440; G5 min text 5.38:1 | ok: hand-drawn | cyan, violet and amber categories removed; values indigo; filtered-out 15 neutral; wrong sums rose, exact sum neutral with emerald text | ok: no states | ok: no glow (no focal part) | ok: no ramp; key bars grow with the key in both themes (dark bar on light, light bar on dark) | no title strip; all 26 strings in order (G2: 0 differences) |
| 20 · Recap picture: three containers, three rules | new viewBox (320 × 260); `data-recap-picture="wide"`; card looked at 768 and 1280, picture at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | one composition; text 12 to 13 units in 320, ≈ 11.85 px at 390 (316 px) and 13.5 px at 360 px; G6: 0 under 11 px | ok: no legend; `✕ discarded` rose beside the rose cell | contract above, every sentence true | three wells, inner wells for the array and the cabinet; cells, drawers, belt and post are objects | before: 10.5 units, ≈ 9.2 px at 1280 (279 px picture); now ≥ 11.85 px at every width; G5 min text 6.57:1 | ok: hand-drawn (the card is kit and was not touched) | cyan cells → indigo; x cells rose hatch as visual 4; amber bound → neutral post; violet keys → neutral drawers; discarded cell rose | the cyan ring on the written 9, as in visual 15 | ok: no glow | ok: no ramp | no title strip; all 23 strings in order (G2: 0 differences) |
| 21 · Dimension order, and $high against $right | new viewBoxes (600 × 354, 336 × 332); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; text 12.5 to 13.5 units in the column, 11.5 on a phone; G6: 0 under 11 px | ok: no legend; each range has its ✓ or ✕ note under it in the same colour | contract above, every sentence true | two wells; the declaration boxes and the keys are lit objects; the variable-size `[$]` and the `2147483647` box stay hollow and flat on purpose | before: 10.5 units in 340 capped at 420 px; now larger at every width; G5 min text 5.67:1 | ok: hand-drawn | amber, violet, cyan and rose boxes removed; `bit [31:0]` indigo (32-bit value); keys and dimensions neutral; ✓ range emerald, ✕ range rose | ok: no states | ok: no glow | ok: no ramp | no title strip; all 21 strings in order (G2: 0 differences) |
| 23 · By value and by ref: zero_first(q) | new viewBoxes (600 × 236, 336 × 216); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px | ok: no legend; `▲ write lands here` is cyan like the ring it names; ✕ note rose beside the rose container | contract above, every sentence true | two wells; q's arrays are inner wells; cells are lit objects; the copy's container is a dashed outline on purpose | before: 10.5 units in 340 capped at 420 px; now larger at every width; G5 min text 6.37:1 | ok: hand-drawn | amber written 0 → indigo with the cyan ring; cyan cells → indigo; the copy's container rose (discarded); ref pin neutral | the ring is the "just written" state in both halves | ok: no glow | ok: no ramp | no title strip; all 18 strings in order (G2: 0 differences) |

## Shared checks

- `node scripts/check-mdx.mjs --render content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 0 errors, 0 warnings; the render smoke test passed (2 tests).
- `npx tsc --noEmit`, once, at the end: exit 0, no errors (it also saw the other jobs' files as they were then).
- Line numbers: the file has 2138 lines and every visual id stays on its `7195ee2b` line (see "Line numbers").
- No interactive, no component and no shared file was touched, so no height was measured and no other lesson was re-gated.
- Gate output JSON: `test-results/design-previews/codex/F2B_Dynamic_Structures/F2B_Dynamic_Structures.only-{19,20,21,23}.json`. Logs: `test-results/design-previews/codex/F2B_Dynamic_Structures/logs/lesson-figures-3/` (`gate-v19-a1.log`, `gate-v20-a1.log`, `gate-v21-a1.log`, `gate-v23-a1.log`, the capture logs, `check-mdx.log`, `tsc.log`). The figures were written by a generator, `gen3.cjs`, in that folder (built on lesson-figures-2's `gen.cjs`); `words.cjs` there compares the `<text>` strings of each composition with the figure at `7195ee2b`. Neither is in the repository.
- The card layout of visual 20 at 768 and 1280 was looked at in the desktop Browser pane, one browser job at a time; the pane was reset and closed afterwards.

## Kit requests

None: these four figures are hand-drawn and use no kit component. `VisualRecap` was not edited.

## Needs a reviewer decision

1. **Visual 19 still does not draw the fourth sum.** The description names `a.sum() with (int'(item > 20)) counts 2` and the caption says "(giving 2)", but the drawing had no text for it and a word cannot be added (rule 12). As the planner asked, nothing was added. Drawing it needs a new text string, which is a lesson-text decision.
2. **Visual 19's width gauges and sort-key bars have no key of their own.** The gauge is one square per bit, so `(1b)` is one square and `(32b)` thirty-two; the key bar's length is the key in parentheses out of 15. Both are read from the words beside them. A reviewer should check that they read without a legend.
3. **Visual 19's exact sum is a neutral card with emerald text, while the two wrong sums are rose cards.** That follows the plan's table ("A ✓ line: emerald text at most"). The rose pair draws the eye to the traps; an emerald body on the exact card would balance the panel but go past the table.
4. **Visual 20 sets `data-recap-picture="wide"`, so the recap card now stacks at 768 and 1280.** The picture is centred above the rule at 360 px, and the card is 844 px tall at 768 and 904 px at 1280. Before, the card sat side by side at those widths with the picture at 319 and 279 px (text about 9.2 px at 1280). I did not measure the card's height before. Without the attribute the 12-unit text would be about 10.5 px at 1280.
5. **Visual 20's written `9` has the cyan ring and its post is neutral.** This repeats visual 15's ring, but its post is neutral as in visual 1, because the recap has no focal part (visual 15's post is the tier colour because it is focal there). The same open question as lesson-figures-2's points 1 and 2.
6. **Visual 23's copy is drawn as a dashed rose container.** Rose means discarded or lost in this lesson's table. Here it marks the whole copy, which is thrown away on return; the cells inside stay indigo. A neutral dashed container with only the `✕` note in rose would be the quieter alternative.
7. **The column compositions leave the right part of some panels empty** (visual 19 panels 1, 2 and 4; visual 21; visual 23). The wells span the column. The content keeps the text size of the sibling figures (600 units), as visuals 1 to 17 do. Section 14 says "no empty glass beside a drawing", so a reviewer may want the column rows spread wider.
