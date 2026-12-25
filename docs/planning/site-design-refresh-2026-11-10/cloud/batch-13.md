# Figures batch 13: `TASKS.md` row 18, the follow-ups (2026-12-24)

Branch `figures/batch-13`, cut from `4fe22bf15` (the integration branch; the live site serves the same lessons and
components). No drawing stage: the batch works the small items that the reviews of batches 11 and 12 left open. The
lists it starts from are `cloud/batch-12.md` ("Lead's rulings after the closing stage") and `cloud/batch-11.md`
("Lead's rulings after the closing review", "Lead's gate runs").

## The recap sweep

`scripts/recap-text-sweep.cjs` (no agent) opens every lesson with a recap card and reads the rendered size of the
picture's text at 1280, in the narrowest two-column cell, and at every 20 px from 480 to 1440. Run against the live site
on 2026-12-24: `reports/recap-text-sweep-2026-12-24.md` (the list) and `.json` (every measurement).

- 109 lessons, 130 recap cards, 122 with text in the picture. **68 cards have text under 11 px** (the source estimate
  in batch 11 said about 40).
- **40 hand-drawn pictures.** 38 fail only in the narrow two-column cell: the card is two columns from a viewport of
  594 px, where the picture cell is 280 px (the picture 240), and their text is 9.5 to 10.9 px there; at 1280 the cell
  is 319 px and they hold 11 px. Two fail at 1280 too: I-SV-3B closure-workflow (10.64 px) and I-SV-4A
  immediate-vs-concurrent (10.89 px).
- **28 kit-drawn pictures** (25 `BlockDiagram`, 1 `SequenceDiagram`, 2 timing diagrams). The block and sequence
  diagrams hold 11 px below a 640 px viewport, where the kit's phone floor makes the drawing scroll, and fall to 6.2
  to 9.5 px at 1280, where the kit scales the drawing into the 279 px picture. The two timing diagrams draw 10 px text
  at every width.
- How the cell changes with the viewport (one lesson probed every 10 px): one column to 593; two columns from 594
  (cell 280), 640 (295, the page padding changes), 1024 (351, the sidebar appears), 1280 (319, the second sidebar
  appears); 431 from about 1510 up.

## Triage

