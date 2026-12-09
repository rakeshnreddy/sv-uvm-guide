## RaceConditionDebugger

Commit `9acdfd3e`. File: `src/components/visuals/RaceConditionDebugger.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`. The kit parts it uses (`CodeTrace`, `PredictionPrompt`,
`OutcomeGroups`, `SegmentedControl`, `StepWaveform`, `ValueChip`, `FidelityBadge`) were not edited.

### Idea and focal part

- F3C `index.mdx` @319, `<RaceConditionDebugger />` (shift-register bench). The words around it ask the reader to
  flip `=` and `<=` on the two benches, predict whether every order agrees, then read "What the experiments show":
  a race needs a blocking write that another process reads on the same edge, and deterministic is not the same as
  correct. The point is the verdict, whether every legal order gives the same result. Focal part: the verdict line
  (`data-fig-focus="verdict"`), "Race: …" or "Deterministic: …".
- F3B `index.mdx` @781, `<RaceConditionDebugger bench="nba-writers" />`. The words ask the reader to switch the Code
  form between one process and two processes, confirm the verdicts for rows 2 and 3, and "notice which form can end
  the slot with a different value of `a`". The point is the outcomes across every legal order. On this bench those
  are drawn by the kit's `OutcomeGroups`, which this job did not edit, so this file has no focal part of its own on
  this bench; the parts it owns here (panel, bench tabs) are at rest.

### What changed

- Frame: the standard figure panel (`glass-liquid fig-panel`), with the tier field.
- Bench tabs: the selected bench is a lit cyan object (cyan means active), the others have the neutral outline
  (`border-fig-generic`).
- Verdict (focal, shift and handoff benches): a lit object at full strength, raised (shadow offset 7) with a glow,
  emerald when every order agrees and rose for a race. It was a flat tinted box in literal emerald and rose.
- Outcome cards: a part in a state at rest (40% of the hue over an opaque card base, full-strength outline),
  emerald when the outcome matches the hardware reference and rose when it differs. Their match line uses
  `text-fig-emerald-text` / `text-fig-rose-text` in place of the literal classes of `comparisonStyles` (glyphs and
  words from `comparisonStyles` unchanged).
- "Hardware reference:" label: `text-fig-teal-text` (teal means expected; the line carries the EXP values).
- "Deterministic is not the same as correct" note: rose at rest (it reports a result that differs from hardware), in
  place of literal amber.
- Run cards of "Compare two executions": neutral glass with the lit rim over the card base. The step where the runs
  split is tinted with the cyan fill and a 2 px cyan inset edge, the same hue as the waveform cursor that marks it,
  in place of literal amber.
- Advanced #0 tray: a well (inset shadow, neutral outline). Checkbox accent cyan in place of amber.
- The `use =` / `use <=` buttons on the dark code screen are unchanged. The code screens stay dark in both themes.
- No border width, padding or margin changed.

### Proof (words and behaviour)

In jsdom, the base file (`git show 42ed5f9d:<file>` as an untracked scratch copy beside the component, so its
relative imports resolve) and the new file were rendered side by side and driven by the same seeded walk. Each step
compared, for every element in DOM order, its own text, every `aria-*` value, role, title, test id, name, type, id,
for, tabindex, hidden, open, disabled, href, and input values and checked state, plus the whole text. Actions: click,
Enter, Space on every enabled control on screen (tabs, code buttons, segmented options, radios, lock in, reveal,
try again, the advanced toggle and its checkboxes, the Assumptions summary).

- Coverage: both embed configurations (no props, and `bench="nba-writers"`), 12 seeded walks of 80 steps each:
  1,944 states compared. The walks reached the race verdict in 198 states, the deterministic verdict in 79, the
  "not the same as correct" note in 20, the run comparison in 198, the #0 tray in 855, and the NBA outcome groups.
- Result: 0 differences (run on the final file, after the last edit).
- The check catches a change: with "Hardware reference: " changed to "Hardware ref: " in a copy of the base, 277
  states reported a difference (every state that shows that line).
- The scripts and the base copies were scratch files, deleted, not in the repository.

### Heights

Captures at 390 and 1440 in both themes, default plus the seven operated states the capture tool finds, 32 per
embed. Every AFTER height equals its BEFORE height (0 px difference) in all 64 captures:

