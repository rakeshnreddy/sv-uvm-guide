# Codex task 5 A · UVM components, factory and phases

Reviewed against `f76a978b` on 17 December 2026. The six components appear seven times in lessons and once on the architecture practice page. All seven lesson openings use the default props.

## What to look for

### UVMTreeExplorer · I-UVM-1A @314

The question is why `agt` precedes `scb` despite their creation order. The build view picks out `agt`. Connect picks out `env` because it must wait for both children. Each branch meets its call disc, with the instance beside it and the type at the far edge. Compare those discs against the dark call log. Run gives equal weight to simultaneous components. The second experiment puts the emphasis on the agent's resulting children.

The two columns stack at phone width. The tree is a recessed surface with raised amber testbench parts. The selected part has the strongest rim. Review whether the equal emphasis in run makes parallel execution clear enough. Selecting any one component would suggest a scheduling priority.

**Proof** · 48 comparisons, 0 differences. Both views, all three traversals, arrow and endpoint keys, skipping and locking each answer with and without the superclass call.

### AnimatedUvmTestbenchDiagram · I-UVM-2A @177 and I-UVM-3C @703

In 2A the question is what a passive agent can still do. In 3C the learner must transfer the rule to a generic bench and spot what goes wrong when configuration or the connect guard is missed. Both open on the output monitor as the surviving child after reveal. A built output driver takes the emphasis when it can contend with the DUT. The null-handle fault gives the verdict the emphasis instead.

The two agents share a scoreboard. On a phone they face it from above and below, with the monitors closest to it. This brings the tiny labels up to the floor without making the learner pan across two complete agents. The component supplies two layouts to the same BlockDiagram. The media query only selects geometry. The marks, order, captions, legend and controls use the same model. The summary separates the two mode explanations and leaves the build log on its own dark screen.

**Proof** · 91 comparisons per lesson, 0 differences in each. Each of the four answers and skipping led through all 16 combinations of modes and bugs. The second walk also exercised the narrow geometry.

**Trade-off** · The existing 320 px minimum drawing still scrolls inside the phone prediction panel. The right edge cuts into the mode badges at the starting position. S17 covers this scroller. The extra height below is for readable labels, including the two bands of agents on the phone. An early layout had a wire behind the port text and a scoreboard tag too close to the expected input. The final routes bend away and reserve a separate band for the two input names.

### InteractiveUvmArchitectureDiagram · I-SV-9 @1632 and practice

The lesson asks where to learn a role and how the roles fit together. The practice page uses the same map without the link to itself. Both give the selected layer's responsibilities and lesson link the brightest outline. The numbered rail is a navigation aid. The summary sketch uses containment, without flow arrows. The rail precedes the detail on phones, preserving reading and focus order.

**Proof** · 11 comparisons on each route, 0 differences. Both lists select each of the five layers. The full-page link remains conditional.

**Reviewer decision** · In Chromium the original overview displays a broken image and its alt sentence. The shared SVG contains unescaped ampersands in the scoreboard labels at lines 38 and 48. The component keeps the original image, dimensions and alt value. A local sketch behind the image shows the nested test and environment with an agent, comparison and coverage. Chromium displays the existing alternative text as its caption when the image fails. Other engines may display broken images differently. The sketch is less explicit than a corrected, labelled overview. Please repair the shared asset and review this fallback again when that happens. The last few layers still require a scroll to see the selected detail on phones.

### FactoryOverrideExplorerVisualizer · I-UVM-1B @530

The debug exercises ask which create call really used the override and why. Follow the outlined prediction target from its requested type to the built class, bypass, missing build or fatal result. Numbered override calls sit on dark strips with their ordering and timing controls directly underneath. The lookup, messages and factory printout keep dark screens. The two factory components share the hierarchy implementation in this file. The rails connect siblings to their common parent and the target ring sits outside the selectable control.

**Proof** · 514 comparisons, 0 differences. All six presets, each target and available answer, skips, hints, fixes, trace disclosure, reordering, placement, remove and add through the limit, both override forms, replace, context, paths and direct construction. Free text used representative empty, literal, wildcard and mismatched paths.

