## MultiAgentCoordinationVisualizer

Commit `108c092b2`. File: `src/components/visuals/MultiAgentCoordinationVisualizer.tsx` (only this file). Base commit for
every gate run: `0d2a422a7783608ff53d3acfc566fb96ec3fe808`. Its kit parts (`VisualFrame`, `SegmentedControl`,
`BlockDiagram`, `CycleWaveform`, `CodeTrace`, `PredictionPrompt`, `HintLadder`) keep their own look. No test, lesson,
kit, gate, exceptions or baseline file was edited.

### Idea and focal part per embed

- **A-UVM-8 `index.mdx` @437** (`<MultiAgentCoordinationVisualizer />`). The words before it: "the virtual sequence must
  configure before it sends data"; sequential `start()` calls order the agents; a branch that never ends must never sit
  in a `join`. The frame's own title asks "who enforces the order?". Idea: the virtual sequence's `body()` structure, run
  on `v_sqr`, is what orders configuration before data. Focal part: `v_sqr` in the topology drawing, named through the
  kit's `focusId="vsqr"` (the kit raises it, rings it and rests the other parts).
- **A-UVM-9 `index.mdx` @375** (same props). The words: reset at 80 ns, try the three testbench reset handling choices,
  "which ... passes, and how many items does each of the other two report missing?". The answer is "flush + restart
  vseq": the virtual sequence on `v_sqr` must reconfigure after reset. Same configuration as @437, so the same focal part
  (`v_sqr`). The fate per item is carried by the items table (rose for lost items), which is not a second focal part.
- **A-UVM-8 `index.mdx` @795** (`mode="debug"`). The words: "every item matched, yet the regression job is killed by
  the watchdog. Find the line first". Idea: the symptom (all items matched, then `PH_TIMEOUT`) is what the reader has to
  explain. Focal part: the failing log (`data-fig-focus="failing-log"`). The culprit line is not lit, so the drawing does
  not give the answer away.

### What changed in the look

- **Panels.** Both `VisualFrame`s take `fig-panel` (stage field). No size change.
- **Topology.** `BlockDiagram` gets `focusId="vsqr"`; nothing else about it changes (kit look).
- **Cycle readout** under the waveform: was a cyan box (cyan means active); now neutral opaque glass (border-border,
  quiet gradient, lit rim, rest shadow). Same border width and padding.
- **Run verdict** (on the amber prediction card): pass is an emerald object at rest strength (ok), every other outcome a
  rose object at rest strength (error); both opaque (S7). Were literal emerald and rose tints.
- **Items table** (on the amber card): now on an opaque `bg-card` with a 1 px `--border` ring drawn as a box-shadow (no
  layout). The caption took `px-1.5` so it does not touch the ring (S16); horizontal only, it does not wrap. Lost-item
  fates were literal rose text; now `text-fig-rose-text`. Glyphs and words kept.
- **Reset checkbox** and **fix radios**: `accent-cyan-500` became `accent-primary` (S14).
- **Debug, failing log:** stays the dark code screen (S5). It sits in a new plain `relative` wrapper; an empty
  `aria-hidden` span over it carries the focal ring: 2.5 px `border-fig-generic`, a soft glow, `-inset-[5px]`, so the
  ring lies in the frame's padding on the stage, not on the code screen (the gate measures it there: G5 marks min 6.14:1).
  It takes no layout.
- **Suspect buttons** (inside the kit's code screen): were literal amber (selected) and slate (rest) with a cyan focus
  ring. Now the code screen's own inks: selected `border-code-foreground bg-code-foreground/20 text-code-foreground`,
  rest `border-code-muted text-code-muted`, focus `ring-ring`. Same `min-h-7`, padding and border width. They are
  controls (S2), not figure objects.
- **Suspect feedback:** "Found it" `text-fig-emerald-text`, "Not this one" `text-fig-rose-text` (were literal).
- **Fix choice cards:** selected `border-primary bg-primary/10` (was cyan), rest `border-border bg-card` (opaque).
- **Fix result:** pass is the emerald verdict, the two failing fixes the rose verdict (was amber: a run that fails is an
  error, as in batch 1). The accepted fix's code stays the dark code screen.
- All 27 literal palette classes removed, none added (`grep` for `cyan|rose|emerald|amber|slate|sky-<n>`: 0).
- No word, aria value, role, title, test id, form value, border width, padding or element order changed. Added
  elements: the `relative` wrapper around the failing log and the empty `aria-hidden` ring span.

### Proof (words and behaviour)

In jsdom (scratch, not committed, under the git-ignored `test-results/proof-mac/`): the base file
(`git show 0d2a422a:src/components/visuals/MultiAgentCoordinationVisualizer.tsx`) and the new file rendered side by
side, each in its own `<form>` so the two radio groups named `vc-fix` stay apart. Compared after every action: every
element's own text, every attribute except `class`, `style`, `data-fig-*` and SVG paint and geometry attributes (the kit
draws the focal part raised, so its shadow rect moves 4 px; words, aria, role, title and ids inside the SVG are still
compared), React ids mapped in order, input value, checked, disabled, `details` open, and the whole text. The ring span
is skipped only if it is `aria-hidden` and empty.

