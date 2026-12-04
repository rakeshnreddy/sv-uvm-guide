# lesson-figures-2: hand-drawn figures 9, 13, 15, 17

Job `lesson-figures-2` on branch `figures/dynamic-structures`. File edited: `content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx` only (plus this fragment).

## Status

| # | Gate id | Name | Status | Attempts | Gate (final line) |
| --- | --- | --- | --- | --- | --- |
| 9 | `drawing@503` | Same value, different references | done | 2 (one fix after looking, then one gate run) | PASS — every required gate passed |
| 13 | `drawing@591` | Saved index vs ref across q.insert(1, 5) | done | 2 (one fix after looking, then one gate run) | PASS — every required gate passed |
| 15 | `drawing@641` | Full bounded queue: int q[$:3] | done | 2 (one fix after looking, then one gate run) | PASS — every required gate passed |
| 17 | `drawing@813` | 32-bit address space: sparse vs contiguous | done | 2 (one fix after looking, then one gate run) | PASS — every required gate passed |

"Attempts" counts drawings: each figure was drawn, captured and looked at, changed once for what the look showed (listed per visual below), and then gated. Each gate run passed the first time.

Commits: `1a05d08e` (visual 9), `fbf370cf` (visual 13), `b1930c24` (visual 15), `dfe75854` (visual 17), then this fragment.

## Line numbers

Each figure was written to the same number of source lines it had at `7195ee2b` (visual 9: 34 lines, 13: 35, 15: 49, 17: 21), so the file still has 2138 lines and every visual sits on its `7195ee2b` line. I checked this by reading each id's line after the last edit (`drawing@20` … `ScoreboardMatchingVisualizer@2062`). The report's `drawing@591 — no focal part:` line and the lines below it still match. The report needs no line change.

## How the figures were drawn

Same shapes as lesson-figures-1 (its table "The shapes this job sets"), the same build and the same tokens. Each figure has a column composition 600 units wide (`hidden h-auto w-full sm:block`, text 12 to 14.5 units) and a phone composition 336 units wide (`block h-auto w-full sm:hidden`, text 11.5 to 12.5 units). Both copies keep the svg's `role="img"` and `aria-label` unchanged. There is no `<title>`, so there is no title strip. Each copy has its own ids (`f2b-refs`/`-s`, `f2b-insert`/`-s`, `f2b-bound`/`-s`, `f2b-addr`/`-s`). The `<figure>` lost its old frame classes (`rounded-xl border … p-3`), as lesson-figures-1's did, and sits in `glass-liquid fig-panel` > `fig-stage`. The figcaption lines are unchanged.

New in this job:

| Part | Drawing |
| --- | --- |
| A ref (a pointer to an element) | A pin: a 3-unit dot on the element's bottom edge and a 1.5 leader to its note, both `fig-generic`. The outdated ref in visual 9 is the same pin in rose, 2 wide, inside the focal group. |
| Just written (the 5 of `q.insert(1, 5)`, the 9 of `push_front(9)` and `insert(1, 9)`) | The visual language's "value just changed" ring: a `stroke-fig-cyan` ring outside the indigo cell, 2 wide in visual 13 and 1.5 wide in visual 15. It matches the ring the containers job gives the written cell in the interactives (`ring-fig-cyan`). The ▲ glyph is not drawn, because it would be a new text string. |
| Saved index vs ref (visual 13) | Saved index: a dashed `fig-generic` line straight down from index `1` in Before to the cell at index 1 in After, with a filled head. Ref: a solid `fig-generic` curve from a pin on Before's `20` to After's `20`, with a filled head. The two are told apart by dash and path. |
| Bound marker, focal (visual 15) | Visual 1's post (cap, shaft, foot) in the tier colour: a `text-fig-teal-body` gradient body with a `stroke-tier-current` outline, a rim, a 6-unit shadow, a tier glow, and `$:3` on a tier chip at its foot (`fill-card stroke-tier-current`, text `fill-tier-current`, 600). |
| Address axis, not to scale (visual 17) | A `fig-generic` axis with end ticks, broken where the two boxes sit, and a break mark `//` before `'hFFFF_FFFF`. |
| Contiguous allocation (visual 17) | A neutral glass bar the full width of its well, filled with slot ticks (`fig-fx`, foreground at 0.26). Its `✕` note sits on a card plate in the middle of the bar. |