| Group | Items | Where it is fixed |
|---|---|---|
| Component | The recap card's two-column minimum (38 hand-drawn pictures at once); `UvmPhasingDiagram` (C5, C6); `RegionStrip` in `TestbenchDriveComparison` (C7); `AxiIdOrderingVisualizer` (C8); `ConstraintSolverHeatmapVisualizer` (C9); `ProtocolWaveform` at 390 and the WaveDrom skin's class rules (C11, C12, the G5 lines); `InteractiveCode` minimap at 390 (C13); the `ClockingBlockSkewVisualizer` result note (S10); the React warning in `AxiMemoryMathVisualizer`'s frame | this batch, one job per component |
| Lesson file | Three recap pictures that need their own text raised (closure-workflow, immediate-vs-concurrent, advanced-constraints); the two `LogicStateDiagram` focal declarations in the F2C flow-control record | this batch |
| Gate change | G14 without the pixel-change floor where the base is already new look (S19); the recap check also in the narrowest two-column cell; G1 reading the three Axi components as old (their panel sits inside a bare wrapper); a test for words moved into an aria-hidden svg | this batch, one job after the others |
| Looked at, no edit planned | Components with a variant prop: one embed of each variant looked at (a list; an old-look variant is reported, not redrawn here) | this batch, one read-only job |
| Kit request | The 28 kit-drawn recap pictures (the phone floor goes by the viewport, not by the frame's own width; timing diagram text at 10 px); and the requests already listed in `REVIEW-QUEUE.md` | left as requests |
| Recorded, not worked | C10 (S17); the `FsmEdgeStepper` prediction button as the kit part (a tidy-up, not a fault); a gate that measures a very long page in parts | reason given at the end |

## Planned cost (stated before any worker started)

All workers Opus, two at a time, in one workflow with a ceiling of 3.2M tokens. Scripts do the sweep, the gate bases,
the captures for the lead's review and the full-lesson gates.

| Group | Jobs | Planned tokens |
|---|---|---|
| Lesson files (recap card and three pictures; F2C record) | 2 | 0.35M |
| Components | 8 | 1.35M |
| Variant list | 1 | 0.20M |
| Gate changes | 1 | 0.35M |
| Wrap (gate record, checks, write-up, push) | 1 | 0.25M |
| Kit requests | 0 (the lead writes them) | 0 |
| **Total** | 13 | **2.5M**, about 1 to 1.5 points of the all-models meter |

Meter before the workers: 41% all models, 56% Fable.

## Lead's rulings for this batch (H1 to H12)

The standing rules S1 to S19 of batches 4 to 12 hold (S19: where the base already shows the visual in the new look, the
pixel-change floor of G14 does not apply; record the line, do not chase it).

- **H1, the recap card.** The two cells sit side by side only when each gets 318 px (was 280). 318 is the cell the
  1280 layout gives (319) less one pixel of slack, so no two-column cell is narrower than the one the pictures are
  drawn and gated for, and the card at 1280 stays as it is. Between viewports of 594 and about 686 the card becomes one
  column, as it already is below 594. The wide minimum (360) does not change. Three pictures then still need their own
  text raised to hold 11 px in a 278 px picture: closure-workflow, immediate-vs-concurrent, advanced-constraints.
  No word changes.
- **H2, F2C flow-control.** The lesson record gets the two `LogicStateDiagram` focal declarations (C14).
- **H3, `UvmPhasingDiagram`.** C5 and C6 by batch 12's F3: two labels never read as one block, no mark touches
  another, a label keeps 4 px clear of a glow.
- **H4, `RegionStrip` in `TestbenchDriveComparison`.** S15 and S7 as C7 names them.
- **H5, `AxiIdOrderingVisualizer`.** S7: the waveform panel on the amber card is opaque.
- **H6, `ConstraintSolverHeatmapVisualizer`.** The cursor ring paints above its neighbours; `outline` survives `cn()`;
  a unit test guards it.
- **H7, `ProtocolWaveform`.** At 390 no label is crossed by hatching (G5); the skin's class rules are scoped to the
  waveform's own container as its text rule was; the practice page WaveformStudio draws as before. Text cut by the
  scroller's edge at 390 that the base already had is S17.
- **H8, `InteractiveCode`.** No minimap under 640 px.
- **H9, `ClockingBlockSkewVisualizer`.** The result note rests as a neutral panel (S10).
- **H10, `AxiMemoryMathVisualizer`.** The React warning is found on a clean server and fixed where the cause is in the
  component; a cause in the kit becomes a kit request.
- **H11, variants.** Read only. An old-look variant is reported with its embed; it is not redrawn here.
- **H12, gates.** G14 skips the floor by itself under S19; G6 measures recap pictures at 1280 and in the narrowest
  two-column cell; G1 steps through a bare wrapper with one child; a test for words moved into an aria-hidden svg.
  The exceptions file does not change.

## What each job did

Values are the jobs' own measurements unless a line says "wrap run". Each job's account is in `cloud/batch-13.parts/`.

| Job | Item | Outcome | Measured |
|---|---|---|---|
| recap (`677e3fa58`) | H1: the card's two-column minimum, 280 to 318 px | done | doc comment and unit test hold the new value; the wide minimum stays 360. `DESIGN.md` not needed: it states only the wide minimum |
| | H1: closure-workflow picture | done | smallest text at 1280 10.64 to 11.32 px; wrap run: 11.27 px in the narrowest two-column cell (318.0 px, viewport 686) |
| | H1: immediate-vs-concurrent picture | done | 10.89 to 11.32 px; wrap run: 11.28 px in the narrowest cell |
| | H1: advanced-constraints picture | done | 11.02 to 11.31 px; wrap run: 11.27 px in the narrowest cell |
| f2c-record (`900ec935b`) | H2, C14: declarations for `LogicStateDiagram@95` and `@123` | done | new lesson record with a "no focal part" line for each (the lesson asks for a prediction, a marked part would give the answer away); the gate's "design declaration" line is gone. No component change |
| uvm-phasing (`fe678c602`) | H3, C5: end label and response label | done | right edges 5 and 6 px apart before, 78 px (360) and 84 px (390) after; at 768 and 1440 the end label stands right of its line |
| | H3, C6: ring and its `✕` | done | 2.4 / 2.3 units before, 4.4 / 4.3 after (768 / 1440) |
| | H3, C6: second ▲ at 360 | done | 4.4 px left of its step before, 0 after; 4 px or more from the glow, which gives way on that side |
| region-strip (`179b892f0`) | H4, C7: marks on the rose fill (S15) | done | both marks take the foreground colour in a region that holds a read and a write; the region's name takes the error text hue (the job's reading of "the error cause") |
| | H4, C7: strips on coloured cards (S7) | done | well opacity 0.12 dark and 0.016 light before, opaque after; strip heights unchanged |
| axi-id (`d205e5c61`) | H5, C8: waveform panel on the amber card | done | transparent before, opaque and recessed after; panel size unchanged; no kit edit |
| heatmap (`f02b459d4`, `df5bf5eb5`) | H6, C9: ring above its neighbours, `outline` through `cn()`, unit test | done | marked cell `z-10` inside an isolated grid; solid 2 px outline. Under 640 px the offset is 0 (was 1), a small step past the brief for S16 |
| waveform (`30a98f6b1`) | H7: labels crossed at 390 (G5) | done | the two complete AXI transactions: 16 readings under the floor each in batch 12, 0 now. Data values there are 11 px (were 14.67), also at 768, 1024 and 1280, where the fault was the same |
| | H7, C12: the skin's class rules | done | rules restyled 52 of 54 probe elements outside the waveform before, 15 after; the 15 come from `src/lib/wavedrom-surface.ts`, which the job did not own |
| | H7: practice page WaveformStudio | done | 0 pixels differ, at 390 and 1440 |
| | H7, C11: `@178` name cut at 390 | done | 5.4 px were cut, the name is whole now |
| | H7, C11: B-AHB-2 `@427` and B-AHB-1 `@169`, names out of the first view at 390 | recorded | S17, the same in the base |
| icode (`200e4f1db`) | H8, C13: no minimap under 640 px | done | off at editor widths 322, 616 and 636; on at 656 and up; no pixel changed in the 1440 views compared. It goes by the editor's own width, not the viewport's |
| clocking (`5081db3c0`) | H9: the result note as a neutral panel | done | info blue before, card colour and plain border after; note height unchanged (58 and 78 px at 1440) |
| axi-math (`6013dc25e`) | H10: the React warning | recorded | not in the component. The gate opens every `<details>` before React has hydrated the page, a race; it can hit any lesson with a kit frame. Gate or kit request below |
| variants (`a3cfd9cee`) | H11: one embed of each variant | done | 217 prop sets, 6 in the old look; see "Variants" |
| gates (`10bfb2d4f`) | H12: G14 without the floor under S19 | done | needs a `look` field that only a newly captured base holds, so not in force for this batch's bases |
| | H12: G6 in the narrowest two-column cell | done | on the live site's old layout it finds 13 of 13 texts under 11 px (9.48 px) that the 1280 view passed |
| | H12: G1 through a bare wrapper | done | the three Axi components no longer read as old in B-AXI-2 and B-AMBA-2 |
| | H12: test for words moved into an aria-hidden svg | done | the gate let such a move pass, so G2 itself was changed as well (`source.cjs`) |

No job was blocked. The jobs report default heights equal to the reserved ones wherever they measured them.

## Gate record

Wrap run, 2026-12-24, on `d22984743` with the changed gate scripts, base `4fe22bf15d47`, one `--only` run per embed
through `scripts/browser-slot.sh`, no retry needed. **33 embeds: 10 pass every required gate; 23 fail one gate, G14, on
the pixel-change floor only.** S19 covers all 23. No failure is left without a standing rule. G2 has 0 differences and G5
has 0 readings under the floor on every embed.

