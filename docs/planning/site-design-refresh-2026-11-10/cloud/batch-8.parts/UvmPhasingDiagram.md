# UvmPhasingDiagram (figures batch 8)

File: `src/components/diagrams/UvmPhasingDiagram.tsx`. Base commit for every gate run:
`0d2a422a7783608ff53d3acfc566fb96ec3fe808`. Restyle commit: `b734978ce`. The unit test file
`tests/components/UvmPhasingDiagram.test.tsx` did not change.

## Idea and focal part

All three embeds are `<UvmPhasingDiagram />` with no props, so they have one configuration. The component's own
question is "When does run_phase end, and is the last response (due at 430 ns) checked?".

- **I-UVM-1C UVM Phasing (`UvmPhasingDiagram@363`).** The lesson says "Pick a preset, **predict** when `run_phase`
  ends, and only then look at the timeline." Idea: what decides the moment run_phase ends (objection, drain,
  phase_ready_to_end, timeout). Focal part: the run_phase end line on the timeline (`data-fig-focus="run-phase-end"`),
  or, in a run that never ends, the PH_TIMEOUT line (`data-fig-focus="timeout"`, rose: an error).
- **A-UVM-6 Scoreboards (`UvmPhasingDiagram@495`).** The lesson asks: "does `run_phase` end before or after the
  430 ns response reaches the scoreboard". Same idea and focal part: the end line, read against the response dot.
- **E-UVM-ML-1 Multi-Language (`UvmPhasingDiagram@467`).** "Predict when `run_phase` ends before you look at the
  timeline." Same focal part.

Before the reveal the component draws nothing of its own (the timeline is inside the prediction card's hidden
part), so the default state has no focal part (G14 found nothing to report; accepted under S1).

## What changed in the look

- The frame is a figure panel (`className="fig-panel"` on the kit `VisualFrame`).
- The timeline sits in a recessed, opaque well (`bg-card` under `--fig-well`, inset shadow; S7, S12), not a flat
  card on the amber prediction card.
- The focal end line is 2.5 wide in the foreground colour (was 1.5) with a soft glow band behind it (`fig-fx`), and
  its label is semibold. In a timeout run the PH_TIMEOUT line takes that place in rose, with a rose glow.
- The objection count is the cyan lit trace (active: the phase is held open): the 2.5 line over a 6-wide
  `fig-trace` band (`fig-fx`). Raise ▲ takes the cyan text hue.
- The last response is a state: emerald dot and text when checked, a rose ring (card-filled) and rose text when
  lost.
- Drain time has no protected meaning (a time span), so it is neutral: a hatch in the secondary neutral and a dashed
  neutral top edge (it was amber, which means testbench). The other three sides of the old dashed box are drawn by
  the trace, the axis and the end line, so only the top edge is drawn now; the old box's own edge measured 2.2 to
  3.0:1 against its hatch and the lines on it (G5).
- ▼ drop and ◆ phase_ready_to_end are neutral (were slate and violet; violet means design, the hook is in the
  scoreboard). The axis and ticks are the secondary neutral at 1.5 (they were `stroke-border`, under 3:1 in light).
- Labels keep clear of the focal line and of each other: the end label goes left of the line when it would run
  past the right edge, the response label takes the side of its dot that the end line does not cross (or the left
  of the end line), "drain" moves left and up when the end line would cross it, and ▼ sits just left of the step
  down instead of on the trace (G12 and G5 found ▼ on the trace and the drain box in the first gate round).
- Phones: below a 685 px box (where the 9-unit labels of the 560-unit drawing would fall under 11 px) the drawing is
  laid out at 1 unit = 1 px from the measured box width, with 11 px labels and 13 px glyphs; from 685 px up it is the
  560-unit drawing as before. The text, the aria-label and the DOM order are the same in both layouts.
- The scoreboard verdict line: ok is the emerald fill and text; error is the rose fill and text; the "warn" case
  (the false pass of "Ends at 0 ns" and "Raise too late") is rose too, with its "!" glyph kept (it was amber). All
  sit on `bg-card`, so the amber card does not show through.
