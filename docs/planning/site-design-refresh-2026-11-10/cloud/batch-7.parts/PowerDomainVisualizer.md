## PowerDomainVisualizer

Commit `4e279d72`. File: `src/components/curriculum/interactives/visuals/PowerDomainVisualizer.tsx`. Base commit for
every gate run: `ed12fb1925789a24524105cd382ce24e9d9eb744`. No other source file, test, lesson, kit, gate, exceptions or
baseline file was edited. The kit parts it uses (`VisualFrame`, `SegmentedControl`, `PredictionPrompt`,
`PlaybackControls`, `CodeTrace`, `ValueChip`, `CycleWaveform`) keep their own look.

### Idea and focal part

- **I-SV-8 @302.** The words before the embed: "before you press play, write down the first step at which the
  always-on side (`top_out`) shows X". The debrief names that step for each preset.
- **E-PWR-1 @169.** "At which step does PD_TOP first see X, and does `ctx` come back as 8'hA5 at the end?"
- Idea (both): the order of the PMU actions decides whether X ever crosses into the always-on domain. The part that
  carries the point is the value PD_TOP receives, `top_cpu_out`, in the schematic. That value cell is the focal part
  in both embeds. Before the reveal no drawing is shown, so the default state has no focal declaration.

### What changed

Every colour is now a figure token, a protected role or state hue, or a site token. The base had 38 literal colour
matches and no figure tokens; the file now has 0 literal palette classes and no `rgba()` (G7: 0 new literal paints).

