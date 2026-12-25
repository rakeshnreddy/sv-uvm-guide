# axi-id (batch 13, H5, finding C8)

Files: `src/components/visualizers/AxiIdOrderingVisualizer.tsx`, `tests/components/AxiIdOrderingVisualizer.test.tsx`.
No edits from the interrupted run were in these files.

## What changed

- **The waveform panel is opaque and recessed (S7, S12).** The kit's `CycleWaveform` panel is a glass panel inside the
  frame's glass panel, and the site's rule for that nesting makes it transparent. The component now passes a paint-only
  class (`WAVE_SCREEN`): `bg-card` under the well tint, with the same inset shadow as the play tray below it. The
  classes are marked important because the nesting rule outranks a plain utility. The hairline is the panel's own.
- It applies to both drawings: the channel order (five situations) and read after write. The kit was not edited.
- No word, aria value or behaviour changed. A new unit test checks the panel's classes in all six situations.

## Measured (Chromium, local server, before and after the edit)

| | Before | After |
| --- | --- | --- |
| Panel background, light / dark | transparent | `rgb(255,255,255)` / `rgb(20,23,31)` |
| Panel shadow | none | inset, as the play tray |
| Panel size, same ID and two masters, 390 / 1440 | 298x300 / 716x268 | the same |
| Panel size, read after write, 390 / 1440 | 298x520 / 716x488 | the same |
| B-AXI-3 default height, 390 / 1440 (reserved 851 / 589) | 851 / 589 | 851 / 589 |
| F3 default height, 390 / 1440 (reserved 1089 / 723) | 1089 / 723 | 1089 / 723 |
| B-AXI-3 height after Lock in, 390 / 1440 | 1649 / 1163 | 1649 / 1163 |
| F3 height after Lock in, 390 / 1440 | 1843 / 1273 | 1843 / 1273 |

## Gates (`--only`, base `4fe22bf15d47`, after the last edit)

- B-AXI-3 `AxiIdOrderingVisualizer@294`: PASS, every required gate. G2 0 differences; G5 text min 5.58:1, marks 5.61:1.
- F3 `AxiIdOrderingVisualizer@512`: PASS, every required gate. G2 0 differences; G5 text min 5.61:1, marks 5.61:1.
- Both print kit notes only (S8): bus values 10.5 px and edge numbers 10 px, faint row rules and edge guides.

Unit tests: 16 of 16 pass. eslint: clean on both files. tsc: clean.

## Looked at

390 and 1440, both themes. After Lock in, before and after: B-AXI-3 (same ID) at both widths, F3 (two masters) at 390;
F3 at 1440 after only. After only: B-AXI-3 with an illegal transfer, and read after write. Not captured: the other three
situations (different IDs, write responses, write data), which use the same drawing and class.

## Left

At 390 the waveform still runs past the scroller's edge, as in the base (S17). Nothing else is open.
