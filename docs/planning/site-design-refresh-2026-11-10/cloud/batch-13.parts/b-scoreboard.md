# scoreboard (batch 13, second stage)

Files: `src/components/visuals/ScoreboardMatchingVisualizer.tsx`, `tests/components/ScoreboardMatchingVisualizer.test.tsx`.

## The experiment (no `mode`, no `variant`): A-UVM-6 @407, E-RISCV-1 @523

- The frame is `fig-panel`, as the sibling `variant="plain-sv"` has it. The default state is controls and two prediction
  prompts; it holds no drawing, so it has no focal part. The picture and its focal part come with the reveal.
- The timeline stands on a recessed, opaque stage (it opens inside the amber prediction card, S7); its caption is under it.
  Expected chips are teal and dashed, actual chips sky and solid. The current item keeps its own hue, at full strength,
  with a heavier outline (it was amber, the testbench hue) in the cyan column.
- An item written after `run_phase` ended is a hollow neutral frame with readable text. It was drawn at 40% opacity.
- The objection bars: test and scoreboard amber (testbench), drain time neutral and dashed, a watchdog end rose. The line
  where `run_phase` ends is neutral, and rose only when the watchdog ended the wait (S10).
- "held" and "overwrote" glyphs rest neutral (S10); match is emerald, mismatch and unexpected rose.
- All timeline text is 11 px or more (it was 8.5 to 10.5). The lanes are 2 px taller. The names of the objection bars stand
  above the bars. The line's label goes to the side that has room: at the base it was cut to "run_phase" by the svg edge.
- Focal part at every step: "Inside the scoreboard after this step", as "Inside exp_by_id" is in the sibling: raised, 2 px
  outline, on its own stage; each queue is a drawer.
- The report card rests at 40%: emerald for a clean pass or a caught bug, rose for an escape or a false alarm, neutral for
  "pass, items unchecked". The step card is neutral glass. The policy table stands in an opaque well. The checkbox takes
  the primary accent (S14).

## The debugging challenge (`mode="debug"`): A-UVM-6 @1762, B-AMBA-F3 @356, B-AXI-6 @522

- The frame is `fig-panel`. The failing log keeps its dark code screen and is the focal part: an empty overlay ring on its
  own edge, which takes no layout (the ring `MultiAgentCoordinationVisualizer` uses).
- Once a fix is graded the focal part is the verdict: rose for a rejected fix (it was amber), emerald for the accepted one.
  Going back to a wrong suspect hides the fixes, and the log leads again.
- Suspect buttons, feedback text and fix cards use code-screen, figure and primary tokens. No literal palette class is
  left in the file.

## Measured

Default height, equal to the reserved height: experiment 1647 at 390 and 1008 at 1440; challenge 1897 and 1285.
The challenge's later states have the same heights as before in every state captured. The revealed experiment is taller:
5254 to 5314 at 390, 3819 to 3835 at 1440; the revealed policy table adds 18.

## Gates (`--only`, base c3e569b0535c, all after the last edit)

| Embed | Result |
| --- | --- |
| A-UVM-6 @407 | 11 of 11 pass; G5 lowest text 4.91:1, lowest mark 3.90:1 |
| E-RISCV-1 @523 | 11 of 11 pass; same G5 values |
| A-UVM-6 @1762 | 11 of 11 pass |
| B-AMBA-F3 @356 | 11 of 11 pass |
| B-AXI-6 @522 | 11 of 11 pass |
| F2B @1362 (sibling) | 11 of 11 pass; floor not applied (S19) |

- G1 is skipped with `--only`. The gate's own `inventory` read all five redrawn embeds (after a reveal) as panel, tokens
  and stage present.
- The G14 floor is a real comparison only for the experiment (the base holds its timeline). For the challenge the base
  holds no isolated drawing, and the gate counts that as 100% changed, so its pass there proves little: judge by the images.
- The first run of @407 and @523 failed G5 on 16 marks: the hairlines between the lanes (`stroke-border`, 1.13:1 to
  1.16:1). They now carry `fig-fx`, as the lane rules of `ClockingBlockSkewVisualizer` and
  `SvaSequenceWaveformVisualizer` do. Their paint did not change; the gate no longer measures them.
- KIT NOTE lines on `BlockDiagram` (small text at 390, the "exp" label under the token) are recorded, S1 and S8.

76 tests pass in the three files run (four new tests); eslint and tsc are clean.

## Looked at

- Experiment: the first step in both themes at both widths. A script walked every step of eight settings at 390 and 1440 in
  both themes: one focal part at each step, no timeline text under 11 px, cut by the svg edge, or over another text.
  Contact sheets read by eye: in-order (1440 dark), one slot (1440 light), dropped response (1440 light, 390 dark),
  duplicate with drain time (390 light), no drain (1440 dark), and the one-cycle scoreboard bar (1440 dark).
- The policy table at both widths in both themes.
- Challenge: default, wrong suspect, and all three fixes, each at 390 or 1440, across both themes; not each of them in all
  four views.

## Left

- F2B @2062 (the Kata comparison) was not gated; its code did not change.
- At 390 the timeline and the policy table scroll sideways, as at the base (S17). The table's well takes 18 px of its width.
- Widths between 390 and 1440 were seen by the gate only (768 and 1280).
- Not in this brief: E-RISCV-1 has another visual the base reads as old look (index 12 in the gate's list); I did not look into it.
