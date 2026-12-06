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
