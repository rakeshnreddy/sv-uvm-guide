# Job f2c-record: H2 (C14), the two `LogicStateDiagram` embeds of F2C flow-control

Embeds: `LogicStateDiagram@95` (if and `?:`) and `LogicStateDiagram@123` (the case family). Base 4fe22bf15d47.

## Done

New file `reports/F2C_Procedural_Code_and_Flow_Control--flow-control.md`, with one idea and one `no focal part:` line per
embed. No component or lesson file changed, and no `data-fig-focus` marker was added.

Why no focal part: the lesson asks for a prediction before the reveal at both embeds ("Pick your answer before you reveal
it"; "pick a branch for each before you reveal it"). In the default state a marked branch, item or value would give the
answer away, and the four value cards are a key of equal standing. After the reveal the result already carries its own
state look. The F2C index record gives the same reason for `EventRegionGame@415` and `ForkJoinVisualizer@1032`.

## Gate (`--only`, run after the last edit)

| Embed | "design declaration" | Result |
| --- | --- | --- |
| @95 | gone (0 in the run's report; batch 12 had it) | G2, G5, G6, G7, G11, G12, G13, G15, G16, G17 pass; G14: first drawing pixels 0.00% changed (floor 5.5%), 2 findings |
| @123 | gone (0 in the run's report; batch 12 had it) | the same |

Each run therefore still ends FAIL, 1 of 11. The remaining line is S19: recorded, not chased.

## Looked at

- Default state of both embeds, 390 and 1440, both themes.
- Revealed state, 390 and 1440, both themes: `if (a)` at @95 and `casex` at @123.
- The text of all six revealed constructs was read from the page. It agrees with the ideas in the record: both `if` forms
  give 0 and `?:` gives x; `case` and `casez` run D and `casex` runs A.
- Default heights: @95 1294 at 390 and 922 at 1440; @123 1413 and 1029. All equal the reserved heights.

Unit tests, eslint and tsc were not run: only Markdown changed.

## Left

- Outside this brief and unchanged: at @123 the label `sel` of the bit editor breaks into "se" and "l" on two lines, at 390
  and 1440 in both themes (`BitEditor` in `LogicStateDiagram.tsx`).
- The record's ids carry line numbers. A line added above an embed in the lesson makes its declaration stop matching.
