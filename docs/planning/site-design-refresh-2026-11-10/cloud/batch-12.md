# Figures batch 12: follow-ups (2026-12-21)

Branch `figures/batch-12`, cut from checkpoint 57 (`822afc439`). This batch draws nothing new. It fixes defects that the reviews of batches 8 to 11 found in components that are already in the new figure look, so it starts at the closing stage: the lead's rulings F1 to F6 are in the closing stage section below, and each component has a part write-up in `batch-12.parts/`.

## Components

| Item | Files | Embeds |
| --- | --- | --- |
| F1: invalid shadow value (`hsl(var(--fig-obj-shadow)/N)` drops the whole box-shadow) | InterfaceSignalFlow, AxiIdOrderingVisualizer, ClockingBlockSkewVisualizer, FsmEdgeStepper, MethodologyPhaseVisualizer, ModportExplorer, SVSchedulerRegionVisualizer, scheduler/RegionStrip (drawn by DeferredReportVisualizer and TestbenchDriveComparison), InteractiveCode | 23 |
| F2: an outline dropped by `cn()` | ConstraintSolverHeatmapVisualizer, LogicStateDiagram | 11 |
| F3: narrow timeline polish | UvmPhasingDiagram | 3 |
| F4: badge spacing | AxiDeadlockSimulator | 3 |
| F5: the WaveDrom text rule that reaches other svgs | ProtocolWaveform | 6 |

## Gate failures left

At the start none was known. The closing stage's gate record (below) has 26 of 46 embeds failing, all with the same line
on the live base: G14 "first drawing pixels" on 24 drawings not changed in the default state, G14 design declaration on
`LogicStateDiagram@95` and `@123`, and G5 on `ProtocolWaveform@459` and `@505`. Which ruling covers each is in the gate
record; the ones no ruling names need the lead.

## Still open

- `TASKS.md` rows 7 and 9 are the lead's and are not part of the jobs.
- Kit requests from batch 8: a neutral CycleWaveform highlight tone; BlockDiagram `focusId` for a container part; a `fig-generic` tone for marks on a code screen.

## Independent review

The closing stage's reviewer was the first: 4 faults (all fixed and closed by the checker) and 10 minor findings (none
fixed). The table is in "Closing stage (2026-12-21)", "Review of the closing stage" (C1 to C14).

## Closing stage (2026-12-21)

This batch had no drawing stage: it started at the closing stage. Six closing jobs worked in the worktree on their own
files, one reviewer looked at their work, four fix jobs closed the reviewer's faults, and a checker verified those fixes.
Each job's full account is the "Closing stage" section (and, where a fix job ran, the "Closing review fixes" note) of its
part write-up in `batch-12.parts/`. Proof scripts and probes are scratch files outside the repository, not committed.

### The lead's rulings for this stage (verbatim)

STANDING RULES (S1 to S18)