| Embed | State | 390 before / after | 1440 before / after |
|---|---|---|---|
| F3B @781 | default | 931 / 931 | 687 / 687 |
| F3B @781 | Assumptions open, NBA bench and its options | 1283 / 1283 | 863 / 863 |
| F3B @781 | Two-flop shift register tab | 1247 / 1247 | 832 / 832 |
| F3B @781 | TB drives the DUT input tab | 1299 / 1299 | 904 / 904 |
| F3B @781 | Lock in prediction | 1762 / 1762 | 1198 / 1198 |
| F3C @319 | default | 895 / 895 | 656 / 656 |
| F3C @319 | Assumptions open, shift tab | 1247 / 1247 | 832 / 832 |
| F3C @319 | TB drives the DUT input tab | 1299 / 1299 | 904 / 904 |
| F3C @319 | NBA bench and its options | 1283 / 1283 | 863 / 863 |
| F3C @319 | Lock in prediction | 1762 / 1762 | 1198 / 1198 |

The defaults equal the reserved heights in `lazy-mdx-interactives.ts` (base 895 / 656, `nba-writers` variant 931 /
687). The capture tool's operated states end on the NBA bench, so they never show this file's own verdict, outcome
cards or run comparison. I took extra Playwright captures of F3C after the edit (`after-extra/`): race revealed
2396 (390) / 1469 (1440), deterministic revealed 1161 / 882, #0 on Stage B revealed 1433 / 1082, the same in both
themes. There is no BEFORE capture of these three states; no box changed padding, border width or text, so I expect
the same heights, but that is not measured. No operated state was made taller on purpose.

### What I looked at

Contact sheets and compare sheets of both embeds, the F3C states sheet at 1440, and the extra captures at full size:
race revealed at 1440 dark and 390 light and 390 dark, #0 not-correct at 1440 light. The verdict reads as the lit
part in both themes; the outcome cards read as emerald and rose at rest; the split step and the waveform cursor share
the cyan; the code screens stay dark. In the extra captures the site's sticky header covers the top of the
component (a capture artifact of my script, not the page).

### Gates (unmodified `--only` runs after the last edit, base `42ed5f9d`)

| Embed | Last line |
|---|---|
| F3C @319 | PASS — every required gate passed |
| F3B @781 | PASS — every required gate passed |

The first F3C run (before the last edit) failed G5: the emerald outcome card's outline at 70% was 2.52:1 in light
mode, and the `ValueChip` labels d, q1, q2 on that card's tint were 4.47 to 4.50:1. Fix: full-strength outlines and
an opaque card base under the rest gradient. After it G5 passes (texts min 4.84:1, marks min 4.26:1). On F3B, G5
measured 0 texts and 0 marks and G17 checked 0 views: the gate's revealed state on the NBA bench shows only kit
parts, so the gate does not measure this file's verdict there.

### Checks

- Unit tests: `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`, 47 of 47
  pass. No test was changed.
- `eslint --max-warnings 0` is clean on the component.
- `npx tsc --noEmit -p .` printed nothing (exit 0) for the whole tree at that moment.

### Decisions a reviewer may overturn

- Outcome cards take the state hue at rest (emerald match, rose differs) instead of neutral glass.
- The "Deterministic is not the same as correct" note is rose (differs from hardware), not amber. Amber means Z and
  testbench.
- The split step in the run lists is cyan to match the waveform cursor, not amber.
- The #0 checkbox accent is cyan (a set option), not amber.
- On the F3B embed there is no focal part in this file: the outcomes the words point to are the kit's
  `OutcomeGroups`.

### Unresolved

- `OutcomeGroups`, `PredictionPrompt`, `CodeTrace` and `StepWaveform` (kit) keep their current look; the F3B point
  (outcomes across orders) lives in `OutcomeGroups`.
- The `use =` / `use <=` buttons keep their literal cyan classes on the dark code screen (unchanged lines; G7 counts
  them as existing palette).
- No BEFORE capture exists for the revealed shift-bench states; their heights after are listed above, not compared.
- Captures are not committed (`test-results/design-previews/batch-4/RaceConditionDebugger/{before,after,after-extra}`).
