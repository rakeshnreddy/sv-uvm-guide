# lesson-figures-1: hand-drawn figures 1, 4, 5, 6

Job `lesson-figures-1` on branch `figures/dynamic-structures`. File edited: `content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx` only.

## Status

| # | Gate id | Name | Status | Attempts | Gate (final line) |
| --- | --- | --- | --- | --- | --- |
| 1 | `drawing@20` | Tray, conveyor, filing cabinet | done | 1 | PASS — every required gate passed |
| 4 | `drawing@288` | Element strips for buffer[] and lens[] | done | 2 | PASS — every required gate passed |
| 5 | `drawing@360` | Ragged rows and class-handle slots | done | 2 | PASS — every required gate passed |
| 6 | `drawing@412` | Queue anatomy: two constant-time ends | done | 2 | PASS — every required gate passed |

## Line numbers

When this job started, the lesson file was 3 lines longer above visual 4 than at `7195ee2b` (the focal-declarations commit added `focus="queue"` to visual 2 and the `<g data-fig-focus>` wrapper in visual 4), so every visual from visual 2 down sat 1 or 3 lines below the line the report names, and the report's `no focal part:` lines for `drawing@360`, `drawing@412` and everything below no longer matched. Each redrawn figure here is written to a fixed number of source lines: visual 1 to 59 (was 60), visual 4 to 67 (was 69, the count at `7195ee2b`), visual 5 to 38 and visual 6 to 34 (unchanged). So after this job every visual from visual 2 down is back on its `7195ee2b` line, the line the report and the job list use, and the report's `no focal part:` lines need no change.

## The shapes this job sets (for "What the protected colours give this lesson")

Drawn in visuals 1, 4, 5 and 6; the later lesson-figures jobs can reuse them.