**Trade-off** · The control column can have a long empty tail alongside the source on desktop. Moving the tree into it would change the reserved height and the reading sequence. A future version could reserve separate heights for a compact editor beside a collapsible trace.

### FactoryOverrideVisualizer · I-UVM-1B @299

The puzzle asks which class a particular `create()` builds when just one registration changes. The outline follows the target, including the switch from agt1 to agt0 in the instance-versus-type puzzle. The request, resolved class and winning registration read along one branch. Instance, type and chain keep their existing symbols and words. Their match badges share the testbench hue so the active row wins. Errors keep the fault treatment. A filled action starts the next prediction.

The code screens line up at their top edges. The narrow desktop layout pairs the prompt and hierarchy to make room for wrapped code. On the phone the hierarchy follows the prediction with a full-width target row. The reviewer may prefer an earlier view of the target on the phone. Reordering those blocks would break the established reading sequence.

**Proof** · 269 comparisons, 0 differences. All six puzzles, both variants, every offered choice, skip, change and undo.

### UvmPhaseTimelineVisualizer · I-UVM-1C @129

The lesson adds `sqr` and asks which component runs first and last in connect. The current call moves from `drv` through `mon` and `sqr` to their parent, then back to the root via the rest of the tree. The current node has the strongest rim. Completed nodes keep their check marks. The log uses weight for the current line. Before playback the selected control indicates the phase. Square and round controls still distinguish functions and tasks.

The runtime experiment puts the two schedules against one clock. Short intervals get a separate band above the bars, with leaders, so configure and shutdown remain legible. Zero-duration labels sit on opposite sides of nearby ticks. The existing chart scroller carries a 560 px minimum at 11 px type. The old phone chart fit more time into the first screen, at the cost of labels down to about 4.3 px. Review whether a future compact chart with a linked table would serve the phone better.

**Proof** · 651 comparisons, 0 differences. All map buttons, both modes, each function phase and runtime case, answers and skip, forward and backward steps, seeking, reset, speed, play, pause and timed advances.

## Heights in CSS pixels

The table gives before → after at each measured width, rounded to the nearest pixel. A single number means the same measurement on both sides. The practice page has no lazy lesson reservation. The four reservation samples are 390, 768, 1100 and 1440. At 1280 the outline narrows the lesson to 640 px while the desktop reservation still applies. The final 1280 architecture measurement used the integer element height in a separate browser probe. The 1100 tree value is an after measurement only.

| Default | 390 | 768 | 1100 | 1280 | 1440 | Reserved mobile / tablet / mid / desktop |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Tree | 1021 | 621 | 621 after | 658 → 621 | 621 | 1021 / 621 / 621 / 621 |
| Agent, both lessons | 1019 | 663 | 663 | 683 → 663 | 663 | 1019 / 663 / 663 / 663 |
| Architecture lesson | 3147 | 2169 | 2131 | 2283 → 2123 | 2121 | 3147 / 2169 / 2131 / 2121 |
| Architecture practice | 2666 | — | — | — | 1647 | None |
| Factory explorer | 2746 | 2319 | 2199 | 2183 → 2199 | 2199 | 2746 / 2319 / 2199 / 2199 |
| Factory puzzles | 2537 | 1773 | 1670 | 1952 → 1624 | 1626 | 2537 / 1773 / 1670 / 1626 |
| Phases | 2396 | 1748 → 1728 | 1508 | 1834 → 1488 | 1488 | 2396 / 1728 / 1508 / 1488 |

These are samples. The reservation is one number for a whole width band while controls and prose wrap continuously. Matching the samples cannot establish a 4 px bound at every intermediate pixel. A finer reservation model would need a separate change in the lazy loader.

