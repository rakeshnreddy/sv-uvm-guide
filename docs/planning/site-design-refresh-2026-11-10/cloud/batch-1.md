# Cloud batch 1: nine shared interactives in the new figure look

Branch `claude/sleepy-wozniak-ui21rs`, from `curriculum-quality-program` at `74244ea`. Base commit for every gate
run: `74244eadf55fc5bdbb214824811b8be7226036ce`. One commit per component. State per component:
`batch-1-status.md`.

## Result

All nine components are restyled, proved and pushed: 61 embeds in 35 lessons, and the gate's last line is
`PASS — every required gate passed` for every one of them, each from an unmodified run taken after the
component's last edit to anything that runs (one file had a type-only follow-up after its gates; see
`ObjectHandleVisualizer`). End of job: `npx tsc --noEmit -p .` is clean; `eslint` is clean on the nine component
files and their tests; the nine unit-test files pass (57 of 57; one test was added, no expectation changed);
`.gitignore` is untouched; no lesson, kit, gate, exceptions or baseline file and no `TASKS.md` was edited (the
35 gate base files under `reports/` are new files written by the gate); nothing was pushed to `main` or
`curriculum-quality-program`; no pull request was opened.

Rules applied to all nine (so a reviewer can accept or overturn them once):

- No word, `aria-*` value, role, title or kit state changes in any state, not only in the two states the gate
  pins. Proof, in jsdom, with the base file and the new file rendered side by side and every `aria-*` value,
  role, title, test id, form value and all text compared at each step:
  - `AnalysisBroadcastVisualizer`, `ObjectHandleVisualizer` and `SequencerArbitrationSandbox`: scripted walks
    through their states (27, 205 and 206 states), 0 differences.
  - The other six: one generic check at the end of the job. For each of their 22 embed configurations, eight
    seeded walks of 120 actions over whatever controls are on screen (clicks, keys, selects, sliders, with
    playback timers advanced between actions), the same walk on both files: 21,296 steps, 0 differences. The
    check does catch a change: with one word altered in a revealed state of a copy, all walks that reach that
    state report it.
  The scripts are scratch files of the run, not in the repository.
- The default state keeps its height exactly. An operated or revealed state may grow only where text was below
  11 px and had to become legible; every such change is listed under the component's Heights.
- Code, logs and traces stay the dark code screen in both themes; the figure look is the well around them.
- Testbench parts are amber at rest; a state's hue (cyan active, rose error) wins over the role hue.
- A category with no protected meaning is neutral glass, told apart by name and position.
- Text that the gate measures is wrapped, not cut with an ellipsis.

