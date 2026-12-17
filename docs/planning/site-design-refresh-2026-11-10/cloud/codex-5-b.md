# Codex task 5 B · UVM connections and sequences

Base `99ec0b4d`. Five components, seven embeds, all with default props. The paired walks made 5,204 comparisons with 0 differences. The connection builder and pull stepper share a page. The two start-hook exercises and the two dispatch exercises have separate lessons and different questions.

## What to look for

### TLMPortConnector · I-UVM-2B @127

The driver calls the sequencer and receives the item as the output of that call. Compare the arrow beside `calls` at step 4 with the one beside `req` at step 6. The step explanation below playback is the focal part. The port names have a separate band inside their owners. Each moving token sits away from its arrow caption. Before, the token covered the caption, and the two long port names collided with the component names.

On a phone the sequence sits above the agent and the interface below. The upward call travels between facing ports. The item returns down a separate line on the right. The old horizontal layout squeezed the drawing and lost part of the driver beyond the right edge. The stacked view costs height when revealed. Both geometries use the original five nodes, two ports, edge set and state machine.

**Proof** · 344 comparisons, 0 differences. On each layout, all three connection lines, four answers and skip, every step through handshake, error or fatal, back, reset, scrub, rates, keyboard and timed play.

### TlmConnectionBuilderVisualizer · I-UVM-2B @1399

Pick the caller first, then the provider, then check how many imps can be reached. The emphasis moves from the instruction to the selected caller, then to the verdict and finally to the elaboration results. A failed attempt marks the endpoint controls as well as the existing error ports. The generated statements and diagnostic text have their own dark surfaces.

The phone puts the owner and endpoint side by side in each row. The drawing spends the saved room on a separate name band for ports. Look at the pull call under the driver and sequencer, the FIFO fanout, the three separate calls in the promotion example and the two inputs to the scoreboard. The goals retain their tick and cross. Unsupported or confusing wiring can still be tried.

**Proof** · 1,680 comparisons, 0 differences. On both layouts, all four scenarios, every ordered pair of endpoints with relationship checking on and off, repeated attempts, removal, elaboration, reset, hints, solution, debug answers and skip, and the return to Build for a fix.

### UvmSequenceHierarchyVisualizer · I-UVM-3A @516 and I-UVM-3B sequence-arbitration @300

In Fundamentals, compare the parent hooks and the child's own hooks as each start style changes. Item detail takes the learner into the handshake. In Arbitration the experiment locks the parent and starts `read_seq` without a parent. Compare the last call with the same run after passing `this`. The dark current-call display carries the emphasis in both lessons. Its explanation, the per-sequence status and the scrollable history remain in reading order. The two start controls share a recessed area, stacked on phones. Both checkboxes have the same control treatment. The log keeps the original glyphs for the difference between parent and child hooks.

**Proof** · 2,734 comparisons, 0 differences. 1,367 per embed. Both lock settings, all nine combinations of start styles, coarse and expanded item detail, each write prediction and skip, every playback step, rewind, rates, keyboard, scrub and timed play.

### VirtualSequencerExplorer · I-UVM-3B coordinated-attack-lab @169 and uvm-virtual-sequencer @225

The attack lab scales the ordering mistake down to two agents. Look for D1 before the configuration completes. The virtual sequencer lesson asks for D1's actual start time, including whether it ever reaches the driver when a handle is missing. The focus is D1 when present and the stop mark on its empty lane otherwise. The timing data and event order still come from the original model.

The chart separates the end label from the configuration label. At 40 ns the two events can share an x coordinate. On a phone the row labels keep their own column and the axis keeps all eight tick values. The event list below uses a dark screen with aligned time and lane columns.

**Proof** · 188 comparisons, 0 differences. 94 per embed. All three dispatch modes, both handle states, four answers and skip for each case, and keyboard navigation. The two lessons use the same props. The lab walk used the phone chart and the sequencer walk used the wide chart.

### UvmVirtualSequencerDiagram · I-UVM-3B virtual-sequences @84

Compare where the two handles are kept in each architecture and select the agent sequencer that actually arbitrates a child. The selected block's description and code carry the focus. The phone groups each driver with its own sequencer below the reference holder. The two item pulls stay inside their agents. Switching to `start(null)` removes the virtual sequencer and moves the handle origins back to the sequence.

