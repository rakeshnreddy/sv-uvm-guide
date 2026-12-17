# Codex task 5 E · AMBA protocols

Reviewed against `99ec0b4d` on 17 December 2026. Five components appear 13 times in eight lessons. The six timing diagrams each have a different specification. The AHB lab has the same controls in all three lessons, but B-AHB-2 gives the lab more width and different placeholder heights. Both bridge openings mount the same explorer.

## What to look for

### ProtocolWaveform · B-AHB-1 @138 and @169, B-AHB-2 @427, B-AXI-1 @178, @459 and @505

The dark timing screen has a single foreground rim. Follow the two brackets down the screen. Their ends use the actual grid positions from WaveDrom, including the gap for signal names. They scroll with the traces and do not cover them.

| Opening | What to compare inside the brackets |
| --- | --- |
| B-AHB-1 @138 | At edge 2, B's address and A's write data occupy the same column. |
| B-AHB-1 @169 | Follow both across edges 2 and 3. The low HREADY holds them together until edge 3. |
| B-AHB-2 @427 | The two ERROR cycles end at edges 3 and 4. Compare HREADY across them and look for B disappearing from the address bus. |
| B-AXI-1 @178 | VALID holds the offer for three cycles. Only the last one has READY as well. |
| B-AXI-1 @459 | The single B handshake at edge 5 follows AW and the last W beat. |
| B-AXI-1 @505 | Each of the three R beats has a response, with RLAST on edge 5. |

WaveDrom doubles the time pitch in the five drawings where adjacent NONSEQ, ERROR, address or response labels crowded their columns. The single-transfer handshake has room at the original pitch. The dark skin, font sizes, lane heights, signals and numbering stay the same. WaveDrom draws half-pixel clock marks. On a double-density screen a grid mark at a half-pixel boundary can blend into the background. In a side-by-side Chromium probe of all six diagrams, the minimum pixel contrast of these marks was 1.73∶1 in both versions. Using a one-pixel line in this viewer brought it to 3.67∶1 with the same stroke colour. There is more to scroll on a phone in those five cases. The clearer labels cost an overview. Review whether bracketing the response and read beats gives too much of a hint before the debrief. A future MDX option for the relevant cycle range would avoid tying these six choices to their titles.

**Proof** · 54 comparisons, 0 differences. Six actual specifications plus string inputs, explicit labels, legend and notes, missing and malformed signals, and recovery.

### AhbPipelineBurstVisualizer · B-AHB-1 @713, B-AHB-2 @1021 and B-AHB-3 @343

In B-AHB-1, step to cycle 2 and look at the cyan cycle explanation. Read down from it to the highlighted address and data cells on different rows. The same edge can hold or advance two transfers. In B-AHB-2, compare the old property with the cycle explanation during cancellation and check the crossing burst. In B-AHB-3, use the explanation at each attempted check, particularly the one-cycle ERROR. The property results distinguish a failure, a pass and an untested implication. Selecting a property swaps the verdict to foreground ink on the selected control’s tint.

The setup pairs a raised master and slave summary with recessed controls. They stack at phone width. The cycle card has the strongest rim. The waveform sits on an opaque card inside the prediction, and the assertion code stays on the dark screen. Review whether the cycle explanation should eventually share a cursor with a sticky ledger header on phones. The two highlighted cells can be far apart in a long burst.

**Proof** · 4,132 comparisons, 0 differences for the shared configuration. All seven scenarios and all 87 combinations of the scenario controls. Every answer and skip, every cycle, checker toggles, the hint ladder, reset and changes to a run. Also arrow and endpoint keys, edge buttons, the scrubber, play, pause and all three speeds.

### BridgeTranslationExplorer · B-AMBA-F1 @312 and B-AMBA-F3 @629

B-AMBA-F1 asks how many bursts leave the bridge. Compare the numbered output cards and the indigo byte span beneath them. In the reverse direction the dashed break shows precisely where AXI crosses the AHB boundary. B-AMBA-F3 asks why a legal long transfer splits while illegal input should never reach the bridge. Compare the four numbered ranges for the 1024-byte INCR with the single rose violation on the invalid INCR8.

