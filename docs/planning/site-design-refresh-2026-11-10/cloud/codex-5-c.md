# Codex task 5 C · UVM utilities and advanced methods

Reviewed against `99ec0b4d` on 17 December 2026. Six components appear in seven lesson exercises. Only the second callback exercise takes a prop, `mode="debug"`.

## What to look for

### UvmPolicyVisualizer · I-UVM-4 @224

Compare asks for two answers, a bit and a count. The raised return line keeps those answers together. Read back up the field walk for the first mismatch and the skipped fields. In the packet table, teal keeps expected values in one column. Only differing actual values pick up rose. A different object identity on its own does not imply a comparison failure. The first pass kept the packet table beside the code. It fit the reservation but broke even short macro names over several lines. Giving the class a full row and moving the packet table below it keeps the operands aligned and the desktop macros intact. On the phone a narrower selector leaves room for the integer macro name. The longer object macro can still wrap.

Copy asks whether writing through `p2` changed `p1`. Follow the two handles across to the highlighted original configuration, then compare its object number with the second row. In print the output screen takes the emphasis. Try the tag flag with only `UVM_NOCOMPARE`, then switch printer.

**Proof** · 6,396 comparisons, 0 differences. Four compare presets, each prediction on the presets, all 162 field-flag tuples per preset, both settings of both comparer knobs and a reveal for every combination. All four copy implementations, the three printers, all tag and configuration controls, answers and skips.

### UvmContainerVisualizer · I-UVM-5 @366

The lesson asks the reader to explain the highlighted call. It stays raised in the results as later calls run. The statement and its returned value share a dark screen, with the reason directly beneath it. Compare that call against the objects in the recessed state view. Look for the new timeout entry, the event handle and the unchanged queue after the rejected insertion. The support table separates the unsupported comparison column from these run-time outcomes.

**Proof** · 225 comparisons, 0 differences. All three programs, every step, each answer and skip, resets, pool and queue console operations. Examples include a blank key, repeated gets and deletes, negative numbers and out-of-range indices.

### TransactionRecordingVisualizer · I-UVM-6 @186

The three controls explain three different faults. Compare no lane entries with entries that have no fields and with entries that never close. The stream is the single raised part. Shared time divisions line up across all three transactions. Compare the READ transaction’s last field with the original crop, where the bottom of the card cut it off. The driver code sits below the enable and item choices so the begin and end calls can share a wide screen.

**Proof** · 453 comparisons, 0 differences. All 24 combinations of enablement, recording implementation and `end_tr`, with each offered prediction and skip.

### CallbackTimingVisualizer · A-UVM-5 @291 and @915

At @291 the question is what exists when registration runs. Follow the connected build sequence to the one raised call. Its position moves with the phase. At test build the call fails, in environment build the handle can be null and affect both drivers, and in connect it can select just the intended driver. Two rows of the topology make the branches easier to compare and increase the effective label size. Check the per-instance queues against the type-wide queue before predicting callback order.

At @915 the failing log gives the symptom. Choosing a suspect brings forward its explanation. Once a fix is chosen, that explanation steps back and the rebuilt model's verdict takes the emphasis. Compare the by-name fix with waiting for the drivers.

**Proof** · @291 3,213 comparisons, 0 differences. All locations, argument forms, orderings, log registration choices and callback-mode settings, including the second prediction where available. @915 14 comparisons, 0 differences. Three hints, all suspects and all four fixes.

### PssIntentMapVisualizer · E-PSS-1 @508

Check which actions the tool had to add before changing targets. The reasons sit together in one raised list. Cyan singles out the inferred rows, with the existing badge above each inferred node given room to clear its label. For one channel and two parallel locks, the conflict takes the emphasis instead. Compare the generated C with the UVM sequence and its separate scoreboard.

**Proof** · 118 comparisons, 0 differences. All four scenarios, predictions and skips, with both targets.

### FormalVsSimulationVisualizer · E-INT-1 @418

A proven assertion can be vacuous. Compare runs A and D by reading the highlighted cover results, then look for the unexercised condition in D. With a counterexample, the chosen assertion takes the emphasis instead. Read its edge against the trace replayed below. The shared property library gets more space beside the RTL, with design and testbench labels kept distinct.

**Proof** · 944 comparisons, 0 differences. Both RTL variants, all eight assumption masks, every prediction and skip, selectable counterexamples, replay and all five seeds.

## Heights in CSS pixels