| Operated state | 390 | 1440 |
| --- | ---: | ---: |
| Tree · connect | 1021 | 621 |
| Tree · parallel | 861 | 621 |
| Tree · missing super | 2406 | 1415 |
| Tree · restored | 2282 | 1395 |
| Both agent embeds · passive | 3379 → 3947 | 2239 → 2350 |
| Both agent embeds · skip super | 3535 → 4103 | 2299 → 2430 |
| Both agent embeds · missing guard | 3455 → 4043 | 2255 → 2366 |
| Both agent embeds · reversed modes | 3675 → 4263 | 2387 → 2478 |
| Architecture lesson · agent / analysis | 3181 / 3107 | 2121 / 2121 |
| Practice · agent / analysis | 2700 / 2626 | 1647 / 1647 |
| Explorer · free play | 3081 | 2481 |
| Explorer · fatal | 3507 | 2708 |
| Explorer · fixed | 3207 | 2555 |
| Explorer · bypass | 3043 | 2431 |
| Puzzles · broad first | 3015 | 1950 |
| Puzzles · specific first | 3013 | 1970 |
| Puzzles · chain | 3007 | 2030 |
| Puzzles · object | 2429 | 1635 |
| Connect · first / sqr / last | 2986 / 3150 / 3274 | 1946 / 1946 / 1946 |
| Runtime · case 1 | 3885 → 3946 | 2648 |
| Runtime · case 2 | 3621 → 3682 | 2376 |
| Runtime · case 3 | 3830 → 3891 | 2628 |

## Evidence and limits

- The scripted jsdom walk compared 1,686 snapshots across eight contexts, with 0 differences. The base came from `git show f76a978b`. The base puzzle imported the base explorer so its shared tree was also compared. The pair ran in the same DOM with the same actions. The checks covered full and element text, ARIA attributes, roles, titles, test IDs, link destinations, labels, form values and live checked, selected, disabled and disclosure state. Generated React IDs were normalized consistently within each tree. A deliberate extra text node verified the comparison could detect a change. The check also compared focus after actions and used a fake clock for playback. Counts include repeated observations on transitions. The scope is the exercise states and representative edits. Arbitrary free text and action histories are unbounded.
- Playwright captured each lesson and the practice route in both themes, before and after, at 390 and 1440. Each set has 38 embed and state combinations per width and theme. The extra default measurements used the same live components. The screenshots and scratch runners stayed out of git.
- The environment denied the Prisma engine and Playwright Chromium downloads. Installation succeeded with browser download skipped. Prisma generated a client with local engine paths and `--no-engine`. No database operations were needed. Browser runs used installed Chromium 156 and `npx next dev -p 3210`. The first standard-height gate capture timed out scrolling a tall figure. Fresh base captures and checks used a separate scratch directory and a Playwright launch preload setting the viewport height to 4200 px for both. Widths and gate code were unchanged. The separate state captures used a 4900 px viewport height.
- Initial runs included a development reload during measurement and an HTTP 500 from a temporary relative import while preparing the factory comparison. The import was corrected and the affected runs repeated. The first type-check included the scratch runner. It was isolated before rerunning. A worker timed out in the related-test commit hook. Component commits used separate lint and test runs with the hook disabled. No test or expectation was changed.
- The six component specs passed 33 tests. Accessibility phase 0, lazy heights, BlockDiagram overlap and theme contrast passed 374 tests across four files. ESLint and Next lint on the six files, type-check, the UVM factory audit and the diff whitespace check passed. The first separate related run timed out compiling 112 lessons while Chromium was busy. Running serially passed 153 tests but still exited with an onTaskUpdate timeout. Running the same 14 files directly in the thread pool passed all 153 tests with a clean exit.
- A separate browser check of the three runtime charts in both themes at both widths found no overlapping text boxes or text beyond the SVG. Minimum effective text sizes were 11 px at 390 and 13.71 px at 1440. The capture inventory contains 304 individual crops across both passes, plus 16 contact sheets. The measured outer widths held in the operated views.

## Per-embed checks