Four outputs form two pairs on desktop. The phone stacks them and gives each scenario a full row. Verdicts use foreground ink on the coloured output and error cards. The map keeps burst numbers together over repeated addresses and insets the numbers on narrow tails. Review that compromise on custom FIXED requests. The exact byte intervals remain in the cards.

**Proof** · 2,130 comparisons, 0 differences. Both openings, eight presets, two output widths, all four responses and skip, every burst and size menu option, address edits, invalid text, transfer-count limits and length edits.

### ExclusiveAccessVisualizer · B-AXI-4 @472

Follow the cyan access from the numbered rail to the corresponding response row. In the race, compare the monitor after the second read and memory after the attempted write. OKAY alone cannot tell you whether memory changed. Updated data is indigo. On the neutral rows, EXOKAY is emerald, a broken restriction is rose and OKAY stays neutral. The requested row carries its own cyan fill, so its response uses the foreground colour.

Solid and dashed master tags distinguish the issuers. The phone ledger spends less width on padding. When both navigation columns are present, the prediction and restrictions sit side by side until the answer needs the full column. Review the narrow answer table, especially UNPREDICTABLE. The Why column still wraps heavily. Moving that explanation below each row would need a clear header on each item, which would change the visible words or the table’s semantics.

**Proof** · 207 comparisons, 0 differences. Four situations, every offered monitor implementation and answer, skip, keyboard selection and moving between situations after a response.

### ProtocolAnalogyExplorer · B-AMBA-2 @339

The receipt has to wait for the label and the box. Try both on the same edge. Both outgoing lanes can complete at once, but the rim remains on the return lane. The same arrangement shows why a read response waits for the order. The arrows face the recipient. Handshake glyphs and verdicts on coloured lanes use the foreground colour. A dashed line waits, cyan marks this step and emerald records a completed handshake.

The phone gives the status room on two lines so the old mid-word break in Shipping goes away. Review whether the strong rim on a waiting B or R lane reads clearly alongside the current cyan handshakes.

**Proof** · 249 comparisons, 0 differences. Both directions, each answer, skipping and stepping before a prediction, all three write orders, every step forward and backward, reset, keyboard navigation and tab changes.

## Heights in CSS pixels

Before → after, rounded to the nearest CSS pixel. A single value means the same height on both sides. The 1280 px viewport has both sidebars. That leaves 640 px for the article and 590 px inside InteractiveWrapper. At 1440 those widths are 800 and 750 px.

| Default | 390 | 768 | 1100 | 1280 | 1440 | Reserve at mobile / tablet / mid / desktop |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| AHB basic @138 | 388 | 364 | 364 | 364 | 364 | 388 / 364 / 364 / 364 |
| AHB wait @169 | 460 | 388 | 388 | 388 | 388 | 460 / 388 / 388 / 388 |
| AHB ERROR @427 | 466 | 418 | 394 | 418 → 394 | 394 | 466 / 418 / 394 / 394 |
| AXI handshake @178 | 558 | 462 | 438 | 462 → 438 | 438 | 558 / 462 / 438 / 438 |
| AXI write @459 | 774 | 678 | 678 | 702 → 678 | 678 | 774 / 678 / 678 / 678 |
| AXI read @505 | 660 | 588 | 588 | 588 | 588 | 660 / 588 / 588 / 588 |
| AHB lab @713 and @343 | 1319 | 846 | 826 | 866 → 786 | 786 | 1319 / 846 / 826 / 786 |
| AHB lab @1021 | 1251 | 826 | 731 | 866 → 731 | 731 | 1251 / 826 / 731 / 731 |
| Bridge @312 and @629 | 1376 | 838 | 838 | 838 | 838 | 1376 / 838 / 838 / 838 |
| Exclusive @472 | 1927 | 1182 | 1103 | 1342 → 1103 | 1103 | 1927 / 1182 / 1103 / 1103 |
| Mail analogy @339 | 1698 | 1182 | 1162 → 1142 | 1242 → 1122 | 1122 | 1698 / 1182 / 1142 / 1122 |