- **Panel.** `VisualFrame` gets `fig-panel` (the tier field). No size change.
- **The schematic, recomposed.** Before, it was 360 x 210 units with text at 8.5 to 12 units, which came out at about
  7 to 8 px at 390 and about 8 to 11 px at 1440. Now it is 300 x 336 units, stacked in the order the value flows: the
  switch, PD_CPU, the isolation cell, then PD_TOP. Its smallest text is 11.5 units (G6: 0 phone samples under 11 px).
  Every `<text>` keeps its words, its order in the DOM and its condition. The `role="img"` and its `aria-label` are
  the same. It sits on an opaque screen (`bg-card`, `border-border`, rounded), so the amber prediction card does not
  show through it (S7).
  - The two domains are recessed wells (`fig-well stroke-fig-generic`). Before, PD_TOP was emerald and PD_CPU sky.
    Neither colour has a protected meaning for "always on" or "switchable", so both domains are now neutral. PD_CPU
    keeps its dash while its supply is off.
  - The **focal part**, the `top_cpu_out` cell, is drawn at full strength in the indigo body (a multi-bit value) with a
    2.5 px outline. It is raised (offset 7) with an indigo glow, and it carries a 2 px foreground ring
    (`data-fig-focus="top-cpu-out"` on that ring's `<rect>`). The ring takes no layout. When the cell is X, the rose
    hatch covers its body, and its outline and glow turn rose (error). The ring stays the same.
  - `ctx`, `scratch` and the retention element `RET (VDD_LV)` are design registers. They are violet at rest (40%),
    with the lit rim and a soft shadow. Before, `ctx` and `scratch` were violet and `RET` was emerald. An X value is
    the rose hatch (`fill-fig-rose-fill` and `stroke-fig-rose`; before, these were literal `rgba()`) with a rose
    outline.
  - The isolation cell is cyan (active) at full strength while it clamps. While it passes, it is neutral glass.
    Before, it was amber.
  - The boundary wires are indigo data lines with a lit trace band, and rose where the value is X. Before, they were
    cyan. The switch's stub is cyan when closed (`pwr_en=1`) and dashed slate when open.
  - "◆ save" and "◆ restore" are badge text in `fill-fig-amber-text`. "✕ X reached PD_TOP" is `fill-fig-rose-text`.
- **Outcome line.** It is opaque and at rest: emerald for the clean outcome (ok) and rose otherwise (error, S10). Its
  text and glyph are the foreground colour (S15). Before, the text was emerald or rose on the bare card.
- **Narration (What and Why) and the assertion list.** Both are opaque neutral glass readouts with the lit rim and a
  soft shadow. Before, they were translucent (`bg-background/50`) or bare. A failing assertion takes
  `text-fig-rose-text`.
- **Sequence chips.** Opaque neutral glass. Before, they were translucent.
- **Build-your-own buttons.** Unchanged. They keep the site's secondary look and `min-h-10` (S2).
- No word, aria value, role, title, test id, form value or behaviour changed. The elements added are all `aria-hidden`
  paint: gradients, filters, shadow and glow groups, body and rim rects, and the focal ring.

### Proof (words and behaviour)

The proof ran in jsdom, with a scratch vitest config and test in the git-ignored `test-results/proof-pdv/` (not
committed). It rendered the base file (`git show ed12fb19:…`) and the new file side by side, each in its own `<form>`.
Eight seeded walks of 150 actions each ran over the enabled controls: clicks, ArrowRight and End keys, select changes
and range changes. Fake timers advanced 1.2 s after every action. After every action the two trees were compared on
every element's own text, every aria-*, role, title, test id, id, for, type, name, value, href, disabled and tabindex
attribute (React ids normalised), every input's value and checked state, every button's disabled state, and the whole
text. Elements inside `.fig-fx` and the focal ring were left out, and so were paint-server ids in `<defs>`.

- **1,200 steps, 219 distinct states, 0 differences.**
- The check catches a change: with "always on (VDD)" changed to "always-on (VDD)" in the base copy, it reported 966
  differences.

Unit tests: `tests/components/visuals/PowerDomainVisualizer.test.tsx`, 5 of 5 pass, and no expectation changed.
`eslint --max-warnings 0` on the file: clean. `npx tsc --noEmit -p .`: clean.

### Heights

Heights were measured with `scripts/figure-capture.cjs` (CSS px). The reserved height is 1109 at 390 and 712 at 1440.
The numbers are the same for both embeds and both themes.

| State | 390 before | 390 after | 1440 before | 1440 after |
|---|---|---|---|---|
| default | 1109 | 1109 | 712 | 712 |
| assumptions open / preset chosen / option picked | 1489 | 1489 | 900 | 900 |
| locked in (step 0) | 4597 | 4760 | 3261 | 3261 |
| later steps (tallest captured) | 4623 | 4786 | 3261 | 3261 |

- At 390, the operated states grow by 163 px. The cause is the recomposed schematic, which was resized so that its
  text, under 11 px before, became legible.
- At 1440 nothing grows, because the UPF trace in the right-hand column sets the row height.
- Build-your-own, captured by a scratch script: 4297.6 at 390 and 3025 at 1440, with no base measurement of that
  state.

### Evidence

All evidence is in `test-results/design-previews/batch-7/PowerDomainVisualizer/` (not committed):

- `after/<lesson>/` holds 390 and 1440 in both themes: the default state, then the states the tool reaches (the
  prediction picks, lock in, play, pause, next step, the speeds). Each lesson has a `compare--…--{dark,light}.png`
  sheet against `before/`.
- `after/operated/` holds scratch Playwright captures:
  - "Power off before isolation" at step 2, which shows X reaching PD_TOP with the focal cell hatched rose.
  - Build-your-own after "+ Power off", in all four views.

I looked at the compare sheets, the 1440 dark and light operated states, the 390 dark and light schematic and
readouts, the four X-state schematics and the 1440 light Build-your-own state.

### Gates

These are unmodified runs after the last edit, with `--base ed12fb1925789a24524105cd382ce24e9d9eb744`.

- **I-SV-8 @302** (`--only PowerDomainVisualizer@302`):
  - G2, G5 (min 6.01:1 text, 4.02:1 marks), G6 (0 phone samples under 11 px), G7, G11, G12, G13, G15, G16 and G17
    pass.
  - G14 fails on "first drawing pixels 0.00% changed" at 1440 in dark and light.
- **E-PWR-1 @169** (`--only PowerDomainVisualizer@169`): the same result. Every gate passes except G14, with the same
  two "first drawing pixels 0.00%" findings.
- **Why G14 fails.** No drawing shows before the reveal, so the gate takes its art after the reveal. A scratch check
  found two parts there: this schematic (not kit) and the kit `CycleWaveform` (`data-figure-kit`). The gate scores the
  smallest change over any pair of parts. The kit waveform is unchanged, so the score is 0.00%. This is S1 (the drawing
  is the diagram kit's `CycleWaveform`), and I did not chase it.

### Decisions a reviewer may want to overturn

- **The schematic was recomposed** from side by side to a vertical stack, 300 units wide. This is the only way the
  text reaches 11 px at 390 without a sideways scroll. It costs 163 px in the operated states at 390.
- **The domains are neutral wells.** PD_TOP was emerald and PD_CPU sky, and neither hue means "always on" or
  "switchable".
- **The isolation cell is cyan (active) while it clamps.** It was amber, which means Z or testbench.
- **`RET` is violet (a design register on the always-on supply).** It was emerald. "Retention register" is the case
  DESIGN.md section 13 names as design.
- **The boundary wires are indigo (multi-bit data).** They were cyan, which means logic 1.
- **The focal ring is the foreground colour** (S11). The cell inside it keeps indigo, or rose when it is X.

### Unresolved

- G14 "first drawing pixels 0.00%" on both embeds, accepted under S1 (the kit `CycleWaveform`).
- The capture tool's walk never selects a preset where X reaches PD_TOP. I checked that state with a scratch script
  instead ("Power off before isolation", step 2). The same script's first attempt to pick "Release isolation before
  restore" did not take: the capture shows the default preset. I did not retry it.
- The amber prediction card, the Predict chip and the playback controls are kit parts and keep their look.

### Closing stage

Commit `78b9cd5a`, only `src/components/curriculum/interactives/visuals/PowerDomainVisualizer.tsx`. Rulings applied: D7
(rest in full, ring strongest, the 390 operated height); D1 (G14 recorded, not chased).

- **Resting parts rest in full, border included (S3, review 14).** `ctx`, `scratch` (while not X) and `RET` keep violet
  only in their 40% body; their outline is now the neutral part edge (`stroke-fig-generic`), not full violet. A 40%
  violet outline was tried first: G5 measured it at 1.90:1 (12 marks under 3:1), so the neutral edge was used. Only the
  focal cell and parts in a state (X rose, ISO cyan while it clamps) keep a hue outline.
- **The ring is the strongest outline (S11, review 28).** The focal ring is now 3 units in the foreground colour and
  the `top_cpu_out` cell's own outline 2 units (was ring 2, cell 2.5).
- **No role tint under the X hatch (review 29).** An X part (`ctx`, `scratch`, the focal cell) now has the rose hatch
  over neutral glass (the quiet gradient), not over its violet or indigo body.
- **The 390 operated-state height (D7).** Cause: the batch's recomposed schematic (viewBox 300 x 336, stacked) was
  taller than the base's (360 x 210); measured on the live site the base schematic renders 300 x 175 at 390. The
  restyle caused it, so the schematic was recomposed again at 300 x 176: the switch and PD_CPU (ctx, scratch, RET) on
  top, then the isolation cell and PD_TOP side by side, the value flowing down out of ctx and across into PD_TOP. Text
  stays 11.5 units (G6: 0 phone samples under 11 px). Every `<text>` keeps its words, condition and DOM order.
  Review 27 (tablet height) goes with it: the drawing keeps the base's proportion.
- **Focal ring clears its neighbours (S16).** Ring outer edge about 6 units from the PD_TOP well, 8 from
  `top_cpu_out` below and from "✕ X reached PD_TOP"; checked on the captures.

Proof: the earlier jsdom walk (scratch, not committed) with the batch-head file (`git show HEAD:`, `cbe555ac`) as base:
1,200 steps, 219 distinct states, 0 differences; the planted change ("always-on (VDD)") gave 966.

Heights (scratch Playwright, same script on the live base site and on the worktree, frame height in CSS px; both
embeds and both themes give the same numbers):

| State | 390 base | 390 after | 1440 base | 1440 after |
|---|---|---|---|---|
| default (reserved 1109 / 712) | 1109 | 1109 | 712 | 712 |
| clean preset, locked in, step 0 | 4109.3 | 4112.3 | 3025 | 3025 |
| clean preset, step 2 (save) | 4109.3 | 4112.3 | 3025 | 3025 |
| clean preset, last step | 4083.9 | 4086.9 | 3025 | 3025 |
| power off before isolation, step 2 | 4205.2 | 4208.2 | 3045 | 3045 |
| schematic | 300 x 175 | 300 x 176 | 350 x 204.2 | 348 x 204.2 |

At 390 every operated state is now +3 px over the base (was +163): 1 px of drawing and the 2 px border of the opaque
screen the batch added.

Gates, unmodified runs after the last edit, `--base ed12fb1925789a24524105cd382ce24e9d9eb744`:

- `I-SV-8 index.mdx --only PowerDomainVisualizer@302`: `FAIL — 1 of 11 gates failed`: G14 "first drawing pixels 0.00%"
  at 1440 (the kit `CycleWaveform`, ruled D1). G5 200 texts min 6.01:1, 108 marks min 4.02:1, 0 below floor; G6, G12
  and G17 pass. Kit notes as before (G5 `CycleWaveform` grid lines, `stroke-border/70`).
- `E-PWR-1 index.mdx --only PowerDomainVisualizer@169`: the same result and figures.

Looked at (in `test-results/design-previews/batch-7/PowerDomainVisualizer/close/`, not committed; base images in
`close/base/`): the schematic at 390 dark and light with X reaching PD_TOP, 390 light at the save step, 1440 dark at the
last step, and the whole frame at 390 dark at step 0. Unit tests `tests/components/visuals/PowerDomainVisualizer.test.tsx`
pass (with the RAL and a11y tests, 43 of 43); eslint clean; `npx tsc --noEmit -p .` rc 0.

Left (later pass, per D7): the very short switch stub between its label and PD_CPU (6 units; the open dash shows as a
dot); "◆ save / restore" amber (13); the 900 px of bare panel under the schematic at 1440 (16, base layout).
