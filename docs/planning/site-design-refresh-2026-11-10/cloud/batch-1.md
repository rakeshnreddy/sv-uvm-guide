# Cloud batch 1: nine shared interactives in the new figure look

Branch `claude/sleepy-wozniak-ui21rs`, from `curriculum-quality-program` at `74244ea`. Base commit for every gate
run: `74244eadf55fc5bdbb214824811b8be7226036ce`. One commit per component. State per component:
`batch-1-status.md`.

## How the evidence was taken (read this first)

- **Browser.** The project's Playwright (1.58.2) asks for Chromium revision 1208; the cloud machine has revision
  1243 (Chromium 158) and no download is allowed, so 1208 is an alias of 1243 there.
- **Slow screenshots.** The 35 lessons that embed one of the nine components are 34,000 to 97,000 px tall. In the
  tools' 1,000 px browser window, a screenshot of a component taller than the window makes the browser lay the
  whole page out again: 10 to 60 s per image on the cloud machine (measured at the protocol level: 49 s inside one
  `Page.captureScreenshot` call on a 62,000 px page). In a window that holds the whole component the same image
  takes under a second.
- **Captures.** The first 21 lessons' BEFORE sets and the AFTER sets of `ConstraintSolverExplorer` were taken with
  the capture tool as it is. Everything after that (the other 14 lessons' BEFORE sets and every other AFTER set)
  was taken with the same tool, not edited, but with the browser window 4,000 px tall instead of 1,000 px (set
  from outside the tool). Checked on one embed, 48
  images: same sizes, same heights, under 0.01% of pixels differ by more than 8 levels (anti-aliasing). All sets
  are the full ones the task asks for: four widths, both themes, `--states all`. Captures are not committed.
- **Gate.** Every gate run in this report is the gate as it is, in its own 1,000 px window, unless a line says
  **tall-window run**. A tall-window run is used only where the unmodified run dies on a browser time limit
  (not on a finding), and the line gives that error.
- **Gate bases.** `reports/<lesson>.74244eadf55f.base.json` for all 35 lessons are committed, so a reviewer can
  rerun any gate with `--base 74244ea`. In seven lessons the unmodified base capture stops every time on the gate's
  30 s screenshot limit (`locator.screenshot: Timeout ... waiting for element to be stable`, with the machine
  otherwise idle); their bases were captured with the tall window, in 13 to 27 s each:
  `I-SV-2B_Advanced_Constrained_Randomization--solver-debug`, `I-UVM-1C_UVM_Phasing`,
  `I-UVM-3C_First_Complete_Testbench`, `E-CUST-1_UVM_Methodology_Customization`,
  `E-PWR-1_Power_Aware_Verification`, `E-DBG-1_Advanced_UVM_Debug_Methodologies` (index) and
  `E-SOC-1_SoC-Level_Verification_Strategies`. A reviewer who wants a base from an unmodified run can recapture
  those seven at `74244ea` on a faster machine and rerun the gates listed for them below.
- **Heights.** Measured before any edit for all 35 lessons (752 instance measurements). Six were already more than
  4 px from the reserved height before any edit: one on `I-SV-3B_Advanced_Functional_Coverage/index` (phone), one
  on `I-UVM-1C_UVM_Phasing` (tablet), one on `E-PERF-1_UVM_Performance` (all four bands).

## ConstraintSolverExplorer

Commit `8274f60`. File: `src/components/visuals/ConstraintSolverExplorer.tsx`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `I-SV-2A_Constrained_Randomization_Fundamentals/constraint-blocks.mdx` | line 339, `initialMode="size"` | `PASS — every required gate passed` |
| same | line 435, `initialMode="soft"` | `PASS — every required gate passed` |
| same | line 468, `initialMode="order"` | `PASS — every required gate passed` |
| `I-SV-2A_Constrained_Randomization_Fundamentals/index.mdx` | line 1281, `initialMode="dist"` | `PASS — every required gate passed` |
| `I-SV-2B_Advanced_Constrained_Randomization/advanced-constraints.mdx` | line 299, `initialMode="size"` | `PASS — every required gate passed` (second run; the first lost its browser) |
| `I-SV-2B_Advanced_Constrained_Randomization/solver-debug.mdx` | line 194, `initialMode="hole"` | `PASS — every required gate passed` (unmodified run, against the tall-window base) |

One fix attempt was needed: the first run at line 339 failed G17 and G5 because the focal bar's outline was
measured against its own fill; the fill is now clipped inside the outline.

### Idea and focal part

The embeds have no caption. The idea is in the prose and in the prediction the component asks; the focal part is
the bar of the value the prediction asks about (`data-fig-focus="asked-value"`), which exists once the
distribution is revealed.

- size (constraint-blocks 339, advanced-constraints 299): every legal length is equally likely. Focal: the
  `length == 8` bar ("How likely is length == 8?").
- soft (435): a soft constraint is a priority, never a probability. Focal: the `length == 16` bar; when a toggle
  makes it impossible, its empty track is a dashed slot.
- order (468): `solve…before` changes the odds, never the legal pairs. Focal: the `JUMBO` bar in P(kind).
- dist (index 1281): a value listed in two dist items collects both weights. Focal: the `length == 8` bar.
- hole (solver-debug 194): a contradiction that removes only some values is a silent hole. Focal: the `IPV6`
  row's empty track; with the inline constraint pressed, the state names the part in error, the conflict box
  (`data-fig-focus="conflict"`).

### What changed and why

- The frame is the standard panel; the revealed distribution and the order grid sit in a recessed well.
- Probability bars and dots were violet, which means design. They are values of a multi-bit variable, so they are
  indigo: lit bars with a rim and shadow, at rest at reduced strength, the asked value at full strength with a
  2 px outline and a deeper shadow.
- The success line is an emerald object (pass); the unsatisfiable-set box is a rose object at full strength
  (error); the LRM note was cyan-tinted (cyan means active) and is neutral glass; a pressed toggle is a lit cyan
  object (active); the never-generated mark uses the rose text colour.
- Not changed: the technique picker, the code and the prediction card are kit parts. Before the reveal the
  component draws nothing of its own, so the default state differs only by the panel and the pressed toggle.

### Heights

After equals before and the reserved height in all 24 measurements (6 embeds, 4 bands), 0 px difference:
size 777 / 797 / 812 / 1079 (desktop / mid / tablet / phone), soft 797 / 797 / 852 / 1127, order 793 / 793 / 829 /
1108, dist 800 / 820 / 800 / 1082, hole 869 / 869 / 924 / 1218. Every operated state in the AFTER captures (240
images) has the same height as BEFORE.

### Test expectations changed

None. `tests/components/visuals/ConstraintSolverExplorer.test.tsx`: 6 of 6 pass. `eslint` clean.

### Lesson-file edits requested

None.

### Kit requests

- `src/components/visual-system/PredictionPrompt.tsx` still paints the prediction card and its verdicts with
  literal palette amber, emerald and rose.

### Unresolved

- The capture tool's `--states all` picks "Array size" before it reveals, so its sheets show the size
  distribution in every embed. The other revealed modes (dist with each operator, soft with each toggle, order
  with each ordering, hole with and without the inline constraint) were captured with a separate script at 390 and
  1440 in both themes and looked at.
- At 390 the bars are about 20 px long, because the value column takes half the table (its header row is for
  screen readers only). It was so before; changing it reflows the notes and changes heights.

## CoverageCrossExplorerVisualizer

Commit `5d4f6de`. File: `src/components/visualizers/CoverageCrossExplorerVisualizer.tsx`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `I-SV-3A_Functional_Coverage_Fundamentals/index.mdx` | line 931, default (explore, uniform) | `PASS — every required gate passed` (second run; the first lost its browser while three browser jobs ran) |
| `I-SV-3B_Advanced_Functional_Coverage/closure-workflow.mdx` | line 147, `mode="closure"` | `PASS — every required gate passed` |
| `I-SV-3B_Advanced_Functional_Coverage/index.mdx` | line 259, `initialStimulus="biased"` | `PASS — every required gate passed` |
| `B-AXI-6_AXI_Verification_Performance/index.mdx` | line 1883, `mode="closure"` | `PASS — every required gate passed` |
| `E-AI-1_AI_Driven_Verification/index.mdx` | line 134, `initialStimulus="biased"` | `PASS — every required gate passed` |
| same | line 189, `mode="closure"` | `PASS — every required gate passed` |

All six are unmodified runs. No `REVIEW G14` and no `KIT NOTE` line in any run; G2 finds 0 word differences in
every lesson. Also looked at by hand, before and after, at 390 and 1440 in both themes:
`/practice/visualizations/coverage-analyzer` (default props, 12 operated states).

### Idea and focal part

The embeds have no caption; the idea is in the prose and the component's own words.

- Explore, uniform (3A 931): closure is a coupon-collector problem; the last holes take longest. Focal: the cell
  the component's own line names ("Rarest bin: …"), shown only after the prediction is revealed
  (`data-fig-focus="rarest-bin"`), so the drawing never gives the answer away.
- Explore, biased (3B index 259, E-AI-1 134): the rarest bin sets the pace. Focal: `<high,auto[BURST]>`, a dashed
  hole until it is hit, an emerald cell after.
- Closure (closure-workflow 147, B-AXI-6 1883, E-AI-1 189): one cross cell has probability 0 and the right fix
  depends on the spec. Focal: the hole `<high,burst>` in the first sentence (`data-fig-focus="hole"`).

### What changed and why

- Both frames are the standard panel. The cross grid sits in a recessed well and its cells are objects whose paint
  says their state: a covered bin is emerald (goal met) with its hit count as text; a hole is neutral glass with a
  dashed outline (it was amber, which means testbench or prediction; a hole is not an error either);
  `illegal_bins` is rose and lifts to full strength once it has run-time errors; `ignore_bins` is a neutral hatch
  (it was slate, which means logic 0); the cell hit on this step keeps a cyan ring. Row and column headers are
  solid neutral glass, so a dashed outline now means only "hole".
- The coverage curve is a lit indigo trace on a screen, with the 100% line emerald, the cursor amber (as its
  caption says) and the error marks rose. Its labels no longer scale with the drawing: about 11.5 px at 390 (they
  were about 9 px) and no smaller than before at 1440.
- Readouts are neutral glass; the chosen fix in the closure challenge is a lit cyan object, the others an outline.
- Not changed: every word, value, control, test id and ARIA attribute. The pickers, prediction card, playback
  controls, hint ladder and code panels are kit parts. Each cell button now sits in a one-cell wrapper so the
  focal outline can be drawn over it.

### Heights

After equals before and the reserved height in all 24 measurements (6 embeds, 4 bands), 0 px difference: explore
2050 / 2050 / 2030 / 2771 (3A; desktop / mid / tablet / phone) and 2122 / 2122 / 2102 / 2915 (3B index, E-AI-1);
closure 580 / 580 / 660 / 909. All 432 AFTER captures have the same height as BEFORE. The instance that was
already more than 4 px off on `I-SV-3B_Advanced_Functional_Coverage/index` (phone) is another component.

### Test expectations changed

None. `tests/components/CoverageCrossExplorerVisualizer.test.tsx`: 9 of 9 pass. `eslint` clean.

### Lesson-file edits requested

None.

### Kit requests

- `src/components/visual-system/PredictionPrompt.tsx` still paints the prediction card and its verdicts with
  literal palette amber and emerald (same request as above).

### Unresolved

- With the uniform stimulus six cells tie as rarest (8.3% each). The focal cell is the first, the one the
  component's own "Rarest bin" line names. A reviewer may prefer no focal cell for a tie.
- A focal hole has no hue (a hole has no protected meaning), so it stands out by a heavier dashed outline, a
  raised shadow and bold text; it is quieter than a focal covered cell.
- The coverage curve was cyan (active) and is indigo (a value over samples). It has no protected meaning of its
  own; a reviewer may prefer a neutral trace.
- In closure mode at 390 the dashed outline around `<high,burst>` sits about 1 px from the neighbouring words,
  the price of keeping the sentence's wrapping, and so the height, exactly as before.
- The capture tool's `--states all` does not reveal the prediction, play the run or choose a fix. Those states
  were captured with a separate script before the first edit and after the last (practice page, 3A, 3B index,
  closure-workflow) and compared; heights are equal in every state.

## ConstraintSolverHeatmapVisualizer

Commit `40ba4c7`. File: `src/components/visualizers/ConstraintSolverHeatmapVisualizer.tsx`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `I-SV-2A_Constrained_Randomization_Fundamentals/index.mdx` | line 391, `initialScenario="coupling"` | `PASS — every required gate passed` |
| same | line 788, `initialScenario="dist"` | `PASS — every required gate passed` |
| same | line 855, `initialScenario="soft"` | `PASS — every required gate passed` |
| same | line 1045, `initialScenario="debug"` | `PASS — every required gate passed` |
| `I-SV-2B_Advanced_Constrained_Randomization/advanced-constraints.mdx` | line 133, `initialScenario="implication"` | `PASS — every required gate passed` |
| `I-SV-2B_Advanced_Constrained_Randomization/controlling-randomization.mdx` | line 208, `initialScenario="debug"` | `PASS — every required gate passed` (second run; the first lost its browser while three browser jobs ran) |
| `I-SV-2B_Advanced_Constrained_Randomization/solver-debug.mdx` | line 279, `initialScenario="debug"` | `PASS — every required gate passed` |

All seven are unmodified runs. No `REVIEW G14` and no `KIT NOTE` line in the final runs. One fix round was needed:
the three debug embeds first reported "No drawing isolated", because the failure view declared no drawing; it now
sits in a declared recessed panel. Also looked at by hand, before and after, at 390 and 1440 in both themes:
`/practice/visualizations/randomization-explorer` (default props, 18 operated states, all five scenarios).

### Idea and focal part

- coupling (391): the legal cells come from all constraints together; `solve x before y` moves the odds, not the
  legal cells. Focal: the exact P(x) bar of x = 0 ("how likely is `x == 0`?"), `data-fig-focus="asked-value"`.
- dist (788): `dist` weights are ratios; `:=` and `:/` differ on a range. Focal: the x = 0 bar; when the call
  fails, the failure verdict.
- soft (855): a lone soft constraint holds on every call; a higher-ranked rule discards it. Focal: the x = 0 bar;
  when x = 0 is never generated, its empty track is a dashed slot.
- implication (133): `->` is a Boolean, so `c_hi` constrains x backwards. Focal: the x = 0 bar (a dashed empty slot
  with `c_hi` on, which is the lesson's point).
- debug (1045, 208, 279): find the smallest set of constraints that conflict. Focal: the verdict the question asks
  about: the rose "randomize() returns 0" while the call fails, the emerald "randomize() succeeds" once it does.
- Before any reveal no focal part is declared: only the kit's prediction card carries the idea there.

### What changed and why

- The frame is the standard panel; the solution grid, the P(x) table and the conflict view sit in a recessed well.
- Legal grid cells were a cyan wash (cyan means active or logic 1). A pair's probability is an ordered quantity,
  so they take the fuchsia ramp in five steps (share of the largest cell), as lit cells with the value still
  printed in each. The reading cursor was an amber ring (amber means testbench or prediction) and is a neutral
  outline, so the selected cell keeps its step.
- Exact bars stay teal and dashed (expected, as their `EXP` chip), now lit; the asked value is at full strength
  with a 2 px outline.
- The failure verdict is a rose object at full strength; the success verdict is emerald, at rest except in the
  debug scenario, whose question it answers. Constraint toggles that are on are lit cyan (active); the two call
  toggles (`randomize() with`, `y.rand_mode(0)`) are lit amber (they change the testbench's call); the Run button
  was sky-tinted and is neutral glass.
- Not changed: every word, value and control. The sampled (`ACT`) bars stay sky to match the kit's `ACT` chip; the
  "✕ conflict" chips are inside the kit's code view; the pickers, code and prediction card are kit parts.

### Heights

After equals before and the reserved height in all 28 measurements (7 embeds, 4 bands), 0 px difference: coupling
927 / 927 / 909 / 1173 (desktop / mid / tablet / phone), dist 1019 / 1019 / 1055 / 1376, soft 975 / 975 / 976 /
1317, implication 975 / 975 / 956 / 1264, debug 858 / 858 / 858 / 1077. All 392 AFTER captures and the 72
practice-page captures have the same height as BEFORE.

### Test expectations changed

None. `tests/components/ConstraintSolverHeatmapVisualizer.test.tsx`: 8 of 8 pass. `eslint` clean.

### Lesson-file edits requested

None.

### Kit requests

- `src/components/visual-system/visual-language.ts` (`comparisonStyles.actual`): a figure token for the "actual"
  role, so the sampled bars and the `ACT` chip can move to the figure look together.
- `src/components/visual-system/PredictionPrompt.tsx`: a way to declare a focal part on the prediction card, the
  only part that carries the idea before a reveal.

### Unresolved

- Five ramp steps group close values: after `c_order`, 1.6% to 2.5% share step 1 and only 12.5% reaches step 5.
  Before, the wash was continuous. The printed number in every cell carries the difference, but a reviewer should
  look at the coupling embed with `c_order` on, especially in the light theme, where the ramp bodies are pale by
  design and the steps read mostly from the outline and the top edge.
- Before any reveal the figure has no focal part (see above).
