# Cloud batch 3: hand-drawn figures of five Tier 1 lessons

Branch `claude/happy-planck-moc1ma`, based on `curriculum-quality-program` at `e582148c`. Status: `batch-3-status.md`.
One worker per lesson file. Each figure: BEFORE capture, idea and focal part from the words, redraw in the same
viewBox with the figure tokens, AFTER capture looked at (390 and 1440, both themes), gate with `--only`, commit.
Per-lesson gate records are in `../reports/<lesson>.md` (ideas, focal parts, the `no focal part:` lines the gate
reads), `<lesson>.e582148c41f2.base.json` and the full-gate JSON.

## For the reviewer to decide (whole batch)

1. **A title that was visible above the drawing is now in the title strip, with an invisible copy inside the
   drawing.** The gate counts text outside the `<svg>` among a drawing's words (G2) and matches only words rendered
   inside the svg when it decides old look or new look (G1). So where a figure had a visible title `<div>`, the
   strip (`fig-titlebar`, `aria-hidden`) shows the `<title>` text and the old outside text sits as the last
   `<text className="sr-only" opacity="0">` of each composition. On screen each word appears once, as before. Where
   the old visible title was longer than the `<title>`, the full title stays as a heading in the drawing under the
   strip, so part of it is seen twice (listed per lesson). If you prefer another way, it is one small edit per figure.
2. **`--only` gate runs do not check G1**; only the full lesson gate does. The per-figure "last line" below is the
   `--only` result; the full-gate results are given per lesson.
3. **Start lines moved.** Panels, gradients and phone compositions add source lines, so every figure after the
   first one in a lesson starts lower than at base (both ids are given per figure).
4. **F3A gate base.** The repo gate's `--capture-base` times out on this machine taking review crops of F3A's
   interactives (first at `ProceduralBlocksSimulator`, line 140). The F3A base JSON was produced with a scratch copy
   of the gate that only skips a crop that times out; the JSON is computed by the unchanged code from the page at
   `e582148c`, before any edit. No gate script in the repo was changed, and the scratch copy is deleted.
5. **Full-gate failures that are not about these figures.** The lessons' interactives and kit figures are still in
   the old look and belong to other lanes; their findings are listed apart under each lesson and were not touched.
6. **Result.** 39 of 39 figures are redrawn; each passed its own `--only` gate and is committed. None is stuck and
   none was restored. Gate attempts: 19 figures passed on the first, 14 on the second and 6 on the third (the limit).
7. **No full lesson gate passes**, in any of the five lessons, because of item 5. Findings about the redrawn
   figures themselves: none in F3B, F3C, F4B and F4C; two in F3A, both explained in the F3A section (figure 12's
   description text, and the 390 focal-outline readings of an incomplete run).
8. **The gate's JSON records name a temporary file** (`/tmp/figure-g9-…/vitest.json`), written by the gate itself, as
   the records already in this folder do. They hold no other local path.
9. **Colours that had no stated meaning were made neutral** (listed per figure). Where the caption or description
   names a colour, the colour is kept. If you read any of them as carrying meaning, it can come back without a
   word changing.
10. **The upstream branch moved during the run.** `curriculum-quality-program` gained one commit (`e99453a6`,
    "Checkpoint 38") after this branch was cut at `e582148c`. It touches none of the five lesson files and none of
    this batch's files, and a trial merge is clean; it was not merged into this branch. It does change the gate
    scripts, so these figures were gated with the gate as it was at `e582148c`.

## F3A_Simulation_Semantics

Coordinator's look at the final rendered figures (all fourteen, before | after, four widths, both themes): every word
present; text larger than before at every width (it was about 7 to 9.7 px at 390 and is 11 px or more now); both
themes read; the focal parts of figures 1, 2, 3 and 5 read first. To look at:
- figure 4: the "visited" marks are now dots on the lesson's dashed time axis (they were ticks); ten against three,
  as before.
- figure 9 at 390: the heading "$time: an integer, rounded" sits close to the dotted rounding arrow, and "40 ns"
  close to the plate's edge. Nothing overlaps and the gate's label checks pass.
- figure 12, phone composition: "continuous assignments" is stacked under "always_comb runs once" (it was beside the
  column). It keeps its dashed outline and no "then" arrow leads to it, but its place could be read as a fourth step.
- figures 5, 7, 8, 9 and 14: cyan and violet tints that the words give no meaning to are now neutral glass.

Two things in the full-gate record concern these figures; neither is a drawing fault:
- **G1 calls figure 12 ("Inside the time-0 slot ...") "old".** Its `<desc>` is byte-identical to the base and
  contains `always @*` twice; MDX reads the two asterisks as emphasis, so the page renders "always @, ... always @
  starts" inside an `<em>`. G1 compares the rendered description with the source pieces and they differ by one
  space; G2 requires the source pieces to equal the base. So this figure cannot pass both as the gate stands. The
  true fix is to escape the two asterisks in both copies of the description (`always @\*`), which makes screen
  readers hear what was written and turns G1 to "new look", but changes a string G2 compares; that is a
  reviewer's decision (base or exception), so the description was left as it is. The same was true at the base.