| Part | Drawing |
| --- | --- |
| Element cell (a value the program put there) | Indigo object: `fill-card` base, `text-fig-indigo-body fig-grad-rest` gradient body, `stroke-fig-indigo` outline 1.5, lit rim (`fig-rim-top`), blurred `fig-shadow` 3 below. Value in mono, `currentColor`. |
| Default cell (a type's default value that nothing wrote: `0` after `new[N]`, the pad of `new[N](a)` on an `int`) | Neutral glass object: same build, `fig-grad-quiet` body, `stroke-fig-generic` outline. |
| x cell | Rose object, dashed (`strokeDasharray="4 2.5"`), with a rose hatch (`stroke-fig-rose`, 2 wide, 6 apart, 45°) inside the outline and a small `fill-card` knockout behind the `x` (rose text, 600) so the letter never sits on the hatch. At rest: `fig-grad-rest`, outline 1.5. Focal: full body, outline 2.5, shadow 6 below, rose glow. The hatch pattern has its own id in each composition (`…-hatch`, `…-s-hatch`). |
| Empty dashed frame (unsized, `'{}`) | No fill, no shadow, `stroke-fig-generic` dashed 1.5; its words in the primary colour at 0.8. |
| Bound marker (end stop) | Neutral post in the primary colour at 0.72, with a cap and a foot, a rim on its left edge, a blurred shadow; the bound's text (`$:2`) under its foot. No hue: a bound has no protected meaning. |
| Discarded cell | Rose object, solid outline, rose struck-through value, set past the bound and lower than the belt; its note (`✕ …`) in rose text. |
| Key drawer | Neutral glass plate with the key centred and a handle (`stroke-fig-generic` pill) under it, in a cabinet well. |
| Container (tray, belt, cabinet, queue body, outer array) | `fig-well stroke-fig-generic`, radius 6; each panel of a figure is a well of radius 10 (phone) or 12 (column). |
| ✓ and ✕ notes | ✓ in `fill-fig-emerald-text`, ✕ in `fill-fig-rose-text`; other notes in the primary colour at 0.8. |

Every figure is drawn twice: a column composition 600 units wide (`hidden h-auto w-full sm:block`; text 12 to 14.5 units, by calculation about 12.4 to 15 px at 1280) and a phone composition 336 units wide (`block h-auto w-full sm:hidden`; text 11.5 to 12.5 units, by calculation 11.6 to 12.7 px at 390; the gate measured none under 11 px). Both copies carry the same `role="img"` and `aria-label` as before; neither has a `<title>`, so no title strip. Each copy has its own ids (`f2b-tray`, `f2b-tray-s`, and so on).

## Visual 1 · Tray, conveyor, filing cabinet · `drawing@20`

One idea: the three containers drawn where their rule bites. No focal part (three panels of equal standing); the report's `drawing@20 — no focal part:` line is what the gate reads.

What changed: the three panels are wells, stacked. Panel 1: each statement gets its own tray (an inner well) of four slots; `new[4]` holds four neutral default cells, `new[4](a)` three indigo cells carried over and one neutral pad. Panel 2: the cells sit on a belt (a band with a roller at each end), and one neutral post with cap and foot stands at the end of both belts, `$:2` under its foot; past it, row 2's old `3` lies lower than the belt, rose and struck through, with a dotted fall path (decoration). Panel 3: a cabinet well with three drawer fronts, each with its key and a handle. Cyan, amber and violet are gone from the figure: values are indigo, defaults, keys, belts and the stop are neutral, the lost item is rose, the ✓ note emerald.

Caption contract after the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "A dynamic array is a tray of numbered slots that you swap for a new tray (`new[N]`) instead of stretching it." (prose, line 18) | Each statement row has its own tray well with four slots; the two trays are separate objects. |
| "A queue is a conveyor belt, optionally with an end stop." (prose) | Panel 2: the cells stand on a belt band with a roller at each end; the post at the belt end is the stop. |
| "An associative array is a filing cabinet with a drawer only for each label you have used, kept in label order." (prose) | Panel 3: a cabinet well holding exactly three drawer fronts, `"Zed"`, `"add"`, `"bus"`, left to right, then `index order →`. |
| "the end stop holds nothing back. Whatever does not fit falls off, and after `push_front` the item that falls off is the old last one" (prose) | Row `push_front(9)`: `9, 1, 2` before the post; the old `3` past it, below the belt line, rose, struck through, `✕ old 3 drops`. |
| "Three stacked panels" (description) | Three panel wells, top to bottom, in both compositions. |
| "a = new[4] leaves 0, 0, 0, 0 with old contents gone, while a = new[4](a) leaves 1, 2, 3, 0, copied and padded" (description) | The two tray rows with those values and notes. |
| "Panel 2, conveyor with an end stop $:2 … push_front(9) shifts 1, 2, 3 right so 9, 1, 2 stay and the old 3 falls off past $:2 with a warning" (description) | One post through both belt rows with `$:2` under its foot; row 2 holds `9, 1, 2` before it and the `3` past it; `▲ overflow falls off with a warning (§7.10.5)` in the panel. |
| "Panel 3, cabinet: drawers Zed, add, bus ordered by character code, not insertion order: 'Z' (90) sorts before 'a' (97)" (description) | Drawer order and the `▲ char-code order` note beside the cabinet (column) or under it (phone). |
| "`new[N]` swaps in an empty tray while `new[N](a)` copies and pads" (caption) | The `new[4]` tray: four neutral default cells, no cell shows an old value. The `new[4](a)` tray: three indigo cells (carried over) and the pad drawn like the `new[4]` cells. |
| "the `$:2` conveyor stop discards overflow instead of blocking" (caption) | The post with `$:2`; nothing waits before it; the discarded `3` lies past it. |
| "the cabinet sorts strings by character code (not insertion order) and class handles in an arbitrary order" (caption) | Drawer order `"Zed"`, `"add"`, `"bus"`. Class handles are not drawn, as before. |
| Report, "Holds today": the `new[4]` cells and the pad drawn alike, the copied cells differently | Neutral glass (defaults) against indigo (copied values). |
| Report, "Holds today": one stop line through both rows, `$:2` under it | The post runs from above row 1's cells to below row 2's belt. |

Gate: `node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx --base 7195ee2b --url http://127.0.0.1:3210 --only 'drawing@20'`, attempt 1: PASS on G2, G5 (136 texts, min 5.70:1; 116 marks, min 4.85:1), G6 (0 under 11 px), G7, G11 to G17. Captures: `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/lesson-figures-1/v1-final/` (sheet, compare sheets, eight crops). Looked at 390 and 1440 in both themes at full size and at the 768 and 1280 crops on the sheet: every word present, no overlap, text larger than before at every width.

## Visual 4 · Element strips for buffer[] and lens[] · `drawing@288`

One idea: plain `new[N]` gives a fresh array and loses the old contents; only `new[N](buffer)` copies first, and assigning a whole array resizes the target. Focal part: the `new[3]` row, declared with `data-fig-focus="fresh-array"` on a `<g>` around its three x cells, once in each composition.

What changed: six strips in the order of the `%p` lines, the four `buffer` strips in one well and the two `lens` strips in a second. Written values are indigo element cells; every x cell is a rose object, dashed, hatched, with its `x` on a small card knockout so the letter no longer sits on the stripes. The two padded x cells rest at 40%; the three `new[3]` cells are the focal part: full rose body, 2.5 dashed outline, shadow 6 below and a rose glow. `'{}` is a hollow dashed neutral frame. The notes stay where they were (right of each strip); `✕ fresh: old gone` is rose. The hatch has its own id in each composition (`f2b-strips-hatch`, `f2b-strips-s-hatch`).

Caption contract after the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Predict: which lines print x, and what does the new[3] line print? Then open." (summary, line 275) | The `new[3]` row is the one lit part: three x cells raised and glowing. |
| "six element strips mirroring the %p lines" (description) | Six rows top to bottom in the order of the `%p` block above the figure. |
| "new[4] + writes: 0, 10, 20, 30" (description) | Four indigo cells. |
| "new[6](buffer): 0, 10, 20, 30, x, x (padded with unknown x)" (description) | Four indigo cells, two x cells at rest, `padded`. |
| "new[2](buffer): 0, 10 (truncated)" (description) | Two indigo cells, `truncated`. |
| "new[3]: x, x, x (fresh array, old data gone)" (description) | Three focal x cells, `✕ fresh: old gone` in rose. |
| "lens = {lens, 5}: 3, 1, 4, 5 (assignment resized it)" (description) | Four indigo cells, `resized (§7.6)`. |
| "lens.delete(): empty frame, size 0" (description) | A hollow dashed frame holding `'{}`, then `size 0`. |
| "Plain `new[3]` allocates three fresh 4-state slots (`x`, hatched and dashed)" (caption) | Every x cell carries the rose hatch inside a dashed rose outline; no other cell is hatched. |
| "and discards the earlier contents" (caption) | The `new[3]` row holds no indigo cell. |
| "only `new[N](buffer)` copies first (§7.5.1)" (caption) | The `new[6](buffer)` and `new[2](buffer)` rows keep `0, 10, …` as indigo cells. |
| "whole-array assignment such as `lens = {lens, 5}` resizes the target to the source (§7.6)" (caption) | The `lens={lens,5}` strip has four cells. |

Gate (`--only 'drawing@288'`): attempt 1 passed every gate; at full size the `x` letters were small and close to the hatch, so the knockout and the letter size were changed (attempt 2, also PASS: G5 124 texts, min 5.90:1; 112 marks, min 4.31:1; G17 16 views, 0 findings). Captures: `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/lesson-figures-1/v4-final/` (attempt 1 in `v4-a1/`). Looked at 390 and 1440 in both themes at full size: every word present; the `x` letters are larger than before and on a clean ground.

## Visual 5 · Ragged rows and class-handle slots · `drawing@360`

One idea: sizing the outer dimension leaves every row unsized until it is sized on its own, and `new[N]` on class handles makes null handles, not objects. No focal part (two points of equal weight); the report's `drawing@360 — no focal part:` line is what the gate reads, and it matches again because the visual is back on line 360.

What changed: the outer array is drawn as what it is, three slots `rows[0]`, `rows[1]`, `rows[2]` (neutral glass plates) in a narrow well, each with a short leader to its row. Two columns under the two statements, split by a dotted rule: under `rows = new[3];` every row is a hollow dashed frame `unsized`; under `rows[0] = new[4];` row 0 holds four neutral default cells and rows 1 and 2 stay hollow dashed frames `empty, unsized`. Below, in a second well, the three handle slots are neutral glass plates reading `null`, each with a short stub that ends in a bar (a handle that points at nothing). Cyan (row 0) and amber (the null handles) are gone: a null handle is not Z, and these zeros are defaults nothing wrote, drawn like the defaults of visual 1. On a phone the first statement is set right-aligned against the rule so the two statements do not read as one line.

Caption contract after the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "`rows = new[3];` creates three empty rows, then `rows[0] = new[4];` sizes row 0 (§7.5.1)" (prose, line 358) | Left column: three hollow dashed frames; right column: row 0 is four cells. |
| "If the elements are class handles, `new[N]` creates N `null` handles, not N objects." (prose) | Three handle slots reading `null`, each stub ending in a bar; no object is drawn. |
| "rows = new[3] creates three empty, unsized subarrays" (description) | Three hollow frames with no fill, reading `unsized`. |
| "rows[0] = new[4] gives row 0 four 0 cells while rows 1 and 2 remain empty and unsized" (description) | Right column: four `0` cells in row 0; `empty, unsized` hollow frames in rows 1 and 2. |
| "Below, new[3] on a class-handle array allocates three null handles, with no objects." (description) | The handle well sits below the rows well; `3 handles, no objects` beside the slots. |
| "Sizing the outer dimension leaves dynamic subarrays unsized until you size each row on its own (§7.5.1)" (caption) | The two columns, before and after `rows[0] = new[4];`, with only row 0 changed. |
| "sizing an array of class handles allocates handles initialized to `null`, not objects" (caption) | The `null` slots. |
| Report note: an unsized row stays a hollow frame with nothing in it, no fill | All five unsized frames are `fill="none"` with a dashed outline and no shadow. |

Gate (`--only 'drawing@360'`): attempt 1 passed every gate; at 390 the slot plates were tight around `rows[0]` and the two statements ran together, so the plates were widened and the first statement moved against the rule (attempt 2, also PASS: G5 80 texts, min 7.50:1; 84 marks, min 6.16:1). One capture of attempt 1 (390, light) failed with "Execution context was destroyed" (the page reloaded under it); it was retaken alone and passed. Captures: `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/lesson-figures-1/v5-final/`. Looked at 390 and 1440 in both themes at full size: every word present, no overlap.

## Visual 6 · Queue anatomy: two constant-time ends · `drawing@412`

One idea: a queue has two constant-time ends, the front at index 0 and the back at `$`; the middle carries no such promise. No focal part (two ends of equal standing, set against the middle); the report's `drawing@412 — no focal part:` line is what the gate reads, and it matches again because the visual is back on line 412.

What changed: the four elements are indigo cells in a queue body (a well); each end of the body has a port plate, and each end has two labelled arrows, one in (`push_front`, `push_back`) and one out (`pop_front`, `pop_back`). The two ends are mirror images, so neither leads: front block on the left, right-aligned against its port, back block on the right. `✓ O(1)` is emerald text at each end; nothing else takes emerald. Under the strip, the indices in mono; between `b` and `c` a dashed neutral tick, and under it the middle note. Cyan (cells) and amber (the tick) are gone.

Caption contract after the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Index `0` is the front and `$` stands for the last index." (prose, line 410; caption) | `front (0)` stands at the left end, `back ($)` at the right; the indices `0`, `1`, `2`, `$ (3)` sit under the cells. |
| "constant-time insertion and removal at either end" (prose) | An in-arrow and an out-arrow at each end, each next to its method name, and `✓ O(1)` under each end block. |
| "four elements a, b, c, d at indices 0, 1, 2 and $" (description) | Four cells `a` to `d`, indices under them. |
| "Left end is the front (index 0): push_front and pop_front, constant time. Right end is the back (index $): push_back and pop_back, constant time." (description) | The two mirrored end blocks with their arrows and `✓ O(1)`. |
| "Middle insert(i) moves the tail and carries no constant-time promise." (description) | The dashed tick between `b` and `c` and `middle insert(i) / delete(i): shifts tail`, in neutral, with no ✓. |
| "End operations and indexed element access are constant-time; middle `insert(i)` and `delete(i)` move the tail and carry no constant-time promise (§7.10)." (caption) | Same as the two rows above. |
| Report, "Holds today": front left, back right, the tick under the middle | Kept. |

Gate (`--only 'drawing@412'`): attempt 1 passed every gate; at 390 the arrows touched `push_front` and `push_back` and the middle tick read as a colon, so the arrows were shortened with wider gaps and the tick lengthened (attempt 2, also PASS: G5 72 texts, min 5.68:1; 68 marks, min 6.11:1). Captures: `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/lesson-figures-1/v6-final/` (attempt 1 in `v6-a1/`). Looked at 390 and 1440 in both themes at full size: every word present, no overlap.

## Self-review checklist

Rules as numbered in section 3 of `CODEX-TASK-2-2026-11-20.md`.

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 · Tray, conveyor, filing cabinet | new viewBoxes (600 × 375, 336 × 390); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; text 12 to 14.5 units in the column, 11.5 to 12.5 on a phone; G6: 0 under 11 px at 390 | ok: no legend; ✕ and ✓ notes carry their colour beside the part | contract above, every sentence true | panels and containers are wells; cells, drawers and the post are lit objects (card base, gradient body, rim, shadow) | before 10.5 units capped at 420 px (≈10.3 px at 390); now ≥ 11.6 px at 390 and ≥ 12.4 px at 1280; G5 min text 5.70:1 | ok: hand-drawn | cyan (copied), amber (stop), violet (keys) removed; indigo values, neutral defaults, keys, belt and stop, rose lost item | ok: no states | ok: no glow (no focal part) | ok: no ramp | no title strip; all 34 strings in order (G2: 0 differences) |
| 4 · Element strips for buffer[] and lens[] | new viewBoxes (600 × 276, 336 × 234); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px at 390 | ok: no legend; the ✕ note is rose beside the rose row | contract above, every sentence true; "hatched and dashed" kept on every x cell | buffer and lens strips sit in two wells; cells are lit objects; the focal row is raised (shadow 6) | before 10.5 units capped at 420 px and the `x` on the hatch; now larger, `x` on a knockout; G5 min text 5.90:1 | ok: hand-drawn | cyan (values) changed to indigo (multi-bit value); x stays rose with its hatch; `'{}` frame neutral | ok: no states | glow under the focal row only; its dashed outline measured ≥ 3:1 (G17: 0 findings) | ok: no ramp | no title strip; all 32 strings in order (G2: 0 differences) |
| 5 · Ragged rows and class-handle slots | new viewBoxes (600 × 234, 336 × 217); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px at 390 | ok: no legend, no hue | contract above, every sentence true; unsized rows stay hollow | two wells; the outer array is a well of slots; cells, slots and handles are lit objects; the unsized frames stay flat on purpose | before 10.5 units capped at 420 px; now larger at every width; G5 min text 7.50:1 | ok: hand-drawn | cyan (row 0) and amber (null handles) removed: no part here has a protected meaning, so all neutral; told apart by solid object against hollow dashed frame | ok: no states | ok: no glow (no focal part) | ok: no ramp | no title strip; all 20 strings in order (G2: 0 differences) |
| 6 · Queue anatomy: two constant-time ends | new viewBoxes (600 × 170, 336 × 135); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px at 390 | ok: no legend; `✓ O(1)` is its own label | contract above, every sentence true | the queue body is a well, the cells and the two port plates are lit objects | before 10.5 units capped at 420 px; now larger at every width; G5 min text 5.68:1 | ok: hand-drawn | cyan cells changed to indigo (multi-bit values); amber tick changed to neutral; emerald only on the ✓ text | ok: no states | ok: no glow (no focal part) | ok: no ramp | no title strip; all 18 strings in order (G2: 0 differences) |

## Shared checks

- `node scripts/check-mdx.mjs --render content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 0 errors, 0 warnings; the render smoke test passed (2 tests).
- `npx tsc --noEmit`, once, at the end: exit 0, no errors (it also saw the other jobs' files as they were then).
- Every visual of the lesson sits on the line the report names (`drawing@20`, `architecture@160`, `DynamicStructureVisualizer@208`, `drawing@288`, `drawing@360`, `drawing@412`, and every later id through `ScoreboardMatchingVisualizer@2062`), checked by reading each line after the last edit. `git diff 7195ee2b` of the lesson changes only the four figures, the `focus="queue"` line and the four one-line `data-fig-focus` attributes of the edit list; the file has the same number of lines as at `7195ee2b`.
- No interactive and no shared file was touched, so no height was measured and no other lesson was re-gated.
- The edit list's declarations are in: `focus="queue"` (visual 2), and `data-fig-focus` on visuals 9 (`outdated-ref`), 15 (`bound`), 17 (`written-entry`) and 27 (`pending`); visual 4's `fresh-array` is now on the redrawn focal row, once in each composition.
- Gate runs for the four visuals: one `--only` run per attempt, each PASS (logs not kept in the repository). Gate output JSON: `test-results/design-previews/codex/F2B_Dynamic_Structures/F2B_Dynamic_Structures.only-{1,4,5,6}.json`, overwritten by each run.

## Kit requests

None: these four figures are hand-drawn and use no kit component.

## Needs a reviewer decision

1. **Default values are drawn neutral, not indigo.** The report's table says an element that holds a value is indigo. Visual 1's contract ("the four `new[4]` cells and the pad cell are drawn alike; the three copied cells are drawn differently") needs a difference between what `new[N](a)` carried over and what the type's default filled in, so this job draws a value the program put there as an indigo cell and a default that nothing wrote (the `0`s of `new[4]`, the pad of `new[4](a)`, the `0`s of `rows[0] = new[4]`) as a neutral glass cell. The x cells of visual 4 are also defaults, but X has its own protected meaning (rose, hatch). If the reviewer wants every element indigo, visual 1 needs another cue for "carried over", and visual 5's row 0 would turn indigo.
2. **Visual 5 has no hue at all.** No part of it has a protected meaning (slots, frames, default zeros, null handles), so it is all neutral glass and is told apart by object against hollow frame. It has depth and two wells, but a reviewer may judge it too quiet; the only candidate for a hue would be the zeros, which leads back to point 1.
3. **Line numbers were held by writing each figure to a fixed number of source lines** (see "Line numbers"), so the four figures pack several elements on one source line. The lines are long but each holds one row of the drawing.