- Scripted, explore (both explore embeds share it): all 5 `body()` variants, each with reset off and with reset on under
  each of the 3 handling choices; for each, every prediction option locked in, every cycle of the waveform selected,
  then the prediction re-armed through the checkbox; then "Reveal without predicting": **2,242 steps, 0 differences.**
- Scripted, debug: every suspect line, the hint ladder to its end, every fix after every suspect: **40 steps, 0
  differences.**
- Seeded random walks: 8 per mode, 150 actions each over every enabled control (clicks, Enter, Space, arrow keys):
  **2,400 steps, 549 distinct states, 0 differences.**
- The check catches a change (one word altered in a snapshot is reported).
- Run again after the last edit (the caption padding): same counts, 0 differences.

Unit tests: `tests/components/MultiAgentCoordinationVisualizer.test.tsx`, `tests/lib/block-diagram-overlap.test.ts` and
`tests/components/a11y-phase0.test.tsx`: 38 of 38 pass, unchanged. `eslint --max-warnings 0` on the component and both
test files: clean. `npx tsc --noEmit -p .`: 0 errors.

### Heights

Reserved: explore 1016 / 1060 / 1119 / 1647, debug 889 / 889 / 905 / 1313 (desktop / mid / tablet / phone). Measured
with `scripts/figure-capture.cjs` (`--states all --max-states 20`, 390 and 1440, both themes) for all three embeds;
every AFTER height equals its BEFORE (68 of 68 captures).

| Embed, state | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| @437 and @375 default | 1647 | 1647 | 1016 | 1016 |
| @437 and @375 assumptions open, "cfg then data", option picked | 2047 | 2047 | 1208 | 1208 |
| @437 and @375 "Lock in prediction" (revealed, pass) | 3215 | 3215 | 2049 | 2049 |
| @795 default | 1313 | 1313 | 889 | 889 |
| @795 assumptions open | 1713 | 1713 | 1081 | 1081 |
| @795 suspect `cfg_done.trigger()` / `wait_on` / `irq_seq` / `join` | 1761 / 1825 / 1781 / 1993 | same | 1109 / 1129 / 1129 / 1211 | same |
| @795 "Change join to join_any" | 2139 | 2139 | 1317 | 1317 |

Revealed failing scenarios (scratch Playwright, after only, both themes equal): `fork cfg | data join` 3340 / 2169,
`wait for irq with a sequence` 3528 / 2097, reset with flush scoreboard 3640 / 2217 (390 / 1440); `fork + background irq,
join` 3466 at 390 and 2507 at 1440 light. The 1440 dark run of that last scenario recorded 1877 because the variant click
did not land (the image shows `cfg, then data`); a script fault, not a height. No class that sets a vertical size
changed, so no operated state grew.

### Gate result per embed

Unmodified runs after the last edit to the component:

- **MultiAgentCoordinationVisualizer@437:** PASS, every required gate (G2 0 differences, G5 min texts 6.11:1 and marks
  4.26:1, G6, G7, G11 to G17). No REVIEW line.
- **MultiAgentCoordinationVisualizer@795:** PASS, same gates (G5 min texts 5.68:1, marks 6.14:1). G14 REVIEW: "No drawing
  isolated in the default state or after the first reveal" (1440 dark and light), accepted under S1.
