# Codex task 5 D · SystemVerilog language

I branched from `main` at `99ec0b4d` on 17 December 2026 and tested against that revision. Four components supply nine embeds on eight lesson pages. Two views open the same dispatch explorer, while three lessons use the same DPI explorer with different questions in the surrounding text.

## What to look for

### PolymorphismDispatchVisualizer · I-SV-1 index @472 and polymorphism-pitfalls @213, @484

The first lesson asks whether changing the object behind a base handle changes the method body. Start at the declared handle. On reveal, follow the outline to the implementation. Compare the same selection with virtual switched off. In the pitfalls exercise, look for the difference between a call through the handle and calls back up the chain through `super`. The upward connectors follow `extends`. Only the method that receives the original call gets the strong rim. Other running bodies have a lighter cyan tint. The handle takes the error treatment when resolution stops at compile time.

The separate cast exercise asks whether the object can go into the destination variable. The outline moves from the direction of the cast to the outcome of the assignment. A function returning zero is neutral. It leaves the test running. A task failing at run time or a rejected assignment gets the error treatment, and a successful assignment gets the match treatment. Both exercises keep generated code and the output log on dark screens.

**Proof** · @472 2,187 comparisons, 0 differences, @213 2,187 comparisons, 0 differences, @484 1,005 comparisons, 0 differences. The dispatch walks exercise every combination of handle, object, virtual declaration and method in both basic and advanced mode. The cast walk covers each legal source and object pair, all destinations and all three assignment forms. Both include every answer, locking and skipping, Home, End and arrow keys, and the assumptions disclosure.

**Reviewer decision** · The outline follows one step in the explanation. In a `super` chain, raising every printed body would make it harder to see which one took the original call. The phone places the hierarchy above the prediction to preserve reading order.

### ConstraintSolverVisualizer · I-SV-2A index @381

Of eight legal pairs, three have `A == 0`. That is why the probability is 3/8. An outline keeps the first row of the four-by-four grid together as constraints remove cells. At the probability step the bars share a full-cell scale of 100%. The number stays visible above each bar. In the solve-before experiment the outline isolates (0, 3) so the learner can compare changed odds over the same survivors. In the soft-constraint example it narrows to the two surviving pairs. In the contradiction example it surrounds the entire empty set.

The controls, generated code and step card share a column beside the grid. They precede it on the phone. The interview question below the model keeps its own presentation.

**Proof** · @381 46 comparisons, 0 differences. Every scenario forward to the end and backward to the start, all three interview answers, submission, timed feedback and retry.

**Reviewer decision** · The scale gives even small probabilities short marks. A relative maximum would make equal-length bars mean different probabilities in different scenarios. Keeping 100% as the reference avoids that ambiguity.

### CovergroupBuilder · I-SV-3A index @378 and coverage-options @47

On the index page, value 13 is in a declared range and also illegal. The focus follows the probe through the value map. The run-time error has its own mark and hue. The low and high ranges split across rows of eight values on wide screens and four on phones. The symbol and the bin name have room below each value, including names that used to truncate. The editor pairs keyword and name with form and range on wide screens. Counted hits and errors stay beside the generated source on desktop and follow it on phones.

The options page asks when an edge really increments the high bin. Follow the trace to the hit totals after reveal and compare sampling with the guard off or sampling twice. The explanation flags false closure in the error hue. The source and prediction sit together on desktop. The phone keeps the trace, then the code, then the question.

**Proof** · @378 2,234 comparisons, 0 differences, @47 2,234 comparisons, 0 differences. Each start tab leads through both tabs, all six bin presets, each of 16 probes per preset, all four sampling styles and all offered answers and skips. The walks sample each value, run transition histories and deterministic batches beyond the history limit, reset, edit each option, add and remove rows, and try each keyword and form. Name, count and value edits include invalid ranges, duplicates, empty input, wildcard patterns and transitions.

**Reviewer decision** · The framed probe answers where the requested sample would go. It stays on that probe while the history changes. Highlighting the last sampled cell would blur the distinction between the question and the separate experiment.

### DPIBoundaryInspector · I-SV-7 @352, E-EMU-1 @520 and E-UVM-ML-1 @997

The language lesson compares scalar, packed and open-array formals. The outlined import gives way to the matching C prototype. Opening the reference table locates the same type and direction. In the emulation lesson the distinction is between time spent inside an exported SV task and time spent blocking in C. Read the verdict and simulation-time line together. In the multi-language lesson, compare the vector parameter and an open-array handle before trying the socket case.