| Lesson | Embed | Gates | G2 differences | G5 min, texts / marks | Findings and the rule that covers them |
|---|---|---|---|---|---|
| A-UVM-6 | `UvmPhasingDiagram@495` | 10 of 11 pass; G14 fails | 0 | 5.49:1 / 3.45:1 | G14 pixel floor, dark 2.66%, light 2.20%: S19 |
| I-UVM-1C | `UvmPhasingDiagram@363` | 10 of 11 pass; G14 fails | 0 | 5.49:1 / 3.46:1 | G14 pixel floor, dark 2.66%, light 2.43%: S19 |
| E-UVM-ML-1 | `UvmPhasingDiagram@486` | 10 of 11 pass; G14 fails | 0 | 5.49:1 / 3.45:1 | G14 pixel floor, dark 2.66%, light 2.20%: S19 |
| F3C | `TestbenchDriveComparison@355` | PASS, 11 of 11 | 0 | 4.92:1 / 3.85:1 | 2 G14 REVIEW "No drawing isolated": S1 |
| F2E | `TestbenchDriveComparison@256` | PASS, 11 of 11 | 0 | 4.92:1 / 3.86:1 | 2 G14 REVIEW "No drawing isolated": S1 |
| B-AMBA-F3 | `AxiIdOrderingVisualizer@512` | PASS, 11 of 11 | 0 | 5.61:1 / 5.61:1 | kit notes only: S8 |
| B-AXI-3 | `AxiIdOrderingVisualizer@294` | PASS, 11 of 11 | 0 | 5.58:1 / 5.61:1 | kit notes only: S8 |
| I-SV-2B/controlling-randomization | `ConstraintSolverHeatmapVisualizer@208` | 10 of 11 pass; G14 fails | 0 | 6.13:1 / 4.76:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| I-SV-2B/advanced-constraints | `ConstraintSolverHeatmapVisualizer@193` | 10 of 11 pass; G14 fails | 0 | 5.37:1 / 3.90:1 | G14 pixel floor, dark 0.06%, light 0.06%: S19 |
| I-SV-2B/solver-debug | `ConstraintSolverHeatmapVisualizer@320` | 10 of 11 pass; G14 fails | 0 | 6.13:1 / 4.75:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| I-SV-2A | `ConstraintSolverHeatmapVisualizer@1039` | 10 of 11 pass; G14 fails | 0 | 5.37:1 / 3.88:1 | G14 pixel floor, dark 0.00%, light 0.12%: S19 |
| I-SV-2A | `ConstraintSolverHeatmapVisualizer@2110` | 10 of 11 pass; G14 fails | 0 | 5.37:1 / 3.90:1 | G14 pixel floor, dark 0.12%, light 0.12%: S19 |
| I-SV-2A | `ConstraintSolverHeatmapVisualizer@2237` | 10 of 11 pass; G14 fails | 0 | 5.39:1 / 3.88:1 | G14 pixel floor, dark 0.00%, light 0.12%: S19 |
| I-SV-2A | `ConstraintSolverHeatmapVisualizer@2604` | 10 of 11 pass; G14 fails | 0 | 6.12:1 / 4.76:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| B-AXI-1 | `ProtocolWaveform@178` | 10 of 11 pass; G14 fails | 0 | 7.79:1 / 3.67:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| B-AXI-1 | `ProtocolWaveform@487` | 10 of 11 pass; G14 fails | 0 | 7.79:1 / 3.67:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| B-AXI-1 | `ProtocolWaveform@533` | 10 of 11 pass; G14 fails | 0 | 7.79:1 / 3.67:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| B-AHB-1 | `ProtocolWaveform@138` | 10 of 11 pass; G14 fails | 0 | 10.89:1 / 3.67:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| B-AHB-1 | `ProtocolWaveform@169` | 10 of 11 pass; G14 fails | 0 | 10.89:1 / 3.67:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| B-AHB-2 | `ProtocolWaveform@427` | 10 of 11 pass; G14 fails | 0 | 10.89:1 / 3.67:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| B-AHB-2 | `InteractiveCode@99` | PASS, 11 of 11 | 0 | 6.46:1 / 3.94:1 | 2 G14 REVIEW "No drawing isolated": S1 |
| I-UVM-3B/virtual-sequences | `InteractiveCode@99` | PASS, 11 of 11 | 0 | 6.43:1 / 3.94:1 | 2 G14 REVIEW "No drawing isolated": S1 |
| I-SV-2B/randomization-methods | `InteractiveCode@608` | PASS, 11 of 11 | 0 | 6.43:1 / 3.94:1 | 2 G14 REVIEW "No drawing isolated": S1 |
| E-INT-1 | `InteractiveCode@307` | PASS, 11 of 11 | 0 | 6.39:1 / 3.94:1 | 2 G14 REVIEW "No drawing isolated": S1 |
| F2D | `InteractiveCode@1534` | PASS, 11 of 11 | 0 | 6.43:1 / 3.94:1 | 2 G14 REVIEW "No drawing isolated": S1 |
| F4B | `InteractiveCode@335` | PASS, 11 of 11 | 0 | 6.40:1 / 3.94:1 | 2 G14 REVIEW "No drawing isolated": S1 |
| I-SV-3A/coverage-options | `ClockingBlockSkewVisualizer@66` | 10 of 11 pass; G14 fails | 0 | 5.68:1 / 3.98:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| F4C | `ClockingBlockSkewVisualizer@570` | 10 of 11 pass; G14 fails | 0 | 5.51:1 / 3.97:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| F2C/flow-control | `LogicStateDiagram@95` | 10 of 11 pass; G14 fails | 0 | 6.35:1 / 6.03:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| F2C/flow-control | `LogicStateDiagram@123` | 10 of 11 pass; G14 fails | 0 | 6.35:1 / 6.01:1 | G14 pixel floor, dark 0.00%, light 0.00%: S19 |
| I-SV-3B/closure-workflow | `svg@523` | 10 of 11 pass; G14 fails | 0 | 10.34:1 / 6.08:1 | G14 pixel floor, light 4.98%: S19 |
| I-SV-4A/immediate-vs-concurrent | `svg@896` | 10 of 11 pass; G14 fails | 0 | 9.27:1 / 6.03:1 | G14 pixel floor, dark 2.37%, light 1.22%: S19 |
| I-SV-2B/advanced-constraints | `svg@1055` | 10 of 11 pass; G14 fails | 0 | 5.68:1 / 4.13:1 | G14 pixel floor, dark 5.21%, light 4.86%: S19 |

Not in this table: `InteractiveCode` in E-PERF-1 (left out by the brief), and `AxiMemoryMathVisualizer`,
`AxiChannelHandshakeVisualizer`, `AxiDeadlockSimulator` and the two F2A `LogicStateDiagram` embeds, whose components did
not change. The axi-math job's three `AxiMemoryMathVisualizer` runs passed; those on B-AXI-5 and B-AMBA-F3 came before the
gate change. No full-lesson gate was run.

