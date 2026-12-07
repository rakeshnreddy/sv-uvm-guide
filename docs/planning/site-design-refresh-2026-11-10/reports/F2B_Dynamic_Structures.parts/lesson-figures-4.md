# lesson-figures-4: hand-drawn figures 27, 28, 29

Job `lesson-figures-4` on branch `figures/dynamic-structures`. File edited: `content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx` only (plus this fragment). This was the last job on the lesson file.

## Status

| # | Gate id | Name | Status | Attempts | Gate (final line) |
| --- | --- | --- | --- | --- | --- |
| 27 | `drawing@1382` | exp_by_id after the requests and after the responses | done | 1 gate run (one small change after the first look) | PASS — every required gate passed |
| 28 | `drawing@1478` | Narrow traversal variable and narrow key type | done | 1 gate run (phone bars redrawn after the first look) | PASS — every required gate passed |
| 29 | `drawing@1831` | One-glance recall: dynamic structures | done | 1 gate run (one fix after the first look) | PASS — every required gate passed |

Each figure was drawn, captured at four widths in both themes and looked at, changed once for what the look showed (listed per visual), and then gated. Each gate run passed the first time. After each gate run the gated state was captured again (`v27-final`, `v28-final`, `v29-final`).

Commits: `cddbc7de` (visual 27), `8a0aa55b` (visual 28), `1a9b6feb` (visual 29), then this fragment.

## Line numbers

Each figure was written to the number of source lines it had before (visual 27: 35 lines, 1382 to 1416; visual 28: 24 lines, 1478 to 1501; visual 29: 60 lines, 1831 to 1890). The file still has 2138 lines, and each commit's diff of the lesson is one hunk with equal counts (`-1382,33 +1382,33`, `-1478,22 +1478,22`, `-1831,58 +1831,58`).

Checked after the last edit, against the report's "Focal declarations": all 13 `no focal part:` lines name the line the visual sits on now (`drawing@20`, `@360`, `@412`, `@591`, `@920`, `@989`, `@1058`, `@1135`, `architecture@1238`, `drawing@1478`, `drawing@1831`, `PacketSorterGame@1912`, `ScoreboardMatchingVisualizer@2062`), so the report needs no line change for them. The capture tool's `--list` gives the same ids for every visual but one: visual 2 is now `ArchitectureDiagram@159` (its opening tag moved up one line in an earlier commit; it has `focus="queue"`, so it needs no `no focal part:` line). The report's inventory and job list still call it `architecture@160`. This job did not touch it.

## How the figures were drawn

Same build and tokens as lesson-figures-1 (its table "The shapes this job sets"): panel wells (`fig-well stroke-fig-generic`), lit objects (card base, body gradient, role outline, rim, one blurred shadow pass), indigo value cells, the rose dashed hatched x cell with its card knockout, visual 1's neutral post and drawers. ✓ notes `fill-fig-emerald-text`, ✕ notes `fill-fig-rose-text`, other notes the primary colour at 0.8.

Each figure has two compositions: a column composition 600 units wide (`hidden h-auto w-full sm:block`) and a phone composition 336 units wide (`block h-auto w-full sm:hidden`), each with its own ids (`f2b-expid`/`-s`, `f2b-narrow`/`-s`, `f2b-recall`/`-s`). Both copies keep the svg's `role="img"` and `aria-label` unchanged. None has a `<title>`, so none has a title strip. The `<figure>` lost its frame classes (`rounded-xl border … p-3`) and the svg its `style` width cap; it sits in `glass-liquid fig-panel` > `fig-stage`. The figcaption lines are unchanged.

Text sizes. The old figures were 340 units wide and capped at 420 px, so at 1280 their 10.5-unit text was about 13.0 px and their 11-unit text about 13.6 px; at 390 the 10.5-unit text was about 10.2 px. The column compositions here use 13.5 units for body text and 14 to 14.5 for headings (about 14 to 15 px at 1280, more at 768 and 1440), and the cell values 12.5 to 13.5. The phone compositions use 11.5 to 12.5 units (11.6 px or more at 390; the gate measured none under 11 px).

New in this job:

