# Job clocking: H9, `ClockingBlockSkewVisualizer`

Embeds: F4C index @570 and I-SV-3A coverage-options @66. Base 4fe22bf15d47.

## What the note says, and the look it gets

The note appears once a prediction is locked in or revealed. It always says one thing: the value `cb.dout` holds at
edge 3, its sample point, and why the `@(cb)` read sees it. It has two forms.

| State | Text | Look |
| --- | --- | --- |
| Code compiles | value, sample point, reason | neutral |
| `##1` with no default clocking | the same, plus "(This assumes you fix the compile error in the drive line first.)" | neutral |

Neither form is an error or a clean end. The `@(cb)` read cannot race in the model (`readClockvar` returns
`race: false` for it). In the second form the fault is the compile error, which has its own rose alert under the
timeline; the note gives the value that holds once it is fixed. So no state of the note is rose or emerald.

Change: `border-info/60 bg-fig-info-fill` became `border-border bg-card`. The rim, shadow, padding and words are as they
were. The panel is now opaque on the amber card (S7).

## Measured

| | Before | After |
| --- | --- | --- |
| Body, dark | rgba(13, 162, 231, 0.13) | rgb(20, 23, 31) |
| Body, light | rgba(13, 162, 231, 0.13) | rgb(255, 255, 255) |
| Border, dark | rgba(62, 189, 239, 0.6) | rgb(44, 49, 58) |
| Border, light | rgba(9, 102, 149, 0.6) | rgb(223, 226, 231) |
| Note height at 390 (value, compile error) | 118, 138 | 118, 138 |
| Note height at 1440 (value, compile error) | 58, 78 | 58, 78 |

Default height of both embeds, before and after: 1906.8 at 390 (reserved 1907) and 1242 at 1440 (reserved 1242).

## Checks

- Gate with `--only`, run after the last edit, both embeds: G2, G5, G6, G7, G11, G12, G13, G15, G16 and G17 pass. G14 fails
  with "first drawing pixels 0.00% changed (floor 5.5%)", so each run ends FAIL, 1 of 11. That is the S19 line: recorded,
  not chased.
- Unit tests: 9 of 9 pass, one of them new (the note is neutral with and without the compile error, and the alert is rose).
- eslint on both files: clean. tsc: clean.
- Looked at, before and after, 390 and 1440, both themes: the value state in both lessons, and the compile-error state in
  F4C only (same component, same props). The crops start at the prediction card, so the rose alert above it was checked
  in the source and the unit test, not in an image.

## Left

Outside this brief and unchanged: the `cb.dout` row of the timeline (`fill-fig-info-fill stroke-info`) is info blue too.
It marks a signal, not a result, so S10 does not clearly cover it.
