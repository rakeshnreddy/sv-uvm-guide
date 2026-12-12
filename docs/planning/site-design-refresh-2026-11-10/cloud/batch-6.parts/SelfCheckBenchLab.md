## SelfCheckBenchLab

Commits `48677920` (the restyle), `748dfb4b` (focal overlays inside their own boxes, so the gate can measure them) and `aaf4d3a3` (the matrix wrapper keeps the reserved height). File: `src/components/visuals/SelfCheckBenchLab.tsx`. Base commit for every gate run:
`196de72c7eb51089720bba50e128d9bded559731`. No test file, lesson, kit, gate, exceptions, baseline or other source file
was edited. The lab has no parts of its own under `src/components`: it imports only kit parts (`BlockDiagram`,
`CodeTrace`, `CycleWaveform`, `HintLadder`, `MutationMatrix`, `PlaybackControls`, `PredictionPrompt`,
`SegmentedControl`, `VisualFrame`), which keep their own look (S8). The one kit prop it newly passes is
`BlockDiagram`'s existing `focusId`.

### Proved in

All four embeds are in `content/curriculum/T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx` (the lesson is
unchanged since the base, so the lines are the base lines).

| Embed | Props | Gate, last line |
|---|---|---|
| @375 | `mode="step" preset="smoke"` | PASS, every required gate (16:31 to 16:48) |
| @512 | `mode="matrix" scope="plan"` | PASS, every required gate; REVIEW G14 "No drawing isolated" at 1440 in both themes (S1) |
| @722 | `mode="debug"` | Not measured: two runs, both lost the browser measurement to timeouts (G2 and G7 pass; G5, G6 and G11 to G17 read "Browser measurement incomplete") |
| @1497 | `mode="matrix"` | FAIL, 1 of 11: G5 "6 unmeasured" (0 below floor); REVIEW G14 "No drawing isolated" at 1440 in both themes (S1) |

Every run used `--base 196de72c7eb51089720bba50e128d9bded559731 --url http://127.0.0.1:3210 --only 'SelfCheckBenchLab@<line>'`,
one at a time through `scripts/browser-slot.sh`. The lines above are from unmodified runs after the last edit
(`aaf4d3a3`, a class change of the matrix wrapper that step mode and the clinic do not render).

- The machine was overloaded for the whole gate stage (load average 150 to 190, swap 8 to 10.4 GB of a 12 GB line;
  memory free 47 to 60%, disk free 15 GB). Six earlier runs (@375 twice, @512 twice, @722, @1497) lost G5 and G11 to
  G17 to Playwright timeouts (`page.screenshot` 60 s, `locator.screenshot` 45 s, `page.goto` 180 s) and are not
  counted. @722 was run after the restyle and retried once; both runs timed out, so it has no gate result.
- @1497 G5: the 6 unmeasured samples are the headers of the kit matrix's columns 3 to 5 at 390 in both themes
  ("BUG=3, sum moves on idle cycles", "an extra pipeline stage", "a and b swapped"). At 390 those columns sit behind
  the kit `MutationMatrix`'s own horizontal scroller, as they did before the restyle (BEFORE captures at 390 show only
  the first two columns). This is the same case as batch 5's G5 ruling on text behind a base scroller; 0 samples fell
  below the floor.
- First run of @512 (before `748dfb4b`): G17 "default focal part has no measurable outline". The plate was a
  -6 px overlay that the gate counted outside the matrix's region. `748dfb4b` puts each overlay inside a wrapper of its
  own; the next complete runs measured the focal outline at 6.56:1 (light) and 7.30:1 (dark).

### Idea and focal part

From the lesson's words around each embed and the lab's own title:

- @375, step mode, "Send, sample, check: where does each result go?". The lesson: "Predict on which edge the checker
  sees the result of `send(1, 2)`, then what `exp_q` holds after edge 6". Idea: a result reaches the checker two edges
  after its `send()`, and meets the expectation waiting in `exp_q` there. Focal part: the checker block of the anatomy
  diagram (`focusId="chk"`, the kit's own focal prop; the lesson's self-checking loop figure names the same part,
  `focus="compare"`). When the checker is in a state (active, ok on a match, error on a mismatch) the kit draws the
  state instead and declares no focal part, as section 14 says. The `exp_q` strip, the counters and the readout rest.