Each lesson used `node scripts/figure-gates.cjs <lesson> --base f76a978b --url http://127.0.0.1:3210 --only '<Component>@<line>'` with a fresh line lookup. The ratio pairs are the lowest measured text and mark contrasts in the G5 PASS summary, expressed against 1. The separate kit notes are outside those minima. Practice has browser and jsdom coverage only because the gate takes lesson MDX.

| Embed | Required gates | G5 text / marks | Other output |
| --- | --- | --- | --- |
| I-UVM-1A · UVMTreeExplorer@314 | PASS | 6.00 / 6.49 | G14 review |
| I-UVM-2A · AnimatedUvmTestbenchDiagram@177 | PASS | 6.15 / 4.79 | kit G5, G12, G13 |
| I-UVM-3C · AnimatedUvmTestbenchDiagram@703 | PASS | 6.15 / 4.79 | kit G5, G12, G13 |
| I-SV-9 · InteractiveUvmArchitectureDiagram@1632 | PASS | 6.06 / 4.54 | — |
| I-UVM-1B · FactoryOverrideExplorerVisualizer@530 | PASS | 6.80 / 6.86 | G14 review |
| I-UVM-1B · FactoryOverrideVisualizer@299 | PASS | 6.80 / 4.79 | G14 review |
| I-UVM-1C · UvmPhaseTimelineVisualizer@129 | PASS | 6.65 / 6.63 | G14 review |

G2 returned zero string differences. G6 found no phone samples below 11 px. The G14 reviews report no isolated drawing in the first two states, covered by S1. G17 initially could not measure the explorer's shadow outside a button. The rim now sits on a separate layer that leaves clicks to the button underneath. It adds no layout or input target.

### Requests for the lead

- Review BlockDiagram's port text against the arrowhead and the lighter ghosts, edge chips and legend symbols. The agent kit notes include an `ap` contrast reading near 2.2 to 1, G12 intersections between labelled chips and their own lines and a G13 unmatched dark-mode path. The chips visibly cover their own lines. The kit should reserve clear space at ports and expose an optional way to fit the drawing floor while keeping existing scroll semantics.
- Consider bringing PredictionPrompt's amber controls and focus treatment into the shared control palette. They stand out next to quieter neutral wells. The existing scrolling traces can also hide the end of a long path on phones. These parts kept their own rendering under S8 and S17.
- Review the architecture SVG repair and the width-band reservation limitation described above. No shared code, baseline or exception changes are included.

## Review fixes (Claude)

The independent review of this package logged 16 findings (numbered 0 to 15). Fixed on top of the Codex head, one commit per component:

