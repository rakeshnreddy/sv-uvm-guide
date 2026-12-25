# F2C_Procedural_Code_and_Flow_Control/flow-control: figure notes

Figures batch 13 (gate base 4fe22bf15d47). Ideas, focal parts and the waiver lines the figure gate reads. Only the two `LogicStateDiagram` embeds are recorded here; the lesson's other visuals were not part of that job. The ids carry line numbers: if lines are added above an embed, its id here must follow.

- LogicStateDiagram@95 — no focal part: the learner has to predict y before the reveal ("Pick your answer before you reveal it"), so a marked branch or value would give the answer away; the four value cards are a key of equal standing, and after the reveal y is a value chip with its own state colour.
  Idea: with `a` at x, both `if (a)` and `if (!a)` run `else` and give a clean 0; only `a ? 1 : 0` keeps the x ("notice whether `y` ever stays unknown").
- LogicStateDiagram@123 — no focal part: the learner has to pick the branch before the reveal ("pick a branch for each before you reveal it"), so a marked item would give the answer away; the four value cards are a key of equal standing, and after the reveal the branch that runs is a state (match: emerald, ✓).
  Idea: with `sel` at x0, `case` and `casez` compare the x bit and fall through to the default D, while `casex` skips it and runs A ("notice whether the x bit is compared or skipped").
