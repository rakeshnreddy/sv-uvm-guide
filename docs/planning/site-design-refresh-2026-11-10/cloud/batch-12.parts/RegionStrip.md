# scheduler/RegionStrip (batch 12)

File: `src/components/visuals/scheduler/RegionStrip.tsx` (shared part). The brief named DeferredReportVisualizer and TestbenchDriveComparison as its users. In the code only TestbenchDriveComparison imports it: F3C `@355` and F2E `@256`, with three strips each. DeferredReportVisualizer defines its own local `RegionStrip` function and does not use this file. I gated its two embeds anyway (F3B `@1383`, F2C flow-control `@884`).

## Closing stage

Job shadow-b. Commits `87ebd3b12` and `fd4f8f0fa` (both "Figures batch 12: RegionStrip closing fixes").

### F1: invalid shadow value

- Four shadows used `hsl(var(--fig-obj-highlight)/0.6)` or `/0.5`: the read segment, the write segment, the collide segment (whose declaration also holds the rose glow) and the collide box. The browser dropped every one of those declarations, so the rose glow never painted either.
- Now: the token alone, `hsl(var(--fig-obj-highlight))`, in all four.
- Glow: on the page after the first edit, the glow (`0 0 10px 1px`) belonged only to the collide segment. Of the six strips, only the `din = 7` race card's Active segment has it, at 390 and 1440 in both themes, and the probe measured no other segment with an outer shadow. But once it painted it reached under the amber `din` mark just above the rail. G5 then failed in light at 4.15 and 4.23:1, where the base was 4.66:1 (I confirmed the base figure by running the same gate against the live site). The second commit softens the glow to `0 2px 5px 0` (no spread, pushed down), never an alpha on the token. G5 is back to 4.66:1 on both embeds.
- The inset highlights add a 1 px lit top rim to the lit segments and to the collide box. No ring or focal mark was added. The collide box stays the strip's one point.
- grep at the end: no `fig-obj-shadow)/` or `fig-obj-highlight)/` left in the file.
- Words and behaviour: the diff changes only `shadow-[...]` class tokens. With those removed, the old and new lines are identical. I did not run a jsdom render comparison: class tokens cannot change words, aria, roles or behaviour.

### Looked at

- BEFORE: `test-results/design-previews/batch-12/RegionStrip/before-F3C`, `before-F2E` (390 and 1440, both themes, default plus 3 operated states, the last one after Lock in prediction).
- AFTER (after the last edit): `close/F3C` and `close/F2E` (same states, with compare sheets), plus `close/F3C-probe/strip{0,1,2}--{390,1440}-{dark,light}.png` (each strip after the reveal) with `probe.json` (the computed ::before and ::after box-shadows of every segment).
- Compared with the before images, the strips look the same apart from a faint top rim on the lit bars and a soft rose glow under the Active bar of the race card. The labels stay clear of the glow in both themes.
- Seen, not changed (outside this job's brief, for the lead): in the race card the collide box sets the amber `din` mark (◆) on a rose body, which S15 rules out. The violet and amber mark hues carry the read and write meaning, so recolouring them is a design call I did not make. Also, the strip's well (`well` in TestbenchDriveComparison.tsx, not this file) lets the rose card show through at its rounded corners.

### Heights (default state, CSS px; reserved TestbenchDriveComparison 462 desktop, 688 mobile)

| Embed | 390 dark / light | 1440 dark / light |
| --- | --- | --- |
| F3C @355 | 688 / 688 | 462 / 462 |
| F2E @256 | 688 / 688 | 462 / 462 |

They are the same before and after the edits. The strips draw only after the reveal.

### Gates (`--only`, base `822afc4`, local server, after the last edit)

- F3C `TestbenchDriveComparison@355`: PASS, every required gate (G5 min 4.66:1). REVIEW G14 "No drawing isolated in the default state or after the first reveal" at 1440 dark and light (accepted under S1).
- F2E `TestbenchDriveComparison@256`: PASS, every required gate (G5 min 4.66:1). The same G14 REVIEW notes.
- F3B `DeferredReportVisualizer@1383`: 10 of 11 pass. FAIL G14 "first drawing pixels (0.00% changed (floor 5.5%))". This component has no change in the batch: its default drawing is the base's own.
- F2C flow-control `DeferredReportVisualizer@884`: 10 of 11 pass. The same G14 0.00% finding, for the same reason.
- Before the glow was softened, both TestbenchDriveComparison embeds failed G5 (2 `din` samples below the floor in light). This is recorded above and is fixed.

### Checks

- vitest `tests/components/scheduler-visuals.test.tsx`: 19 of 19 passed after the last edit (the earlier run with the other three scheduler test files: 112 of 112).
- eslint on the file: clean. `npx tsc --noEmit -p .`: no errors.