## Visual 9 · Same value, different references · `drawing@503`

One idea: `push_back(6)` and `q = {q, 6}` leave the same value, but only the method keeps a ref to 20 valid. The assignment leaves the ref on an outdated element outside `q`. Focal part: the dashed `old 20` cell outside `q` with the ref on it. `data-fig-focus="outdated-ref"` is now on a `<g>` holding that cell, its `20` and its rose pin, once in each composition.

What changed: each statement has its own well. `q` is an inner well that holds the four indigo cells `10, 20, 30, 6`, and both rows hold the same four cells. Row 1: a neutral pin from the `20` inside `q` to the emerald note. Row 2: the ghost sits apart from the strip, outside `q`'s well. It is a rose object (full body, dashed 2.5 outline, 6-unit shadow, rose glow) with a bold rose `20`, `old 20` beside it, and a rose pin down to the rose `✕` note. Cyan (cells) and the cyan pin are gone.

Look and fix: at 390 the phone pin ran into the top of the `✕` note. I shortened it by 3 units before the gate run.

| Sentence (source) | What makes it true now |
| --- | --- |
| "The value is the same; the side effect is not." (prose, line 501) | Both rows hold the same four cells, `10, 20, 30, 6`. Only the ref differs. |
| "The methods leave references to the surviving items valid, but any assignment to the whole queue outdates every reference to its old elements" (prose) | Row 1: the pin stays on the `20` inside `q`. Row 2: the pin is on the ghost outside `q`. |
| "Starting from int q[$] = '{10, 20, 30} with a task holding a ref to element 20" (description) | The pin on `20` in each row. The task is not drawn, as before. |
| "q.push_back(6) gives '{10, 20, 30, 6} and the ref to 20 stays valid." (description) | Row 1: four cells; `ref to 20: ✓ still valid (§7.10.3)` in emerald at the end of the pin. |
| "q = {q, 6} gives the same queue value '{10, 20, 30, 6}" (description) | Row 2: the same four cells in `q`'s well. |
| "but the ref now points at an outdated ghost 20 outside q, so writes through it no longer reach q" (description) | The dashed rose `20` stands outside `q`'s well, with the rose pin on it and the `✕ ref to old 20 is outdated` note. |
| "Both statements leave `q` holding `'{10, 20, 30, 6}`." (caption) | The two strips. |
| "The method mutates `q` in place and preserves references to surviving items" (caption) | Row 1's pin lands inside `q`. |
| "whole-queue assignment replaces the queue and outdates every old reference, so writes through an old `ref` no longer reach `q`" (caption) | Row 2's pin lands on the ghost, apart from `q`, and is the focal part. |
| Report, "Holds today": a dashed cell `20` with `old 20` beside it, to the right and apart from the strip | Kept. |

Gate (`--only 'drawing@503'`), one run: PASS. G2 0 differences; G5 60 texts (min 5.69:1), 68 marks (min 4.25:1); G6 0 under 11 px; G7 0; G11 to G16 0 findings; G14 0 findings (stage with depth, one focal declaration, pixel change); G17 16 views, 0 findings. Captures: `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/lesson-figures-2/v9-final/` (first draw in `v9-a1/`).

## Visual 13 · Saved index vs ref across q.insert(1, 5) · `drawing@591`

One idea: after a middle insert a saved index names a different item, while a ref follows its element to its new index. No focal part. The report's `drawing@591 — no focal part:` line is what the gate reads, and it still matches. No `data-fig-focus` was added.

