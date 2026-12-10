## RegionStrip (shared part)

Commit `8581dcc9`. File: `src/components/visuals/scheduler/RegionStrip.tsx`. User: `TestbenchDriveComparison` (no
other component imports it; `DeferredReportVisualizer` has a private function of the same name, not this part). Base
commit for every gate run: `42ed5f9d484baa03af8888fb2a46a505ab9e8234`. One user edit (below).

### What it draws

One time slot as nine scheduler regions, left to right (Preponed to Postponed, short names "Prep" to "Post"), and
where two events of the bench land in it: the DUT's read of `din` (▼, label `q<=din`) and the testbench's write of
`din` (◆, label `din`). `TestbenchDriveComparison` draws one strip in each of its three cards (`din = 7`,
`din <= 7`, `cb.din <= 7`), once the prediction is locked in or revealed.

- F2E `index.mdx` @252: "The strip in each card names scheduler regions that F3B teaches; for now, read only the
  verdict and the values." After it: "`din = 7` is a race."
- F3C `index.mdx` @355: "`din = 7` writes in Active, the region where the flop reads `din`, so the flop captures 3
  or 7 depending on the order. `din <= 7` and the clocking-block drive both put the write after the flop's read: in
  NBA for the first, in Re-NBA for the second."

The piece that carries the point is the region where the read and the write meet (Active in the `din = 7` card): the
part's own comment says "Same-region read and write means order decides". In the other two cards the point is the
distance between the two marks: the write lands to the right of the read.

### What changed

- **Layout inside the same box.** The nine bordered boxes (name on top, marks under it) became a rail of nine
  segments (`::before` of each list item, 6 px tall, 2 px apart): the marks stand above their segment, the region
  names sit under the rail. The names keep their 12 px size and move to two staggered rows (regions 1, 3, 5, 7 and 9
  are shifted 12 px down with a transform), so a name may be wider than its 24 to 34 px column without meeting the
  next one. The name span is first in the DOM, as before; `order-last` draws it under the marks. Every list item is
  64 px (90 px with two marks in one region), as before.
- **Segments.** A region with no mark is neutral (the secondary colour at 20 to 34% with a 40% hairline). Preponed and
  Postponed keep a dashed outline, now in the secondary neutral at full strength (`border-fig-generic`; it was
  `slate-400/50`). The segment under a read is solid `fig-violet` (design), under a write solid `fig-amber`
  (testbench), each with a lit top rim.
- **The meeting region (focal piece).** The segment is solid `fig-rose` (error; the state wins over the two role
  hues) with a rose glow, and a rose box (`fig-rose-fill`, 1 px `fig-rose` outline, lit rim) holds both marks above
  it. The box reaches 10 px past its column on each side, so `q<=din` sits inside it at every width. Before: a rose
  border and a 10% rose fill on the whole cell.
- **Marks.** `text-fig-violet-text` for a read, `text-fig-amber-text` for a write (were literal violet and amber
  700/300). Size, weight and the two lines (glyph, then label) unchanged; `leading-3` instead of the inherited 16 px.
- **Names.** A region that holds a mark has its name in the primary colour at 600; the others stay secondary.
- The legend line under the strip is unchanged.
- No literal colour class is left in the file. Props, DOM order, every word, `aria-label`, role and behaviour are as
  they were.

User edit, `TestbenchDriveComparison.tsx` only: the well around the strip (`well`) gets `px-1`, so the end segments
and the end names keep 4 px off the well's edge. No vertical padding; the comment above `well` says so.

### Proof (words and behaviour)

In jsdom (scratch vitest file, not committed), the base files (`git show 42ed5f9d:<file>` for the part and for
`TestbenchDriveComparison`, as untracked copies with the base user importing the base part) were rendered next to
the new ones. At each state the check compared, for every element in document order, its own text, every `aria-*`
value, role, title, test id, id (normalised), name, type, value, `for`, `open`, `hidden`, disabled, tabindex,
min/max/step, href, input value and checked state, and the whole text content.

- The part alone: no marks; a read and a write in every pair of regions (81, 9 of them in one region); a read alone
  and a write alone in each region; one case with three marks: 101 states, 0 differences.
- The user: 16 seeded walks of 80 actions (click, Enter or Space on whatever control is on screen), the same walk on
  both sides: 1,296 states, 0 differences. The three strips were on screen in 1,225 of them.
- Check of the check: with "DUT reads" changed to "DUT read" in the base output, all 101 part states differed; with
  "Testbench read of q" changed to "Testbench read of Q", all 1,225 user states that show the cards differed.
- The copies were deleted before the gate runs.

### Heights

No height changed. Measured in the browser after "Reveal without predicting", per strip (list, then list with the
legend line), before and after:

| Width | `din = 7` strip | `din <= 7` and `cb.din <= 7` strips | Component after the reveal |
|---|---|---|---|
| 390 | 90 / 110 | 64 / 84 | 2549 |
| 768 | 90 / 110 | 64 / 84 | 1726 |
| 1280 | 90 / 126 | 64 / 100 | 1778 |
| 1440 | 90 / 110 | 64 / 84 | 1685 |