| Operated state | 390 | 1440 |
| --- | ---: | ---: |
| AHB lab @713 and @343 · wait at edge 2 | 3252 | 1875 → 1744 |
| AHB lab @713 and @343 · ERROR, cancel and old property | 3535 | 2091 → 1987 |
| AHB lab @1021 · wait at edge 2 | 3012 | 1796 → 1720 |
| AHB lab @1021 · ERROR, cancel and old property | 3351 | 2007 → 2003 |
| AHB lab @1021 · INCR4 at 0x3F8 | 3471 | 2075 → 2007 |
| AHB lab @343 · one-cycle ERROR with checker | 3462 | 2039 → 1934 |
| Bridge @312 and @629 · simple INCR4 | 2399 | 1473 |
| Bridge @312 and @629 · 1024-byte INCR | 3135 | 1801 |
| Bridge @312 and @629 · illegal INCR8 | 2249 | 1299 |
| Bridge @312 and @629 · AXI INCR16 across 1KB | 2316 | 1320 |
| Exclusive @472 · uncontended | 2591 → 2463 | 1271 → 1135 |
| Exclusive @472 · race, shared monitor | 3327 → 3231 | 1573 → 1401 |
| Exclusive @472 · bad exclusive | 2057 | 1203 → 1103 |
| Mail analogy @339 · box first | 2307 → 2283 | 1426 → 1338 |
| Mail analogy @339 · simultaneous AW and W | 2359 → 2299 | 1406 → 1318 |
| Mail analogy @339 · receipt | 2415 → 2351 | 1426 → 1338 |
| Mail analogy @339 · read address | 1843 → 1799 | 1204 → 1122 |

Every default measurement above matched its reservation. Both themes agreed at 390 and 1440. The 768, 1100 and 1280 measurements are light. No measured operated state grew, and the outer widths held. These samples do not cover every fractional width between breakpoints.

At 390, the existing wave scroller hides 190 px for basic pipelining, 270 for the wait and ERROR, 110 for the handshake and 370 for the complete write and read. Before, that was 38, 78, 158 and 138 px respectively. At 1280, the wait and ERROR need 28 px of horizontal travel and the complete write and read need 128. The latter also need 48 at 768. At 1440 every timing screen fits. The exclusive response table now fits the success and race cases at 390. The bad exclusive needs 30 px of horizontal travel, down from 86. The AHB kit and ledger keep their existing scroll regions (S17).

## Evidence and limits

I reviewed the lead’s S15 correction in package A after it reached main. The final pass puts verdicts and glyphs in the foreground colour on coloured bodies. The selected AHB checker also uses foreground on its primary tint. I repeated the four affected component walks, screenshots and embed checks.