What changed: one well. Each row has its heading on the left and its strip on the right, with Before above After and the columns aligned by index. Every cell is indigo at rest with its index in mono under it. Between the rows sit two connectors from Before's `20`, side by side: the saved index, a dashed line straight down from index `1` to the cell now at index 1, and the ref, a curve from a pin on `20` to `20` at index 2. The `5` at index 1 carries the cyan "just written" ring. It is no longer amber. The `✕` note is rose and the `✓` note emerald. On a phone the headings sit above their rows, and `saved idx 1 → 20; ref → 20` sits left of the Before strip.

Look and fix: at 390 the cyan ring touched the cells beside the `5`. I widened the phone pitch from 34 to 36 and set the ring offset to 2.5 before the gate run.

| Sentence (source) | What makes it true now |
| --- | --- |
| "`q` is `'{10, 5, 20}` and `v` is `30`." (prose, line 589) | Not drawn here (the pop is not in this figure), as before. |
| "The insert moved `20` and `30` up one index." (prose) | Before: `20` at 1, `30` at 2. After: `20` at 2, `30` at 3. The indices are printed under every cell. |
| "An index you saved before the insert now points at a different item, while a `ref` to the element `20` stays valid" (prose) | The dashed line from index `1` lands on `5`. The solid ref curve lands on `20`. |
| "Before: indices 0, 1, 2 hold 10, 20, 30; saved index 1 and a ref both point at 20." (description) | The Before strip. Both connectors start at Before's `20`: the dashed one under its index `1`, the ref from the pin on its edge. `saved idx 1 → 20; ref → 20`. |
| "After: indices 0, 1, 2, 3 hold 10, 5, 20, 30." (description) | The After strip and its indices. |
| "Saved index 1 now names 5 (a different item), while the ref to element 20 follows it to index 2 and stays valid." (description) | The dashed line ends on `5`, and the ref curve ends on `20` at index 2. The notes `✕ saved idx 1 now names 5 (shifted)` and `✓ ref to 20 follows it to index 2 (§7.10.3)`. |
| "A middle `insert()` shifts every later element up one index" (caption) | `20` and `30` sit one column to the right in After. |
| "a saved integer index now names the newly inserted item" (caption) | The dashed line ends on the `5`, which carries the "just written" ring. |
| "while a `ref` follows its element to its new index" (caption) | The curve from `20` to `20`. |
| Report, "Holds today": the `5` at index 1 is drawn differently from the others; the `20` is marked in both rows | The `5` has the cyan ring. The `20` is marked by the ref pin in Before and by the ref's arrowhead in After (it is no longer a heavier outline, which would read as focal). |

Gate (`--only 'drawing@591'`), one run: PASS. G2 0 differences; G5 80 texts (min 5.64:1), 56 marks (min 4.02:1); G6 0; G7 0; G11 to G16 0 findings; G17 0 views (no focal part). Captures: `…/draw/lesson-figures-2/v13-final/` (first draw in `v13-a1/`).

## Visual 15 · Full bounded queue: int q[$:3] · `drawing@641`

One idea: whichever element ends up past index 3 after the write is discarded: the new item on `push_back`, and the old last item on `push_front` or a middle `insert`. Focal part: the bound marker `$:3`, the one line all three rows share. `data-fig-focus="bound"` is on a `<g>` holding the post (shaft, cap, foot) and its `$:3` chip, once in each composition.

What changed: each row is a conveyor, as in visual 1. Four indigo cells sit on a belt that ends at one post running through all three rows. Past the post, each row's discarded cell lies lower than the belt: rose, struck through, with a dotted fall path (`fig-fx`) and its rose `✕` note. The written `9` carries the cyan ring in rows 2 and 3. The post is visual 1's shape in the tier colour, lit and glowing, with `$:3` on a tier chip at its foot. Amber (the bound, the 9s) and cyan (the kept cells) are gone. On a phone each row's call sits above its strip.

Look and fix: in the first draw the post's cap sat on the well's top border, and the 2-unit cyan rings drew the eye as strongly as the post. Before the gate run I moved the rows 8 units down and made the rings 1.5 wide.