(At 1280 the legend line wraps, before and after. 390, 1280 and 1440 were measured on the final code; 768 in round 2,
before the last change, which moved only the painted rail and box.) The capture tool's states (default, "Assumptions and limits",
"Only the clocking block", "Lock in prediction") give the same heights as the setup's BEFORE sets in all 32 captures
(2 embeds, 390 and 1440, both themes): 688 / 1040 / 1040 / 3009 at 390 and 462 / 638 / 638 / 1909 at 1440. No text
was under 11 px before or after.

### Look (what was seen)

Images in `test-results/design-previews/batch-4b/parts/RegionStrip/`: `head-before/` (the strips as the worktree drew
them before this job), `r1`, `r2`, `r3` (rounds; `r3` is final) with `pairs-*.png` (before beside after, every strip),
and `after/<lesson>/` (the capture tool's sets with `compare--*` sheets against the setup's BEFORE).

1. Round 1: the rail, the staggered names and the rose box read as intended at 390 and 1440, in both themes. The end
   segments and the names "Prep" and "Post" touched the well's edge.
2. Round 2 (`px-1` on the well): edges fixed. At 1280, where a column is about 24 px, `q<=din` touched both sides of
   the rose box.
3. Round 3: the box reaches 10 px past its column (was 8) and the rail sits 1 px lower, so the box ends 1 px above
   it. Seen at 390, 1280 and 1440 in both themes, and in the full component (states sheets at 1440): in the race card
   one rose box over one glowing rose segment, with the violet ▼ and the amber ◆ inside it; in the other two cards a
   violet segment under ▼ at Act and an amber segment under ◆ at NBA or ReNBA, to its right. No name touches another.
   Before, at 1280, "ReIn", "ReNBA" and "Post" ran into each other and `q<=din` crossed its cell's borders.

### Unit tests and lint

- `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`: 47 of 47 passed. No
  test was changed.
- `eslint --max-warnings 0` on the part and on `TestbenchDriveComparison.tsx`: clean.
- `npx tsc --noEmit -p .`: exit 0, no errors, once at the end (after the gate runs).

### Gate result per embed

Unmodified `--only` runs after the last edit to the part and the user (04:05 to 04:07, one after the other, each
about 35 s).

| Embed | Gate, last line | Failing gates |
|---|---|---|
| F2E `index.mdx` `TestbenchDriveComparison@252` | `PASS — every required gate passed` | |
| F3C `index.mdx` `TestbenchDriveComparison@355` | `PASS — every required gate passed` | |

Both runs: G2 0 differences; G5 464 texts (lowest 4.66:1, the amber `din` label at 1440 in light), 36 marks (lowest
3.86:1 in F2E, 3.85:1 in F3C), 0 below floor, 0 unmeasured; G6 0 phone text under 11 px; G7 0 new literal paints;
G11 to G17 0 findings. Each run also prints two `REVIEW G14` lines ("No drawing isolated in the default state or after
the first reveal"), review items, not failures; the component draws no SVG.

Against the batch 4 runs of the same embeds (`batch-4.parts/TestbenchDriveComparison.md`): G5 had 20 texts below
floor in each embed, all in this strip (the violet `q<=din` read mark at 1.93:1 at its lowest, the amber `din` write
mark at 3.35:1, and "ReNBA" at 390), and G12 had 6 overlaps in each ("ReIn / ReNBA" and "ReNBA / Post" at 390 and
1280). Both are gone.

### Decisions a reviewer may want to overturn

- The strip is a rail with the marks above it and the names under it, where it was a row of boxes with the names on
  top. The names had to move: nine names of up to five letters do not fit in one row at 12 px in a 24 px column (at
  1280 the three cards share the row), and below 11 px they would fail the phone floor.
- The names are staggered at every width, also where one row would fit (1440, 34 px columns), so the strip looks the
  same in every card and at every width.
- A mark's label may be wider than its column and spills over its neighbours' empty space above the rail; the rose
  box spills 10 px past its column. Two marks in neighbouring regions would meet; no user draws that today.
- The segments under the marks are solid violet and amber. That is new colour on the rail, in the marks' own hues,
  named by the legend line ("▼ DUT reads din · ◆ testbench write of din lands").
- The neutral segments are structure (the names say which region is which) and are under 3:1, like the edge guides
  of the kit's timing figures. Preponed and Postponed take the secondary neutral, not the `fig-slate` that
  `RegionLadder` uses for its dashed read-only rungs: slate means logic 0 in the figure roles.
- The legend line's glyphs stay in the secondary colour. Colouring them would need new elements around the glyphs.

### Unresolved

- Forced colours were not tried. In that mode the solid segments and the box fill are not drawn; the dashed outlines,
  the box's outline, the glyphs and the names remain, and each list item's `aria-label` still says "read and write in
  the same region".
- The plain segments were not measured (the gate does not see `::before` paint); they are structure, see Decisions.
- The capture tool walks one prediction path (a wrong answer, then lock). "Reveal without predicting" was walked by
  this job's own strip script and in the jsdom proof; the cards and strips render the same in every reveal path.
- `RegionStrip` has no unit test of its own; `scheduler-visuals` covers it only through `TestbenchDriveComparison`.
- Captures are not committed.
