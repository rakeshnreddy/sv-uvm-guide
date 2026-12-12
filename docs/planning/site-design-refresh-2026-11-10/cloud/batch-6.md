# Figures batch 6: five interactives and the shared SchedulerLoopView in the new figure look

Branch `figures/batch-6`, cut from `curriculum-quality-program` at `196de72c` (checkpoint 43). Base commit for every
gate run: `196de72c7eb51089720bba50e128d9bded559731`. The gate bases of the five lessons
(`reports/<lesson>.196de72c7eb5.base.json`) were captured before any edit and committed in `a80ab119`, which changes no
source file. One commit per component (one for the shared part), follow-up commits where a job fixed its own work, one
review-fix commit (`TimescaleLab`) and one write-up commit each; the write-ups are kept in `batch-6.parts/<Component>.md`.
State per component: `batch-6-status.md`. At the wrap (2026-12-11), `curriculum-quality-program` was still at
`196de72c`, local and `origin`, so every changed file below is new to it.

## Result

Five interactives and one shared part are restyled. Each component job worked only on its own files:

| Change | Commits (write-up) | Files | Embeds |
|---|---|---|---|
| `SchedulerLoopView` (shared part) | `2a771c99` (`6447210a`) | `src/components/visuals/run-ending/SchedulerLoopView.tsx` | drawn by `RunEndingExplorer`: the whole loop view of F3A @603; narration, log and ending pieces in F2D @558 and F2E @630 |
| `RunEndingExplorer` | `49fbcfd7` (`753ceb30`) | `src/components/visuals/RunEndingExplorer.tsx` | 3 |
| `TimescaleLab` | `3c0b36aa`, `5d5284ba`, `4a78ac87`, review fix `238f134d` (`d49bfaea`, `c9c8a061`) | `src/components/visuals/TimescaleLab.tsx`, its test (one selector) | 8 |
| `SelfCheckBenchLab` | `48677920`, `748dfb4b`, `aaf4d3a3` (`915faa4b`) | `src/components/visuals/SelfCheckBenchLab.tsx` | 4 |
| `LoopTracer` | `db8229b1` (`0eebc962`) | `src/components/visuals/LoopTracer.tsx` | 3 |
| `DeferredReportVisualizer` | `d6a0f629` (`982e226f`) | `src/components/visuals/DeferredReportVisualizer.tsx` | 2 |

20 embeds in 5 lesson files: F2C `flow-control.mdx` (4: `LoopTracer` 3, `DeferredReportVisualizer` 1), F2D `index.mdx`
(2: `TimescaleLab` 1, `RunEndingExplorer` 1), F2E `index.mdx` (5: `SelfCheckBenchLab` 4, `RunEndingExplorer` 1), F3A
`index.mdx` (8: `TimescaleLab` 7, `RunEndingExplorer` 1) and F3B `index.mdx` (1: `DeferredReportVisualizer`). No lesson
changed since the base, so every embed line is the base line. No other component imports `SchedulerLoopView`.