**Checks** (wrap run, same commit): tsc no errors; eslint clean on every changed `.ts`, `.tsx` and `.cjs` file; the 10
touched test files and `a11y-phase0`: 11 files, 193 of 193 tests; `npm run generate:curriculum` leaves no diff.

## Variants

From `cloud/batch-13.parts/variants.md`: 55 components draw a different picture, or start in a different place, by a prop.
The lessons use 217 prop sets of them; 207 were captured on the live site and 10 were judged from the source only.
**Six values in five components are still in the old look** (no figure panel, no focal part):

| Component | Value | Embeds |
|---|---|---|
| `DecisionLab` | `mode="qualifiers"` | F2C flow-control:188 |
| `TimingControlExplorer` | `mode="wake"` | F3A:205 |
| `EventRegionGame` | `items="first-read"` | F3B:559 |
| `SvaSequenceWaveformVisualizer` | `initialPreset="flop-output-low"` | F3B:744 |
| `ScoreboardMatchingVisualizer` | default (no `mode`, no `variant`) | A-UVM-6:407, E-RISCV-1:523 |
| `ScoreboardMatchingVisualizer` | `mode="debug"` | A-UVM-6:1762, B-AMBA-F3:356, B-AXI-6:522 |

So "every visual is in the new look" does not hold for these nine embeds: the figure tracker counts by component. In the
new look but against S5: `StreamPackLab` shows its code block as a light well in the light theme
(operators-and-expressions:796, 861, 1277). Smaller notes are in the file.

## Still open

For the lead's full-lesson gates:

- The base files have no `look` field, so the runs still print the G14 floor lines: S19 by hand.
- G3 will report `src/lib/wavedrom.ts` as a changed model, as in batch 12.
- G10 could report "Extra attributes from the server: open" when the machine is busy (H10). Fixed in the second stage:
  the gate waits for hydration before it opens details (`batch-13.parts/b-gates2.md`).
- The narrow-cell check in G6 was not run on the frozen lessons. A text under 11 px there would be a new finding.
- The recap minimum changes every recap card without the wide mark, but only nine cards in five lessons were swept after
  the edit. By calculation from the sweep before the edit, no other hand-drawn picture falls under 11 px in a 318 px cell;
  the nearest are F2C flow-control:567 and I-UVM-3B uvm-virtual-sequencer:401, at about 11.04 px. A full run of
  `scripts/recap-text-sweep.cjs` would confirm it.

For a ruling:

- `UvmPhasingDiagram`, Healthy test at 360 and 390: `drain` stands under `✓ response`, right edges 5 px apart and 14 px
  apart in y. It was so in the base; H3 says two labels never read as one block.
- `TestbenchDriveComparison`: the values readout under each strip is 85% card colour, so a little of the card's hue
  shows (S7). In light the strips' wells are nearly white and read as recessed only by their inset shade.
- `ClockingBlockSkewVisualizer`: the `cb.dout` row of the timeline is info blue. It marks a signal, not a result (S10).

Requests and backlog:

- H10, one of two: the gate waits for hydration before it opens the `<details>` (`scripts/figure-gates/browser.cjs`,
  before `openDetails` is called), or the kit puts `suppressHydrationWarning` on the `<details>` of `FidelityBadge.tsx`
  and `SequenceDiagram.tsx`. The first covers every component.
- The six old-look values above, and `StreamPackLab` in light.
- `src/lib/wavedrom-surface.ts`: its rules `path.s1.s1` to `path.s16.s16` are still page-wide. No element outside a
  waveform carries those classes on the four pages probed.
- WaveformStudio's AXI samples still show the crossed labels, because H7 says it draws as before.
- `LogicStateDiagram@123`: the bit editor's label `sel` breaks into "se" and "l" on two lines, at 390 and 1440.
- The two F2C declarations go by line number. A line added above an embed makes them stop matching.
- The 28 kit-drawn recap pictures under 11 px, as the triage says.

Not checked: Firefox for the waveforms (its probe timed out); the practice page randomization-explorer, which shows the
heatmap component; the look of the `InteractiveCode` embeds in I-SV-2B, I-UVM-3B and E-INT-1 (their gates pass) and
anything of E-PERF-1; the 10 prop sets judged from the source.

## For the release

`git diff --name-only 4fe22bf15d47..HEAD` after the wrap commits, 77 files:

- **Source** (10):
  - `src/components/diagrams/UvmPhasingDiagram.tsx`
  - `src/components/mdx/ProtocolWaveform.tsx`
  - `src/components/ui/InteractiveCode.tsx`
  - `src/components/visual-system/VisualRecap.tsx`
  - `src/components/visualizers/AxiIdOrderingVisualizer.tsx`
  - `src/components/visualizers/ConstraintSolverHeatmapVisualizer.tsx`
  - `src/components/visuals/ClockingBlockSkewVisualizer.tsx`
  - `src/components/visuals/TestbenchDriveComparison.tsx`
  - `src/components/visuals/scheduler/RegionStrip.tsx`
  - `src/lib/wavedrom.ts`
- **Tests** (10):
  - `tests/components/AxiIdOrderingVisualizer.test.tsx`
  - `tests/components/ClockingBlockSkewVisualizer.test.tsx`
  - `tests/components/ConstraintSolverHeatmapVisualizer.test.tsx`
  - `tests/components/InteractiveCodeMinimap.test.tsx`
  - `tests/components/ProtocolWaveform.test.tsx`
  - `tests/components/UvmPhasingDiagram.test.tsx`
  - `tests/components/VisualFrameLabels.test.tsx`
  - `tests/components/scheduler-visuals.test.tsx`
  - `tests/lib/wavedrom-skin-scope.test.ts`
  - `tests/scripts/figure-gates.test.ts`
- **Lessons** (3):
  - `content/curriculum/T2_Intermediate/I-SV-2B_Advanced_Constrained_Randomization/advanced-constraints.mdx`
  - `content/curriculum/T2_Intermediate/I-SV-3B_Advanced_Functional_Coverage/closure-workflow.mdx`
  - `content/curriculum/T2_Intermediate/I-SV-4A_SVA_Fundamentals/immediate-vs-concurrent.mdx`