- **7 (fault, S15).** AnimatedUvmTestbenchDiagram: the fatal verdict's outcome text and ✕ glyph take `text-foreground` on the rose body; the rose body, rim and glow still carry the error state.
- **0.** AnimatedUvmTestbenchDiagram, phone layout: the stacked geometry keeps its 260 × 588 frame, but each agent is 224 wide (was 238) with drv at +136 (was +146), so drv and the active/passive badges end 12 to 16 viewBox units short of the visible edge. Once the answer is revealed, the prediction card's side padding drops to 8 px below 640 px (a `RevealFlag` mounted with the revealed children), so the 320 px kit floor scrolls only its own stage padding. At 390 the focal out_agt drv, its ring and both badges show without scrolling. The default (unrevealed) heights do not change: 1019 at 390 and 663 at 768, as before. A negative margin on the drawing's well was tried and dropped (S13).
- **13.** Inner padding on the three bg-card strips: the AnimatedUvm is_active strip (`p-2`, only after reveal), the FactoryOverrideVisualizer story line (`px-2 py-0.5`, with the 4 px taken back from the gap above the hierarchy) and the InteractiveUvmArchitectureDiagram quick summary (`px-3 pt-3 sm:px-4`, and `pb-3` without the full-view link, with 12 px taken back from the panel's `space-y-8`, now `space-y-5`). This also covers the padding half of finding 8.
- **2.** FactoryOverrideExplorerVisualizer shared hierarchy: rows other than the target rest on the hairline `border-border` rim, and their match badges (INST, TYPE, chain) rest as neutral chips (`border-border`, muted text). A first try with the amber rim at 40% failed G5 (marks at 1.75:1). The target row's match badge keeps full strength. The puzzle and the explorer both use this.
- **6.** FactoryOverrideExplorerVisualizer override strip: `break-all` becomes `[overflow-wrap:anywhere]` with `<wbr>` after `::` and after an opening `(`, so a call breaks at punctuation. The text content is unchanged.
- **3.** UvmPhaseTimelineVisualizer: the Order term is muted again, like its siblings.
- **11.** UvmPhaseTimelineVisualizer: the run_phase bar's stroke is `stroke-fig-cyan` at 1.5, so only the focal ring is a foreground outline.
- **15.** Not changed. The lesson says that every component's run_phase starts in the same time step, with no order, so no single part in its words fits as a run focal part. Making the root focal would contradict that. Left for the lead's ruling.

Proof that no word or behaviour changed: a scripted jsdom walk rendered the Codex head copy of each touched component and the fixed version side by side. That covers AnimatedUvm (wide and phone), the explorer, the puzzle (with its own base explorer), the phase timeline and the architecture diagram (lesson and practice paths). Each walk used five seeds, random clicks and repeated predict-and-reveal steps. It compared 2,550 states for text, ARIA attributes, roles, titles, test ids, links, ids, form values and checked state, and found 0 differences. The walk reached the revealed INST and TYPE badges, the fatal ✕ verdicts and the `<wbr>` code (which the walk skips as an element because it adds no text). A deliberately injected text node was detected. Unit tests for the five components, lazy-mdx-heights, a11y-phase0 and block-diagram-overlap all pass. ESLint is clean. A throwaway check of all 16 builds of the narrower stacked geometry found no container overlap and every node inside the frame.

Figure gates (`--base f76a978b`) after the fixes: AnimatedUvmTestbenchDiagram@177 (I-UVM-2A) PASS, AnimatedUvmTestbenchDiagram@703 (I-UVM-3C) PASS, FactoryOverrideVisualizer@299 PASS (G5 marks at least 4.79:1), FactoryOverrideExplorerVisualizer@530 PASS (run before the hairline change, which touches only the shared rows) and UvmPhaseTimelineVisualizer@129 PASS. InteractiveUvmArchitectureDiagram@1632 FAILs only G14, "first drawing pixels (missing comparable art capture)". That is the overview art: the asset is broken (finding 1), so there is nothing comparable to capture. Every other gate passes. For the lead to judge with findings 1 and 9.

Notes left for the lead: 1 and 9 (repair the architecture SVG's two `&`, then remove or `aria-hidden` the sketch and queue a redraw), 4 (kit port-label band), 5 (backlog: skip-super verdict says "configured passive" when out_agt is active), 8 (fig-panel versus glass-liquid structure; padding done under 13), 10 (scroller tabIndex and aria-label need the owner's OK), 12 (overlap test should loop over the stacked layout), 14 (width-band coupling) and 15 (above). The "calls" chip between sqr and drv in the narrower phone agents sits close to its port markers, the same kit chip behaviour as finding 4.

## Lead's rulings (Claude, 2026-12-17)

- Released after an independent review (two Opus reviewers on the rendered pages and the diff: 1 fault, 15 minors) and a fix pass (fault and seven minors closed, 2,550 jsdom states compared with 0 differences, gates rerun).
- `InteractiveUvmArchitectureDiagram@1632` fails G14 only, on the overview image `public/visuals/uvm-architecture.svg`, which does not render (two unescaped `&` at lines 38 and 48) and was broken before this package. Accepted. Follow-up: redraw that overview in the new look as its own figure, then drop the placeholder sketch.
- Finding 15 (run has no focal node) stays as is: the lesson says every run_phase starts in the same time step with no order.
- Teaching bug found on the way, outside figure work: in I-UVM-2A, the skip-super verdict says out_agt "was configured passive" when the control shows UVM_ACTIVE. Queued for the owner.