The tables show before → after, rounded to the nearest CSS pixel. A single number means the same rounded measurement on both sides. The default rows include the reservation samples at 390, 768, 1100 and 1440 and the widths either side of both desktop layout changes. At 1280 the outline narrows the exercise to 640 px while it keeps the desktop reservation. The operated rows use the same controls in sequence on both passes. “Manual alias again” is a second visit to the initial copy setting, after trying macro reference. The jsdom walk covers all four implementations.

| Default | 390 | 640 | 768 | 1024 | 1100 | 1279 | 1280 | 1366 | 1440 | Reserved mobile / tablet / mid / desktop |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Policy | 2239 | 1260 → 1885 | 1885 | 2005 → 1498 | 1498 | 982 → 1498 | 4789 → 1382 | 1697 → 1382 | 1382 | 2239 / 1885 / 1498 / 1382 |
| Containers | 1061 | 869 → 921 | 921 | 921 → 873 | 873 | 745 → 873 | 1045 → 873 | 921 → 873 | 873 | 1061 / 921 / 873 / 873 |
| Recording | 1647 | 1206 → 1163 | 1163 | 1163 → 1183 | 1183 | 820 → 1183 | 1183 → 1139 | 1163 → 1139 | 1139 | 1647 / 1163 / 1183 / 1139 |
| Callbacks | 1705 | 1161 → 1133 | 1133 | 1133 → 1128 | 1128 | 1001 → 1128 | 1177 → 1089 | 1133 → 1089 | 1089 | 1705 / 1133 / 1128 / 1089 |
| Callback debug | 1489 | 1029 → 977 | 977 | 993 → 977 | 977 | 889 → 977 | 1029 → 977 | 977 | 977 | 1489 / 977 / 977 / 977 |
| PSS | 3231 | 2339 → 2291 | 2291 | 2291 → 2303 | 2303 | 2151 → 2303 | 2331 → 2265 | 2291 → 2263 | 2263 | 3231 / 2291 / 2303 / 2263 |
| Formal | 1968 | 1434 → 1515 | 1515 | 1535 → 1391 | 1391 | 1211 → 1391 | 1382 → 1371 | 1515 → 1371 | 1371 | 1968 / 1515 / 1391 / 1371 |

| Operated state | 390 | 1440 |
| --- | ---: | ---: |
| Policy · Compare, threshold | 2954 → 2786 | 1912 → 1790 |
| Policy · No threshold, show 10 | 2859 → 2691 | 1933 → 1830 |
| Policy · No flag warning | 2970 → 2682 | 1892 → 1750 |
| Policy · Reference | 2978 → 2706 | 1992 → 1822 |
| Policy · Hook | 3279 → 3075 | 2173 → 1959 |
| Policy · Manual alias | 1514 → 1506 | 909 → 885 |
| Policy · Macro reference | 1454 → 1446 | 909 → 885 |
| Policy · Manual alias again | 1514 → 1506 | 909 → 885 |
| Policy · Manual clone | 1454 → 1446 | 889 → 865 |
| Policy · Table printer | 1548 → 1538 | 957 → 919 |
| Policy · Tree printer | 1508 → 1498 | 917 → 879 |
| Policy · Line printer | 1368 → 1358 | 837 → 797 |
| Containers · Pool prediction | 1950 → 1930 | 1461 → 1377 |
| Containers · Pool console | 2730 → 2686 | 2090 → 1982 |
| Containers · Event prediction | 1957 → 1929 | 1234 → 1218 |
| Containers · Queue prediction | 1916 → 1892 | 1449 → 1369 |
| Containers · Queue console | 2909 → 2849 | 2160 → 2052 |
| Recording · Disabled | 1943 → 1937 | 1395 → 1341 |
| Recording · Enabled | 2231 → 2227 | 1623 → 1571 |
| Recording · No fields | 2131 → 2127 | 1503 → 1451 |
| Recording · No end | 2211 → 2207 | 1583 → 1531 |
| Recording · Late enable | 2003 → 1997 | 1395 → 1341 |
| Callbacks · Fatal | 2710 → 2918 | 1620 → 1770 |
| Callbacks · Both drivers | 3959 → 4159 | 2230 → 2164 |
| Callbacks · Connect | 3631 → 3831 | 2198 → 2111 |
| Callbacks · Order | 3931 → 4131 | 2422 → 2315 |
| Callbacks · By name | 3411 → 3611 | 2093 → 2010 |
| Callback debug · Suspect | 1581 → 1575 | 1025 → 963 |
| Callback debug · Fix 1 | 2043 → 2025 | 1303 → 1221 |
| Callback debug · Fix 2 | 2083 → 2045 | 1323 → 1241 |
| Callback debug · Fix 3 | 2043 → 2025 | 1303 → 1221 |
| Callback debug · Fix 4 | 2063 → 2045 | 1323 → 1241 |
| PSS · Raw | 4027 → 4032 | 2898 → 2804 |
| PSS · Inferred | 4083 → 4094 | 2934 → 2840 |
| PSS · Parallel | 4558 → 4631 | 3305 → 3195 |
| PSS · UVM target | 5210 → 5283 | 3745 → 3635 |
| PSS · Infeasible | 3921 → 3915 | 2773 → 2663 |
| Formal · A · contract | 3274 → 3242 | 2285 → 2181 |
| Formal · B · no push guard off | 4519 → 4487 | 3303 → 3187 |
| Formal · C · late flag | 4741 → 4709 | 3315 → 3175 |
| Formal · D · never full | 3454 → 3422 | 2325 → 2201 |