- **Scripts** (6):
  - `scripts/figure-gates.cjs`
  - `scripts/figure-gates/audit.cjs`
  - `scripts/figure-gates/browser.cjs`
  - `scripts/figure-gates/recap.cjs`
  - `scripts/figure-gates/source.cjs`
  - `scripts/recap-text-sweep.cjs`
- **Write-ups** (20):
  - `docs/curriculum-quality/workflows/RESTART.md`
  - `docs/planning/site-design-refresh-2026-11-10/CODEX-TASK-2-2026-11-20.md`
  - `docs/planning/site-design-refresh-2026-11-10/CODEX-TASK-2026-11-19.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13-status.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/axi-id.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/axi-math.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/clocking.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/f2c-record.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/gates.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/heatmap.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/icode.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/recap.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/region-strip.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/uvm-phasing.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/variants.md`
  - `docs/planning/site-design-refresh-2026-11-10/cloud/batch-13.parts/waveform.md`
  - `docs/planning/site-design-refresh-2026-11-10/reports/F2C_Procedural_Code_and_Flow_Control--flow-control.md`
  - `docs/planning/site-design-refresh-2026-11-10/reports/recap-text-sweep-2026-12-24.json`
  - `docs/planning/site-design-refresh-2026-11-10/reports/recap-text-sweep-2026-12-24.md`
- **Gate bases** (28), all new: `docs/planning/site-design-refresh-2026-11-10/reports/<slug>.4fe22bf15d47.base.json`, for
  - `A-UVM-6_Scoreboards_and_Reference_Models`
  - `B-AHB-1_AHB_Design_Timing_Mechanics`
  - `B-AHB-2_AHB_Pitfalls_and_Deadlocks`
  - `B-AMBA-2_Protocol_Intuition_and_Memory_Hooks`
  - `B-AMBA-F3_Interview_Debug_Clinic`
  - `B-AXI-1_AXI_Channel_Architecture`
  - `B-AXI-2_AXI_Burst_Math`
  - `B-AXI-3_AXI_Ordering_and_IDs`
  - `B-AXI-5_AXI_Pitfalls_Interconnect_Deadlocks`
  - `E-INT-1_Integrating_UVM_with_Formal_Verification`
  - `E-PERF-1_UVM_Performance`
  - `E-UVM-ML-1_Multi_Language_Verification`
  - `F2C_Procedural_Code_and_Flow_Control--flow-control`
  - `F2D_Reusable_Code_and_Parallelism`
  - `F2E_First_Self_Checking_Testbench`
  - `F3C_Delta_Cycles_and_Race_Conditions`
  - `F4B_Interfaces_and_Modports`
  - `F4C_Clocking_Blocks`
  - `I-SV-2A_Constrained_Randomization_Fundamentals`
  - `I-SV-2B_Advanced_Constrained_Randomization--advanced-constraints`
  - `I-SV-2B_Advanced_Constrained_Randomization--controlling-randomization`
  - `I-SV-2B_Advanced_Constrained_Randomization--randomization-methods`
  - `I-SV-2B_Advanced_Constrained_Randomization--solver-debug`
  - `I-SV-3A_Functional_Coverage_Fundamentals--coverage-options`
  - `I-SV-3B_Advanced_Functional_Coverage--closure-workflow`
  - `I-SV-4A_SVA_Fundamentals--immediate-vs-concurrent`
  - `I-UVM-1C_UVM_Phasing`
  - `I-UVM-3B_Advanced_Sequencing_and_Layering--virtual-sequences`

The figure tracker files were not regenerated. `TASKS.md`, `REVIEW-QUEUE.md`, `figure-gates.exceptions.json` and every
existing baseline are unchanged. The one kit file is `VisualRecap.tsx` (H1). `RESTART.md` was changed by the gates job
(its gate follow-ups item).

## Second stage: the old-look variants and four small faults

The six old-look values of "Variants" above now have the look of their sibling modes, and four small faults from "Still
open" are fixed. The base of every gate: `c3e569b0535c` (checkpoint 61, merged into the branch at `03b090899`). Values
are the jobs' own measurements; "wrap run" marks those measured again at the end. Each job's account is in
`cloud/batch-13.parts/b-*.md`.

### What each job did

| Job | Item | Outcome | Measured |
|---|---|---|---|
| decision-lab (`d1836b49e`) | `DecisionLab` `mode="qualifiers"`, F2C flow-control:188 | done | panel; items and outcome grid each in an opaque well; one focal part per step (the select strip, then the ringed cell of this run). Default height 1213 at 390 and 901 at 1440, reserved 1211 and 899 |
| | Parts shared with `mode="compare"` on the figure tokens | done | no literal palette class left in the file; 0 differences in words or attributes in 124 views, apart from one added `div` |
| sva-sampling (`114090c9f`) | `SvaSequenceWaveformVisualizer` `flop-output-low`, F3B:744 | done | panel; region lanes on one opaque stage, now under their edges (211 px to the left of them at 1440 before); focal part is the column of the current edge. Default 1497 / 1113 / 1089 at 390 / 768 / 1440, reserved 1495 / 1111 / 1087. Words the same in 76 views |
| scoreboard (`3cb06a337`) | `ScoreboardMatchingVisualizer` default, A-UVM-6:407 and E-RISCV-1:523 | done | panel, stages, tokens; timeline text 8.5 to 10.5 px before, 11 px or more after; focal part is "Inside the scoreboard after this step". Default 1647 and 1008, as reserved. Revealed 5254 to 5314 at 390, 3819 to 3835 at 1440 |
| | `mode="debug"`, A-UVM-6:1762, B-AMBA-F3:356, B-AXI-6:522 | done | the failing log keeps its dark code screen and is the focal part; after a fix is graded, the verdict is. Default 1897 and 1285, as reserved |
| event-region (`7d32f7fae`) | `EventRegionGame` `items="first-read"`, F3B:559 | done | panel; nine rungs and the tray on one stage; one focal part per state (card, verdict, summary). Default 1124 / 1188 / 1140 at 390 / 768 / 1440, reserved 1122 / 1186 / 1138. Words and attributes the same in 85 views |
| timing-wake (`aa9ce76c1`) | `TimingControlExplorer` `mode="wake"`, F3A:205 | done | panel; the write cards on one stage; focal part is the current write. Default 916 and 667, as reserved. Words and attributes the same in 520 views, apart from one added `div`; default of F2C:384 and :1100 the same byte for byte |
| small-faults (`ac8a71bf2`) | `StreamPackLab`: code on the dark code screen in light too (S5) | done | screen rgb(8,10,18), text rgb(234,236,241) in both themes. The statement line's indigo gradient plate became a flat tint with a light grey outline, in dark as well |
| small-faults (`2df464070`) | `LogicStateDiagram`: the label `sel` on one line | done | about 5 px clear before the first bit; F2C:95 and both F2A index embeds have 0 pixels differing |
| small-faults (`56204b8d3`) | `src/lib/wavedrom-surface.ts`: lane rules only for a waveform's own parts | done | a foreign svg had 15 of 16 classes restyled before, 0 after; the waveforms' computed paint is the same |
| gates2 (`5d2f4bb64`) | H10: the gate waits for hydration before it opens `<details>` | done | with scripts held back 1.5 s: 1 React warning per load without the wait, 0 with it. Past 30 s it goes on with a console note |

