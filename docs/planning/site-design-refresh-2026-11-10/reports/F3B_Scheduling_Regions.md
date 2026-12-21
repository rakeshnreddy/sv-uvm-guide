# F3B — Scheduling Regions: hand-drawn figures

One entry per hand-drawn figure, in page order: the idea, the focal part (or why there is none), the colours.

Colour story for the whole lesson: the regions keep the time-slot ladder encodings of `docs/visual-learning/visual-language.md` (section 2), the protected meanings for the scheduler: a read-only region is a dashed slate outline on a recessed well, the active region set cyan, Observed sky (`info`, in neither set), the reactive region set violet. The PLI-only regions and every concept with no protected meaning are neutral glass. No ramp: the regions are an order in time, but each already carries a protected set colour, and a fuchsia scale over them would contradict it.

- One time slot at a glance: nine regions in order, a scheduler that climbs back up, and final outside them all — no focal part: the title names three equal things (the nine regions in order, the climb back up, final outside), and the caption reads the ladder top to bottom without naming one rung as the point.
  Idea: one time slot is nine ordered rungs, the solid ones repeat because the loop climbs back, and final belongs to none. The nine rungs sit in one recessed tray (the time slot); final is a neutral glass pill outside the tray. Solid rungs are lit bodies at rest in their set colour (cyan, sky, violet), dashed rungs are read-only wells with a dashed slate outline. The set brackets and their names take the set colour; the two returns are lit traces in the set they loop in (cyan to Active, violet to Reactive); the outer "events left?" return stays dashed and neutral.
- The seventeen regions of a time slot, drawn as a staircase in time order: the active region set, then Observed, then the reactive region set — no focal part: the caption asks for the staircase to be read top to bottom and names no one rung as the point (Observed is named only for its place in the order), so the order leads.
  Idea: seventeen regions in a fixed order, nine full rungs and eight thin PLI rungs, stepping down from the active set through Observed to the reactive set. Each group sits in its own recessed well, the wells stepping right as time goes on; the active-set well has a cyan rim and the reactive-set well a violet rim, Observed's well is neutral (neither set). Full rungs are lit bodies at rest in their set colour (cyan, sky, violet), the read-only caps are dashed slate wells, the PLI rungs are thinner neutral glass. The "then" arrows are neutral structure. The drawing is capped at 470 px so the text stays near its old size on a desktop and at 11 px or more at 390.
- What executing one region means: take any one event, handle it by kind, repeat until the region is empty — focal part: "take ANY one event" (`data-fig-focus="any-one-event"`). The title, the `<desc>` ("The freedom to take any one event is the root of paragraph 4.7"), the prose ("'Any one' is the formal root of §4.7") and the caption ("Nothing in the algorithm says which event comes next") all make it the point.
  Idea: a region drains itself one arbitrary event at a time. The focal step is a raised neutral glass plate with a 2.5 strong-neutral outline and the deeper shadow (no hue: "any one" has no protected colour, and the old cyan meant "active"); the question and the two handlers are neutral glass at rest; the repeat loop stays dashed and neutral, as an execution-order line.
- The scheduler loop of one time slot: Preponed once; an outer loop containing the inner loop (Active, Inactive and NBA of the active region set, then Observed, which is in neither set) and the reactive loop (Reactive, Re-Inactive, Re-NBA), followed by the conditional PLI region Pre-Postponed; then Postponed once. — no focal part: the caption matches five numbered steps that are equals and calls every solid return arrow the same move; no one part is named as the point.
  Idea: loops inside a loop: the inner and reactive loops drain inside the outer loop, between two read-only caps that run once. The outer loop is a recessed tray, the inner loop a well with a cyan rim, the reactive loop a well with a violet rim (their labels in the same colours); the rungs are lit bodies at rest in their set colour (cyan, sky, violet); Preponed and Postponed are dashed slate wells; Pre-Postponed stays dashed (conditional) and neutral (a PLI region). The two returns are lit traces in their set colour; the outer "events left?" return stays dashed and neutral. The step numbers are raised neutral discs.