Decisions a reviewer may want to overturn (details in each section's Unresolved):

- Taller operated states for legible drawings at 390: `SequencerArbitrationSandbox` (114 to 161 px),
  `ObjectHandleVisualizer` (22 to 129 px), `AnalysisBroadcastVisualizer` (125 px with the FIFO option), and the
  wrapped code lines of `AnimatedUvmSequenceDriverHandshakeDiagram`.
- A failing verdict is rose where it was amber: `DebuggingSimulator` (wrong fix) and
  `SequencerArbitrationSandbox` (a run with an error or a stop).
- `VIPReuseVisualizer` keeps its base layout: the full-row layout that reads better is blocked by the gate's
  pinned scroll label.
- Kit requests are collected under `AnalysisBroadcastVisualizer`, `VIPReuseVisualizer`,
  `ConstraintSolverHeatmapVisualizer`, `CoverageCrossExplorerVisualizer` and `ConstraintSolverExplorer`.
- Found, not fixed: the shared sequencer model prints "driving undefined until t = undefined ns" at one step of
  the handshake (see that section).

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
  **tall-window run**. A tall-window run is used only where the unmodified run dies on a browser time limit or
  loses its browser (not on a finding), and the line gives that error. Both happen on the longest pages while
  other browser jobs run on the same machine; the same unmodified run usually passes when the machine is quiet.
  In the end no gate line in this report is a tall-window run: every one that first needed it passed unmodified
  once the machine was quiet.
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

## VIPReuseVisualizer

Commit `bc9e3f7`. File: `src/components/visuals/VIPReuseVisualizer.tsx`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `I-SV-9_Why_UVM/index.mdx` | line 379, default props | `PASS — every required gate passed` |
| `I-UVM-2A_Component_Roles/index.mdx` | line 1251, default props | `PASS — every required gate passed` |
| `A-UVM-7_VIP_Construction/index.mdx` | line 292, default props | `PASS — every required gate passed` |
| `E-SOC-1_SoC-Level_Verification_Strategies/index.mdx` | line 229, default props | `PASS — every required gate passed` |

All four are unmodified runs. No `REVIEW G14` line; G2 finds 0 word differences. Every run has `KIT NOTE` lines
for the kit-drawn block diagram only, the same as before the change: G6 (its text is 6.75 to 8.6 px), G5 (edge
label outlines, the port glyph and the scroll frame's border under 3:1) and G12 (edge labels touching parts).

### Idea and focal part

No embed has a caption. The four lessons say one thing: a passive agent builds only the monitor and coverage, and
the driver and sequencer handles stay `null` ("Passive means never built, not built-but-idle"). The focal part
follows the state, one at a time:

- Before the reveal: none (only the prediction card shows; naming a part would give the answer away).
- SoC level, passive (the revealed state): the monitor, from "the monitor still turns its traffic into items for
  checks and coverage".
- Block level, active: the driver, from "the agent drives the SPI block".
- A broken build (bus contention, or the null access in `connect_phase`): the verdict box, which states the
  failure. The kit ignores a focal mark on a part in an error state, so the drawing declares none there.

### What changed and why

- The frame is the standard panel. The block diagram is drawn by the kit, which already paints testbench parts
  amber, the design violet, item paths indigo and contention rose; only its focal part is set, by state.
- "Components after build_phase": a part that exists is a small lit amber object (testbench); a part that does not
  exist is an empty dashed neutral slot. The `null` entries were rose text. A handle that is `null` because the
  agent is passive is the expected result ("Never constructed: the handle stays null."), not an error, so it must
  not be rose; the error a null handle can cause is carried by the verdict box.
- Verdict box: a right build is an emerald object at rest; a broken build is a rose object at full strength with a
  2 px outline and the deeper shadow. Both were flat palette tints.
- Break checkboxes take the cyan token instead of the literal palette class.
- Not changed: every word, value and control; the prediction card, the level switch and the code view (kit).

### Heights

After equals before and the reserved height in all 16 measurements (4 embeds, 4 bands), 0 px difference:
540 / 540 / 520 / 756 (desktop / mid / tablet / phone). All 224 AFTER captures have the same height as BEFORE,
and so do the seven operated states the capture tool does not reach (both breaks, at 390 and 1440, both themes).

### Test expectations changed

None. `tests/components/visuals/VIPReuseVisualizer.test.tsx`: 3 of 3 pass. `eslint` clean.

### Lesson-file edits requested

None.

### Kit requests

- `src/components/visual-system/BlockDiagram.tsx`: a text floor for a diagram inside an interactive that does not
  add the "Scroll for the rest" hint line (which `phoneFloor` does, changing words and height).
- `BlockDiagram.tsx`: accept a focal mark on a part in an error state, so a figure whose idea is the error can
  declare the erroring part.
- `BlockDiagram.tsx` and `diagram-layout.ts`: edge labels sit on their own line and touch neighbouring parts on
  short edges ("item" between monitor and coverage).
- `PredictionPrompt.tsx`: literal palette amber, emerald and rose (same request as above).

### Unresolved

- **The diagram is still too small, as before.** It sits in half of a two-column row, narrower than its 480 px
  floor at every width, so its text renders at 6.75 to 8.6 px and the design block is off-screen until the reader
  scrolls the drawing. Legibility did not go down, but it did not go up either. A fix was tried and withdrawn:
  giving the diagram the full row above the parts list and the verdict (in `Body`, `<AgentDiagram>` moved out of
  the grid to sit before it). At 768 and 1440 the whole drawing then shows at a readable size with no sideways
  scroll; the default (unrevealed) height and every phone height stay exactly as before; the revealed height at
  desktop grows by 358 px. The gate rejects it in G2 ("interactive VIPReuseVisualizer figure text or aria
  changed", revealed state, both themes): the base records the kit scroll region's
  `aria-label="Scrollable diagram: …"` at 1440, and that region is gone once the drawing fits. No word changes.
  This needs a reviewer's decision (accept that aria difference, or change the kit), so the committed component
  keeps the two-column layout.
- In the contention state two things are strong: the kit's raised rose driver, block and drive line, and the
  focal verdict box. A reviewer may prefer the drawing to carry the focus, which needs the second kit request.

## DebuggingSimulator

Commit `b0509fe`. Files: `src/components/ui/DebuggingSimulator.tsx`, `tests/components/DebuggingSimulator.test.tsx`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `I-UVM-1C_UVM_Phasing/index.mdx` | line 1134, `scenario="all"` | `PASS — every required gate passed` (second run; the first lost its browser while three browser jobs ran) |
| `I-UVM-3B_Advanced_Sequencing_and_Layering/interrupt-handling.mdx` | line 525, `scenario="hang"` | `PASS — every required gate passed` |
| `I-UVM-3B_Advanced_Sequencing_and_Layering/sequence-arbitration.mdx` | line 1105, `scenario="hang"` | `PASS — every required gate passed` |
| `I-UVM-3C_First_Complete_Testbench/index.mdx` | line 1911, `scenario="all"` | `PASS — every required gate passed` |
| `E-DBG-1_Advanced_UVM_Debug_Methodologies/hang-lab.mdx` | line 420, `scenario="all"` | `PASS — every required gate passed` |

All five are unmodified runs. No `REVIEW G14` and no `KIT NOTE` line; G2 finds 0 word differences.

### Idea and focal part

All five embeds share the frame's own title, "Hang triage: who is holding the run open?": read the evidence, name
the component that owns the problem, pick a fix and let the model rerun it. The lessons name the symptom line
("predict the hang family from the symptom line alone"). Exactly one focal part in every state:

1. Before the owner is found: the symptom line in the log (the `PH_TIMEOUT` fatal in the three hangs; the report
   summary in "The test passes in 0 ns", whose symptom says "the report summary shows 0 errors").
2. Once the right owner is chosen: the owner's code, where the kit marks the faulty line.
3. Once a fix is chosen: the model's verdict on that fix.

### What changed and why

- The frame is the standard panel. The log stays a code screen, dark in both themes, now in a recessed well.
- The focal symptom line gets a rose band and a 3 px rose rule (an error line). In the 0 ns test the summary line
  is not an error, so its band is neutral.
- Probes: closed is neutral glass; opened is a lit cyan object (active); each read-out sits in a well.
- Suspects: neutral glass at rest; the right owner is a lit emerald object, a wrong suspect a lit rose one.
- Fixes: neutral glass at rest; the chosen fix is lit cyan. The owner's code takes a cyan outline and the deeper
  shadow while it is focal.
- Verdict: raised, 2 px outline. A fix that works is emerald. **A wrong fix was amber and is rose**: its words are
  "Hang: PH_TIMEOUT fatal …" or "… it only looks clean", both failures, and amber is kept for testbench,
  prediction and Z.
- The fold count on a repeated log line ("×99 (repeats until t = 990)") was amber and takes its line's colour.
- Not changed: every word, value and control; the log line colours (on the always-dark screen); the scenario
  switch, hints and code lines (kit).

### Heights

After equals before and the reserved height in all 20 measurements (5 embeds, 4 bands), 0 px difference:
741 / 785 / 785 / 1035 (desktop / mid / tablet / phone) for `scenario="all"` in I-UVM-1C, I-UVM-3C and hang-lab;
741 / 741 / 741 / 987 for `scenario="hang"`. All 440 AFTER captures and 188 operated states (every scenario, the
trace, every probe, hint, suspect and fix, at 390 and 1440, both themes) have the same height as BEFORE. The
instance that was already more than 4 px off on `I-UVM-1C_UVM_Phasing/index` (tablet) is another component.

### Test expectations changed

None. One test was added ("declares one focal part, moved by the state"). 8 of 8 pass. `eslint` clean.

### Lesson-file edits requested

None.

### Kit requests

- `src/components/visual-system/CodeTrace.tsx`: a "fault" tone for the marked line (rose with a ✕ cue instead of
  the cyan "executing now") and a way to put the focal mark on that line, not on a wrapper around the panel.
- `src/components/visual-system/SegmentedControl.tsx`: the selected option uses literal palette cyan; it needs the
  lit-object body and rim to match the probes and fixes beside it.

### Unresolved

- The wrong-fix verdict is rose instead of amber (reason above); a reviewer should confirm.
- The capture tool stops at the "found" state. The fix states were captured with a separate script before and
  after; to see them a reviewer chooses a fix on the page.
- In the light theme the well around the log reads faintly (the well token is very light there by design).

## AnalysisBroadcastVisualizer

Commit `60cb951`. File: `src/components/visuals/AnalysisBroadcastVisualizer.tsx`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `I-UVM-2B_TLM_Connections/index.mdx` | line 407, default (call trace) | `PASS — every required gate passed` |
| same | line 484, `section="slow"` | `PASS — every required gate passed` |
| `I-UVM-3C_First_Complete_Testbench/index.mdx` | line 496, `section="slow"` | `PASS — every required gate passed` |
| `E-DBG-1_Advanced_UVM_Debug_Methodologies/index.mdx` | line 440, `section="slow"` | `PASS — every required gate passed` |
| `E-PERF-1_UVM_Performance/index.mdx` | line 473, `section="trace"` | `PASS — every required gate passed` |

All five are unmodified runs. G2 finds 0 word differences. The three `slow` embeds print `REVIEW G14` ("No drawing
isolated in the default state or after the first reveal"), which is true of that section: its first reveal shows
code and a verdict, and its drawing (the FIFO timeline) appears only when the learner picks the FIFO option. The
two trace embeds have `KIT NOTE` lines for the kit-drawn block diagram only, as before the change.

### Idea and focal part

- Call trace (lines 407 and 473): `ap.write(t)` is a loop of ordinary function calls inside the monitor's own
  process, one subscriber after another at one simulation time. On a call step the executing subscriber is
  marked by the kit's own active state, exactly as on the base. On the enter and return steps no part is in a
  state and the monitor's agent is the focal part ("the monitor calls ap.write(t)", "The monitor's next statement
  runs").
- Slow subscriber (lines 484, 496, 440): `write()` is a function, so the waiting goes behind an analysis FIFO, and
  the backlog must be checked before the test ends. Focal part by state: the compile-error verdict for the two
  wrong options; with the FIFO and the end at 45 ns, the unchecked items #2 to #4 ("leaves items #2, #3, #4
  unchecked"); with the end at 110 ns, the FIFO's backlog ("the FIFO holds up to 2 items").

### What changed and why

- The frame is the standard panel. The block diagram is drawn by the kit; its part states are exactly the base's.
- The three subscribers are 214 units wide instead of 170 (same rows, same drawing size, no height change), so
  the port labels (`item_imp`, `analysis_export`) no longer run into the part names (`scb`, `cov`, `log`), as
  they did before. The data token sits a little further along its line so it still clears the call label.
- The step card and the call-order card are neutral glass; the call stack sits in a well and its innermost frame
  (executing now) is cyan. The verdict lines and the checkbox use the figure tokens.
- The FIFO timeline (hand-drawn) is the main redesign: a screen with one recessed lane per row, laid out at the
  width it is shown at, so every label is 11.5 px or more at every width (about 5 px at 390 before). Items
  waiting in the FIFO are lit indigo steps (data); checked items are emerald at rest; items the test ends before
  are rose, dashed and raised; the end of the test is the amber testbench line. The caption under it ("◆ write()
  (zero time) · shaded steps: items waiting in the FIFO · boxes: chk checking an item (✓ done before the end,
  ✕ dashed: unfinished)") still describes it.
- A compile-error verdict is a rose object at full strength; the FIFO verdict is emerald at rest.
- Not changed: every word, value, control and accessible name. A first version replaced the kit's active state
  with a focal mark and marked the scoreboard in error in the bug's last step; both change a part's accessible
  name (the kit says the state in it) in steps the gate does not reach, so both were withdrawn. A jsdom
  comparison of the base file and the new one in 27 states (every trace step, plain, with the bug, reordered, and
  the slow section's options) finds every `aria-*` value, role, title and text equal.

### Heights

After equals before and the reserved height in all 20 measurements (5 embeds, 4 bands), 0 px difference: trace
911 / 911 / 891 / 1307 (desktop / mid / tablet / phone), slow 649 / 649 / 628 / 829. Every operated state is equal
to before, with one deliberate exception for legibility: with the FIFO option chosen at 390, the timeline's labels
grow from about 5 px to 11.5 px and the component is 125 px taller (2166 to 2291 px at 45 ns, 2146 to 2271 px at
110 ns); at 1440 the same states are 3 px shorter.

### Test expectations changed

None. `tests/components/AnalysisBroadcastVisualizer.test.tsx`: 5 of 5 pass. `eslint` clean.

### Lesson-file edits requested

None.

### Kit requests

- `src/components/visual-system/BlockDiagram.tsx`: a part marked by its state (active or error) is the visual
  focus but declares no focal part, and `focusId` cannot name it.
- `BlockDiagram.tsx`: the data token is drawn in literal palette cyan; a transaction handed over is data flow
  (indigo, from the figure tokens).
- `BlockDiagram.tsx`: below 640 px the drawing's text scales down to about 6 px; `phoneFloor` adds the "Scroll
  for the rest" words. Interactives need a phone floor without new words.
- `BlockDiagram.tsx`: side port labels are not checked against the centred part name (solved here by wider parts).

### Unresolved

- The block diagram at 390 is still as small as before (about 6 px text, slight sideways scroll); see the kit
  requests.
- In the bug's last step no part of the drawing is marked; the rose line under it carries the failure. Marking
  the scoreboard needs the kit's error state, which changes its accessible name.
- In the light theme a focal part's body is pale by design, so it stands out mainly by outline, shadow and glow.
- The capture tool does not reach the slow options, the bug or the reorder; they were captured with a separate
  script before and after. On `I-UVM-3C_First_Complete_Testbench` the capture set has 85 of 88 images (a browser
  time limit on that long page); the default state is there at all four widths in both themes.

## AnimatedUvmSequenceDriverHandshakeDiagram

Commit `b8faf36`. File: `src/components/diagrams/AnimatedUvmSequenceDriverHandshakeDiagram.tsx`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `I-UVM-3A_Fundamentals/index.mdx` | line 219, default preset | `PASS — every required gate passed` |
| same | line 386, `initialPreset="responses"` | `PASS — every required gate passed` |
| `I-UVM-3B_Advanced_Sequencing_and_Layering/layered-sequences.mdx` | line 910, `double_get` | `PASS — every required gate passed` (second run; in the first the gate's own "Reveal without predicting" click did not take, so G2 compared revealed strings with an unrevealed page) |
| `I-UVM-3B_Advanced_Sequencing_and_Layering/sequencer-driver-handshake.mdx` | line 92, `missing_item_done` | `PASS — every required gate passed` |
| `I-UVM-3C_First_Complete_Testbench/index.mdx` | line 651, `missing_item_done` | `PASS — every required gate passed` |
| `A-UVM-7_VIP_Construction/index.mdx` | line 414, `missing_item_done` | `PASS — every required gate passed` |
| `E-CUST-1_UVM_Methodology_Customization/index.mdx` | line 1361, `missing_item_done` | `PASS — every required gate passed` |
| `E-DBG-1_Advanced_UVM_Debug_Methodologies/effective-debug.mdx` | line 1188, `double_get` | `PASS — every required gate passed` |
| `E-DBG-1_Advanced_UVM_Debug_Methodologies/hang-lab.mdx` | line 270, `response_hang` | `PASS — every required gate passed` |
| `E-PWR-1_Power_Aware_Verification/index.mdx` | line 429, `missing_item_done` | `PASS — every required gate passed` |
| `E-PYUVM-1_Python_Based_Verification/index.mdx` | line 450, `basic` | `PASS — every required gate passed` |

All eleven are unmodified runs on the committed file. No `REVIEW G14` and no `KIT NOTE` line; G2 finds 0 word
differences.

### Idea and focal part

The frame's own words: "The sequence, sequencer and driver lanes, both code panels and the log all read the same
model step." Every embed asks who is blocked, in which call, and what the log shows. The focal part follows the
state: while stepping, the lane executing now (cyan), or the lane whose step logs an error (rose); once the run
is over, the verdict line (rose for a failed handshake, emerald for a complete one). Before the reveal there is
no trace, so no focal part.

### What changed and why

- The frame is the standard panel; the lanes, the message chart and the log sit on one stage.
- The three lanes (sequence, sequencer, driver) are testbench parts: amber objects at rest, with amber role tags
  at 11 px (they were 9 px). A state's hue wins: the lane executing now is cyan at full strength with a 2 px
  outline; a lane whose step logs an error is rose; a sequence left waiting in a failed run stays rose at rest.
  Before, the lanes were plain outlines and only a cyan border marked the current one.
- Message chart: in a well; each call is an object. The latest call is cyan; calls that carry the item
  (`send_request(A1)`, the item to the driver, a response) are indigo (data flow); the others are neutral glass.
- The UVM log stays the always-dark code screen with its line colours, now recessed in a well. A first version
  drew it as light glass in the light theme; that was withdrawn (code surfaces are always dark, section 2).
- The verdict is a lit object with a 2 px outline, emerald or rose.
- The code line under the sequence and driver lanes now wraps instead of being cut with an ellipsis. Inside the
  new panel the gate measures the cut line's full text box, which ran up to 112 px past the panel (G11) and over
  the sequencer lane (G12) at every width. The whole executing line is now readable.
- Not changed: every word, value, control and accessible name; the scenario picker, code panels, prediction card
  and playback controls (kit).

### Shared parts

`QueueChips` and `UvmLog` are also used by `SequencerArbitrationSandbox` and `VirtualSequencerExplorer`. Both
take one new optional prop, `look="fig"`; without it they render the base markup, line for line.
`VirtualSequencerExplorer` (not in this batch) was captured on its lesson before and after with its log showing
a fatal line, at 390 and 1440 in both themes: the log's HTML is identical and no pixel differs.

### Heights

After equals before and the reserved height in all 44 measurements (11 embeds, 4 bands), 0 px difference, for
example 1263 / 1263 / 1271 / 2218 (desktop / mid / tablet / phone) on `sequencer-driver-handshake`.

Operated states are taller where a lane's code line now wraps (same states measured before and after on
`sequencer-driver-handshake`): step 1 of every preset at 390 is 32 px taller (basic 2998 to 3030); basic step 2,
3046 to 3078 at 390 and 1784 to 1794 at 1440; basic step 8, 3099 to 3115 and 1862 to 1878; the end of
`missing_item_done`, 3516 to 3532 and 2181 to 2197; the end of `response_hang`, 3320 to 3336 and 2018 to 2034.
Other end states are unchanged. At 768 and 1280, where lanes are narrower, the capture tool's timed states grow
by up to about 100 px.

### Test expectations changed

None. `tests/components/AnimatedUvmSequenceDriverHandshakeDiagram.test.tsx`, `VirtualSequencerExplorer.test.tsx`
and `SequencerArbitrationSandbox.test.tsx`: 19 of 19 pass. `eslint` clean.

### Lesson-file edits requested

None.

### Kit requests

None.

### Unresolved

- The taller operated states above are the price of wrapping the code line. The alternative is to keep the
  ellipsis with a gate exception for G11 and G12 on those two lines; a reviewer decides.
- Message chart labels still cut long calls at 390 (`send_request(A…`), as on the base. The gate does not see it
  (it checks step 1, where no call is drawn).
- AFTER captures of nine lessons other than `sequencer-driver-handshake` and `hang-lab` were taken before the
  last two changes (the dark log, the amber lanes); only those two lessons were captured again. Captures are not
  committed, so this matters only to someone reading the capture folders of this run.
- Found, not fixed (shared model, and no word may change in this batch): at step 9 of the clean handshake
  ("item_done(): A1 leaves the request FIFO…") the driver lane reads "driving undefined until t = undefined ns".
  The text comes from `src/lib/uvm-sequencer-model.ts` (`driverView`), unchanged from the base.

## ObjectHandleVisualizer

Commits `a719273` and `745fc1d` (a type-only follow-up found by the end-of-job type check; no emitted code
changes). File: `src/components/visuals/ObjectHandleVisualizer.tsx`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `I-SV-1_OOP/copying-and-cloning.mdx` | line 135, trace, four scenarios | `PASS — every required gate passed` |
| `I-SV-1_OOP/index.mdx` | line 78, trace (aliasing) | `PASS — every required gate passed` |
| same | line 199, trace (static count) | `PASS — every required gate passed` |
| same | line 287, trace (null and garbage) | `PASS — every required gate passed` |
| same | line 943, bug | `PASS — every required gate passed` |
| `I-SV-9_Why_UVM/index.mdx` | line 100, bug | `PASS — every required gate passed` |
| `I-UVM-2B_TLM_Connections/index.mdx` | line 464, bug | `PASS — every required gate passed` |
| `I-UVM-3A_Fundamentals/index.mdx` | line 1127, bug | `PASS — every required gate passed` |
| `I-UVM-3B_Advanced_Sequencing_and_Layering/layered-sequences.mdx` | line 417, bug | `PASS — every required gate passed` |
| `I-UVM-3C_First_Complete_Testbench/index.mdx` | line 1653, bug | `PASS — every required gate passed` |
| `I-UVM-5_UVM_Container_Classes/index.mdx` | line 816, trace (shallow and deep copy) | `PASS — every required gate passed` |
| `A-UVM-6_Scoreboards_and_Reference_Models/index.mdx` | line 537, bug | `PASS — every required gate passed` |
| `A-UVM-7_VIP_Construction/index.mdx` | line 481, bug | `PASS — every required gate passed` |

All 13 are unmodified runs, taken after the file's last edit to anything that runs. After the type-only
follow-up the unit tests, the jsdom comparison and the gates of one trace embed (`copying-and-cloning`) and one
bug embed (`I-SV-9_Why_UVM`) were run again and pass. Two of the 13 (lines 199 and 287 of `I-SV-1_OOP`)
first lost their browser while other browser jobs ran on the machine (`Browser measurement incomplete:
browserContext.close: Target page, context or browser has been closed`); the same unmodified runs passed when the
machine was quiet. G2 finds 0 word differences. The eight bug embeds print `REVIEW G14` ("No drawing isolated in
the default state or after the first reveal"), which is true of that mode: its default state is the failing log
and the code, and the heap drawing appears only after the third hint or after a fix is chosen. No `KIT NOTE`
lines.

### Idea and focal part

- Trace embeds: a handle is an arrow to an object, and copying a handle does not copy the object ("Amber pills
  are handle variables, boxes are objects, arrows are handles. ▲ marks what this step changed"). The focal part
  is what the step changed, as the ▲ already names it: a new object, a re-pointed handle (its arrow), a changed
  field, the static count, or the printed line when nothing in the heap changed. Before the first object exists
  the null handles are focal; while a prediction is open, the prediction is.
- Bug embeds: "The scoreboard's expected items changed after it stored them". The focal part is the failing
  scoreboard log by default, the one shared object after the third hint ("Three stored handles, one object."),
  and after a fix either the still-shared object (wrong fix) or the verdict.

### What changed and why

- Both modes sit in the standard panel; the heap is a recessed well.
- Handle variables are amber pills in every state (testbench variables, and the caption calls them amber). On
  the base a changed pill turned cyan, against its own caption; now the pill stays amber at full strength and its
  re-pointed arrow is the cyan part.
- Objects are indigo boxes (data). The object a step creates is lifted; an object that several stored handles
  share is rose (the error the lesson is about), with rose arrows; an unreachable object stays the dashed grey
  box marked ⊘ GC.
- A handle at rest is a neutral line. Only this step's change is cyan.
- Text in the drawing no longer scales with it: it stays at about 11.5 px or more at every width (it was as
  small as 7.9 px in the fix heap at 1440 and about 8 px at 390). Pills and boxes widen to hold it. Where the two
  object columns no longer fit side by side (390), the second column stacks under the first and its arrows arrive
  from the right; the order in which objects are read is the model's, as before.
- The step card turns rose on an error; the selected fix is cyan; the verdict is emerald (accepted) or rose
  (rejected); the masked heap is a dashed amber placeholder (a prediction).
- The simulation log, the scoreboard log and the code stay the dark code screen with their own line colours.
- Words, `aria-*` values, roles and `<title>` texts are equal to the base in 205 states compared in jsdom (194
  trace states: every scenario and step of the five trace embeds, prediction open and revealed; 11 bug states:
  default, wrong suspects, the three hints, found, each fix).

### Heights

After equals before and the reserved height in all 52 measurements (13 embeds, 4 bands), 0 px difference. Trace
embeds: 1064 / 1088 / 1220 / 1386 (desktop / mid / tablet / phone) for `copying-and-cloning`; 916 / 916 / 1096 /
1162, 1124 / 1124 / 1232 / 1377 and 944 / 944 / 1124 / 1218 for lines 78, 199 and 287 of `I-SV-1_OOP`; 1064 /
1088 / 1220 / 1338 for `I-UVM-5`. Bug embeds: 723 / 723 / 723 / 875 in all eight.

Operated states are taller where the text grew, and only there:

- Trace heaps that hold objects, at 390: 62 to 66 px taller; up to 129 px on some steps of line 287 (four stacked
  objects). At 1440 every trace step has the height it had.
- Bug, heap after the third hint, at 390: 22 px taller.
- Bug, heap beside the fixed code, at 1440: 11 to 14 px taller.

### Test expectations changed

None. `tests/components/ObjectHandleVisualizer.test.tsx`: 5 of 5 pass. `eslint` clean.

### Lesson-file edits requested

None.

### Kit requests

None.

### Unresolved

- The taller operated states above are the price of legible heap text; a reviewer decides whether the stacked
  column at 390 is the right trade.
- At 390, with four or five stacked objects, the field arrows that loop down the right edge run close together
  (three lines within about 20 px). Each still ends on its own object with its own arrowhead.
- The capture sets were taken before the file's last edit (which only restored the objects' reading order in the
  stacked layout). The operated states were shot again after it at 390 and 1440 in both themes and looked at;
  the capture folders were not retaken. Captures are not committed.

## SequencerArbitrationSandbox

Commit `d308803`. File: `src/components/exercises/SequencerArbitrationSandbox.tsx`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `I-UVM-3B_Advanced_Sequencing_and_Layering/sequence-arbitration.mdx` | line 198, default props | `PASS — every required gate passed` |
| `I-UVM-3B_Advanced_Sequencing_and_Layering/index.mdx` | line 189, default props | `PASS — every required gate passed` |
| `I-UVM-3B_Advanced_Sequencing_and_Layering/coordinated-attack-lab.mdx` | line 915, default props | `PASS — every required gate passed` |
| `I-UVM-3B_Advanced_Sequencing_and_Layering/interrupt-handling.mdx` | line 471, default props | `PASS — every required gate passed` |

All four are unmodified runs, taken after the file's last edit. G2 finds 0 word differences. No `REVIEW` and no
`KIT NOTE` lines.

### Idea and focal part

"Three sequences compete for one driver. Pick a scenario or edit the sequences, predict the grant, then read why
the sequencer chose it." Before the reveal nothing is focal: the grants do not exist yet. After it, the focal
part is the grant the question asks about, as the question words it:

- generated questions ("which sequence receives grant #2 at t = 10 ns?", "what is the chance that B wins?"): that
  grant;
- `lock()` ("Who receives grant #2 at t = 10 ns?"): grant #2;
- `Forgot unlock()` ("When does C get its first grant?"): C's first grant;
- `grab vs lock` ("A unlocks at 30 ns. Who gets the sequencer next?"): the first grant at or after 30 ns.

Its bar in the timeline is the one focal part and its decision card rests in the same hue. A run with no grant
at all has the verdict line as its focal part. The four lessons differ only in which preset or edit their prose
sends the learner to; the rule is the same in each.

### What changed and why

- The frame is the standard panel.
- The three sequence editors are testbench parts: amber objects at rest, each with an amber `SEQ` tag at 11 px
  (it was 9 px; the legend keeps its height).
- The grant timeline is redrawn on a recessed screen and laid out at the width it is shown at, so its text no
  longer scales with the drawing: every label is 11.5 px or more (it was 4.2 px at 390 and 9.8 px at 1440). An
  item on the driver is an indigo object (data flow); the asked grant is cyan, lifted. On the base the bars were
  sky, violet and emerald by sequence (protected hues used as categories); the rows are now told apart by name
  and position. A lock or a grab is a dashed neutral box with its word ("🔒 lock", "⚑ grab"; it was amber). On a
  phone, a long run puts the row names above their lanes so the axis takes the full width, and the key wraps by
  its parts (the text content is the same string).
- The verdict line ("Grant order: …") is emerald when every sequence finished without an error and rose
  otherwise. It was amber; that branch is an error (`SEQFINERR`) or a stop, and amber is the testbench hue here.
- Decision cards are neutral glass; the asked grant's card rests in cyan. The queue chips and the UVM log use the
  shared parts with `look="fig"` (neutral chips, a blocked entry dashed rose; the dark log in a well).
- The seed check's observed-share bar is a neutral solid in a well (it was cyan, which means active); its values
  stay printed beside it.
- Pickers, the code panel, the prediction card, the seed controls and the release checkbox are as before.
- Words, `aria-*` values, roles, test ids, form values and each drawing's text are equal to the base in 206
  states compared in jsdom (every preset before and after the reveal, every prediction option committed, the five
  modes in each preset, lock and grab on each sequence with and without the release, priority, item count and
  start edits, the interrupt-handling edit, a run with no items).

### Heights

After equals before and the reserved height in all 16 measurements (4 embeds, 4 bands), 0 px difference: 1662 /
1781 / 1836 / 2694 (desktop / mid / tablet / phone). Measured again after the file's last edit on two of the four
lessons: 0 px.

Revealed states are taller, and only through the timeline:

- at 390: 114 px taller in every revealed state; 161 px in `Forgot unlock()` and `grab vs lock` (row names above
  the lanes);
- at 1440: 11 to 12 px taller in every revealed state.

The editor state with the release checkbox (before the reveal) is unchanged at both widths.

### Test expectations changed

None. `tests/components/SequencerArbitrationSandbox.test.tsx`: 8 of 8 pass. `eslint` clean.

### Lesson-file edits requested

None.

### Kit requests

None.

### Unresolved

- The taller revealed states above are the price of a readable timeline on a phone; a reviewer decides.
- On a phone the timeline has two layouts (row names beside the lanes, or above them for a long run). One layout
  everywhere would cost height in the short runs.
- The verdict line's change from amber to rose is a colour-meaning decision (error, not testbench); the same
  decision was taken in `DebuggingSimulator`.
- The capture tool does not reach the revealed states; they were captured before and after with a separate script
  at 390 and 1440 in both themes. Captures are not committed.

## Independent review and closing (2026-12-07)

Batch 1 is part B of checkpoint 39. Three reviewers took three components each on one shared capture set, and one
art director looked at parts A and B together. Then one fix round per component, a check by someone who had not
made the fixes, a closing round, and a re-gate of every embed of the changed components on 2026-12-08.

- Decisions: the reviewers gave 34 rulings and art direction 17 (parts A and B). Five decisions of this batch were
  overturned: the dashed full-length slot for a never-generated value (both solver components); in
  `CoverageCrossExplorerVisualizer` the first of six tied cells as focal, the indigo coverage curve and the closure
  outline that ran into the words; and `VIPReuseVisualizer` keeping its base layout. The taller operated states
  and wrapping instead of an ellipsis were accepted.
- Findings: 14: 4 faults, 6 minor, 4 kit notes. `DebuggingSimulator`, `SequencerArbitrationSandbox` and
  `AnimatedUvmSequenceDriverHandshakeDiagram` had none.
- Closing round: 4 more items (RB.1 to RB.4), all closed.

| Finding | Component | Severity | What | Outcome |
|---|---|---|---|---|
| F4.1 | `ObjectHandleVisualizer` | fault | The "▲ " changed-mark prefix overflowed pills and object boxes | fixed (`c2c59082`) |
| F4.4 | `ObjectHandleVisualizer` | minor | Heap contents crowded the well's edges at 390 | fixed (`c2c59082`) |
| F4.2 | `ConstraintSolverExplorer` | fault | A never-generated value was drawn as a full-length bar | fixed (`03c3094d`) |
| F10.3 | `ConstraintSolverExplorer` | minor | Distribution rows left the left half of each row empty | fixed (`03c3094d`) |
| F4.3 | `ConstraintSolverHeatmapVisualizer` | fault | A 0.0% value was drawn as a full-length heavy dashed bar | fixed (`c0d1163a`) |
| F5.1 | `VIPReuseVisualizer` | fault | The revealed drawing was the old kit diagram, 6.75 px text, cut off on a phone | fixed: own wide and tall drawings (`febba28b`, `d7954feb`, `17d3877b`) |
| F5.2 to F5.4 | `CoverageCrossExplorerVisualizer` | minor | Focal cell among ties; closure outline into the words; indigo curve | fixed (`6d245a90`) |
| F6.1 | `AnalysisBroadcastVisualizer` | minor | The 45 ns "test ends" line ran into the #2 label on a phone | fixed (`de55f24a`) |
| RB.1, RB.2 | `ObjectHandleVisualizer` | closing | Heap stacked into one column at 1440; ▲ at 9.77 px on a phone | fixed (`495f5249`) |
| RB.3 | `ConstraintSolverExplorer` | closing | The never-generated stub still read as a short bar | fixed (`b542085f`) |
| RB.4 | `ConstraintSolverHeatmapVisualizer` | closing | The ring round 0.0% was uneven and touched the % | fixed (`8e250659`) |

After the closing check, captures at 1440 showed the tall VIP drawing in a wide column. Cause: the screenshot
itself briefly resizes the page to 1x1, and the shape hook followed it one render late. Fix `17d3877b`: both
drawings are rendered and a CSS container query shows one (wide from 496 px); the hidden one is `display:none`.
No word changed. A capture of E-SOC-1 that hung for 95 minutes is the capture tool's cost on a very long page, not
this component.

### Heights

`VIPReuseVisualizer`'s revealed states on a phone are taller by design: the tall drawing adds about 276 px after
the reader reveals, in all four embeds. Its default state and its reserved height are unchanged (default captures
pixel-identical; on I-SV-9 reserved and rendered are 540, 540 and 756 px at desktop, mid and phone). Every other
changed component measures within 4 px.

### Rulings on the gate

- `VIPReuseVisualizer`: the kit's "Scrollable diagram: …" accessible name is gone with the new layout; the
  reviewers granted a G2 exception for it (see the lead's ruling below).
- `ObjectHandleVisualizer` (eight bug embeds) and `AnalysisBroadcastVisualizer` (slow-subscriber embeds): the REVIEW
  G14 line "No drawing isolated" is not a failure.

### Gates on the candidate (re-gate, 2026-12-08)

The changed components were gated with `--only` in every embed outside F2C (48 runs together with
`ForkJoinVisualizer` and `FsmEdgeStepper`). Two failed; the lead ruled on both on 2026-12-08:

- `VIPReuseVisualizer`, all four embeds: G2 fails. Ruling: accepted. The difference against the base is (i) the
  tall drawing, which is in the page but not rendered at this width (`display: none`) and which the gate's word
  collector counts, and (ii) the kit's "Scrollable diagram" label, gone because the drawing no longer scrolls. A
  reader sees and hears no added or changed word. The reviewers had already granted (ii).
- `CoverageCrossExplorerVisualizer@931` (I-SV-3A): G14 failed for a missing design declaration, because since the
  tie fix (F5.2) the opening view has no focal cell. Ruling: the reason is recorded in
  `../reports/I-SV-3A_Functional_Coverage_Fundamentals.md` ("no focal part: in this embed's opening view the bins
  tie, so no cell is raised; review finding F5.2"); the `--only` gate for this embed now passes G14.

The kit notes of this review are listed once in `../REVIEW-QUEUE.md`, under "Kit requests".