The paired source screens sit side by side on wider screens and stack in source order on the phone. The second answer has priority while it is visible. A legal result uses the match hue. A rejected declaration has a solid error edge, and an undefined run-time call has a dashed one. The words and existing glyphs distinguish them without colour.

**Proof** · @352 557 comparisons, 0 differences, @520 557 comparisons, 0 differences, @997 557 comparisons, 0 differences. Every formal type in both directions, all legality scenarios, every offered answer and skip, table and assumptions disclosures, keyboard movement and opening the answers in reverse order.

**Reviewer decision** · One component has two questions that can stay open independently. Giving the legality verdict priority keeps the qualification about simulation time with the verdict. Closing it by selecting another scenario returns emphasis to the current crossing.


## Heights in CSS pixels

A single number means the height stayed the same. An arrow separates before and after. The reservation column lists mobile, tablet, mid and desktop. At 1280 the lesson outline reduces the column to 640 pixels while the desktop reservation still applies.

| Default | 390 | 768 | 1100 | 1280 | 1440 | Reservation |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Dispatch | 2437 | 1704 | 1684 | 1748 → 1684 | 1684 | 2437 / 1704 / 1684 / 1684 |
| Pitfalls | 2437 | 1704 | 1684 | 1748 → 1684 | 1684 | 2437 / 1704 / 1684 / 1684 |
| Cast | 1386 | 980 | 1000 | 996 → 1000 | 1000 | 1386 / 980 / 1000 / 1000 |
| Solver | 1710 | 1301 | 1261 | 1354 → 1262 | 1261 | 1710 / 1301 / 1261 / 1261 |
| Options | 1435 | 1004 | 1004 | 1020 → 872 | 872 | 1435 / 1004 / 1004 / 872 |
| Bins | 2807 | 1906 | 1842 | 2101 → 1842 | 1842 | 2807 / 1906 / 1842 / 1842 |
| DPI | 2156 | 1385 | 1326 | 1473 → 1326 | 1326 | 2156 / 1385 / 1326 / 1326 |
| EMU | 2156 | 1385 | 1326 | 1473 → 1326 | 1326 | 2156 / 1385 / 1326 / 1326 |
| ML | 2156 | 1385 | 1326 | 1473 → 1326 | 1326 | 2156 / 1385 / 1326 / 1326 |

| Operated | 390 | 1440 |
| --- | ---: | ---: |
| Dispatch · dynamic | 2671 → 2663 | 1856 |
| Dispatch · static | 2577 → 2573 | 1896 |
| Dispatch · super | 2747 → 2739 | 2024 |
| Dispatch · compile | 2399 → 2395 | 1698 |
| Pitfalls · dynamic | 2671 → 2663 | 1856 |
| Pitfalls · static | 2577 → 2573 | 1896 |
| Pitfalls · super | 2747 → 2739 | 2024 |
| Pitfalls · compile | 2399 → 2395 | 1698 |
| Cast · null | 1518 | 1084 |
| Cast · task | 1378 | 1012 |
| Cast · compile | 1398 | 1012 |
| Cast · pass | 1498 | 1084 |
| Solver · legal | 1750 | 1281 → 1261 |
| Solver · joint | 1730 | 1281 → 1261 |
| Solver · ordered | 1814 | 1345 → 1261 |
| Solver · none | 1730 | 1281 → 1261 |
| Options · valid | 1547 → 1537 | 996 → 926 |
| Options · unguarded | 1523 → 1513 | 1016 → 926 |
| Options · double | 1643 → 1633 | 1016 → 926 |
| Options · monitor | 1667 → 1657 | 1016 → 926 |
| Bins · map | 2911 → 2906 | 1898 → 1842 |
| Bins · illegal | 3031 → 3026 | 1907 → 1842 |
| Bins · count | 2935 → 2930 | 1898 → 1842 |
| Bins · wild | 2505 → 2502 | 1564 → 1431 |
| DPI · prototype | 2364 → 2324 | 1443 → 1326 |
| DPI · mapping | 2900 → 2860 | 1870 → 1740 |
| DPI · compile | 2610 → 2570 | 1576 → 1406 |
| DPI · wait | 2750 → 2710 | 1656 → 1526 |
| DPI · socket | 2638 → 2598 | 1628 → 1498 |
| EMU · prototype | 2364 → 2324 | 1443 → 1326 |
| EMU · mapping | 2900 → 2860 | 1870 → 1740 |
| EMU · compile | 2610 → 2570 | 1576 → 1406 |
| EMU · wait | 2750 → 2710 | 1656 → 1526 |
| EMU · socket | 2638 → 2598 | 1628 → 1498 |
| ML · prototype | 2364 → 2324 | 1443 → 1326 |
| ML · mapping | 2900 → 2860 | 1870 → 1740 |
| ML · compile | 2610 → 2570 | 1576 → 1406 |
| ML · wait | 2750 → 2710 | 1656 → 1526 |
| ML · socket | 2638 → 2598 | 1628 → 1498 |