- One concurrent assertion in one time slot: sample, then evaluate on the sample, then act with current values — focal part: the Preponed sample row (`data-fig-focus="preponed-sample"`). The caption names it ("the property reads the Preponed sample, so it does not use the new value"), and the title's first step is "sample".
  Idea: the write lands before the evaluation, but the evaluation reaches back past it to the sample. The Preponed row is a raised dashed slate well (read-only region) with a 2.5 outline and the deeper shadow; a lit neutral path in the left gutter runs from it straight to Observed, skipping the NBA write. NBA is a cyan body at rest (active set), Observed sky, Reactive violet. The exceptions sit in a neutral glass note below, as before.
- figure@785 — no focal part: the caption reads the four cards as two pairs of equals ("Two promises with a solid border and ✓, two freedoms with a dashed border and ?") and its rule points at either dashed card, so no one card is the point.
  Idea (the fixed/open cards, no title): the standard fixes two orders (§4.6) and leaves two open (§4.7); a result that depends on an open one is a race. Figures batch 10: a glass panel with no title strip (the figure has no title); the four cards sit on its stage as lit objects at rest, two promises in the first row and two freedoms in the second from 640 px, stacked in the same order on a phone. A promise is a lit emerald body at rest (✓ is ok) with a solid emerald border and its label in emerald text; a freedom is neutral glass with a dashed neutral border (the old amber had no stated meaning, and amber means testbench and Z). The interleaving code stays the dark code screen, now drawn with the code tokens.
- The nine regions of a time slot, each with the constructs that run or land there — no focal part: a recap picture that lists all nine regions as equals for review; no one row is the point.
  Idea: the whole time slot at a glance, as a reference card. Recap picture rules: no panel, `data-recap-picture="wide"` with the same width rule as F1A. Rows are lit bodies at rest in their set colour (cyan active set, sky Observed, violet reactive set); Preponed and Postponed are dashed slate wells (read-only); the returns to Active and to Reactive are lit traces in their set colour; the "events left?" return stays dashed and neutral; `final` is a neutral glass pill outside the slot. Text rose from 9–10.5 to 11.2–12 units so it stays at 11 px or more on a phone; the junction dots were dropped (too small to pass contrast).
- The worked example's path through the regions at t = 5: trace steps 0 to 10, with the one climb back where new work runs, from NBA to Active — focal part: the climb from step 5 to step 6 (`data-fig-focus="climb-nba-to-active"`). The title names it ("the one climb back where new work runs, from NBA to Active") and so does the caption ("The one climb back where new work runs is step 5 to step 6").
  Idea: one instant, many regions: the trace walks down the rungs and climbs back once. The rungs sit in one recessed well, each drawn as a line in its set colour (cyan active set, sky Observed, violet reactive set; Preponed and Postponed dashed slate, read-only). The steps are raised neutral glass discs on a neutral trace; the climb from 5 to 6 is a thick cyan segment (no glow: a glow under it dropped its outline below 3:1 in light), and discs 5 and 6 get cyan outlines. The rung lines and the trace stop at each disc, so no number sits on a line. The printed-line labels moved into the gaps between rungs, next to their step; steps were re-spaced (same order) to make room. Text rose from 9–10 to 12.4 units: this figure renders narrower on a phone, so 12.4 is what keeps it at 11 px.
- Where lines L1 to L6 land at t = 5, in the order the regions run — no focal part: the caption asks for two readings at once ("why D prints before C, and why D shows a different `y` from the one the property checked"), which span four rows; no one part is the point.
  Idea: the kata's lines sorted into the regions, top to bottom, with the log falling out of that order. Rows are lit bodies at rest in their set colour (cyan active set, sky Observed, violet reactive set); Preponed and Postponed are dashed slate wells (read-only). A neutral log trace runs down the right edge with a dot on each row that prints, so A, B, D, C reads straight off the picture. Detail text rose from 10.5 to 11.8 units to stay at 11 px or more on a phone.

## After the full gate

The first full run flagged the scheduler-loop figure (base figure@340) as old under G1: its words did not match the source. The gate joins the source pieces of a label with spaces, so `Re-NBA · program {"<="}, clocking drives` reads as "program <= , clocking" in the source and "program <=, clocking" on the page. G2 needs the `{"<="}` piece kept as written, so the label is now two `<text>` elements on one line: `Re-NBA · program {"<="}` and `, clocking drives` placed at the measured comma position. The source pieces are unchanged and the page reads the same. G1 then listed none of the hand-drawn figures.

