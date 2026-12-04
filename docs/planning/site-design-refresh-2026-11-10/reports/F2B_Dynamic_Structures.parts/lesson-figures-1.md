# lesson-figures-1: hand-drawn figures 1, 4, 5, 6

Job `lesson-figures-1` on branch `figures/dynamic-structures`. File edited: `content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx` only.

## Status

| # | Gate id | Name | Status | Attempts | Gate (final line) |
| --- | --- | --- | --- | --- | --- |
| 1 | `drawing@20` | Tray, conveyor, filing cabinet | done | 1 | PASS — every required gate passed |
| 4 | `drawing@288` | Element strips for buffer[] and lens[] | pending | | |
| 5 | `drawing@360` | Ragged rows and class-handle slots | pending | | |
| 6 | `drawing@412` | Queue anatomy: two constant-time ends | pending | | |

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

## Self-review checklist

Rules as numbered in section 3 of `CODEX-TASK-2-2026-11-20.md`.

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 · Tray, conveyor, filing cabinet | new viewBoxes (600 × 375, 336 × 390); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; text 12 to 14.5 units in the column, 11.5 to 12.5 on a phone; G6: 0 under 11 px at 390 | ok: no legend; ✕ and ✓ notes carry their colour beside the part | contract above, every sentence true | panels and containers are wells; cells, drawers and the post are lit objects (card base, gradient body, rim, shadow) | before 10.5 units capped at 420 px (≈10.3 px at 390); now ≥ 11.6 px at 390 and ≥ 12.4 px at 1280; G5 min text 5.70:1 | ok: hand-drawn | cyan (copied), amber (stop), violet (keys) removed; indigo values, neutral defaults, keys, belt and stop, rose lost item | ok: no states | ok: no glow (no focal part) | ok: no ramp | no title strip; all 34 strings in order (G2: 0 differences) |
| 4 · Element strips for buffer[] and lens[] | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 5 · Ragged rows and class-handle slots | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 6 · Queue anatomy: two constant-time ends | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |

## Shared checks

Pending (end of job: `scripts/check-mdx.mjs`, one `tsc`).

## Kit requests

None: these four figures are hand-drawn and use no kit component.

## Needs a reviewer decision

None so far.