- The jsdom pairs mounted the original files from `git show 99ec0b4d` alongside the restyles and applied the same actions. 6,772 observations, 0 differences. The proof compared aggregate and per-element text, ARIA values, roles, titles, test IDs, labels and links, form attributes and live form state, disclosures and focus. Generated React IDs and WaveDrom serial suffixes were normalized. The walk deliberately inserted a stray text node to check that the comparison could fail. Playback used a fake clock. Counts include transitions and repeated visits. The three lab openings supply identical props after stripping the lazy height hints. The walk counts that full pass once. I stopped a duplicate run to limit memory. Early harness runs exposed different generated lane IDs, focus leaking between trees and an attempt to reveal an already revealed preset. In one numeric edit the focused input retained the prior value attribute. The final walk normalizes generated IDs, resets focus between trees, blurs both numeric inputs and changes presets between attempts. The bridge has unbounded free text, so edits sample boundaries and errors.
- Playwright captured all 36 embed and state combinations before and after at 390 and 1440 in light and dark. With 13 extra 1280 crops per pass, that gives 314 crops across both passes. The state captures used a 5100 px viewport height. At B-AXI-1 @178 both initial AFTER captures timed out waiting for the SVG. Both succeeded on a separate retry with a longer wait. A check of the six live WaveDrom drawings at 390 and 1440 in each theme found no intersecting text rectangles or text outside the SVG. I repeated all six waveform captures after the tick adjustment. Each of the 24 checks found one-pixel clock marks. The smallest effective font was 14.67 px. The check measures the whole drawing, including its scrollable area.
- The packages shared the dependency setup, the installed Chromium and a Next dev server on port 3210. The server restarted under load during the baseline runs. I stopped an early B-AHB-2 baseline run while rescheduling browser work. See the replacement and hydration checks below. A scratch Playwright preload set the gate viewport height to 4200 px on both passes. Widths and gate code stayed unchanged. The gate evidence was generated in scratch storage, separate from the repository's reports.
- `npx vitest run <files> --maxWorkers 2 --pool=threads` on 13 files passed 487 of 488 tests. This included all 35 component tests, the AHB, AXI channel, AXI exclusive, bridge and WaveDrom surface suites, `a11y-phase0` and `lazy-mdx-heights`. One `theme-contrast` stage test hit its 5 s timeout. Rerunning that file and all five component suites with `--testTimeout=30000` passed 350 of 350. After the S15 changes I reran all 13 files with the longer timeout. All 488 tests passed. After the grid adjustment, both WaveDrom suites passed all six tests and all six waveform proof walks repeated with 54 comparisons and 0 differences.
- `npx eslint <five files>` and `npx next lint --file …` on the five files passed. Both passed again with the wider grid marks and again after the S15 foreground changes. `git diff --check` passed.
- Shared checks ran with all 20 package B–E files present. `npm run type-check` passed on the initial version, after the tick adjustment and after the S15 changes. The full lesson compile passed all 112 lessons across ten serial `MDX_RENDER_FILES` groups. The compile began before the tick and S15 changes.
- Chromium still showed an orange emoji in the analogy despite the foreground text colour. A final font fallback kept ▶ and ⚠ monochrome. I checked the new crops and repeated the analogy walk (249 comparisons, 0 differences), unit tests (9 passed), both lints and its scoped gate. The combined type check passed again after the font change, with every component checked against its package copy. The first standalone `npm run type-check` found an unused scratch copy of ProtocolWaveform outside its normal folder (TS2307). I moved those copies out of the TypeScript input set. The rerun passed in the package E checkout.

## Per-embed checks

Each opening used a fresh line lookup and `node scripts/figure-gates.cjs <lesson> --base 99ec0b4d --url http://127.0.0.1:3210 --only '<Component>@<line>'`. The G5 column gives minimum contrast for text and marks against 1. Kit notes are separate. I repeated @138 after the tick adjustment. In that first run G5 flagged the half-pixel ticks and G7 counted zero component files from inside a scratch subdirectory. The final checks use an external working directory with the checkout as the Git work tree.

All 13 final G2 comparisons found 0 differences. Each final G7 checked one changed component and found no new literal paint. The two AXI group-brace measurements are the only open failures.

| Embed | Required gates | G5 text / marks | Other output |
| --- | --- | --- | --- |
| B-AHB-1 · ProtocolWaveform@138 | PASS | 10.89 / 3.67 | — |
| B-AHB-1 · ProtocolWaveform@169 | PASS | 10.89 / 3.67 | — |
| B-AHB-2 · ProtocolWaveform@427 | PASS | 10.89 / 3.67 | — |
| B-AXI-1 · ProtocolWaveform@178 | PASS | 7.79 / 3.67 | — |
| B-AXI-1 · ProtocolWaveform@459 | FAIL G5 | 7.79 / 1.00 | — |
| B-AXI-1 · ProtocolWaveform@505 | FAIL G5 | 7.79 / 1.00 | — |
| B-AHB-1 · AhbPipelineBurstVisualizer@713 | PASS | 5.63 / 4.07 | kit G5, G6, G12, G15 |
| B-AHB-2 · AhbPipelineBurstVisualizer@1021 | PASS | 6.10 / 4.07 | kit G5, G6, G12, G15 |
| B-AHB-3 · AhbPipelineBurstVisualizer@343 | PASS | 5.63 / 4.07 | kit G5, G6, G12, G15 |
| B-AMBA-F1 · BridgeTranslationExplorer@312 | PASS | 5.60 / 5.09 | G14 review |
| B-AMBA-F3 · BridgeTranslationExplorer@629 | PASS | 5.57 / 5.09 | G14 review |
| B-AXI-4 · ExclusiveAccessVisualizer@472 | PASS | 6.00 / 4.07 | G14 review |
| B-AMBA-2 · ProtocolAnalogyExplorer@339 | PASS | 6.07 / 6.45 | G14 review |

