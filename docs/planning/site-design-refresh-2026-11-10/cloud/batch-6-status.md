# Figures batch 6: status

- **Released in full as checkpoint 45 (2026-12-11).** The closing stage (branch head `46498692`) went to
  `curriculum-quality-program` with TimescaleLab and its test, after the lead's rulings U1 to U11 on the closing review
  (see "Lead's decision on the closing stage" in `batch-6.md`). Batch 6 is closed.
- **Follow-up released as checkpoint 46 (2026-12-11).** U2, U3, U4, U7, U8 (radios and picked-fix card) and U9, one
  class change per file, on branch `figures/batch-6-followup` ("The follow-up, carried out" in `batch-6.md`). The
  branches `figures/batch-6` and `figures/batch-6-followup` may be deleted on the owner's word.
- **State after the closing stage (2026-12-12).** Branch `figures/batch-6`, base `196de72c` (checkpoint 43). Released
  in part as checkpoint 44 (`33ad154d` on `curriculum-quality-program`, 2026-12-11): `LoopTracer`,
  `DeferredReportVisualizer`, `SelfCheckBenchLab`, and `RunEndingExplorer` with `SchedulerLoopView` at their batch-head
  versions (`a70381fc`). `TimescaleLab` and its test were held. The closing stage carried out the lead's rulings T4 to
  T16 (five of the six files changed; `RunEndingExplorer.tsx` needed no change; closing commits on this branch only,
  not yet released); see "Closing stage (2026-12-12)" in `batch-6.md`, which replaces the batch's gate record and open
  list.
- **Closing work.** `SchedulerLoopView` (`e833132f`): neutral "nothing left booked" and horizon endings, rose zero-delay
  endings, opaque panels on the amber card, the flowchart tray a hairline well (T7 to T9). `TimescaleLab` (`710a8e59`):
  the "now" label inside its well (W18), the @1264 focal lane outline, diamond rims and leader gap (gate failure 6),
  precision ticks at full strength told apart by length (T5), ticks under the cursor hidden (5b), missing cells named by
  the error in the rose error hue (T6), the @2677 chip captured and measured (W4, W29), and W5, W25, W27. `LoopTracer`
  (`1a268dc7`), `SelfCheckBenchLab` (`bc9b7f0e`, with its test) and `DeferredReportVisualizer` (`d009ee2c`): T10, T11,
  T13, T14, T15 and W33. Part write-ups `7f354eb0`, `ef297f60`, `c60930b6`, `b2a9c0d4`.
- **Proof.** Words and behaviour proved unchanged in jsdom against the batch head for every closing edit (and base
  against `238f134d`, the review fix that had not been walked): 0 differences in each, mutants caught. Every default
  height on its reserve at 390 and 1440 in both themes. One operated-state layout change: `LoopTracer@393` at 1440, 52
  forever-zero-delay states 27 px shorter, 20 with parts moved (C5).
- **Gate record** (closing wrap, head `b2a9c0d4`): 13 of 20 embeds pass (12 at the batch's wrap; `TimescaleLab@1264` now
  passes). The 7 failures fail G5 or G14 only: `RunEndingExplorer@630` G14 on the unchanged `ProcessLanes` (T1);
  `SelfCheckBenchLab@1497` (T2) and `TimescaleLab@2182` (T4) G5 on text behind scrollers at 390 (R3); `TimescaleLab`
  @663, @1151, @1666 and @1975 G5 only on text and marks behind the ruler and table scrollers at 390 (5a on @663 under
  T4; the rest is the R3 class, which T4 does not name for these embeds: waits for the lead's word). At 1440 no text
  or mark is under its floor anywhere. G5 and G17 measure nothing on `RunEndingExplorer@558`, `TimescaleLab@2359` and
  `@2677`.
- **Closing review**: 10 findings (C1 to C10), no fault, all minor; no fix round and no checker. Open for the lead:
  C1 (@2677 chip cut at 390 on the last step), C2 (`$stop` ending amber), C5 (`LoopTracer` operated-state layout), C6
  (the @1264 axis well's ragged right edge), C8 (`SelfCheckBenchLab` choice controls in literal cyan), C9 (cyan "Result"
  chip at the F3A ending), C10 (queued and pending tickets share one frame); seen, not fixed: C3, C4, C7.
- **Checks** (wrap): `npx tsc --noEmit -p .` exit 0; `eslint --max-warnings 0` clean on the 8 changed `.ts`/`.tsx`;
  7 unit-test files (the five components' tests, `lazy-mdx-heights`, `a11y-phase0`), 412 of 412 pass.
- **For the release**: 21 files from the base (`batch-6.md`, "For the release"): 12 changed since checkpoint 44, 3 that
  `curriculum-quality-program` still has at the base (`TimescaleLab.tsx` and its test, `SelfCheckBenchLab.test.tsx`), 6
  identical there. Figure tracker files not regenerated (the lead does that at the release). Evidence pruned to the
  contact sheets of each component's `close/` folder (not committed).

| Component | Closing commit | Gates (closing wrap) | Closing review | Open |
|---|---|---|---|---|
| `visuals/run-ending/SchedulerLoopView.tsx` (shared part) | `e833132f`; write-up `7f354eb0` | drawn in `RunEndingExplorer`: F3A @603 passes (the gate reaches no ending panel) | C2 (`$stop` amber), C9 (cyan "Result" chip at the end) | 2 literal tokens on the code screen (no code-screen token yet); ending panels seen only in captures and the jsdom proof; F3A end states have no BEFORE height |
| `visuals/RunEndingExplorer.tsx` | none (no change needed) | 2 of 3 pass; @630 fails G14 (`ProcessLanes`, T1); @558 passes without the gate seeing the lanes | (through the shared part) | lanes cursor stays the focal part (T12); `ForkJoinVisualizer` requests (opaque base, lane focal hook); W22 in the review queue |
| `visuals/TimescaleLab.tsx` and its test | `710a8e59` (component only); write-up `c60930b6` | 3 of 8 pass (@1264, @2359, @2677); @663, @1151, @1666, @1975 and @2182 fail G5 only behind the scrollers at 390 | C1 (@2677 chip past the scroller's edge at 390), C6 (axis well width, from W5), C7 ("1.3 ns" on the lane outline at 390) | held at checkpoint 44, not yet released; R3-class parts the lead has not named; jsdom walks cover only the 640 px-and-up layout |
| `visuals/SelfCheckBenchLab.tsx` and its test | `bc9b7f0e`; write-up `b2a9c0d4` | 3 of 4 pass; @1497 fails G5 (6 kit matrix headers behind the kit's scroller at 390, T2) | C8 (radios, picked-fix card and suspect buttons in literal colours) | 17 literal tokens; no operated state walked for heights; W13 in the kit pass |
| `visuals/LoopTracer.tsx` | `1a268dc7`; write-up `b2a9c0d4` | 3 of 3 pass | C4 (flowchart tray border), C5 (operated-state layout at 1440, 5 px narrower flowchart) | trays keep a 6 px negative margin into the gaps above and below |
| `visuals/DeferredReportVisualizer.tsx` | `d009ee2c`; write-up `b2a9c0d4` | 2 of 2 pass | C3 (focal tray ring weaker than the running lane), C10 (queued and pending share one frame) | a certain line in "Printed so far" lost its rose (no code-screen token); scenario buttons 4 px apart; no matured report of @1381 captured |