- The objection-trace disclosure sits on `bg-card` (was `bg-muted/20` over the amber card); its log stays the dark
  code screen (S5).
- The five code-line toggles (timeout, drain, raise, drop, hook) on the code screen: the filled `bg-primary` button
  with `text-primary-foreground` and a `ring-code-foreground` focus ring, as `MethodologyPhaseVisualizer` and
  `UVMTreeExplorer` have (S14). They were literal cyan outline buttons. `min-h-7` kept.
- Unchanged: the kit `CodeTrace`, `SegmentedControl`, `PredictionPrompt` and `VisualFrame` (S8), every word,
  aria value, role, title, test id and behaviour.

## Proof that words and behaviour are unchanged

jsdom (Vitest), the base file from `0d2a422a7` in a scratch copy rendered beside the new file; at every step every
`aria-*` value, role, title, test id, id (useId values normalised), name, type, tabindex, disabled, hidden, open,
value and checked state, and all text compared. A scripted walk (each of the 6 scenarios × each of the 4
predictions and "Reveal without predicting", every code toggle before the reveal, the trace disclosure, every code
toggle twice after) plus 10 seeded walks of 120 clicks and keys over every button, radio, input and summary:
**1,834 states (624 scripted), 0 differences**. It catches a change: with "response lost" altered in a copy it
reported 15 differences. Run again on the committed file: 0 differences. jsdom has no `ResizeObserver`, so the
walks render the wide layout; the phone layout uses the same JSX text, and the gate's G2 (strings in the default and
revealed states, every width) found 0 differences. Scripts were scratch files, removed, not committed.

## Heights (outer height of the frame, CSS px)

From the capture tool (`--states all --max-states 20`, 15 states, 390 and 1440, both themes, all three embeds; the
three embeds measure the same).

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 2008 | 2008 | 1203 | 1203 |
| s01 to s12 (assumptions, scenarios, toggles, an option picked) | as before | as before | as before | as before |
| s13 lock in prediction (revealed) | 3018 | 3077 | as before | as before |
| s14 objection trace open | 3210 | 3269 | as before | as before |

Default matches the reserved heights (mobileHeight 2008, height 1203). The only growth is the revealed timeline at
390, +59 px, because its labels went from about 5 px to 11 px (the drawing is now 150 px tall at 1:1 where it was
about 92 px at 0.54 scale). At 1440 the smallest timeline text is 11.22 px, as before.
Extra states (scratch Playwright script, no BEFORE pair, each scenario locked in): 390 px 2461 to 2701; 1440 px 1641
to 1829; smallest timeline text 11 px at 390 and 11.22 px at 1440 in every scenario.

## Evidence

- `test-results/design-previews/batch-8/UvmPhasingDiagram/after/<lesson>/`: 60 captures each, 0 errors, sheets and
  before|after compare sheets for all three embeds.
- `test-results/design-previews/batch-8/UvmPhasingDiagram/after/extra-I-UVM-1C-final/`: each of the six scenarios
  revealed, timeline and frame, 390 and 1440, both themes, after the last edit.
- Looked at: 1440 dark revealed (Healthy test, edited), 390 light revealed, the compare sheets of 1C (light) and
  E-UVM-ML-1 (dark), and all six scenario timelines at 390 and 1440 in both themes after the last edit.

## Gate results (each from an unmodified run after the last edit)

| Embed | Last line |
| --- | --- |
| `I-UVM-1C_UVM_Phasing/index.mdx` `UvmPhasingDiagram@363` | `PASS — every required gate passed` |
| `A-UVM-6_Scoreboards_and_Reference_Models/index.mdx` `UvmPhasingDiagram@495` | `PASS — every required gate passed` |
| `E-UVM-ML-1_Multi_Language_Verification/index.mdx` `UvmPhasingDiagram@467` | `PASS — every required gate passed` |

