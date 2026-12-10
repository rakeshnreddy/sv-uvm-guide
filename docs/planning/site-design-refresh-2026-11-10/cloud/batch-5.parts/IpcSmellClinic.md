## IpcSmellClinic

Commit `6a5aecde`. Files: `src/components/visuals/IpcSmellClinic.tsx`, `tests/components/IpcSmellClinic.test.tsx`. Base
commit for every gate run: `36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6`. No lesson, kit, gate, exceptions, baseline or
other source file was edited.

Parts: the shared `visuals/ipc/WaitForGraph.tsx` (old look at the base) was restyled by the part job of this batch in
`92f1c6b6` (`WaitForGraph.md` in this folder) before this job started; I did not edit it. This component now passes it
a `className` (its existing prop) for the focal ring, described below. `ForkJoinVisualizer` (`IpcPanel`, `linesFor`,
`ProcessLanes`, `ProcessLog`, `ProcessNarration`) is new look since checkpoint 39 and unchanged since the base.

### Proved in

All three embeds are in `content/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc.mdx` (the lesson is
unchanged since the base, so the lines are the base lines).

| Embed | Props | Gate, last line |
|---|---|---|
| @562 | `mode="deadlock"` | `FAIL — 1 of 11 gates failed` (G14, first drawing pixels 0.00%) |
| @581 | `mode="triage"` | `FAIL — 1 of 11 gates failed` (G14, first drawing pixels 0.00%) |
| @1187 | `mode="kata"` | `PASS — every required gate passed` (with two `REVIEW G14` lines) |

The reasons for the two failures and the review lines are under "Gate result per embed".

### Idea and focal part

From the lesson's words before each embed and the frame's own summary (no embed has a caption):

- **@562, deadlock.** "Predict first, then step the wait-for graph ... Notice what each change does to the cycle";
  the frame summary says "step the wait-for graph and watch whether its cycle closes". The idea: two processes that
  take two keys in opposite orders close a cycle in the wait-for graph at t = 5 ns; the same order, or a 10 ns start,
  leaves it open. Focal part: the wait-for graph with its status line under it. Declared `data-fig-focus="wait-for-graph"`
  on the block that holds both, at every step after the prediction; nothing is declared before it (the graph does not
  exist yet).
- **@581, triage.** "Drill the five shapes from evidence alone. Each round shows the log, the end time, how the run
  ended and the call each blocked process is stuck in; name the shape before the code appears". The frame summary:
  "Each round shows only what a run leaves behind: its end time, how it ended, and the call each blocked process is
  stuck in." The idea: a silent failure is named from what the run leaves behind. Focal part: the evidence card,
  "What the run shows". Declared `data-fig-focus="run-evidence"` in every state (before and after the name is
  given); the second evidence card, "The rerun", is not focal.
- **@1187, kata.** "switch on each fix by itself. Notice that each fix removes only its own smell, and that the bench
  is clean only with both." The idea: each fix removes its own smell and only its own. Focal part: the smell status
  list ("Smells in this version"). Declared `data-fig-focus="smell-status"` on the list after the prediction; nothing
  is declared before it (the list does not exist yet).

### What changed

- **Panel.** The frame (`VisualFrame`, kit) gets `fig-panel`, so the lab sits on the tier field with the panel's
  sheen. No size change.
- **Evidence card, the triage focal part.** Was `bg-card` on the hairline. Now neutral glass (the quiet gradient over
  the card, lit rim) raised to shadow offset 7, with a heavier outline (its 1 px `fig-generic` border plus a 1.5 px
  ring in the secondary neutral, drawn as a box shadow, so the box keeps its size) and a soft neutral glow. Neutral,
  because evidence has no protected role.
- **Cards at rest** (the triage rule card under the answer, "The rerun"): neutral glass with the rim and the offset-3
  shadow, on the hairline (`border-border`), so the focal card leads. Round 1 of the captures had them on the full
  `fig-generic` outline; next to the focal card they competed with it in dark mode, so round 2 moved them to the
  hairline (see the decisions below).
- **Fix card (triage).** Was literal `emerald-500/40` border and `emerald-500/[0.06]` fill. Now `border-fig-emerald`
  with `--fig-emerald` at 6% and an inset shadow (a tray: it holds the fixed code and the rerun). Emerald keeps its
  meaning, ok.
- **Run logs.** Stay the dark code screen in both themes. The time column was literal `slate-400`; it is
  `text-code-muted`, as in `ProcessLog`.