The callback tree's nominal view box changed from 640 × 220 to 384 × 312 inside the same minimum 480 px scroll area. At that minimum the 9 px tags scale to 11.25 px, up from 6.75 px. The drawing gains 225 px. Stacking the branches adds 200 px to the phone views for both drivers, connect, ordering and by-name, 208 px to the phone fatal view and 150 px to the desktop fatal view after other spacing changes. The longer desktop timelines already occupy much of that space. The PSS schedule uses the kit’s text floor when the drawing already scrolls at phone width. In a two-column diagram, an inferred badge formerly rendered at about 7.9 px. In the three-column copy case it could fall to about 5 px. The badges now clear 11 px at 390. In the same order as the table, the four feasible phone captures gain 5, 11, 73 and 73 px. The larger drawing requires more horizontal scrolling. It does not add a new scroll region or focus stop.

## Evidence and limits

- The side-by-side jsdom walk made 11,363 comparisons with 0 differences. Each mounted pair used a scratch copy from `git show 99ec0b4d` and the revised component. Each snapshot checked full and element text, ARIA attributes, roles, titles, IDs, test IDs, links, labels, form values and live checked, selected, disabled and disclosure states. Generated React IDs were normalized within each tree. The runner compared focus after actions, exercised arrow and endpoint navigation and rejected a deliberately appended text node. Counts include transitions and repeat visits. Free text, arbitrary integers and action histories are unbounded. The full walks ran during layout tuning. A separate TypeScript syntax-tree comparison against the walked candidates verified that only class names and comments changed during the final adjustments.
- Before any design edits, I captured all seven exercises in one Playwright run. I repeated the same operations after the edits, switching theme and viewport on the live lesson at each stop. Each set has 48 stops, including one repeated setting, at 390 and 1440 in light and dark, plus seven extra 1280 light defaults. That makes 398 crops and 14 contact sheets across the two sets. The state captures used a 4,900 px viewport height. I compared selected states in both themes and checked the operated outer widths, SVG text bounds and overlaps in the after set. The 192 paired views maintained their widths. No SVG labels overlapped one another or crossed the SVG’s left or right edge. Among the nine measured default widths, 1280 PSS was 2 px over its reservation and every other default matched.
- The shared Next development server used the installed Chromium and a Prisma client generated without its database engine. The gate runner used fresh scratch-only base captures, with a Playwright launch preload setting viewport height to 4,200 for both passes. Widths, device scale and gate code were unchanged. The first callback base capture hit a screenshot timeout. Its retry completed. I discarded a stale policy capture across a development server restart. An early jsdom dry run left focus on only the second number input and exposed a stale HTML value attribute on blur. The corrected walk blurs both inputs symmetrically. A Vitest worker timeout on that dry run was avoided by running the walks in the thread pool.
- The first source checks for policy and containers ran from a nested scratch directory where Git resolved the source path relative to that directory. G7 counted zero changed files. A 1440 screenshot timed out in policy dark mode and later in recording light mode, leaving the measurements incomplete. The original scratch shell wrapper also exited with an error after the policy report while I was switching to the separate checkout. After the second screenshot failure, the scratch Playwright preload allowed the primary locator screenshot up to 60 seconds instead of 8. I left the fallback, scales, widths, pixels and gate criteria unchanged. On a later recording pass G2 reported a difference. The 1440 light crop showed an unanswered prediction. The dark crop had reached the reveal. I retained those crops for comparison and repeated the check. The final checks used a separate sparse scratch checkout with the same lesson and gate files, the six revised sources and the original scratch captures. G7 then reported one changed component and zero new literal paints per embed.
- The six component specs passed all 27 tests. The accessibility phase 0, lazy heights and theme contrast specs passed another 357 tests. Vitest ran all nine files in the thread pool with two workers. ESLint on the six components and six specs with `--max-warnings 0`, the UVM factory audit and the diff whitespace check passed. I ran the tests and lint separately with the commit hook disabled. The shared B–E renderer passed the TypeScript check and compiled all 112 lessons in ten serial `MDX_RENDER_FILES` groups. The build was excluded by the task.

