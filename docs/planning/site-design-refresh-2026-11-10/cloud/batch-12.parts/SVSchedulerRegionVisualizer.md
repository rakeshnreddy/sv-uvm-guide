# SVSchedulerRegionVisualizer (batch 12)

File: `src/components/visualizers/SVSchedulerRegionVisualizer.tsx`. Embeds: F3B `@524` (next-region tour), F3B `@829` (clocking-drive), F4C `@1152` (program-reactive).

## Closing stage

Job shadow-b, commit `3d618d779` ("Figures batch 12: SVSchedulerRegionVisualizer closing fixes").

### F1: invalid shadow value

- Three box-shadows used `hsl(var(--fig-obj-shadow)/0.5)`: the region-map well (`WELL`, line 138), the queue list (`WELL_BORDERED`, line 140) and the simulation log (line 708). The browser dropped each whole declaration, so the wells had no inner shade and `WELL` had no hairline either.
- Now: `inset_0_1px_4px_hsl(var(--fig-obj-shadow))` in all three (the token alone; the 0.5 factor replaced by a smaller offset and blur, 2px 6px to 1px 4px). `WELL` keeps its `inset_0_0_0_1px_hsl(var(--border))` hairline, which now paints (S12: the parts' own hairline).
- Computed on the page after the edit (Playwright, F3B, $display scenario revealed and stepped): log and queue list carry `rgba(3,4,8,0.62) 0 1px 4px inset` in dark and `rgba(43,60,100,0.32) 0 1px 4px inset` in light. No ring and no outer shadow was added, so no new focal mark appears (S3, S11).
- All three paint only after the reveal; the default state is unchanged.
- grep at the end: no `fig-obj-shadow)/` or `fig-obj-highlight)/` left in the file.
- Words and behaviour: the diff changes only three `shadow-[...]` class tokens. With those tokens removed, the old and new lines are identical. I did not run a jsdom render comparison: a class-token-only diff cannot change words, aria, roles or behaviour.

### Looked at

- BEFORE: `test-results/design-previews/batch-12/SVSchedulerRegionVisualizer/before-F3B`, `before-F4C` (390 and 1440, both themes, default plus 4 operated states).
- AFTER: `close/F3B_Scheduling_Regions`, `close/F4C_Clocking_Blocks` (default plus 6 operated states, with compare sheets), and `close/log` (the simulation log after the $display scenario is revealed and stepped, 390 and 1440, both themes).
- Side by side, before and after: the @524 revealed ladder well at 1440 in dark and light, and the @1152 revealed well at 390 in light. After the edit the well reads as recessed, with a hairline and a soft top shade, and it is not heavy in either theme. The log stays the dark code screen in both themes, with a faint inner top shade.

### Heights (default state, CSS px; reserved in lazy-mdx-interactives.ts)

| Embed | 390 dark / light | 1440 dark / light | Reserved (mobile / desktop) |
| --- | --- | --- | --- |
| F3B @524 (next-region) | 1232 / 1232 | 775 / 775 | 1232 / 775 |
| F3B @829 (clocking-drive) | 1640 / 1640 | 993 / 993 | 1640 / 993 |
| F4C @1152 (base) | 1134 / 1134 | 793 / 793 | 1134 / 793 |

They are the same before and after the edit.

### Gates (`--only`, base `822afc4`, local server, after the last edit)

- F3B `SVSchedulerRegionVisualizer@524`: 10 of 11 pass. FAIL G14 "first drawing pixels (0.00% changed (floor 5.5%))" at 1440 dark and light.
- F3B `SVSchedulerRegionVisualizer@829`: 10 of 11 pass. Same G14 finding.
- F4C `SVSchedulerRegionVisualizer@1152`: 10 of 11 pass. Same G14 finding.
- G2 found 0 differences in default and revealed strings. G5 had 0 below the floor (min 5.76:1 text, 3.99:1 marks). G7 found 0 new literal paints.
- About G14: this batch's base (checkpoint 57) already has the component in the new look, and the edit leaves the default state alone, because the wells paint only after the reveal. So the default drawing is the same as the base's, and the gate reports 0.00%. DeferredReportVisualizer has no change in this batch and gets the same 0.00% finding (see RegionStrip.md). I recorded this and did not chase it, in the spirit of S1. It is for the lead to accept.

### Checks

- vitest `tests/components/SVSchedulerRegionVisualizer.test.tsx`, `scheduler-visuals.test.tsx`, `DeferredReportVisualizer.test.tsx` and `a11y-phase0.test.tsx`: 112 of 112 passed.
- eslint on the file: clean. `npx tsc --noEmit -p .`: no errors.
