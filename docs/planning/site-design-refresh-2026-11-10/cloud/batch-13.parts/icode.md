# icode (batch 13, H8, finding C13)

Commit `200e4f1db`. Files: `src/components/ui/InteractiveCode.tsx`, new `tests/components/InteractiveCodeMinimap.test.tsx`.
No edits from the interrupted run were in these files.

## What changed

- The Monaco option `minimap.enabled` was always true. It is now false while the code screen's inner width, which is the
  editor's width, is under 640 px (`MINIMAP_MIN_WIDTH`), and true from 640 up. A ResizeObserver keeps it current.
- The clipped fragment (`fi…;`) was a label the minimap draws. The same fault showed in the default state of
  F4B (`si…;`, `ma…;`, `sl…;`) and B-AHB-2 (`p…;`), and is gone there too.
- At 390 the code takes the freed room, so its lines wrap later. No word changes.

## Measured (Chromium, local server, before and after the edit)

| Editor width | Viewport | Minimap before | Minimap after |
| --- | --- | --- | --- |
| 322 | 390 (all three embeds, both themes) | 31 px | 0 |
| 616, 636 | 700, 720 (F2D, dark) | not measured | 0 |
| 656, 676, 684 | 740, 760, 768 (F2D, dark) | not measured | 66, 68, 69 px |
| 668 | 1024 (F2D, dark) | not measured | 67 px |
| 764 | 1440 (all three embeds) | 77 px | 77 px |

Resizing an open page from 1440 to 390 and back turns the minimap off and on again (F2D, dark).

| Default height, 390 / 1440 | Reserved | Before | After |
| --- | --- | --- | --- |
| F2D `@1534` | 701 / 661 | 701 / 661 | 701 / 661 |
| F4B `@335` | 681 / 641 | 681 / 641 | 681 / 641 |
| B-AHB-2 `@99` | 701 / 661 | 701 / 661 | 701 / 661 |

The reserved values are the registry's, or the embed's own as batch 12 measured them (`batch-12.parts/InteractiveCode.md`).
F2D Step 2 is 681 / 661 before and after.

At 1440 the before and after images have 0 changed pixels: F2D Steps 1 and 2 in both themes, F4B and B-AHB-2 in dark.
F4B and B-AHB-2 at 1440 in light have no before image.

## Gates (`--only`, base `4fe22bf15`, after the last edit)

- F2D `InteractiveCode@1534`: PASS, every required gate (G2 0 differences, G5 min 6.43:1 texts, 3.94:1 marks).
- F4B `InteractiveCode@335`: PASS, every required gate (G2 0 differences, G5 min 6.40:1).
- B-AHB-2 `InteractiveCode@99`: PASS, every required gate (G2 0 differences, G5 min 6.46:1).
- Each also has the REVIEW note G14 "No drawing isolated" at 1440, dark and light (S1).

## Looked at

F2D Step 2 at 390 (before and after) and 1440 (after), and the F4B and B-AHB-2 default states at 390 (before and
after), all in both themes. Images: `test-results/design-previews/batch-13/InteractiveCode/`.

## Checks

- vitest: `InteractiveCode*` (4 files) and `a11y-phase0`: 30 of 30, 6 of them new. eslint clean on both files. tsc 0 errors.

## Left

- The other four embeds (I-SV-2B randomization-methods, I-UVM-3B, E-INT-1, E-PERF-1) were not opened or gated. They use
  the same component. The brief excludes E-PERF-1.