## Per-embed checks

For each row I located the embed in the lesson and ran `node scripts/figure-gates.cjs <lesson> --base 99ec0b4d --url http://127.0.0.1:3210 --only '<Component>@<line>'`. The ratios are the G5 minima for text and marks against 1. Shared-kit notes are separate.

| Embed | Required gates | G5 text / marks | Other output |
| --- | --- | --- | --- |
| I-SV-1 index · PolymorphismDispatchVisualizer@472 | PASS | 5.77 / 4.16 | G14 review |
| I-SV-1 pitfalls · PolymorphismDispatchVisualizer@213 | PASS | 5.77 / 4.16 | G14 review |
| I-SV-1 cast · PolymorphismDispatchVisualizer@484 | PASS | 5.68 / 6.17 | G14 review |
| I-SV-2A · ConstraintSolverVisualizer@381 | PASS | 6.22 / 6.92 | G14 review |
| I-SV-3A options · CovergroupBuilder@47 | PASS | 5.73 / 6.22 | kit G5, G6, G17 |
| I-SV-3A index · CovergroupBuilder@378 | PASS | 5.30 / 3.95 | G14 review |
| I-SV-7 · DPIBoundaryInspector@352 | PASS | 5.72 / 4.10 | G14 review |
| E-EMU-1 · DPIBoundaryInspector@520 | PASS | 5.24 / 4.10 | G14 review |
| E-UVM-ML-1 · DPIBoundaryInspector@997 | PASS | 5.24 / 4.10 | G14 review |

## Evidence and limits

The target advanced to `15b428df` during this work. Those two commits leave the four component files untouched. The checks here use the original branch point.