- @512, matrix mode with `scope="plan"`, "Which test kills which mutant?". The lesson: "With the carry bit stuck at 0
  (`BUG=1`), does any test other than `corners` fail? With the off-by-one (`BUG=2`), does any test let it escape?
  Press each cell of the lab below to predict". Idea: each mutant has a target test in the plan, and the matrix of
  runs shows which tests catch it. Focal part: the matrix (`data-fig-focus="matrix"`). The point is in two of its
  columns, but the kit's `MutationMatrix` cannot mark a column, so the matrix as a whole is the focal object.
- @722, debug mode, "Read the log back to its cause". The lesson: "For each case, read the log and predict which row
  of the table it matches before you select the suspect line". Idea: the symptom in the log leads back to one line of
  `tb_top`. Focal part: the case's simulation log (`data-fig-focus="symptom-log"`), in its error state, the choice
  SubroutineLab and PrintingLab made for their debug katas.
- @1497, matrix mode, the whole matrix with the hold row. The lesson: "Predict every new cell before you reveal, then
  answer the lab's question, *with the hold check on, which rows catch `BUG=3`?*". Focal part: the matrix, as in @512
  (the `BUG=3` column carries the point; same kit limit).

### What changed and why

- **Panel.** The three `VisualFrame`s get `fig-panel` (the tier field behind the lab). No size change.
- **Focal parts.** @375: the kit draws the checker at full strength, raised, with a heavier outline and a glow.
  @512 and @1497: the matrix sits on a raised neutral glass plate (`bg-card` with the quiet gradient, `fig-generic`
  outline, a 1.5 px ring in the primary neutral, shadow offset 7, a soft neutral glow). The plate is an absolutely
  placed div 6 px outside the matrix, behind it (`isolate`, `-z-10`), so it takes no layout and covers nothing.
  @722: the dark code screen of the log is drawn on a plain div behind the log's content, with a rose outline, a
  1.5 px rose ring, shadow offset 7 and a soft rose glow; the log's own box keeps its 1 px border (transparent), so
  nothing moves. Neither outline is on a button or a `figure`, and neither class carries `--fig-well` (S4).
- **`exp_q` strip.** The container is a recessed well. Each chip is an object (lit rim, shadow offset 3) in its
  protected hue: held expectations teal (expected) at rest, dashed as before; the chip a step pushes is teal at full
  strength with the 2 px cyan ring of an active part (it had `ring-cyan-400`); a popped chip takes its verdict's
  state at full strength, emerald for a match and rose for a mismatch; an X result counted as a pass is rose at rest
  with the kit's X hatch (it was amber). The push and pop animations and their test-checked classes are kept.
- **Counters.** `pass_cnt` is an emerald object at rest; `fail_cnt` is rose at full strength (error) once above 0,
  neutral glass at 0.
- **Readouts and notes.** The step readout (narration box) and the two hold-check notes are neutral glass (the notes
  were cyan-tinted; cyan means active).
- **Error parts at rest.** The dead-clock box, the clinic's case card and the "Why it escaped" note are rose objects
  at rest (40% of the rose body, `fig-rose` outline, lit rim); the ✕ of the dead clock takes `fig-rose-text`.
- **Containers.** The matrix's detail panel (the run of a selected cell) is a recessed well.
- **Clinic verdicts.** The diagnosis line and the grade lines use `fig-emerald-text` and `fig-rose-text` (were literal
  emerald and rose); the `BUG=1` line's △ outcomes use `fig-amber-text` (were literal amber). The grade box is an
  emerald object at rest when the fix is accepted and a rose object at rest when it is not (both rejections were
  amber).
