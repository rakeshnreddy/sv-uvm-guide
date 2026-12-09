## ClockingBlockSkewVisualizer

Commit `8e49da30`. File: `src/components/visuals/ClockingBlockSkewVisualizer.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `T1_Foundational/F4C_Clocking_Blocks/index.mdx` | line 570, no props | `PASS — every required gate passed` |
| `T2_Intermediate/I-SV-3A_Functional_Coverage_Fundamentals/coverage-options.mdx` | line 66, no props | `PASS — every required gate passed` |

Each line comes from an unmodified `--only` run taken after the last edit. G5 minimums: text 5.51:1 and 5.68:1, marks
3.97:1 and 3.98:1. G6: no phone text under 11 px. G2: 0 differences. G7, G11 to G17: 0 findings.

One fix round was needed. The first F4C run (before the last edit) failed two gates:
- G6: the timeline text measured 10.9992 px. Layout rounds the drawing's height down to 1/64 px, which put the
  scale just under 1. The height is now rounded up to the next 1/64 px.
- G5: four kinds of mark were under the floor:
  - the `X` label on the rose hatch (2.83:1 dark, 3.32:1 light): it now sits on a small card chip;
  - the dashed edge guides (`muted-foreground/25`, 1.46 to 1.59:1): they are decoration, as in the kit's timing
    figures, so they are now `fig-fx`;
  - the dashed sample drop lines at 60% violet (2.71 to 2.80:1): they are now full violet;
  - the drive box's border at 50% amber (1.92 to 2.79:1): it is now full amber. The rose compile-error box
    border was raised to full rose in the same edit. That box is not in any captured state, so no gate measured it.

### Idea and focal part

The visual is a timing experiment. The learner sets the input skew, the output skew and the DUT's output timing,
then predicts what `cb.dout` reads after `@(cb)` at edge 3. After the reveal it shows the `cb.dout` row, a table
of three reading styles per edge, and how the drive lands.

- F4C (line 570). From the words: "▼ marks each photo, ◆ marks where a drive lands … Predict what `cb.dout` returns
  at edge 3." The explanation that follows says the photo "shows the value from before the edge". The point is
  where the photo is taken relative to the change of `dout`. Focal part: the ▼ sample of the question edge, with
  its drop line into the `dout` row (`data-fig-focus="question-sample"`).
- I-SV-3A coverage-options (line 66). From the words: "predict the value `x = cb.dout;` reads after `@(cb)`, then
  reveal the answer and its table. Notice which of the three reading styles the table marks as a race." The
  prediction is the same one, so the focal part is the same: the question edge's sample. The table that this
  lesson points to keeps its emphasis: the question row is tinted with the cyan fill, and every race cell is in
  rose text with its ⚠.

The component has no prop, so one focal part serves both embeds (see Decisions).

### What changed and why

- **Frame.** `VisualFrame` takes `fig-panel`.
- **Timeline stage.** The timeline's `<figure>` is the stage: a `fig-stage` well with a hairline and inset depth.
  Inside the drawing:
  - the traces sit on a waveform screen (`fig-well`);
  - the signal names sit on a faint label column, with hairline rules between rows (the kit's `CycleWaveform` look).
- **The timeline fits its column.** This is the main layout change. Before, the SVG had `min-w-[520px]`, but its
  column is about 313 px wide at 390 and about 350 px at 1440 (code and timeline sit side by side). So the drawing
  scrolled sideways at every width. Edge 3, the edge the question asks about, sat on the right border at 1440 and
  out of view at 390, and edge 4 was out of view at every width. Its text was 7.8 to 9.6 px.
  - Now the drawing is 305 units wide and drawn at exactly 1 unit = 1 CSS px, so all four edges show at both widths.
  - Every text in it is 11 px. The value labels were 10.5 units, the sample and axis labels 9 and 9.5 units, all
    shown at 0.87.
  - The vertical sizes are the old ones times 520/598, so the drawing's rendered height did not change in any
    state.
  - The horizontal scale went from 13 to 6.075 units per ns. Each value label now moves past any edge guide or drop
    line that would run through it. A segment shows its value under the same rule as before (more than 14 old
    units wide), so no label appears or disappears.
- **Colour, kit meanings.**
  - `clk` is the secondary neutral at 80%, 1.5 px; it was slate-400.
  - `dout` and `din` are indigo bus objects (multi-bit values): the soft fill, the outline, the indigo body
    gradient at rest and the lit rim. Their values are in indigo text.
  - `cb.dout` stays the sky info band (`fill-fig-info-fill stroke-info`), as before. The reveal box that names its
    value is also info (`border-info/60 bg-fig-info-fill`). It was sky-500.
  - X is the rose hatch, from tokens.
  - Markers use the kit tones: ▼ sample violet, ◆ drive amber, ✓ capture emerald.
  - The question edge is the cyan stroke (the kit cursor), and its axis label is in cyan text.
- **Focal part.** The question edge's ▼ takes a soft violet glow. Its drop line is solid at 1.5 px, over a violet
  trace band, and its sample label is violet and semibold. The other three samples keep the violet glyph with a
  dashed 1 px drop line. One `data-fig-focus` is declared in every state.
- **HTML parts, by meaning.**
  - The compile-error alert is a rose object (error).
  - The drive box is an amber object (testbench drive): the amber soft fill, a full amber border, the rim and the
    shadow.
  - The comparison table's question row is `bg-fig-cyan-fill`, and its race cells are `text-fig-rose-text`.
  - The "no drive" line is in rose text.
  - The advanced panel is neutral glass.
  - The checkbox accent is `accent-fig-amber`.
  - No literal colour classes are left.
- **Not changed.** The kit parts inside (`CodeTrace`, `PredictionPrompt`, `SegmentedControl`, `FidelityBadge`), the
  code screen, every word, `aria-*` value, role, title and test id, the DOM order, and all behaviour. Each added
  SVG element carries no text and no ARIA attribute.

### Proof that words and behaviour did not change

In jsdom, the base file (`git show 42ed5f9d…:src/components/visuals/ClockingBlockSkewVisualizer.tsx`, a scratch
copy) and the new file were rendered side by side.

- **What was compared at each state:** every `aria-*` value, role, title, test id, input value and checked state,
  and all text, in document order.
- **The scripted walk:** every combination of input skew (5), output skew (4), DUT timing (6), drive form (3),
  default clocking on or off, and the advanced panel open or closed. Each combination ends in one of five ways:
  untouched, "Reveal without predicting", or a lock-in of each of the three options. The open "Assumptions and
  limits" disclosure is in the walk too.
- **Result:** 6,723 states, 0 differences, on the committed file.
- **Check of the check:** a copy with one word changed ("edge" to "edges" in the axis) gave 336 differences in 336
  states.

The scripts are scratch files and are not committed.

### Heights

Before and after, measured on the AFTER and BEFORE captures (36 each per embed: 9 states, 390 and 1440, both
themes). The figures are identical for both embeds and both themes, and after equals before in all 72 captures.

| State | 390 before / after | 1440 before / after |
|---|---|---|
| default (reserved: mobile 1907, desktop 1242) | 1907 / 1907 | 1242 / 1242 |
| assumptions open; input, output, DUT picks; advanced hidden again; option picked | 2147 / 2147 | 1370 / 1370 |
| advanced open | 2321 / 2321 | 1492 / 1492 |
| prediction locked in (revealed) | 3301 / 3301 | 1999 / 1999 |

No operated state grew. 768 and 1280 were not captured in this job (the task asked for 390 and 1440). The
timeline's rendered height does not depend on width any more, because it is drawn at a fixed scale. The code
column next to it still reflows with the width.

### Gate result per embed

- F4C line 570: `PASS — every required gate passed`.
- I-SV-3A coverage-options line 66: `PASS — every required gate passed`.

### Test expectations changed

None. `tests/components/ClockingBlockSkewVisualizer.test.tsx`: 8 of 8 pass. `eslint` is clean on the component and
its test. `npx tsc --noEmit -p .`: 0 errors.

### Decisions a reviewer may overturn

- **One focal part for both embeds.** It is the question edge's sample. I-SV-3A's words point more at the
  comparison table, but the component takes no prop, and adding one would mean a lesson edit. The table keeps its
  cyan question row and rose race cells.
- **`cb.dout` stays sky (info).** It was sky before, and the reveal box shares the hue. It is a multi-bit value, so
  indigo could be argued; info keeps it apart from `dout`, which the lesson compares it with.
- **The timeline is drawn at a fixed scale (1 unit = 1 px), centred in its stage.** At 1440 that leaves about
  40 px of empty stage to the right of the drawing. Filling the width would change the box's height with the
  width.
- **The edge guides are `fig-fx` decoration**, as the kit's timing figures treat them, so forced colours drop
  them. The question edge's cyan line is not `fig-fx`.
- **The `X` label sits on a card chip inside the hatch.** Before, it was foreground text directly on the stripes
  (2.83:1).

### Unresolved

- **Positions of value labels in non-captured states.** The gate and the captures cover only the nine states the
  capture tool walks. In those, value labels avoid the guides and drop lines. In other combinations (for example a
  `#4ns` input skew with a +4 ns path), a label moves past the line that would cross it. If no gap fits inside its
  segment, it falls back to the old position (6 units in). No browser check covered those combinations, and the
  jsdom walk checks words, not geometry.
- **768 and 1280 were not captured.**
- **Commit attribution.** The component commit carries the attribution line the task gave (`Claude Fable 5.2`).
  This job ran on Opus 5.5.