- **G17 lists eight "revealed focal part has no measurable outline" findings**, all at 390, on the four figures that
  declare a focal part (1, 2, 3 and 5). In the full run the 390 pass was incomplete on this machine (element
  screenshots of the lesson's interactives timed out, the same fault as at the base capture), so G11, G13, G15 and
  G16 read "Browser measurement incomplete", G6 has 0 samples and G5 has 2 unmeasured views. Each of the four passed
  G17 in its own `--only` run when it was committed ("PASS G17 16 visual views checked, 0 findings", 390
  included). Run again on the final file after the lesson was finished, all four pass with the same line and "PASS — every
  required gate passed".


Time treatment used across the lesson: a neutral axis (`stroke-fig-generic`, closed neutral arrowhead where time runs on), dashed where nothing is due; neutral solid dots for times that have events; the slot that is "now", or where a delay lands, as a cyan dot (active); a slot opened up for reading as a recessed well or a lit plate under a dashed zoom wedge.

### Figures

1. figure@17 (now figure@17) "A to-do list sorted by due time". Idea: drain the list due now, then jump; nothing in the gaps. Focal: the due-now list (caption: "The list due now is emptied first..."). Changed: the list is the one lit cyan object (raised, 2.5 outline, glow) under a zoom wedge from the cyan 5 ns dot; other due times neutral dots on a dashed axis with an arrowhead; jump stays a dashed neutral arrow (desc says dashed); caveat tag dashed neutral glass; column capped at 500 px plus a phone composition (text was 9.4 px at 390, now 11 px or more). Gate: "PASS — every required gate passed". Attempts: 2 (attempt 1 failed G5: the cyan dot under a glow measured 2.91:1 in light; glow removed from the dot).
2. figure@172 (now figure@246) "Edge or level: what a late waiter sees". Idea: a level wait passes at once; an edge wait begun after the edge never wakes. Focal: the blocked waiter's ✕ (caption: "The blocked waiter is still blocked when the run ends"). Changed: a waveform screen (well) with a name rail; ready drawn as a one-bit trace (slate low, cyan high with level fill); waiters stay dashed; ✓ emerald chip at rest, ✕ raised rose chip with glow; dotted guides as decoration; neutral time axis; column capped at 500 px plus a phone composition (names above rows; text was 9.3 px at 390). Gate: "PASS — every required gate passed". Attempts: 3 (1: G2 word order in the phone copy, G5 guides 2.7:1, G6 10.67 px inside the details box; 2: G2, a sentence split over two text lines; 3: pass).
3. figure@209 (now figure@364) "The scheduler loop, simplified from IEEE 1800-2023 §4.5". Idea: time advances at one step only; the inner loop runs at one time. Focal: the jump box (caption: "Time advances only at the box marked ◀"). Changed: the jump is the one lit cyan plate (raised, glow); other steps neutral glass plates; Run ends stays dashed; the inner loop now sits in a recessed well (the lesson's time-slot picture) so "one simulation time" reads as a place; neutral closed arrows; column capped at 480 px plus a phone composition (text was 9.7 px at 390). Gate: "PASS — every required gate passed". Attempts: 1 gate run (line spacing adjusted after the first capture, before the gate).
4. figure@338 (now figure@616) "The same logic, seen event by event and cycle by cycle". Idea: event-driven visits every time with a change, cycle-based only the clock edges. Focal: none (caption sets the two views as equals; waiver line in the report). Changed: each view is a waveform screen (well) with a name rail; clk neutral trace, y a one-bit trace (slate low, cyan high with level fill); the visited row is the lesson's dashed time axis with neutral dots (ten against three); column capped at 500 px plus a phone composition. Gate: "PASS — every required gate passed". Attempts: 3 gate runs (1 and 2: G12 "visited" label crossed the rounded corner of the name rail; rail corner squared and widened; 3: pass). Two further gate runs stalled with no output and were stopped (not counted).
5. figure@441 (now figure@813) "Zooming into a zero-width tick". Idea: the passes and the $strobe all sit on one instant; vertical stack = order. Focal: the tick (title, caption "all sit on one tick"). Changed: tick drawn as the cyan "now" mark with glow (data-fig-focus); slot as a well; passes as neutral glass plates (the cyan/violet tints had no meaning); $strobe plate dashed; neutral dashed jump arrow; column capped at 500 px plus a phone composition (text was about 7 px at 390). Gate: "PASS — every required gate passed". Attempts: 1.
6. figure@566 (now figure@1008) "The unit is the length of 1; the precision is the tick marks". Idea: the unit sets the length of 1; the precision sets the ticks a delay rounds to. Focal: none (caption is a key for hollow/filled circles on two rulers; waiver line). Changed: each ruler on a lit neutral glass plate; written delay hollow neutral circle; landing filled cyan circle (where a delay lands); dotted rounding hop; neutral brackets; column capped at 500 px plus a phone composition (text was about 7 px at 390). Gate: "PASS — every required gate passed". Attempts: 3 gate runs (1: G14 waiver line missing; 2: G14 "first drawing pixels 1.45% changed (floor 5.5%)" in light, the rulers sat in pale wells, moved onto lit plates; 3: pass). One further run stopped by the stall described above (not counted).
7. figure@645 (now figure@1155) "One delay, two modules". Idea: one #1.26 lands at 1.3 ns in tb_top and at 13 and 26 ns in u_slow. Focal: none (caption is a ●/◆ key; waiver line). Changed: two lanes on lit neutral glass plates; neutral start dots on dashed lanes; landings as cyan ● and ◆ (the violet diamonds had no meaning; shape keeps the key); dotted drop lines to a neutral axis with arrowhead; column capped at 500 px plus a phone composition (text was about 7 px at 390). Gate: "PASS — every required gate passed". Attempts: 2 gate runs (1: G14 waiver line missing; 2: pass).
8. figure@696 (now figure@1273) "Which unit applies: the first yes wins". Idea: four rules in order; the first yes decides. Focal: none (caption reads the ladder as a whole; waiver line). Changed: ladder in a recessed tray; questions neutral glass plates, yes-results raised neutral plates with a 2 px outline; neutral closed arrows (were dashed open arrows); tool default keeps the dashed outline; error bar a rose plate at rest; column capped at 500 px plus a phone composition (text was about 7.5 px at 390). Gate: "PASS — every required gate passed". Attempts: 1 gate run (phone plate widths adjusted twice after captures, before the gate).
9. figure@798 (now figure@1496) "One run, three rulers". Idea: one instant read on three rulers; $time leaves the true instant behind. Focal: none (caption reads the rulers together and keys the square; waiver line). Changed: each ruler on a lit neutral glass plate; true instants as cyan landing circles; $time readings as solid neutral squares (were violet with no meaning; shape keeps the key); dotted instant lines and rounding arrows neutral; column capped at 500 px plus a phone composition (text was about 7 px at 390). Gate: "PASS — every required gate passed". Attempts: 1 gate run (after the first capture: instant lines stopped above the 1.6/3.2 labels, squares made opaque, phone headings 11.5).
10. svg@943 (now svg@1730), recap picture "A time axis with events only at 0, 5 and 10 ns ..." (card: "Time jumps between slots; work inside a slot takes no time"). Idea: time jumps between slots; the slot's work takes no time. Focal: none (card names a rule about the whole picture; waiver line). Changed: no panel (recap card is the glass), data-recap-picture="wide" with the F1A width rule; the lesson's time axis (dashed between events, neutral dots, cyan "now" dot at 5 ns, arrowhead); dashed zoom wedge into a lit neutral glass plate with the six steps (evaluate rows bold, pairs split by faint rules); text 9-10 units raised to 11.5 so it holds 11 px at 390. Gate: "PASS — every required gate passed". Attempts: 2 counted gate runs (1: G14 waiver line missing; 2: pass); two runs stalled in the browser and were stopped (not counted).
11. svg@983 (now svg@1788), recap picture "From written delay to printed time ..." (card: "The unit scales, the precision rounds, the caller's unit reads, %t converts"). Idea: a written delay becomes a printed time in four steps. Focal: none (card names four equal steps; waiver line). Changed: no panel, data-recap-picture="wide" with the F1A width rule; values as neutral glass plates; the wake-up at 16 ns as a cyan plate at rest (where a delay lands; it was an unexplained cyan tint); neutral closed arrows (were dashed open); text 9.5-10.5 raised to 11.5. Gate: "PASS — every required gate passed". Attempts: 1 gate run (middle "reads" label moved left of its arrow after the first capture).
12. figure@1199 (now figure@2028) "Inside the time-0 slot: what is ordered and what is not". Idea: in time 0 some stages have a fixed place, others promise no order. Focal: none (caption is a solid/dashed key; waiver line). Changed: the slot as a recessed well; stages as neutral glass plates, solid where fixed and dashed where no order is promised (caption kept true); procedures as dashed chips; neutral closed "then" arrows; the unexplained cyan tint on the first stage removed; column capped at 500 px plus a phone composition that stacks continuous assignments below (two words per line kept as separate strings; text was about 7.5 px at 390). Gate: "PASS — every required gate passed". Attempts: 1 counted gate run (one stalled run stopped, not counted).
13. figure@1261 (now figure@2184) "How far one timescale directive reaches". Idea: one directive reaches forward only, inside one compilation unit, until a `resetall. Focal: none (caption keys the cyan bar and red outline across four equal cases; waiver line). Changed: files as neutral glass chips; unreached file a rose chip at rest with a red outline (caption kept true); reach a thick cyan bar with a cyan arrowhead where it runs on (literal rgb paints replaced by tokens); compilation units dashed outlines; `resetall cut a solid neutral bar; column capped at 500 px plus a phone composition with the results beside smaller chips (text was about 7.5 px at 390). Gate: "PASS — every required gate passed". Attempts: 1 gate run (after captures: arrowhead size fixed, cut line and unit boxes kept clear of the row titles).
14. figure@1645 (now figure@2681) "F3A at a glance". Idea: the page on one card, five rows. Focal: none (caption lists five equal rows; waiver line). Changed: row 1 uses the lesson's time axis; row 2 a slot well with pass 1 and more (Δ) as neutral glass plates and $strobe dashed (unexplained cyan/violet tints removed), neutral closed arrows; rows 3-5 text with a neutral delay arrow; column capped at 500 px plus a phone composition with labels above content (text was about 7.5 px at 390). Gate: "PASS — every required gate passed". Attempts: 1.

check-mdx --render: "Checked 1 file(s): 0 error(s), 0 warning(s)." (render smoke 2/2 passed)
Full gate: "FAIL — 11 of 17 gates failed" (partial.json committed). Pass: G2 G3 G4 G7 G8 G9. Measurement incomplete at 390 (screenshot timeouts): G11 G13 G15 G16, G6 0 samples, G5 2 unmeasured, G17 4 "revealed focal part has no measurable outline" (all passed G17 in --only). Interactives/kit: G1 old TimingControlExplorer, RunEndingExplorer, TimeSlotTraceVisualizer, TimescaleLab x6; G5 82 below floor all TimescaleLab; G12 TimescaleLab; G14 ProceduralBlocksSimulator, TimescaleLab; G10 TimingControlExplorer hydration warnings. Mine: G1 old "Inside the time-0 slot" from desc `*` emphasis (reviewer).
Commits: 6fd065f9 be5813c7 0dbeeafc db724da6 defcbb82 cde8326a 10475106 664f842b 8e4d948e 307eb166 3badaa74 78de1bd3 531f7e0e e1d996f4 55deda23. Push ok (e25afc85..55deda23). .gitignore diff empty.

## F3B_Scheduling_Regions


All 8 hand-drawn figures are redrawn and committed; every one passed its own `--only` gate run ("PASS — every
required gate passed"), and none has a finding in the last full gate.

Colour choice for the lesson: the protected time-slot colours of the visual-language guide, no ramp. Active region
set cyan; Observed sky; reactive region set violet; read-only Preponed and Postponed dashed slate wells; PLI regions
and anything with no protected meaning neutral glass; execution-order and loop arrows neutral.

### Figures (page order)

1. figure@17 (now figure@17) "One time slot at a glance…". Idea: nine regions in order, a scheduler that climbs back up, and `final` outside them all. Focal part: none named (the regions are presented as equals); waiver line in the lesson report. Change: rows are lit bodies in their set colour, the read-only caps dashed slate, the climb-back arrows lit traces. Gate: PASS. Attempts: 2 (labels split into pieces broke the word check G2; each label is one piece now). Commit f281d317.
2. figure@186 (now figure@217) "The seventeen regions of a time slot, drawn as a staircase…". Idea: seventeen regions in a fixed order, stepping from the active set through Observed to the reactive set. Focal part: none named (all rungs are equals); waiver line. Change: each group in its own recessed well with a set-coloured rim; PLI rungs thinner neutral glass; width capped at 470 px so text holds 11 px on a phone. Gate: PASS. Attempts: 1. Commit bf804b8b.
3. figure@295 (now figure@365) "What executing one region means…". Idea: a region drains itself one arbitrary event at a time. Focal part: "take ANY one event" (`data-fig-focus="any-one-event"`), named by the title, the description, the prose ("'Any one' is the formal root of §4.7") and the caption. Change: the focal step is a raised neutral plate with a strong outline; neutral because "any one" has no protected colour (the old cyan meant "active"). Gate: PASS. Attempts: 1. Commit b9ff667d.
4. figure@340 (now figure@430) "The scheduler loop of one time slot…". Idea: loops inside a loop, between two read-only caps that run once. Focal part: none named (the caption treats five numbered steps as equals); waiver line. Change: the outer loop is a recessed tray; the inner and reactive loops are wells with cyan and violet rims; the returns are lit traces; the step numbers neutral discs. Gate: PASS. Attempts: 3 (a rotated label touched a border, G12; the `{"<="}` source form and text order, G2; the Postponed text overflowed its rung). Commit e65d41e6, follow-up in e58d59ba: the full gate judged the figure old (G1) because the gate joins a label's source pieces with spaces, so "program <=, clocking drives" never matched the page; the label is now two `<text>` elements on one line, words and look unchanged.
5. figure@533 (now figure@655) "One concurrent assertion in one time slot…". Idea: sample, then evaluate on the sample, then act with current values. Focal part: the Preponed sample row (`data-fig-focus="preponed-sample"`), named by the caption ("the property reads the Preponed sample"). Change: the Preponed row is a raised dashed slate well; a lit neutral path in the left gutter runs from it to Observed, skipping the NBA write; NBA cyan, Observed sky, Reactive violet; the exceptions box neutral glass. Gate: PASS. Attempts: 1. Commit b7a2a7a1.
6. svg@781 (now svg@929) recap picture "The nine regions of a time slot, each with the constructs that run or land there". Idea: the nine regions with what runs or lands in each. Focal part: none named (a review card listing nine regions as equals); waiver line. Change: no panel (in the recap card), `data-recap-picture="wide"` with F1A's width rule; rows lit in their set colours, read-only caps dashed slate, returns as traces in their set colour; text from 9–10.5 to 11.2–12 units; the small junction dots dropped. Gate: PASS. Attempts: 3 (the Active row's text touched the row edge, G12; a rotated label ran 2.3 px past the edge, G11). Commit b987fd48.
7. figure@916 (now figure@1089) "The worked example's path through the regions at t = 5…". Idea: the path of trace steps 0 to 10 through the regions, with one climb back. Focal part: the climb from step 5 to step 6 (`data-fig-focus="climb-nba-to-active"`), named by the title and the caption. Change: rungs are lines in their set colour inside one well; steps are raised neutral discs; the focal climb is a thick cyan segment, with no glow (the glow dropped its outline to 2.2:1 in light mode, G17); lane lines solid (G5); lines and trace stop at each disc (G12); text 12.4 units because the figure sits in a `<details>` and renders narrower (G6); the printed-line labels moved into the gaps between rungs, same order. Gate: PASS. Attempts: 2. Commit 889ca679.
8. figure@1495 (now figure@1694) "Where lines L1 to L6 land at t = 5, in the order the regions run". Idea: which region each line lands in, read in region order. Focal part: none named (the caption asks for two readings that span four rows); waiver line. Change: rows lit in their set colours, read-only caps dashed slate, a neutral log trace with a dot on each printing row reads A, B, D, C; detail text 11.8 units. Gate: PASS. Attempts: 1. Commit c392131a.

### End of lesson

- check-mdx --render: 0 errors, 0 warnings; render smoke test 2 of 2.
- Full gate, run twice (the first caught the figure 4 G1 mismatch above). Second run: FAIL, 8 of 17 gates, no hand-drawn figure in any finding.
  - PASS: G2, G3, G4, G8, G9 (tsc, Vitest and ESLint all 0), G11, G13, G16, G17.
  - FAIL G1: 12 old, none hand-drawn. FAIL G5: min 1.95:1 text, 1.64:1 marks, 118 below floor. FAIL G6: 218 phone samples under 11 px, smallest 6.93 px. FAIL G7: 14 new literal paints. FAIL G10: 3 page errors. FAIL G12: 20 findings. FAIL G14: 26 findings. FAIL G15: 8 findings.
- Findings about interactives (other lanes, not touched): G1 old look: TimeSlotRegionMap, both SVSchedulerRegionVisualizer, both EventRegionGame, SvaSequenceWaveformVisualizer, RaceConditionDebugger, both RegionTraceExercise, DeferredReportVisualizer, TimeSlotTraceVisualizer. G5: SvaSequenceWaveformVisualizer, RegionTraceExercise, TimeSlotTraceVisualizer, TimeSlotRegionMap, both SVSchedulerRegionVisualizer, ProceduralBlocksSimulator. G6: TimeSlotRegionMap, both SVSchedulerRegionVisualizer, RegionTraceExercise, TimeSlotTraceVisualizer, SvaSequenceWaveformVisualizer. G12: RegionTraceExercise, TimeSlotTraceVisualizer, TimeSlotRegionMap, both SVSchedulerRegionVisualizer. G14: the same interactives plus ProceduralBlocksSimulator. G15: TimeSlotRegionMap (an active row at 1.00:1 against its inactive siblings). G10: three hydration warnings from the `details` in FidelityBadge inside RaceConditionDebugger.
- Findings about kit figures and the picture (other lanes): no kit figure has a finding. The fixed/open picture (base figure@642, kind `picture`) is listed old under G1, and its emerald and amber classes are the 14 literal paints of G7; it is unchanged from base.
- Stuck: none.
- Commits: f281d317, bf804b8b, b9ff667d, e65d41e6, b7a2a7a1, b987fd48, 889ca679, c392131a, e58d59ba (gate records, report, figure 4 follow-up). Push succeeded. `.gitignore` unchanged.

### Reviewer must decide

1. Figure 4's label split: G1's rendered word comparison and G2 cannot both pass when a label has `{"<="}` directly followed by a comma, so the label is two `<text>` elements instead of one. Worth a look, and probably a fix in the gate.
2. The committed gate record holds one temporary file path the gate writes for its own test report; the records of the released lessons hold the same kind of line.

## F3C_Delta_Cycles_and_Race_Conditions

Coordinator's look at the final rendered figures (all five, before | after, four widths, both themes): every word
present, text larger than before at every width, both themes read; the racing write of figure 3 and the moved race
of figure 4 read first. To look at: the new rails and the dotted boundary in figure 2 (marks only, no new words).


Region colours: the F4C region-ladder encodings (Preponed/Postponed dashed slate, active set cyan, Observed sky/info, Re-NBA violet); a race (✕) is a rose part in the error state.

### Figures (page order)

1. figure@17 (now figure@17) "One clock edge, one time stamp". Idea: every region of one edge runs at one time stamp, top to bottom, with a loop back to Active. Focal part: none named (the caption reads the ladder as a whole); waiver line in the lesson report. Change: the ladder sits in one recessed tray (the one time stamp); regions are lit plates (Preponed/Postponed dashed slate, Active/NBA cyan); the read-and-write cell is a rose plate at full strength with a soft glow (error state); the Δ loop is a cyan lit trace; literal palette classes replaced by tokens; column capped at 500 px (text 14.7 px+), new phone composition below 640 px (text 11.5 px+; before about 10.5 px at 390). Gate (--only): PASS — every required gate passed. Attempts: 2 (try1 not gated; added the trace band and the glow). Commit 520c2706.
2. svg@320 (now svg@392) recap picture of "Read in Active, write later" (aria-label "Within one time slot: …"). Idea: every read finishes before the writes land. Focal part: none named (five regions in order; the closing line is about all reads against all writes); waiver line in the report. Change: no panel (it sits in the recap card; `data-recap-picture="wide"` and F1A's width rule, as F4C); rows as lit plates in the region-ladder colours (were literal rgb); a violet rail beside the two read rows (▼) and amber rails beside the two write rows (◆), with a dotted neutral boundary between the last read and the first write, so "every read finishes before the writes land" is drawn, not only said; the closing line on a quiet glass note plate; text 11.5 units (11.4 px at 390, before about 10.5 px; 1280 before about 9 px). Gate (--only): PASS — every required gate passed. Attempts: 1. Commit 2d946b84.
3. figure@416 (now figure@518) "Where each testbench drive style writes din, relative to the flop's read at a rising edge". Idea: only the write that shares Active with the flop's read races. Focal part: the blocking write after @(posedge clk), named by the caption ("so only it races") and the prose ("find the one write that shares a region with the read"); declared with data-fig-focus="race-write". Change: the two time slots are recessed wells joined by a neutral time arrow; the 10 ns write a quiet glass plate; the 15 ns regions lit plates in the region-ladder colours (were literal rgb and plain outlines); the racing write is now its own rose plate at full strength inside the Active plate (outline 2.5, glow, bold text), the only lit part, so the eye lands on it first; title strip from the existing <title>; column capped at 520 px; new phone composition (text 11 px+ at 390; before the legend and notes were about 9.9 px). Gate (--only): PASS — every required gate passed (G17 16 views, 0 findings). Attempts: 1. Commit 12976eee.
4. figure@495 (now figure@701, inside the pitfall 3 reveal) "Why #0 is not a fix". Idea: one #0 looks deterministic; a second #0 moves the race into Inactive. Focal part: the right ladder's Inactive, named by the caption ("the same drive now races a monitor in Inactive of the same slot") and the desc ("the race has moved, not gone"); declared with data-fig-focus="moved-race". Change: each ladder in its own recessed tray; Active/Inactive/NBA as cyan plates at rest (active set; were Tailwind palette classes); the right Inactive a rose plate at full strength, outline 2.5, raised, with a glow, the only lit part; the two verdict lines take the colours of the glyphs they carry (✓ emerald, ✕ rose); title strip from the existing <title>; column capped at 480 px (as before); new phone composition keeps both ladders side by side at 12 units (11.4 px at 390; before about 9.6 px). Gate (--only): PASS — every required gate passed. Attempts: 1. Commit 647fbd76.
5. svg@580 (now svg@876) recap picture of "One time slot: where races live", "Where reads and writes land in one time slot, and the three parts of a race". Idea: one time slot holds every read and write; a race needs the slot, a shared variable and an order that decides. Focal part: none named (the title names two things side by side; the rule treats the three parts as equals); waiver line in the report. Change: no panel (in the recap card; `data-recap-picture="wide"` and F1A's width rule); the ladder now sits in one recessed tray (the "one slot" of the rule); regions as lit plates in the region-ladder colours (were Tailwind palette classes); the read-and-write cell a rose plate at full strength with a soft glow (error state, ✕); the Δ loop a cyan lit trace; the race rule on a quiet glass note plate under the tray; text from 10–10.5 to 11.5 units (11.4 px at 390; before about 10 px at 390 and 8.5 px at 1280). Gate (--only): PASS — every required gate passed (the first run hung in the browser with no output and was stopped; the rerun passed). Attempts: 2 (try1 not gated; added the tray). Commit 91c28257.

### End of lesson
- check-mdx --render: PASS (0 errors, 0 warnings; render smoke test 2/2).
- Full gate (one run; partial.json committed): FAIL, 7 of 17. None of the findings is about a hand-drawn figure; no hand-drawn figure is flagged old in G1.
  - FAIL G1: 7 old — interactives TimeSlotRegionMap @141, TimeSlotTraceVisualizer @195, RaceConditionDebugger @319, TestbenchDriveComparison @355, RaceDebugChallenge @1062, ForkJoinVisualizer @1316, and the `picture` figure @1131 (base figure@809, another lane).
  - PASS G2 (0 differences), G3, G4, G7, G8, G9 (tsc 0, Vitest 0, ESLint 0), G11, G13, G16, G17 (32 views, 0 findings).
  - FAIL G5: 32 below floor, all in TimeSlotRegionMap (16) and TimeSlotTraceVisualizer (16). Hand-drawn figures: text 5.9:1 or more, marks 3.3:1 or more.
  - FAIL G6: 84 phone samples under 11 px, all in TimeSlotRegionMap (42) and TimeSlotTraceVisualizer (42); smallest 7.67 px.
  - FAIL G10: a hydration warning at 768 (both themes) from FidelityBadge inside TimeSlotRegionMap ("Extra attributes from the server: open").
  - FAIL G12: 14 findings — TestbenchDriveComparison 6, TimeSlotRegionMap 4, TimeSlotTraceVisualizer 4.
  - FAIL G14: 10 findings — TimeSlotRegionMap 4, TimeSlotTraceVisualizer 4, ForkJoinVisualizer 2 (no stage with depth / no focal declaration).
  - FAIL G15: 8 findings, all TimeSlotRegionMap.
  - Kit notes (not required): KIT NOTE G12/G13 at 390 on the kit figures "One delta cycle", "A read-write race has three parts", "A write-write race needs no reader", "Same edge, two legal orders", "How to debug a suspected race, in seven steps", "The delta loop, and a loop that never ends", "Two testbench threads drive one clocking output", "The Kata 2 bench…" (labels touch painted marks).
- The committed partial.json holds one temporary path the gate itself writes (its G9 vitest report), the same as F4C's record.
- Commits: 520c2706 (fig 1), 2d946b84 (fig 2), 12976eee (fig 3), 647fbd76 (fig 4), 91c28257 (fig 5), 71aa98e4 (full-gate record + report). Push: OK on the first try (to origin/claude/happy-planck-moc1ma, 647fbd76..71aa98e4). `git diff e582148c -- .gitignore` is empty.

### Reviewer must decide / notes
- Region colours follow F4C's ladder exactly (Preponed/Postponed dashed slate, Active/Inactive/NBA cyan, Observed info, Re-NBA violet). Inactive (figure 4) is drawn cyan as part of the active set, as at base.
- Figure 2 adds a violet rail beside the read rows and amber rails beside the write rows, plus a dotted neutral boundary between the last read and the first write. No words were added; the ▼/◆ in each row are the rails' direct labels (the visual language's "▼ read violet, ◆ write amber"). Check that this reads as intended.
- Figure 4: the verdict lines are now coloured by the glyph they carry (✓ emerald, ✕ rose), and "✕ in either order" and "✕ race moved, not removed" are set in weight 600; the race text in figure 3 is also weight 600. Words unchanged.
- Figures 1 and 5: the rose race cell carries a soft glow as a part in the error state, but is not declared focal (the words name no focal part); a reviewer may prefer to declare it focal instead of the waiver.
- No figure had visible title text outside its svg, so no sr-only title copies were needed. Figures 1, 3 and 4 gained title strips from their existing <title>; figures 2 and 5 are recap pictures without panels.
- Start lines: every figure still starts on its own opening line; later ids moved because earlier figures grew (17, 392, 518, 701, 876 now).
- One gate run (svg@580, --only) hung in the browser for 30 min with no output (6 s CPU) and was stopped; the rerun passed. Captures and gates were otherwise run one at a time.

## F4B_Interfaces_and_Modports

Coordinator's look at the final rendered figures (all five, before | after, four widths, both themes): every word
present, text larger than before at every width, both themes read; in figure 3 the "✕ fatal" chip reads first. To
look at: figure 5's two halves are now the same indigo and are told apart only by their trays and brackets (they
were violet and amber); figure 1's hierarchical-reference box is neutral and dashed (it was rose).


Encoding across the lesson: interface (cable, mem_if, bus_if, its wires) indigo; design side violet, square corners; bench side and class code amber, rounded; anything with no side neutral glass.

1. figure@21 (now figure@21) "One cable, three stencils, one handle" — idea: one cable through every board, stencils only say who drives, the class object holds a handle. Focal: none named (waiver in report). Changed: panel + title strip; cable an indigo object with lit wire traces; stencils translucent amber/violet glass; class object amber object; hierarchical reference neutral dashed (was rose: no error meaning); notes in a recessed tray; text 10.5 -> 11 units (11.3 px at 390, 16.8 px at 1440). Gate: PASS — every required gate passed. Attempts: 1.
2. figure@106 (now figure@146) "Twelve wires against one interface" — idea: twelve port connections against one interface connection per user. Focal: none named (waiver). Changed: panel + strip; Before and After as two recessed trays; bench amber, mem_slave violet, mem_if indigo objects; swapped addr/wdata lines rose (mismatch state) with soft glow, ✕ on a card disc; thick connections lit indigo traces; text 10.5 -> 11 units. Gate: PASS. Attempts: 2 (attempt 1 failed G2: a rose tspan on the ✕ split the word list; reverted to one plain string; plus the missing waiver line).
3. figure@484 (now figure@561) "Where each of the five cases ends up, and which link broke" — idea: three bugs stop before time 0, only the missing assignment survives to run time; the path instance > handle > modport > signal. Focal: the "✕ fatal" chip of case 2 (data-fig-focus="fatal-at-run-time"), named by the caption ("only the missing assignment survives to run time"). Changed: panel + strip; phase columns neutral wells (were violet/cyan with no role meaning); results as lit chips on dotted leaders from each case row (✕ error rose at rest, ✓ runs emerald, ✕ fatal rose full strength, 2.5 outline, glow); path links neutral glass chips in a tray (were cyan); text 10.5 -> 11 units. Gate: PASS (G17 16 views, 0 findings). Attempts: 1 draw; the gate run hung twice in the browser (killed by timeout 900, no findings), the third run passed.
4. svg@766 (now svg@909) "One instance, many views, one handle" (recap picture) — idea: one instance, many views, one handle, and the VALID/READY rule. Focal: none named (waiver). Changed: no panel (recap card is glass); data-recap-picture="wide" with F4C's width rule; views amber/violet/amber, bus_if indigo, class object amber, null handle rose dashed (error), as lit objects; VALID/READY now one-bit traces on a recessed screen (slate low, cyan high with level fill); emerald transfer line kept; text 10.5 -> 11.5 units (10.4 px -> 11.4 px at 390). Gate: PASS. Attempts: 1.
5. figure@1109 (now figure@1298) "Two modports, each owning half of one vector" — idea: one vector, two modports, each exporting its own half under the same name .P. Focal: none named (waiver). Changed: panel + strip; the eight bits indigo glass cells (one multi-bit value), values in indigo text; each half in its own recessed tray with a bracket toward its code line (B above, A below); halves were violet/amber, which claimed design/testbench sides the modports do not have; text 10.5 -> 11 units. Gate: PASS. Attempts: 2 (try 1 had one tray for both halves; the halves read less clearly than before, so each half got its own tray).

Reviewer must decide:
- Figure 1: the hierarchical-reference box and arrow were rose; now neutral glass, dashed (a bypass of the modport check is not an error, X or mismatch). If the reviewer reads it as an error, rose can come back without a word change.
- Figure 2: two readings of a focal part were possible (`mem_if`, the "one interface" of the title, or the swapped wires, the error the desc names). The words name neither as the point, so none is declared; the swap is lit as a part in a state (rose, soft glow), not as the focal part.
- Figure 3: the caption names case 2's result as the point; declared focal on the "✕ fatal" chip. The compile/run-time columns lost their violet/cyan (no role or state meaning).
- Figure 5: the two halves lost violet/amber (modports A and B are neither design nor testbench); told apart by separate trays and brackets.
- No figure had visible text outside its svg, so no hidden title copies were needed. Every figure starts on its own original opening line; ids of later figures moved only because earlier figures grew.
- Figures 1, 2, 3 and 5 are single compositions (text 11 units in a 340-wide viewBox, about 11.3 px at 390); no phone compositions were needed. Capped at 520 px, as before.

check-mdx --render: 0 errors, 0 warnings; render smoke 2/2 passed.

Full lesson gate (first run hung in the browser and was killed at 3500 s; the rerun completed):
FAIL G1 30 source instances, 30 rendered; 4 old — InteractiveCode @335, ModportExplorer @394, TimeSlotTraceVisualizer @437, InterfaceSignalFlow @556
FAIL G2 30 source instances, default and revealed interactive figure strings, 1 differences
FAIL G3 8 model/data dependencies, 0 changed; 1 capture discrepancies
PASS G4 render exit 0; Checked 1 file(s): 0 error(s), 0 warning(s).
FAIL G5 576 texts (min 2.94:1), 524 marks (min 1.78:1), 16 below floor, 0 unmeasured
FAIL G6 42 phone text samples under 11 px; smallest 7.67 px (TimeSlotTraceVisualizer)
PASS G7 0 new literal paints in lesson visuals and 0 changed component files
PASS G8 0 changed interactives, 0 affected embeds
PASS G9 tsc 0, Vitest 0 (12 files), ESLint 0/0 (10 files)
FAIL G10 8 theme/width pairs, 57 page errors or overflows
PASS G11 208 visual views checked, 0 findings
FAIL G12 208 visual views checked, 4 findings — TimeSlotTraceVisualizer @437: reactive set · repeat / path (label intersects a painted mark)
PASS G13 208 visual views checked, 0 findings
FAIL G14 52 visual views checked, 4 findings — TimeSlotTraceVisualizer @437: design declaration (missing a declared focal part or a report reason)
PASS G15 208 visual views checked, 0 findings
PASS G16 208 visual views checked, 0 findings
PASS G17 16 visual views checked, 0 findings
FAIL — 8 of 17 gates failed (record: reports/F4B_Interfaces_and_Modports.partial.json)

Findings about my figures: none. G1 rates all five hand-drawn figures "new look" (the recap picture as recap, no panel).
Findings about other lanes (recorded, not fixed):
- G1 old look: InteractiveCode @335, ModportExplorer @394, TimeSlotTraceVisualizer @437, InterfaceSignalFlow @556.
- G2/G3: InteractiveCode #1 text/aria differs in light initial state (Monaco editor failed to initialize: net::ERR_TUNNEL_CONNECTION_FAILED in this sandbox).
- G5: all 16 below-floor samples are in TimeSlotTraceVisualizer (min 2.94:1 text, 1.78:1 mark). Kit notes on ArchitectureDiagram/TimingDiagram strokes.
- G6: all 42 sub-11 px phone samples in TimeSlotTraceVisualizer (smallest 7.67 px).
- G10: page errors are Monaco init / blocked network loads and a hydration warning ("Extra attributes from the server: open"), not figure overflows.
- G12, G14: TimeSlotTraceVisualizer. REVIEW G14 (no drawing isolated): InteractiveCode, ModportExplorer, InterfaceSignalFlow.

Stuck: nothing. The --only gate for figure 3 hung twice in the browser (no findings, killed by timeout) and passed on the third run.

Commits: 33d237ed (figure@21), 896953c6 (figure@106), 542a4ab0 (figure@484), d8ebcd2a (svg@766), 93dca1c2 (figure@1109), e25afc85 (full-gate record and report). Push to claude/happy-planck-moc1ma succeeded. .gitignore unchanged.

## F4C_Clocking_Blocks

Coordinator's look at the final rendered figures (all seven, before | after, four widths, both themes): every word
present, text larger than before at every width, both themes read. Two things to look at: in figure 6 (the recap
picture) the six region names moved from inside the cells to two staggered rows above them on leader lines, to hold
11 px, and the three role plates have a darker outline than before; in figure 7 the strip and the heading under it
repeat "One variable, two clocking blocks" (item 1 above).

Full gate, final run by the coordinator after the worker's (a scratch folder that broke G9 in the worker's run was
removed first; the committed `F4C_Clocking_Blocks.partial.json` is this run): FAIL, 5 of 17 gates, none about a
hand-drawn figure.
- PASS: G2 (0 word differences), G3, G4, G7, G8, G9 (tsc 0, Vitest 0, ESLint 0), G10, G11, G13, G15, G16, G17.
- FAIL, all in the three interactives still in the old look (`TimeSlotTraceVisualizer` @216,
  `ClockingBlockSkewVisualizer` @570, `SVSchedulerRegionVisualizer` @1152): G1 (3 old), G5 (78 below the contrast
  floor, 74 unmeasured), G6 (156 phone text samples under 11 px, smallest 7.67 px), G12 (8 findings), G14 (12 findings).


### Figures (page order)

1. figure@17 (now figure@17) "One clock edge, one time slot". Idea: the regions of one time slot run in a fixed order; the photo is taken before the flops read, the drive lands after. Focal part: none named (caption reads the ladder top to bottom and names ①–④ as equals); waiver line in the lesson report. Change: the time-slot ladder (the visual language's anchor picture, kept in shape) redrawn as lit plates in a recessed tray, colours as the region-ladder encodings (Preponed dashed slate, active set cyan, Observed sky/info, Re-NBA violet, next edge emerald; ▼ violet sample, ◆ amber drive), literal palette classes replaced by figure tokens; column composition capped at 500 px (text 14–16 px), new phone composition below 640 px (text 11.5 px+, was about 8 px at 390). Gate (--only): PASS — every required gate passed. Attempts: 2. Commit 26806c1f.
2. figure@218 (now figure@325) "Where each input skew takes its photo". Idea: a photo taken before dout changes reads old, one after it reads new. Focal part: none named (caption: "each ▼ is one skew's photo", three equal photos); waiver line in the lesson report. Change: three time slots as recessed wells on a neutral time axis; the dout change is a quiet glass plate dropped by a dashed tick to a dot on the axis, so the photos left of it read old and right of it new; region plates keep the region-ladder colours; tokens replace palette classes; column capped at 500 px; phone composition stacks the slots down a vertical time axis (text 11.5 px+, was about 9 px). Gate (--only): PASS — every required gate passed. Attempts: 2. Commit 8ed749eb.
3. svg@427 (now svg@619) "Timeline around one clock edge …" (recap picture of "Photo before the edge, delivery after it"). Idea: photo just before the edge, delivery just after it. Focal part: none named (two events either side of the edge, neither named as the point); waiver line in the report. Change: no panel (it sits in the recap card, as F1A's recap strip); the clock is a neutral trace on a recessed screen; the two labels became lit chips, violet for the photo (▼ sample) and amber for the drive (◆), each with a dashed tick to the trace just before or just after the edge; tokens replace palette classes; text raised from 11 to 11.5 units and `data-recap-picture="wide"` with F1A's width rule, so text is 11 px or more from 390 up (before: 9.6 px at 1280, 10.9 px at 390). Gate (--only): PASS — every required gate passed. Attempts: 2. Commit cb1eac9c. Reviewer: `data-recap-picture="wide"` changes when this recap card's two cells sit side by side (each needs 360 px), as on F1A.
4. figure@605 (now figure@816) "Asserting an asynchronous reset directly versus through a clocking block" (inside a predict reveal). Idea: a direct write resets at 12 ns; a drive through cb waits for the 15 ns edge. Focal part: the dashed pending stretch of the "via cb" row, named by the caption ("the dashed stretch is a drive that has been issued but has not landed yet") and by the reveal's question; declared with data-fig-focus. Change: traces on a recessed screen with a name column and row rules (timing-figure look); rst_n as a one-bit trace (cyan high with level fill, slate low, solid), the pending stretch dashed and heavier; clk neutral; 12 ns marker and edge guides kept but no longer cross traces or text; title strip from the existing <title>; tokens replace currentColor-only drawing; column capped at 500 px; phone composition (text 11.5 px+, was about 9.5 px). No glow on the focal part: it took the light-mode outline to 2.93:1 (rule 10). Gate (--only): PASS — every required gate passed. Attempts: 3. Commit f476a246.
5. figure@653 (now figure@933) "A reset pulse between two edges leaves no sample". Idea: a pulse between two edges leaves no sample, so mon_cb reads 1 at every edge. Focal part: the reset pulse, named by the title; declared with data-fig-focus on its low stretch. Change: traces on a recessed screen (clk neutral, rst_n cyan high with level fill and slate low), the pulse heavier with a soft glow, ▼ samples violet at the three edges; the axis numbers moved under the screen and the two result lines became quiet glass note plates; title strip (screen-reader copy of the old visible title kept, see below); column capped at 500 px; phone composition (text 11.5 px+, was about 9.5 px). Gate (--only): PASS — every required gate passed. Attempts: 2 (attempt 1 failed G14 pixel change 5.09% < 5.5% and a leader line crossing text). Commit f9af9eb3.
6. svg@909 (now svg@1276) "One edge and the three roles" (recap picture of "One edge, three roles"). Idea: one edge's time slot in order, and the three roles that touch it. Focal part: none named; waiver line in the report. Change: no panel (in the recap card, as F1A's recap strip, with `data-recap-picture="wide"` and F1A's width rule); the row of six cells stays left to right as lit plates in the region-ladder colours, the three roles as quiet glass plates; text raised from 9.5–10 to 11.2 units (11 px at 390; before 9.4 px at 390 and about 8.3 px at 1280 where the card sat side by side); at that size the region names no longer fit inside 51-unit cells, so they stand above their cells in two staggered tiers on short leaders — the aria-label's "a row of six cells in order" and the visible "One time slot, left to right" stay true. Gate (--only): PASS — every required gate passed. Attempts: 2. Commit 0b28aca1. Reviewer: check the staggered name tiers read as easily as the old in-cell names.
7. figure@1298 (now figure@1707) "One variable, two clocking blocks". Idea: j takes whichever block drove last and holds its value when a block issues no drive. Focal part: the held value c across 15–25 ns, named by the caption ("ne issues no drive at 20 ns, so j holds c"); declared with data-fig-focus. Change: clk as a neutral trace on a recessed screen with a name column; j as a bus of indigo glass cells, the held c stronger with a soft glow; ◆ drive marks amber via figure tokens (were literal palette classes); edge guides kept as decoration above the drive marks; title strip from the existing <title>; column capped at 500 px; phone composition (text 10.8–12 units, 11 px+ at 390). Gate (--only): PASS — every required gate passed. Attempts: 1. Commit e44855ca. Reviewer: the base's visible title ("One variable, two clocking blocks: a double-data-rate drive") is longer than the `<title>`, and the strip may show only the `<title>` (source check), so the full visible title stays as a line under the strip; the first four words therefore appear twice. The alternative (sr-only copy) would have removed ": a double-data-rate drive" from the screen.
   Follow-up (after the first full gate): the full gate marked figures 1, 2, 5 and 7 "old" in G1. The cause: the drawing's rendered word list is only its svg text, but the source word list also counts loose text outside the svg (the old visible titles and my sr-only copies), so these could never match. The --only runs do not report G1, so this only showed up in the full gate. Fix, committed in 1fc0d248:
   - Figure 7: the full old title "One variable, two clocking blocks: a double-data-rate drive" is now a heading `<text>` at the top of each composition, the last text in source order. The drawing moved down 22 units, so the viewBox is 340x156 in the column (base 340x134) and 324x162 on the phone. Captured as after/7-try2 and looked at.
   - Figures 1, 2 and 5: the sr-only span is replaced by an invisible `<text className="sr-only" opacity="0">` copy of the title as the last text of each composition. Its words match the strip, which shows them.
   This counts as attempt 3 for figures 1, 2 and 5, and attempt 2 for figure 7.

### End of lesson
- check-mdx --render: PASS (render smoke test 2/2; 0 errors).
- Full gate, run 1: 7 of 17 failed. G1 flagged my figures 1, 2, 5 and 7 (fixed above), plus three interactives.
- Full gate, run 2, after the fix (partial.json committed):
  - FAIL G1: 3 old, all interactives (TimeSlotTraceVisualizer @216, ClockingBlockSkewVisualizer @570, SVSchedulerRegionVisualizer @1152). No hand-drawn figure is flagged.
  - PASS G2 (0 differences), G3, G4, G7, G8, G10, G11, G13, G15, G16, G17.
  - FAIL G5: 78 below floor and 74 unmeasured, all in the three interactives (ClockingBlockSkewVisualizer 46 + 74 unmeasured, TimeSlotTraceVisualizer 16, SVSchedulerRegionVisualizer 16). No hand-drawn or kit figure is below the floor.
  - FAIL G6: 156 phone samples under 11 px, all in the three interactives (smallest 7.67 px, SVSchedulerRegionVisualizer).
  - FAIL G9: tsc errors, all from files under test-results/gate-debug/ (stale copies of tests); this is environment, not lesson code. Vitest 0 and ESLint 0.
  - FAIL G12: 8 findings, all interactives.
  - FAIL G14: 12 findings, all interactives (no declared focal part or waiver).
  - Kit figure notes (KIT NOTE G12/G13, not required): "Two waiters on one clock edge" @528, "Where does ##2; compile?" @673, "One item, from send() to the monitor's check" @757; labels touch painted marks at 390 light.
  - Run 1 also had a G10 hydration warning from FidelityBadge inside ClockingBlockSkewVisualizer; it was gone in run 2.
- Commits: 26806c1f, 8ed749eb, cb1eac9c, f476a246, f9af9eb3, 0b28aca1, e44855ca, 1fc0d248. Base.json was already tracked; the partial.json and the report .md are committed.
- Push: OK on the first try (e44855ca..1fc0d248 to origin/claude/happy-planck-moc1ma). `git diff e582148c -- .gitignore` is empty.
- Note: the committed partial.json holds one temporary path written by the gate itself (a temporary file of the gate's own test run in the G9 vitest command). It is the same kind of record as F1A's committed partial.json, not a user folder.

### Reviewer notes
- Title words: see the figure 7 follow-up above. Figure 7's strip shows the shorter `<title>`, and the drawing carries the full old title as a heading, so "One variable, two clocking blocks" appears twice. Figures 1, 2 and 5 carry an invisible svg-text copy of the title.
- Figures 3 and 6 use `data-recap-picture="wide"`, as on F1A. Figure 6's region names are staggered above the cells. Figure 4's focal part has no glow (it lowered the light-mode outline contrast).


## Independent review and closing (2026-12-07)

Batch 3 is part C of checkpoint 39. Three reviewers looked at the 39 figures on one shared capture set (F3A; F3B
and F3C; F4B and F4C), and one art director looked at the whole batch. None of them drew any of it. Then one fix
round per lesson file, a check by someone who had not made the fixes, and a re-gate of every figure on 2026-12-08.

- Decisions: the reviewers gave 32 rulings and art direction 18. Accepted: the title moved into the strip with an
  sr-only copy (batch item 1); the colours made neutral (item 9); `data-recap-picture="wide"`. Overturned: F3A's
  order arrows redrawn as solid arrows, and figure 12's phone column (both faults); F3C's race cell waived instead
  of declared focal; F4C figure 7's old title kept as a heading under a shorter strip. Art direction also ruled
  that a panel hugs its drawing or the drawing fills the panel, and that a strip is left out when its `<title>`
  wraps past two lines at 390.
- Findings: 25: 7 faults, 18 minor (2 of them for the gate), no kit notes.

| Finding | Lesson | Severity | What | Outcome |
|---|---|---|---|---|
| F11.1 to F11.5 | all five | fault | Empty glass beside every panelled drawing (the width cap sat on the svg, not the panel) | fixed in each lesson file |
| F7.1 | F3A | fault | Order arrows redrawn as data-flow arrows (solid, filled heads) | fixed (`67ded6f0`) |
| F7.2 | F3A | fault | Figure 12's phone column put continuous assignments in the ordered steps | fixed (`67ded6f0`) |
| F7.3, F8.5, F9.5 | F3A | minor | "always @*" in figure 12's description rendered as emphasis | fixed: the description is a JS string (`67ded6f0`) |
| F7.4, F7.5 | F3A | minor | Axis-end labels at the plate edge at 390; "@(posedge ready)" touching its rail | fixed (`67ded6f0`) |
| F8.1, F11.6, F11.7 | F3B | minor | Trace circles on the tray rim; a title strip of 3 to 6 lines; group wells hugging their rungs | fixed (`bd54d5e6`) |
| F8.2, F8.3 | F3C | minor | Rails meant by colour alone; the race cell lit but waived | fixed: neutral rails, race cell declared focal (`b09ed9df`) |
| F11.8 | F4B | minor | Half-trays hugging outlined bit cells | fixed (`a36a39e5`) |
| F9.1 to F9.4, F11.9 | F4C | minor | Phone event labels off their events; legend ◆ not matching its marks; chip labels off-centre; title shown twice | fixed (`91d68a33`) |
| F8.4, F11.10 | F3B | minor (gate) | G7 counted 14 unchanged paints as new | gate fixed (`c4e562e3`) |

Fix commits for F11.1 to F11.5: F3A `67ded6f0`, F3B `bd54d5e6`, F3C `b09ed9df`, F4B `a36a39e5`, F4C `91d68a33`.

### Rulings on the gate

- **G1, F3A figure 12 (`figure@2028`).** Redesigned; the "old" reading came from the `*` emphasis in the
  description, not the drawing. The reviewers ruled: write the description so the asterisks are kept, and record a
  G2 exception against the base.
- **G7, F3B fixed/open cards (`figure@785`, was `@790`).** A gate fault: the picture is byte-identical to the live
  site. The gate now compares each lesson visual's literal paints with the same visual in the base and counts only
  added ones (`c4e562e3`); the figure passes G7.
- **G17 at 390 on F3A figures 1, 2, 3 and 5.** Measurement gaps of an incomplete cloud run, not drawing faults.
- **G1, F3B figure 4 label split** (`{"<="}` before a comma). The gate should join source pieces as the page renders
  them; not a drawing fault.
- **G2, split strings with the same words.** Recorded as exceptions in `c4e562e3`: the F4C legend ◆ of
  `figure@1710` (both compositions) and the F3A phone label "All enabled, no implied order" of `figure@2028`.
- The F3C report now names the race cell as focal and the `svg@392` rails as neutral (`c4e562e3`).

### Gates on the candidate (re-gate, 2026-12-08)

41 `--only` runs on the Part C figures: all pass except F3A `figure@2028`, which fails G2 on its description in
both compositions. The base's served text had lost the two `*` of `always @*` to MDX emphasis; the fix restores
them, so the spoken text gained two characters. Lead's ruling (2026-12-08): accepted. The description gets back
the two asterisks of "always @*" that the released page had lost (MDX read them as emphasis marks): a correction,
granted by the reviewers. No full lesson
gate passes in these five lessons, for the reason in item 7 above.

### Open or deferred

- Left in the old look for later passes: the fixed/open cards figure in F3B (`figure@785`), the rules cards figure
  in F3C (`figure@1131`), and the interactives and kit figures of all five lessons. The figure tracker lists the
  five lessons as open.