No job was blocked.

### Gate record

Wrap run, 2026-12-24, on `95af16118`, gate scripts unmodified, base `c3e569b0535c`, one `--only` run per embed through
`scripts/browser-slot.sh`, one at a time, no retry. **26 embeds: 26 pass every required gate, 0 fail.** So no failure needs a standing rule. The machine was often busy: runs waited for the load to fall under 60, and two (`LogicStateDiagram@123`, `ProtocolWaveform@178`) started above it after the six waits.

| Lesson | Embed | Gates | G2 differences | G5 texts, min / marks, min | Notes |
|---|---|---|---|---|---|
| A-UVM-6 | `ScoreboardMatchingVisualizer@407` | PASS, 11 of 11 | 0 | 358, 4.91:1 / 208, 3.90:1 | kit notes: S8 |
| A-UVM-6 | `ScoreboardMatchingVisualizer@1762` | PASS, 11 of 11 | 0 | 4, 15.93:1 / 4, 8.57:1 | none |
| B-AMBA-F3 | `ScoreboardMatchingVisualizer@356` | PASS, 11 of 11 | 0 | 4, 15.93:1 / 4, 8.57:1 | none |
| B-AXI-6 | `ScoreboardMatchingVisualizer@522` | PASS, 11 of 11 | 0 | 4, 15.93:1 / 4, 8.57:1 | none |
| E-RISCV-1 | `ScoreboardMatchingVisualizer@523` | PASS, 11 of 11 | 0 | 358, 4.91:1 / 208, 3.90:1 | kit notes: S8 |
| F2B | `ScoreboardMatchingVisualizer@1362` | PASS, 11 of 11 | 0 | 92, 5.54:1 / 28, 5.78:1 | G14 floor not applied (S19) |
| F2B | `ScoreboardMatchingVisualizer@2062` | PASS, 11 of 11 | 0 | 144, 5.49:1 / 56, 5.38:1 | G14 floor not applied (S19) |
| F2C/flow-control | `DecisionLab@188` | PASS, 11 of 11 | 0 | 4, 6.58:1 / 4, 5.15:1 | none |
| F2C/flow-control | `DecisionLab@350` | PASS, 11 of 11 | 0 | 4, 6.59:1 / 4, 5.12:1 | G14 floor not applied (S19) |
| F2A/operators-and-expressions (frozen) | `DecisionLab@402` | PASS, 11 of 11 | 0 | 4, 6.57:1 / 4, 5.12:1 | 0 baseline, 0 new; 2 G14 REVIEW "No focal part named" |
| F3B | `SvaSequenceWaveformVisualizer@744` | PASS, 11 of 11 | 0 | 52, 6.40:1 / 80, 3.83:1 | kit notes: S8 |
| F1C (frozen) | `SvaSequenceWaveformVisualizer@253` | PASS, 11 of 11 | 0 | 100, 5.95:1 / 48, 3.24:1 | 0 baseline, 0 new; kit notes: S8 |
| E-AI-1 | `SvaSequenceWaveformVisualizer@390` | PASS, 11 of 11 | 0 | 100, 5.92:1 / 48, 3.23:1 | kit notes: S8 |
| F3A | `TimingControlExplorer@205` | PASS, 11 of 11 | 0 | 132, 5.73:1 / 64, 6.03:1 | none |
| F2C | `TimingControlExplorer@384` | PASS, 11 of 11 | 0 | 172, 5.06:1 / 84, 4.23:1 | G14 floor not applied (S19) |
| F2C | `TimingControlExplorer@1100` | PASS, 11 of 11 | 0 | 60, 6.51:1 / 72, 5.79:1 | G14 floor not applied (S19) |
| F2C | `TimingControlExplorer@1218` | PASS, 11 of 11 | 0 | 172, 5.06:1 / 84, 4.23:1 | G14 floor not applied (S19) |
| F3B | `EventRegionGame@559` | PASS, 11 of 11 | 0 | 32, 7.04:1 / 4, 7.04:1 | none |
| F3B | `EventRegionGame@1644` | PASS, 11 of 11 | 0 | 0 / 0, nothing read | 2 G14 REVIEW "No drawing isolated": S1 |
| F2C | `EventRegionGame@415` | PASS, 11 of 11 | 0 | 0 / 0, nothing read | 2 G14 REVIEW "No drawing isolated": S1 |
| F2A/operators-and-expressions (frozen) | `StreamPackLab@796` | PASS, 11 of 11 | 0 | 84, 6.52:1 / 24, 5.10:1 | 0 baseline, 0 new; 2 G14 REVIEW "No focal part named"; kit notes: S8 |
| F2A/operators-and-expressions (frozen) | `StreamPackLab@861` | PASS, 11 of 11 | 0 | 36, 6.51:1 / 8, 6.60:1 | 0 baseline, 0 new; 2 G14 REVIEW "No focal part named" |
| F2A/operators-and-expressions (frozen) | `StreamPackLab@1277` | PASS, 11 of 11 | 0 | 104, 5.34:1 / 36, 5.10:1 | 0 baseline, 0 new; 2 G14 REVIEW "No focal part named"; kit notes: S8 |
| F2C/flow-control | `LogicStateDiagram@95` | PASS, 11 of 11 | 0 | 56, 6.35:1 / 24, 6.03:1 | G14 floor not applied (S19); kit notes: S8 |
| F2C/flow-control | `LogicStateDiagram@123` | PASS, 11 of 11 | 0 | 56, 6.35:1 / 24, 6.01:1 | G14 floor not applied (S19); kit notes: S8 |
| B-AXI-1 | `ProtocolWaveform@178` | PASS, 11 of 11 | 0 | 56, 7.79:1 / 28, 3.67:1 | G14 floor not applied (S19) |

