# Batch 13, second stage: sva-sampling

File: `src/components/visualizers/SvaSequenceWaveformVisualizer.tsx`, the sampling lab (`initialPreset="flop-output-low"`,
F3B index @744), with one new unit test in `tests/components/SvaSequenceWaveformVisualizer.test.tsx`.

## What changed

- **Frame:** the figure panel (`fig-panel`), as the trace lab in the same file has it.
- **Region lanes:** on one opaque recessed stage, with a label column and row rules like the waveform's. The text is
  11 to 12 px (was 10 to 12). A row is 20 px high (was 22), and the lab's gaps are 14 px (was 16), to pay for the stage.
- **Alignment:** the lanes are centred like the waveform. Before, at 1440, they stood 211 px to the left of the edges
  they belong to; now both drawings start at the same x at 390, 768 and 1440.
- **Focal part:** the column of the edge on screen, its three regions in one raised neutral body with a 2 px foreground
  ring (S11), marked `data-fig-focus="current-slot"`. There is one in every state.
- **Lane colours:** sample violet, pass emerald, fail rose, differing prints amber (the key says "Amber"), all through
  the figure text tokens. Hidden values take the full secondary text colour (they were at 60%).
- **Disabled:** neutral in the lanes, in the marker row and on the reveal card (S10; it was sky). The marker's tone
  changed from `info` to `vacuous`, which only sets the glyph's colour; its glyph and label are the same.
- **Reveal card:** flat and opaque, in emerald or rose, with foreground text (S15).
- **Controls (S14):** "Lock in" is the filled primary button; radios and the slider take `accent-primary`; a chosen
  answer takes the primary border and tint. "Add disable iff (rst)" is an outline button, with the primary tint while
  the clause is on. The prediction card keeps its amber look through the amber tokens.

No literal palette class is left in the sampling lab. The trace lab's code was not edited; its literal classes remain.

## Measured

| Width | Default height before | After | Reserved |
| --- | --- | --- | --- |
| 390 | 1495 | 1497 | 1495 |
| 768 | not measured | 1113 | 1111 |
| 1440 | 1087 | 1089 | 1087 |

A script walked 19 states at 390 and 1440 in both themes, before and after (76 views): right and wrong answers, skips,
every edge revealed, with and without `disable iff`, and `q` starting at x. The text is the same in all 76. So is every
attribute the script compares, which leaves out class, style, ids, `data-fig-*` and svg geometry and paint; the only new
elements are the drawing's own svg shapes. Every view has the panel and one focal part, with no sideways overflow and no
console error. Revealed states are 4 px taller than before.

## Gates (`--only`, after the last edit)

| Embed | Result |
| --- | --- |
| F3B index @744 | PASS: G2, G5 (min 6.40:1 text, 3.83:1 marks), G6, G7, G11 to G17, 0 findings |
| F1C index @253 (frozen) | PASS (0 baseline, 0 new) |
| E-AI-1 index @390 | PASS, 0 findings |

- The first F3B run failed G5: the row rules between the lanes counted as marks (1.17:1). They are decoration, so they
  now carry `fig-fx`, as DESIGN.md section 14 asks.
- G1 is skipped with `--only`. The frame matched `.fig-panel` in all 76 views.
- G14 passes with 0 findings. The gate prints no changed-pixel percentage on a pass, so none is recorded here.
- The gate prints G15 "KIT NOTE" lines for the waveform's toggle cells and edge numbers. They are kit parts.

Unit tests: this component 24 pass, after the last edit; `lazy-mdx-heights` 28 and `a11y-phase0` 14 pass, before the
`fig-fx` edit. eslint on both files and tsc: no errors.

## Looked at

The images cover default, answer chosen, ready to lock, right and wrong reveals, a failing edge, the disabled states, all
edges revealed and `q` at x, at 390 and 1440 in both themes. Not opened as images: edge 1 open and skipped, the trace
just after a reset, and edge 0 with `q` at x (open and revealed); the script checked those. The trace lab was gated, not
captured before and after.

## Left

- The waveform's axis numbers (10 px) and the `q≠` note (9 px) are kit text under 11 px (S8). The gate reports no G6
  finding for them.
- The "q before edge 0" control is the kit's segmented control and keeps its cyan look (S8).