- S1. G14 'first drawing pixels 0.00% changed' where that drawing is the diagram kit (src/components/visual-system/**) or a shared part already in the new look (for example ProcessLanes, RegionLadder, RegionStrip, WaitForGraph): record it with the drawing's name and do not chase it; the lead accepts it, as in batches 4b and 5. G14 REVIEW notes 'No drawing isolated in the default state or after the first reveal' are accepted.
- S2. Buttons are controls, not figure objects. A primary action keeps the filled bg-primary button (or the kit PredictionPrompt's own look); secondary and text buttons keep the site's button looks. Never paint a control as a glass figure object. Keep min-h-10 on every button that has it.
- S3. One focal part per figure, taken from the lesson's words. Every other part rests at 40%, including parts in a state other than active, error and ok; no second raised or glowing object beside the focal part.
- S4. A focal outline the gate can measure: not on a <button> (a one-cell wrapper around the button carries the outline and data-fig-focus, as CoverageCrossExplorerVisualizer does) and not on a <figure> element itself (put it on a plain div inside). A focal outline takes no layout: a ring or outline, never a thicker border.
- S5. Code, logs and traces stay the dark code screen in both themes: no fig-well tint or gradient over them.
- S6. AFTER captures include the revealed and operated states that carry the point (raise --max-states, or a short scratch Playwright script for states the tool does not reach). Never commit a restyle you have not looked at on the page.
- S7. A well or screen that sits on a coloured card (the amber prediction card, for example) is opaque, so that card's hue does not become structure behind a drawing.
- S8. Kit parts keep their own look (you may not edit them): list what you see in old look as kit requests, do not override them from the component.
- S9. The test tests/components/a11y-phase0.test.tsx reads class constants from source: keep a button's class constant a plain string or cn("...") with min-h-10 in its first string.
- S10. (batch 6, T7, T8, U2, U9) Info blue is not a figure state hue. An ending, result or limit note that is neither an error nor a clean end (suspended, nothing left, a model horizon) rests as a neutral panel or chip, so the focal part stays the one lit part. A stop caused by a fault is rose (error); a clean end is emerald (ok).
- S11. (T10, U3) Active parts may stay at full strength, so the focal part wins by its outline: its ring is the strongest outline in the figure (a ring in the foreground colour, as other focal parts have), stronger than any active part's hue border.
- S12. (T9, U4) A tray or well that groups parts is recessed and opaque; its border is the parts' own hairline (border-border), never brighter than a part's rim.
- S13. (T11) No tray reaches past the column through negative margins: trays line up with the screens above and below them, and a focal ring takes an inset or the tray's own padding.
- S14. (T15, U8, batch 5 R4) One look for the component's own controls: action buttons are the filled bg-primary button; checkboxes and radios take accent-primary; a selected choice card takes border-primary with a primary tint at rest strength. No literal palette colour (cyan-500, amber-400, slate-*) on a control.
- S15. (T15 W30, T6) No amber text on a rose body; a glyph or outcome on a coloured body takes the foreground colour. A cell or token that an error message names as its cause takes the error text hue.
- S16. (W18, U7, T5) A label never touches an outline or another label: give it its own band. Minor ticks or hairline marks clear 3:1 in light; minor and major ticks differ by length, not by faintness.
- S17. (R3, U1) Text or marks behind the edge of a scroller that the base already had at 390 px are accepted: do not restructure a layout to chase them; record them.
- S18. (batch 9) Both shadow tokens (--fig-obj-shadow, --fig-obj-highlight) already carry an alpha: write hsl(var(--fig-obj-shadow)) with no '/ alpha' after it.

THE LEAD'S RULINGS FOR THE FOLLOW-UPS (F1 to F6). This batch has no drawing stage: it starts here. Its write-up cloud/batch-12.md lists the items; there is no review table yet.

- F1. (shadow value, S18) In each file named for your job, hsl(var(--fig-obj-shadow)/N) and hsl(var(--fig-obj-highlight)/N) are invalid CSS: both tokens already carry an alpha, so the browser drops the WHOLE box-shadow declaration, rings and inset lines included. Write the token with no alpha: hsl(var(--fig-obj-shadow)). Before your edit, capture the default state and one operated state of every embed at 390 and 1440 in both themes (the BEFORE). After the edit the shadows, inset lines and rings of that declaration paint for the first time, so LOOK at before and after side by side: if a shadow is now too heavy (the factor was meant to soften it), soften it with a smaller blur or offset, never with an alpha on the token; a ring that now appears must be the one focal ring (S3, S11) or be removed; a tray or well stays recessed (S12). The default height does not change. grep the file again at the end: no "fig-obj-shadow)/" or "fig-obj-highlight)/" left.
- F2. (an outline joined through cn()) tailwind-merge drops the bare "outline" class when "outline-2" follows it in the same cn() call, so the outline never paints (batch 8 found this in AxiMemoryMathVisualizer and fixed it with a template string and a unit test). Check ConstraintSolverHeatmapVisualizer (the isFocus cell, near line 446) and LogicStateDiagram (the current cell, near line 308) on the page: read the computed outline-style of the marked element in the state that sets it. If it is "none", join the classes so "outline" survives (a template string, or the outline classes in a constant outside cn()) and add a unit test that the element's class list holds "outline". The outline that then appears must be right by S3 and S11 and must clear its neighbours; look at it in both themes.
- F3. (UvmPhasingDiagram, from batch 8's closing review) In the narrow drawing the tick step is the coarser one whenever two tick labels would sit closer than 6 px (at 360 the labels ran together); the tick labels are data the component computes, not lesson words, and the wide drawing keeps its ticks. The "response lost" label and the end label never share a right edge or read as one block: the response label stays on the ring's side of the end line where there is room, else above the ring. A label keeps 4 px clear of a line's glow (the PH_TIMEOUT label was 1 px from it). No mark touches another (the end label's square touched the raise triangle at 360). The wide drawing (685 px and up) is as tall as its rows: no empty band under the diamond row. Check 360, 390, 768 and 1440 in all six scenarios with a geometry probe, and LOOK at Lost response and Never dropped at 360, 390 and 1440.
- F4. (AxiDeadlockSimulator) Number badges keep at least 6 units between them and at least 4 units from every line that is not their own, in every graph; at 390 in the B-channel graph badges 2, 3 and 4 must not form one cluster: each badge sits on its own line at a place where the lines are apart. G12 stays at 0 findings and G2 unchanged.
- F5. (ProtocolWaveform) The WaveDrom skin's page-wide rule "text { font-size: 11pt; font-weight: normal; fill-opacity: 1; font-family: Helvetica }" (WaveDromSurfaceStyle) reaches every other svg on a page that has a ProtocolWaveform, so hand-drawn figures there draw in 11pt Helvetica whatever their own attributes say. Scope the rule to the waveform's own container so it no longer reaches other svgs. Before the edit run the FULL lesson gate (no --only) on B-AHB-1, B-AHB-2 and B-AXI-1 and keep the lines; after the edit run them again. The six waveform embeds must look the same (compare before and after captures). If any hand-drawn figure of those lessons changes its G5, G6 or G12 result after the edit (its text may now be smaller), do NOT keep the change: revert it, and report each figure with its before and after line, so the lead can plan those figures first. Ignore B-AXI-1's svg@388 and figure@1293: another batch has redrawn them.
- F6. (not in this batch) TASKS.md rows 7 and 9 (a gate script and a lesson file) are the lead's; kit requests stay requests.

### What each closing job did

**F1, `SVSchedulerRegionVisualizer` and `scheduler/RegionStrip`** (`3d618d779`, `87ebd3b12`, `fd4f8f0fa`, write-ups `a0fe68e3a`)

| Item | Outcome | How |
|---|---|---|
| F1 SVSchedulerRegionVisualizer (WELL, WELL_BORDERED, simulation log) | done | `inset_0_2px_6px_hsl(var(--fig-obj-shadow)/0.5)` to `inset_0_1px_4px_hsl(var(--fig-obj-shadow))`: the factor became a smaller offset and blur. The WELL hairline (`border-border`) now paints too. No ring added. These paint only after the reveal, so the default state is unchanged. Looked at the ladder well (1440 both themes, 390 light) and the log (390 dark, 1440 light): recessed, not heavy; the log stays the dark code screen. |
| F1 RegionStrip (four highlights) | done | `hsl(var(--fig-obj-highlight))` with no alpha. The rose glow now paints on the collide segment only (one per page, the `din = 7` race card's Active segment). Once it painted it reached under the amber `din` mark and G5 in light fell from 4.66:1 to 4.15:1; a second commit softened it to `0 2px 5px 0` (no alpha) and G5 is back to 4.66:1. `DeferredReportVisualizer` has its own local RegionStrip; only `TestbenchDriveComparison` draws this file. |
| Words and behaviour | done | The diff changes only `shadow-[...]` tokens; with them stripped the old and new lines are identical. No jsdom comparison was run. |
| Tests, eslint, tsc | done | SVSchedulerRegionVisualizer, scheduler-visuals, DeferredReportVisualizer and a11y-phase0: 112 of 112; eslint clean; tsc 0 errors. |
| Heights | done | All equal to reserved before and after: SVS @524 1232 / 775, @829 1640 / 993, @1152 1134 / 793; TDC @355 and @256 688 / 462 (390 / 1440). |

Flagged and left: the amber `din` mark on the rose collide body (S15), and TestbenchDriveComparison's strip well, which
lets the coloured card show at its corners (S7); both outside this job's files.

**F1, six components (shadow-a job)** (`16eaf9621`, `55324b684`, `6d8b1613e`, `ac604c494`, `46fcb67bc`, `ede4e335f`;
write-ups `eef35cf4b`, `10b402ab3`, `35a8b27b7`, `72bbb95de`, `1ae66f84f`, `a3cd1e1d6`)

| Item | Outcome | How |
|---|---|---|
| InterfaceSignalFlow WELL | done | `inset_0_2px_6px_hsl(var(--fig-obj-shadow))`; the well's `inset_0_0_0_1px` hairline in the same declaration now paints too (not a focal ring). |
| AxiIdOrderingVisualizer TRAY | done | `inset_0_2px_6px_hsl(var(--fig-obj-shadow))`; shows after Lock in: recessed and opaque on the amber card, the checker list keeps the one ring. |
| ClockingBlockSkewVisualizer figure well | done | `inset_0_1px_hsl(var(--fig-obj-highlight)),inset_0_1px_4px_hsl(var(--fig-obj-shadow))`; soft, no ring. |
| FsmEdgeStepper DetectorDiagram well | done | `inset_0_1px_3px_hsl(var(--fig-obj-shadow))`; only in the seq-detect-101 embed; S_IDLE still the only ring. |
| MethodologyPhaseVisualizer SCHEDULE_TRAY | done | `inset_0_2px_6px_hsl(var(--fig-obj-shadow))`; trays seen after Reveal through a scratch Playwright script; UVM_FATAL still the one focal part. |
| ModportExplorer well | done | `inset_0_1px_hsl(var(--fig-obj-highlight)),inset_0_1px_4px_hsl(var(--fig-obj-shadow))`; default state; bus.ready row keeps the one ring. |
| grep, captures | done | No `fig-obj-shadow)/` or `fig-obj-highlight)/` left in the six files. BEFORE and AFTER of all nine embeds (390, 1440, both themes, default plus four operated states) with compare sheets; no shadow was heavy, none softened. |
| Proof | done | Scratch jsdom walks, batch-head copy against new: ISF 200, AxiId 400, CBS 200, Fsm 400, Methodology 200, Modport 200 states, 0 differences; a one-word mutant caught every time. |
| Tests, eslint, tsc | done | 7 files, 70 tests; eslint clean; tsc 0 errors. |
| Heights | done | Same before and after. All within 4 px of reserved except InterfaceSignalFlow at 390 (2608 against 2576), already so at the batch head (closed later by a registry fix, below). |

Flagged and left: the InterfaceSignalFlow well's `-m-2` (S13, became the reviewer's fault 1); the
ClockingBlockSkewVisualizer result note at line 484 is an info-blue panel (S10); the AxiIdOrdering waveform screen lets
the amber card through in the revealed state (S7).

**F1, `InteractiveCode`** (`d82700642`, write-up `d1a00579c`)

| Item | Outcome | How |
|---|---|---|
| STEP_COUNTER shadow | done | `inset_0_1px_3px_hsl(var(--fig-obj-shadow)/0.35)` to `hsl(var(--fig-obj-shadow))`. Live base computed box-shadow `none`; after, a soft inset plus the hairline: a recessed pill, not heavy, no ring. One-line diff, identical with `/0.35` taken out; no jsdom run; G2 0 differences on all 7 embeds. |
| Tests, eslint, tsc | done | InteractiveCodeTheme, -Fallback, -Extraction and a11y-phase0: 24 of 24; eslint clean; tsc 0 errors. |
| Captures, heights | done | All 7 embeds, 390 and 1440, both themes, default and after Next once and twice. All 28 heights match the live base. |

**F2, `LogicStateDiagram` and `ConstraintSolverHeatmapVisualizer`** (`91b146de3`, write-up `25f885628`)

| Item | Outcome | How |
|---|---|---|
| ConstraintSolverHeatmapVisualizer isFocus cell | not needed | tailwind-merge does drop `outline`, but the base string holds `outline-none` (`2px solid transparent` in Tailwind 3), so the style stays solid: computed `solid 2px` in the foreground colour, offset 1px, in both themes at 390 and 1440 on every embed with a grid. Nothing changed, no gate run. |
| LogicStateDiagram current truth-table cell | done | Computed outline was `none 0px`. The ring classes moved to an exported plain-string constant `TABLE_CELL_CURRENT_OUTLINE` (`outline outline-2 -outline-offset-2 outline-foreground`) joined with a template string; the ring is now foreground (was cyan over the cyan fill, S11) and inset. After: `solid 2px`, foreground, offset -2px, both themes, 390 and 1440. A unit test checks the class list holds `outline` (30 tests pass). jsdom batch-head against new: 0 differences over 800 states (18 with the table shown); a planted change caught. |
| Captures, heights | done | Revealed operator tab and truth-table crops at 390 and 1440, both themes, against live-site BEFORE crops: one foreground ring inside the case cell, the only ring in the figure. All 11 embeds equal to reserved. |

**F3 and F4, `UvmPhasingDiagram` and `AxiDeadlockSimulator`** (`fa4f7dd54`, `ecf033bed`, write-ups `656d616e9`, `359e78caf`)

| Item | Outcome | How |
|---|---|---|
| F3 tick step | done | `axisTicks()` retries with a smaller tick target while two labels would be under 6 px apart, narrow only. At 360 the 500 ns window reads 0 / 200 / 400 ns (was 1.2 px apart); 390 keeps step 100 (7.2 px); wide ticks unchanged. |
| F3 response lost and end label | done | The response label stays on the ring's side of the end line where it fits, otherwise above the ring in a top band; the end line starts below it and the end label moves to the ring's row left of the line. End / PH_TIMEOUT row at y 16, 12 px or more from the response row where they overlap in x. |
| F3 4 px from a glow | done | End and PH_TIMEOUT labels 9 units from the line (was 5); ▼ / ▲ near the line move to glow edge + 4; butt caps on glow lines; wide axis starts at 46 so `count 1` clears the glow at 0 ns. |
| F3 marks | done | `spreadMarks()` keeps neighbouring ▼ and ◆ 3 units apart; the Lost-response end label sits on the ring's row, clear of ▲. |
| F3 wide drawing height | done | `H_WIDE` 170 to 144; band under the ◆ row 8 px at 1440 (was 41). Revealed 1440 heights 32 px less; defaults unchanged. |
| F3 probe | done | Scratch probe at 360, 390, 768, 1440 in six scenarios: 24 of 24 views without issues (before: 15 of 24 with issues). Looked at Lost response 360 light, 390 dark, 1440 dark; Never dropped 360 dark, 1440 light; phase_ready_to_end 360 light. |
| F4 badges | partly done (closed by the fix job) | Badge placement reworked (clearances 6 / 4 from stroke edge, t 0.10 to 0.90, four rounds, per-line bow search). Badge to badge 6.2 or more in all 256 graphs; badge to line 4 or more in 252; four crowded learner-built graphs (masks 119, 127, 247, 255) stayed at 2.5 to 3.8. B-channel at 390: badges 3 and 4 about 13 units apart (were about 3). G12 0 and G2 0 on all three embeds. |
| Proof | done | UvmPhasing: 834 states in each of 4 layouts, 0 differences (at a 250 px box 43 tick-label texts differ: the coarser tick step, ruled data by F3). Deadlock: 7,192 steps, 2,871 states, 0 differences. Mutants caught. |
| Tests, eslint, tsc, heights | done | 5 files, 59 of 59; eslint clean; tsc 0. UvmPhasing 2008 / 1183 / 1203 at 390 / 768 / 1440 (reserved the same); Deadlock within 2 px of reserved. |

**F5, `ProtocolWaveform`** (`97ee8532e`, write-up `50d49abb7`)

| Item | Outcome | How |
|---|---|---|
| Scope the 11pt Helvetica rule | done | The rule is the first rule of the `<style>` WaveDrom's default skin puts inside each diagram's svg. `renderWaveDromToElement` in `src/lib/wavedrom.ts` now rewrites the bare `text{` selector to `:where(#svgcontent_N) text{` (`:where` keeps the specificity, so the skin's `.h1` to `.h6` still win). `ProtocolWaveform.tsx` unchanged. svg text outside WaveDrom drawn in Helvetica on B-AHB-1 / B-AHB-2 / B-AXI-1: 85 / 176 / 129 to 0 / 0 / 0. Waveform text stays 14.67 px Helvetica. |
| Full lesson gates before and after | done | B-AHB-1 and B-AHB-2: every hand-drawn figure's G5, G6 and G12 result unchanged (lowest text ratio moved 0.04 at most). B-AXI-1: only svg@388 (G5 4 to 0 below floor, G6 0 to 12 under 11 px, G12 16 to 0) and figure@1293 (G6 0 to 42) changed, the two F5 says to ignore, so the change was kept. The BEFORE runs of B-AHB-2 and B-AXI-1 timed out twice (15 and 25 min) and were run a third time with a 60-minute limit, beyond the brief. Lesson-level after: G3 FAIL in all three (`src/lib/wavedrom.ts` counted as a changed model); B-AHB-2 G8 FAIL before and after (InterfaceSignalFlow +32 px, since closed). |
| Words, tests | done | Probe of svg texts, role / aria values and shape count, live base against dev: 0 differences. New `tests/lib/wavedrom-skin-scope.test.ts`; five wavedrom test files, 27 tests pass; eslint clean; tsc 0. |
| Captures, heights | done | All 24 AFTER element captures of the six embeds are pixel-identical to BEFORE. Heights unchanged from the live base. |

Flagged: the skin's other class rules (`.muted`, `.h1` to `.h6`, `.s1` to `.s16` and others) stay page-wide; the fix also
reaches `WaveformStudio` on the practice page, not captured or gated (its unit tests pass); for a few minutes two of the
job's browser jobs ran at once (memory free stayed above 40%).

### Gate record (closing stage wrap, 2026-12-22)

Every line is the last line of an unmodified run on `b3fff3168` (the last source change of the stage is `7cbf989de`),
`node scripts/figure-gates.cjs <lesson> --base 822afc4396c2d3ee127fafafc9a6f93a7dd96f83 --url http://127.0.0.1:3210
--only '<id>'` under `timeout 900`, through `scripts/browser-slot.sh`, one at a time, from 05:10 to 05:52. Every id was
checked against its lesson by grep first (all 46 line numbers as listed). "Gate failures left" had no gate record list, so
the list was built from the closing jobs' embeds (23 for F1, 11 for F2, 3 for F3, 3 for F4, 6 for F5, as in
"Components"). No run timed out or was retried; no run had to wait for the machine. Logs are in the wrap job's scratch
folder, not committed.

**20 of 46 embeds pass every required gate; 26 fail.** Every failure is G14 except two G5 failures, and every one of them
gives the same line on the live base (checked by the closing jobs and the checker; not re-run against live by the wrap).

| Embed | Lesson | Last line | Failing gate | Ruling |
|---|---|---|---|---|
| `SVSchedulerRegionVisualizer@524` | F3B | `FAIL — 1 of 11 gates failed` | G14 first drawing pixels 0.00% | S1 (its drawings are kit parts and the shared RegionLadder; the wrap did not confirm which one the gate takes as first) |
| `SVSchedulerRegionVisualizer@829` | F3B | `FAIL — 1 of 11 gates failed` | G14 0.00% | S1 (as @524) |
| `SVSchedulerRegionVisualizer@1152` | F4C | `FAIL — 1 of 11 gates failed` | G14 0.00% | S1 (as @524) |
| `TestbenchDriveComparison@355` | F3C | `PASS — every required gate passed` | none (G5 min 4.66:1; REVIEW G14 x2, S1) | |
| `TestbenchDriveComparison@256` | F2E | `PASS — every required gate passed` | none (REVIEW G14 x2, S1) | |
| `DeferredReportVisualizer@1383` | F3B | `FAIL — 1 of 11 gates failed` | G14 0.00% | none names it: component's own drawing, not changed in this batch |
| `DeferredReportVisualizer@884` | F2C flow-control | `FAIL — 1 of 11 gates failed` | G14 0.00% | none names it (as @1383) |
| `InterfaceSignalFlow@556` | F4B | `PASS — every required gate passed` | none (REVIEW G14 x2, S1) | |
| `AxiIdOrderingVisualizer@512` | B-AMBA-F3 | `PASS — every required gate passed` | none | |
| `AxiIdOrderingVisualizer@294` | B-AXI-3 | `PASS — every required gate passed` | none | |
| `ClockingBlockSkewVisualizer@570` | F4C | `FAIL — 1 of 11 gates failed` | G14 0.00% | S1 only if the first drawing is the kit CodeTrace; if it is the component's own waveform, no ruling names it |
| `ClockingBlockSkewVisualizer@66` | I-SV-3A coverage-options | `FAIL — 1 of 11 gates failed` | G14 0.00% | as @570 |
| `FsmEdgeStepper@795` | F2C flow-control | `PASS — every required gate passed` | none (G5 min 6.11:1; G6 0) | was G5, G6, G14 FAIL at the base; fixed (C3) |
| `FsmEdgeStepper@806` | F2C index | `FAIL — 1 of 11 gates failed` | G14 0.00% | none names it: component's own detector drawing, already new look |
| `MethodologyPhaseVisualizer@479` | E-CUST-1 | `PASS — every required gate passed` | none (REVIEW G14 x2, S1) | |
| `ModportExplorer@394` | F4B | `PASS — every required gate passed` | none (REVIEW G14 x2, S1) | |
| `InteractiveCode@1534` | F2D | `PASS — every required gate passed` | none (REVIEW G14 x2, S1) | |
| `InteractiveCode@335` | F4B | `PASS — every required gate passed` | none (REVIEW G14 x2, S1) | |
| `InteractiveCode@313` | I-SV-2B randomization-methods | `PASS — every required gate passed` | none (REVIEW G14 x2, S1) | |
| `InteractiveCode@99` | I-UVM-3B virtual-sequences | `PASS — every required gate passed` | none (REVIEW G14 x2, S1) | |
| `InteractiveCode@99` | B-AHB-2 | `PASS — every required gate passed` | none (REVIEW G14 x2, S1) | |
| `InteractiveCode@307` | E-INT-1 | `PASS — every required gate passed` | none (REVIEW G14 x2, S1) | |
| `InteractiveCode@178` | E-PERF-1 | `PASS — every required gate passed` | none (REVIEW G14 x2, S1) | |
| `LogicStateDiagram@225` | F2A | `PASS (0 baseline, 0 new)` | none | |
| `LogicStateDiagram@1812` | F2A | `PASS (2 baseline, 0 new)` | none (G14 design declaration is a baseline finding; REVIEW "No focal part named" x2) | |
| `LogicStateDiagram@95` | F2C flow-control | `FAIL — 1 of 11 gates failed` | G14 design declaration (4 findings) | none: needs a lesson record or an exception (lead; lesson files are not this batch's) |
| `LogicStateDiagram@123` | F2C flow-control | `FAIL — 1 of 11 gates failed` | G14 design declaration (4 findings) | none (as @95) |
| `ConstraintSolverHeatmapVisualizer@1039` | I-SV-2A | `FAIL — 1 of 11 gates failed` | G14 0.00% | none names it: component's own drawing, not changed (F2 needed no edit) |
| `ConstraintSolverHeatmapVisualizer@2110` | I-SV-2A | `FAIL — 1 of 11 gates failed` | G14 0.00% | as @1039 |
| `ConstraintSolverHeatmapVisualizer@2237` | I-SV-2A | `FAIL — 1 of 11 gates failed` | G14 0.00% | as @1039 |
| `ConstraintSolverHeatmapVisualizer@2604` | I-SV-2A | `FAIL — 1 of 11 gates failed` | G14 0.00% | as @1039 |
| `ConstraintSolverHeatmapVisualizer@193` | I-SV-2B advanced-constraints | `FAIL — 1 of 11 gates failed` | G14 0.00% | as @1039 |
| `ConstraintSolverHeatmapVisualizer@208` | I-SV-2B controlling-randomization | `FAIL — 1 of 11 gates failed` | G14 0.00% | as @1039 |
| `ConstraintSolverHeatmapVisualizer@320` | I-SV-2B solver-debug | `FAIL — 1 of 11 gates failed` | G14 0.00% | as @1039 |
| `UvmPhasingDiagram@363` | I-UVM-1C | `PASS — every required gate passed` | none (G5 64 texts min 5.49:1, 62 marks min 3.46:1) | |
| `UvmPhasingDiagram@495` | A-UVM-6 | `PASS — every required gate passed` | none | |
| `UvmPhasingDiagram@467` | E-UVM-ML-1 | `PASS — every required gate passed` | none | |
| `AxiDeadlockSimulator@122` | B-AXI-5 | `FAIL — 1 of 11 gates failed` | G14 first drawing pixels 2.43% | none: S1 names 0.00% on a kit or shared drawing; this is the component's own drawing (live base: 0.00%) |
| `AxiDeadlockSimulator@757` | B-AMBA-2 | `FAIL — 1 of 11 gates failed` | G14 2.43% | as @122 |
| `AxiDeadlockSimulator@394` | B-AMBA-F3 | `FAIL — 1 of 11 gates failed` | G14 2.37% | as @122 |
| `ProtocolWaveform@138` | B-AHB-1 | `FAIL — 1 of 11 gates failed` | G14 0.00% | none names it: the WaveDrom drawing, unchanged (pixel-identical captures) |
| `ProtocolWaveform@169` | B-AHB-1 | `FAIL — 1 of 11 gates failed` | G14 0.00% | as @138 |
| `ProtocolWaveform@427` | B-AHB-2 | `FAIL — 1 of 11 gates failed` | G14 0.00% | as @138 |
| `ProtocolWaveform@178` | B-AXI-1 | `FAIL — 1 of 11 gates failed` | G14 0.00% ("one transfer") | as @138 |
| `ProtocolWaveform@459` | B-AXI-1 | `FAIL — 2 of 11 gates failed` | G5 16 below floor (texts min 1.22:1, marks 1.00:1); G14 0.00% | none: G5 was already there before F5 (C11; hatching over labels at 390) |
| `ProtocolWaveform@505` | B-AXI-1 | `FAIL — 2 of 11 gates failed` | G5 16 below floor (min 1.22:1); G14 0.00% | none (as @459) |

The G14 0.00% lines say the first drawing did not change against the base, which is the point of a follow-ups batch that
restyled nothing in the default state; S1 as written names only the kit and shared parts, so the lead needs to accept the
component-own drawings (DeferredReport, FsmEdgeStepper @806, ConstraintSolverHeatmap, ProtocolWaveform, and the 2.4% of
AxiDeadlockSimulator) or record exceptions. The G14 REVIEW notes are accepted under S1.

### Checks at the end of the closing stage (wrap job)

- `npx tsc --noEmit -p .`: rc 0, no output.
- `eslint --max-warnings 0` on every changed `.ts` and `.tsx` file against the base (13 source files and 2 test files): rc 0.
- `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1` on the touched and component test files: the
  component specs of every changed component (AxiDeadlockSimulator, AxiIdOrderingVisualizer, ClockingBlockSkewVisualizer,
  ConstraintSolverHeatmapVisualizer, DeferredReportVisualizer, FsmEdgeStepper, InteractiveCode Extraction / Fallback /
  Theme, InteractiveSlot, InterfaceSignalFlow, LogicStateDiagram, SVSchedulerRegionVisualizer, UvmPhasingDiagram,
  lazy-mdx-heights, scheduler-visuals, visuals/MethodologyPhaseVisualizer, visuals/ModportExplorer), the two wavedrom
  tests in `tests/lib` and `a11y-phase0`: 21 files, 290 of 290 pass. `tests/lib/waveform-studio.test.ts` (the other user
  of `src/lib/wavedrom.ts`): 13 of 13.

### Review of the closing stage

A reviewer looked at the closing jobs' images and diffs and took its own captures and probes (its scratch files are
outside the repository). It found **4 faults and 10 minor findings** (C1 to C14 here, in the reviewer's order). Four fix
jobs worked the faults; a checker verified each fix on the dev server. No fix job ran on the minor findings.

| # | Component | Severity | Finding | How closed | Checker's verdict |
|---|---|---|---|---|---|
| C1 | `InterfaceSignalFlow` | fault | S13: WELL was `-m-2 ... p-2`, so both wells (signal path, "Direction per modport" table) reached 8 px past the column on each side; after F1 the hairline painted there (at 390 the well ended about 4 px from the frame edge). | Fixed in `b6575dd0e` (note `1a0f7182a`): WELL lost its margin; the path `<ol>` takes `-mb-2`, its grid `gap-x-4 gap-y-2`; the table well keeps `!mt-2 !-mb-2`. Both wells 0 px outside the column at 360, 390, 768, 1440, both themes. Default height unchanged at 390, 768, 1440; at 360 (not a reserved variant) 16 px taller, and the table scrolls 327 px in 302 (318 before). jsdom 200 states, 0 differences. Gate PASS. | closed |
| C2 | `AxiDeadlockSimulator` | fault | F4: four crowded learner-built graphs (all eight waits; all but the fourth master wait; all but the fourth slave wait; all but both) kept a badge 2.5 units from a crossing line. | Fixed in `135d3d145` (note `ca099ba02`): when one-line bows do not clear a graph, pairs of lines are bowed together (seven bows, at most two passes); curves and room tables cached per graph. Only those four layouts change: badge to line 4.37, badge to badge 12.21; over all 256 graphs at least 4.11 and 6.25. jsdom 7,192 steps, 0 differences. G12 0, G2 0; G14 2.43% as before. | closed |
| C3 | `FsmEdgeStepper` (traffic-light) | fault | F2C flow-control @795 was not in the new figure look: no focal part, no well, states in lamp colours (rose, emerald, amber without their meaning), `loads 4'dN` under 11 px at 390, faint dashed arcs. G5 4 below floor, G6 24 samples, G14 missing focal part, the same on the live base. | Fixed in `27aeca8f8` (note `67c1837bc`), traffic-only parts: recessed well; neutral glass states (r 42); one cyan focal state with `data-fig-focus` (RED before stepping, then the current state); solid `stroke-fig-generic` arcs with filled heads; labels 11 units in their own bands (11.7 px at 390); frame `fig-panel`, prediction card and selected chips `fig-amber`, current row `bg-fig-cyan-fill`, timer chip neutral. Shared `ChoiceGroup` and `primaryBtn` (`bg-amber-500`, also used by @806) left alone. Heights on reserve. jsdom 400 states, 0 differences. Gate PASS every required gate. | closed |
| C4 | InterfaceSignalFlow, InteractiveCode, ProtocolWaveform | fault | Default heights more than 4 px from reserved: ISF 32 px over at 390; four InteractiveCode and five ProtocolWaveform embeds far from the registry values. | ISF: `mobileHeight` 2576 to 2608 in `lazy-mdx-interactives.ts` (`7cbf989de`, notes `b3fff3168`); reserved and rendered 2608 / 1692. InteractiveCode and ProtocolWaveform: not a fault; those embeds set their own `placeholder*Height` props in the lesson, and reserved equals rendered on every one. | closed (74 measurements on 14 pages, 0 over 4 px) |
| C5 | `UvmPhasingDiagram` | minor | Healthy test at 360 and 390: the end label and `✓ response` are right-aligned 4.9 / 5.9 px apart and stacked 12 px, so they read as one two-line block (the F3 pattern with the other response label). | Not fixed. | none ran |
| C6 | `UvmPhasingDiagram` | minor | Lost response at 768 and 1440: the ring and its label's `✕` sit 2 units apart (unchanged from the base); phase_ready_to_end at 360: the second ▲ stands about 4 px left of its step (glow clearance). | Not fixed. | none ran |
| C7 | `scheduler/RegionStrip` in TestbenchDriveComparison | minor | S15: amber `◆ din` and violet `▼ q<=din` on the rose collide fill; S7: each strip sits directly on its coloured state card. F1 itself looks right. | Not fixed. | none ran |
| C8 | `AxiIdOrderingVisualizer` | minor | S7: the waveform panel inside the amber prediction card is not opaque after Lock in (1440 light). The F1 tray is right. | Not fixed. | none ran |
| C9 | `ConstraintSolverHeatmapVisualizer` | minor | The cursor ring paints but runs under the neighbouring cells (2 px ring at offset 1 in a grid with 1 px gaps), and it paints only because of `outline-none`; `outline` is still dropped by `cn()` at line 446 and no test guards it. | Not fixed. | none ran |
| C10 | `AxiDeadlockSimulator` | minor | At 390 the slave column is cut by the graph scroller's right edge (`min-w-[300px]` in a 262 px box): `AWRE`, `WRE`, `BVA`. In the base: S17. | Recorded under S17. | none ran |
| C11 | `ProtocolWaveform` | minor | At 390: @427 shows no signal names in its first view; @178 cuts `AWVALID && AWREADY`; in @459 `0x1000` and `OKAY` are crossed by hatching (the G5 1.22:1 failure). All in the base. | Not fixed. | none ran |
| C12 | `ProtocolWaveform` (`src/lib/wavedrom.ts`) | minor | Only the bare `text` rule is scoped; the skin's class rules stay page-wide; WaveformStudio changes too and was not captured or gated. | Not fixed. | none ran |
| C13 | `InteractiveCode` | minor | F2D @1534 Step 2 at 390: the editor minimap shows at the code screen's top right with a clipped `fi…;` fragment. Not from this stage. | Not fixed. | none ran |
| C14 | `LogicStateDiagram` | minor | The F2 fix is right. The two F2C embeds fail G14 "design declaration" on the live base too, so "no gate failure known" was not true for them. | Open for the lead (lesson record or exception). | none ran |

The checker also noted, for the lead: AxiDeadlockSimulator's G14 is 2.43% (not 0.00%) on the component's own drawing,
which S1 as written does not name; the FsmEdgeStepper traffic embed's Lock in button is still `bg-amber-500` and its
selected chips use `fig-amber`, not `border-primary` (S14); it did not read the FsmEdgeStepper well's background-image, so
"opaque" (S12) is not confirmed, though the well sits on the frame and looks recessed; InterfaceSignalFlow at 360 is 16 px
taller and its table scrolls more.

### Still open after the closing stage

- **For the lead to rule on (gate record)**: G14 "first drawing pixels" on component-own drawings that S1 does not name
  (21 lines at 0.00% and AxiDeadlockSimulator's 2.37 to 2.43%); `LogicStateDiagram@95` and `@123` G14 design declaration
  (a lesson record or an exception); `ProtocolWaveform@459` and `@505` G5 16 below floor (C11, in the base).
- **For the lead (from the checker)**: the FsmEdgeStepper traffic embed's Lock in button stays `bg-amber-500` (the shared
  `primaryBtn`, also used by @806) and its selected chips use `fig-amber`, not `border-primary` (S14); its well's
  opacity (S12) is not confirmed by a computed background-image.
- **Minor findings not fixed** (no fix job ran on them): C5, C6 (UvmPhasing labels and marks), C7 (RegionStrip S15 and
  S7), C8 (AxiIdOrdering waveform panel S7), C9 (Heatmap cursor ring under its neighbours; `outline` still dropped by
  `cn()` and unguarded), C11 (ProtocolWaveform at 390), C12 (other WaveDrom skin rules page-wide; WaveformStudio not
  captured or gated), C13 (InteractiveCode minimap at 390), C14 (LogicStateDiagram F2C declarations).
- **Recorded under S17**: AxiDeadlockSimulator slave column at 390 (C10); InterfaceSignalFlow table at 360 scrolls 327 px
  in 302.
- **Flagged by jobs, outside their briefs**: ClockingBlockSkewVisualizer result note at line 484 is info blue (S10).
- **For the batch that redrew B-AXI-1 svg@388 and figure@1293**: after F5 their text is no longer forced to 11pt; svg@388
  shows 12 phone texts under 11 px and figure@1293 42 (F5 said to ignore them here).
- **Evidence limits**: AxiDeadlockSimulator looked at in light at 390 and dark at 1440 only by its closing job (the fix
  job and checker added 390 light and 1440 dark of the crowded graphs); the gate was not re-run against the live site by
  the wrap; a real Safari or iOS device and Firefox not checked.
- **Outside the batch (F6)**: `TASKS.md` rows 7 and 9; kit requests from batch 8 (a neutral CycleWaveform highlight
  tone; BlockDiagram `focusId` for a container part; a `fig-generic` tone for marks on a code screen) and the
  CycleWaveform grid lines and 10.5 px values noted in the FsmEdgeStepper gate run.

## For the release

Changed files against `822afc439` (`git diff --name-only 822afc4396c2d3ee127fafafc9a6f93a7dd96f83..HEAD`): **63 files**
once this write-up is committed (it adds one new path, `cloud/batch-12-status.md`). All are this batch's own: the branch
has no merge.

- Source (14):
  - `src/components/animations/InterfaceSignalFlow.tsx`
  - `src/components/diagrams/UvmPhasingDiagram.tsx`
  - `src/components/mdx/lazy-mdx-interactives.ts`
  - `src/components/ui/InteractiveCode.tsx`
  - `src/components/visualizers/AxiDeadlockSimulator.tsx`
  - `src/components/visualizers/AxiIdOrderingVisualizer.tsx`
  - `src/components/visualizers/SVSchedulerRegionVisualizer.tsx`
  - `src/components/visuals/ClockingBlockSkewVisualizer.tsx`
  - `src/components/visuals/FsmEdgeStepper.tsx`
  - `src/components/visuals/LogicStateDiagram.tsx`
  - `src/components/visuals/MethodologyPhaseVisualizer.tsx`
  - `src/components/visuals/ModportExplorer.tsx`
  - `src/components/visuals/scheduler/RegionStrip.tsx`
  - `src/lib/wavedrom.ts`
- Tests (2):
  - `tests/components/LogicStateDiagram.test.tsx`
  - `tests/lib/wavedrom-skin-scope.test.ts`
- Write-ups (16): `docs/planning/site-design-refresh-2026-11-10/cloud/batch-12.md`, `batch-12-status.md`, and
  `batch-12.parts/AxiDeadlockSimulator.md`, `batch-12.parts/AxiIdOrderingVisualizer.md`, `batch-12.parts/ClockingBlockSkewVisualizer.md`, `batch-12.parts/ConstraintSolverHeatmapVisualizer.md`, `batch-12.parts/FsmEdgeStepper.md`, `batch-12.parts/InteractiveCode.md`, `batch-12.parts/InterfaceSignalFlow.md`, `batch-12.parts/LogicStateDiagram.md`, `batch-12.parts/MethodologyPhaseVisualizer.md`, `batch-12.parts/ModportExplorer.md`, `batch-12.parts/ProtocolWaveform.md`, `batch-12.parts/RegionStrip.md`, `batch-12.parts/SVSchedulerRegionVisualizer.md`, `batch-12.parts/UvmPhasingDiagram.md`.
- Gate bases (31): `docs/planning/site-design-refresh-2026-11-10/reports/<lesson>.822afc4396c2.base.json`, one per
  gated lesson page, captured before any edit (`e26d30a45`). They are new files; no existing baseline file was edited.

The figure tracker files were not regenerated (the lead does it at the release). No lesson MDX, kit file, gate script,
`figure-gates.exceptions.json` or `TASKS.md` changed.

## Lead's rulings after the closing stage (2026-12-22)

What the lead looked at: the redrawn `FsmEdgeStepper` traffic-light embed (F2C flow-control @795) and
`InterfaceSignalFlow` (F4B @556) in the default state at 390 and 1440 in both themes, B-AXI-1 `svg@388` at the same four
views, all on the merged branch (this batch, checkpoint 58 and the `TASKS.md` row 9 edit); and the diffs of
`src/lib/wavedrom.ts`, `LogicStateDiagram.tsx`, `InterfaceSignalFlow.tsx` and the height registry. Everything else rests
on the reviewer's and the checker's account above.

**Rulings on the gate record.**

- **G14 "first drawing pixels" (24 lines: 21 at 0.00%, and 2.37 to 2.43% on the three `AxiDeadlockSimulator`
  embeds): accepted**, whether the drawing is a kit part, a shared part or the component's own. New standing rule
  **S19**: where the base already shows the visual in the new look, the pixel-change floor does not apply. A follow-ups
  batch is meant to leave the default state as it was. Gate follow-up: G14 should skip the floor by itself when G1 reads
  the base render as new look, so a follow-ups batch does not need this ruling again.
- **`LogicStateDiagram@95` and `@123`, G14 design declaration (4 findings each): not from this batch**, the live base
  gives the same lines. The F2C flow-control gate report has no declared focal part for the two embeds. Backlog: add the
  two rows to that lesson's record the next time a batch works in F2C flow-control.
- **`ProtocolWaveform` "Complete AXI write transaction" and "Complete AXI read transaction" (B-AXI-1; @459 and @505 at
  this batch's base, @487 and @533 after checkpoint 58), G5 16 below floor each: in the base.** The labels are crossed
  by the WaveDrom skin's hatching at 390. Backlog, with C11 and C12 below, as one job on the waveform's phone view.

**Rulings on the review.**

- **C1 to C4: closed**, as the checker found. `InterfaceSignalFlow`: both wells now line up with the column in the four
  views I looked at. Its 16 px of extra height at 360 is accepted: 360 is not a reserved width.
- **C3, `FsmEdgeStepper` traffic-light: accepted as redrawn.** One recessed well, neutral glass states, one cyan focal
  state, readable `loads` lines at 390. The checker's two points: the Lock in button and the chosen chips are the same
  amber as the kit `PredictionPrompt` card that the other components show (compare `InterfaceSignalFlow`'s card), so the
  learner sees one prediction look; replacing the component's own copy (`primaryBtn`, shared with the detector variant)
  with the kit part is a tidy-up for the backlog, not a fault. The well sits on the frame, not on a coloured card, and
  reads as recessed in both themes (S12 met by looking; no computed value taken).
- **How this embed was missed.** The tracker counts by component, and the detector variant was in the new look, so the
  traffic-light variant counted as new look while it was not. Any component that draws a different picture per prop
  can hide the same miss. Backlog: list the components with a variant prop and look at one embed of each variant.
- **C5 to C13 (minor): accepted for this release**, kept as backlog: C5 and C6 (`UvmPhasingDiagram`: the end label and
  the `✓ response` label read as one block at 360 and 390; the ring and its `✕` 2 units apart; the second ▲ 4 px left
  of its step at 360), C7 (`RegionStrip` in `TestbenchDriveComparison`: amber and violet marks on the rose collide
  fill, S15; strips directly on their coloured cards, S7), C8 (`AxiIdOrderingVisualizer` waveform panel not opaque on
  the amber card, S7), C9 (`ConstraintSolverHeatmapVisualizer`: the cursor ring runs under its neighbours, and the
  `outline` class is still dropped by `cn()` with no test), C10 (S17, recorded), C11 and C12 (`ProtocolWaveform` at
  390; the skin's class rules still page-wide), C13 (`InteractiveCode` minimap at 390 in F2D), and the
  `ClockingBlockSkewVisualizer` result note in info blue (S10).

**F5 and batch 11's figures.** The closing job measured B-AXI-1 `svg@388` and `figure@1293` at this batch's base, where
they were still the old drawings: 12 and 42 phone texts under 11 px once the leaked 11pt rule was gone. Checkpoint 58
replaced both. On the merged branch the lead ran the full lesson gate on B-AXI-1 (base `83974b99d8ba`, guarded, 14
minutes): **G6 0 phone texts under 11 px, G12 0 findings, G2 0 differences, G10 0 page errors.** Its four failures are
known ones: G1 (the two `AxiChannelHandshakeVisualizer` embeds read as old, finding 1 of batch 11's gate runs), G3 (one
changed model, `src/lib/wavedrom.ts`, which is this batch's edit), G5 (32 below floor, all in the two waveforms above)
and G14 (six "first drawing pixels 0.00%" lines on the three waveforms, S19). `svg@388` looked at in four views: its text
keeps its own size and font.

**WaveformStudio (C12).** `src/lib/wavedrom.ts` is also the render path of the practice page
`/practice/waveform-studio`, which no job captured. A probe of that page at 1440 and 390, on the merged branch and on
the live site, gives the same result on both: one waveform svg, 14 text nodes, each 14.67 px Helvetica at weight 400,
box 440 by 200, no page error. The scoped rule draws the studio's waveform as before.

**Process.**

- The waveform job ran its full lesson gates with a 60-minute limit (the brief allowed 15 minutes and one retry), and
  for a few minutes ran two browser jobs at once. Accepted this time: the machine stayed above 40% memory free. For the
  next workflow: full lesson gates belong to the lead, after the merge; a job runs `--only`.
- A full lesson gate in a worktree that several jobs share sweeps G8 over every changed component, the other jobs'
  included (21 to 27 pages here). That is why those runs passed their limits.
- Cost: 13 agents, 2.46M subagent tokens (ceiling 3M), 770 tool calls, 8 hours 45 minutes on a loaded machine.

**Also in this release, the lead's own.** `TASKS.md` row 9 (the I-UVM-3C diagram: cells 128 wide, gaps 100, the
`config_db` label clears the env border; its known-issue entry removed) and a CI-only Vitest setting (three workers,
the `dot` reporter) against the "Timeout calling onTaskUpdate" failure seen in checkpoints 51, 57 and 58.