What these passes do not prove:

- G1 is skipped with `--only`, and no full-lesson gate was run. G10 prints no line in an `--only` run.
- G14 prints "pixel floor not applied" on nine embeds that were in the new look at the base (S19). On the rest it prints
  no percentage on a pass. The jobs report that for `DecisionLab@188`, `EventRegionGame@559` and the three debug embeds the
  base holds no isolated drawing, which the gate counts as fully changed. The before and after images are the evidence there.
- G5 is thin on some embeds: it read 4 texts on each `DecisionLab` and debug embed, and none on the two quiz embeds of
  `EventRegionGame`. G17 checked 0 views on seven: those two, `ScoreboardMatchingVisualizer@2062`,
  `SvaSequenceWaveformVisualizer@253` and `@390`, and `LogicStateDiagram@95` and `@123`.
- "No focal part named" is a review note, not a failure. S1 names only the "No drawing isolated" note, so no standing rule
  covers it; the frozen lesson's record has no focal declaration for these embeds.

Not gated, because the lesson has no base file of `c3e569b0535c`: `SvaSequenceWaveformVisualizer` in I-SV-4A index:571 and
I-SV-4B index:1030 (the trace lab, whose code was not edited) and `LogicStateDiagram` in F2A index:225 and :1812 (compared
by captures, 0 pixels differing). Not run again: the other five `ProtocolWaveform` embeds of B-AXI-1, B-AHB-1 and B-AHB-2,
which passed in the small-faults job.

**Checks** (wrap run): tsc no errors; eslint clean on the 18 changed `.ts`, `.tsx` and `.cjs` files; the touched test
files with `figure-gates` and `a11y-phase0`: 10 files, 338 of 338 tests. `npm run generate:curriculum` left a diff on its
first run: three `hash` values in `src/generated/reading-time.json`, for the three lessons whose recap pictures the first
stage edited (advanced-constraints, closure-workflow, immediate-vs-concurrent). Checkpoint 61 brought that file in after
those edits. No reading time changed. The regenerated file is committed on its own; the search, reading-time and kata
index `--check` runs then pass.

### Still open after the second stage

These items of "Still open" above are closed: the six old-look values, `StreamPackLab` in light, the page-wide rules of
`wavedrom-surface.ts`, the label `sel`, and H10. The new bases hold the `look` field, so S19 is applied by the gate.

For a ruling:

- `DecisionLab`: after the reveal the qualifiers focal part moves to the ringed cell; compare keeps its select in every step.
- `StreamPackLab`: the statement line lost its indigo plate in the dark theme as well.

Not looked at, or not measured:

- `DecisionLab`: the "Not comparable" note and chip were restyled but no preset reaches them. 768 was not measured there,
  nor for `TimingControlExplorer`.
- Not every state was opened as an image at both widths in both themes; each job's file lists what was. The gate reads
  contrast only in the default state and the first reveal.
- `StreamPackLab` has a usable "before" image at 1440 only for :796 in dark.
- The control tab with `sel` on the two F2A index embeds was not opened.

Left as they are:

- The trace lab of `SvaSequenceWaveformVisualizer`, and the checkboxes and Lock in button of the events mode of
  `TimingControlExplorer`, still have literal palette classes (S14); they were outside the brief.
- Kit parts (S8): the waveform's axis numbers (10 px) and `q≠` note (9 px), the segmented control's cyan look, and on
  `ScoreboardMatchingVisualizer@407` and `@523` the `BlockDiagram` kit notes (small text at 390, `exp` over `#1`).