| Sentence (source) | What makes it true now |
| --- | --- |
| "every write to a bounded queue first behaves as if the queue were unbounded; then every element beyond index N is discarded and a warning is issued" (prose, line 639) | Each row: four cells before the post, one rose cell past it. `Never blocks; warns on each discard (§7.10.5)`. |
| "So `push_back` on a full queue loses the **new** item, but `push_front` and a middle `insert()` lose the **old last** item." (prose) | Row 1 discards `9` (`✕ new item lost`). Rows 2 and 3 discard `4` (`✕ old last lost`). |
| "Nothing blocks, and the bound counts indices: `[$:3]` holds four items." (prose) | Four kept cells left of the post in every row. Nothing waits before it. |
| "with a bound marker at index 3" (description) | The post, labelled `$:3`, stands right after the fourth cell (index 3) in all three rows. |
| "push_back(9) keeps 1, 2, 3, 4 and discards 9 past the bound (new item lost)" (description) | Row 1. |
| "push_front(9) keeps 9, 1, 2, 3 and discards 4 past the bound (old last item lost)" (description) | Row 2. The `9` at index 0 has the ring. |
| "insert(1, 9) keeps 1, 9, 2, 3 and discards 4 past the bound (old last item lost)" (description) | Row 3. The `9` at index 1 has the ring. |
| "Nothing blocks; one warning per write that discards." (description) | The last line, and one discarded cell per row. |
| "whichever element ends up past index `3` after the write … is discarded with a required warning" (caption) | The rose cells lie past the post, struck through. |
| Report, "Holds today": one vertical line through all three rows after the fourth cell, `$:3` under it; discarded values struck through; the written 9 drawn differently in rows 2 and 3 | All kept: the post, its chip at the foot, the struck values and the rings. |

