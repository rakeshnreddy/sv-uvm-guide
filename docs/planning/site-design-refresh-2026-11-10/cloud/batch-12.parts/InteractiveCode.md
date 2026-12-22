# InteractiveCode (batch 12)

`src/components/ui/InteractiveCode.tsx`, seven embeds in seven lessons. This batch had no drawing stage, so this file holds only the closing stage.

## Closing stage

Job InteractiveCode. Commit `d82700642` ("Figures batch 12: InteractiveCode closing fixes").

### F1: invalid shadow value

- `STEP_COUNTER` (the "Step N of M" counter) used `inset_0_1px_3px_hsl(var(--fig-obj-shadow)/0.35)`. The token already carries an alpha, so the browser dropped the whole box-shadow. On the live site (checkpoint 57) the counter's computed `box-shadow` is `none` in both themes at 390 and 1440, which means its hairline (`inset 0 0 0 1px hsl(var(--border))`) never painted either.
- Now: `inset_0_1px_3px_hsl(var(--fig-obj-shadow))`. No other change. Computed on the page after the edit: `rgba(3, 4, 8, 0.62) 0 1px 3px inset, rgb(44, 49, 58) 0 0 0 1px inset` in dark, and `rgba(43, 60, 100, 0.32) 0 1px 3px inset, rgb(223, 226, 231) 0 0 0 1px inset` in light.
- Weight: I compared the before and after images. The counter now reads as a recessed pill with a hairline rim and a soft top shade. In light it is faint and in dark it is a quiet well. Neither looks heavy, so I did not soften the blur or the offset. No ring appeared. The counter is not a focal part, and the step card stays the lit part (S3).
- The other shadow declarations in the file (`CODE_SCREEN`, `STEP_CARD`) already used the token with no alpha, so they did not change.
- grep at the end: no `fig-obj-shadow)/` or `fig-obj-highlight)/` left in the file.
- Words and behaviour: the diff is one line. If you take `/0.35` out of the old line, the old and new lines are identical. I did not run a jsdom comparison, because a class token change cannot change words, aria values, roles or behaviour. G2 passed on all seven embeds with 0 differences.

### Heights (default state, CSS px, the slot's children; reserved 661 desktop and 701 mobile)

| Embed | 390 dark / light | 1440 dark / light | live site (base), same widths |
| --- | --- | --- | --- |
| F2D @1534 | 701 / 701 | 661 / 661 | identical |
| F4B @335 | 681 / 681 | 641 / 641 | identical |
| I-SV-2B randomization-methods @313 | 701 / 701 | 661 / 661 | identical |
| I-UVM-3B virtual-sequences @99 | 721 / 721 | 661 / 661 | identical |
| B-AHB-2 @99 | 701 / 701 | 661 / 661 | identical |
| E-INT-1 @307 | 741 / 741 | 681 / 681 | identical |
| E-PERF-1 @178 | 781 / 781 | 681 / 681 | identical |

Every height matches the base, measured on the live site with the same probe. F4B, I-UVM-3B, E-INT-1 and E-PERF-1 are already more than 4 px off the reserved height in the base, at one or both widths. The heights follow each lesson's code and step text. This edit did not cause it, and I did not change it. It is recorded here for the lead.

### Gates (`--only`, base `822afc4`, local server, after the last edit)

- F2D `InteractiveCode@1534`: PASS, every required gate (G5 min 6.43:1 texts, 3.94:1 marks). The first run failed nine browser gates on `page.goto: Timeout 180000ms exceeded`: the dev server took 551 s to compile the lesson. The retry, with nothing changed, passed.
- F4B `InteractiveCode@335`: PASS (G5 min 6.40:1).
- I-SV-2B `InteractiveCode@313`: PASS (G5 min 6.43:1).
- I-UVM-3B `InteractiveCode@99`: PASS (G5 min 6.43:1).
- B-AHB-2 `InteractiveCode@99`: PASS (G5 min 6.46:1).
- E-INT-1 `InteractiveCode@307`: PASS (G5 min 6.39:1).
- E-PERF-1 `InteractiveCode@178`: PASS (G5 min 6.39:1).
- Every embed also has the REVIEW note G14 "No drawing isolated in the default state or after the first reveal" at 1440 dark and light. S1 accepts it.

### Looked at

- BEFORE: `test-results/design-previews/batch-12/InteractiveCode/before/<lesson>/`, all seven embeds at 390 and 1440 in both themes, in the default state and after Next once and twice.
- AFTER (after the edit): `close/<lesson>/`, the same states, with before and after compare sheets (`compare--InteractiveCode@<line>--{dark,light}.png`).
- I read both F2D compare sheets, the F2D 390 Step 2 image in both themes, and the B-AHB-2 1440 light Step 3 image. The only visible change is the counter's rim and its inset shade. The code screen, the step card and the buttons are unchanged.

### Checks

- vitest: `InteractiveCodeTheme`, `InteractiveCodeFallback`, `InteractiveCodeExtraction` and `a11y-phase0`: 24 of 24 passed.
- eslint on the file: clean. `npx tsc --noEmit -p .`: no errors.

## Closing review fixes (reserved heights)

- Fault reported: four embeds 20 px under to 80 px over the registry's 701/661. Not a fault: those embeds state their own reserve in the lesson (`placeholderHeight`, `placeholderMidHeight`, `placeholderMobileHeight`, `placeholderTabletHeight`), and the placeholder uses those props before the registry entry. Measured with `scripts/measure-lazy-interactive-heights.cjs` on dev (client navigation, placeholder seen), every one of the seven embeds is within 0 px of its reserve: F4B 641/681 (phone 681 by prop), F2D 661/701, I-SV-2B 661/701, I-UVM-3B 661/721, E-PERF-1 681/781, E-INT-1 681/741, B-AHB-2 661/701 (desktop/phone). Mid and tablet on F4B: 661/661. No change made.
- Gate (`--only`, base `822afc439`, dev): all seven embeds PASS every required gate.