G5 min text 5.49:1, min mark 3.46:1; G6 0 phone text under 11 px; G12, G13, G14, G17 0 findings. The first round
failed G5 and G12 in all three (▼ on the trace, the drain box's edge); fixed as above. A second round did not run
the right gates (the shared scratch runner had been overwritten by another job); the third round is the one above.

## Decisions a reviewer may overturn

1. Five filled `bg-primary` toggles on the code screen: the rule for action buttons (S14), but they are now the
   brightest things in the default state. A quieter outline on the code screen is the alternative.
2. The "warn" verdict (a false pass) is rose: S10 calls a stop caused by a fault an error. Neutral is the other
   reading, since the log line is a UVM_INFO.
3. Drain is neutral, not amber.
4. The phone layout measures the box width and lays the timeline out again (a short re-render after the reveal);
   the drawing is not two SVGs.
5. In "Lost response" the response label stands left of the end line, under the end label, while its rose ring is
   right of the line (at 1440 and 390): the label does not fit right of the ring in the drawing.

## Unresolved

- ▼ and ◆ are small glyphs; in "phase_ready_to_end" at 390 the two ▼ (400 and 430 ns) sit side by side.
- Kit requests (S8): `PredictionPrompt` still paints its card and verdicts with literal amber, emerald and rose.
- Not changed: the base 1440 placement of "■ run_phase ends" (right of the line) moved left of the line in "Lost
  response" because the width estimate (0.6 em) is conservative.

## Closing stage

Component commit: "Figures batch 8: UvmPhasingDiagram closing fixes" (`src/components/diagrams/UvmPhasingDiagram.tsx`
only). The unit tests did not change: no class constant they read changed.

### What was done per ruling

- **V2, the five code-line toggles (findings 8, 18, 35).** They are now outline chips in the code screen's inks, the
  look of `MultiAgentCoordinationVisualizer`'s suspect buttons: at rest `border-code-muted text-code-muted`; a toggle
  whose line differs from the scenario's own value ("edited") takes `border-primary` and the brighter code ink with a
  `bg-code-foreground/20` fill. The buttons have no pressed state (no aria change was allowed), so "edited" is the
  one marked state; it is marked by the primary border, not by lightness alone. Focus ring `ring-code-foreground`,
  `min-h-7` kept (the constants are `CODE_LINE_CHIP`, `CODE_LINE_CHIP_REST`, `CODE_LINE_CHIP_EDITED`).
- **V1, the false-pass verdict (findings 7, 28).** The "warn" line ("! UVM_INFO ... passes without sending any
  traffic") is now the rose body at rest strength: `border-fig-rose`, the rose body gradient at 0.4 of the object
  alphas (as Telemetry's verdicts), `text-foreground`; the "!" stays. UVM_ERROR and UVM_FATAL keep the flat rose fill
  with rose text; the ok line is unchanged.
- **V10, the timeline (findings 5, 6, 19, 20, 27).**
  - "✕ response lost" stands beside its ring. The response label's width estimate is now 0.52 em a character
    (measured in Chromium: about 0.48), so at 1440 and 768 it fits right of the ring. Where it cannot (the narrow
    drawing at 390 and 360, about 60 px right of the end line), it stands on the ring's own row left of the end line,
    and the end label moves down beside the middle of the line, so it is no longer read as the end label's second line.
  - The focal end line (and PH_TIMEOUT) is drawn over the other marks on a 5-wide halo in the well's colour (`stroke-card`
    with the `--fig-well` tint over it, both `fig-fx`, so the gate does not count the halo as a mark): the trace no
    longer shows through the dashes. Where the response dot sits on the line ("phase_ready_to_end", 430 ns) the line
    and its halo stop 9 units either side of the dot, so the dot is whole.
  - The narrow drawing is laid out at 1 unit = 1 px down to a 240 px box (was 260): 11 px text at 360 (box 250).
  - The narrow drawing is 150 units tall at every narrow width, so in the 560 to 684 px branch the SVG is as tall as its
    rows (768: 618 x 150, was 618 x 188 with an empty band). The 684/685 step to the wide drawing remains.
  - Finding 20's tight rows: the end and timeout labels moved up 3 units and ◆ down 3 to 5, so the probe below finds
    no touching labels.

### Proof that words and behaviour are unchanged

Scratch Vitest (jsdom), the batch-head file (`HEAD` before this commit) against the new file, in three layouts (no
ResizeObserver, a stubbed 280 px box, a stubbed 600 px box, so the narrow layout's words are compared too: finding 26):
one scripted walk (each scenario, each code toggle, each prediction and the reveal without one, the trace disclosure,
each toggle twice after) and five seeded walks of 120 clicks. Every aria value, role, title, test id, id, name, type,
tabindex, disabled, hidden, open, value, checked state and all text compared: **834 states per layout, 0 differences**
in all three. A copy with one changed word and one changed aria-label gave 834 differences per layout. Scratch, not
committed.

### Heights (outer height, CSS px)

| State | 390 | 768 | 1440 | Reserved |
| --- | --- | --- | --- | --- |
| default, all three embeds | 2008 | not measured | 1203 | 2008 / 1203 |
| revealed, Lost response | 2481 | 1579 | 1641 | |
| revealed, phase_ready_to_end | 2701 | 1747 | 1829 | |
| revealed, Ends at 0 ns | 2461 | 1580 | 1642 | |
| revealed, Never dropped | 2557 | 1580 | 1642 | |

The revealed heights at 390 and 1440 are those of the batch's own extra states (2461 to 2701, 1641 to 1829).

A geometry probe (scratch Playwright, the reviewer's measure function) over the six scenarios at 1440, 1280, 768,
700, 600, 390 and 360: smallest timeline text 11 px (11.22 at 1440), no label cut by the SVG edge, no overlapping or
touching labels, no label crossed by the end line, no dot over a label.

### Gate results (each from an unmodified run after the last edit)

| Embed | Last line |
| --- | --- |
| `I-UVM-1C_UVM_Phasing/index.mdx` `UvmPhasingDiagram@363` | `PASS — every required gate passed` |
| `A-UVM-6_Scoreboards_and_Reference_Models/index.mdx` `UvmPhasingDiagram@495` | `PASS — every required gate passed` |
| `E-UVM-ML-1_Multi_Language_Verification/index.mdx` `UvmPhasingDiagram@467` | `PASS — every required gate passed` |

G2 0 differences; G5 64 texts min 5.49:1 (5.50:1 at A-UVM-6), 62 marks min 3.46:1; G6 0; G7 0; G11 to G17 0 findings.
The first run (I-UVM-1C) failed G5 (halo lines measured as marks, 1.02:1) and G17 (the halo read as the focal outline,
1.03:1); the halo lines then took `fig-fx`, which changes nothing on screen outside forced colours, and all three
runs above came after that edit.

### Evidence and what was looked at

`test-results/design-previews/batch-8/UvmPhasingDiagram/close/`: the revealed timeline and verdict of "Lost response",
"phase_ready_to_end", "Ends at 0 ns" and "Never dropped" at 390, 768 and 1440 in both themes (24), the code screen at
rest and with one edited chip under keyboard focus at 390 and 1440 in both themes (8), and `heights.json`.
Looked at: Lost response 390 light, 768 dark, 1440 dark; phase_ready_to_end 390 light, 1440 dark; Ends at 0 ns 390
dark, 1440 light; Never dropped 768 light, 390 dark; the edited chip with focus at 1440 light; the code screen at rest
at 390 dark.

### Left as it was

- The wide drawing (685 px up) keeps its 170-unit height, with an empty band under the ◆ row (outside V10's branch).
- In light the edited chip's `border-primary` (200 88% 31%) on the dark code screen is quieter than in dark; the
  brighter ink and fill carry it too.
