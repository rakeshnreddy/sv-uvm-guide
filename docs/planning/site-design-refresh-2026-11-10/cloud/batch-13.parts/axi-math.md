# axi-math (batch 13, H10)

No source file changed. The cause is not in `src/components/visualizers/AxiMemoryMathVisualizer.tsx`, so this is a kit
and gate request. No edits from the interrupted run were in the file.

## The warning

- Text: `Warning: Extra attributes from the server: open`, at the `<details>` "Assumptions and limits".
- Element: `src/components/visual-system/FidelityBadge.tsx`, line 24 (used by `VisualFrame.tsx`, line 65). The
  attribute is `open`. The component never sets it.
- The server does not send it either: the HTML of the three lessons has 15, 8 and 29 `<details>` tags, none with `open`.
- Cause: the gate opens every `<details>` of the lesson (`openDetails`, `scripts/figure-gates/browser.cjs`, line 19,
  called at line 503) without waiting for React to hydrate the lazy interactives. If this one has not hydrated yet,
  React finds an `open` it did not render and calls it a server attribute. It is a race, so it comes and goes with load.
  The report of F2C flow-control found the same cause (its kit request 9).
- React prints this warning once per page load, at the first such element, so the component it names varies.
- Development only. The badge keeps its place and stays open; nothing on the page is wrong.

## Measured (Chromium, local server)

"Opened early" sets `open` on this one badge as soon as the parser has made it, with the gate's own context (stored
theme, reduced motion). Every row was run on B-AXI-2, B-AXI-5 and B-AMBA-F3, with the same result on each.

| Case | Runs per lesson | React warnings or errors |
| --- | --- | --- |
| Nothing opened, 390 and 1440, both themes | 4 | 0 |
| Opened early, 1440, both themes | 2 | 1 per load, naming `FidelityBadge` in `AxiMemoryMathVisualizer` |
| Opened early, badge served with `suppressHydrationWarning`, 1440, both themes | 2 | 0 |
| All `<details>` opened after hydration, 1440, both themes | 2 | 0 |

The third row patched the bundle in the browser only. The gate's exact order (open right after network idle) gave no
warning in 6 runs today, because all interactives had hydrated by then. Without a stored theme the early opening gave no
warning from this badge: React replaced the server HTML instead of hydrating it, and the badge ended closed.

Default height at 390 / 1440: 1330 / 787 on all three lessons, equal to the reserved 1330 / 787.

## Request (one is enough; the first is better)

1. Gate, `scripts/figure-gates/browser.cjs`, before line 503: wait until every `[data-lesson-article] details` has a
   key that starts with `__reactFiber`, then open them. The last row above used this wait. It covers any component's
   `<details>`, not only the kit's.
2. Kit: `suppressHydrationWarning` on the `<details>` of `FidelityBadge.tsx` line 24, and on that of
   `SequenceDiagram.tsx` line 285, which gave the same warning when all scripts were held back. A component's own
   `<details>` would still warn.

## Gates (`--only`, base `4fe22bf15d47`)

- B-AXI-2 `AxiMemoryMathVisualizer@143`: PASS, every required gate.
- B-AXI-5 `AxiMemoryMathVisualizer@426`: PASS, every required gate.
- B-AMBA-F3 `AxiMemoryMathVisualizer@405`: PASS, every required gate.
- Each: G2 0 differences; G5 text min 6.16:1, marks min 3.91:1; two G14 REVIEW notes "No drawing isolated" (S1).
- An `--only` run prints no G10 line, so these runs do not test the warning. The table above does.

Not run, because no source changed: unit tests, eslint, tsc.

## Looked at

The default state on B-AXI-2 at 390 and 1440, both themes: badge closed, layout as reserved. The bar across the 390
images is the site's sticky header, caught by the element screenshot.

## Left

The request above. Until one part is done, G10 can report this warning on any lesson with a kit frame when the
machine is busy.