- **Wait-for graph, the deadlock focal part.** The part keeps its own well, nodes and edges. This component passes it
  a `className` that replaces the part's box shadow with: the part's own inset (kept), a 1.5 px ring outside its
  border, the offset-7 shadow and a soft glow. The ring and glow are the secondary neutral while no cycle is closed
  and `fig-rose` once the graph has a cycle (rose means error; the part's own border turns rose at the same time).
  The status line "Cycle closed at t = ..." was literal `rose-700` / `rose-300`; it is `text-fig-rose-text`.
- **Smell rows (kata), inside the focal list.** Were flat literal rose and emerald tints. Now lit objects in their
  state's hue at full strength: "present" is a rose object (error) with a soft rose glow, "gone" an emerald object
  (ok) without glow; both have the body gradient, the rim, the offset-7 shadow and a 1 px inner ring that doubles the
  outline (round 2 moved this ring inside the border; outside, it closed the 4 px gap between the rows). The detail
  line under each row is the primary colour at 80% (it was the secondary colour), as the kit does for sublabels on a
  lit part.
- **Repair tray (kata).** Was `bg-card`. Now a well (`--fig-well`, inset shadow) on the hairline. The two fix toggles
  are neutral glass at rest and a lit cyan object while checked (cyan means active). The checkbox accent was literal
  `cyan-600`; it is `--fig-cyan`.
- **"Both smells are gone"** was literal `emerald-700` / `emerald-300`; it is `text-fig-emerald-text`.
- No literal colour class is left in the file (the base had 12). Buttons, the kit parts (`CodeTrace`,
  `PredictionPrompt`, `HintLadder`, `OutcomeGroups`, `PlaybackControls`, `SegmentedControl`) and the shared
  `ForkJoinVisualizer` parts are unchanged.

### Proof (words and behaviour)

In jsdom (scratch vitest file and untracked copies, deleted before the commit): the base component
(`git show 36a3a3fe:src/components/visuals/IpcSmellClinic.tsx`, importing the base `WaitForGraph` from
`git show 36a3a3fe:src/components/visuals/ipc/WaitForGraph.tsx`) and the new one (with the current part) rendered side
by side. At every step it compared, in document order, every element with its own text or a semantic attribute: tag,
own text, every `aria-*` value, `role`, `title`, `data-testid`, `id` and `name` (generated ids normalised in order of
first appearance), `for`, `type`, `value`, `open`, `hidden`, `disabled`, `tabindex`, `min`, `max`, `step`, `href`,
`checked`, and the live `value` and `checked` of each input; then the whole text. Elements inside `<defs>` were left
out on both sides. Before each action it also checked that both sides offer the same list of controls.

- Seeded walks: for each of the three embed configurations (`deadlock`, `triage`, `kata`), 12 walks of 140 actions
  over whatever controls are on screen (buttons, radios, checkboxes, the step scrubber at a random value), with the
  playback timer advanced 1.5 s on about one action in eight. 5,076 compared states.
- Scripted: deadlock in all four configurations (two orders × two start delays), revealed, then every scrubber step:
  68 compared states.
- **0 differences in 5,144 states.** The walks reached the closed cycle (27 states), the fixed rerun (406), the last
  round and "Play again in a new order" (338), both smells gone (404), and the holder edges of the graph in triage and
  deadlock.
- Check of the check: with "Fixed code" changed to "Fixed codes" and "t = " to "t= " in the status line of a copy of
  the base, the walk reported exactly the states that show them (406 and 25 + 2).
- The proof ran on the final file (after the last edit) as well as on round 1.

### Heights

Reserved heights in `lazy-mdx-interactives.ts` (1440 / 390): triage 864 / 1227, deadlock 997 / 1298, kata 1065 / 1363.
Measured with the capture tool (`index.json` of each set), before and after:

| Embed | Default 390 dark / light | Default 1440 dark / light | Operated states |
|---|---|---|---|
| @562 deadlock | 1298 / 1298 → 1298 / 1298 | 997 / 997 → 997 / 997 | 38 of 44 the same; 6 differ (below) |
| @581 triage | 1227 / 1227 → 1227 / 1227 | 864 / 864 → 864 / 864 | 44 of 44 the same |
| @1187 kata | 1363 / 1363 → 1363 / 1363 | 1065 / 1065 → 1065 / 1065 | 24 of 24 the same |

Every default state equals its reserved height (0 px). The six @562 captures that differ are taken while playback
runs (`s07` to `s10`: 390 light 3312 → 3281 and 3292 → 3315; 1440 dark 2252 → 2275), and the two runs stopped at
different steps: for example at 390 light `s07` the BEFORE shows the step "Executes ... Scheduler choice: proc_a" and
the AFTER "Blocks: proc_a waits #5"; at 1440 dark `s09` BEFORE is at step 4/9 and AFTER at 6/9 (crops seen). The
narration has a different length at each step; the BEFORE set itself changes height between those states. Nothing in
this restyle changes a size (only shadows, rings, fills and colours), and no operated state grew. No text had to grow.

### Look (what was seen)

Images are in `test-results/design-previews/batch-5/IpcSmellClinic/` (not committed): `before/` (taken before any
edit), `after-r1/` (round 1) and `after/` (round 2, the final code), each 112 captures (28 states × 390 and 1440 ×
both themes), with contact sheets and `compare--*` before|after sheets.

1. Round 1: the evidence card read as the focal part in both themes (ring dark grey in light, light grey in dark). In
   dark mode the rule card and "The rerun", on the full `fig-generic` outline, were nearly as bright as the focal
   card; the kata repair tray's outline too. The two emerald smell rows almost touched (the outer ring closed the gap).
   The closed cycle at step 8/9 read strongly: rose ring and glow around the graph, rose edges, rose status line.
2. Round 2: the at-rest cards and the tray on the hairline, the state rows' ring inside. Seen at 390 and 1440 in both
   themes (contact sheets, then full size for triage `s07`, deadlock `s09`/`s10`, kata `s04`/`s05`, and a crop of the
   kata tray at 390 light): the evidence card is the one raised neutral card; with a cycle the graph is the one rose
   frame; in the kata the lit rows lead and switch rose → emerald as each fix is checked.

In light mode the quiet cards read slightly grey on the near-white stage (the quiet gradient over the card).

### Unit tests and lint

- `tests/components/IpcSmellClinic.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`: 40 of 40 pass. One test
  block was added (three tests: one focal part per state, and none before the prediction in deadlock and kata). No
  expectation changed.
- `eslint --max-warnings 0` on the component and the test: clean.
- `npx tsc --noEmit -p .` once at the end: 0 errors.

### Gate result per embed

Each from an unmodified run (`--only`, 1000 px window) taken after the last edit to the component (14:44 to 14:45):

- **@562 FAIL, G14 "first drawing pixels 0.00% changed (floor 5.5%)"**, dark and light. Every other gate passes: G2 0
  word differences; G5 88 texts (min 6.08:1) and 92 marks (min 3.22:1), none below the floor; G6 no phone text under
  11 px; G17 the focal outline measured in both themes. Reason: the default state has no drawing, so the gate isolates
  the drawings after "Reveal without predicting". A probe that runs the gate's `markArtwork` rule on the page found
  them: the `WaitForGraph` SVG and the `ProcessLanes` SVG. G14 takes the smallest change over every pair, and
  `ProcessLanes` (`ForkJoinVisualizer`, new look since checkpoint 39) is unchanged since the base. The graph itself
  changed a lot (part commit `92f1c6b6`). Not caused by this restyle; not bent to.
- **@581 FAIL, G14 "first drawing pixels 0.00% changed (floor 5.5%)"**, dark and light. All other gates pass (G5 100
  texts min 5.95:1, 56 marks min 3.22:1; G17 16 views, focal outline measured in the default and revealed states).
  Same reason: no drawing in the default state (probe); after the reveal, round 1 ("Spinning on triggered") shows one
  SVG, `ProcessLanes`, unchanged since the base. The evidence card, the focal part, is HTML with no drawing, so the
  gate does not compare it.
- **@1187 PASS**, with `REVIEW G14 ... No drawing isolated in the default state or after the first reveal` in dark and
  light (crops in `test-results/design-previews/codex/F2D_Reusable_Code_and_Parallelism--ipc/review-decisions/`). The
  kata has no SVG in any state; the gate lists it for a reviewer instead of failing it.

The same pattern was ruled in batch 4b for `TimeSlotTraceVisualizer` (an unchanged shared drawing is the first drawing
the gate isolates). I did not add `data-fig-art` to point the gate at an HTML part: the base has none, so the gate
would compare a different object with the base's drawing.

### Decisions a reviewer may want to overturn

- **Cards at rest on the hairline** (`border-border`), not the `fig-generic` outline section 14 gives a part with no
  role. In dark mode the full outline made every card compete with the focal one. A `fig-generic` border at partial
  alpha would be a mark under 3:1 (G5); the hairline is not a mark. The rest still has the quiet body, rim and shadow.
- **The triage focal part is the evidence card in every state**, also after the shape is named, when the code, the
  lanes, the graph and the fix appear below it. The drill's point is naming from evidence; the feedback quotes that
  card ("This run shows: ...").
- **The deadlock focal ring is styled from this component** through the part's `className` prop, replacing the part's
  box shadow (its inset is repeated so the well stays). If the part's own shadow changes, this string must follow.
- **The deadlock graph is focal at every step**, not only once the cycle closes. With "no cycle" the ring and glow are
  neutral; the gate requires a declared focal part in the revealed state, and the graph is what the learner steps.
- **Both smell rows are lit at full strength** (the focal list holds two parts in states). Only the rose row glows.
- **The detail line under a smell row** is the primary colour at 80% instead of the secondary colour, for its floor on
  a lit body.
- **The fix toggles turn cyan when checked** (active), as the chosen fix does in `DebuggingSimulator`.

### Unresolved

- G14 fails on @562 and @581 for the reason above. A ruling (as in batch 4b) or a gate change is the lead's call.
- **Swap rule.** Before the first browser job, swap used was over 10 GB at every look: four looks from about 13:50, then
  six looks five minutes apart from 14:03 to 14:28 (10.83 GB falling to 10.79 GB; memory 59 to 63% free; 13 GB disk
  free). As `FileReadCursorVisualizer.md` did, I went ahead after the sixth look, one browser job at a time through
  `scripts/browser-slot.sh`, with swap at 10.78 to 10.79 GB at each start. No job timed out or lost its browser.
- The probe's reveal click did not take on the triage embed, so for @581 the isolated drawing is inferred from the
  revealed round-1 capture (its only SVG is `ProcessLanes`), not read from the probe as it was for @562.
- Forced colours and print were not tried.
- Only 390 and 1440 were captured (768 and 1280 not).