- **Not changed.** Every button keeps its look and its `min-h-10` or `h-10` (S2): "Reveal the runs" (amber, the
  prediction card's look), "Rerun with this fix" and "Next case" (filled), the folded prediction line (amber, the
  kit card's look), the suspect buttons on the dark code screen, the fix choices and the checkboxes. The log lines
  keep the code screen's colours (S5). Kit parts keep their own look.

### Proof

Words and behaviour unchanged, in jsdom: the base file (`git show 196de72c:src/components/visuals/SelfCheckBenchLab.tsx`,
copied into the git-ignored `test-results/proof-selfcheck/`) and the new file rendered side by side, each in its own
`form` (so radio groups of the same name stay apart), the same action applied to both, timers advanced together, and
the two compared after every action:

- Seeded random walks over whatever controls are on screen (buttons, radios, the scrubber, the speed select, summaries,
  the diagram's selectable blocks by click and Enter): 9 configurations (the four embeds, and step mode with no
  preset, with `ask="edge"`, with `ask="queue"`, with `focus="anatomy"`, and `preset="hold" bug="3"`) × 6 walks × up to
  80 actions: 4,374 compared states, 0 differences.
- Scripted clinic walk: each of the 7 cases, its waveform opened, every suspect line pressed, and for the culprit
  every fix chosen and rerun; the hints: 395 states, 0 differences.
- Scripted matrix walk: both matrix embeds, every cell predicted once or twice, revealed, every cell selected and
  stepped; in the full matrix the hold question answered or revealed without an answer, the check ticked, every cell
  selected again, the prediction folded: 207 states, 0 differences.
- Scripted step walk: step mode with `preset="smoke"` and with no preset, each of four options locked in for each
  question, every step scrubbed, then `BUG=1` and `BUG=2` scrubbed through: 320 states, 0 differences.
- In all, 5,296 compared states, 0 differences.
- Compared at every state, in document order: every element with its own text or a semantic attribute (every
  `aria-*`, role, title, `data-testid`, name, for, type, value, open, hidden, disabled, tabindex, href, min, max, step,
  id; ids normalised in order of appearance), the live value, checked and disabled state of every input, select and
  option, whether each details element is open, which element of each lab last took focus, and the whole text. Class,
  style and `data-fig-focus` are left out, and nesting depth counts only recorded elements (the two paint-only divs,
  the matrix wrapper and the overlays, have no text and no semantic attribute).
- After `748dfb4b` the proof ran again with 1 seeded walk of 15 actions per configuration plus the three scripted
  walks: 1,066 states, 0 differences. `aaf4d3a3` changes one class string and was not proved again.
- Mutant check: the same run with two phrases changed on the base side ("Why it escaped", "Fix rejected by the model")
  and 2 walks per configuration reports 200 of 2,380 states (the step walk never shows either phrase).

### Heights

The default state keeps the reserved height (`lazy-mdx-interactives.ts`: step 2602 / 1626, plan matrix 599 / 687,
debug 1205 / 1463, matrix 728 / 872 at desktop / phone) at both captured widths, before and after:

| Embed | 1440 before | 1440 after | 390 before | 390 after |
|---|---|---|---|---|
| @375 | 2602 | 2602 | 1626 | 1627 (1 px: a scale-1 screenshot rounds up) |
| @512 | 599 | 599 | 687 | 688 (same) |
| @722 | 1205 | 1205 | 1463 | 1463 |
| @1497 | 728 | 728 | 872 | 872 |

Operated states: every AFTER capture of the reveal sets has the height of its BEFORE capture (86 of 86 in the
`--reveal` set, 20 of 20 in `--debug-reveal`, 0 px difference). The quick look at 1440 (both themes) measured the
same heights in both themes for every operated state it took (both questions answered and stepped: 3313, 3333; plan
matrix revealed 759, a cell 1010 and 3097; clinic 1233, 1776, 1548; full matrix with the hold check 1505, a cell
1776). No state grew: no text under 11 px was changed.

After the two fixes (`748dfb4b`, `aaf4d3a3`) the heights were measured again with a scratch script (no screenshots;
390 and 1440, dark; the first full pass at 1440 measured both themes the same): defaults 2602 / 599 / 1205 / 728 at
1440 and 1626 / 687 / 1463 / 872 at 390, the reserved heights; the operated states at 1440 are the same numbers as
above. `748dfb4b` alone made the two matrix embeds 6 px taller (605 and 734 at 1440, 693 and 878 at 390): the frame's
`space-y-4` rule reset the wrapper's negative bottom margin. `aaf4d3a3` makes both wrapper margins important and
brings them back to the reserved heights.

### Captures and looking

- AFTER captures are in `test-results/design-previews/batch-6/SelfCheckBenchLab/after/` (same tools and states as
  BEFORE): `F2E_First_Self_Checking_Testbench--reveal` (capture-b6b on @722 and @1497, max-states 40),
  `F2E_First_Self_Checking_Testbench--debug-reveal` (reveal-shots `--steps debug` on @722). The stock walk was not run: under this load it would have taken many hours, so it was dropped after the reveal sets (see Unresolved).
- The machine was under heavy load during the AFTER runs (load average 45 to 80). The `--reveal` run took 4 h 48 min
  against 12 min for BEFORE and lost 5 views to the tool's 90 s screenshot limit (@722 at 1440 in both themes after
  its first states, @1497 at 390 light after state 2 and at 1440 in both themes after state 22): 86 captures against
  152. The `--debug-reveal` run (4,000 px window, see below) is complete: 20 of 20.