What is still old look inside these components is the kit (`PredictionPrompt`, `CodeTrace`, `ValueChip`, `bitClassName`,
`SegmentedControl`, `PlaybackControls`, `OutcomeGroups`, `HintLadder`, `ReorderList`, `MutationMatrix`, `CycleWaveform`,
`BlockDiagram`, `ownerStyles`, `VisualFrame`'s assumptions disclosure), which no job here may edit, and in
`SelfCheckBenchLab` its controls and the text on its code screen (27 literal palette tokens left, S2 and S5). The shared
`ForkJoinVisualizer` parts (`ProcessLanes`, `ThreadTable`) have been new look since checkpoint 39 and were not edited;
`RunEndingExplorer` paints them opaque from outside through their `className` (S7).

### Gate record (wrap job, 2026-12-11)

One unmodified `--only` run per embed after every edit of the batch (head `c9c8a061`; the last source commit is
`238f134d`), base `196de72c`, against the worktree's dev server, one at a time through `scripts/browser-slot.sh`, 19:36 to
19:51, 22 to 180 s each. Before every run swap used was 7.9 GB, free memory 46 to 56%, free disk 12 GB and the load
average 3 to 9. Every run completed (no "Browser measurement incomplete", no timeout), so none was repeated. **12 of 20
embeds pass.** Every failure is listed, with its cause and a proposed ruling, under "Gate failures left".

| Lesson | Embed | Gate, last line | Failing gates and notes |
|---|---|---|---|
| `T1_Foundational/F2C_Procedural_Code_and_Flow_Control/flow-control.mdx` | `LoopTracer@393` | `PASS — every required gate passed` | G5 152 texts (min 6.01:1), 36 marks (min 4.07:1); G17 8 views |
| same | `LoopTracer@427` | `PASS — every required gate passed` | G5 160 texts (min 6.01:1), 40 marks (min 4.25:1); G17 8 views |
| same | `LoopTracer@911` | `PASS — every required gate passed` | G5 160 texts (min 5.57:1), 32 marks (min 4.25:1); G17 8 views |
| same | `DeferredReportVisualizer@809` | `PASS — every required gate passed` | G5 78 texts (min 6.06:1), 12 marks (min 6.73:1); G17 8 views |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `DeferredReportVisualizer@1381` | `PASS — every required gate passed` | G5 62 texts (min 6.07:1), 8 marks (min 6.73:1); G17 8 views |
| `T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx` | `SelfCheckBenchLab@375` | `PASS — every required gate passed` | G5 24 texts (min 5.99:1), 8 marks (min 4.26:1); G17 6 views |
| same | `SelfCheckBenchLab@512` | `PASS — every required gate passed` | G5 32 texts (min 6.01:1), 4 marks (min 6.56:1); G17 16 views; two G14 REVIEW notes |
| same | `SelfCheckBenchLab@722` | `PASS — every required gate passed` | first complete gate run of this embed; G5 52 texts (min 6.57:1), 16 marks (min 3.81:1); G17 16 views (the symptom log) |
| same | `SelfCheckBenchLab@1497` | `FAIL — 1 of 11 gates failed` | G5: 48 texts (min 6.01:1), 4 marks (min 6.56:1), 0 below floor, 6 unmeasured (kit `MutationMatrix` headers of columns 3 to 5 behind the kit's scroller at 390); G17 16 views; two G14 REVIEW notes |
| same | `RunEndingExplorer@630` | `FAIL — 1 of 11 gates failed` | G14: first drawing pixels 0.00% changed (floor 5.5%), the drawing is `ProcessLanes` (S1); G5 68 texts (min 6.07:1), 28 marks (min 3.40:1); G17 8 views (the cursor) |
| `T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx` | `RunEndingExplorer@558` | `PASS — every required gate passed` | G5 0 texts and 0 marks, G17 0 views: the gate never sees the lanes (nested prediction); two G14 REVIEW notes |
| same | `TimescaleLab@663` | `FAIL — 1 of 11 gates failed` | G5: 636 texts (min 1.95:1), 224 marks (min 1.00:1), 12 below floor, 28 unmeasured; G17 16 views, 0 findings (the log ring outside the screen is measured) |
| `T1_Foundational/F3A_Simulation_Semantics/index.mdx` | `RunEndingExplorer@603` | `PASS — every required gate passed` | G5 140 texts (min 5.51:1), 24 marks (min 4.07:1); G17 8 views (the box executing now) |
| same | `TimescaleLab@1151` | `FAIL — 1 of 11 gates failed` | G5: 80 texts (min 6.07:1), 48 marks (min 1.00:1), 2 below floor; G17 8 views |
| same | `TimescaleLab@1264` | `FAIL — 3 of 11 gates failed` | G5: 76 texts (min 5.33:1), 92 marks (min 2.25:1), 18 below floor; G12: 6 findings "u_slow / line (label intersects a painted mark)" at 768, 1280 and 1440; G17: 16 views, 32 findings, the focal lane line and wake diamonds at 2.25 to 2.91:1 |
| same | `TimescaleLab@1666` | `FAIL — 1 of 11 gates failed` | G5: 256 texts (min 1.95:1), 216 marks (min 1.00:1), 53 below floor, 32 unmeasured; G17 16 views |
| same | `TimescaleLab@1975` | `FAIL — 1 of 11 gates failed` | G5: 268 texts (min 1.95:1), 204 marks (min 1.00:1), 53 below floor, 32 unmeasured; G17 16 views |
| same | `TimescaleLab@2182` | `FAIL — 1 of 11 gates failed` | G5: 240 texts (min 4.69:1), 12 marks (min 5.96:1), 0 below floor, 14 unmeasured (table cells behind the scroller at 390); G17 8 views; two G14 REVIEW notes |
| same | `TimescaleLab@2359` | `PASS — every required gate passed` | G5 0 texts and 0 marks, G17 0 views; two G14 REVIEW notes |
| same | `TimescaleLab@2677` | `PASS — every required gate passed` | G5 0 texts and 0 marks, G17 0 views (the gate stops before the crossing chip); two G14 REVIEW notes |

By gate: G5 in 7 embeds (all `TimescaleLab` failures and `SelfCheckBenchLab@1497`), G12 and G17 in 1
(`TimescaleLab@1264`), G14 first-drawing pixels in 1 (`RunEndingExplorer@630`). Every run passed G2 (0 word differences
against the base), G6 (0 phone text samples under 11 px), G7 (0 new literal paints; the notes count the palette classes
left on untouched lines: 27 in `SelfCheckBenchLab`, 2 in `SchedulerLoopView`) and G11, G13, G15 and G16. Among the runs
whose G5 passed, the lowest text is 5.51:1 (`RunEndingExplorer@603`) and the lowest mark 3.40:1 (`RunEndingExplorer@630`).
G5 measured no text and no mark and G17 checked no view in `RunEndingExplorer@558`, `TimescaleLab@2359` and
`TimescaleLab@2677`, so their passes say nothing about contrast or the focal outline. G14 REVIEW notes ("No drawing
isolated in the default state or after the first reveal", 1440, both themes): `SelfCheckBenchLab` @512 and @1497,
`RunEndingExplorer@558`, `TimescaleLab` @2182, @2359 and @2677 (accepted under S1).

Against the jobs' own last runs: every result equals the last complete run the jobs reported, with two additions:
`SelfCheckBenchLab@722` had no complete run before (two runs lost to timeouts under load) and now passes, and the eight
`TimescaleLab` results equal the fix job's runs on `238f134d` gate for gate and number for number. The gate's output: one
log per embed in the batch's scratch tools folder outside the repository, and the JSON named on each log's last line
under `test-results/design-previews/codex/<lesson>/` (not committed).

Looked at by the wrap job: the gate's own 1440 crops of the revealed state (`SelfCheckBenchLab@1497` dark: the matrix
on its plate with a bright neutral ring, the unpredicted cells' dashed outlines barely visible, as W13 says;
`RunEndingExplorer@558` light: the nested second prediction card, so the lanes are not drawn; `TimescaleLab@2677`
light: the hunt, with the crossing chip not yet shown), and from `TimescaleLab`'s `after-fix/` set the @1975 and @2677
states sheets at 1440 and the @1975 reveal at 390 in both themes (the cursor, the whole "now" label and the hit bin's
left part in view; the label touches the well's top edge, W18). These do not replace an AFTER set of every state.

### Checks at the end of the job

- `npx tsc --noEmit -p .`: exit 0, no output (run once, after the gate record; no source file changed after it).
- `eslint --max-warnings 0` on every `.ts`/`.tsx` file changed from the base (7 files: the six component and part files
  and `tests/components/TimescaleLab.test.tsx`): exit 0.
- Unit tests (`NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1`): the one test file the batch
  changed (`TimescaleLab`), the tests of the four components whose tests were not changed (`SelfCheckBenchLab`,
  `LoopTracer`, `RunEndingExplorer`, which also renders `SchedulerLoopView`, and `DeferredReportVisualizer`),
  `lazy-mdx-heights` and `a11y-phase0`, which scans every source file: 7 files, 412 of 412 pass, exit 0. Test
  expectations changed in the batch: none; one selector in `TimescaleLab.test.tsx` finds the scaled-delay marker by its
  position (`cy="34"`) instead of its old literal amber fill.
- No lesson MDX, kit file (`src/components/visual-system/**`), gate script, exceptions file, existing baseline or
  `TASKS.md` was edited. The figure tracker files were not regenerated (the lead does that at the release).

### Heights

From the part write-ups (capture tool and scratch-script `cssHeight`, 390 and 1440), checked by the wrap job against
`src/components/mdx/lazy-mdx-interactives.ts`:

- **Default height, before and after: unchanged and on its reserve in all 20 embeds**, at 390 and 1440 in both themes:
  F2D @558 1358 / 928, F2E @630 2233 / 1727, F3A @603 1277 / 975 (390 / 1440); the eight `TimescaleLab` embeds as in
  their table (after the review fix the three read-time embeds were measured again in every predict-reveal state, and
  the other five defaults again at 390 and 1440); `SelfCheckBenchLab` 1626 / 2602, 687 / 599, 1463 / 1205, 872 / 728
  (after its last commit measured in dark only, at both widths; both themes were equal at 1440 before it, and the
  commit changes one theme-independent class string); `LoopTracer` 1024 / 807, 955 / 719, 1099 / 811;
  `DeferredReportVisualizer` 1478 / 1076 and 1146 / 772. The 1 px readings at 390 in one `SelfCheckBenchLab` look
  (1627, 688) are screenshot rounding.
- **No operated state grows in the final code.** Round 1 of `TimescaleLab` grew the read-time states by 38 px and the
  rounding state by 31.5 px at 390 (rulers drawn 1.25 times wide so their 9-unit text reached 11 px); the review fix
  `238f134d` replaced that with 11 px text at the base's size, and every predict-reveal state with a BEFORE capture (58,
  F2D @663, F3A @1666 and @1975) now has BEFORE's height; the checker measured the @1151 rounding state at 1752, equal
  to BEFORE. `DeferredReportVisualizer`'s owner tag went from 9 to 11 px with 2 px side padding instead of 4 px and no
  height change. Two jobs found and fixed a growth of their own before committing (`LoopTracer` 6 px at 390,
  `SelfCheckBenchLab` 6 px in both matrix embeds, both from a parent's `space-y` resetting a negative margin).
- **States after a timed Play** land on different steps in the BEFORE and AFTER walks, so their pairs were not compared
  image to image. The jobs measured instead: `LoopTracer` every step of every loop of every embed (330 states, 0
  differences with the base box model put back), `DeferredReportVisualizer` every step of every scenario (1,814 and
  3,576 states, 0 differences), `RunEndingExplorer` the 36 end states the capture tool does not reach (36 of 36 equal
  to BEFORE, the BEFORE set taken by serving the base file for about three minutes).
- Not measured: the revealed end states of the F3A loop view (`SchedulerLoopView`: no BEFORE capture reaches them; no
  padding, border width or text size changed); the 768 and 1280 bands, by any job.

## How the evidence was taken

- **Setup.** The worktree `sv-uvm-guide-b6` on `figures/batch-6`, a dev server on port 3210 (hot reload), every browser
  job through `scripts/browser-slot.sh` (two slots for the whole machine), one at a time. `git worktree add` made the
  branch track `origin/curriculum-quality-program`; the wrap job pushed with `git push -u origin figures/batch-6`, which
  names the branch on both sides and moves the upstream to `origin/figures/batch-6`.
- **BEFORE** (setup job, before any edit): the capture tool, 390 and 1440, both themes, `--states all --max-states 30`,
  one folder per lesson (`batch-6/<Component>/before/<slug>/`). The stock walk does not reach the reveal of five
  embeds (`TimescaleLab` @663, @1666 and @1975, whose selects and step buttons sit before the prediction card;
  `SelfCheckBenchLab` @722, 30 suspect buttons, and @1497, whose cell labels change on every press). Scratch tools
  outside the repository covered them (`capture-b6.cjs`, `capture-b6b.cjs`, `reveal-shots.cjs`, which writes the
  capture tool's `index.json`, so `--sheets-only` and `--compare` work on its folders). The stock `TimescaleLab` F3A run
  was stopped before it started (it would have spent its 30 states on select options); the stock F2D run is in
  `before-stock/`. The stock `SelfCheckBenchLab` F2E run lost one view after state 18 (@1497, 1440 dark, a 30 s
  `locator.evaluate` timeout); the `--reveal` run covers @1497 in all four views. In some walks the reveal state is of
  a preset the walk chose, not the lesson's own (`TimescaleLab` capped runs, `LoopTracer` @393). Index files record
  head `a80ab119` (same source as `196de72c`). BEFORE took 1.2 GB.
- **AFTER** (component jobs), all after the component's last edit unless noted: `SchedulerLoopView` (`parts/` rounds 1
  and 2; superseded on the page by `RunEndingExplorer`'s F3A set, taken after both commits), `RunEndingExplorer`
  (`after/`: F2D 84, F2E 60, F3A 74 captures, 0 errors, with compare sheets; `after/extra/` and `before/extra/` with the
  36 end states), `TimescaleLab` (`after-r1/` on round 1 only; `after-fix/` on the final source `238f134d`, 136
  captures in the predict-reveal states, 0 errors, kept as its AFTER set), `SelfCheckBenchLab` (`after/`: the reveal
  sets of @722 and @1497 only, 86 of 152 and 20 of 20 captures, partly taken before its last two commits; @375 and @512
  only in scratch looks, see W14), `LoopTracer` (`after/`, 212 captures, and `after/extra/`, 20),
  `DeferredReportVisualizer` (`after/`, 64 and 72 captures on the final file, and `after/extra/`, taken before its
  controls tray was added).
- **Load.** Other jobs held the load average at 60 to 190 while `TimescaleLab` and `SelfCheckBenchLab` ran their gates
  and captures, and many of their runs ended "Browser measurement incomplete"; `LoopTracer`, `DeferredReportVisualizer`
  and the wrap job ran with the load average under 10. In the jobs that recorded them, swap used stayed between 6.6
  and 10.4 GB, free memory at or above 38% and free disk at 12 GB or more, so no job had to wait on the resource rule.
- **Words and behaviour**: each job proved them in jsdom with the base file rendered beside the new one (see Rules).
- **Gate**: the record under Result is the wrap job's. The gate lines inside the component sections are each job's own
  runs and are older.
- **Independent review**: three lenses (art, robust, code) on the captures, on probes of the rendered pages and on the
  diffs; one fix round (`TimescaleLab`); one check by someone who had not made the fixes.
- **Pruning**: at the end of the wrap job only the contact and compare sheets under `batch-6/<Component>/after/` (for
  `TimescaleLab`, `after-fix/`, its AFTER set of the final source) are kept (not committed). Every other image under
  `test-results/design-previews/batch-6/` was deleted, so the image paths named in the component sections and in the
  review (`before/`, `after-r1/`, `after/extra/`, `crops/`, `parts/`, single captures) no longer exist. The reviewers'
  and the checker's own crops and probe reports were written to a temporary folder outside the repository and are not
  part of the kept evidence.

## Rules applied to all

- No word, `aria-*` value, role, title, test id, form value or behaviour changes in any state. Proof in jsdom, the base
  file (`git show 196de72c:...`) next to the new one, each in its own `form`, every element with text or a semantic
  attribute, live control state, focus and the whole text compared after every action, with a check of the check (a
  copy with changed words is caught): `SchedulerLoopView` and `RunEndingExplorer` 10,122 states each (6,038 scripted,
  4,084 seeded); `TimescaleLab` 9,680 (on `3c0b36aa` and again on `4a78ac87`); `SelfCheckBenchLab` 5,296 (and 1,066
  after `748dfb4b`); `LoopTracer` 5,626; `DeferredReportVisualizer` 5,373. 0 differences in each. Not walked:
  `aaf4d3a3` (one class string) and the review fix `238f134d`; the wrap job read the latter's diff: it adds a measuring
  hook, a ref, positions, widths and classes, and changes no text, attribute, handler or condition that shows a word
  (the AbsoluteAxis still decides which labels show on the 360-unit drawing). The scripts are scratch files and are not
  committed.
- The default state keeps its outer height (Heights). No operated state grows in the final code.
- Every `VisualFrame` gets `fig-panel`. Containers and screens are wells; parts are objects (body gradient, lit rim,
  shadow); the focal part takes its hue at full strength, a 2.5 px outline (border plus a ring, so no box grows),
  shadow offset 7 and a glow; parts at rest take 40% (S3). A part with no protected role is neutral glass, and a
  neutral focal part is raised neutral glass with a heavier outline (`TimescaleLab` tables, `LoopTracer` loop variables
  and pass counter, `SelfCheckBenchLab` matrix plate, `DeferredReportVisualizer` queues tray).
- Colour only through the figure tokens, the protected role and state hues and the site status tokens. Literal palette
  tokens (the gate's `literalColours()`): 250 in the base files, 29 now: `TimescaleLab` 81 to 0, `DeferredReportVisualizer`
  40 to 0, `SchedulerLoopView` 38 to 2 (`text-cyan-200`, `text-amber-200` on the dark code screen, no code-screen token
  yet), `SelfCheckBenchLab` 89 to 27 (controls and code-screen text left as they were), `RunEndingExplorer` 2 to 0,
  `LoopTracer` 0 and 0.
- Code, logs and traces stay the dark code screen in both themes (S5); `DeferredReportVisualizer`'s "Printed so far"
  was never a dark screen and stays a light card (W16).
- A well or screen on the amber prediction card is opaque (S7): the `SchedulerLoopView` tray and readouts, the
  `ProcessLanes` well and `ThreadTable` (painted from `RunEndingExplorer`), the `LoopTracer` flowchart tray, the
  `TimescaleLab` screens, the `DeferredReportVisualizer` queues tray.
- Focal outlines are measurable (S4): never on a `<button>` or on a `<figure>` itself. One declared focal part at a
  time per embed; a shared part declares none where its user names one (`SchedulerLoopView`'s lanes pieces).
- Buttons are controls (S2) and keep `min-h-10`; the a11y source test reads their class constants as before (S9).
- Kit parts keep their own look (S8); what is seen in the old look is listed as kit requests.
- Not edited: the kit, the shared `ForkJoinVisualizer` parts, `lazy-mdx-interactives.ts`, the lesson MDX, the gate, its
  exceptions file, existing baselines, `TASKS.md` and the figure tracker files.

## Decisions a reviewer may want to overturn

- **Focal part chosen by preset**: `TimescaleLab`'s read-time lab lights the log in F2D @663 and the readings table in
  F3A @1666 and @1975; `LoopTracer` lights the box executing now (@393), the loop variables (@427) or the pass counter
  (@911), one per paragraph. In `LoopTracer` the box executing now stays cyan at rest where it is not focal, and at
  @911 it outweighs the focal neutral chip (W9).
- **Whole-part focal parts where a kit or shared part cannot mark the piece the words name**: `SelfCheckBenchLab`'s
  matrix on a raised plate (the kit `MutationMatrix` cannot mark a column; in dark mode the plate's ring reads as a
  bright frame), `RunEndingExplorer`'s lanes cursor instead of a lane (`ProcessLanes` exposes only the cursor; W11),
  `DeferredReportVisualizer`'s tray of all queues.
- **Hues changed meaning**: a rejected fix and an X counted as a pass are rose, not amber (`SelfCheckBenchLab`,
  `TimescaleLab`); violation reports are rose at rest and at full strength when matured, with a ✓ kept (W15);
  `TimescaleLab` cyan for the wake tick, the hit `$time` bin and the u_slow diamonds, indigo for the crossing value, a
  hollow neutral ring for the scaled delay, muted for missing-unit cells (W28); `SchedulerLoopView` ending panels info
  (ended by itself) and caution (`--warning`: suspended, zero-delay hang, model horizon; W6, W7), caution tags in the
  warning tokens where `ForkJoinVisualizer` uses `fig-amber`; `SelfCheckBenchLab`'s △ outcomes in `fig-amber-text`
  (W30); `DeferredReportVisualizer`'s pressed program-writes toggle cyan (was violet).
- **Controls**: `SchedulerLoopView`'s "Jump to the next time slot" is the filled `bg-primary` button (R4 of batch 5);
  `RunEndingExplorer` and `TimescaleLab` checkbox accents are `accent-primary`; `SelfCheckBenchLab` keeps its literal
  button and accent looks (W31). The batch has two control looks.
- **Trays in negative margins** reach 6 px past their content so no box grows; on the page their edges stand outside
  the screens above and below (`LoopTracer` W10, `DeferredReportVisualizer` W17). The `SchedulerLoopView` tray border at
  full secondary neutral is the brightest frame in dark mode (W8).
- **`DeferredReportVisualizer`'s controls tray** is the default state's only well, added so G14 finds a stage (W32);
  its "Printed so far" stays light (W16).
- **`TimescaleLab`'s log ring** is drawn 5 px outside the dark code screen, so it is measured against the page.
- **Opaque shared parts from outside**: `RunEndingExplorer` relies on tailwind-merge dropping `ProcessLanes`' translucent
  well for `bg-card`, and on `ThreadTable` staying its grid's first child (`[&>:first-child]:bg-card`).

## Components

One section per component (the shared part first, then its user), as each component job wrote it
(`batch-6.parts/<Component>.md`, kept; headings set to one level here). Gate lines, image paths and "still open" items
in these sections are the component job's own and are older; the wrap job's gate record is the table under Result, and
each section ends with a short wrap note. "I" in a section is that component's job. Image paths in these sections were
pruned at the wrap (How the evidence was taken).

## SchedulerLoopView (shared part)

Commit `2a771c99`. File: `src/components/visuals/run-ending/SchedulerLoopView.tsx`. User: `RunEndingExplorer` (no other
file in `src` or `tests` imports the part). Base commit for every gate run: `196de72c7eb51089720bba50e128d9bded559731`.
No user component, test, lesson, kit, gate, exceptions or baseline file was edited. The kit parts the file uses
(`VisualFrame`, `CodeTrace`, `PlaybackControls`, `PredictionPrompt`, `SegmentedControl`) keep their own look.

### What it draws

The file holds two things:

- **The loop view** (its default export, the whole visual of F3A `index.mdx` @603, `view="loop"
  preset="scheduler-loop"`): the §4.5 scheduler loop as a flowchart of six boxes, synced to a model run, with a
  prediction before every jump of time, the events of the current time slot, the wake-ups booked for later, the
  simulation output and, at the last step, how the run ended. The lesson's words around the embed: "Notice that the
  box 'Move to the first nonempty time slot' lights up only when time moves, and that the zero-delay program never
  gets back to the check." Idea: time moves in one box only. The piece that carries the point is the box executing
  now, the one that "lights up". That box is the focal part.
- **Pieces shared with RunEndingExplorer's lanes view** (F2D `index.mdx` @558, `severity-and-end`; F2E `index.mdx`
  @630, `watchdog-race`): `RunNarration` (what happened at the step and why, with a kind chip, a "where" tag and
  caution tags), `RunLog` (the simulation output, a code screen), `EndingPanel` (how the run ended, at the last step
  only), plus `RevealSignal` and `codeLines`, which draw nothing. In the lanes view the drawing is the shared
  `ProcessLanes` (already in the new look, not a part of this job). F2D: "Notice which of the four statements returns
  to the initial block, whether the final summary prints"; F2E: "Notice which runs never end, and why the watchdog
  cannot help in each". The point is carried by the lanes and by the ending panel; these pieces therefore rest and
  declare no focal part, so the RunEndingExplorer drawer can name the lanes' focal part without a second declaration.

### What changed

Every colour is a figure token, a protected state hue or a site status token. Literal colour tokens in the file
(the gate's own count): 38 at the base, 2 now, both kept unchanged on the dark code screen (below); none added.

- **Panel.** The loop view's `VisualFrame` gets `fig-panel` (the tier field behind it). No size change.
- **Flowchart** (`data-fig-art` on its `<figure>`). A recessed tray: opaque (`bg-card` under the `--fig-well` tint),
  an inset shade, the secondary neutral (`border-fig-generic`) as its border. Before: a plain card with a hairline.
  - A box at rest is neutral glass (no role): the quiet gradient over `bg-card`, the lit rim, the soft shadow
    (offset 3), a soft hairline (`border-border`, a box that holds its own text). Before: a transparent box with
    `border-border/70`.
  - The decision box ("Is any time slot nonempty?") keeps its dashed outline, now in the secondary neutral at rest
    so the dashes read (round 2; at `border-border` they were barely visible in both themes).
  - The box executing now (`aria-current="step"`), the focal part, `data-fig-focus="loop-box"` on that `<div>` (not
    a button, not the figure): cyan (active) at full strength, a 2.5 px outline (the 1 px `border-fig-cyan` and a
    1.5 px ring, so the box does not grow), raised (offset 7) and a cyan glow. Its ▶ takes `text-fig-cyan-text`, its
    detail line the primary colour at 80% (the kit's sublabel rule on a lit part), and its note (for example "The
    slot never empties: …") the primary colour, medium weight (it was amber text). Before: `cyan-500` at 15%.
  - The check the loop passed on its way into final procedures ("↳ passed just now · …"): cyan at rest (40% of the
    body), 1 px cyan outline, rim and soft shadow; its note `text-fig-cyan-text`.
  - The arrows between boxes ("↓ yes", "↺ slot empty …", "↓ then the run is over") are unchanged secondary text.
- **"This time slot" and "Booked for later".** Opaque neutral glass readouts (quiet gradient over `bg-card`, rim,
  soft shadow), so the amber prediction card does not show through (S7). A pending item ("… is ready to run
  (pending)") was literal sky and takes `text-info`; done items stay secondary, the item "now" stays bold primary.
- **RunNarration.** The card keeps `bg-card` and its border and gets the lit rim and the soft shadow. The kind chip
  is an object at rest height: cyan for a step that runs, rose for a disable ("Disable"), the caution hue
  (`--warning`) for "Model horizon", each with its 1 px inset outline, rim and soft shadow. The "where" tag is
  neutral glass with its soft outline. The scheduler-choice and "Model assumption" tags were literal amber and take
  `bg-warning-subtle text-warning` (flat tags). Font weights and sizes unchanged.
- **EndingPanel.** Opaque (`bg-card`) with its state at rest, a 1 px outline in the state's hue, rim and soft
  shadow: ended through `$finish` emerald (`--fig-emerald` and its body at 40%), ended by itself (was sky) the info
  hue, suspended, hung or cut at the model horizon (was amber) the caution hue. Before: translucent tints over the
  amber card.
- **"Jump to the next time slot".** The one action after a jump prediction is now the site's filled primary button
  (ruling R4 of batch 5), from a cyan-tinted outline button. It keeps `h-10` and a 1 px (transparent) border, so its
  box is the same size.
- **RunLog.** Unchanged: the dark code screen in both themes. The newest printed line (`text-cyan-200`) and the
  severity placeholder (`text-amber-200/90`) keep their literal colours, as `SubroutineLab`'s log does on the same
  page; there is no code-screen token for them yet (batch 5 R14, V28).
- No border width, padding, font size, weight or word changed. Every new outline is a ring or an inset shadow.

### Proof (words and behaviour)

In jsdom (scratch vitest config and test in the git-ignored `test-results/proof-slv/`, not committed): the base
part (`git show 196de72c:…/SchedulerLoopView.tsx`) inside the base `RunEndingExplorer`, and the new part inside
`RunEndingExplorer` as committed at `HEAD` (equal to the base), rendered side by side in one document, each in its
own `<form>`, the same action applied to both, compared after every action: every element's own text, every
`aria-*`, role, title, test id, name (radio group names normalised), for, type, value, min/max/step, open, hidden,
disabled, tabindex, id (normalised in order of appearance), input value and checked state, fieldset and button
disabled state, the focused element, and the whole text. Class, style and `data-fig-*` are left out. Fake timers,
so Play is driven.

- F3A loop view, scripted: 4 programs × the end question answered with each of its 4 options or revealed without
  predicting × every jump question answered with option 0, 1, 2 or 3 or revealed; at every jump the Jump button,
  otherwise "Next loop step" to the last step; then scrub to the end, the start and the middle, previous, Play with
  4.2 s of timers, Pause, Reset: 4,475 states.
- F2D lanes, scripted: every statement at 20 ns × the `n_fail++` box on and off × three answer modes, stepped to the
  end, then the same transport: F2E lanes: every way the run goes × three answer modes, the same. With the loop
  walks, 6,038 scripted states.
- Seeded random walks: the three embed configurations × 8 walks × 120 actions over every enabled control (clicks,
  slider and select changes, the assumptions summary, timers advanced 0 to 1.5 s): 4,084 states.
- **10,122 compared states, 0 differences.** Every loop box was the active one in some state; every ending occurred
  (`$finish`, nothing left booked, model horizon, zero-delay loop, `$stop`); 408 states showed the Jump button.
- Check of the check: with two words changed in a copy of the base part ("Why: " to "Why? ", "Booked for later" to
  "Booked for later on"), the same run reported 6,758 of the 10,122 states, the first at the first state with the
  narration on screen.
- The proof ran again on the committed file after the last edit: 10,122 states, 0 differences.

### Heights

From the capture tool's index files, CSS px of the visual.

| F3A @603 | 390 dark | 390 light | 1440 dark | 1440 light | Reserved (mobile / desktop) |
|---|---|---|---|---|---|
| default, before | 1277 | 1277 | 975 | 975 | 1277 / 975 |
| default, after | 1277 | 1277 | 975 | 975 | |

- Operated states with the same label before and after are equal at both widths and in both themes from s01 to s07
  (assumptions open, program picked, option picked, prediction locked in, Play, Pause), and at 390 dark in all 17.
  The later states follow Play, which stops at a jump gate after a time that differs between runs: the tool labels
  them differently or catches a different step (for example s14 at 390 light, step 8 of 29 before and step 9 after),
  so their heights are not comparable. One such pair was looked at side by side (s14 at 390 light: a different step,
  the same boxes); the others were not checked one by one.
- F2D @558 and F2E @630: the part draws nothing in their default state (all its pieces sit inside the prediction
  card), so their default heights cannot change by this commit. They were not captured again with the capture tool.
- The revealed end states (ending panels, passed check, Disable chip) have no BEFORE measurement: neither the
  capture tool nor setup reaches them. From the diff no box can grow: no padding, border width or text size
  changed, and the Jump button keeps `h-10` and its 1 px border.
- No operated state grew for legibility; the smallest text is `text-xs` (12 px), as before.

### Look (what was seen)

Images under `test-results/design-previews/batch-6/parts/SchedulerLoopView/` (not committed): `after-r1/F3A_Simulation_Semantics`
(the capture tool, 390 and 1440, both themes, `--states all --max-states 30`, 74 captures, 0 errors, with
`compare--…` sheets against setup's BEFORE set), `after-r2/extra` (36 images from a scratch Playwright script, through
`scripts/browser-slot.sh`: in F3A each program to its last step, the jump prompt with the Jump button, the passed
check of the blocked waiter; in F2E the Disable step and the end of a normal run and of "$finish deleted"; 390 and
1440, both themes), and `crops/` (crops and side-by-side montages used to look).

1. Round 1 (capture tool, F3A). Default: the tier field is the only change, as intended. Revealed, at 390 and 1440,
   dark and light: one lit, raised, glowing cyan box in a recessed tray; the other boxes quiet glass; the readouts
   and the narration opaque on the amber card; the Jump button filled primary. Fault seen: the decision box's dashed
   outline was barely visible in both themes. Fixed (dashes in the secondary neutral at rest).
2. Round 2 (scratch script, after the fix): dashes read in both themes; the passed check is a quiet cyan box with
   its dashed cyan outline under the lit "final procedures" box; the four endings read emerald, info blue, caution
   amber (horizon) and caution amber (zero-delay), each opaque on the amber card; in F2E the "Disable" chip is rose
   and the "Active region" tag quiet; the logs are the dark screen in both themes. No third round was needed.

### Unit tests and lint

- `tests/components/RunEndingExplorer.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`: 38 of 38 pass, run
  after the last edit; no expectation changed. `tests/components/a11y-phase0.test.tsx` does not read this file.
- `eslint --max-warnings 0` on the part: clean. `npx tsc --noEmit -p .` once at the end: exit 0, no output.

### Gate result per embed

No embed was assigned to this part job (the list was empty); the three `RunEndingExplorer` embeds (F2D @558, F2E
@630, F3A @603) are gated later by that component's drawer, from the bases `a80ab119` committed. No gate was run here.
For the drawer: in F3A the flowchart carries `data-fig-art` and, once revealed, exactly one `data-fig-focus` (the
box executing now, with a 1 px `border-fig-cyan` the focal-outline check can sample); the lanes embeds get no focal
declaration and no `data-fig-art` from this part.

### User edits

None. No line of `RunEndingExplorer.tsx` changed.

### Decisions a reviewer may overturn

- **Ending hues.** Ended through `$finish` (also the implicit one of `$fatal`) is emerald (ok); ended by itself was
  sky and is the info hue; suspended, hung (zero-delay loop) and cut at the model horizon were amber and are the
  caution hue (`--warning`), not testbench amber. The zero-delay hang stays caution, not rose.
- **Caution tags.** "Model horizon", the scheduler-choice tag and "Model assumption" take the warning tokens, as
  `TraceNarration` draws a scheduler choice; `ForkJoinVisualizer`'s narration uses `fig-amber` for the same tag.
  Both read amber; a reviewer may want one of the two everywhere.
- **The note on the box executing now** was amber text and is the primary colour: it has no protected meaning, and
  amber on the lit cyan body has no tested floor.
- **Pending slot items** were sky and are `text-info` (the precedent of batch 4b, sky to info for Observed).
- **Tray border** at full secondary neutral, as DESIGN section 14 sets tray borders. In dark mode it is the brightest
  frame in the lower half of the visual.
- **Ending panel outline** at full strength in its hue. At 1440 dark the info-blue outline of "Ended at t = 22 ns:
  nothing left booked" sits close in hue to the focal cyan box above it; it is neither raised nor glowing.
- **Jump button** filled primary (R4). It is the only filled accent button on screen while it shows.

### Kit requests (kit parts seen in the old look; not overridden here)

- `PredictionPrompt`: 15 literal colour tokens (the amber card, option states in amber, emerald and rose, the lock
  button, the feedback text). Every piece of the loop view sits on this card.
- `PlaybackControls`: the Play button and slider in literal cyan (3 tokens).
- `SegmentedControl`: the selected program in literal cyan (2 tokens; also requested in batch 1).
- `CodeTrace`: 4 literal tokens (the executing line's cyan).
- A code-screen token set, so `RunLog`'s newest line and severity prefix can leave their literal colours (batch 5
  R14, V28).

### Unresolved

- No gate run (none assigned); the drawer's runs will be the first gate result for these embeds.
- F2D @558 was not captured AFTER at all, and F2E @630 only in the three states of the scratch script; the shared
  pieces look the same there as in F2E, but the F2D lanes with `$error`, `$fatal` and `$stop` were not looked at.
- The revealed end states have no BEFORE capture to set beside the AFTER ones (see Heights).

### Wrap note (wrap job, 2026-12-11)

No gate runs on its own (no embed was assigned to the part). In the wrap record its user's three embeds give: F3A @603 (the loop view, the part's whole drawing) passes, with G17 measuring the box executing now; F2D @558 passes but the gate never sees its lanes or pieces; F2E @630 fails only G14 on `ProcessLanes` (S1). Review: W6, W7, W8 (decisions) and W23 (likely pre-existing) open. The part's `after-r1/` and `after-r2/` images were pruned; `RunEndingExplorer`'s kept F3A sheets show the loop view on the final source.

## RunEndingExplorer

Commit `49fbcfd7`. File: `src/components/visuals/RunEndingExplorer.tsx` (16 lines added, 4 changed). Base commit for every
gate run: `196de72c7eb51089720bba50e128d9bded559731`. No test, lesson, kit, gate, exceptions or baseline file was edited,
and no other source file. The shared loop view and the shared narration, log and ending pieces come from
`run-ending/SchedulerLoopView.tsx`, restyled in the part job (`2a771c99`, see `SchedulerLoopView.md`); the lanes and the
process table come from `ForkJoinVisualizer.tsx` (already in the new look). Neither file was edited here.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx` | line 558, `view="lanes" preset="severity-and-end"` | `PASS — every required gate passed` |
| `T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx` | line 630, `view="lanes" preset="watchdog-race"` | `FAIL — 1 of 11 gates failed` (G14 first drawing pixels, ruling S1; below) |
| `T1_Foundational/F3A_Simulation_Semantics/index.mdx` | line 603, `view="loop" preset="scheduler-loop"` | `PASS — every required gate passed` |

### Idea and focal part

- **F2D @558.** The words before the embed: "Notice which of the four statements returns to the `initial` block,
  whether the `final` summary prints, and how the `FAIL` count changes". Idea: `$error` returns, `$fatal` and
  `$finish` end the run (and `final` runs), `$stop` suspends it (and `final` does not run). The point is carried by the
  lanes as the reader steps: whether the `initial` lane goes on after t = 20 ns and whether a `final` lane appears.
  Focal part: the lanes' dashed cursor, the step the narration describes (`data-fig-focus="lanes-cursor"`, through
  `ProcessLanes`' own `focal` prop).
- **F2E @630.** The words: "Notice which runs never end, and why the watchdog cannot help in each." Idea: `join_any`,
  `disable fork` and the watchdog decide whether a verdict prints; a hang ends only through the watchdog's `$fatal`, a
  deleted `$finish` or a zero-delay loop never ends. Focal part: the same dashed cursor; at the last step it stands at
  the time the run stopped, beside the lanes that are still waiting (⏸).
- **F3A @603.** Unchanged by this commit: the view returns the part's loop view, whose focal part is the box executing
  now (`data-fig-focus="loop-box"`, part job).
- In both lanes embeds the narration, the log and the ending panel rest (part job), and the process table's row of the
  current process keeps its flat cyan tint (`ForkJoinVisualizer`). Exactly one focal declaration was found on the page in
  each of the 36 end states captured (below).

### What changed and why

- **Panel.** Both lanes views' `VisualFrame` gets `fig-panel` (the tier field). The loop view already had it.
- **The lanes on the amber card (S7).** The revealed lanes view sits inside the kit's amber `PredictionPrompt` card, and
  `ProcessLanes`' well is translucent (`--fig-well`, 12% in dark, 1.4% in light), so the card's amber showed through it.
  The drawer passes `bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))]` through the part's
  `className` prop: tailwind-merge replaces the translucent well colour with `bg-card`, and the well's tint lies over it
  as an image, as the part's flowchart tray does. Nothing inside the SVG changed.
- **The process table on the amber card (S7).** `ThreadTable` had no background, so the card showed through it. The grid
  that holds it gets `[&>:first-child]:bg-card`, which paints the table's own rounded box; no wrapper element was
  added, so the DOM is the same as before.
- **Focal declaration.** `ProcessLanes` gets `focal`, which puts `data-fig-focus="lanes-cursor"` on its dashed cursor
  (the drawing is the part's, unchanged; S1).
- **Controls on the code screen** (the line control of F2D's statement line). The select's focus ring was literal
  `ring-cyan-300` and is `ring-code-foreground` (the code screen's own foreground, as `SubroutineLab`); the checkbox was
  `accent-cyan-400` and is `accent-primary` (the site's control colour, as `PrintingLab`). They are controls, not figure
  objects (S2). Literal colour tokens in the file: 2 at the base, 0 now.
- No border width, padding, font size, weight or word changed; no element was added, removed or moved.

### Proof (words and behaviour)

In jsdom (scratch vitest config and test in the git-ignored `test-results/proof-ree/`, not committed; the harness of the
part job, pointed at this file): the base file (`git show 196de72c:src/components/visuals/RunEndingExplorer.tsx`) and
the working file, both over the HEAD `SchedulerLoopView` part, rendered side by side, each in its own `<form>`, the same
action applied to both, compared after every action: every element's own text, every `aria-*`, role, title, test id,
name, for, type, value, min/max/step, open, hidden, disabled, tabindex, id (normalised), input value and checked state,
the focused element and the whole text, plus one line per element, so an added or removed element counts as a
difference. Class, style and `data-fig-*` are left out. Fake timers, so Play is driven.

- Scripted: F3A loop view, 4 programs × 5 end answers × 5 jump answers, stepped to the end, then scrub, previous, Play,
  Pause, Reset (4,475 states); F2D lanes, every statement × `n_fail++` on and off × three answer modes, stepped to the
  end, then the same transport; F2E lanes, every way the run goes × three answer modes, the same (6,038 scripted
  states in all).
- Seeded random walks: the three embed configurations × 8 walks × 120 actions over every enabled control (4,084 states).
- **10,122 compared states, 0 differences.**
- Check of the check: with one word changed in a copy of the base file ("Counters after this step" to "Counters after
  the step"), the same run reported 2,068 of the 10,122 states, the first at the first revealed lanes state of F2D.

### Heights

CSS px of the visual. Default: from the capture tool's `index.json` files, before (setup's BEFORE set) and after.

| Embed | 390 dark | 390 light | 1440 dark | 1440 light | Reserved (mobile / desktop) |
|---|---|---|---|---|---|
| F2D @558 default, before | 1358 | 1358 | 928 | 928 | 1358 / 928 |
| F2D @558 default, after | 1358 | 1358 | 928 | 928 | |
| F2E @630 default, before | 2233 | 2233 | 1727 | 1727 | 2233 / 1727 |
| F2E @630 default, after | 2233 | 2233 | 1727 | 1727 | |
| F3A @603 default, before | 1277 | 1277 | 975 | 975 | 1277 / 975 |
| F3A @603 default, after | 1277 | 1277 | 975 | 975 | |

- Operated states from the capture tool (`--states all --max-states 30`): every state up to and including the first
  Play has the same height before and after, at both widths and in both themes (F2D s01 to s11, F2E s01 to s05; F3A
  s01 to s07, two past its first Play at s05, and every F3A state at 390 light). The later states follow a timed Play
  that stops on a different step in each run (for example F2D 1440 dark s14: step 4 of
  11 before, step 6 after), so the tool's pairs show different steps: 32 of 84 pairs differ in F2D, 32 of 60 in F2E,
  3 of 51 shared labels in F3A. They are not comparable and were not used.
- The end of every run, which the tool does not reach: a scratch Playwright script (through `scripts/browser-slot.sh`)
  revealed and scrubbed to the last step for F2D with `$error` (counter on and off), `$fatal`, `$stop` and `$finish`,
  and for F2E with each of the four ways the run goes, at 390 and 1440 in both themes: 36 states. For a BEFORE set the
  same script ran with the base file served by the dev server for about three minutes (the file was then restored; its
  SHA-1 before and after matched, and it was committed from that content). **36 of 36 end states have the same height
  before and after** (F2D 390: 2940 to 3202; F2E 390: 3539 to 3982; F2D 1440: 2032 to 2113; F2E 1440: 2608 to 2809).
- No operated state grew. No text size changed; nothing was under 11 px.

### Look (what was seen)

Images under `test-results/design-previews/batch-6/RunEndingExplorer/` (not committed): `after/<lesson>/` (the capture
tool, 390 and 1440, both themes, `--states all --max-states 30`, with `compare--…` sheets against setup's BEFORE set;
84, 60 and 74 captures, 0 errors), `after/extra/` and `before/extra/` (the 36 end states each, and the select with
keyboard focus at 1440), and `crops/` (side-by-side crops used to look).

1. Default (compare sheets, 390 and 1440, both themes): the tier field is the only visible change, and the checked box
   on the code screen is the primary blue (light blue in dark mode, dark blue with a white tick in light mode) instead
   of cyan. Both read against the dark code screen.
2. Revealed lanes (capture-tool states of F2D, steps 4 to 10 of 11, and F2E, steps 7 and 10 of 54, at 1440 and 390, both
   themes): the lanes' well and the
   process table are now opaque; in dark mode they read as neutral dark cards instead of brown-tinted ones, in light
   mode as white instead of a faint cream. The cursor is the one cyan line on the lanes.
3. End states (F2D `$fatal` 1440 dark, `$stop` 1440 light; F2E hang 390 light, zero-delay loop 390 dark, `$finish`
   deleted 1440 light before and after): the ending panels are the part's opaque emerald and caution panels; the lanes
   and the table are opaque beside them; the logs are the dark screen in both themes.
4. The select's focus ring (keyboard focus, 1440, both themes) is a light ring on the code screen in both themes.
   One round was enough; nothing was changed after the first captures.

### Unit tests and lint

- `tests/components/RunEndingExplorer.test.tsx`, `tests/components/lazy-mdx-heights.test.ts` and
  `tests/components/a11y-phase0.test.tsx`: 52 of 52 pass after the last edit; no expectation changed.
- `eslint --max-warnings 0` on the component and its test: clean. `npx tsc --noEmit -p .` once at the end: exit 0, no
  output.

### Gate result per embed

Each from an unmodified run after the last edit to the component (`--base 196de72c…`, `--url http://127.0.0.1:3210`,
`--only RunEndingExplorer@<line>`); the three runs were taken one after another in one browser slot.

- **F2D @558: `PASS — every required gate passed`.** REVIEW G14 at 1440 dark and light: "No drawing isolated in the
  default state or after the first reveal" (accepted under S1). The gate's reveal presses only the "Reveal without
  predicting" buttons on screen at that moment; F2D nests its second question inside the first, so the lanes never
  render in the gate: G5 measured 0 texts and G17 checked 0 views for this embed. The same lanes in F2E were measured.
- **F2E @630: `FAIL — 1 of 11 gates failed`.** G14 "first drawing pixels (0.00% changed (floor 5.5%))" at 1440 dark and
  light. The view declares no `data-fig-art`, so the gate isolates the physical SVG after the reveal, which is
  `ProcessLanes`' lanes drawing, a shared part already in the new look and unchanged here: ruling S1, recorded, not
  chased. Every other gate passes: G5 68 texts (min 6.07:1) and 28 marks (min 3.40:1); G17 8 views, 0 findings (the
  focal cursor's outline measured).
- **F3A @603: `PASS — every required gate passed`.** G5 140 texts (min 5.51:1), 24 marks (min 4.07:1).
- All three: G7 notes 2 existing palette classes on untouched lines, `text-cyan-200` and `text-amber-200` in
  `SchedulerLoopView.tsx` (the log's newest line and severity placeholder on the code screen, kept by the part job).

### Decisions a reviewer may overturn

- **The focal part is the cursor, not a lane.** The words point at the `initial` lane (F2D) and at the lanes still
  waiting at the end (F2E). `ProcessLanes` exposes only the cursor as a focal hook; naming a lane would need an edit to
  `ForkJoinVisualizer.tsx`, which is not this job's file. The cursor sits on the lane the narration is about at each
  step.
- **Opaque well through `className`.** It relies on tailwind-merge dropping `ProcessLanes`' `bg-[hsl(var(--fig-well))]`
  in favour of `bg-card`. If the part ever adds its own opaque base, the drawer's class should go.
- **The table painted through a child variant** (`[&>:first-child]:bg-card` on the grid) instead of a wrapper element,
  to keep the DOM identical. It depends on `ThreadTable` staying the grid's first child; a reviewer may prefer an opaque
  base inside `ThreadTable` itself (a `ForkJoinVisualizer` change).
- **Control colours.** `accent-primary` for the checkbox and `ring-code-foreground` for the select, not a figure hue:
  they are controls (S2). In light mode the primary accent (200 88% 31%) on the code screen is the weakest of the two.

### Kit requests (kit parts seen in the old look; not overridden here)

- `PredictionPrompt`: 15 literal colour tokens (the amber card both lanes views sit on, option states, the lock button,
  the feedback text). In F2D the second card is nested inside the first, amber on amber.
- `PlaybackControls`: 3 (Play and the slider in literal cyan). `SegmentedControl`: 2 (F2E's selected way, literal cyan).
  `CodeTrace`: 3 (the executing line). `ValueChip`: 3 (the changed counter).
- For the owner of `ForkJoinVisualizer.tsx` (shared part, not kit): an opaque base for `ProcessLanes`' well and for
  `ThreadTable` when they sit on a coloured card, so drawers need not paint them; a focal hook for a lane, for lessons
  whose words name a process rather than the current step.

### Unresolved

- G14 on F2E @630 (first drawing pixels 0.00% changed): the drawing is `ProcessLanes`, ruling S1.
- F2D's lanes are never seen by the gate (nested prediction, above); only the capture tool, the scratch script and the
  F2E run show them.
- At 390 the lanes keep their 620 px minimum and scroll sideways (`ProcessLanes`); in later steps the focal cursor is
  outside the visible part until the reader scrolls. At the last step it stands on the axis' end, over the ✓ and ⏸
  marks. Both were so before.
- At 390, F2D's statement line wraps into a narrow column beside the line control (`CodeTrace` with
  `renderLineControl`, the control is `max-w-[11rem]`). It was so before; narrowing the control would change the
  default height.
- The capture tool's states after a timed Play land on different steps before and after, so their heights were not
  compared; the 36 end states were compared instead.

### Wrap note (wrap job, 2026-12-11)

Wrap record: 2 of 3 pass (@558, @603); @630 fails G14 on the unchanged `ProcessLanes` drawing, as the job found (Gate failures left, 1). The gate still never sees F2D's lanes. Review: W11 (decision) and W22 (likely pre-existing) open; W21 is a kit request.

## TimescaleLab

Component: `src/components/visuals/TimescaleLab.tsx`. Commits on figures/batch-6: 3c0b36aa (the restyle), 5d5284ba (log focal ring, cursor gaps at the tick labels), 4a78ac87 (ticks covered by a focal mark hidden, bin edges at full strength, log focal ring drawn outside the dark screen). Test file: one selector in `tests/components/TimescaleLab.test.tsx` (the scaled-delay marker is found by its position, `cy="34"`, not by its old literal amber fill); the expectation is unchanged.

### Idea and focal part per embed

| Embed | Lesson words the figure serves | Focal part (`data-fig-focus`) |
| --- | --- | --- |
| F2D @663 read-time, preset f2d-printing-time | watch which lines of the log change | the log, as the code prints it (`log`): a ring and glow drawn 5 px outside the dark code screen |
| F3A @1151 rounding | the delay always lands on a tick of the element's own precision | the wake tick on the ruler (`wake-tick`): solid cyan tick and dot with a soft glow; the scaled delay is a hollow neutral ring |
| F3A @1264 two-modules | each module rounds to its own precision; a finer precision elsewhere does not help a coarse module | the u_slow lane and its wake diamonds (`u-slow-lane`), present in the default state |
| F3A @1666 read-time | the %t column uses the Table 20-3 defaults | the time readings table (`time-readings`), neutral raised glass; the current row in cyan fill |
| F3A @1975 read-time, make it work | %t is the only column that stays comparable | the time readings table (`time-readings`) |
| F3A @2182 which-unit | predict the unit of module b; notice which rule decides | the resolved-units table (`resolved-units`); the b row in cyan fill |
| F3A @2359 global-precision | one file can change it | the comparison table (`comparison`), shown once both predictions are made |
| F3A @2677 cross-scope | follow the value across the package boundary | the crossing value chip (`crossing-value`) in indigo (a multi-bit value), shown after the reveal |

One focal part per embed; the read-time lab chooses between the log and the readings table by preset (F2D is about the log, F3A about the %t column).

### What changed

- Figure stage: `fig-panel` on the lab frame; opaque screens behind the three SVG drawings (TickRuler, AbsoluteAxis, TripleRuler) with the well rim; rulers, ticks and leaders in `stroke-fig-generic`.
- Colour now carries one meaning each. Cyan is the active thing: the wake tick, the u_slow wake diamonds, the current reading row, the $time bin that is hit, the "now" cursor. Indigo is the value that crosses the package boundary. Emerald is right or robust, rose is wrong or a decoy. Neutral glass is everything else.
- Literal colours removed: amber scaled-delay marker (now a hollow neutral ring), emerald wake tick (now cyan), violet u_slow diamonds (now cyan, the focal part), amber "now" cursor (now cyan), emerald $time bin (now cyan fill), amber crossing chip (now indigo), emerald read-time reveal panel (now neutral glass), amber "contributes" and "Fragile" verdicts (now neutral), amber decoy and rejected verdicts (now rose), emerald "unchanged" and amber "changed" cells (now muted and foreground), amber missing-unit cells (now muted). Range and checkbox accents use `accent-primary` in place of `accent-cyan-500`.
- Code and log stay on the dark code screen with no tint.
- Pressed suspects and chosen fixes use `border-primary bg-muted`; buttons keep the site looks and `min-h-10`.
- The TripleRuler cursor has gaps where it crosses the two tick-label bands, so it never strikes through a number; a tick that a focal mark covers (the wake tick, a row tick under the cursor) is hidden instead of drawn underneath.
- Phone legibility: below 640 px the TickRuler and TripleRuler draw at 1.25 times their width (minimum widths 450 and 525 px, inside the existing scrollers) so their 9-unit text reaches 11 px; the AbsoluteAxis keeps its size and sets its text to 11 px below 640 px, with the axis labels and caption moved 1.5 and 2 units to keep clear of each other.
- Tables that became focal parts gained a border; a `-my-px` on each table keeps the height unchanged.

### Proof that words and behaviour did not change

jsdom, base 196de72c against the final component: the eight embeds' props, ten seeded walks of up to 120 actions each (clicks, typed text and numbers with blur, selects, ranges); every element with its own text or an aria-*, role, title, test id, name, for, type, value, open, hidden, disabled, tabindex, href, min, max, step or id attribute is compared in document order, with live control state, last focus and the whole text. 9,680 compared states, 0 differences (on 3c0b36aa and again on 4a78ac87; the second run printed its result and vitest then reported a 600 s test timeout, with the machine's load average above 150). The harness found 2,734 differing states out of 9,680 when five revealed-state phrases were altered on the base side. `<defs>` are skipped (new gradient ids) and nesting depth is not compared (the u_slow labels moved into the focal group).

Unit tests: 245 of 245 in `tests/components/TimescaleLab.test.tsx` on the final file; with the lazy-heights and a11y-phase0 tests they passed on 3c0b36aa. eslint clean on both files.

### Heights (CSS px, both themes measured equal)

Default state, before and after, against the reserved height:

| Embed | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| F2D @663 | 1739 | 1739 | 1463 | 1463 |
| F3A @1151 | 1048 | 1048 | 738 | 738 |
| F3A @1264 | 1550 | 1550 | 1050 | 1050 |
| F3A @1666 | 1870 | 1870 | 1365 | 1365 |
| F3A @1975 | 2247 | 2247 | 1757 | 1757 |
| F3A @2182 | 1542 | 1542 | 1093 | 1093 |
| F3A @2359 | 1240 | 1240 | 815 | 815 |
| F3A @2677 | 1507 | 1507 | 1084 | 1084 |

Operated states that grow, all at 390 only and all from the 1.25 times phone drawing of a ruler whose 9-unit text was under 11 px:

- read-time with the TripleRuler, +38 px: @663 after locking in 1920 to 1958 and after revealing every moment 2080 to 2118; @1666 2041 to 2079 and 2001 to 2039; @1975 2379 to 2417 and 2339 to 2377.
- rounding with the TickRuler: the drawing is 126 units high, so it grows by 31.5 px at 390; there is no BEFORE capture of that state to measure against (AFTER: 1785 px after locking in).

Every 1440 state compared (20 of 24 F2D states and 16 of 20 F3A states in common with BEFORE) kept its height.

### Gate results (`--only`, base 196de72c, run on 4a78ac87 unless noted)

The machine's load average stayed between 60 and 170 through the gate runs (other jobs), and many runs ended with "Browser measurement incomplete" (screenshot, scroll or wait timeouts). Every run below is an unmodified `node scripts/figure-gates.cjs <lesson> --base 196de72c --url http://127.0.0.1:3210 --only 'TimescaleLab@<line>'`.

| Embed | Result on the final code | Failing gates and what they name |
| --- | --- | --- |
| F2D @663 | FAIL, incomplete (two tries) | G11 to G16 incomplete (screenshot timeouts); G5 texts min 1.95:1, 2 below floor (parts of the TripleRuler "now" label), 4 unmeasured, marks min 4.23:1; G6 no phone samples (incomplete); G17 default focal part has no measurable outline (11 views). On 5d5284ba a complete run failed only G5 and G17 (the log ring measured 2.81:1 inside the dark screen in light); G12 passed there after the cursor gaps. |
| F3A @1151 | FAIL, incomplete (two tries, wait timeouts) | On 5d5284ba a complete run failed only G5: 8 marks at 1.00:1, the generic ticks under the cyan wake tick, which 4a78ac87 hides. |
| F3A @1264 | not complete | one run ended incomplete, the next was stopped when the work stopped; an earlier run was cut by the dev server reloading after an edit. |
| F3A @1666 | FAIL, incomplete | G11 to G16 incomplete (scroll timeouts); G5 texts min 1.95:1, marks min 1.00:1, 50 below floor, 50 unmeasured; G17 revealed focal part has no measurable outline (1 view). A retry was queued and not run. |
| F3A @1975 | FAIL, 1 of 11 | G5: 41 marks at 2.75:1 (the TripleRuler precision minor ticks, `stroke-fig-generic` at opacity 0.6), 6 lines at 1.00:1 (not identified), the "now" label text at 1.95:1 dark and 2.45:1 light; 54 unmeasured at 390 (inside the drawing's scroller). G14 and G17 pass. |
| F3A @2182 | FAIL, 1 of 11 | G5: 0 below floor, 14 unmeasured at 390 ("1 (all files)" and "Compilation unit", table cells past the scroller's visible width). REVIEW G14 "No drawing isolated" at 1440, both themes (standing ruling S1). |
| F3A @2359 | PASS | REVIEW G14 "No drawing isolated" at 1440, both themes (S1). |
| F3A @2677 | not complete | one run ended incomplete; its retry ran beside the @663 run for a few minutes after a chain hand-off and was stopped; a later retry was not run. |

Type check: `npx tsc --noEmit -p .` on the final tree exited 0 with no errors (an earlier run on 3c0b36aa also had none).

### Decisions a reviewer may overturn

1. The read-time lab names its focal part by preset: the log for F2D @663, the readings table for F3A @1666 and @1975.
2. The log's focal ring is drawn 5 px outside the dark code screen (absolute, no layout change) so the outline is measured against the page, not the screen.
3. Cyan replaces emerald for the wake tick and the hit $time bin, and replaces violet for the u_slow diamonds: they are the active marks, and the lesson's own figure draws the wake tick in cyan.
4. The scaled (unrounded) delay is a hollow neutral ring, not amber: it is a position, not a testbench part.
5. "Contributes" and "Fragile" verdicts are neutral glass; only the culprit or robust fix is emerald and only the decoy or rejected fix is rose.
6. Rulers draw at 1.25 times below 640 px, so operated read-time and rounding states grow at 390 (listed above); the alternative was larger SVG font units, which would change the drawing at 1440 too.
7. The TripleRuler cursor is drawn with gaps at the tick-label bands rather than moved behind the labels.

### Unresolved

1. Gate runs on the final commit are incomplete for @663, @1151, @1264, @1666 and @2677 because of machine load; they need a run on a quieter machine.
2. TripleRuler precision minor ticks are at 2.75:1 (G5 floor 3): `stroke-fig-generic` with `strokeOpacity="0.6"`; full strength would pass but makes minor and major ticks alike. Not changed.
3. The TripleRuler "now" label measures 1.95:1 (dark) and 2.45:1 (light) on its later parts ("units → $time", the number); the cause is not established. At 1440 the drawing in the read-time reveal panel is wider than its column and its right side, label included, sits behind the scroller (seen at 32 ns on @1975); whether BEFORE did the same was not checked.
4. Six 1.00:1 lines remain on @1975 (not identified; likely the precision minor ticks under the cursor).
5. G17: the F2D log ring outside the screen was not measured in an incomplete run; the readings table on @1666 had no measurable outline in one view. Both need a complete run before a ruling.
6. G5 unmeasured cells behind the which-unit table's scroller at 390, the same kind as batch 5's ruling on text behind the base's scrollers.
7. AFTER captures: the round-1 set (commit 3c0b36aa) holds 24 F2D captures and 77 F3A captures in the predict-reveal states at 390 and 1440, both themes (11 F3A captures timed out; part of the 1440 light pass was stopped to free the browser slot). There is no capped walk and no capture of the final commit in `after/`; after round 1 the cursor gaps, hidden covered ticks, full bin edges and the log ring position changed.
8. Kit parts keep their own look (S8): PredictionPrompt, CodeTrace, SegmentedControl, ReorderList, HintLadder. No kit request filed.

### Review fixes

Commit 238f134d, on the four faults of the independent review. Words, aria values, roles, test ids and behaviour are unchanged (unit tests below); all new layout is below 640 px except the table frames.

1. **F3A @1975, TripleRuler cut at 390 (fixed).** Below 640 px the ruler is back at the base's 420 px (one unit per pixel at 390, as BEFORE), and its text is set to 11 px there (the rule the AbsoluteAxis already used), in place of the 1.25 times drawing. The "now" label goes to the side of the cursor that keeps it inside the part of the drawing its scroller shows (the scroller's width is measured; at 640 px and up the base rule is unchanged). Below 640 px the label sits 2 units lower (it crossed the screen's top edge at 11 px) and the top row's name 6 units lower, so the two keep clear. Measured at 390 on the reveal: drawing 420 in a 298 px scroller, text 11 px, the cursor at 26 ns, the hit bin and the whole label in view; the 30 and 40 labels and bins 3 and 4 behind the edge, as in BEFORE. Moment 1 (1.3 ns), whose label BEFORE and round 1 both cut at the edge, now shows it whole.
2. **F3A @1151, TickRuler cut at 390 (fixed).** Back at 360 px below 640 with 11 px text. At 390: the wake tick at 202 to 218 px of a 298 px view, the 2.9 ns tick and the whole caption in view; only the 3 ns tick label sits behind the edge, as in BEFORE.
3. **F3A @1264, AbsoluteAxis off its screen at 390 (fixed).** Below 640 px the axis is composed for the width it has: its viewBox is as wide as its scroller (300 to 360 units) at one unit per pixel, so its 11 px text stays 11 px. Which wake labels show is still decided on the 360-unit drawing, so no label comes or goes with the width. The u_slow name sits 2 units higher below 640 px (its descenders met the wake labels). At 390: 306 units in a 306 px scroller, nothing scrolls or is cut, both lane ends, the axis to 30 and both u_slow wake labels in view. Height 154 px as before. BEFORE also cut the right 54 units at 390 (its '3 times' axis ran to 50, the 50 label behind the edge).
4. **Tables scroll 1 px up and down (fixed).** The `-my-px` on the three tables is gone. The scroller carries the payback as `!-mb-0.5` (`tableFrame`); it has to be important because a parent's `space-y` sets margin-bottom to 0 on every child after the first, which a first try without it showed (+2 px). Measured in every captured state of every embed at 390 and 1440, both themes: scrollHeight equals clientHeight on every table scroller.

Heights: every predict-reveal state with a BEFORE capture (F2D @663, F3A @1666 and @1975, 390 and 1440, both themes, 58 states) now has BEFORE's height exactly, so the +38 px and +31.5 px growth of round 1 is gone. The default heights of the other five embeds match the table above at 390 and 1440.

Checks: 245 tests in `tests/components/TimescaleLab.test.tsx` and the a11y-phase0 test pass (259), `tests/components/lazy-mdx-heights.test.ts` passes (28), eslint is clean. AFTER captures of the final code: `test-results/design-previews/batch-6/TimescaleLab/after-fix/` (F3A 112 and F2D 24 captures, 0 errors; each capture records every scroller's sizes, clipped text and overlapping text boxes in `index.json`). I looked at the 390 captures of the four faulted states in both themes.

Gate lines (base 196de72c, `--only`, on 238f134d; every run complete, none incomplete; `npx tsc --noEmit -p .` exits 0):

- F2D @663: FAIL 1 of 11, G5 636 texts (min 1.95:1), 224 marks (min 1.00:1), 12 below floor, 28 unmeasured.
- F3A @1151: FAIL 1 of 11, G5 80 texts (min 6.07:1), 48 marks (min 1.00:1), 2 below floor.
- F3A @1264: FAIL 3 of 11. G5 76 texts (min 5.33:1), 92 marks (min 2.25:1), 18 below floor. G12 6 findings "u_slow / line (label intersects a painted mark)", only at 768, 1280 and 1440, where the drawing is round 1's unchanged (the fix is below 640 px). G17 32 findings: the u_slow lane line (`stroke-fig-generic`, 2.24 to 2.91:1) and the wake diamonds (2.48 to 2.61:1) as the focal outline, with the same values at 390 as at 768 to 1440. Round 1 never completed a gate run on this embed, so these three are first seen here; none comes from these fixes. Not chased: they are outside the four faults.
- F3A @1666: FAIL 1 of 11, G5 256 texts (min 1.95:1), 216 marks (min 1.00:1), 53 below floor, 32 unmeasured.
- F3A @1975: FAIL 1 of 11, G5 268 texts (min 1.95:1), 204 marks (min 1.00:1), 53 below floor, 32 unmeasured (round 1: the same kinds, Unresolved 2 to 4).
- F3A @2182: FAIL 1 of 11, G5 0 below floor, 14 unmeasured (cells behind the table's scroller at 390, Unresolved 6); REVIEW G14 "No drawing isolated" at 1440, both themes (S1).
- F3A @2359: PASS; REVIEW G14 "No drawing isolated" at 1440, both themes (S1).
- F3A @2677: PASS; REVIEW G14 "No drawing isolated" at 1440, both themes (S1).

Not fixed:

- F2D @663 at 390: at 10 ns of a 12-unit span the TripleRuler's cursor sits at 331 units, behind the edge of a 298 px view, and the label, kept at the cursor, is cut. BEFORE draws the same. Composing the ruler to its scroller's width like the AbsoluteAxis would show it, but crowds the tick labels of long spans (labels up to five digits every 24 units); not done.
- No scroll cue on the ruler scrollers: a hint line would add words. BEFORE had none either.
- At 1440 the top row's name and the "now" label still nearly touch when the label runs over the name (as in BEFORE; the gate's text boxes overlap by about 9 px).

### Wrap note (wrap job, 2026-12-11)

Wrap record on the final source (`238f134d`): 2 of 8 pass (@2359, @2677, both with G5 and G17 measuring nothing); the six failures equal the fix job's runs (Gate failures left, 3 to 7). The Gate results table and Unresolved 1, 5 and 7 above are older than the review fixes and the record: every run now completes, @663's G17 passes, and `after-fix/` is the AFTER set of the final source. Review: faults W1, W2, W3 and W24 closed; fault W18 (the "now" label across the well's top edge) still open; minors W5, W20, W25, W27, W28, W29 open, W4 and W26 partly answered, W19 answered.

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

### Wrap note (wrap job, 2026-12-11)

Wrap record: 3 of 4 pass, @722 for the first time (both earlier runs were lost to timeouts); @1497 fails G5 on 6 kit matrix headers behind the kit's own scroller at 390 (Gate failures left, 2). Review: W12, W13, W30, W31 open; W14 open for the look at 390 light and an AFTER set of @375 and @512 (the gate part is answered).

## LoopTracer

Component: `src/components/visuals/LoopTracer.tsx`. Commit on figures/batch-6: db8229b1 (the restyle). No test
file changed; no lesson, kit, gate, exceptions or baseline file was edited. Base commit for every gate run:
`196de72c7eb51089720bba50e128d9bded559731`. The kit parts the tracer uses (`VisualFrame`, `CodeTrace`,
`PlaybackControls`, `PredictionPrompt`, `SegmentedControl`, `ValueChip`, `bitClassName`) keep their own look (S8).

### Idea and focal part per embed

All three embeds are in F2C `flow-control.mdx`. The tracer has no drawing in its default state (the inputs, the code
and the prediction); the drawing, the flowchart, appears after a prediction is locked in or skipped.

| Embed | Lesson words the figure serves | Idea | Focal part (`data-fig-focus`) |
| --- | --- | --- | --- |
| @393 `for-continue-break` (6 loops in the menu) | "Commit to its pass count, then step it and watch the flowchart: on the `continue` pass the step `i++` still runs, and on the `break` pass the loop ends with `i` still 3." | which box of the loop runs at each step | the flowchart box executing now (`flow-box`, the box with `aria-current="step"`): cyan (active) at full strength, raised, glowing |
| @427 `foreach-visit-order` (1 loop) | "Predict its output, then step it and notice that `m`, the rightmost index, changes fastest and that `break` ends the whole loop." | the order of the index pairs | the loop variables `k` and `m` (`loop-vars`): raised neutral glass round the label and the chips |
| @911 `repeat-1101` (5 loops in the menu) | "Switch the *Type of n* … type x or z into one bit, and predict the pass count before each run." | the pass count a declaration gives | the pass counter (`passes`): raised neutral glass |

The focal part is chosen by the preset the tracer opens on (`FOCAL_BY_OPENING`; the default opening is the flowchart
box), so changing the loop in the menu keeps the embed's focal part. It is paint only. The loop variables and the
pass counter have no protected role, so they are neutral when focal (a heavier outline in the secondary neutral,
offset 7 shadow, neutral glow), as TimescaleLab's readings table is.

### What changed

- **Panel.** `fig-panel` on the `VisualFrame` (the tier field behind it). No size change.
- **Inputs** (the Loop menu, the type of n, the bits, N or c): a recessed tray, opaque (`bg-card` under the
  `--fig-well` tint), inset shade, a soft hairline (`border-border`; it holds controls, not the drawing). Before: a
  plain card. Controls keep the site look.
- **Flowchart** (`data-fig-art="flowchart"`): a recessed, opaque tray with the secondary neutral as its border
  (`border-fig-generic`), so the amber prediction card does not show through it (S7). Its 1 px border and 5 px padding
  sit in a 6 px negative margin, so it takes no layout (proved below); it reaches 6 px into the gaps round it.
  - A box at rest: neutral glass (quiet gradient over `bg-card`), lit rim, soft shadow (offset 3), its soft hairline.
    Before: a plain card.
  - The box executing now: cyan. As the focal part (@393) at full strength, a 2.5 px outline (1 px border plus a 1.5 px
    ring; the 2 px left edge it had before is kept), raised (offset 7) and a cyan glow. Where another part is focal
    (@427, @911) it is cyan at rest (40% of the body), 1 px cyan outline, rim and soft shadow, no glow. Before: a
    `primary` left edge on `bg-muted`. "Now" is `text-fig-cyan-text` (was `text-primary`).
  - The loop-back box and the exit branch keep their dashes, now in the secondary neutral (`border-fig-generic`) so the
    dashes read (before: `border-border`, barely visible).
  - The jump tag (`↪ continue`, `⇥ break`) is a neutral glass chip.
- **Loop state chips** (Passes, Sim time, Statements at t) and the **variable chips**: neutral glass at rest
  (quiet gradient over `bg-card`, rim, soft shadow) instead of `bg-muted`. A variable that just changed keeps its
  2 px ring and ▲, now in the active hue (`ring-fig-cyan`, `text-fig-cyan-text`; were `ring-primary`, `text-primary`).
  The literal-bit cells are the kit's `bitClassName` (unchanged).
- **What happened at this step** (the narration and the rule): opaque neutral glass with the rim and soft shadow.
- **Input error** ("Type exactly four bits…"): an error at rest, 1 px rose outline (`border-fig-rose`) over the rose
  body at 40%, rim and soft shadow; the text stays `text-danger`. Before: a plain card.
- **Current line and Console**: unchanged, the dark code screen in both themes (S5).
- No word, font size, weight, padding or border width changed. The only new boxes are the two trays above, each in a
  negative margin of its own size.

### Proof that words and behaviour did not change

jsdom (scratch vitest config and test in the git-ignored `test-results/proof-looptracer/`, not committed): the base
file (`git show 196de72c:src/components/visuals/LoopTracer.tsx`) and the new file rendered side by side, each in its
own `<form>`, the same action applied to both, compared after every action: every element's own text, every
`aria-*`, role, title, test id, name, for, type, value, open, hidden, disabled, tabindex, href, min, max, step, id
(normalised), live input, select and checked state, the last focused element and the whole text. Fake timers, so Play
is driven. Configurations: the three embeds' props and the default opening.

- Scripted: every loop in each embed's menu (23 openings), each answer locked in and the reveal without predicting,
  then every step with Next, Restart, Play with six timer ticks, Pause, and the scrubber at its end, start and middle:
  1,754 compared states, 0 differences.
- Seeded: 8 walks of 120 random actions per configuration over whatever controls are on screen (clicks, selects,
  sliders, typed bits and numbers including invalid ones, timer ticks): 3,872 compared states, 0 differences.
- The check catches a change: with three phrases altered on the base side ("back to the test", "Statements at t = 5",
  "just changed"), 1,603 of the 5,626 states differ.

Layout (Playwright on the dev server, scratch script): for every embed, every loop in its menu and every step after the
reveal, at 390 and 1440 (dark), the tracer's height and the top and height of every element with a test id were
measured, then the base's box model was put back on the two trays (flowchart: no margin, padding or border; loop
variables: the column's 12 px gap above and nothing else) and measured again: 330 states, 0 differences. An earlier
version of the loop-variables tray grew @427 by 6 px at 390 (the column's `space-y-3` also sets the bottom margin);
the bottom margin is now `!-mb-1.5`, and this measurement is from after that fix.

Unit tests: `tests/components/LoopTracer.test.tsx` 25 of 25, `tests/components/lazy-mdx-heights.test.ts` 28 of 28,
`tests/components/a11y-phase0.test.tsx` 14 of 14. eslint clean on the component and its test.

### Heights (CSS px)

Default state, both themes equal, against the reserved height (`lazy-mdx-interactives.ts`: mobile at 390,
`height` at 1440):

| Embed | Reserved 390 / 1440 | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- | --- |
| @393 | 1024 / 807 | 1024 | 1024 | 807 | 807 |
| @427 | 955 / 719 | 955 | 955 | 719 | 719 |
| @911 | 1099 / 811 | 1099 | 1099 | 811 | 811 |

Operated states, from the capture tool's walk (the same 212 states BEFORE and AFTER, 390 and 1440, both themes):
149 have the same height. The other 63 are all states reached after Play (Pause, Play again, Next after Play, the
speed choices): the step the walk stops on depends on timing, so the two runs stop on different steps. Their heights
come from the same small set on both sides (for example @393 at 390: 2170 or 2190), except three values the BEFORE
walk never stopped on (@427: 1882 at 1440 and 2681 at 390; @911: 2578 at 390). The deterministic operated states
match exactly, for example after "Lock in prediction": @393 2190 (390) and 1476 (1440), @427 2697 and 1852, @911 2558
and 1836, and every Loop-menu choice and the open assumptions.

The step-by-step layout measurement above (330 states, every step of every loop in every embed, 390 and 1440) is the
proof that no operated state grows: no state of the tracer changed height. No text was under 11 px at 390 before
(the smallest is `text-xs`, 12 px), so no state was allowed to grow, and none did.

States the capture tool does not reach, captured by a scratch script into `after/extra/` (390 and 1440, both
themes): the continue and break passes with the jump tag and the last step (@393), bits x101 after the reveal and the
input error (@911). Looked at; no BEFORE capture of them exists to compare heights with.

### Gate results (`--only`, base 196de72c, unmodified runs after the last edit)

Each an unmodified `node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2C_Procedural_Code_and_Flow_Control/flow-control.mdx --base 196de72c7eb51089720bba50e128d9bded559731 --url http://127.0.0.1:3210 --only 'LoopTracer@<line>'`,
run on the working tree after the last edit to the component (the file then was identical to db8229b1; the gate
report names HEAD 915faa4b because the restyle was not yet committed). The machine was quiet (load average 4 to 9).

| Embed | Result | Notes |
| --- | --- | --- |
| @393 | PASS, every required gate | G5: 152 texts (min 6.01:1), 36 marks (min 4.07:1); G14 and G17 pass, 0 findings |
| @427 | PASS, every required gate | G5: 160 texts (min 6.01:1), 40 marks (min 4.25:1); G14 and G17 pass, 0 findings |
| @911 | PASS, every required gate | G5: 160 texts (min 5.57:1), 32 marks (min 4.25:1); G14 and G17 pass, 0 findings |

No G14 REVIEW note was printed for any embed. Reports:
`test-results/design-previews/codex/F2C_Procedural_Code_and_Flow_Control--flow-control/*.only-7.json`, `only-9`,
`only-17` (not committed).

Type check: `npx tsc --noEmit -p .` on the tree after the gates exited 0 with no errors.

### Decisions a reviewer may overturn

1. The focal part is chosen by the opening preset: the box executing now (@393), the loop variables (@427), the pass
   counter (@911). One component, three focal parts, because the three paragraphs point at three different readouts.
2. The loop variables and the pass counter are neutral when focal (no protected role); the alternative was cyan,
   which means active.
3. The box executing now is cyan at rest where it is not the focal part (@427, @911): it is in the active state, and
   the lesson's stepping depends on seeing it; it is neither raised nor glowing there.
4. The two trays reach 6 px past the content they hold (into the gap round the flowchart, and into the column gap
   and the 12 px gaps above and below the loop variables), so no box grows. Seen on the page: the flowchart tray's
   left edge sits 6 px left of the Current line screen and of the narration card.
5. The inputs tray has a soft hairline rather than the secondary neutral of the flowchart tray: it holds controls,
   and with the stronger border it competed with the code screen in the default state.

### Unresolved

1. The default state (before a prediction) has no drawing and no focal part: the inputs, the kit code screen and the
   kit prediction card. Its new look is the panel's field and the recessed inputs tray, a small change on the page.
   Giving the default state a drawing would add elements, which this job may not do.
2. Kit parts keep their old look (S8), listed as kit requests: `PredictionPrompt` (literal amber card, emerald and rose
   verdicts, the amber lock button), `ValueChip` (literal slate, cyan, rose, amber and indigo value colours, the
   `ring-cyan-400` change ring), `bitClassName` from `BitStrip` (the same literal value colours on the literal-bit
   cells of a `logic` variable), `SegmentedControl`, `PlaybackControls` and `VisualFrame`'s assumptions disclosure.
3. AFTER captures (not committed): `after/F2C_Procedural_Code_and_Flow_Control--flow-control` (212 captures, 0
   errors, with before|after compare sheets) and `after/extra/` (20 captures) were both taken after the last edit to
   the component. `after/extra/` holds no @427 state; the @427 loop-variables tray was looked at in the capture
   tool's states sheets.
4. The 63 operated states reached after Play are compared by height only in the step-by-step measurement, not
   against BEFORE images of the same step: the capture tool's Play timing stopped BEFORE and AFTER on different
   steps.

### Wrap note (wrap job, 2026-12-11)

Wrap record: 3 of 3 pass, the same numbers as the job's runs. Review: W9 and W10 open; W21 is a kit request.

## DeferredReportVisualizer

Component: `src/components/visuals/DeferredReportVisualizer.tsx`. Commit on figures/batch-6: d6a0f629 (the restyle). No
test file changed; no lesson, kit, gate, exceptions, baseline or other source file was edited. Base commit for every
gate run: `196de72c7eb51089720bba50e128d9bded559731`. The visualizer has no parts of its own under `src/components`:
it imports only kit parts (`VisualFrame`, `SegmentedControl`, `CodeTrace`, `PredictionPrompt`, `PlaybackControls`,
`ValueChip`, `OutcomeGroups`, `ownerStyles`), which keep their own look (S8). Its region strip, lanes, report tickets
and printed log are drawn in the component file itself.

### Idea and focal part per embed

Both embeds have no drawing in the default state (the scenario controls, the kit code screen and the kit prediction
card). The drawing, the time slot stepped region by region with each process's report queue, appears after a
prediction is locked in or skipped.

| Embed | Lesson words the figure serves | Idea | Focal part (`data-fig-focus`) |
| --- | --- | --- | --- |
| F2C `flow-control.mdx` @809, `preset="reset-nba-flush"` (six presets in the picker) | "Watch the queue in time slot 0 of the traffic-light bench. Start with the reset driven by `<=` at t = 0 and step until the change of `state` flushes both decoders' pending reports" | a violation report waits on its process's queue until the Observed region, and a flush point discards it | the report queues: the tray that holds the processes and their pending-report trays (`report-queues`) |
| F3B `index.mdx` @1381, `preset="assert-forms-glitch"` (one preset, no picker) | "Pick an assertion, predict whether it reports, then step the regions and watch each queued report get flushed or mature." | an immediate assertion reports at once, a deferred one queues and is flushed or matures | the same tray (`report-queues`) |

Both paragraphs point at the queue, and both decoders' queues (@809) are part of it, so the focal part is the tray of
all the lanes rather than one lane. It is paint only and the same in every scenario.

### What changed

- **Panel.** `fig-panel` on the `VisualFrame` (the tier field behind it). No size change.
- **Scenario controls** (the scenario picker @809; the assertion picker and the program-writes toggle @1381): a
  recessed tray of controls on the panel's field: opaque (`bg-card` under the `--fig-well` tint), an inset shade, a
  soft hairline (it holds controls, not the drawing). Its 1 px border and 5 px padding sit in a 6 px negative margin
  (`!mt-2.5 -mx-1.5 !-mb-1.5`; the frame's `space-y-4` sets the top margin), so nothing moves. The scenario picker is
  the kit `SegmentedControl` with its existing `className` prop; the `control_type` picker of the `$assertcontrol`
  scenario stays plain. Before: no tray. This is the default state's one well, and the gate's G14 needs one (see the
  gate results).
- **Report queues (focal, `data-fig-art="report-queues"`).** The lanes list is now a tray that sits lower than the
  lanes on it: an opaque page-colour floor (`bg-background`, so the amber prediction card does not show through it,
  S7), an inset shade, the secondary neutral as its border (`border-fig-generic`), and as the focal part a 1.5 px
  `muted-foreground` ring (2.5 px outline in all, no layout) and a soft neutral glow. Its 1 px border and 5 px padding
  sit in a 6 px negative margin (`!mt-1.5 -mx-1.5 !-mb-1.5`), so the lanes keep their place and width and nothing below
  moves (proved below). Neutral, because a queue has no role. Before: a plain grid with no frame.
- **Lanes** (one per process): neutral glass at rest (quiet gradient over `bg-card`, lit rim, offset-3 shadow, soft
  hairline). The lane running now: cyan (active) at rest, 40% of the body, its 2 px `border-fig-cyan` (the 2 px border
  it had before is kept), not raised and not glowing; "running now" is `text-fig-cyan-text`. Before: `bg-background/50`
  with a literal cyan border.
- **Owner tag** (TB, DUT): 11 px (was 9 px, under the 11 px floor), with 2 px side padding instead of 4 px, so the tag
  keeps about its width and the lane header wraps as before (measured below: no height change). Its colours are the
  kit's `ownerStyles` (S8).
- **Report tickets.** A report here is a violation or failure report, so its hue is rose (error), with the state carried
  by strength and line style as before:
  - pending (on the queue): rose at rest (40% of the body), 1 px `border-fig-rose`; queued (joined at this step): the
    same, dashed; may still mature: the same, dotted 2 px (the 2 px it had);
  - matured (it is printed): rose at full strength, 2 px `border-fig-rose` (kept), still at rest height (one raised
    part per figure);
  - flushed and flushed by Kill: neutral glass, `border-fig-generic`, muted text struck through (kept);
  - not queued: a dashed `border-fig-generic` ghost on `bg-card`, no body.
  - The status word is `text-fig-rose-text` on a live or matured report and muted on a discarded one; the detail
    ("state = x") is `text-muted-foreground` (it was the ticket colour at 80% opacity).
  - Before: amber (queued, pending, may still mature), emerald (matured), slate (flushed), rose (flushed by Kill),
    all literal. Amber means Z and testbench and emerald means match in the figure language; a matured violation report
    is not a match.
- **Empty queue slot:** dashed `border-fig-generic` on `bg-card` (was `border-border/70`, barely visible).
- **Region strip** (Active, NBA, Observed, Reactive, Postponed): each cell neutral glass at rest with a soft hairline;
  Postponed keeps its dashes. The current region: cyan (active) at rest, its 2 px `border-fig-cyan` kept, no glow.
  "✉ report" is `text-fig-rose-text`. Before: literal cyan and rose.
- **Narration** (`deferred-narration`): opaque neutral glass with the rim and soft shadow (was `bg-muted/30`).
- **Printed so far** (the log of reports): an opaque `bg-card` with a hairline, the lit rim and the soft shadow, and no
  glass or gradient over its lines (S5). A certain report is `text-fig-rose-text`, a possible one (`?`) is
  `text-muted-foreground` (it was literal amber).
- **Program-writes toggle** (@1381): pressed, it takes the pressed look of the segmented control beside it from the
  tokens (`border-fig-cyan bg-fig-cyan-fill`); it was literal violet, which means design. Its `min-h-9` and every word
  and attribute are unchanged; it is a control and stays a control (S2).
- **Code** stays the kit's dark code screen (S5). Literal colour classes: 40 in the base, 0 now.
- No word, font size other than the owner tag, weight, padding (other than the tag's sides) or border width changed.
  The two new frames are the controls tray and the queues tray above, each in a negative margin of its own size.

### Proof that words and behaviour did not change

jsdom (scratch vitest config and test in the git-ignored `test-results/proof-drv/`, not committed): the base file
(`git show 196de72c:src/components/visuals/DeferredReportVisualizer.tsx`) and the new file rendered side by side, each
in its own `<form>`, the same action applied to both, compared after every action: every element's own text, every
`aria-*`, role, title, test id, name, for, type, value, open, hidden, disabled, tabindex, href, min, max, step, id
(normalised), input, select and checked state, the last focused element and the whole text. Fake timers, so Play is
driven. Configurations: the two embeds' props.

- Scripted: every scenario in each embed's picker (6 for @809, 1 for @1381), every variant (control_type 4 and 5 for
  the `$assertcontrol` race; a1, a2, a3 each with the program-writes toggle off and on for @1381), each answer locked
  in and the reveal without predicting; after the reveal every outcome and every order, every step with Next, Previous,
  Reset, Play with six timer ticks, Pause, the scrubber at its end, start and middle, and the assumptions disclosure:
  3,437 compared states, 0 differences.
- Seeded: 8 walks of 120 random actions per configuration over whatever controls are on screen (clicks, selects,
  the scrubber, timer ticks): 1,936 compared states, 0 differences.
- Total 5,373 compared states, 0 differences, on the final file. The check catches a change: with three phrases altered
  on the base side ("running now", "flushed by Kill", "Nothing printed yet"), 3,517 of the 5,373 states differ.

Layout (Playwright on the dev server, scratch script `test-results/proof-drv/measure.cjs`): for both embeds, every
scenario and variant above, revealed, every outcome, every order and every step, at 390 and 1440 in both themes, the
visual's height and the top, height and width of every part with a test id, every lane, ticket, list and paragraph
and every button were measured; then the base box model was put back (the queues tray: the 12 px gap above and no
margin, padding or border beyond it; the controls tray: the 16 px gap above and no margin, padding or border beyond
it; the owner tag at 9 px with 4 px side padding) and they were measured again.

- On the final file (`d6a0f629`), dark, 390 and 1440, every scenario and variant in its default state and then every
  step after the reveal: 1,814 states, 0 differences.
- On the file before the controls tray was added (the rest identical), both themes, 390 and 1440, every step after the
  reveal: 3,576 states (@809 2,112, @1381 1,464), 0 differences. An earlier version with the tag at 11 px and its 4 px padding moved "▶ running now" to a second line in
one lane of @809 at 390 (24 px taller); the 2 px padding is the fix, and this measurement is from after it.

Unit tests: `tests/components/DeferredReportVisualizer.test.tsx` 9 of 9, `tests/components/InteractiveSlot.test.tsx`
27 of 27, `tests/components/lazy-mdx-heights.test.ts` 28 of 28, `tests/components/a11y-phase0.test.tsx` 14 of 14.
eslint clean on the component and its test.

### Heights (CSS px)

Default state, both themes equal, against the reserved height (`lazy-mdx-interactives.ts`: `mobileHeight` at 390,
`height` at 1440; @1381 is the `assert-forms-glitch` variant):

| Embed | Reserved 390 / 1440 | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- | --- |
| @809 | 1478 / 1076 | 1478 | 1478 | 1076 | 1076 |
| @1381 | 1146 / 772 | 1146 | 1146 | 772 | 772 |

Operated states, from the capture tool's walk (the same states BEFORE and AFTER, 390 and 1440, both themes):
@809 50 of 64 states and @1381 36 of 72 have the same height. The others are all
states reached after Play (Pause, Play again, Next after Play, the speed choices): the step the walk stops on depends on
timing, so BEFORE and AFTER stop on different steps (for example @1381 at 1440, BEFORE stopped on step 7 of 19 and
AFTER on step 10). The deterministic operated states match exactly, for example after "Lock in prediction": @809 at
390 and 1440 and @1381 at 390 and 1440 equal their BEFORE heights, as do the scenario choices, the assertion choices,
the program-writes toggle and the open assumptions.

The step-by-step layout measurement above is the proof that no operated state grows. One text under 11 px existed
before (the 9 px owner tag, after the reveal); it is now 11 px and no state grew for it.

### Gate results (`--only`, base 196de72c, unmodified runs after the last edit)

Each an unmodified run of `node scripts/figure-gates.cjs <lesson.mdx> --base 196de72c7eb51089720bba50e128d9bded559731 --url http://127.0.0.1:3210 --only '<id>'`
through `scripts/browser-slot.sh`, on the working tree after the last edit (the component file then was byte-identical
to `d6a0f629`). The machine was quiet (load average 5 to 7, memory free 45 to 50%).

| Embed | Result | Notes |
| --- | --- | --- |
| F2C @809 | PASS, every required gate | G5: 78 texts (min 6.06:1), 12 marks (min 6.73:1); G14 and G17 pass, 0 findings |
| F3B @1381 | PASS, every required gate | G5: 62 texts (min 6.07:1), 8 marks (min 6.73:1); G14 and G17 pass, 0 findings |

No G14 REVIEW note was printed. Reports (not committed):
`test-results/design-previews/codex/F2C_Procedural_Code_and_Flow_Control--flow-control/*.only-16.json` and
`test-results/design-previews/codex/F3B_Scheduling_Regions/F3B_Scheduling_Regions.only-24.json`.

An earlier run of @1381, before the controls tray, failed G14 "design declaration (missing a stage with depth)": the
gate looks for a well (`.fig-stage`, `.fig-well` or a `--fig-well` class) and the component had none, since the queues
tray leaves the `--fig-well` token out so the gate can measure its outline (G17 does not measure an element whose class
names the well). The controls tray is that well. Every other gate passed in that run.

Type check: `npx tsc --noEmit -p .` on the tree after the gates exited 0 with no errors.

### Decisions a reviewer may overturn

1. The focal part is the tray of all the lanes (the report queues), not one lane or one ticket: both paragraphs say
   "watch the queue", and @809 asks for both decoders' queues.
2. Reports are rose: on a queue at rest (40%), matured at full strength, discarded neutral. The base had amber for
   waiting reports and emerald for a matured one; in the figure language amber is Z and testbench and emerald is match,
   and a matured violation report is printed as an error. "Flushed by Kill" is neutral like "flushed" (the base had it
   rose); the words tell the two apart.
3. A possible report in "Printed so far" is muted rather than amber; the `?` glyph carries "possibly", as before.
4. "Printed so far" stays a light opaque card in light mode rather than becoming the dark code screen: S5 keeps a log
   that is a dark screen dark; this one was not, and a dark block under the queues in light mode competed with them.
5. The pressed program-writes toggle is cyan like the segmented control beside it (it was violet, which means design).
6. The owner tag is 11 px with 2 px side padding (was 9 px with 4 px), so it reaches the floor without moving the lane
   header.
7. The queues tray reaches 6 px past the lanes on each side, into the gaps above and below and into the prediction
   card's padding, so no box grows; the controls tray reaches 6 px into the frame's padding and the gaps round it.
8. The queues tray has no well tint (an opaque `bg-background` floor and an inset shade instead), so its outline is a
   mark the gate measures; the controls tray carries the well tint.
9. The `control_type` picker of the `$assertcontrol` scenario has no tray: a second tray 4 px under the first looked
   cramped.

### Unresolved

1. The default state (before a prediction) has no drawing and no focal part: the scenario controls, the kit code screen
   and the kit prediction card. Its new look is the panel's field only. Giving it a drawing would add elements, which
   this job may not do.
2. Kit parts keep their old look (S8), listed as kit requests: `PredictionPrompt` (literal amber card, emerald and rose
   verdicts, the amber lock button), `ValueChip` (literal value colours), `SegmentedControl` (literal cyan selected
   look), `OutcomeGroups` (literal cyan selected card and amber "first difference" and "Scheduler choice" badges),
   `PlaybackControls`, `ownerStyles` (literal violet and amber tags) and `VisualFrame`'s assumptions disclosure.
3. AFTER captures (not committed): `after/F2C_Procedural_Code_and_Flow_Control--flow-control` and
   `after/F3B_Scheduling_Regions` from the capture tool (with before|after compare sheets), and `after/extra/` (the
   stepper the first time each ticket status appears, and the whole visual at the last step, per embed, width and
   theme) from the measurement script. The capture tool's folders
   were taken on the final file (third round). `after/extra/` was taken on the file before the controls tray was added;
   the tray is above the stepper, so the stepper crops there show the final look, and the whole-visual images there
   show the scenario controls without their tray.
4. The capture tool's walk on @809 switches to the "Standard's unique if glitch" scenario at its second state, so its
   stepped states are of that scenario; the reset-with-`<=` flush the lesson names, and every ticket status, were looked
   at in `after/extra/` instead. No BEFORE capture of those states exists to compare with.

### Wrap note (wrap job, 2026-12-11)

Wrap record: 2 of 2 pass, the same numbers as the job's runs. Review: W15, W16, W32 (decisions), W17 and W33 open; W21 is a kit request.

## Independent review

The review looked at the captures, at probes of the rendered pages (its own scratch scripts: heights, contrast samples,
a keyboard walk, text boxes and scroller sizes) and at the diffs and write-ups, through three lenses: **art** (the
rendered look against DESIGN.md sections 13 and 14), **robust** (the probes) and **code** (the diffs). 33 findings,
numbered W1 to W33 here in the order the review gave them: 5 faults, all in `TimescaleLab`, and 28 minor. One fix round
(`TimescaleLab` only, commit `238f134d`, write-up `c9c8a061`) took four of the five faults; one check by someone who had
not made the fixes found those four closed and the fifth still open. No other component was edited after the review.

### Faults

| # | Component | Lens | What | How it was handled | Checker's verdict |
|---|---|---|---|---|---|
| W1 | TimescaleLab (TripleRuler) | art | F3A @1975 (read-time, Make It Work), "Reveal every moment", 390 dark: below 640 px the ruler was drawn at a 525 px minimum width (the base used 420), which pushed the cyan "now" cursor at 26 ns and the hit `$time` bin 3 behind the scroller's right edge and cut the label to "now: 26 ns = 2.6 units → $". No scroll cue. BEFORE showed the cursor, the bin and the whole label. | `238f134d`: below 640 px the ruler is back at the base's 420 px (one unit per pixel at 390) with its text set to 11 px (`max-sm:[&_text]:[font-size:11px]`); the 1.25 times drawing is gone. A new `usePhoneDrawingWidth` hook measures the scroller, and the "now" label goes to the side of the cursor that keeps it inside the part shown (the base rule at 640 px and up). Below 640 px the label sits 2 units lower and the top row's name 6 units lower. | **closed.** Fresh capture on `c9c8a061`, 390 both themes: svg 420 units at 420 px in a 298 px scroller, 11 px text, cursor at 265 px, the label "now: 26 ns = 2.6 units → $time 3" at 98 to 265 px and not cut; the bin's left part with its cyan outline in view, its "3" and the "30" label at or behind the edge, as in BEFORE. Every state's height equals BEFORE. |
| W2 | TimescaleLab (TickRuler) | art | F3A @1151 (rounding), after "Lock in prediction", 390 dark: the ruler at a 450 px minimum width (base 360) cut its caption to "exact half tick: both rules agre", hid the 2.9 ns and 3 ns ticks and put the focal wake tick at the visible edge. | `238f134d`: back to 360 px below 640 px with 11 px text. | **closed.** 390 both themes: viewBox 360 at 360 px in a 298 px scroller, 11 px text; the wake tick at 202 to 218 px; the 2.5 to 2.9 ns ticks, "2.8 ns", "scaled: 2.75 ns" and the whole caption in view; only "3 ns" clipped, as in BEFORE. Height 1752, as BEFORE. |
| W3 | TimescaleLab (AbsoluteAxis) | art | F3A @1264 (two-modules), both predictions revealed, 390 dark: the axis ran off its screen; the lane pills had no right end, the axis was cut after 25 and u_slow's second wake label read "26 n". Whether this was new was not established (the svg kept the base's `min-w-[360px]`; BEFORE had no such state at 390). | `238f134d`: below 640 px the axis is composed for its scroller's width (viewBox 300 to 360 units at one unit per pixel, text 11 px); which wake labels show is still decided on the 360-unit drawing, so no label comes or goes with the width. The u_slow name sits 2 units higher below 640 px. | **closed.** 390, all four states, both themes: viewBox 306 × 154 in a 306 px scroller, `scrollWidth` = `clientWidth`, 11 px text, nothing clipped, focal lane 16 to 290 of 306; both pills closed, the axis to 30, "1.3 ns", "13 ns" and "26 ns" whole. Heights equal BEFORE. 1440 unchanged (360 units at 560 px). |
| W18 | TimescaleLab (TripleRuler) | robust | F3A @1666 read-time after "Lock in prediction" (1440 both themes, 390 dark) and F2D @663 after the reveal (1440): the "now: 16 ns = 1.6 units → $time 2" label is drawn across the top edge of the new drawing well, so the well's border runs through its glyphs; it also still overprints the row label "absolute time (ns)" ("now" on "(ns)"), which the base already did. A likely, unproved cause of the G5 reading of 1.95:1 / 2.45:1 on the label's later parts. | **Not handled.** The fix round's account lists four faults and leaves this one out. The only change near the label is `max-sm:translate-y-[2px]`, below 640 px only. | **still open.** At 1440 in both themes (@1666 lock-in, @1975 reveal, F2D @663 reveal) the label's text box starts 2.6 px above the well's top edge (`getBBox` y = −1.19 units); a pixel profile shows the border rows meeting the glyph ink with no background row between. The overprint on "(ns)" remains at 1440 (boxes overlap 22.9 × 8.9 px). At 390 the label clears the border by at most 1 device px: it no longer crosses the line but still touches to the eye (the wrap job saw the same on the `after-fix` capture of @1975 at 390 dark). |
| W24 | TimescaleLab | code | Five embeds after the reveal (readings tables of F2D @663, F3A @1666 and @1975; resolved-units table @2182; comparison table @2359): each table had `-my-px` and was the last child of an `overflow-x-auto` scroller, so the scroller scrolled 1 px up and down (a stray vertical scrollbar where scrollbars always show). | `238f134d`: `-my-px` removed from the three tables; the scroller carries the payback as `tableFrame = "!-mb-0.5 rounded-lg border px-2"` (important, because a parent's `space-y` sets margin-bottom to 0). | **closed.** In every captured state of the five embeds at 390 and 1440, both themes: `scrollHeight` = `clientHeight` on every table scroller; computed margin-bottom −2 px; 68 states with a BEFORE height all equal (within 0.5 px); each frame closed on four sides. Not reached: the @2359 "What the vendor model changes" state (same constant). Numeric check only: headless Chromium hides scrollbars. |

### Minor findings

| # | Component | Lens | What | Outcome |
|---|---|---|---|---|
| W4 | TimescaleLab | art | No image showed the committed code (S6): every AFTER capture was round 1 (`3c0b36aa`); the @2677 focal part (the indigo crossing-value chip, after the trace) was never captured; @1975 had no 1440 dark capture. | Partly answered: `after-fix/` (136 captures of `238f134d`, the final source, 390 and 1440, both themes, kept as `TimescaleLab`'s AFTER set) and the checker's capture on `c9c8a061`. Still open: the `after-fix` walk stops @2677 at "Lock in prediction", so the crossing chip is still not captured; no capped or stock walk of the final code. |
| W5 | TimescaleLab | art | F3A @1264 at 1440, both themes: the AbsoluteAxis screen spans the panel but the drawing stops at `max-w-[560px]`, leaving an empty right third of well beside the drawing (section 14 rule 2). | open (the fix changed only the layout below 640 px) |
| W6 | SchedulerLoopView | art | F3A @603, end "nothing left booked", 1440 dark: the info-blue ending panel's full-strength outline sits just under the focal cyan box and reads as a second lit blue-cyan block. The drawer flagged it. | open: decision for the lead |
| W7 | SchedulerLoopView | art | Caution ending panels (model horizon, zero-delay loop; also F2E @630 end states) are amber/brown with a peach body in light, on the amber prediction card, so the state reads as part of the card; the zero-delay hang is drawn as caution, not error. The drawer flagged it. | open: decision for the lead |
| W8 | SchedulerLoopView | art | F3A @603 at 1440 dark: the flowchart tray's full secondary-neutral border is the brightest frame in the lower half, so the well reads as the raised outline. The drawer flagged it. | open: decision for the lead |
| W9 | LoopTracer | art | F2C @911, bits x101 revealed, 1440 dark: the focal Passes chip's neutral ring is about as bright as the tray border beside it, and the larger cyan-at-rest "evaluate n · Now" box carries more weight; the focal part is not the one lit part. | open |
| W10 | LoopTracer | art | @427 revealed (1440 light) and @393 (390 dark): the focal loop-variables tray, with its 6 px negative margin and ring, almost touches the Console below and sticks out past its right edge; the flowchart tray's left edge sits about 6 px left of the screens above and below, a ragged column edge. | open |
| W11 | RunEndingExplorer | art | F2E @630 end states at 390 (and F2D @558 stepped, 390 dark): the focal dashed cursor of `ProcessLanes` is outside the visible part of the lanes scroller; at 1440 it is the weakest mark beside full-strength state bars. The scroll is the base's and the drawing is `ProcessLanes`' (S1). | open: decision for the lead (a lane focal hook needs a `ForkJoinVisualizer` change) |
| W12 | SelfCheckBenchLab | art | F2E @722, Case 1, both widths and themes: the case card now has a full-strength rose border directly above the focal log with its rose ring and glow, so two rose-outlined objects stack. | open |
| W13 | SelfCheckBenchLab | art | @1497 and @512 default, dark: on the raised plate the dashed outlines of the kit `MutationMatrix`'s unpredicted cells look much fainter than BEFORE (judged from the downscaled compare sheet, not measured). | open |
| W14 | SelfCheckBenchLab | art | No AFTER capture of @375 or @512 in the batch folder; only scratch looks at 1440 both themes and 390 dark; 390 light never seen. | Gate part answered by the wrap record (both pass). The 390 light look and an AFTER set in `after/` are still open. |
| W15 | DeferredReportVisualizer | art | F3B @1381, matured report, 1440 light: rose at full strength but still a ✓ glyph (a rose check mark; BEFORE emerald ✓); pending (rose 40%) and matured (rose full) look nearly the same pale pink in light; the words carry the difference. The drawer flagged it. | open: decision for the lead |
| W16 | DeferredReportVisualizer | art | "Printed so far" is a log of printed reports in mono text, a light card in light mode, against S5 (logs stay the dark code screen). The drawer kept it light on purpose (it was not a dark screen in the base). | open: decision for the lead |
| W17 | DeferredReportVisualizer | art | F3B @1381 default, 390 dark: the controls tray reaches 6 px past the column through negative margins, so its edges stand outside the code screen's edges below; in the default state it is the only new element. | open |
| W19 | TimescaleLab | robust | 390, both themes, F3A @1151 and @1666 after "Lock in prediction": the 1.25 times phone drawing pushed the focal mark to the visible right edge (the robust view of W1 and W2). | Answered by the W1/W2 fix: the 1.25 times drawing is gone (checked on @1151 and @1975; @1666 is in `after-fix/` but was not singled out by the checker). |
| W20 | TimescaleLab (TripleRuler) | robust | @1666 after lock-in, 1440 light (also 390 light): the precision minor ticks measure 2.74:1 against the well (3:1 floor), `stroke-fig-generic` at `strokeOpacity` 0.6. Before the batch they were `currentColor` at 0.4, lower still. | open (Gate failures left) |
| W21 | kit `PredictionPrompt` / `PlaybackControls` | robust | Enter on "Lock in prediction" removes the button and focus falls to `<body>` (LoopTracer @393, DeferredReportVisualizer @809 and @1381, RunEndingExplorer @558, @603, @630); Next on the last step does the same. Kit, pre-existing (batch 5 V13). TimescaleLab and SelfCheckBenchLab move focus on. | open: kit request |
| W22 | RunEndingExplorer | robust | F2D @558: Space on the `n_fail++` checkbox works, but focus drops to `<body>`. The diff only changes the checkbox's accent class, so very likely pre-existing; not confirmed against a base build. | open (likely predates the batch) |
| W23 | SchedulerLoopView | robust | F3A @603 after the jump prediction: with "Jump to the next time slot" showing, Play (Enter) does nothing and gives no sign that the Jump button is the way on. No logic change in the diff; probably pre-existing, not compared against a base build. | open (likely predates the batch) |
| W25 | TimescaleLab | code | F2D @663 log figure: the focal overlay div is the figure's first child, before `<figcaption>`, which breaks the HTML content model (a figcaption must be first or last). It could be the last child with no visual change. | open |
| W26 | TimescaleLab | code | S6 not met for the final commit: no AFTER capture of `5d5284ba` and `4a78ac87`, gate runs incomplete for five embeds, @663's moved log ring never measured. | Answered: `after-fix/` captures the final source (`238f134d`), the fix job's gate runs completed for all eight embeds, and the wrap record below measures @663's G17 (passes). The @2677 chip is still uncaptured (W4). |
| W27 | TimescaleLab (AbsoluteAxis) | code | Below 640 px the axis text is 11 px, but the label placement still assumes 9-unit text at 4.7 units a character with a 3-unit gap, so two labels judged 3 units apart can overlap, and an edge label can run 2 to 3 units past the drawing. | Not addressed directly. The checker saw "1.3 ns", "13 ns" and "26 ns" whole at 390 in @1264 after the fix; no general check of the estimate. open |
| W28 | TimescaleLab | code | F3A @2182: a missing unit or precision cell was caution-coloured and is now `text-muted-foreground`, quieter than its neighbours, while the rose error below names that very cell as the cause. Words unchanged. Not in the write-up's decisions. | open: decision for the lead |
| W29 | TimescaleLab | code | F3A @2677: the focal crossing chip is indigo at full strength, and its caption is rose text (dropped tag) or emerald text (resolved time) on the indigo body, a cross-hue pair no floor test covers; no gate measured it. | open: the wrap record's @2677 run passes, but its G5 measured 0 texts and 0 marks (the gate does not reach the chip), so the pair is still unmeasured. |
| W30 | SelfCheckBenchLab | code | F2E @722, grade box after a rerun: the BUG=1 line's △ outcomes moved to `text-fig-amber-text` (amber means Z and testbench; the batch's other components moved caution to `--warning` or neutral), and this line sits on the rose grade box of a rejected fix: amber text on a rose body. | open |
| W31 | SelfCheckBenchLab | code | "Reveal the runs", "Rerun with this fix", "Next case", the picked-fix label, the checkboxes and the folded prediction line keep literal palette colours (27 literal tokens left in the file), while `TimescaleLab` and `RunEndingExplorer` moved checkbox accents to `accent-primary` and `SchedulerLoopView` its action button to filled `bg-primary`: two looks for controls in one batch. | open: decision for the lead (S2 says keep the site's looks; R4 of batch 5 set one look for action buttons) |
| W32 | DeferredReportVisualizer | code | The recessed controls tray (`CONTROLS_TRAY`, with the `--fig-well` tint) was put round kit controls so that G14 finds a stage with depth in a default state that has no drawing; the gate now passes because a control is framed as a stage. | open: decision for the lead |
| W33 | DeferredReportVisualizer | code | The JSDoc of the focal queues tray sits above `CONTROLS_TRAY`, so that constant has two doc blocks (one wrong) and `QUEUES_TRAY` none; the header comment still says "the one new frame". | open |

## Gate failures left

From the wrap record (12 of 20 pass). The JSON reports were read for the samples behind each count.

1. **G14 "first drawing pixels 0.00% changed (floor 5.5%)"**, 1440, both themes: `RunEndingExplorer@630`.
   - What: the lanes view declares no `data-fig-art`, so after the reveal G14 isolates the physical SVG, which is the
     shared `ProcessLanes` drawing (`ForkJoinVisualizer`, new look since checkpoint 39), unchanged since the base.
   - Caused by the restyle: **no**.
   - Proposed ruling: accept under S1, as batch 5's R1 did for `IpcSmellClinic` and `MailboxSemaphoreGame`.
2. **G5 "unmeasured" texts and marks behind a scroller at 390**, both themes: `SelfCheckBenchLab@1497` (6: the kit
   `MutationMatrix` headers of columns 3 to 5, "BUG=3, sum moves on idle cycles", "an extra pipeline stage", "a and b
   swapped", behind the kit's own horizontal scroller); `TimescaleLab@2182` (14: "1 (all files)" and "Compilation unit"
   cells of the resolved-units table, `min-w-[640px]` in its scroller); and the unmeasured parts of `TimescaleLab@663`
   (28), `@1666` (32) and `@1975` (32): tick labels ("12", "30", "3", "20", "16", "10000"), ruler ticks and bin edges,
   "1.0 ns" and "1.3 ns", and the "%t of $time" and "%t of $realtime" headers of the readings table (`min-w-[560px]`).
   - Caused by the restyle: **no**. Every scroller and minimum width is the base's (the kit matrix's; the TripleRuler
     420 px, back at the base's size below 640 px since `238f134d`; the tables 560 and 640 px). The frame the restyle put
     on the tables takes 2 px of side padding and a 1 px border from the visible width, which can move a cell edge but
     not a column. The jobs saw the same parts out of view in BEFORE at 390 for `SelfCheckBenchLab@1497` (only the first
     two columns) and the TripleRuler (the "30" and "40" labels and bins 3 and 4); the tables were not compared. The
     restyle's `fig-` classes are what make the gate sample some of them, as with batch 5's `SubroutineLab`.
   - Proposed ruling: accept under batch 5's R3 (text behind the base's scrollers), and add these to the gate change
     proposed in batch 4b (leave out text and marks clipped by a scrolling ancestor).
3. **G5 "units → $time" at 1.95:1 (dark) and 2.45:1 (light), 1440**: the later part of the TripleRuler's "now" label,
   in `TimescaleLab@663`, `@1666` and `@1975`.
   - Likely cause, not proved: open fault W18. The label's text box starts about 2.6 px above the new well's top edge,
     so its glyphs meet the well's border line, and the gate's background sample spans the border. The label's place
     (y = 8 with 9-unit text) is the base's; the well and its border are the restyle's.
   - Caused by the restyle: **probably yes**.
   - Proposed ruling: not an acceptance. Fix W18 in the component (keep the label inside the well at every width, for
     example the 2-unit drop used below 640 px applied at all widths, or room at the top of the drawing inside the same
     box), then re-gate the three embeds. If the ratio does not move, the gate's sampling of this label needs a look.
4. **G5 precision minor ticks at 2.75:1 against a 3:1 floor**, light only: 26 at 1440 and 19 at 390 in `TimescaleLab@1666`
   and `@1975` (W20).
   - What: the TripleRuler's minor ticks are `stroke-fig-generic` with `strokeOpacity` 0.6. The base drew them in
     `currentColor` at 0.4, lower still, and was never gated.
   - Caused by the restyle: **in part**. The restyle chose the token and the opacity and did not lower the contrast; it
     did not raise it to the floor. The drawer kept 0.6 so minor and major ticks stay apart.
   - Proposed ruling: a decision for the lead. Either a one-line fix (raise the opacity until light clears 3:1 and tell
     minor from major by length only) and a re-gate, or accept minor ticks as secondary marks for this ruler.
5. **G5 marks at 1.00:1.**
   - (a) `TimescaleLab@663` at 390, both themes: the cursor line, its two dots, the hit bin (cyan) and two generic lines.
     At 10 ns of a 12-unit span the cursor sits at 331 units, behind the edge of the 298 px view, as in BEFORE (the fix
     job's residual); the gate samples these marks behind the scroller's edge and reads the background. Caused by the
     restyle: **no**. Proposed ruling: accept with item 2 (R3). The design question stays open: on a phone the reveal
     of this embed shows no cursor until the reader scrolls (Still open).
   - (b) Not identified: one generic line per theme at 390 in `TimescaleLab@1151`, and in `@1666` and `@1975` one generic
     line per theme at 1440 and two at 390. Covered ticks are now `visibility="hidden"`, which the gate leaves out, so
     these are other marks: possibly ticks behind a scroller's edge or a line drawn exactly under a mark of the same
     colour. Caused by the restyle: **not shown either way**. Proposed ruling: none yet; one browser probe that names
     the six elements comes first.
6. **`TimescaleLab@1264`: G5 (18 below floor), G12 (6 findings) and G17 (32 findings).**
   - What: the focal part is the u_slow lane group (`data-fig-focus="u-slow-lane"`). Its lane line
     (`stroke-fig-generic`) measures 2.90 to 2.92:1 in dark and 2.25 to 2.85:1 in light, and its cyan wake diamonds 2.48
     to 2.61:1 in light, at every width; G17 reads both as the focal outline in the default and revealed states. G12:
     the "u_slow" name intersects a painted line at 768, 1280 and 1440 in both themes (below 640 px the fix moved the
     name 2 units higher).
   - Caused by the restyle: **yes** for G17 and G5 (the focal declaration and the `fig-` paints are new) and **not shown
     either way** for G12 (the base was never gated; the restyle moved the u_slow labels into the focal group). Round 1
     never completed a gate run of this embed; the fix job's runs on `238f134d` were the first to show all three.
   - Proposed ruling: not an acceptance. A component fix: give the focal lane an outline that clears 3:1 (a full-strength
     ring or pill round the lane, as other focal parts have) and move the u_slow name clear of the line at 640 px and up,
     then re-gate.
7. **G14 REVIEW notes** (not failures): "No drawing isolated in the default state or after the first reveal", 1440, both
   themes, in 6 embeds: `SelfCheckBenchLab` @512 and @1497, `RunEndingExplorer@558`, `TimescaleLab` @2182, @2359 and @2677.
   Proposed ruling: accept under S1.

## Still open

- **Fault W18** (the TripleRuler "now" label across the well's top edge at 1440, touching it at 390) was not taken by the
  fix round and is still open; it is probably behind gate failure 3.
- **Gate failures that need a fix or a probe, not a ruling**: 3 (with W18), 5b (identify the six lines) and 6
  (`TimescaleLab@1264`); and 4 unless the lead accepts the minor ticks.
- **Rulings for the lead**: G14 on `ProcessLanes` (1, S1); text and marks behind the base's scrollers (2 and 5a, R3);
  the minor ticks (4); the REVIEW notes (7).
- **`TimescaleLab` evidence gaps**: the @2677 crossing chip (the focal part after the trace) has never been captured or
  measured (W4, W29: the `after-fix` walk and the gate both stop before it); no capped or stock walk of the final source;
  the review fix `238f134d` was checked by unit tests, the fix job's measuring captures and the checker, and its diff was
  read by the wrap job, but it was not walked in jsdom. On a phone, F2D @663's reveal at 10 ns leaves the cursor and its
  label behind the ruler scroller's edge, as in BEFORE (fix job residual); the ruler scrollers have no scroll cue.
- **`SelfCheckBenchLab` evidence gaps**: no AFTER capture of @375 and @512 in the batch folder, only scratch looks; 390
  light never seen for them (W14); the stock AFTER walk was not run; part of `after/` predates `748dfb4b` and `aaf4d3a3`.
- **The gate never sees F2D's lanes** (`RunEndingExplorer@558`, nested prediction); they were checked only in captures,
  the scratch end-state script and the F2E run. Revealed end states of the F3A loop view have no BEFORE height.
- **Decisions for the lead**: W6, W7, W8 (`SchedulerLoopView` ending panels and tray border), W11 (the lanes cursor as
  focal part), W15, W16, W32 (`DeferredReportVisualizer` report hue, "Printed so far", controls tray), W28 (muted
  missing-unit cells), W31 (two control looks in the batch), and the list under "Decisions a reviewer may want to
  overturn".
- **Minor findings not fixed**: W5, W9, W10, W12, W13, W17, W20, W25, W27, W30, W33. Keyboard, likely predating the
  batch: W22, W23.
- **Kit requests** (S8), as in batches 1, 4, 4b and 5: `PredictionPrompt` (15 literal tokens: the amber card, option
  states, lock button, feedback text; and focus to `<body>` after "Lock in prediction", W21), `PlaybackControls` (3;
  focus to `<body>` when Next disables on the last step), `SegmentedControl` (2), `CodeTrace` (3 to 4, the executing
  line), `ValueChip` (3 and `ring-cyan-400`), `bitClassName`, `OutcomeGroups`, `ownerStyles`, `MutationMatrix` (literal
  slate, rose and emerald; no prop to mark a column), `VisualFrame`'s assumptions disclosure; a code-screen token set so
  the last literal colours on dark screens can go (batch 5 R14, V28). For the owner of `ForkJoinVisualizer.tsx`: an
  opaque base for `ProcessLanes` and `ThreadTable` on coloured cards, and a focal hook for a lane.
- **Figure tracker**: not regenerated (the lead does that at the release).
- **Proof gaps**: the jsdom scripts are scratch files and are not committed; `aaf4d3a3` and `238f134d` were not walked;
  the 768 and 1280 bands were not measured by any job (the gate looks at them); no job reports trying forced colours or
  print.

## Lead's decision on the release (2026-12-11)

Released in part as checkpoint 44: `LoopTracer`, `DeferredReportVisualizer`, `SelfCheckBenchLab`, and
`RunEndingExplorer` with the shared `SchedulerLoopView` (12 embeds in F2C flow-control, F2D, F2E, F3A and F3B), with the
five gate bases and this write-up. **`TimescaleLab.tsx` and `tests/components/TimescaleLab.test.tsx` are held** on
`figures/batch-6` (head `a70381fc`); its eight embeds stay in the old look on the live site until a closing stage
fixes them.

Rulings (T1 to T16; R1 to R14 of batch 5 and S1 to S9 of this batch still stand):

- **T1.** Gate failure 1 (`RunEndingExplorer@630`, G14 on the unchanged `ProcessLanes`): accepted under S1.
- **T2.** Gate failure 2 for `SelfCheckBenchLab@1497` (six kit `MutationMatrix` headers behind the kit's own scroller
  at 390): accepted under batch 5's R3. Added to the gate change task (leave out text and marks clipped by a scrolling
  ancestor).
- **T3.** Gate item 7 (G14 REVIEW notes "No drawing isolated"): accepted under S1.
- **T4.** `TimescaleLab` is held. Its closing stage takes fault W18 (keep the "now" label inside the well at every width)
  and gate failures 3 and 6 (`@1264`: a focal lane outline that clears 3:1, the u_slow name clear of the line at 640 px
  and up). It also takes 5b (one browser probe that names the six 1.00:1 lines, then a fix or a ruling) and W4 and W29
  (capture and measure the @2677 crossing chip). The review fix `238f134d` gets a jsdom walk. Gate failure 2 for
  `@2182` and 5a for `@663` are accepted under R3 when it is released.
- **T5.** Gate failure 4 and W20 (precision minor ticks at 2.75:1 in light): not accepted. Raise the opacity until light
  clears 3:1 and tell minor from major ticks by length only.
- **T6.** W28: a cell that the rose error below names as its cause is not quieter than its neighbours. It takes the
  error text hue.

Decisions for the lead on the released components, ruled now and carried out in the same closing stage (minors; none
blocks the release):

- **T7.** W6: info blue is not a figure state hue. The "nothing left booked" ending panel rests as a neutral panel, so
  the focal cyan box is the one lit part.
- **T8.** W7: ending panels on the amber prediction card are opaque (S7). A zero-delay loop that stops time is an error
  (rose). The model horizon ("still running at the 40/60 ns model horizon") is a neutral note at rest, not caution.
- **T9.** W8: the flowchart tray is a well. Its border is no brighter than any part's rim.
- **T10.** W9: active parts may stay at full strength (S3), so the focal part must win by its outline. The focal chip's
  ring is the strongest outline in the figure, as other focal parts have.
- **T11.** W10 and W17: no tray reaches past the column through negative margins. Trays line up with the screens above
  and below them, and a focal ring takes an inset or the tray's own padding instead.
- **T12.** W11: the `ProcessLanes` cursor stays the focal part for now. A lane focal hook is a request for the owner of
  `ForkJoinVisualizer.tsx`, with the opaque base request.
- **T13.** W12: the case card rests at 40%. The focal symptom log is the only rose-lit part.
- **T14.** W15: a matured report is solid at full strength and a pending one dashed at 40%. The ✓ glyph takes the
  foreground colour, not rose. W16: "Printed so far" is a log and becomes the dark code screen (S5).
- **T15.** W30: no amber text on a rose body; the △ outcomes take the foreground colour. W31: batch 5's R4 stands (one
  look for action buttons: filled `bg-primary`), so `SelfCheckBenchLab`'s own action buttons move to it. Kit buttons
  keep the kit's look (S8).
- **T16.** W32: accepted. A recessed tray that groups the controls is a real grouping, not a control painted as a figure
  object. W33 is fixed in the closing stage. W13 (faint dashed cells on the plate) goes to the kit pass with
  `MutationMatrix`'s other requests.

Keyboard findings W21 (kit focus to `<body>`), W22 and W23 (likely older than the batch) join batch 5's V13 in the
review queue.

W14: the lead looked at `SelfCheckBenchLab` @375 (default, and after "Lock in prediction" with the waveform) and @512
(default, matrix plate) at 390 in the light theme on the batch's dev server on 2026-12-11. Both read correctly: nothing
clipped, the plate ring is clear, and the unpredicted cells are faint but readable (T16).

## Closing stage (2026-12-12)

The lead ruled on the open questions of this write-up (S1 to S9 and T1 to T16, below; the release itself is under
"Lead's decision on the release" above). Three closing jobs carried the rulings out, each in its own files: one for the
shared `SchedulerLoopView` and `RunEndingExplorer`, one for `TimescaleLab`, and one for `LoopTracer`, `SelfCheckBenchLab`
and `DeferredReportVisualizer`. An independent review then looked at the result: 10 findings, numbered C1 to C10 here,
all minor, no fault. No fix round ran and no checker was called, so none of the ten was worked in this stage. This wrap
job ran the gate once more on every embed, ran the checks and wrote this section. Same worktree and branch
(`figures/batch-6`), base `196de72c7eb51089720bba50e128d9bded559731`, dev server on port 3210; head before this
write-up `b2a9c0d4`. **The gate record in this section replaces the one under Result**, and "Still open after the
closing stage" below replaces "Gate failures left" and "Still open" above, which are kept as written.

### The lead's rulings

As given to the closing stage (wrapped to the page width; words unchanged):

```text
STANDING RULES OF THIS BATCH (S1 to S9)
S1. G14 'first drawing pixels 0.00% changed' where that drawing is the diagram kit (src/components/visual-system/**)
    or a shared part already in the new look (for example ProcessLanes, RegionLadder, RegionStrip, WaitForGraph):
    record it with the drawing's name and do not chase it. G14 REVIEW notes 'No drawing isolated in the default state
    or after the first reveal' are accepted.
S2. Buttons are controls, not figure objects. A primary action keeps the filled bg-primary button (or the kit
    PredictionPrompt's own look); secondary and text buttons keep the site's button looks. Never paint a control as a
    glass figure object. Keep min-h-10 on every button that has it.
S3. One focal part per figure, taken from the lesson's words. Every other part rests at 40%, including parts in a
    state other than active, error and ok; no second raised or glowing object beside the focal part.
S4. A focal outline the gate can measure: not on a <button> (a one-cell wrapper around the button carries the outline
    and data-fig-focus) and not on a <figure> element itself (put it on a plain div inside). A focal outline takes no
    layout: a ring or outline, never a thicker border.
S5. Code, logs and traces stay the dark code screen in both themes: no fig-well tint or gradient over them.
S6. AFTER captures include the revealed and operated states that carry the point (raise --max-states, or a short
    scratch Playwright script for states the tool does not reach). Never commit a restyle you have not looked at on
    the page.
S7. A well or screen that sits on a coloured card (the amber prediction card, for example) is opaque, so that card's
    hue does not become structure behind a drawing.
S8. Kit parts keep their own look (you may not edit them): list what you see in old look as kit requests, do not
    override them from the component.
S9. The test tests/components/a11y-phase0.test.tsx reads class constants from source: keep a button's class constant
    a plain string or cn("...") with min-h-10 in its first string.

THE LEAD'S DECISION ON THE RELEASE (2026-12-11), as written in cloud/batch-6.md
Released in part as checkpoint 44: LoopTracer, DeferredReportVisualizer, SelfCheckBenchLab, and RunEndingExplorer with
the shared SchedulerLoopView (12 embeds). TimescaleLab.tsx and its test are held on figures/batch-6.
T1. Gate failure 1 (RunEndingExplorer@630, G14 on the unchanged ProcessLanes): accepted under S1.
T2. Gate failure 2 for SelfCheckBenchLab@1497 (six kit MutationMatrix headers behind the kit's own scroller at 390):
    accepted under batch 5's R3 (text behind the base's scrollers).
T3. Gate item 7 (G14 REVIEW notes 'No drawing isolated'): accepted under S1.
T4. TimescaleLab is held. This stage takes fault W18 (keep the 'now' label inside the well at every width) and gate
    failures 3 and 6 (@1264: a focal lane outline that clears 3:1, the u_slow name clear of the line at 640 px and
    up). It also takes 5b (one browser probe that names the six 1.00:1 lines, then a fix or a ruling) and W4 and W29
    (capture and measure the @2677 crossing chip). The review fix 238f134d gets a jsdom walk. Gate failure 2 for
    @2182 and 5a for @663 are accepted under R3.
T5. Gate failure 4 and W20 (precision minor ticks at 2.75:1 in light): not accepted. Raise the opacity until light
    clears 3:1 and tell minor from major ticks by length only.
T6. W28: a cell that the rose error below names as its cause is not quieter than its neighbours. It takes the error
    text hue.
T7. W6: info blue is not a figure state hue. The 'nothing left booked' ending panel rests as a neutral panel, so the
    focal cyan box is the one lit part.
T8. W7: ending panels on the amber prediction card are opaque (S7). A zero-delay loop that stops time is an error
    (rose). The model horizon ('still running at the 40/60 ns model horizon') is a neutral note at rest, not caution.
T9. W8: the flowchart tray is a well. Its border is no brighter than any part's rim.
T10. W9: active parts may stay at full strength (S3), so the focal part must win by its outline. The focal chip's
     ring is the strongest outline in the figure, as other focal parts have.
T11. W10 and W17: no tray reaches past the column through negative margins. Trays line up with the screens above and
     below them, and a focal ring takes an inset or the tray's own padding instead.
T12. W11: the ProcessLanes cursor stays the focal part for now (a lane focal hook is a request for the owner of
     ForkJoinVisualizer.tsx).
T13. W12: the case card rests at 40%. The focal symptom log is the only rose-lit part.
T14. W15: a matured report is solid at full strength and a pending one dashed at 40%. The check glyph takes the
     foreground colour, not rose. W16: 'Printed so far' is a log and becomes the dark code screen (S5).
T15. W30: no amber text on a rose body; the triangle outcomes take the foreground colour. W31: batch 5's R4 stands
     (one look for action buttons: filled bg-primary), so SelfCheckBenchLab's own action buttons move to it. Kit
     buttons keep the kit's look (S8).
T16. W32: accepted (a recessed tray that groups the controls is a real grouping). W33 is fixed in this stage. W13
     (faint dashed cells on the plate) goes to the kit pass.
Keyboard findings W21, W22 and W23 are not part of this stage.

NOTE ON THE RELEASE: checkpoint 44 put the branch-head versions (a70381fc) of LoopTracer, DeferredReportVisualizer,
SelfCheckBenchLab, RunEndingExplorer and SchedulerLoopView on the live site; TimescaleLab on the live site is still the
base (old look). Your closing commits go on figures/batch-6 and are released later as one more checkpoint.
```

### What each closing job did

Each job worked in the worktree on its own files, proved words and behaviour unchanged in jsdom (the batch's harness
copied to a git-ignored folder under `test-results/`, the batch-head file against the new one, with a check of the
check; not committed), ran its unit tests, eslint and `tsc`, captured AFTER at 390 and 1440 in both themes, looked at
the states it changed, measured heights, gated every embed of its component after its last edit and wrote a "Closing
stage" section in its part write-up (`batch-6.parts/<Component>.md`), which has the detail. The images were under
`test-results/design-previews/batch-6/<Component>/close/` (not committed; pruned at the end of this job, see Evidence).

**`SchedulerLoopView` and `RunEndingExplorer`** (T7, T8, T9, T12; W6, W7, W8, W11). Commit `e833132f`
(`SchedulerLoopView.tsx` only), write-ups `7f354eb0` (`SchedulerLoopView.md`) and `ef297f60` (`RunEndingExplorer.md`).
`RunEndingExplorer.tsx` needed no change: all its rulings land in the shared part, so there is no
`RunEndingExplorer` source commit in this stage.

- T7: the "nothing left booked" ending is a neutral panel at rest (`border-border`, the quiet glass gradient over
  `bg-card`, rim and soft shadow), no longer info blue. The ending tones come from one table keyed by outcome
  (`ENDING_TONE_OF`). Looked at F3A @603 at 390 and 1440 in both themes: the focal cyan box is the only lit part above
  the panel.
- T8: every ending panel keeps `bg-card` under its tint (checked in node that tailwind-merge keeps it next to the
  gradient), so the panels are opaque on the amber card. Zero-delay endings: a 1 px `border-fig-rose` and the rose
  body at 40%, not raised, no glow. Horizon endings: the neutral panel. `$finish` and `$fatal` stay emerald. The job
  applied the same two rulings to the narration chip at the last step ("Model horizon" from a caution chip to a
  neutral glass chip, "Time stopped" from the cyan chip to the rose chip; one class condition, words unchanged). In F2E
  @630 "$finish deleted" now ends neutral and "zero-delay wait loop" ends rose; all four F2E endings were captured and
  looked at. The `$stop` ending ("Suspended: …", F2D @558 only) stays caution amber, because T8 names no hue for it
  (C2).
- T9: the flowchart tray border is `border-border`, the same hairline as the boxes at rest (was `border-fig-generic`);
  the tray stays a well (opaque `bg-card` under the `fig-well` tint, inset shade). At 1440 dark the brightest outline
  in the lower half is now the focal box's cyan ring.
- T12: no change, as ruled: the `ProcessLanes` cursor stays the focal part (still the thin dashed line at the end of
  the axis in the new F2E end-state captures). A lane focal hook stays a request for the owner of
  `ForkJoinVisualizer.tsx`.
- Proof: the batch-head `SchedulerLoopView` (`a70381fc`) inside `RunEndingExplorer` against the new file, 10,122
  states (6,038 scripted, 4,084 seeded), 0 differences, every ending kind reached. A batch-head copy with a changed
  `aria-label` gave 282 differences (that mutant run ended exit 1 only through a vitest RPC timeout under load; its one
  test passed).
- Heights (`VisualFrame` section height from the job's scratch script, dark equal to light): the defaults on their
  reserves, F2D @558 1358 / 928, F2E @630 2233 / 1727, F3A @603 1277 / 975 (390 / 1440). The F2E @630 end states
  (3538.88, 3827, 3783.13 and 3981.5 at 390; 2608, 2718, 2698.38 and 2808.5 at 1440) and the F2D @558 `$stop` end
  (3045.75 / 2031.52) equal the batch's BEFORE and AFTER readings to the rounding. The F3A @603 end states have no
  BEFORE to compare with (2873.88, 2826, 3130.13 and 3061.5 at 390; 2129.13, 1966.63, 2142.5 and 2063.88 at 1440); the
  edit changes paint only (no border width, padding or text size).
- Looked at: F3A @603, the first jump gate (whole frame and flowchart crop) at 390 and 1440 dark, the `$finish`,
  blocked-waiter, free-clock and zero-delay ending panels at 390 dark, the zero-delay and blocked-waiter endings as
  whole frames at 390 and 1440, the free-clock narration chip at 390 dark, the flowchart at 390 light and the
  blocked-waiter panel at 1440 light; F2E @630, the zero-delay ending (390 dark) and the `$finish`-deleted ending (1440
  dark) as whole frames, ending crops of `$finish` deleted (390, both themes), hang (390 dark) and zero-delay (1440
  light), the zero-delay narration (390 light); F2D @558, the `$stop` ending at 390 in both themes. Text is legible on
  every panel.
- Unit tests (`RunEndingExplorer`, `lazy-mdx-heights`, `a11y-phase0`) 52 of 52; eslint clean on both files; `tsc`
  exit 0.

**`TimescaleLab`** (T4, T5, T6; W18, gate failures 3, 4, 5b and 6; W4, W29, W28; the job also took W5, W25 and W27).
Commit `710a8e59` (`TimescaleLab.tsx` only; its test did not change), write-up `c60930b6`. Before the edits a scratch
probe ran the gate's own pixel measure (`scripts/figure-gates/pixels.cjs`) on the batch head with every SVG line
tagged by its coordinates, which named the failing marks.

- W18 and gate failure 3: the rulers, bins and cursor draw in a group 7 units lower (`translate(0 7)`) inside the same
  150-unit drawing, and the "now" label moved from y 8 to y 11, on its own band at the top. At 1440 the label's box
  starts at 1.81 units (it was −1.19) and 2.76 px below the drawing's top, below the well's border (which ends at
  1.52 px); at 390 it starts 2 px below the top. It no longer prints over "(ns)"; the two font boxes still overlap by
  2.8 px at 1440, but the glyphs do not touch (G12 0 findings). G5's lowest text is now 5.20:1 (@663), 5.40:1 (@1666)
  and 6.00:1 (@1975); the label was at 1.95:1 dark and 2.45:1 light.
- Gate failure 6 (@1264): the low marks were the dotted lane lines (opacity 0.7) and the wake leaders (0.5) at 2.25 to
  2.91:1, and the diamonds at 2.48 to 2.61:1 in light over their own cyan glow; G12's line through "u_slow" was
  tb_top's 1.3 ns leader, not the lane line. Now the u_slow lane pill has a `stroke-foreground` outline (the figure's
  strongest), the diamonds a `stroke-fig-cyan-text` rim, the dotted lines and leaders are at full strength (still
  dashed), and tb_top's leaders break across the u_slow name's row (y 52 to 69) at every width; the name did not move.
  Gate: PASS on all 11 (G5 marks min 3.93:1, G12 0 findings, G17 16 views with 0 findings).
- T5 (gate failure 4, W20): the precision ticks take the unit ticks' stroke at full strength (`strokeOpacity` 0.6
  removed) and differ from them only in length (4 units against 10). No mark under 3:1 at 1440 in either theme on
  @1666 or @1975 (26 were at 2.75:1 in light).
- Gate failure 5b: the probe named the six lines. On @1151 at 390, the 3 ns tick (x 330) behind the 298 px scroller's
  edge; on @1666 (x 222) and @1975 (x 186), at 1440 and 390, a precision tick under the cursor's dot; at 390, on both,
  a precision tick at x 307 behind the scroller's edge. Fix: a precision tick within 4.75 units of the cursor is
  hidden, as unit ticks already were. Left: only the ticks behind the scroller's edge at 390 (x 330 and x 307), which
  the job recorded under R3 (see the gate record).
- W4 and W29: a scratch walk (predict, lock, "Skip the hunt and show the trace", then each "Next step") captured the
  tagged, dropped, tagged and resolved-time chip states at 390 and 1440, both themes, and the job looked at them.
  Captions against the chip's own gradient at the caption's height: in light, indigo 7.55:1, rose "not passed on" 5.51
  to 5.56:1, the struck muted "1ns" 5.52 to 5.70:1, emerald "wake time" 4.90:1; in dark, all 6.57:1 or more. The gate's
  pixel measure on the resolved-time state found no text under 4.5:1 in any of the four views. Nothing changed. (At
  390 the chip at the last step sits past the scroller's edge: C1.)
- T6 (W28, @2182): when the mixed-specification error is shown (the model's own condition for that error), a missing
  unit or precision cell takes `text-fig-rose-text`; otherwise it stays muted. Captured with "each file its own" at 390
  and 1440, both themes: the cells of b, c (precision) and util_pkg are rose and match the error below.
- W5 (not in the rulings; the job took it): the @1264 axis well has `max-w-[586px]` and ends where the 560 px drawing
  ends at 1440 (well 586 px, was 750 px); 390 unchanged (332 / 306 px); heights unchanged. See C6.
- W25: the F2D @663 focal overlay div is now the figure's last child, so the `figcaption` is first; the captures look
  the same. W27: below 640 px the axis labels are placed at the width of 11-unit text (5.74 units a character), kept
  inside the drawing, 3 units clear of the label before and pulled back from the right end; which labels show is still
  decided on the 360-unit drawing, so no label comes or goes. At 390 the captures of the four @1264 states record no
  clipped and no overlapping axis text; G12 0 findings. (C7 is a label on a lane outline nearby.)
- jsdom, the batch's harness: ten seeded walks of up to 120 actions on each of the eight embeds' props. Base
  `196de72c` against the batch head (`238f134d`, the review fix that had not been walked): 9,680 states, 0
  differences. Batch head against the closing file: 9,680 states, 0 differences. Five altered phrases on one side give
  2,734 differing states. jsdom runs only the 640 px-and-up layout; the phone-only placement (W27) was checked in the
  browser captures and by G12.
- Heights: every default on its reserve at 390 and 1440 in both themes (@663 1739 / 1463, @1151 1048 / 738, @1264
  1550 / 1050, @1666 1870 / 1365, @1975 2247 / 1757, @2182 1542 / 1093, @2359 1240 / 815, @2677 1507 / 1084); the 136
  captures that also exist in `after-fix/` (8 default and 26 operated states per width and theme) have the same height.
  The new @2677 states after the hunt have no earlier measure (2569, 2729, 2549 and 2605 px at 390; 1916, 1976, 1916
  and 1936 at 1440).
- AFTER captures (`close/`: F3A 128, F2D 24 and 4 mixed-specification captures), looked at, cropped where parts are
  thin: the TripleRuler on @1666 after lock-in (1440, both themes) and on @1975 after "Reveal every moment" (390, both
  themes); the AbsoluteAxis on @1264 after both reveals (1440 both themes, 390 light); the @2677 chip, dropped and
  resolved-time (1440, both themes); the @2182 mixed-specification table (1440, both themes); the whole F2D @663 reveal
  (1440 dark, 390 light).
- Unit tests (`TimescaleLab`, `a11y-phase0`, `lazy-mdx-heights`) 287 of 287; eslint clean; `tsc` exit 0.

**`LoopTracer`, `SelfCheckBenchLab` and `DeferredReportVisualizer`** (T10, T11, T13, T14, T15, T16; W9, W10, W12,
W15, W16, W17, W30, W31, W33). Commits `1a268dc7` (`LoopTracer.tsx`), `bc9b7f0e` (`SelfCheckBenchLab.tsx` and its
test), `d009ee2c` (`DeferredReportVisualizer.tsx`); write-up `b2a9c0d4` (the three part write-ups).

- `LoopTracer`, T10 (W9): the `FOCAL_GLASS` ring is `--foreground` (1.5 px, no layout; it was `--muted-foreground`);
  the 1 px border stays `border-fig-generic`, so the gate still counts it as a mark. At @911 (revealed, and bits x101;
  390 and 1440, both themes) the pass chip's ring is the brightest outline in dark and the darkest in light.
- `LoopTracer`, T11 (W10): the loop-variables tray (@427) has no negative margins; a new `FOCAL_TRAY` carries an inset
  foreground ring, and the Console's top margin is 6 px while the tray is focal, so the column keeps its height. The
  flowchart tray: `-m-1.5` became `-my-1.5` with 3 px side padding, and the grid's column gap went from 16 to 10 px so
  no flowchart line wraps. Layout measure over 354 states: 0 differences at 390; at 1440, 72 states differ and none is
  taller: 52 forever-zero-delay states (@393, step 9 on) are 27 px shorter because the chips row no longer wraps, and
  20 keep their height with parts in other places (C5). W33: the header comment now says the trays stand on the
  column's edges.
- `SelfCheckBenchLab`, T13 (W12): a new `caseCard` constant, the rose body at 40%, the rim and a `border-border`
  hairline (not `border-fig-rose/40`, which the gate would measure as a mark at about 2:1). At @722 default (390 and
  1440, both themes) the log is the only rose-outlined part.
- `SelfCheckBenchLab`, T15: W30, the △ outcomes (`BUG1_TONE` caught-no-end and hung) are `text-foreground`; looked at
  case 7 with `$stop` rejected (the rose grade box). W31, one plain-string `actionButton` constant (filled
  `bg-primary`, `text-primary-foreground`, `h-10`, focus ring, disabled pair) for "Reveal the runs" (was amber),
  "Rerun with this fix" (was cyan-700) and "Next case" (was emerald-700); both hold-check checkboxes are
  `accent-primary`. The unit test that asserted emerald-700 now asserts the primary button. Literal palette tokens 27
  to 17. Left as they were: the fix radios and the picked-fix card (cyan), the folded prediction line and the suspect
  buttons on the code screen (C8).
- `DeferredReportVisualizer`, T14: W15, pending tickets are dashed (`border-dashed` added to `TICKET_STYLES.pending`)
  at 40%; the matured style is unchanged (solid 2 px, full body); the ✓ inherits `text-foreground` (measured on the
  page as the foreground colour in both themes). W16, "Printed so far" is the dark code screen (`border-code-border
  bg-code-surface text-code-foreground`; the label and the empty line `text-code-muted`; a certain line
  `text-code-foreground`, a possible line `text-code-muted`, because there is no rose code-screen token and light
  `fig-rose-text` fails on the dark screen); box model unchanged. Queued and pending now share one frame (C10).
- `DeferredReportVisualizer`, T11 (W17): no `-mx-1.5` on `CONTROLS_TRAY` (2 px side padding) or `QUEUES_TRAY` (3 px
  side padding, focal ring now inset); the scenario picker gets `gap-x-1` through the kit `SegmentedControl`'s
  `className`; the lanes `px-1 sm:px-2`. Layout measure over 1,814 states at 390 and 1440: 0 differences. W33: each
  tray constant has its own doc block, and the header describes the edge-aligned trays, the inset focal outline, the
  code-screen log and the report hues.
- Proof: batch head `a70381fc` against the final files, 0 differences each: `LoopTracer` 5,626 states,
  `SelfCheckBenchLab` 5,296, `DeferredReportVisualizer` 5,373; mutant copies were caught (1,145, 200 and 3,008 states).
- Heights: every default on its reserve, the same in both themes (390 / 1440): `LoopTracer` @393 1024 / 807, @427
  955 / 719, @911 1099 / 811; `DeferredReportVisualizer` @809 1478 / 1076, @1381 1146 / 772; `SelfCheckBenchLab` @375
  1626 / 2602.09 (reserve 2602), @512 687 / 599, @722 1463 / 1205, @1497 872 / 728.
- Looked at (`close/` of each, 390 and 1440, both themes): `LoopTracer`, every default, @393 revealed, jump and last
  step, @427 revealed step 3 with a column crop, @911 revealed and bits x101 with a grid crop; `SelfCheckBenchLab`,
  every default, the @722 case card and log, case 1 accepted with "Next case", case 7 `$stop` rejected, "Rerun with
  this fix" disabled, @512 "Reveal the runs", @1497 hold check ticked; `DeferredReportVisualizer`, the defaults, the
  last steps and the first appearance of each ticket status. No matured report of @1381 was captured (the walk did not
  reach one; both embeds use the same ticket-style table).
- Unit tests (the three components, `a11y-phase0`, `lazy-mdx-heights`) 157 of 157; eslint clean on the three
  components and the test; `tsc` 0 errors.
- Not in this stage, per the brief: the keyboard findings W21, W22 and W23.

### Gate record (closing wrap, 2026-12-11)

One unmodified `--only` run per embed after every edit of the batch and of this stage (head `b2a9c0d4`; the last source
commit is `d009ee2c`), base `196de72c7eb51089720bba50e128d9bded559731`, against the worktree's dev server, one at a time
through `scripts/browser-slot.sh` (`node scripts/figure-gates.cjs <lesson> --base 196de72c… --url
http://127.0.0.1:3210 --only '<id>'`), 22:11 to 22:26 on 2026-12-11, 23 to 181 s each. Each line number was checked
with `grep -n` first; no lesson changed since the base, so every embed line is the base line. Before every run swap used
was 8.5 GB, memory free 32 to 52% and disk free 16 GB, so no run waited; other jobs held the load average at 16 to 28.
Every run completed (no "Browser measurement incomplete", no timeout), so none was repeated. **13 of 20 embeds pass.
Each of the 7 failures fails G5 or G14 only, and every failing sample is named below; each is covered by a ruling or
by the class of one, as the last column says.**

| Lesson | Embed | Gate, last line | Failing gates and notes | Ruling |
|---|---|---|---|---|
| `T1_Foundational/F2C_Procedural_Code_and_Flow_Control/flow-control.mdx` | `LoopTracer@393` | `PASS — every required gate passed` | G5 152 texts (min 6.01:1), 36 marks (min 4.07:1); G17 8 views | |
| same | `LoopTracer@427` | `PASS — every required gate passed` | G5 160 texts (min 6.01:1), 40 marks (min 4.25:1); G17 8 views | |
| same | `LoopTracer@911` | `PASS — every required gate passed` | G5 160 texts (min 5.57:1), 32 marks (min 4.25:1); G17 8 views | |
| same | `DeferredReportVisualizer@809` | `PASS — every required gate passed` | G5 70 texts (min 6.06:1), 12 marks (min 6.73:1); G17 8 views ("Printed so far" is no longer sampled: it carries no `fig-` class now) | |
| `T1_Foundational/F3B_Scheduling_Regions/index.mdx` | `DeferredReportVisualizer@1381` | `PASS — every required gate passed` | G5 54 texts (min 6.07:1), 8 marks (min 6.73:1); G17 8 views | |
| `T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx` | `SelfCheckBenchLab@375` | `PASS — every required gate passed` | G5 24 texts (min 5.99:1), 8 marks (min 4.26:1); G17 6 views; G2 0 differences (the closing job's first run had one, see Still open) | |
| same | `SelfCheckBenchLab@512` | `PASS — every required gate passed` | G5 32 texts (min 6.01:1), 4 marks (min 6.56:1); G17 16 views; two G14 REVIEW notes | T3 (S1) for the notes |
| same | `SelfCheckBenchLab@722` | `PASS — every required gate passed` | G5 52 texts (min 6.57:1), 12 marks (min 3.81:1); G17 16 views (the symptom log) | |
| same | `SelfCheckBenchLab@1497` | `FAIL — 1 of 11 gates failed` | G5: 48 texts (min 6.01:1), 4 marks (min 6.56:1), 0 below floor, 6 unmeasured: the kit `MutationMatrix` headers "BUG=3, sum moves on idle cycles", "an extra pipeline stage" and "a and b swapped" behind the kit's scroller, 390, both themes; G17 16 views; two G14 REVIEW notes | T2 (R3); T3 for the notes |
| same | `RunEndingExplorer@630` | `FAIL — 1 of 11 gates failed` | G14: first drawing pixels 0.00% changed (floor 5.5%), 1440, both themes: the unchanged shared `ProcessLanes`; G5 68 texts (min 6.07:1), 28 marks (min 3.40:1); G17 8 views (the cursor) | T1 (S1) |
| `T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx` | `RunEndingExplorer@558` | `PASS — every required gate passed` | G5 0 texts and 0 marks, G17 0 views: the gate never sees the lanes (nested prediction); two G14 REVIEW notes | T3 for the notes |
| same | `TimescaleLab@663` | `FAIL — 1 of 11 gates failed` | G5: 636 texts (min 5.20:1; was 1.95:1), 224 marks (min 1.00:1), 10 below floor, 28 unmeasured, all at 390, both themes. Below floor: the cursor's two dots, the hit bin and two generic lines behind the ruler scroller's edge (gate failure 5a). Unmeasured: tick labels "12" and "10000", the "%t of $time" and "%t of $realtime" headers, ruler lines and bin edges behind the scrollers (gate failure 2's @663 part). G12 0 findings; G17 16 views, 0 findings | 5a: T4 (R3). The 28 unmeasured: the R3 class; T4 names gate failure 2 only for @2182, so this part waits for the lead's word |
| `T1_Foundational/F3A_Simulation_Semantics/index.mdx` | `RunEndingExplorer@603` | `PASS — every required gate passed` | G5 140 texts (min 5.51:1), 24 marks (min 4.07:1); G17 8 views (the box executing now). The gate reaches no ending panel | |
| same | `TimescaleLab@1151` | `FAIL — 1 of 11 gates failed` | G5: 80 texts (min 6.07:1), 48 marks (min 1.00:1), 2 below floor: one generic line per theme at 390, the 3 ns tick (x 330) behind the 298 px scroller's edge (named in 5b, not moved); 0 unmeasured; G17 8 views | No ruling names it: the R3 class (as 5a); the closing job recorded it under R3; waits for the lead's word |
| same | `TimescaleLab@1264` | `PASS — every required gate passed` | G5 76 texts (min 10.61:1), 96 marks (min 3.93:1; was 2.25:1), 0 below floor; G12 8 views, 0 findings (was 6); G17 16 views, 0 findings (was 32) | (gate failure 6 fixed, T4) |
| same | `TimescaleLab@1666` | `FAIL — 1 of 11 gates failed` | G5: 256 texts (min 5.40:1; was 1.95:1), 212 marks (min 1.00:1), 2 below floor (one generic line per theme at 390: the precision tick at x 307 behind the scroller's edge, named in 5b), 32 unmeasured at 390 (tick labels "30", "3", "20", "16", the two readings-table headers, ruler lines and a bin edge behind the scrollers, gate failure 2's @1666 part); no mark under 3:1 at 1440 (T5); G17 16 views | No ruling names either part: the R3 class; waits for the lead's word |
| same | `TimescaleLab@1975` | `FAIL — 1 of 11 gates failed` | G5: 268 texts (min 6.00:1; was 1.95:1), 200 marks (min 1.00:1), 2 below floor (the same tick at x 307, 390, one per theme), 32 unmeasured at 390 ("3", "1.0 ns", "1.3 ns", the two table headers, ruler lines and a bin edge, gate failure 2's @1975 part); no mark under 3:1 at 1440 (T5); G17 16 views | No ruling names either part: the R3 class; waits for the lead's word |
| same | `TimescaleLab@2182` | `FAIL — 1 of 11 gates failed` | G5: 240 texts (min 4.69:1), 12 marks (min 5.96:1), 0 below floor, 14 unmeasured ("Compilation unit" and six "1 (all files)" cells of the resolved-units table behind its scroller, 390, both themes); G17 8 views; two G14 REVIEW notes | T4 (R3); T3 for the notes |
| same | `TimescaleLab@2359` | `PASS — every required gate passed` | G5 0 texts and 0 marks, G17 0 views; two G14 REVIEW notes | T3 for the notes |
| same | `TimescaleLab@2677` | `PASS — every required gate passed` | G5 0 texts and 0 marks, G17 0 views (the gate stops before the crossing chip; the closing job measured the chip, W29); two G14 REVIEW notes | T3 for the notes |

By gate: G5 in 6 embeds (`SelfCheckBenchLab@1497` and five `TimescaleLab` embeds), G14 first-drawing pixels in 1
(`RunEndingExplorer@630`); no other gate fails anywhere. Every run passed G2 (0 word differences against the base), G6
(0 phone text samples under 11 px), G7 (0 new literal paints; the notes count the palette classes left on untouched
lines: 17 in `SelfCheckBenchLab`, 27 at the batch's wrap, and 2 in `SchedulerLoopView`), G11, G12, G13, G15, G16 and
G17. Every G5 sample under the floor or unmeasured is at 390, behind a scroller's edge (the JSON reports' `bad` and
`unmeasured` lists, read for every failing embed); at 1440 no text or mark is under its floor in any embed. Among the
G5 results, the lowest text is 4.69:1 (`TimescaleLab@2182`, dark, the `` `timescale 1ns/1ps in a.sv`` line, as at
the batch's wrap), and the lowest mark at 1440 is 3.38:1 (`TimescaleLab@1151`, light, the cyan dot on the ruler; the
per-view minimums in the JSON). G5 measured no text and no mark and G17 checked no view
in `RunEndingExplorer@558`, `TimescaleLab@2359` and `TimescaleLab@2677`, so their passes say nothing about contrast or
the focal outline.

Against the batch's wrap record (12 of 20): `TimescaleLab@1264` now passes (gate failure 6 fixed). `TimescaleLab@663`,
`@1666` and `@1975` still fail G5, but only on samples behind the scrollers at 390: the "now" label (gate failure 3,
W18), the minor ticks (gate failure 4, T5) and the ticks under the cursor's dot (5b) no longer appear. Every other
embed has the same outcome as at the wrap; some counts moved (`DeferredReportVisualizer` @809 and @1381 sample 70 and
54 texts against 78 and 62, as "Printed so far" no longer carries a `fig-` class; `SelfCheckBenchLab@722` 12 marks
against 16, the case card's rose outline gone). Every result equals the last run in its closing job's account, number
for number. Logs:
the batch's scratch tools folder outside the repository (`close-wrap/<Component>-<line>.try1.out`), and the JSON named
on each log's last line under `test-results/design-previews/codex/<lesson>/` (not committed).

### Closing review

An independent reviewer looked at the closing captures, the jobs' accounts and the diffs after the three closing jobs
had ended. 10 findings, numbered C1 to C10 here (the W numbers are the batch review's): **no fault, 10 minor**. No fix
round ran (the fix results are empty) and so no checker gave a verdict; none of the ten was worked in this stage. The
images the reviewer cites were under `close/` and were pruned by this job (Evidence); the source lines are named.

| # | Component | Severity | Where and what | Outcome |
|---|---|---|---|---|
| C1 | `TimescaleLab` | minor | F3A @2677 "Follow the value across the scope", step 4/4 "Wake — wake time 5 ps", 390, both themes: at the step that pays off the point, the focal crossing chip sits in the fourth lane ("wake / log"), past the scroller's right edge. Only "5" and "wake" show; "ps", "time" and the lane title are cut until the reader scrolls sideways. At step 3 the chip in the util_pkg lane is whole. The cause is the base layout (`<div className="relative min-w-[360px]" aria-hidden>` inside `ScrollRegion`, base line 1865, no auto-scroll); this stage did not change it, but the W4/W29 item captured this state and reported only contrast. Same class as the cut "now" label on @663 (5a, R3). | open: the same ruling as 5a, or a fix; no checker verdict (not worked) |
| C2 | `SchedulerLoopView` (`RunEndingExplorer`) | minor | F2D @558, the `$stop` ending ("Suspended: …"), 390 and 1440, clearest in light: still caution amber (amber border, peach body; `ENDING_TONE_OF.stop` is `amber`, `border-warning` with a warning gradient) on the amber prediction card. It is opaque as S7 asks, but still reads as part of the card (W7). T8 names no hue for `$stop`; the job left it and listed it. | open: ruling needed; no checker verdict |
| C3 | `DeferredReportVisualizer` | minor | F2C @809 and F3B @1381, stepper with a running lane (for example @1381 step 7/18), 1440, dark and light: the focal queues tray's ring is still 1.5 px `--muted-foreground` (`QUEUES_TRAY` in `d009ee2c`). In dark the running lane inside it ("b1 ▶ running now", a 2 px full cyan border) and the cyan region chip above are brighter outlines than the focal ring. T10 asks that the focal part win by its outline, the strongest in the figure; `LoopTracer` moved its ring to `--foreground`, this tray did not. | open; no checker verdict |
| C4 | `LoopTracer` | minor | F2C @393 revealed (also @427 and @911), 1440 dark: the flowchart tray keeps `border-fig-generic` (`TRAY`, unchanged by `1a268dc7`) and is the brightest frame in the flowchart area, brighter than the boxes' rims. T9 made the same construction in `SchedulerLoopView` the parts' hairline (`border-border`), so the two components' flowchart trays now differ. | open; no checker verdict |
| C5 | `LoopTracer` | minor | F2C @393 forever-zero-delay states from step 9 on, 1440, both themes: the closing edit changed layout in operated states. With the grid's column gap at 10 px (was 16) the chips row no longer wraps, so 52 operated states end 27 px shorter, and 20 more keep their height with parts in other places; the hard rule allows layout inside the same box only. The flowchart's content area is also 5 px narrower than at the batch head (1 px border plus 3 px padding a side, against 3 px given back per column by the gap); no line wraps in the job's 390 and 1440 measures. The reviewer's own measure at 768 and 1100 px found every default on its tablet and mid reserve (842, 773, 885 and 807, 719, 811). | open: for the lead; no checker verdict |
| C6 | `TimescaleLab` | minor | F3A @1264 after both reveals, 1440, both themes: W5 was not in the rulings. With `max-w-[586px]` the axis well is a left-aligned panel about 60% of the column wide under two full-width prediction cards, so its right edge lines up with nothing; the empty glass is gone, but the column has a ragged right edge, against T11's principle that trays line up with the screens above and below. Centring it, or a ruling, would settle it. | open: for the lead; no checker verdict |
| C7 | `TimescaleLab` | minor | F3A @1264 after both reveals, 390, dark (light has the same geometry): tb_top's wake label "1.3 ns" sits on the tb_top lane's top outline (`<text … y={28} data-testid="tb-top-label">`, lane rect from y 29; 11 px text), so the digits touch the rail's border. Not introduced in this stage (y unchanged), but the stage re-placed these labels for W27 and did not report it. G12 passes because no other text is overlapped. | open; no checker verdict |
| C8 | `SelfCheckBenchLab` | minor | F2E @722 "Step 2 — choose a fix", every width and theme: under T15 the checkboxes are `accent-primary`, but the fix-choice radios keep `accent-cyan-500` and the picked-fix card `border-cyan-500 bg-cyan-500/10`, so the lab has two looks for its own choice controls; 17 literal palette tokens remain, among them amber on the selected "suspected" code-screen button (`border-amber-400 bg-amber-400/20 text-amber-100`). The job asked for a ruling on the selected look of a choice card. | open: ruling needed; no checker verdict |
| C9 | `SchedulerLoopView` (`RunEndingExplorer`) | minor | F3A @603, every end state (for example "blocked waiter, nothing booked", 11/11), 1440 dark: with the ending panel neutral (T7), the narration's "Result" kind chip is still the cyan "runs" chip, above the focal cyan "final procedures" box, so two cyan objects are lit at the end. Not covered by the rulings; the job flagged it. | open: ruling needed; no checker verdict |
| C10 | `DeferredReportVisualizer` | minor | F2C @809 and F3B @1381 stepper, queued and pending tickets, every width and theme: pending is now dashed at 40% (T14), as queued already was, so `TICKET_STYLES.queued` and `.pending` have the same class string and differ only by glyph (＋ / ⏳) and word; the queued-to-pending step no longer changes the ticket's paint. The ruling is carried out as written; this is a side effect. | open: for the lead to accept or not; no checker verdict |

### The batch review's findings after this stage

| # | Status after the closing stage |
|---|---|
| W1, W2, W3, W24 | Closed in the batch (`238f134d`), checked closed then. |
| W4 | Done: the @2677 crossing chip captured after the trace (four states, 390 and 1440, both themes), looked at and measured; the closing captures of the final source replace `after-fix/`. The cut at 390 on the last step is C1. |
| W5 | Changed by the `TimescaleLab` job though not ruled (`max-w-[586px]`); the result is C6, for the lead. |
| W6 | Closed by T7. |
| W7 | T8 carried out (opaque panels, zero-delay rose, horizon neutral, also on the narration chip); the `$stop` ending stays amber (C2). |
| W8 | T9 carried out in `SchedulerLoopView`; `LoopTracer`'s flowchart tray keeps `border-fig-generic` (C4). |
| W9 | T10 carried out in `LoopTracer`; `DeferredReportVisualizer`'s focal tray ring is still `--muted-foreground` (C3). |
| W10 | T11 carried out (no tray reaches past the column's sides); the flowchart tray keeps a 6 px negative margin at top and bottom; layout side effect C5. |
| W11 | Kept by T12; the lane focal hook is a request for the owner of `ForkJoinVisualizer.tsx`. |
| W12 | Closed by T13. |
| W13 | Kit pass (T16). |
| W14 | Closed: the lead looked at @375 and @512 at 390 light, and the closing job captured every `SelfCheckBenchLab` default at 390 and 1440 in both themes. |
| W15 | T14 carried out; queued and pending now share one frame (C10). |
| W16 | T14 carried out; a certain line in "Printed so far" lost its rose text (no rose code-screen token). |
| W17 | T11 carried out (no tray reaches past the column's sides); both trays keep a 6 px negative margin at the bottom. |
| W18 | Fixed in `710a8e59`: the label is inside the well at every width and the gate measures it at 5.20:1 or better. Not checked by anyone other than the fixer; the closing review raised nothing on it. |
| W19, W26 | Answered in the batch. |
| W20 | Fixed by T5 (`710a8e59`). |
| W21, W22, W23 | Not in this stage; in the review queue with batch 5's V13. |
| W25 | Fixed in `710a8e59` (`figcaption` first, the overlay last). |
| W27 | Fixed in `710a8e59` (labels placed at the 11-unit width below 640 px); C7 is the wake label on the lane outline nearby. |
| W28 | Closed by T6. |
| W29 | Measured: every caption 4.90:1 or more in light and 6.57:1 or more in dark; the gate still stops before the chip. |
| W30 | Closed by T15. |
| W31 | T15 carried out for the action buttons and the checkboxes; the radios, the picked-fix card and the suspect buttons keep literal colours (C8). |
| W32 | Accepted (T16). |
| W33 | Fixed in `d009ee2c` (and `LoopTracer`'s header comment in `1a268dc7`). |

### Checks at the end of the stage

- `npx tsc --noEmit -p .`: exit 0, no output (run once, after the gate record; no source file changed after it).
- `eslint --max-warnings 0` on the 8 `.ts`/`.tsx` files changed from the base (the six component and part files,
  `tests/components/SelfCheckBenchLab.test.tsx` and `tests/components/TimescaleLab.test.tsx`): exit 0.
- Unit tests (`NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1`): the two test files changed
  from the base (`TimescaleLab`; `SelfCheckBenchLab`, changed in this stage), the tests of the three other components
  edited in this stage (`LoopTracer`, `DeferredReportVisualizer`, `RunEndingExplorer`, which renders
  `SchedulerLoopView`), `lazy-mdx-heights` and `a11y-phase0`, which scans every source file: 7 files, 412 of 412 pass,
  exit 0.
- No lesson MDX, kit file (`src/components/visual-system/**`), gate script, exceptions file, existing baseline or
  `TASKS.md` was edited in the batch or in this stage (`git diff --name-only 196de72c..HEAD` lists none of them). The
  figure tracker files were not regenerated.

### Heights after the closing stage

Every default of the 20 embeds was measured by its closing job after its last edit, and each sits on its reserve in
`src/components/mdx/lazy-mdx-interactives.ts` at 390 and 1440 in both themes (per embed in the job summaries above;
`SelfCheckBenchLab@375` reads 2602.09 at 1440 against 2602). No operated state that a job measured grows. Operated
states that changed height: `LoopTracer@393` at 1440, 52 forever-zero-delay states 27 px shorter than at the batch
head, and 20 states with parts in other places (C5). Operated states equal earlier readings wherever a job compared
them: the F2E @630 and F2D @558 end states (equal to the batch's BEFORE and AFTER), the 136 `TimescaleLab` captures
that also exist in `after-fix/`, `DeferredReportVisualizer`'s 1,814 states and `LoopTracer`'s 354 states at 390.
Without a reading to compare: the F3A @603 end states (no BEFORE), the new `TimescaleLab@2677` states after the hunt,
and `SelfCheckBenchLab`, whose job walked no operated state for heights (its changes are class swaps of colour,
accent, transition and disabled styles; it recorded a few operated heights from its captures, for example @722 case 1
accepted 2123 / 1605). The 768 and 1280 bands were not measured by any closing job (the reviewer measured the
`LoopTracer` defaults at 768 and 1100 px, all on their reserves).

### Still open after the closing stage

- **Rulings for the lead, from the closing review and the jobs**: C1 (the @2677 chip past the scroller's edge at 390 on
  the last step: the same ruling as 5a, or a fix); C2 (a hue for the `$stop` ending, which T8 does not name); C5
  (`LoopTracer`'s operated-state layout change at 1440 and the 5 px narrower flowchart); C6 (the @1264 axis well's
  width, from the unruled W5); C8 (the selected look of a choice card: `SelfCheckBenchLab`'s radios, picked-fix card
  and selected suspect button keep literal cyan and amber); C9 (the cyan "Result" chip at the F3A ending); C10 (queued
  and pending tickets now share one frame).
- **Minor, seen, not fixed**: C3 (`DeferredReportVisualizer`'s focal tray ring still `--muted-foreground`, T10 not
  applied there), C4 (`LoopTracer`'s flowchart tray border still `border-fig-generic`, unlike T9 in
  `SchedulerLoopView`), C7 (the "1.3 ns" wake label on tb_top's lane outline at 390).
- **Gate failures**: see the gate record; for each failure it names the ruling that covers it, and where the lead named
  only some embeds of a class, that the rest are covered by the same class and wait for the lead's word.
- **Left by the jobs**: the `LoopTracer` flowchart tray and both `DeferredReportVisualizer` trays keep a 6 px negative
  margin at the bottom (the flowchart also at the top), into the gaps, not past the column's sides;
  `DeferredReportVisualizer`'s scenario buttons are 4 px apart (`gap-x-1` through the kit `SegmentedControl`'s
  `className`) where other segmented controls use 8 px; a certain line in "Printed so far" lost its rose text (no rose
  code-screen token); `TimescaleLab`'s "now" label and "absolute time (ns)" font boxes overlap by 2.8 px at 1440 (glyphs
  clear), and at 390 the top row's name sits just above its ticks; the F2D @663 cursor and "now" label behind the
  scroller's edge at 390 (5a, as in BEFORE); one scratch-probe reading of 2.21:1 on the kit Assumptions text of @663 at
  1440 light that the gate's own run did not repeat (not chased); `SelfCheckBenchLab@375`'s first closing gate run
  failed G2 once (cause not found; the rerun, a diagnostic and this record pass).
- **What no gate sees**: the `SchedulerLoopView` ending panels changed in this stage (checked by captures and the jsdom
  proof only), the F2D lanes (`RunEndingExplorer@558`, nested prediction) and the @2677 crossing chip (measured by the
  job, not the gate). G5 measured nothing and G17 no view in `RunEndingExplorer@558`, `TimescaleLab@2359` and
  `TimescaleLab@2677`.
- **Proof and evidence gaps**: the jsdom proofs are scratch files and are not committed; `TimescaleLab`'s jsdom walks
  run only the 640 px-and-up layout (the phone placement was checked in captures and by G12); no matured report of
  @1381 was captured; the F3A @603 end states have no BEFORE height; `SelfCheckBenchLab` walked no operated state for
  heights; the 768 and 1280 bands were measured only by the reviewer for `LoopTracer`'s defaults; the closing fixes
  were checked by their own jobs and the closing review, with no separate checker; forced colours and print were not
  tried.
- **Requests carried forward**: the kit requests (S8) listed under "Still open" above, with W13 for `MutationMatrix`
  (T16) and a code-screen token set (a rose line on the dark screen for "Printed so far", the last literal colours on
  dark screens); for the owner of `ForkJoinVisualizer.tsx`, an opaque base for `ProcessLanes` and `ThreadTable` on
  coloured cards and a lane focal hook (T12); the keyboard findings W21, W22 and W23 in the review queue; the gate
  change for text and marks clipped by a scrolling ancestor (T2).
- **Figure tracker**: not regenerated (the lead does that at the release).

### Evidence

The closing jobs' captures were under `test-results/design-previews/batch-6/<Component>/close/` (git-ignored, not
committed). Only `TimescaleLab/close/` had contact sheets (the capture tool's, 23); the other closing jobs took single
captures with scratch scripts. Before the prune this job therefore made contact sheets of those single captures with a
scratch script (one sheet per embed and state: 390 dark, 390 light, 1440 dark, 1440 light; 74 sheets from 296
captures, including the four `TimescaleLab` mixed-specification captures), and looked at two of them
(`RunEndingExplorer/close/sheet--f2d-558--stop-end--ending.png`, the amber `$stop` ending of C2, and
`DeferredReportVisualizer/close/sheet--DeferredReportVisualizer@1381--stepper-pending-step7.png`, where queued and
pending share one dashed frame, C10, the running lane's cyan border sits inside the grey-ringed focal tray, C3, and
"Printed so far" is the dark code screen in both themes). Then every image under `test-results/design-previews/batch-6/`
was deleted except the 97 contact sheets under each component's `close/` folder: 570 images deleted; 341 MB
(348,848 KB) before the sheets were made, 392 MB with them, 70 MB (72,116 KB) after the prune. The JSON, index and log
files there (42) were kept. Every other image path named in this write-up and the part write-ups (`after/`,
`after-fix/`, the single `close/` captures, the reviewer's evidence) no longer exists; the batch wrap's kept sheets in
`after/` and `after-fix/` went with them. The gate's own crops under `test-results/design-previews/codex/` (192 MB) are
outside this prune and were left. The dev server on port 3210 was stopped after the checks.

## Lead's decision on the closing stage (2026-12-11)

I read the closing record, the gate record and the closing review (C1 to C10), and looked at three TimescaleLab
contact sheets myself: @1264 default (390 and 1440, both themes), @1264 after "Reveal without predicting" at 1440
(both themes: the focal u_slow lane has the strongest ring, the wake diamonds are clear in light, the u_slow name is
clear of the leaders) and @2677 step 4/4 at 1440 (both themes: the "5 ps wake time" chip is whole and legible on its
body). The closing stage is released as checkpoint 45, TimescaleLab with it. No finding is a fault, and every one is no
worse than what the live site shows today (the batch-head versions of five components, and the base TimescaleLab).

- **U1 (C1, and the gate parts T4 did not name).** Text and marks behind the ruler, table and lane scrollers at 390 on
  TimescaleLab @663 (the 28 unmeasured), @1151, @1666 and @1975, and the @2677 chip cut at the scroller's edge on the
  last step at 390, are accepted under R3, like 5a. The layout is the base's. Scrolling the focal lane into view at
  each step changes behaviour, so it goes to the review queue as its own item, not to a figure stage.
- **U2 (C2).** `$stop` suspends the run; it is neither an error nor a clean end. Its ending panel is a neutral note at
  rest, as the model horizon is under T8. Not fixed in this release: it goes to the follow-up below.
- **U3 (C3).** T10 applies to DeferredReportVisualizer too: the focal queues tray's ring takes `--foreground`, so it is
  the strongest outline. Follow-up.
- **U4 (C4).** T9 applies to LoopTracer too: its flowchart tray's border is the parts' hairline (`border-border`).
  Follow-up.
- **U5 (C5).** Accepted. Every default sits on its reserve; no operated state grows; the 52 shorter states change only
  after the reader acts, so no reserved height is broken. The 5 px narrower flowchart wraps no line at 390 or 1440.
- **U6 (C6).** Accepted. The axis well now ends where the drawing ends and shares the column's left edge with the text
  and cards; T11 is about trays reaching past the column, which this does not.
- **U7 (C7).** The "1.3 ns" wake label takes its own band above the lane outline, as the "now" label did under W18.
  Follow-up.
- **U8 (C8).** A selected choice in the lab's own controls takes the primary look: radios `accent-primary`, the picked
  fix card `border-primary` with a primary tint at rest strength. The selected "suspected" button on the code screen
  waits for the code-screen token set (kit request), with the "Printed so far" rose line (W16).
- **U9 (C9).** At the ending the narration's "Result" kind chip rests as a neutral glass chip, so the focal box is the
  one lit part. Follow-up.
- **U10 (C10).** Accepted. Queued and pending are both "not yet matured"; matured is the change of paint that carries
  the point, and the glyph and word still tell the two apart.
- **U11 (left by the jobs).** The 6 px negative margins into the gaps above and below (not past the column's sides)
  are accepted under T11. The 4 px scenario-button gap goes to the kit pass (the gap comes through the kit
  `SegmentedControl`). The 2.8 px font-box overlap at 1440 with clear glyphs is accepted. The one G2 failure on
  SelfCheckBenchLab@375 is accepted as transient: the rerun, the diagnostic and the wrap record all pass.

**Follow-up (small, one job or the lead, before or with batch 7's closing stage):** U2, U3, U4, U7, U8 (radios and the
picked-fix card) and U9, each a class change in one file, with AFTER captures at 390 and 1440 in both themes and the
gates of the embeds they touch (F2C @393, @427, @911, @809; F3B @1381; F2D @558; F2E @630, @722; F3A @603, @1264).

### The follow-up, carried out (2026-12-11)

The lead made the six class changes of the follow-up on branch `figures/batch-6-followup` (from `46498692`), one per
file; no word, aria attribute, role, test id or behaviour changed:

- U2: `SchedulerLoopView` `ENDING_TONE_OF.stop` is `neutral`; the amber ending tone is gone. U9: at the last step
  the narration's kind chip is the neutral glass chip, except a zero-delay loop's, which stays rose.
- U3: `DeferredReportVisualizer` `QUEUES_TRAY` draws its 1.5 px ring in `--foreground`.
- U4: `LoopTracer` `TRAY` border is `border-border` (the inputs tray no longer needs its own override).
- U7: `TimescaleLab` tb_top wake labels sit at y 26.5 (were 28), clear above the lane outline (from y 29).
- U8: `SelfCheckBenchLab` fix radios `accent-primary`, the picked fix card `border-primary bg-primary/10`.

Checks: `eslint --max-warnings 0` on the five files, exit 0; `npx tsc --noEmit -p .`, exit 0; unit tests of the five
components with `a11y-phase0` and `lazy-mdx-heights` (`--maxWorkers 2`), 7 files, 412 of 412 pass. AFTER captures
with the closing jobs' scratch scripts and the capture tool at 390 and 1440 in both themes (git-ignored, pruned after
the release). The lead looked at: the F2D @558 `$stop` ending at 390 light (a neutral panel); the F3A @603 "nothing
booked" ending narration at 1440 dark (the "Result" chip neutral); F3B @1381 step 8/18 at 1440 dark (the focal tray's
foreground ring is the strongest outline, above the running lane's cyan border); F2C @393 revealed at 1440 dark (the
flowchart tray a quiet hairline under the cyan "Now" box); F2E @722 case 1 accepted at 1440 light and the fix choice
at 390 light (the picked card in the primary look); the F3A @1264 axis after both reveals at 390 dark and 1440 light
("1.3 ns" clear above the lane outline and below the name row).

Gates (`--only`, base `196de72c`, unmodified runs, 2026-12-11 23:30 to 23:36 Pacific): `LoopTracer` @393, @427 and
@911, `DeferredReportVisualizer` @809 and @1381, `RunEndingExplorer` @558 and @603, `SelfCheckBenchLab@722` and
`TimescaleLab@1264` pass every required gate; `RunEndingExplorer@630` fails G14 only, on the unchanged `ProcessLanes`
(T1). G5 minima unchanged from the closing record (@630 marks 3.40:1, @1264 marks 3.93:1, @1381 texts 6.07:1).

## For the release

Files changed from `196de72c7eb51089720bba50e128d9bded559731` to the branch head (`git diff --name-only`), with this
write-up and its status file after the closing stage's write-up commit: 21 files (the closing stage added
`tests/components/SelfCheckBenchLab.test.tsx`). Checkpoint 44 (`33ad154d`) put the batch-head versions (`a70381fc`)
of the released components, the five gate bases and the write-ups as of `a31341d8` on `curriculum-quality-program`;
local and `origin` were both at `33ad154d` when this job read them (2026-12-11). This branch was not merged there (the
merge base is still `196de72c`), and checkpoint 44 also changed files this branch does not touch (`RESTART.md`,
`RESUME-PROMPT.md`, `REVIEW-QUEUE.md`, the figure tracker files), so the next checkpoint takes the files below from
this branch rather than merging it. The file states against `curriculum-quality-program`:

- `changed` (12): there as checkpoint 44 left them; this branch has the closing stage's versions.
- `held` (3): `curriculum-quality-program` still has the base version (`TimescaleLab.tsx` and its test, held at
  checkpoint 44, and `SelfCheckBenchLab`'s test, changed in this stage).
- `same` (6): identical there; nothing to take.

```
changed docs/planning/site-design-refresh-2026-11-10/cloud/batch-6-status.md
changed docs/planning/site-design-refresh-2026-11-10/cloud/batch-6.md
changed docs/planning/site-design-refresh-2026-11-10/cloud/batch-6.parts/DeferredReportVisualizer.md
changed docs/planning/site-design-refresh-2026-11-10/cloud/batch-6.parts/LoopTracer.md
changed docs/planning/site-design-refresh-2026-11-10/cloud/batch-6.parts/RunEndingExplorer.md
changed docs/planning/site-design-refresh-2026-11-10/cloud/batch-6.parts/SchedulerLoopView.md
changed docs/planning/site-design-refresh-2026-11-10/cloud/batch-6.parts/SelfCheckBenchLab.md
changed docs/planning/site-design-refresh-2026-11-10/cloud/batch-6.parts/TimescaleLab.md
same    docs/planning/site-design-refresh-2026-11-10/reports/F2C_Procedural_Code_and_Flow_Control--flow-control.196de72c7eb5.base.json
same    docs/planning/site-design-refresh-2026-11-10/reports/F2D_Reusable_Code_and_Parallelism.196de72c7eb5.base.json
same    docs/planning/site-design-refresh-2026-11-10/reports/F2E_First_Self_Checking_Testbench.196de72c7eb5.base.json
same    docs/planning/site-design-refresh-2026-11-10/reports/F3A_Simulation_Semantics.196de72c7eb5.base.json
same    docs/planning/site-design-refresh-2026-11-10/reports/F3B_Scheduling_Regions.196de72c7eb5.base.json
changed src/components/visuals/DeferredReportVisualizer.tsx
changed src/components/visuals/LoopTracer.tsx
same    src/components/visuals/RunEndingExplorer.tsx
changed src/components/visuals/SelfCheckBenchLab.tsx
held    src/components/visuals/TimescaleLab.tsx
changed src/components/visuals/run-ending/SchedulerLoopView.tsx
held    tests/components/SelfCheckBenchLab.test.tsx
held    tests/components/TimescaleLab.test.tsx
```

Each component's closing commit touches only its own files, so the lead can take a subset. `SchedulerLoopView` and
`RunEndingExplorer` belong together (`RunEndingExplorer.tsx` did not change in this stage). `TimescaleLab.tsx` goes with
its test, and `SelfCheckBenchLab.tsx` with its test (the test now asserts the primary "Next case" button). Every gate
failure left in the closing record is covered by a ruling the lead gave (T1, T2, and T4 under R3) or by the class of
one (text and marks behind the scrollers at 390: the parts of gate failures 2 and 5b on `TimescaleLab` @663, @1151,
@1666 and @1975 that T4 does not name); the lead's word on those parts is the one decision the gate record still
needs. The closing review's ten findings (C1 to C10, all minor, no fault) are open for the lead. Proposed checkpoint
message:

```
Checkpoint 45: figures batch 6 closing stage: TimescaleLab in the new figure look (8 embeds in F2D and F3A) and the
lead's rulings T5 to T16 on the components released at checkpoint 44

TimescaleLab: the ruler's "now" label inside its well at every width (W18), the @1264 focal u_slow lane with an
outline and wake diamonds over 3:1 and its name clear of the leaders, precision ticks at full strength told apart by
length (T5), ticks under the cursor hidden, cells the mixed-specification error names in the error hue (T6), the
@2677 crossing chip captured and measured (W4, W29); the review fix 238f134d now walked in jsdom.
SchedulerLoopView: neutral quiet and horizon endings, rose zero-delay endings, opaque panels on the amber card, the
flowchart tray a hairline well (T7 to T9). LoopTracer: the focal chip's ring the strongest outline, trays inside the
column (T10, T11). SelfCheckBenchLab: the case card at rest, triangle outcomes in the foreground colour, its action
buttons the filled primary button (T13, T15). DeferredReportVisualizer: pending reports dashed at 40% with the check
in the foreground colour, "Printed so far" the dark code screen, trays inside the column (T11, T14). Words and
behaviour proved unchanged in jsdom; every default height on its reserve at 390 and 1440 in both themes. Gate
record: 13 of 20 embeds pass; RunEndingExplorer@630 fails G14 on the unchanged ProcessLanes (T1),
SelfCheckBenchLab@1497 and five TimescaleLab embeds fail G5 only on text and marks behind the scrollers at 390
(R3). Closing review: 10 minor findings, open for the lead (C1 to C10); see cloud/batch-6.md.
```
