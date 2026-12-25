# region-strip (batch 13, H4, finding C7)

Files: `src/components/visuals/scheduler/RegionStrip.tsx`, `src/components/visuals/TestbenchDriveComparison.tsx`,
`tests/components/scheduler-visuals.test.tsx`. No edits from the interrupted run were in these files.

## What changed

- **S15, marks.** Only `RegionStrip` knows which region holds both a read and a write, so the fix is there. In such a
  region both marks (`▼ q<=din`, `◆ din`) take the foreground colour. A mark alone in its region keeps violet or amber.
- **S15, error cause.** The name of the shared region (`Act` in the `din = 7` card) takes the error text hue. I read
  "the error cause" as this name, because the card's note says the write is "in Active, the same region where the DUT
  flop reads din". C7 itself names only the two marks.
- **S7, wells.** The strip's well is opaque: `bg-card` under the well tint, with the same inset shadow as before.
  All three strips get it.
- `RegionStrip` has one importer, `TestbenchDriveComparison` (F2E `@256`, F3C `@355`). `DeferredReportVisualizer`
  defines its own local function of the same name, so it was not captured or gated.
- No word, aria value or behaviour changed (G2: 0 differences on both embeds). A new unit test covers the marks, the
  region name and the wells.

## Measured (Chromium; before = live site, after = local server)

| Value | Before | After |
| --- | --- | --- |
| Well background colour, dark / light | `rgba(3,4,8,0.12)` / `rgba(71,92,133,0.016)` | `rgb(20,23,31)` / `rgb(255,255,255)` |
| Marks in the shared region, dark | violet `rgb(195,175,253)`, amber `rgb(252,210,105)` | both `rgb(234,236,241)` |
| Marks in the shared region, light | violet `rgb(94,34,191)`, amber `rgb(145,67,8)` | both `rgb(21,27,40)` |
| `Act` in the race card, dark / light | foreground | `rgb(253,155,168)` / `rgb(176,17,57)` |
| Strip heights (three cards) | 110, 84, 84 | 110, 84, 84 |
| Default height, 390 / 1440 (reserved 688 / 462) | 688 / 462 | 688 / 462 |
| Height after Lock in, 390 / 1440 | 2549 / 1685 | 2549 / 1685 |

The heights are the same on both lessons and in both themes.

## Gates (`--only`, base `4fe22bf15d47`, after the last edit)

- F2E `TestbenchDriveComparison@256`: PASS, every required gate. G5 text min 4.92:1, marks min 3.86:1.
- F3C `TestbenchDriveComparison@355`: PASS, every required gate. G5 text min 4.92:1, marks min 3.85:1.
- Both: REVIEW G14 "No drawing isolated in the default state or after the first reveal" at 1440, dark and light (S1).

## Checks

- vitest `scheduler-visuals.test.tsx`: 20 of 20. eslint on the three files: clean. `tsc --noEmit`: no errors.
- The load average stayed above 150 through all six waits. It came from other projects' processor work; memory, swap
  and disk were inside the limits, so the browser jobs then ran one at a time through the slots.

## Looked at

- F3C, the `din = 7` and `din <= 7` cards after Lock in, before beside after, at 390 and 1440 in both themes.
- F2E, the whole figure after Lock in: 1440 in both themes, 390 dark. F2E at 390 light was captured, not opened.
- The rose box is the only coloured part of its strip, and the card hue no longer shows behind the rail.

## Left

- In light the wells are nearly white, so they read as recessed only by the inset shade at the top edge.
- The values readout under each strip is 85% card colour, so a little card hue still comes through (visible in the race
  card). C7 names only the strips; not changed.