- The two versions ran side by side in one jsdom document. The reference files came from `git show 99ec0b4d:<path>`. The walk compared full text and each element’s own text, ARIA attributes, roles, titles, test IDs, disabled, selected and checked states, input values, focus and disclosure state. React’s generated ID prefix was normalised within each tree while preserving references. A deliberate text change in each scratch run verified the comparison could detect a difference. Comparisons include repeated states reached by different paths.
- Chromium captures cover 390 and 1440 pixels in each theme before and after. Additional default-state checks cover 768, 1100 and 1280 pixels. Screenshots, comparison scripts, reports and baselines stay outside version control.
- The nine walks produced 11,564 comparisons and 3,008 prediction actions. Tests exercised each offered preset, option and direction. Free text and action histories are unbounded. The editing and history cases above are representative. A numeric editor initially exposed a difference in React’s synchronisation of the value attribute when only one input had blurred. Both sides now complete the same focus and blur sequence before comparison.
- The two sets of 48 state and embed combinations gave 384 matched crops across both widths and themes. Adding the default detail at 1280 gives 420 crops. I reviewed the two sets of contact sheets and enlarged individual details including the solver’s probability bars, the wildcard map and the DPI reference table. Four extra crops show the warning in the undefined run-time case.
- In the 192 main after crops, the extra browser check found one visible focal outline per capture and no overlaps between the checked buttons, selects, inputs and disclosure controls. The minimum measured HTML text was 11 pixels on the bins map. The other eight views had a minimum of 12 pixels. This excludes SVG, native option lists and visually hidden content. The DPI table was the only HTML text extending past a scrolling edge in that check. See the separate waveform notes below.
- Each measured default was within 1 pixel of its reservation in both themes. At 1280 pixels the original dispatch, solver, options, bins and DPI views exceeded their reservations by 64, 93, 148, 259 and 147 pixels respectively. Of these, only the solver still exceeds the reservation, by 1 pixel. No measured operated state grew at 390 or 1440. This check samples the width bands. It cannot establish every intermediate pixel or every browser’s font metrics.
- I used installed Chromium with the shared Next development server at port 3210. It ran the base lessons with the component changes mirrored into the renderer for the after pass. The first two dispatch captures before the change used a 4900-pixel viewport height and separate pages per theme. The remaining before captures and the after pass used a 3440-pixel viewport height with one page per embed and the theme changed between crops. Gate baselines and checks used separate scratch reports with the same 4200-pixel viewport height preload on both sides. The gate widths, tests and source scripts were unchanged.
- The first OOP pitfalls baseline timed out during navigation. The shared server restarted during the before pass. I captured the baseline again and resumed the missing pages. Hydration on the cast page exceeded 45 seconds during the first after pass. A longer wait completed successfully. When I reviewed the first dispatch images, I saw an orange emoji where the play symbol should inherit the label colour. I adjusted the font fallback for the play and warning symbols and made the DPI section markers neutral. I repeated the affected captures and comparisons. The first dispatch gate at @472 reported a dark-theme G2 difference after reveal. Both dispatch baselines agreed across themes. The same gate passed with zero differences on an unchanged retry. I could not reproduce the first difference.
- The 12 files covered 29 component tests, 153 related model tests and 384 checks in `InteractiveSlot`, `a11y-phase0`, `lazy-mdx-heights` and `theme-contrast`. All 566 passed with `npx vitest run <files> --maxWorkers 2`. A repeat during heavy browser work hit the 5-second timeout on the first bins test. The final run used the same command with `--pool=threads --no-file-parallelism`, passed 566/566 and kept all timeouts and expectations unchanged. `npx eslint <four files>`, `npm run lint -- --file <file>` with all four paths, `npm run type-check` and `git diff --check 99ec0b4d` passed. Component commits bypassed the repeated compile hook. The combined B–E renderer passed all 112 lesson smoke checks in ten serial groups of `tests/curriculum/mdx-render-smoke.test.tsx` before the last glyph and DPI class changes.
- For S15, I changed the play symbol and `runs via super` label on the tinted parent class to the foreground colour. I repeated both dispatch walks (4,374 comparisons, 0 differences, included in the total), the 45 dispatch and object model tests, both lint commands on the changed file, 40 after captures and both dispatch gates. All passed. The combined renderer also passed type-check with this change. A first scratch assertion used the surrounding text colour as a reference. It differs from the foreground token. Checking the token directly at 390 and 1440 in both themes confirmed the parent labels use the foreground while the binding label on the opaque card keeps its cyan.
- All nine targeted gate runs passed on the final checks. G2 reported zero differences. G7 found one changed component per run and no new literal colours. G14 reviews record that no isolated drawing was found in the first two states. S1 covers those reviews.

The sampling view at @47 has separate kit notes. At 390, G6 reports 9-pixel marker labels, 10-pixel cycle numbers and 10.5-pixel address values in `CycleWaveform`. G5 reports divider and guide lines from 1.14 to 1.61 against their backgrounds. The guide lines are decorative under DESIGN section 14. Please review the remaining small labels and edge clearance in the shared waveform.

G17 also logged a kit note that the revealed outline could not be measured at 1280 and 1440. I checked the live revealed view at both widths in both themes. There was one visible focal part, the hit totals, with a solid 2-pixel outline. I sampled its top edge and the adjacent surface in the screenshots at one quarter, one half and three quarters of the width. The lowest contrast of these 12 pairs was 14.01 to 1. The four crops show the outline around the whole line of counts. Please review how G17 finds a short HTML result beside a shared trace.

### Requests for the lead

- The reference table in the DPI explorer already scrolls horizontally on the phone. In the open view, the result column still extends past the right edge. The sampling waveform similarly keeps its existing scroller. S17 covers these cases. A shared cue at the edge would make the remaining content easier to discover. Keeping the left-hand signal or type visible during scrolling would also help a reader compare columns.
- The amber prediction card and revealed answer treatment still compete with the highlighted result in compact views. I kept the shared controls intact under S8. Consider giving the prompt a quieter shared treatment after submission, retaining its feedback text and selection marks.
- The solver’s separate interview question holds a large share of the phone height. The sequence of the existing controls, code, steps, grid and quiz means that learners may need to scroll back to the step card when they reach the grid on a phone. A shared compact mode for the interview and code panels could free room for a larger grid without changing the reservation.