- **MultiAgentCoordinationVisualizer@375:** PASS, same gates (G5 min texts 6.11:1, marks 4.26:1). No REVIEW line.
- All three runs print many `KIT NOTE` lines, all in kit parts: G5 (`BlockDiagram` container outlines
  `stroke-fig-amber/40`, edge polylines, `CycleWaveform` grid `stroke-border/70` and edge guides
  `stroke-muted-foreground/25`, the run-over band `stroke-fig-rose/40`), G6 (the topology's labels at 6.75 to 8.6 px at
  390 and the waveform's labels at 10 to 10.5 px at 390), G12 (edge labels and waveform bus labels crossing marks).

### Evidence

`test-results/design-previews/batch-8/MultiAgentCoordinationVisualizer/after/` (not committed): one folder per lesson
(all states, sheets, before | after compare sheets) and `operated/` (the four revealed scenarios, `heights.json`).
Looked at: the @437 light compare sheet (390 and 1440), 1440 dark revealed (pass), the @795 light compare sheet, the
@795 1440 states sheet with "Change join to join_any" (both themes), and the operated images `fork cfg | data join` 390
dark, `fork + background irq, join` 1440 light and 1440 dark, reset with flush 1440 light.

### Decisions a reviewer may overturn

- **Explore focal part is `v_sqr`** in both lessons. A-UVM-9 is about reset handling; a reviewer may prefer the items
  table or the verdict there, but the embed has the same props as @437, so it would need a prop.
- **Debug focal part is the failing log**, not the culprit `join` line, so the drawing does not answer step 1. The ring
  sits 5 px outside the log, in the frame's padding (not a tray reaching past the column; S13 is about trays).
- **The focal ring is `border-fig-generic` 2.5 px**, as in `TelemetryEventBusVisualizer` and `ConfigDbExplorer`, not
  the foreground: the gate only measures `border-fig-*` marks. On `v_sqr` the kit draws its own ring.
- **Failing fixes (`join_any`, `join_none`) are rose** where they were amber: the run fails (count check, MISSING). Amber
  means testbench.
- **The cycle readout is neutral**; it was cyan, which means active, and a readout is not in a state.
- **Suspect buttons use the code screen's inks** (`code-foreground`, `code-muted`) rather than primary: they sit on the
  dark code screen in both themes, where the primary tint does not hold.

### Kit requests

- `PredictionPrompt` still paints its card, verdict and "Correct" line with literal amber and emerald (same request as
  batch 1).
- `BlockDiagram` at 390: labels at 6.75 to 8.6 px (G6 KIT NOTE) and edge labels crossing edges (G12 KIT NOTE).
- `CycleWaveform`: grid lines at 1.1 to 1.2:1 and edge guides at 1.4 to 1.6:1 (G5 KIT NOTE); bus labels crossing marks.

### Unresolved

- The capture tool does not reach the failing explore scenarios; they were captured AFTER only, with a scratch
  Playwright script, so there is no BEFORE image of them. Their heights cannot differ: no vertical size class changed.
- At 1440 the topology drawing is cut at its right edge inside its scroller (irq_agt), in BEFORE and AFTER alike: kit
  layout, recorded under S17.
- `npx tsc --noEmit -p .` was run twice in one command (once filtered for my files, once for the error count), not once.

### Closing stage

Commit `3ef09ac05`. File: `src/components/visuals/MultiAgentCoordinationVisualizer.tsx` (only this file). Rulings
V2, V6, V7 and V8 of `cloud/batch-8.md`, and the missing capture of finding 11.

#### Per item

- **V2 (suspect buttons, focus ring).** The selected suspect button is now `border-primary` (was
  `border-code-foreground`); its fill, text and the `aria-pressed` state are unchanged, the resting buttons keep
  `border-code-muted text-code-muted`. The keyboard focus ring is `ring-code-foreground` (was `ring-ring`). Size classes
  (`min-h-7`, padding, border width) unchanged. Looked at: 1440 light keyboard focus on an unselected button and on the
  selected `join` button (the focus ring is a light ring on the dark screen in both), the selected button at 390 light
  and 1440 dark (blue rim). In light the primary rim on the code screen is faint (primary is 200 88% 31%, about 3.1:1 on
  the code surface by my calculation, not measured); the word "suspected" and the fill also mark it.
- **V6 ("run phase over" band in a passing run).** Changed nothing. The kit's `CycleHighlight` tones are `attempt`
  (cyan), `fail` (rose), `pass` (emerald) and `info` (blue); none is neutral, and info blue is not a figure state hue
  (S10). Kit request: a neutral tone for `CycleWaveform` highlights, so a band that only marks where the run phase ended
  can rest neutral in a run that passes.
- **V7 (focal node in the passive irq variant).** Changed nothing. `BlockDiagram`'s `focusId` takes only a leaf part
  (`focalId` ignores a container), and `irq_agt` is a container; the only leaf inside the passive `irq_agt` is `mon`,
  which the answer is not about. So the component cannot name `irq_agt` as the focal part through the kit's existing
  props; `v_sqr` stays the focal part in every variant. The cut at the scroller's right edge is S17.
- **V8 (debug ring inset).** The focal ring span is now `inset-0 rounded-xl` on the failing log's own edge (was
  `-inset-[5px] rounded-[17px]`), so it lines up with the "Assumptions and limits" box and the code screen below; its
  glow is smaller (`0 0 10px -3px`, was `0 0 16px -2px`) and is not clipped at 390. Inset, the ring lies on the dark
  code screen, where `border-fig-generic` measured 2.81:1 in light (G5 and G17 failed on the first gate run). Writing
  `border-code-muted` made the ring unmeasurable (G17 "focal part has no measurable outline", the gate measures only
  `border-fig-*`). The ring therefore keeps `border-fig-generic` (V5) and sets `--muted-foreground` to `--code-muted` on
  the span alone, so fig-generic reads in the code screen's ink: G5 marks min 8.57:1, G17 0 findings. This changes the
  ring's light-theme colour from the page's muted grey to the code screen's muted grey (in dark the two are the same
  value); a reviewer may overturn it.