- From the `--debug-reveal` run on, the tools ran unedited with a 4,000 px tall browser window set by a preload
  (`tall.cjs`, scratch), as cloud batch 1 did; only the viewport height changes.
- After `748dfb4b` and `aaf4d3a3` the clinic (@722) and the full matrix (@1497) were captured again at 1440 and 390 in
  both themes (scratch, `test-results/proof-selfcheck/seefix/`) and looked at: the symptom log is the one raised part
  of the clinic with its rose ring, the plate reaches 6 px outside the matrix inside the frame's padding, and nothing
  else moved.
- Looked at: the compare sheets of both sets; full-size images at 390 (dark, both questions answered and stepped;
  the clinic with a wrong suspect and three hints) and at 1440 in both themes (a scratch script: each embed's default,
  both questions answered and stepped to edges 5 and 6, the plan matrix revealed with a caught and an escaped cell
  selected, the clinic with a wrong suspect, the culprit found, two fixes rerun and case 3's waveform opened, the
  full matrix with the hold question revealed, the check ticked and a cell selected).

### Decisions a reviewer may overturn

- The matrix modes' focal part is the whole kit matrix on a raised plate, because the kit cannot mark one column.
  A reviewer may prefer no focal part there, or a kit change (see Kit requests).
- In dark mode the plate's 1.5 px ring is the light primary neutral, so the matrix reads as a bright frame.
- A rejected fix is rose where it was amber (as `DebuggingSimulator` did in cloud batch 1); "△ Passes the model,
  rejected in review" is rose too.
- An X result counted as a pass (`pop_front ○`) is rose at rest with the X hatch where it was amber.
- The step mode's focal checker is the kit's `focusId`; before the first prediction it is lit, which says where to
  look, not the answer.
- Verdict boxes and the escape note rest at 40% rather than full strength, so their emerald, rose and amber text
  lines keep their contrast on the box.

### Kit requests

- `MutationMatrix`: cells still use literal palette slate, rose and emerald; a `focusColumn` (or cell) prop would let
  @512 and @1497 light the columns the lesson asks about.
- `PredictionPrompt`: the amber card and its verdicts are literal palette colours (as noted in earlier batches).
- `CycleWaveform`, `BlockDiagram`, `CodeTrace`, `SegmentedControl`, `PlaybackControls`, `HintLadder`: unchanged here.

### Unresolved

- @722 has no gate result: both runs after the restyle lost the browser measurement to timeouts on an overloaded
  machine (load average 150 to 190). A run on a quiet machine is needed.
- @1497 G5 fails on 6 unmeasured header texts of the kit matrix behind its own scroller at 390 (as before the
  restyle); for the lead to rule.
- The stock AFTER walk (`figure-capture.cjs`, max-states 30) was not run, and the `--reveal` set lost 5 views to
  screenshot timeouts (86 of 152 captures). The AFTER set therefore covers the reveal and debug states, the quick
  looks at 1440 (both themes) and 390 (dark, step mode operated, all defaults), and the clinic and full matrix after
  the last fixes. Heights of every captured state match BEFORE.