- The first post-adjustment run of @138 reported an incomplete 390 light sample because the visual resized during capture. The next run passed all 11 checks. Bridge @312 hit a 60 s screenshot timeout and passed on retry.
- G14 could not isolate a drawing for the analogy, bridge or exclusive results. Those are review notes under S1. The captures include the simultaneous and separate label and package handshakes, the bridge outputs and the exclusive responses.
- The first completed B-AHB-2 baseline stored ‘This interactive failed to load’ for all seven interactives in both themes. G2 reported four differences at @427 against those empty records. I restored the two relevant components from `99ec0b4d` on the dev server and ran `--capture-base` in separate scratch storage. Three attempts hit the 60 s screenshot timeout. The first timeout extension loaded a different Playwright instance from the one running the gate. After aligning the launcher and runner, the next two baseline captures finished, but one initial view on each run had only the caption. The gate waits for the placeholders to disappear, and WaveDrom can still be loading then.
- For B-AHB-2 I used the same launcher before and after, waiting for the SVG and lab buttons to be visible. The new baseline contains 18 waveform strings and two ARIA groups in every initial and revealed view, plus 28 lab strings on reveal in both themes. I restored the restyled components on the dev server before the scoped checks. That baseline and all final scopes except the two introductory AHB drawings used longer screenshot timeouts of 90 s for locators and 180 s for page crops.
- In the AHB lab, the shared `CycleWaveform` still reports low contrast for IDLE and guides, 9 px transfer tags and 10.5 px labels, labels meeting marks, and no measured distinction for the selected edge control. Please review the kit’s sizing and focus styling separately.
- G2 initially reported two differences each at @459 and @505, limited to the initial sample. I repeated those scopes once the three WaveDrom SVGs were attached. Both then passed G2 with 0 differences.
- At B-AXI-1 @459 and @505, G5 measures the cyan group braces as 1.00∶1. The same issue occurs with the original render. There are 12 samples of the three write braces and 8 of the two read braces at 390 and 1440 across both themes. The shared WaveDrom CSS uses a more specific `!important` rule than the transparent mask in `pixels.cjs`. A separate browser probe with a mask of equal specificity to the gate left the computed colour unchanged in all eight views. Reading the actual brace pixels next to the screen background gave 9.16∶1 in each before and after crop, across three channel braces in the write and two in the read. Please review the mask for these paths. Neither the shared CSS nor the gate was edited.
- One @713 rerun after S15 reported a single G2 difference in the light revealed view. The next run, with the same code and settings, passed all checks. The jsdom proof of that lab compares 4,132 states with no differences.

To reproduce the G5 issue, compare the shared selector `[data-wavedrom-surface] svg path[style*="stroke:#0041c4"]` in `src/lib/wavedrom-surface.ts` with the two-attribute mask below. Inspect any `path[id^="group_"]` before and after adding this rule to the rendered page. Its computed stroke stays cyan.

```css
[id^="group_"][style] { stroke: transparent !important }
```

### Requests for the lead

- The existing scrollers can hide the end of an AHB waveform, a ledger entry or the sampling brackets on a phone. A fixed signal-name gutter and a small overview in the shared timing renderer would help. Keeping a row label visible while scrolling wide ledgers would serve the same purpose.
- The shared ‘Why the answer holds’ outline sits close to the text and would benefit from more internal padding. Review the shared prediction controls, which keep their amber treatment next to the site's primary controls. The AHB kit retains its existing wait and ERROR bands. No kit or lesson change is included.