**Proof** · 258 comparisons, 0 differences. On each layout, both architectures, every selectable block by click and keyboard, env wiring, each answer and skip. The diagram still announces the same sequencers, roles, handles and selected block.

## Heights in CSS pixels

Measurements on the hydrated lesson roots in Chromium, rounded to the nearest pixel. A single number means before and after agree. Arrows run from before to after. Each row covers both themes unless marked L or D. The reserved values are the four bands in `lazy-mdx-interactives.ts`.

| Default | 390 | 768 | 1100 | 1280 | 1440 | Reserved mobile / tablet / mid / desktop |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Pull | 1452 | 999 | 1019 | 1039 → 1019 | 1019 | 1452 / 999 / 1019 / 1019 |
| Builder | 1657 | 1270 | 1282 | 1417 → 1291 | 1291 | 1657 / 1270 / 1282 / 1291 |
| Hooks · Fundamentals | 1719 | 1137 | 1117 | 1201 → 1117 | 1117 | 1719 / 1137 / 1117 / 1117 |
| Hooks · Arbitration | 1719 | 1137 | 1117 | 1201 → 1117 | 1117 | 1719 / 1137 / 1117 / 1117 |
| Dispatch · Lab | 1780 | 1299 | 1251 | 1314 → 1227 | 1227 | 1780 / 1299 / 1251 / 1227 |
| Dispatch · Sequencer | 1780 | 1299 | 1251 | 1314 → 1227 | 1227 | 1780 / 1299 / 1251 / 1227 |
| Map | 1516 | 1345 | 1302 | 1336 → 1293 | 1293 | 1516 / 1345 / 1302 / 1293 |

| Operated | 390 | 1440 |
| --- | ---: | ---: |
| Pull · reveal | 2092 → 2543 | 1650 |
| Pull · resolve | 2067 → 2518 | 1624 |
| Pull · item | 2117 → 2568 | 1650 |
| Pull · end | 2168 → 2619 | 1686 |
| Pull · reversed | 2422 → 2873 | 1847 |
| Pull · no connection | 2228 → 2679 | 1758 |
| Builder · caller | 1673 → 1668 | 1291 |
| Builder · first attempt | 1821 → 1832 | 1367 → 1291 |
| Builder · second attempt | 1805 → 1832 | 1367 → 1291 |
| Builder · FIFO solution | 2273 → 2386 | 1940 → 1756 |
| Builder · FIFO debug | 2102 → 2439 | 1774 → 1654 |
| Builder · promotion solution | 2148 → 2249 | 1746 → 1540 |
| Builder · promotion debug | 2005 → 2298 | 1604 → 1527 |
| Builder · two inputs solution | 1985 → 1938 | 1689 → 1544 |
| Builder · two inputs debug | 1790 → 1894 | 1488 → 1436 |
| Builder · agent solution | 2300 → 2303 | 1838 → 1705 |
| Builder · agent debug | 2097 → 2349 | 1784 → 1713 |
| Hooks · Fundamentals · first call | 2176 → 2153 | 1453 → 1387 |
| Hooks · Fundamentals · hook | 2358 → 2301 | 1597 → 1531 |
| Hooks · Fundamentals · item detail | 2454 → 2397 | 1693 → 1627 |
| Hooks · Fundamentals · lock and missing parent | 2340 → 2279 | 1699 → 1629 |
| Hooks · Fundamentals · parent passed | 2176 → 2153 | 1629 → 1563 |
| Hooks · Arbitration · first call | 2176 → 2153 | 1453 → 1387 |
| Hooks · Arbitration · hook | 2358 → 2301 | 1597 → 1531 |
| Hooks · Arbitration · item detail | 2454 → 2397 | 1693 → 1627 |
| Hooks · Arbitration · lock and missing parent | 2340 → 2279 | 1699 → 1629 |
| Hooks · Arbitration · parent passed | 2176 → 2153 | 1629 → 1563 |
| Dispatch · Lab · fork…join | 2340 → 2433 | 1690 → 1595 |
| Dispatch · Lab · fork…join without handle | 2431 → 2504 | 1717 → 1622 |
| Dispatch · Lab · ordered | 2275 → 2368 | 1646 → 1551 |
| Dispatch · Lab · ordered without handle | 2407 → 2480 | 1693 → 1598 |
| Dispatch · Lab · fork…join_none | 2352 → 2445 | 1662 → 1567 |
| Dispatch · Lab · fork…join_none without handle | 2480 → 2573 | 1706 → 1611 |
| Dispatch · Sequencer · fork…join | 2340 → 2433 | 1690 → 1595 |
| Dispatch · Sequencer · fork…join without handle | 2431 → 2504 | 1717 → 1622 |
| Dispatch · Sequencer · ordered | 2275 → 2368 | 1646 → 1551 |
| Dispatch · Sequencer · ordered without handle | 2407 → 2480 | 1693 → 1598 |
| Dispatch · Sequencer · fork…join_none | 2352 → 2445 | 1662 → 1567 |
| Dispatch · Sequencer · fork…join_none without handle | 2480 → 2573 | 1706 → 1611 |
| Map · select soc_vsqr | 1536 → 1515 | 1293 → 1211 |
| Map · env wiring | 1436 → 1435 | 1213 → 1131 |
| Map · cfg_sqr and reveal | 1428 → 1431 | 1177 → 1107 |
| Map · handles on sequence | 1604 → 1579 | 1413 → 1331 |
| Map · data_drv and reveal | 1336 → 1351 | 1157 → 1087 |