- The `exp_q` phrase of the mutant check changed nothing (a `$$` in a JavaScript replace string); the other two
  phrases were flagged.
- tsc ran once (exit 0, no errors) before `748dfb4b` and `aaf4d3a3`, which change class strings and a comment only.

### Checks

- Unit tests after the last edit: `tests/components/SelfCheckBenchLab.test.tsx`, `tests/lib/block-diagram-overlap.test.ts`,
  `tests/components/lazy-mdx-heights.test.ts`: 126 of 126 pass (3 files). eslint on the component: clean.
- `npx tsc --noEmit -p .`: exit 0, 0 errors (run once, before the two class-only fixes).

### Closing stage (2026-12-11)

The lead's rulings T13 and T15 (cloud/batch-6.md, "Lead's decision"), carried out on `figures/batch-6`. Files changed:
`src/components/visuals/SelfCheckBenchLab.tsx` and its test `tests/components/SelfCheckBenchLab.test.tsx` (commit
`bc9b7f0e`). No lesson, kit, gate, exceptions or baseline file was edited. Class changes only: no word, attribute, size,
spacing, text size, weight or border width changed.

- **T13 (W12), @722: the case card rests; the symptom log is the one rose-lit part.** The case card used `roseRest`, a
  full-strength 1 px `border-fig-rose` over the rose body at 40%. It now has its own constant `caseCard`: the rose body
  at 40% as before, the lit rim and soft shadow, and the soft hairline `border-border` instead of the rose outline. A
  rose outline at 40% was not used: the gate counts a `border-fig-*` outline as a figure mark with a 3:1 floor, and rose
  at 40% over white is about 2:1 by calculation (not measured). The dead clock, the escape note and a rejected fix's
  grade box keep `roseRest` (parts in the error state, S3). Looked at @722's default at 390 and 1440, both themes, with
  a crop of the case card and the log: the log, with its rose outline, ring and glow, is the only rose-outlined part;
  the case card reads as a quiet card with a faint rose tint.
- **T15, W30: no amber text on a rose body.** The BUG=1 grade line's △ outcomes ("caught, but the run never ends",
  "caught, but $stop leaves the run suspended", "run hung, BUG=1 never exercised") were `text-fig-amber-text`; they are `text-foreground`. ✓ stays emerald text
  and ✕ rose text. Looked at case 7 with "Add $stop; after report()" rerun (the rose grade box of a rejected fix) at 390
  and 1440, both themes.