- At 390 the scoreboard timeline and policy table scroll sideways, as in the base (S17); the table's well takes 18 px.
- The "?" on the corner of a verdict chip in `DecisionLab`, as before.
- E-RISCV-1 has another visual that the base reads as old look (index 12 in the gate's list). Nobody looked into it.
- The `NOTE hydration` line is not in the gate's JSON report. False G15 and G16 findings on a busy machine are untouched.

For the lead: the review of the images, the full-lesson gates, the figure tracker, `TASKS.md`, `REVIEW-QUEUE.md`,
`RESTART.md` and the release. The gates2 job changed two places in `REVIEW-QUEUE.md`.

Gate bases: the 28 files of `4fe22bf15d47` listed under "For the release" are removed and replaced by 37 of
`c3e569b0535c`, the lessons of the lead's list. E-PERF-1 had a base before and has none now.

## Lead's review, full-lesson gates and close (2026-12-24 and 25)

### Rulings after the two stages (H13 to H18)

- **H13, `DecisionLab`.** After the reveal the focal part moves from the select strip to the ringed cell. Accepted: one
  focal part per state, and the ringed cell is what the step is about.
- **H14, `StreamPackLab`.** The statement line is a flat tint with a grey outline in both themes. Accepted.
- **H15, `ScoreboardMatchingVisualizer`.** The "Rejected" panel in rose is a verdict tone (S10), accepted.
  `TimingControlExplorer`: the foreground ring on the current write is accepted as its focal mark.
- **H16, three items the first stage left for a ruling.** `ClockingBlockSkewVisualizer`: the `cb.dout` row in info
  blue names a signal, not a result, so S10 does not apply; accepted. `UvmPhasingDiagram` (`drain` under
  `✓ response` at 360 and 390) and `TestbenchDriveComparison` (the values readout at 85% card colour) were so in the
  base, are outside C5 to C7, and I did not open them as images: recorded under "Follow-ups", not ruled.
- **H17, kit-drawn recap pictures in G6.** Text under 11 px that a kit part draws inside a recap picture is a kit note,
  not a finding against the lesson: the lesson cannot change it, and the request is filed (`REVIEW-QUEUE.md`). Text the
  lesson draws itself stays a finding at 1280 and in the narrowest two-column cell. Commit `86fb60911`.
- **H18, a loaded machine.** `FIGURE_GATE_SLOW=<n>` (1 to 10) multiplies the gate's browser waits and the per-test
  limit of G9. A run that ends "Browser measurement incomplete" proves nothing in either direction and is run again; no
  component is changed on its findings. Commits `86fb60911` and `fbdd2eb76` (a type error in the new test's own cases,
  which G9 found in the first reruns).

### Full-lesson gates on the merged branch

Base `c3e569b0535c` (checkpoint 61). One run at a time under `tools/batch-13/final/run.sh`. The guard's disk floor was
8 GB until 2026-12-24 20:20 and 7 GB after: swap and another project's files had left 8.4 GB free, and no run could
start. The runs of 24 December from 20:00 on and of 25 December ran beside another project's training job, at load
averages of 60 to 290. E-PERF-1 was not run: its full gate does not finish on this machine.

| Lesson | Result | What fails, and whose it is |
|---|---|---|
| I-SV-3B closure-workflow | PASS | |
| I-SV-2B advanced-constraints | PASS | |
| B-AXI-2 | PASS | |
| B-AMBA-2 | PASS | |
| F2C flow-control | PASS | |
| F2A operators-and-expressions (frozen) | PASS | no finding, in or outside its released baseline |
| I-SV-4A immediate-vs-concurrent | 16 of 17 | G10, a duplicate React key: the lesson has its own heading `### Reinforce the essentials` (line 884) and the practice block renders one with the same id. The live site has it too. Not a figure. |
| F3A | 16 of 17 | G1: `TimescaleLab` `mode="global-precision"` (@2359) and `mode="cross-scope"` (@2677) show a control panel and a prediction prompt before the answer; the drawing comes with the reveal and is in the figure tokens. Not touched by this batch. |
| F3B | 15 of 17 | G1 and G14: six hand-drawn figures without a title strip (@17, @216, @363, @427, @651, @1086), unchanged since the base, and `EventRegionGame@1644`, a quiz panel with no stage before the answer. Batch 10 recorded the same G1 reading. Not touched by this batch; `EventRegionGame@559`, which this batch restyled, passes. |
| B-AXI-1 | 16 of 17 | G3: `src/lib/wavedrom.ts` and `src/lib/wavedrom-surface.ts` changed since the base. Both are this batch's own fixes (C11, C12 and the lane rules), and G1 reads 32 of 32 visuals as new look. Expected. |
| F1C (frozen) | PASS | 4 findings, all in its released baseline; none new |
| A-UVM-6 | PASS | |
| B-AXI-6 | PASS | |
| B-AMBA-F3 | PASS | |
| E-RISCV-1 | 15 of 17 | G1 and G14: the hand-drawn figure @697 ("What a bmc pass at depth N covers"). It has the panel, stage, tokens and title strip of the new look; the gate calls it old because the words it reads from the rendered drawing do not match the words it parses from the source (`stale`), and G14 then finds 0.00% of its pixels changed. The lesson file is unchanged since the base. `ScoreboardMatchingVisualizer@523`, which this batch restyled, passes. |

The last five took three attempts. The first (24 December, 20:48 to 23:24) ended "Browser measurement incomplete" in
all five, with 6 to 12 timeout lines each. The second (waits three times longer) completed four of them: F1C, A-UVM-6
and B-AXI-6 passed every gate but G9, and G9 failed only on the type error of H18; B-AMBA-F3 was cut short again by one
screenshot that took over 135 s. The table shows the third attempt (25 December, 01:20 to 03:12, waits five times longer, after `fbdd2eb76`): all five
complete, no timeout line.

No figure this batch changed fails a gate in a complete run. Recap pictures in these runs: no hand-drawn picture has
text under 11 px at 1280 or in the 318 px cell (the smallest is 11.04 px); the kit-drawn ones are kit notes (H17).

### Cost

| Stage | Planned | Spent |
|---|---|---|
| First (13 Opus jobs) | 2.5M tokens, ceiling 3.2M | 2.54M |
| Second (8 Opus jobs) | 2.6M tokens, ceiling 3.4M | 1.97M |

The sweep, the gate bases, the captures, the full-lesson gates and the two late gate changes (H17, H18) used no worker.
The account's all-models meter read 41% before the first stage and 70% on 25 December at 01:25; other sessions spent
from it in the same hours.

### What went wrong on the way

- 24 December 13:10 to 13:16: the shared `node_modules` was empty (another session's install); the jobs waited.
- 16:54 to 19:46: the machine slept; the workflow resumed where it stood.
- The kit-requests block first said 16 hand-drawn pictures; the sweep says 40. Corrected before the commit.
- Three recap pictures failed G6 on kit-drawn text, which the gate change of the first stage had not told apart: H17.

### Follow-ups (none blocks a lesson)

- Kit requests: `REVIEW-QUEUE.md`, the block "Kit requests from figures batch 13".
- A lesson's own `### Reinforce the essentials` heading beside the practice block's: I-SV-4A immediate-vs-concurrent
  (line 884) and A-UVM-4B frontdoor-vs-backdoor (line 1621). Duplicate id and React key on both pages.
- G1 and a panel that shows only controls and a prediction before the answer: `TimescaleLab` (two modes) and
  `EventRegionGame@1644`. Either the gate classes such a panel as controls only, or the component shows its drawing
  first.
- F3B's six hand-drawn figures without a title strip. E-RISCV-1 @697: find why the rendered words differ from the
  source's (the figure or the gate's parse).
- G3 reports the WaveDrom skin files as a changed model whenever a batch touches them.
- Literal palette classes left (S14): the trace lab of `SvaSequenceWaveformVisualizer`, the events mode of
  `TimingControlExplorer`, `FixPathDecisionLab`, `CounterBenchLab`, `KeywordSetExplorer`, `PackedLayoutExplorer`,
  `RegionTraceExercise`.
- `UvmPhasingDiagram` (`drain` under `✓ response` at 360 and 390) and the readout colour in `TestbenchDriveComparison`
  (H16).
- A gate that measures a very long page in parts (E-PERF-1), and the `NOTE hydration` line in the JSON report.
- The report of I-SV-4A immediate-vs-concurrent is 8.8 MB (its G10 detail) and is not committed; the other reports of
  these runs are in `reports/`.
- Not checked in this batch: Firefox for the waveforms; the 10 prop sets judged from the source only.