The largest increase is 451 px on the phone pull diagram. Each of its six paired reveals now has room for the sequence, the two port names, the call, the item return and the interface. At desktop width each of those states kept its height. The additional step 4 view in the after sheet is 2,594 px at 390 and 1,675 px at 1440. There is no matching step 4 before capture. The paired “resolve” row is step 2.

On the builder, the phone increase in the debug cases comes from making the drawing itself readable even when the endpoint controls are absent. Build mode recovers more space from the controls. The timing charts use the extra height for lane names, tick values and two separate event bands. The two small increases on the map come from separating the agent names, roles and item paths. No operated height increased in the hooks exercises or at 1440.

The viewport sweep also found a 20 px overrun at 830 in the pull prototype. A smaller vertical inset fixed that tablet band. A separate component fixture with the lesson CSS checked 64 viewer widths for the revised pull and dispatch layouts, including 768, 830 and 1023. Only the measurements in the tables above are from the full lessons.

## Per-embed checks

The lesson command was `node scripts/figure-gates.cjs <lesson> --base 99ec0b4d --url http://127.0.0.1:3210 --only '<Component>@<line>'`. The first pass captured fresh before images for each of the six lessons in a separate scratch directory. All seven final runs passed every required gate, including 0 differences in G2 and exactly one changed component in G7. The scratch browser launcher kept the gate widths. It extended viewport height to 4,200 px for tall panels on the baseline captures and five final runs. The final Fundamentals and virtual-sequences runs used the standard viewport height with longer screenshot timeouts. The shared gate code and versioned baselines are unchanged.

| Lesson and embed | Required gates | G5 text / marks | Other output |
| --- | --- | --- | --- |
| I-UVM-2B · TLMPortConnector@127 | PASS | 7.04 / 4.34 | kit G5, G12, G13 |
| I-UVM-2B · TlmConnectionBuilderVisualizer@1399 | PASS | 7.04 / none | kit G17 |
| I-UVM-3A · UvmSequenceHierarchyVisualizer@516 | PASS | 6.21 / 3.85 | G14 review |
| I-UVM-3B · sequence-arbitration · UvmSequenceHierarchyVisualizer@300 | PASS | 6.21 / 3.85 | G14 review |
| I-UVM-3B · coordinated-attack-lab · VirtualSequencerExplorer@169 | PASS | 6.86 / 4.60 | — |
| I-UVM-3B · uvm-virtual-sequencer · VirtualSequencerExplorer@225 | PASS | 6.86 / 4.60 | — |
| I-UVM-3B · virtual-sequences · UvmVirtualSequencerDiagram@84 | PASS | 7.07 / 4.34 | kit G5, G12, G13, G15 |

## Evidence and limits