| Part | Drawing |
| --- | --- |
| Expected item in `exp_by_id` (visual 27) | A teal object: card base, `text-fig-teal-body fig-grad-rest` body, `stroke-fig-teal` 1.5 dashed `4 2.5`, rim, shadow 3; the value in mono, `fill-fig-teal-text`. This is the visual language's "expected: teal outline, dashed", the same as the tracker's EXP chips beside it (`comparisonStyles.expected`). |
| Focal expected item (visual 27, the last `C1`) | The same cell at full body, outline 2.5 (still dashed), value at 600, shadow 6, a teal glow under it. `data-fig-focus="pending"` is on its body rect. |
| Key of `exp_by_id` (visual 27) | Visual 1's drawer (neutral glass plate, key centred, handle under it) in a cabinet well. Each drawer holds its queue: a short structural line (`stroke-fig-generic` 1.25) to a queue well (radius 6) that hugs its items, so every queue's front item sits in one column. |
| Deleted key (visual 27) | A hollow dashed neutral frame where the drawer was (`stroke-fig-generic` 1.5, dash `4 2.5`, no fill, no shadow, no handle), its `id N` struck through, and no queue. |
| Key order (visual 27) | A neutral rail (`fig-fx`) with a dot on each key row and an arrowhead after the last, beside `keys in key order: 1, 2, 3`. A small neutral pointer (`fig-fx`) under `front: pop_front() takes this one` points at `A1`. |
| A 32-bit value cut to a byte (visual 28) | The source word drawn to scale: 24 bit widths for the upper bits, 8 for the low byte, 4 units apart. Upper bits: a rose object at rest with a dashed outline (`5 3`). Low byte: an indigo object at rest, solid outline. Column: the labels inside each field and a bit ruler under the word (`fig-fx`, a tick per bit, longer at each byte boundary). Phone: the low byte is 77 units wide, too narrow for its labels at 11.5 units, so the labels sit under the word (upper bits left-aligned, low byte right-aligned) and the word carries its 32 bit cells inside (`fig-fx`, byte boundaries stronger). |
| Anchor row (visual 29) | One well per anchor (radius 10 in the column, 8 on a phone), all six the same strength. Rows 1 to 3: the code on the left in mono 600, its picture beside it, the rule on the line below. Rows 4 to 6: two text lines. |

## Visual 27 · exp_by_id after the requests and after the responses · `drawing@1382`

One idea: the keys left in `exp_by_id` are exactly the IDs still waiting, because a key is deleted when its queue empties. Focal part: key 3's `C1`, still pending at the end. `data-fig-focus="pending"` is on the body rect of that cell, once in each composition.

What changed: two panel wells, step 4 above and step 7 below, as the trace table runs. In each, `exp_by_id` is a cabinet well with three key rows, `id 1`, `id 2`, `id 3` top to bottom. Step 4: each key is a drawer joined to its queue well; `A1` then `A2`, `B1`, `C1` are teal dashed expected items. Step 7: keys 1 and 2 are hollow dashed frames, struck through, with no queue, and their notes in rose (`✕ …`) and emerald (`✓ …`); key 3 is still a drawer with its queue, and its `C1` is the one lit, raised, glowing part, with `▲ still pending at end: a failure` in rose. Violet (keys), cyan (items) and amber (the last `C1`) are gone: keys are neutral, queued items are expected (teal), and the deleted keys' frames are neutral (see "Needs a reviewer decision", 1).

Look and fix: in the first capture the rail's arrowhead sat on the third dot. I moved it 3 units lower before the gate run.