## Per-embed checks

Each lesson used `node scripts/figure-gates.cjs <lesson> --base 99ec0b4d --url http://127.0.0.1:3210 --only '<Component>@<line>'` with a fresh line lookup. G5 values are the minimum measured text and mark contrast ratios against 1, excluding separate kit notes.

| Embed | Required gates | G5 text / marks | Other output |
| --- | --- | --- | --- |
| I-UVM-4 · UvmPolicyVisualizer@224 | PASS | 5.28 / 5.28 | G14 review |
| I-UVM-5 · UvmContainerVisualizer@366 | PASS | 6.33 / 6.92 | G14 review, G17 no sample |
| I-UVM-6 · TransactionRecordingVisualizer@186 | PASS | 6.86 / 7.04 | G14 review |
| A-UVM-5 · CallbackTimingVisualizer@291 | PASS | 6.32 / 6.48 | kit G5, G12 |
| A-UVM-5 · CallbackTimingVisualizer@915 | PASS | 15.44 / no sample | G14 review, G17 no sample |
| E-PSS-1 · PssIntentMapVisualizer@508 | PASS | no sample / no sample | kit G5, G12, G17 |
| E-INT-1 · FormalVsSimulationVisualizer@418 | PASS | 6.49 / 6.00 | kit G5, G6 |

The G14 reviews found no isolated drawing in the initial or first revealed view, covered by S1. The gate did not reach the predicted call through the container steps or the suspect choice in debug, so G17 had no samples in those two exercises. Debug G5 measured four text items and no marks. The separate contact sheets include the predicted calls, suspect and repairs. On the final recording run I confirmed that both 1440 crops showed the revealed stream and that G5 sampled the stream at 390 in both themes. G17 reported five views with zero findings, so its coverage was partial.

PSS G5 had no samples outside the kit. G17 logged a kit note about an unmeasured focus outline. I spot-checked the raised action list directly in the raw schedule captures. In both widths the midpoint of its upper border against the surface six pixels above it gave 15.03 to 1 in light and 13.92 to 1 in dark. The strongest first-row explanatory text pixels against the fill gave 13.01 and 12.44 to 1 respectively. These local readings do not cover the whole figure.

G2 reported 0 differences for every embed in the final runs. G6 reported no phone text below 11 px outside the kit. The formal waveform’s smaller text appears separately in the kit findings below.

### Requests for the lead

- Review the fixed reservations where they leave extra space. For example, the policy exercise uses the full 1498 px mid-width allocation even near 1279, where the article is much wider. The full-width code screen trades side-by-side lookup for readable macros. At 390 the native flag control still cuts off longer option text while closed. A shared CodeTrace option to put an editable control below its line at phone width would give both parts the full line.
- The callback tree still needs horizontal scrolling to see the sequencers. The containers' support table, recording code and callback packet results also retain their original phone scrollers. The PSS schedule would benefit from an optional compact arrangement that keeps same-slot producers aligned. A kit cue for existing scroll areas would make the hidden material easier to find. The kit’s current phone-floor option adds words, so I left the existing labels and roles alone.
- Review PredictionPrompt's amber action and SegmentedControl's selected treatment alongside the new controls. They keep the kit styling under S8.
- Review BlockDiagram’s ghost driver outlines and the indigo edge labels. The callback G5 kit readings dip to 1.10 to 1 for the ghost outlines and 1.90 to 1 for the edge labels’ borders. G12 flags `req` crossing its own polyline. Both themes show the chip covering its own line, with the text clear of the arrowhead. PSS has the same G12 note on `mem_buf_s`. Its kit G5 reading on the line is 1 to 1. The visible segment between chip and producer is very short, with the chip covering much of the line. Review the kit’s spacing and how the gate samples these lines and external focus marks.
- Raise CycleWaveform’s 10 px edge numbers and 10.5 px bus values together and check the bus cutouts. The bus values appear in runs A through D at both widths. G6 reported 46 phone samples in the kit across both themes. G5 flagged the faint guides, as low as 1.10 to 1. Its existing horizontal scroller hides later clock edges at 390, just as the original did. S8 leaves those internals to the kit.