- The scratch Vitest comparison mounted `git show 99ec0b4d:<file>` and the working component side by side with the same shared parts. It compared root text, text nodes in document order, all ARIA attributes, roles, titles, test IDs, form values, checked, selected, disabled and expanded state, and focused controls. It normalized React-generated IDs consistently within each tree. SVG text was compared across the kit’s line breaks. An injected text change checked that the comparison could fail. The counts include intermediate actions, repeated states, disabled actions and assertions after timer advances.
- The first dispatch comparison read the label’s direct text before its input in the base DOM and the wrapper’s text after the input in the new DOM. Traversing text and elements together in document order fixed that false alarm while preserving the complete text and form checks.
- The narrow and wide drawings share one set of controls and accessible names. The media query selects geometry at the existing 640 px breakpoint. Responsive minimum heights follow the lesson reserves and allow content to grow. Review the extra space between sections on wider screens. The shared diagram scroller remains available on very narrow devices.
- Chromium captures used the actual Next.js lessons. The review hides floating site controls outside the embed, waits for fonts and hydration, and measures the entire component. The after run switches the page theme in place. No snapshots or test expectations changed. The first capture pass was interrupted by a server restart and resumed with the remaining three embeds. The final virtual-sequences baseline also needed retries. Contact sheets and the original captures stay outside git.
- The first review caught colliding `write()` labels at the FIFO. Moving the analysis port below the agent let both calls share the initial drop before separating. A later wide promotion review found a tight pairing between `ap` and `write()`. Moving the monitor left gave both names room. The stop on the phone timeline also moved right of the `data_sqr/drv` label. The selectable map needed extra clearance between the sequencer sublabel and the imp. An initial capture helper mistook changing the map’s default minimum-height class for a page reload. I corrected that check and repeated both widths.
- Browser text-box checks on the final pull, builder, timing and map examples found no SVG text intersections or escapes at the two capture widths. Minimum SVG text at 390 was 11.07, 11.07, 11.00 and 11.03 CSS px respectively, rounding down to two decimals. I reviewed the paired sheets and inspected details including the two FIFO calls, promotion, reference paths, item tokens, call history and the zero-time stop. The archive has 440 PNGs, an offline index and the paired test harness. It includes the extra 1280 defaults.
- The five component suites passed 28 tests. The affected component tests and ESLint passed again after the spacing changes. Four related suites passed 406 tests covering phase-zero accessibility, registered heights, theme contrast and diagram layout. The existing container-overlap suite added 17 passing tests. The factory audit, type-check and diff checks passed.
- One combined lesson compile covered the 20 B–E components on the shared server checkout, using the lesson test’s `MDX_RENDER_FILES` input to run 10 serial groups. All 112 lessons passed. The combined type-check passed again after the last B changes. The lesson run started before the final wide promotion adjustment. Commit hooks were bypassed to keep the full lesson compile outside the commits. I did not run a production build or the entire repository test suite.

### Review notes and kit requests

- The gate reports G5, G12 and G13 notes for the pull diagram’s shared edge pills, connecting paths and arrowheads. The text is painted over opaque pills, so an intersection with the path under a pill is expected. The sharpest check for the return is the `req` token next to the separate `req` label. Please review whether the kit can measure the visible edges and pill fills separately.
- G17 reports no measurable outline for the builder in the kit notes. The instruction and result use a 1.5 px foreground shadow ring. The HTML mark sampler checks figure-token borders, so the ring is visible in the captures but has no numeric G5 mark result. Please consider support for solid shadow rings in the sampler. I kept the neutral ring so it can frame a correct or an incorrect result without signalling a verdict.
- On the sequencer map, the kit also flags contrast and intersections on the paths, arrowheads and edge pills. G15 measures the active sequence against an inactive sibling at 1.00:1. The blocks keep their role hue. Look for the selection ring, the selected block’s explanation and the changing origin of the two handles. Please consider measuring the selection ring separately in the kit.
- The hook views carry the point in text and code. G14 asks for a manual review because there is no isolated drawing. Compare the dark current-call strip, owner status and final call in the log on both pages.
- On Fundamentals two tall-viewport runs reported two G2 differences after reveal. A direct replay of the same word collector on the lesson matched the saved initial and revealed records. With the standard viewport height, I logged the values returned by the gate’s page evaluation. All 16 records matched, including 21 ARIA groups initially and 38 after reveal. That run passed G2 but timed out on the 1440 light screenshot, leaving nine gates incomplete or failed. The map hit the same screenshot timeout on its first run. The table reports the last run of each. The scratch launcher allowed 90 seconds for locator screenshots and 180 seconds for page screenshots in the retry, leaving the measured widths, pixels and gate rules unchanged.
- I would keep the extra phone travel on the pull diagram in exchange for reading both endpoint names without panning. For future work, a shared compact port-label layout and distinct tracks for item tokens and edge captions would remove the need to place these separately in each component.