- **T15, W31: one look for action buttons.** "Reveal the runs" (was solid amber), "Rerun with this fix" (was
  `bg-cyan-700`) and "Next case" (was `bg-emerald-700`) share one plain-string constant, `actionButton`: the filled
  `bg-primary` button with `text-primary-foreground`, `h-10 px-4 text-sm font-semibold`, `transition-opacity
  hover:opacity-90`, the focus ring and the disabled pair (`disabled:cursor-not-allowed disabled:opacity-40`), the
  classes of `SchedulerLoopView`'s "Jump to the next time slot" plus the disabled pair. Each keeps its `h-10` (none had
  `min-h-10`); "Rerun with this fix" keeps its `mt-3`. The two hold-check checkboxes (step mode and the full matrix) are
  `accent-primary` (were `accent-cyan-500`). Literal palette tokens in the file: 27 at the batch head, 17 now.
  - Left as they were: the fix-choice radios (`accent-cyan-500`) together with the picked-fix card (`border-cyan-500
    bg-cyan-500/10`), so a radio and its card keep one hue (the ruling names checkboxes); the folded prediction line
    (the kit card's amber look); the suspect buttons and the log text on the dark code screen; kit buttons (S8).
  - S9: the a11y source test reads only "Reveal without predicting" buttons; the lab's one (`GatedPrompt`) is
    unchanged and keeps `min-h-10` in its class string.
  - Test: "the next-case button meets AA contrast: white on emerald-700" checked `bg-emerald-700`; it now checks that
    "Next case" is the filled primary button (`bg-primary`, `text-primary-foreground`, `h-10`) with no figure hue.

**Proof (words and behaviour).** The batch's jsdom harness, copied to `test-results/proof-close-small/selfcheck/`
(git-ignored) with the batch-head file (`a70381fc`) on the left and the final file on the right: 5,296 compared states
(4,374 seeded, 395 clinic, 207 matrix, 320 step), **0 differences**; its 4 tests pass. Vitest then exited 1 on an
unhandled worker RPC timeout ("Timeout calling onTaskUpdate") after the tests had passed, on a loaded machine. Check of
the check: with the harness's altered phrases on the left, 200 of 2,380 states differ.

**Heights.** Default, from the closing captures (both themes equal), against the reserve (390 / 1440): @375 1626 /
2602.09, @512 687 / 599, @722 1463 / 1205, @1497 872 / 728, each equal to it (2602.09 is the 1440 reading of a 2602
reserve). The changes are class swaps of colour, accent, transition and disabled styles, so no operated state was walked
for heights; operated states captured: @512 revealed 877 (390) and 705 (1440), @1497 with the hold check on 1880 and
1369, @722 case 1 accepted 2123 and 1605, case 7 with `$stop` rejected 2157 and 1661, both themes equal.

**Unit tests and lint.** `tests/components/SelfCheckBenchLab.test.tsx` 81 of 81 after the test change, with
`tests/components/a11y-phase0.test.tsx` and `tests/components/lazy-mdx-heights.test.ts` passing. eslint clean on the
file and its test. On the final files: the five test files together, 157 of 157; `npx tsc --noEmit -p .`, 0 errors.

**Gates** (unmodified `--only` runs after the last edit, base `196de72c`, through `scripts/browser-slot.sh`):

| Embed | Result | Notes |
| --- | --- | --- |
| @375 | PASS, every required gate (second run) | G5: 24 texts (min 5.99:1), 8 marks (min 4.26:1); G14 (2 views) and G17 (6 views) 0 findings |
| @512 | PASS, every required gate | G5: 32 texts (min 6.01:1), 4 marks (min 6.56:1); G17 16 views; two G14 REVIEW notes (1440, both themes) |
| @722 | PASS, every required gate | G5: 52 texts (min 6.57:1), 12 marks (min 3.81:1); G14 and G17 (16 views) 0 findings |
| @1497 | FAIL, 1 of 11 (G5) | G5: 48 texts (min 6.01:1), 4 marks (min 6.56:1), 0 below floor, 6 unmeasured: the kit `MutationMatrix` headers of columns 3 to 5 behind the kit's scroller at 390, both themes; G17 16 views; two G14 REVIEW notes |

@1497's failure and the G14 REVIEW notes ("No drawing isolated in the default state or after the first reveal") are the
batch's results, under the rulings T2 and T3. @375's first run failed G2 with one difference ("light initial:
interactive SelfCheckBenchLab #2 figure text or aria changed"; the batch's run and an earlier run today passed). A scratch
script then read the gate's own words function (strings and aria of every embed) on the F2E page at 1440 in both themes,
twice, and compared it with the saved base capture: 13 embeds each time, 0 differences. The unmodified second run
passed G2 (0 differences) and every other gate. Reports (head `d009ee2c`, not committed):
`test-results/design-previews/codex/F2E_First_Self_Checking_Testbench/*.only-8.json`, `only-12`, `only-17` and
`only-25.partial.json`.

**Looked at** (`test-results/design-previews/batch-6/SelfCheckBenchLab/close/`, not committed; 390 and 1440, both
themes): every embed's default; @722's case card and log (crop); @512's "Reveal the runs" (crop) and the revealed plan
matrix; @1497 revealed with the hold question revealed and the check ticked, with a crop of the checkbox; @722 with
case 1's culprit selected ("Rerun with this fix" disabled, crop), case 1's fix accepted with "Next case" (crop), and
case 7 with `$stop` rejected (crop of the grade box).

**Unresolved.**

- The fix-choice radios and the picked-fix card keep their literal cyan (above); a ruling on the selected look of a
  choice card would settle them with the folded prediction line.
- W13 (faint dashed cells on the plate) is in the kit pass (T16).