| Sentence (source) | What makes it true now |
| --- | --- |
| "exp_by_id after the four requests: key 1 holds A1 then A2, key 2 holds B1, key 3 holds C1." (description) | Top panel: three drawers top to bottom; key 1's queue well holds `A1` then `A2` left to right; key 2's holds `B1`; key 3's holds `C1`. |
| "After the three responses: keys 1 and 2 were deleted when their queues emptied" (description) | Bottom panel: `id 1` and `id 2` are hollow dashed frames, struck through, with no queue; their notes say `delete(1)` and `delete(2)`. |
| "and key 3 still holds C1, pending at the end of the test." (description) | Bottom panel: `id 3` is still a drawer, its queue holds `C1`, which is the focal part (full teal body, 2.5 dashed outline, raised, glow), with `▲ still pending at end: a failure` beside it. |
| "The keys left in exp_by_id are exactly the IDs still waiting for a response" (caption) | In the bottom panel only `id 3` is a solid drawer with a queue, and its queue holds the one pending item. |
| "because a key is deleted when its queue empties." (caption) | Rows 1 and 2 of the bottom panel: no queue, the key a hollow frame, the note naming the delete. |
| "The trace table above walks every step." (caption) | The panels follow the table: step 4 above step 7, with the table's step numbers in their headings, and the keys on the same rows in both. |
| In the drawing: `front: pop_front() takes this one` | Over the front column (every queue's first item sits in it), with a pointer at `A1`. |
| In the drawing: `keys in key order: 1, 2, 3` | Beside the rail that runs down the three key rows. |
| Report, "Holds today": two halves split by a rule; top step 4, bottom step 7 | Two panel wells, step 4 above. |
| Report, "Holds today": `id 1` and `id 2` dashed hollow boxes with the text struck through | Kept (now neutral, not rose). |
| Report, "Holds today": key 3's `C1` drawn differently and heavier | It is the focal part: full body, heavier outline, raised, glow. |
| Brief: the items in `exp_by_id` are expected values (the tracker draws them teal and dashed) | Every queued item is a teal dashed object. |

Gate: `node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx --base 7195ee2b --url http://127.0.0.1:3210 --only 'drawing@1382'`, one run: PASS. G2 0 differences; G5 72 texts (min 5.69:1), 108 marks (min 4.28:1), 0 below floor; G6 0 phone text samples under 11 px; G7 0; G11 to G16 0 findings; G14 0 findings; G17 16 views, 0 findings. Log: `test-results/design-previews/codex/F2B_Dynamic_Structures/logs/lesson-figures-4/gate-v27-a1.log`. Captures: `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/lesson-figures-4/v27-final/` (first draw in `v27-a1/`). Looked at 390 and 1440 in both themes at full size and at 768 and 1280 on the compare sheets: every word present, text larger than before at every width, no overlap. In light mode the focal `C1` stands out less than in dark (its full body is a pale teal and the glow is faint); it is still the only raised, heavier, glowing part.

## Visual 28 · Narrow traversal variable and narrow key type · `drawing@1478`

One idea: a narrower integral type keeps only the low byte: the upper 24 bits are dropped, for a traversal variable and for a key alike. No focal part (two strips of equal standing); the report's `drawing@1478 — no focal part:` line is what the gate reads, and it matches.

What changed: one panel well per strip. Each strip draws its 32-bit source to scale: the upper 24 bits a rose dashed object on the left, the kept low byte an indigo object on the right, one bit the same width in both. Column: the labels inside each field, a bit ruler under the word. Phone: the 32 bit cells inside the word and the labels under it. Both strips are drawn alike. The amber (strip 1) and violet (strip 2) kept boxes are gone: they marked a category, and both kept bytes are multi-bit values (indigo). The ✕ notes are rose.

Look and fix: on a phone the first draw had empty bars with a ruler under them, and in light mode the bars read as empty input fields. I drew the bit cells inside the bars and dropped the phone ruler before the gate run.

| Sentence (source) | What makes it true now |
| --- | --- |
| "Two bit-truncation strips." (description) | Two panel wells, top and bottom, drawn alike. |
| "Top: string aa[int] with key 1000 (32'h0000_03E8) traversed using byte ix; aa.first(ix) returns -1" (description) | Top strip: heading, `key 1000 = 32'h0000_03E8 → byte ix`, and the rose note `✕ first(ix) returns -1; %0d prints -24`. |
| "drops upper 24 bits 24'h000003" (description) | The left field, 24 bit widths, rose and dashed, labelled `24'h000003` over `dropped`. |
| "and truncates to the low 8 bits 1110_1000 (8'hE8, 232 unsigned, -24 as signed byte, §7.9.8)" (description) | The right field, 8 bit widths, indigo, labelled `ix = 8'b1110_1000` over `8'hE8 (232 / -24)`. |
| "Bottom: int aa[byte] indexed with aa[300] = 1; 300 (32'h0000_012C) drops upper 24 bits 24'h000001 and casts to byte key 0010_1100 (8'h2C = 44)" (description) | Bottom strip, the same drawing with its own labels. |
| "so aa[300] and aa[44] alias key 44 (§7.8.4)" (description) | The rose note `✕ aa[300] and aa[44] alias key 44`. |
| "Compare the dropped upper 24 bits (`24'h000003` and `24'h000001`) against the kept low byte" (caption) | In both strips the dropped bits are the wide dashed field on the left and the kept byte the solid field on the right, at the same bit scale, so the 24:8 split can be compared directly. |
| "in the first two bullets below" (caption) | The figure still sits right above the bullet list. |
| "Match the traversal variable and key expression width to the declared index type." (caption) | No drawing claim; the scale shows how much a byte leaves out. |
| Report, "Holds today": dropped part the left box, dashed; kept low byte the right box | Kept. |
| Report note: the 24 dropped bits were drawn narrower than the 8 kept bits, with no scale claimed | Now drawn to scale (24:8). No word claims a scale, so this adds no claim the words do not make; the widths now agree with the numbers. |

Gate (`--only 'drawing@1478'`), one run: PASS. G2 0 differences; G5 56 texts (min 6.36:1), 24 marks (min 4.82:1); G6 0 under 11 px; G7 0; G11 to G16 0 findings; G14 0 findings; G17 0 views (nothing glows). Log: `…/logs/lesson-figures-4/gate-v28-a1.log`. Captures: `…/draw/lesson-figures-4/v28-final/` (first draw in `v28-a1/`, the phone fix in `v28-a2-390/`). Looked at 390 and 1440 in both themes at full size and at 768 and 1280 on the compare sheets: every word present, no overlap, text larger than before at every width.

## Visual 29 · One-glance recall: dynamic structures · `drawing@1831`

One idea: six anchors to check yourself against after the quiz, one per rule of the lesson. No focal part (six anchors of equal standing); the report's `drawing@1831 — no focal part:` line is what the gate reads, and it matches.

What changed: six anchor wells in the caption's order, all the same strength, nothing glows. Rows 1 to 3 repeat the shapes of visuals 4, 15 and 20: row 1 three rose dashed hatched x cells, `vs`, indigo `10` and `20`, one x cell; row 2 indigo `9, 1, 2`, visual 1's neutral post with `$:2` beside it, and the old `3` past it as a rose cell, struck through; row 3 three drawers `"Gamma"`, `"alpha"`, `"beta"` in index order, then `→ key`. Rows 4 to 6 keep their two lines. The cyan value cells, the amber bound line and the violet key cells are gone. The smallest text was 10 and 9.5 units in a 340-unit drawing (about 12.4 and 11.7 px at 1280, 9.8 and 9.3 px at 390); it is now 13 units in the column (about 13.5 px at 1280) and 11.5 on a phone (11.6 px at 390).

Look and fix: in the first draw the column post's foot touched the rule line under it, the phone post did the same, the phone drawers sat against `int aa[string]`, and `"Gamma"` filled its drawer edge to edge. I shortened both posts, moved the rule lines of rows 1 and 2 down, moved the phone drawers right, widened the drawers, and made the column cells larger (34 by 28) so the pictures use more of the row. Then the gate ran.

| Sentence (source) | What makes it true now |
| --- | --- |
| "One-glance visual summary of the six core rules in this lesson" (description) | Six anchor wells under the heading. |
| "1) Dynamic array logic [7:0] a[]: new[3] wipes to x, x, x, while new[3](a) copies 10, 20 and pads with x (§7.5.1)." (description) | Row 1: three hatched x cells, `vs`, `10` and `20` as values, one hatched x cell; the rule line under them. |
| "2) Queue int q[$:2]: methods keep surviving refs, push_front(9) leaves 9, 1, 2 and drops old 3 past $:2 (§7.10)." (description) | Row 2: `9, 1, 2`, the post with `$:2`, the old `3` past the post, rose and struck through. |
| "3) Associative int aa[string]: reads never allocate, keys walk in index order Gamma, alpha, beta (§7.8)." (description) | Row 3: three drawers left to right in that order, `→ key`. |
| "4) Array methods with(...): locators return a queue, cast sum width with int'(item) (§7.12). 5) … 6) …" (description) | Rows 4 to 6, two lines each, as before. |
| "After the quiz, check yourself against these six anchors: dynamic-array allocation, queue refs and bounds, associative reads and ordering, `with` widths, subroutine passing, and the per-ID scoreboard lifecycle." (caption) | Six wells top to bottom in that order, all at the same strength. |
| Report, "Holds today": row 1 three dashed x cells, `vs`, 10, 20, one dashed x cell | Kept; the x cells also carry the rose hatch, as in visual 4. |
| Report, "Holds today": row 2 a vertical line, `$:2`, a dashed cell with a struck-through 3 | The line is now visual 1's post. The discarded `3` has a solid rose outline, as visuals 1, 15 and 20 draw a discarded cell (see "Needs a reviewer decision", 5). |
| Report, "Holds today": row 3 `"Gamma"`, `"alpha"`, `"beta"` and `→ key`; rows 4 to 6 two lines each | Kept. |

Gate (`--only 'drawing@1831'`), one run: PASS. G2 0 differences; G5 116 texts (min 6.57:1), 104 marks (min 4.82:1); G6 0 under 11 px; G7 0; G11 to G16 0 findings; G14 0 findings; G17 0 views (nothing glows). The gate wrote its JSON as `F2B_Dynamic_Structures.only-35.json` (its own number for this visual). Log: `…/logs/lesson-figures-4/gate-v29-a1.log`. Captures: `…/draw/lesson-figures-4/v29-final/` (the gated state; first draw in `v29-a1/`). Looked at 390 and 1440 in both themes at full size and at 768 and 1280 on the compare sheets: every word present, no overlap, text larger than before at every width.

## Self-review checklist

Rules as numbered in section 3 of `CODEX-TASK-2-2026-11-20.md`.

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 27 · exp_by_id after the requests and after the responses | new viewBoxes (600 × 386, 336 × 316); looked at 390 and 1440 in both themes at full size, 768 and 1280 on the compare sheets; G11 and G12 pass | two compositions; 13.5 to 14 units in the column, 11.5 to 12 on a phone; G6: 0 under 11 px | ok: no legend; the teal dashed items match the tracker's EXP chips; ✕, ✓ and ▲ notes carry their colour beside their row | contract above, every sentence true | panels, cabinet and queues are wells; drawers and items are lit objects; the focal `C1` is raised (shadow 6) | before ≈13.0 px at 1280 and ≈10.2 px at 390; now ≈14 px at 1280 and ≥11.6 px at 390; G5 min text 5.69:1 | ok: hand-drawn | violet keys → neutral; cyan items → teal (expected); amber `C1` → teal at full strength (focal); rose deleted-key frames → neutral (notes keep rose and emerald) | ok: no states; deletion is drawn by shape (hollow, dashed, struck) | glow only under the focal `C1`; G17: 16 views, 0 findings | ok: no ramp | no title strip; all 18 strings in order (G2: 0 differences) |
| 28 · Narrow traversal variable and narrow key type | new viewBoxes (600 × 300, 336 × 272); looked at 390 and 1440 in both themes at full size, 768 and 1280 on the compare sheets; G11 and G12 pass | two compositions; 13 to 14 units in the column, 11.5 to 12 on a phone; G6: 0 under 11 px | ok: no legend; `dropped` is rose beside the rose field; the ✕ notes rose | contract above, every sentence true | each strip a well; both fields lit objects with rim and shadow | before ≈13.0 to 13.6 px at 1280 and ≈10.2 px at 390; now ≈14 px at 1280 and ≥11.6 px at 390; G5 min text 6.36:1 | ok: hand-drawn | amber and violet kept boxes (a category) → indigo (multi-bit value) in both strips; dropped bits rose (lost) | ok: no states | ok: no glow (no focal part) | ok: no ramp | no title strip; all 14 strings in order (G2: 0 differences) |
| 29 · One-glance recall: dynamic structures | new viewBoxes (600 × 414, 336 × 341); looked at 390 and 1440 in both themes at full size, 768 and 1280 on the compare sheets; G11 and G12 pass | two compositions; 13 to 14.5 units in the column, 11.5 to 12.5 on a phone; G6: 0 under 11 px | ok: no legend; every mark repeats a shape the lesson's earlier figures introduce | contract above, every sentence true | six wells; cells, post and drawers lit objects | before 9.5 to 11 units (≈11.7 to 13.6 px at 1280, ≈9.3 to 10.7 px at 390); now ≈13.5 to 15 px at 1280 and ≥11.6 px at 390; G5 min text 6.57:1 | ok: hand-drawn | cyan values → indigo; amber bound line → neutral post; violet keys → neutral drawers; x cells and the lost 3 rose | ok: no states | ok: no glow (no focal part) | ok: no ramp | no title strip; all 29 strings in order (G2: 0 differences) |

## Shared checks

- `node scripts/check-mdx.mjs --render content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 0 errors, 0 warnings; the render smoke test passed (2 tests).
- `npx tsc --noEmit -p .`, once, at the end: it printed nothing. The shell did not capture its exit code (I used bash's `PIPESTATUS` in zsh), so "no errors" rests on the empty output. tsc does not read MDX, so it says nothing about this job's file.
- Line numbers: see "Line numbers" above. All 13 `no focal part:` lines carry their visual's current line.
- No interactive, component or shared file was touched, so no height was measured and no other lesson was re-gated.
- The generator scripts that wrote the three figures are in this session's scratchpad, not in the repository.

## Kit requests

None: these three figures are hand-drawn and use no kit component.

## Needs a reviewer decision

1. **Visual 27: the deleted keys are neutral hollow frames, not rose.** The plan's colour table says "Discarded, lost, outdated, deleted: rose". Key 2 was deleted after a match, and deleting a key whose queue is empty is the tracker working as meant. A rose frame on key 2 would sit next to its emerald `✓` and say the opposite. Both deleted keys are drawn alike (hollow, dashed, struck through, no queue), and their notes carry the outcome in rose (key 1) and emerald (key 2). If the reviewer wants the table followed, both frames take `stroke-fig-rose` with no word changed.
2. **Visual 27: `▲ still pending at end: a failure` is rose text, and the focal `C1` is teal.** The cell keeps its role colour (expected), as rule 1 of section 14 asks of a focal part; the note says "a failure", an error, so it is rose. The alternative is a neutral note.
3. **Visual 27: two marks with no words of their own were added**, the key-order rail beside `keys in key order: 1, 2, 3` and the pointer under `front: pop_front() takes this one`. Both are neutral `fig-fx` decoration that the words beside them explain. A reviewer should check that they read without a key.
4. **Visual 28: the source word is drawn to scale (24 bits : 8 bits),** where the old drawing made the dropped part the narrower box. On a phone the kept byte is then 77 units wide, so its labels sit under the word, right-aligned, and the word shows its 32 bit cells; in the column the labels sit inside the fields and a ruler runs under the word. The two compositions place the labels differently.
5. **Visual 29, row 2: the discarded `3` now has a solid rose outline** (the shape visuals 1, 15 and 20 give a discarded cell), where the old drawing had a dashed rose cell. The same row's x cells are dashed rose (with the hatch), so a dashed discarded `3` would sit close to them; the description says only "drops old 3", which the solid struck cell past the post shows. `$:2` sits beside the post, as before, not under its foot as in visuals 1, 15 and 20, because the row's rule line runs under it.
6. **Visual 29: rows 4 to 6 are text only, so in the column about the right 40% of those three wells is empty glass**, and the pictures of rows 1 to 3 end at about x = 470 of 600. Section 14 says "no empty glass beside a drawing". The text keeps the size of the sibling figures. Adding a picture to rows 4 to 6 would add marks the lesson's words do not name, so I did not.
7. **Visual 2's gate id is now `architecture@159`**, while the report's inventory and job list say `architecture@160`. It moved in an earlier commit, not in this job. It has `focus="queue"`, so the gate needs no waiver line for it, but anyone running `--only 'architecture@160'` will get "No visual matches".