Gate (`--only 'drawing@641'`), one run: PASS. G2 0 differences; G5 96 texts (min 5.42:1), 100 marks (min 3.99:1); G6 0; G7 0; G11 to G16 0 findings; G17 16 views, 0 findings (the post's outline holds 3:1 with its glow). Captures: `…/draw/lesson-figures-2/v15-final/` (first draw in `v15-a1/`).

## Visual 17 · 32-bit address space: sparse vs contiguous · `drawing@813`

One idea: an associative memory holds an entry only at the address that was written, where an array would allocate all 2^32 slots. Focal part: the one written entry, `'h1000: DEAD_BEEF`. `data-fig-focus="written-entry"` is on a `<g>` holding the entry box and its text, once in each composition.

What changed: two wells. The array: a neutral glass bar the full width of its well, filled with slot ticks, with `✕ 4 billion words allocated up front` in rose on a card plate. These slots are allocated but unwritten, so they are drawn like lesson-figures-1's default cells. The associative array: an axis from `'h0` at the left end tick to `'hFFFF_FFFF` at the right, broken by a `//` because it is not to scale. On it, the entry is the focal part: an indigo object at full strength (a 32-bit value), a 2.5 outline, a 6-unit shadow and an indigo glow, with bold mono text. `'h2000 ?` is a hollow dashed neutral box: nothing is allocated there. Both notes are emerald. Violet (the entry) and amber (the missing address) were categories and are gone. The rose dashed bar became solid neutral. The dash now belongs only to the box that holds nothing.

Look and fix: in the first draw the ticks stopped short of the label on both sides, so on a phone the bar looked mostly empty. Before the gate run I ran the ticks the full width and put the label on a card plate.

| Sentence (source) | What makes it true now |
| --- | --- |
| "Address-space comparison across 0 to 32'hFFFF_FFFF (not to scale)." (description) | The axis runs from `'h0` (left end tick) to `'hFFFF_FFFF` (right end tick). The break mark and the boxes placed near the left show it is not to scale. |
| "A fixed or dynamic array would allocate 2^32 slots up front." (description) | The bar spans its whole well and is ticked as slots end to end. `Fixed / dynamic array: 2³² slots allocated`. |
| "The associative array … allocates an entry only at the written address 32'h1000 (mem.num() is 1)" (description) | One object on the axis, `'h1000: DEAD_BEEF`, lit as the focal part. `✓ mem.num() == 1 …`. |
| "and mem_read(32'h2000) checks exists() first to return 'x without warning or allocation." (description) | `'h2000 ?` is hollow (no fill, no shadow, dashed). `✓ mem_read(32'h2000): exists() is 0 → 'x, no warning`. |
| "Only written addresses allocate entries in `mem[bit [31:0]]`" (caption) | Only the written entry is an object. Everything else on the axis is line. |
| "axis not to scale" (caption) | The `//` break and the box positions. |
| "writing `mem[32'h1000]` in Make It Work leaves `mem.num() == 1`" (caption) | One entry. The first note. |
| "Guarding `mem_read(32'h2000)` with `exists()` returns `'x` for the unwritten address without triggering a missing-key warning or allocating an entry" (caption) | The hollow `'h2000 ?` box and the second note. |
| Report, "Holds today": the `'h2000` box stays hollow | Kept: `fill="none"`, dashed. |

Gate (`--only 'drawing@813'`), one run: PASS. G2 0 differences; G5 40 texts (min 5.68:1), 24 marks (min 4.84:1); G6 0; G7 0; G11 to G16 0 findings; G17 16 views, 0 findings. Captures: `…/draw/lesson-figures-2/v17-final/` (first draw in `v17-a1/`).

## Self-review checklist

Rules as numbered in section 3 of `CODEX-TASK-2-2026-11-20.md`.

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 9 · Same value, different references | new viewBoxes (600 × 212, 336 × 212); looked at 390, 768, 1280 and 1440 in both themes; G11 and G12 pass | two compositions; text 12 to 14.5 units in the column, 11.5 to 12.5 on a phone; G6: 0 under 11 px | ok: no legend; each note is coloured like its ✓ or ✕ and sits at the end of its pin | contract above, every sentence true | rows are wells and `q` is an inner well; cells are lit objects; the ghost is raised (shadow 6) and glows | before: 10.5 units capped at 420 px (≈10.2 px at 390); now ≥ 11.5 units on a phone and ≈ 15.6 px at 1440; G5 min text 5.69:1 | ok: hand-drawn | cyan cells → indigo (multi-bit values); ghost and its ref rose (outdated); valid-ref pin neutral, its note emerald text | ok: no states | glow under the focal ghost only; its dashed outline measured ≥ 3:1 (G17: 0 findings) | ok: no ramp | no title strip; all 15 strings in order (G2: 0 differences) |
| 13 · Saved index vs ref across q.insert(1, 5) | new viewBoxes (600 × 242, 336 × 218); looked at 390, 768, 1280 and 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px | the cyan ring has no chip or label of its own (see "Needs a reviewer decision" 2); notes coloured like their glyph | contract above, every sentence true | one well; cells are lit objects with shadows | before: 10.5 units capped at 420 px; now larger at every width; G5 min text 5.64:1 | ok: hand-drawn | cyan cells → indigo; amber `5` → indigo with the cyan "just written" ring; connectors neutral, told apart by dash and path | the ring is the "just written" state and reads in both themes | ok: no glow (no focal part) | ok: no ramp | no title strip; all 20 strings in order (G2: 0 differences) |
| 15 · Full bounded queue: int q[$:3] | new viewBoxes (600 × 236, 336 × 270); looked at 390, 768, 1280 and 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px | ok: no legend; `$:3` labels the post; ✕ notes rose beside the rose cells | contract above, every sentence true | one well; belts, cells and the post are objects; the post is raised (shadow 6) and glows | before: 10.5 units capped at 420 px; now larger at every width; G5 min text 5.42:1 | ok: hand-drawn | amber bound → the tier colour on the focal post only; amber 9s → indigo with the cyan ring; cyan cells → indigo; discarded cells rose | the ring is the "just written" state, 1.5 wide so that the post leads | glow under the post; its outline holds 3:1 (G17: 0 findings) | ok: no ramp | no title strip; all 24 strings in order (G2: 0 differences) |
| 17 · 32-bit address space: sparse vs contiguous | new viewBoxes (600 × 250, 336 × 226); looked at 390, 768, 1280 and 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px | ok: no legend; ✓ and ✕ notes coloured like their glyph | contract above, every sentence true | two wells; the bar and the entry are objects; the entry is raised (shadow 6) and glows; the `'h2000` box stays flat and hollow on purpose | before: 10.5 units capped at 420 px; now larger at every width; G5 min text 5.68:1 | ok: hand-drawn | violet entry → indigo (a 32-bit value); amber `'h2000` box → neutral dashed; rose bar → neutral glass, with only its `✕` note rose | ok: no states | glow under the focal entry only; its outline holds 3:1 (G17: 0 findings) | ok: no ramp | no title strip; all 10 strings in order (G2: 0 differences) |

## Shared checks

- `node scripts/check-mdx.mjs --render content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 0 errors and 0 warnings; the render smoke test passed (2 tests).
- `npx tsc --noEmit`, once, at the end: exit 0, no errors. It also saw the other jobs' files as they were then.
- Line numbers: the file has 2138 lines, and every visual id of the report is on its line (see "Line numbers").
- No interactive and no shared file was touched, so I measured no heights and re-gated no other lesson.
- Gate output JSON: `test-results/design-previews/codex/F2B_Dynamic_Structures/F2B_Dynamic_Structures.only-{9,13,15,17}.json`. Logs: `test-results/design-previews/codex/F2B_Dynamic_Structures/logs/lesson-figures-2/` (`gate-v9-a1.log`, `gate-v13-a1.log`, `gate-v15-a2.log`, `gate-v17-a2.log`). Each figure was written by a small generator (`gen.cjs`, a copy is in that folder) so that each keeps its exact source line count; it is not in the repository.

## Kit requests

None: these four figures are hand-drawn and use no kit component.

## Needs a reviewer decision

1. **Visual 15's post is in the tier colour, while visual 1's post and the `$:N` stop in `QueueOperationLab` are neutral.** The shape is the same (cap, shaft, foot, label at the foot), as the brief asked ("the same marker as in visual 1 and the recap"). Here it is the focal part, and the plan's colour table allows the tier colour for "the one focal mark of a hand-drawn figure … if it carries its own label" (DESIGN.md section 14, rule 1); `$:3` is its label. The cost is that the teal post stands beside the cyan "just written" rings, two close hues (about 16° apart in dark mode, and both dark teal-blue in light mode). I made the rings 1.5 wide so the post leads. The alternative is a neutral post raised only by strength and shadow, with no hue and no glow. That would match visual 1 exactly but make the focal part quieter than the rose cells.
2. **The "just written" ring in hand-drawn figures (visuals 13 and 15).** The plan's table says "Value just changed: cyan ring, ▲ … Only as a state in an interactive". The brief asked for the `5` and the written `9` to read as "just written", so they carry the cyan ring. That matches the interactives, where the containers job draws `ring-fig-cyan` on the written cell. The ▲ is left out because it would add a text string. The ring has no legend chip or direct label: the row headings (`After q.insert(1, 5)`, `push_front(9)`, `insert(1, 9)`) are what name the written item.
3. **Visual 17's array bar is neutral, not rose.** Its old rose dashed outline carried no protected meaning: nothing in it is an error, an X or a mismatch. The `✕` stays rose as text. I drew the unwritten slots neutral, like lesson-figures-1's default cells, and kept indigo for the one written value. If the reviewer reads "4 billion words allocated up front" as a mismatch, the bar's outline could take rose again with no word changed.
4. **The `20` in visual 13 is no longer drawn heavier in both rows.** A heavier outline reads as focal, and the figure has no focal part. The `20` is followed instead by the ref pin on Before's `20` and the ref's arrowhead on After's `20`.