- **Finding 11 (missing capture).** Captured "fork + background irq, join" revealed and "wait for irq with a sequence"
  (passive irq) revealed at 390 and 1440, both themes, with a scratch Playwright script; looked at both at 1440 dark.
  In these element screenshots the site's sticky header and the "On this page" bar sit over part of the tall frame (a
  screenshot artefact of a frame taller than the viewport, not the layout).

Words and behaviour: the batch's jsdom proof (`test-results/proof-mac/`, base file against the new file, not
committed) after the V2 and V8 edits: explore 2,242 steps, all 2,282 scripted steps, random walks 2,400 steps (549
states): 0 differences. The last edit (the ring's colour variable) changed one class string only and was not re-proved.

Unit tests `tests/components/MultiAgentCoordinationVisualizer.test.tsx`, `tests/lib/block-diagram-overlap.test.ts`,
`tests/components/a11y-phase0.test.tsx`: 38 of 38 after the first edit and on the final file; one run on the final
file, made while a gate run was using the machine, reported 1 failed of 38 and I did not keep its output; the next two
runs passed 38 of 38. `eslint --max-warnings 0` on the component and its test: clean. `npx tsc --noEmit -p .`: 0 errors.

#### Heights

Default state, measured by `scripts/figure-capture.cjs` after the edits (both themes equal):

| Embed | Reserved 390 / 1440 | 390 | 1440 |
| --- | --- | --- | --- |
| @437 (explore) | 1647 / 1016 | 1647 | 1016 |
| @375 (explore, same props as @437) | 1647 / 1016 | not captured separately | not captured separately |
| @795 (debug), final file | 1313 / 889 | 1313 | 889 |

@375 renders the same component with the same props as @437; its gate run (G2, G15 to G17 on its default state) passed.
Operated states equal the batch's: @795 suspects 1761 / 1825 / 1781 / 1993 and "join_any" 2139 at 390, 1109 / 1129 /
1129 / 1211 and 1317 at 1440; @437 revealed pass 3215 / 2049; "fork + background irq, join" revealed 3466 / 2507 and
passive irq revealed 3528 / 2097 (390 / 1440, both themes).

#### Gate result per embed

Unmodified runs after the last edit:

- **MultiAgentCoordinationVisualizer@437:** PASS, every required gate (G2 0, G5 12 texts min 6.11:1, 8 marks min
  4.26:1, G6, G7, G11 to G17 0).
- **MultiAgentCoordinationVisualizer@795:** PASS, every required gate (G2 0, G5 4 texts min 16.72:1, 4 marks min
  8.57:1, G17 0). G14 REVIEW "No drawing isolated in the default state or after the first reveal" at 1440 dark and
  light, accepted under S1.
- **MultiAgentCoordinationVisualizer@375:** PASS, every required gate (same figures as @437).
- KIT NOTE lines as in the batch (kit `BlockDiagram` and `CycleWaveform`).

#### Looked at

`test-results/design-previews/batch-8/MultiAgentCoordinationVisualizer/close/` (not committed): `A-UVM-8/` and
`A-UVM-8-1440-light/` (all states, both embeds, 390 and 1440, both themes), `A-UVM-8-debug-final/` (@795 after the
last edit), `operated/` (debug focus and selection states, the two revealed failing scenarios, `heights.json`). Looked
at: @795 390 light with `join` selected, @795 1440 dark with `join` selected, @795 1440 light default, focus crops at
1440 light, the log ring after the last edit at 1440 light, 1440 dark and 390 light, the 390 dark ring before the
colour change, and the two revealed scenarios at 1440 dark.

#### Kit requests added

- `CycleWaveform`: a neutral highlight tone (V6).
- `BlockDiagram`: a way to name a container as the focal part, or a focal ring on a container (V7).