Full gate (no `--only`), last run:

- FAIL G1 33 source instances, 33 rendered; 12 old — TimeSlotRegionMap @318, SVSchedulerRegionVisualizer @528, EventRegionGame @563, SvaSequenceWaveformVisualizer @749, RaceConditionDebugger @786, figure @790, SVSchedulerRegionVisualizer @832, RegionTraceExercise @1054, DeferredReportVisualizer @1387, TimeSlotTraceVisualizer @1448, EventRegionGame @1648, RegionTraceExercise @1680
- PASS G2 33 source instances, default and revealed interactive figure strings, 0 differences
- PASS G3 13 model/data dependencies, 0 changed; 0 capture discrepancies
- PASS G4 render exit 0; Checked 1 file(s): 0 error(s), 0 warning(s).
- FAIL G5 1124 texts (min 1.95:1), 996 marks (min 1.64:1), 118 below floor, 0 unmeasured
- FAIL G6 218 phone text samples under 11 px; smallest 6.93 px (TimeSlotTraceVisualizer)
- FAIL G7 14 new literal paints in lesson visuals and 0 changed component files
- PASS G8 0 changed interactives, 0 affected embeds
- PASS G9 tsc 0, Vitest 0 (16 files), ESLint 0/0 (12 files)
- FAIL G10 8 theme/width pairs, 3 page errors or overflows
- PASS G11 216 visual views checked, 0 findings
- FAIL G12 216 visual views checked, 20 findings — TimeSlotRegionMap @318: reactive set · repeat / path (label intersects a painted mark)
- PASS G13 216 visual views checked, 0 findings
- FAIL G14 54 visual views checked, 26 findings — TimeSlotRegionMap @318: design declaration (missing a stage with depth)
- FAIL G15 216 visual views checked, 8 findings — TimeSlotRegionMap @318: Active: = writes · process wake-ups (1.00:1 against an inactive sibling)
- PASS G16 216 visual views checked, 0 findings
- PASS G17 48 visual views checked, 0 findings

No finding in G1, G5, G6, G12, G14 or G15 names a hand-drawn figure of this lesson.

Findings about interactives (not in scope for this pass):

- G1 old look: TimeSlotRegionMap, both SVSchedulerRegionVisualizer, both EventRegionGame, SvaSequenceWaveformVisualizer, RaceConditionDebugger, both RegionTraceExercise, DeferredReportVisualizer, TimeSlotTraceVisualizer.
- G5 contrast: SvaSequenceWaveformVisualizer (32), RegionTraceExercise (18), TimeSlotTraceVisualizer (18), TimeSlotRegionMap (16), both SVSchedulerRegionVisualizer (16 each), ProceduralBlocksSimulator (2).
- G6 phone text under 11 px: TimeSlotRegionMap, both SVSchedulerRegionVisualizer, RegionTraceExercise, TimeSlotTraceVisualizer (42 each), SvaSequenceWaveformVisualizer (8).
- G12 label over a mark: RegionTraceExercise (6), TimeSlotTraceVisualizer (6), TimeSlotRegionMap (4), both SVSchedulerRegionVisualizer (2 each).
- G14 no stage with depth: TimeSlotRegionMap, both SVSchedulerRegionVisualizer, ProceduralBlocksSimulator, RegionTraceExercise, TimeSlotTraceVisualizer (4 each), SvaSequenceWaveformVisualizer (2).
- G15: TimeSlotRegionMap (8, an active row at 1.00:1 against its inactive siblings).
- G10: three hydration warnings ("Extra attributes from the server: open") from the `details` in FidelityBadge inside RaceConditionDebugger.

Findings about kit figures and the picture (not hand-drawn, not in scope):

- No kit figure (ArchitectureDiagram, SequenceDiagram, TimingDiagram) has a finding.
- The fixed/open picture (base figure@642, now figure @790) is listed old under G1, and its emerald and amber Tailwind colours are the 14 literal paints G7 counts (lines 792–810). The picture is unchanged from base.
