# Figures batch 10: I-SV-2A_Constrained_Randomization_Fundamentals

Lesson `content/curriculum/T2_Intermediate/I-SV-2A_Constrained_Randomization_Fundamentals/index.mdx`, gate base
`626921f0eb5c`. Thirteen hand-drawn figures, all redrawn in the new figure look. Each one passed its gate
(`--only <id>`, all 11 required gates) on its last run, was captured at 390 and 1440 in both themes, and was looked at.
Waiver lines are in `reports/I-SV-2A_Constrained_Randomization_Fundamentals.md`.

The lesson's colour story, used the same way in every figure:

- Legal or open cell: emerald body at rest, with ✓ where the base had one (emerald is "match/ok").
- Closed or illegal cell: a neutral cell (current colour at 0.14 with a `fig-generic` outline), with ✕ where the base had one.
- The value a call picks or returns (the dart, the call-4 card, the repeat card, the starred is_read = 1 cell): cyan.
- The odds dots: neutral solid marks. "Not listed" hatch and the soft "tape": neutral patterns with a dashed
  `stroke-current` outline, drawn as a pattern inset plus a separate outline so the outline keeps its contrast.
- Failure (randomize() returns 0, an empty range): rose, dashed.
- Values of a multi-bit variable (opcode, size): indigo.
- Amber is gone from the lesson's figures. It was used for the tape, the dart, highlighted cards, the starred cell and
  the soft rungs, and amber means testbench and Z, which none of these are (H2).
- Code (the dist line) is on the dark code screen (`fill-code-surface`, `fill-code-foreground`).

Every figure keeps its words, titles, descriptions and caption (G2 passed on each). Desktop viewBoxes are unchanged
except where noted; every panel has a title strip and a `max-width` of 458 px. Every figure except the two recap
pictures has a separate phone composition (`sm:hidden`, ids suffixed `-s`) with text at 11.5 units or more.

## figure@21 (now figure@21): the stencil map

- Idea: the four tools on one grid map (stencil, deck, odds, tape), with the failure case under them.
- Focal part: none (waiver: four tools of equal weight; the page walks through them in turn).
- What changed: four wells; emerald open cells, neutral closed cells with ✕; cyan dart; neutral odds dots; neutral
  tape (was amber); rose dashed failure footer. Strikes over dealt cards are broken around the numeral. The
  phone composition stacks the four panels (viewBox 332 x 786).
- Gate: PASS after 5 runs (G12 strike over numerals, G5 numerals under the strike, ✕ glyphs, hatch and tape outlines
  over the pattern). Commit 6acfda11b.

## figure@249 (now figure@588): which values of an 8-bit len three inside constraints allow

- Idea: which len values each inside constraint allows.
- Focal part: none (waiver).
- What changed: legal cells are solid emerald marks with a shade and a shadow; not-legal cells are hollow neutral;
  each row sits in a well. Phone 332 x 232, result text on its own line.
- Gate: PASS after 2 runs (emerald outline moved to `stroke-fig-emerald-text`; depth added). Commit 7098cbc32.

## figure@319 (now figure@852, inside details): the reversed range

- Idea: a reversed range is empty, so randomize() fails.
- Focal part: the reversed-range outline (rose, dashed, 2.5 px, `data-fig-focus="reversed-range"`).
- What changed: rose result text; reversed-row cells moved down so the focal outline clears the well and the text.
  The title strip text is escaped as a JSX string because it contains braces. Phone 332 x 142.
- Gate: PASS after 2 runs. Commit a403562ac.

## svg@405 (now svg@1059, recap picture): x = 0 picked 8 times as often as x = 7

- Idea: the x = 0 column has 8 legal cells and x = 7 has 1.
- Focal part: the x = 0 column (emerald, 2.5 px, glow, `data-fig-focus="x0-column"`; was an amber stroke).
- What changed: other columns emerald at rest; dashed 8 by 8 well with a faint grid; all text 11.5 units; viewBox
  320 x 178 (was 175 tall).
- Gate: PASS, 1 run. Commit 93b0dc45c.

## figure@465 (now figure@1159): randc keeps one deck per object

- Idea: one deck per object, and the four rules of the deck.
- Focal part: none (waiver).
- What changed: cards are quiet objects; dealt cards struck (broken strike); call-4 and repeat cards cyan at rest;
  cycle boundary dashed `stroke-current`; the repeat arc is cyan and now has an arrowhead; deck backs hatched (top card
  of each stack only). Phone 332 x 746.
- Gate: PASS after 2 runs (hatch hidden under stacked cards measured 1:1). Commit 07c49c239.

## figure@644 (now figure@1606, inside details): same 43 legal (is_read, len) pairs, different odds

- Idea: ordering changes the widths of the same 43 cells, never which cells exist.
- Focal part: the starred is_read = 1 cell in the ordered row (cyan, 2.5 px, `data-fig-focus="starred-cell-ordered"`).
  The caption's point ("Same cells, different odds") is that this cell grows from 1/43 to 1/2.
- What changed: both bars are slate cells at rest with thin dividers; the starred cell is cyan (logic 1, is_read = 1;
  was amber) in both rows, with its tick kept; the star labels are cyan text. Phone 344 x 202.
- Gate: PASS, 1 run. Commit 650e49815.

## figure@695 (now figure@1871, inside details): where c_opcode sends opcode

- Idea: a stacked bar of the dist weights, to scale.
- Focal part: none (waiver).
- What changed: the dist line is on the dark code screen; slices are indigo objects at rest (opcode is multi-bit; the
  old indigo, cyan and violet had no stated meaning); 8 to F are one indigo group outline split by thin rules (eight
  separate outlines 2.5 units apart measured 2.6:1 at 390); brace and labels moved down 5 units to clear the bar; the
  "4 … 7" hatch box keeps its dashed outline.
- Phone: the code line does not fit 344 units at 11 units, so the phone svg is 448 wide inside an `overflow-x-auto`
  wrapper (horizontal scroll at 390).
- Gate: PASS after 4 runs (run 1 failed G5 on the code-screen border and the "8 … F" label). Commits 6fc1d0009 and 5bda90072 (group outline).

## figure@741 (now figure@1997, inside details): the same dist with := 70

- Idea: the same bar with := on the range, to scale.
- Focal part: none (waiver).
- What changed: same drawing as figure@695 with this figure's widths; phone left edge moved in so "4.2%" clears the
  panel edge. Phone uses the same scroll wrapper.
- Gate: PASS after 3 runs (run 2 failed G5 on the sliver outlines at 390, fixed by the group outline). Commit 5bda90072.

## figure@821 (now figure@2157): the priority ladder for soft constraints

- Idea: the higher rung wins a conflict; hard is never dropped.
- Focal part: the hard rung (solid 2.5 px `fig-generic` outline, `data-fig-focus="hard-rung"`). The lesson says a
  hard constraint beats every soft one.
- What changed: rungs are quiet objects; the hard rung stays solid and the soft rungs stay dashed (the desc says
  so); violet and amber are gone (violet means design, amber testbench). Rails and the arrow are kept. Footer moved
  down 6 units to clear the rails. Phone 344 x 255.
- Gate: PASS, 1 run. Commit 9d4f9fbd2.

## figure@893 (now figure@2290, inside details): what the kept soft default leaves legal

- Idea: the kept soft default removes the only secure cell; scoping it lets that cell survive.
- Focal part: the surviving secure cell (1, 01) on the right (emerald, 2.5 px, `data-fig-focus="secure-cell"`).
  The caption says "the secure cell survives".
- What changed: legal cells emerald with ✓ (were cyan); taped cells neutral tape with a dashed outline (were amber);
  crossed cells neutral with ✕; the legend swatch is the same tape. Phone stacks the two grids (344 x 394).
- Gate: PASS, 1 run. Commit 4750f20e3.

## figure@972 (now figure@2471): how a name inside randomize() with binds

- Idea: three lookups, searched in order: the object's class, then the caller.
- Focal part: none (waiver: three rows of equal weight).
- What changed: the box where the name is found is emerald (✓; was cyan); the searched-but-missed box is a quiet
  object with a solid outline; not-searched and skipped boxes stay dashed. Row arrows moved 2 units left to clear the
  boxes. Phone puts each name and its arrow on a line above its two boxes (344 x 285).
- Gate: PASS after 2 runs (the second after the arrow move). Commit 089931f41.

## svg@1414 (now svg@2988, recap picture): the stencil map again, with this page's numbers

- Idea: the Quick Take map again with this page's numbers.
- Focal part: none (waiver).
- What changed: same parts as figure@21 (emerald, neutral, cyan dart and call-4 card, neutral dots, hatch and tape,
  rose dashed footer); amber gone. All text 11.5 units, so the viewBox grew from 300 x 258 to 330 x 270. It stays one
  composition (recap picture, max-width 360).
- Gate: PASS, 1 run. Commit 2c79928d7.

## figure@1686 (now figure@3315, inside details): the kata's size trap

- Idea: without ordering, size follows the address count (4/7, 2/7, 1/7); with solve…before, 1/3 each.
- Focal part: the size 0 share in the top row (indigo, 2.5 px, `data-fig-focus="size0-share"`); the lesson calls
  it the trap.
- What changed: slices are indigo objects (size is multi-bit; the old cyan shades had no stated meaning). Phone
  344 x 166.
- Gate: PASS after 2 runs (the second after the phone composition was narrowed from 448 to 344 with no scroll). Commit 21f623281.

## Heights

Desktop viewBoxes are unchanged except for the two recap pictures (svg@405: 175 to 178 tall; svg@1414: 300 x 258 to
330 x 270, so the text could reach 11.5 units). Each panel adds a title strip above the drawing. At 390 every figure is
taller than before, because the base text was 8.5 to 10.5 units (under 11 px at 390): figure@21 phone 786 units,
deck 746, secure 394, lookup 285, ladder 255, the rest 142 to 232.

## Decisions a reviewer may overturn

- Amber removed throughout (tape, dart, highlighted cards, starred cell, soft rungs, recap focal stroke): amber means
  testbench and Z.
- Emerald for legal or found; cyan for the value a call picks or returns; indigo for opcode and size values; neutral
  for the closed cells, the dots, the hatch and the tape.
- An arrowhead was added on the deck's repeat arc (figure@465).
- Closed cells now have an outline; strikes are broken around the glyph they cross.
- figure@695 and figure@741: the eight 8-to-F slivers are one outlined group split by thin rules, not eight outlines.
- figure@695 and figure@741 phone compositions scroll sideways at 390 (448 units wide), because the mono dist line
  cannot fit at 11 px.
- figure@821: the hard rung is the focal part and is neutral (not violet).

## Unresolved

- None found by the gates. The two scrolling phone compositions (figure@695, figure@741) are the only figures a
  learner must scroll at 390.

## Review fixes

Three faults from the independent review, fixed in the lesson file only. Fresh AFTER captures (390 and 1440, both
themes) are in test-results/design-previews/batch-10/T2_Intermediate--I-SV-2A_Constrained_Randomization_Fundamentals--index/review-fixes/.

1. figure@1853 and figure@1981 (the two dist stacked bars), phone composition at 390: the code line was cut at
   "[4'h8:4" inside a 448-unit drawing that scrolled sideways. The phone composition is now 348 units wide and
   fills the column (no scroll box, no tabIndex). The code screen holds the dist line on two lines at 11 units:
   "opcode dist { 4'h0 := 10, [4'h1:4'h3] :/ 70, " and, indented, "[4'h8:4'hF] :/ 20 }" (one `<text>` with two
   `<tspan>`s; the joined words are the same string). Everything under the code screen moved down 16 units.
   Outer height change: the phone drawing went from 448 x 168 to 348 x 184 units (about 168 px to 184 px tall at
   390), because the full line at 11 px needs two lines. Desktop compositions unchanged.
   Gate: G2 fails on composition 2, words[0], because the code literal is now two strings. The rendered
   `<text>` content is unchanged. This needs a reviewer G2 exception of the kind recorded in review RC.1
   (element "composition 2: words[0]", values "opcode dist { 4'h0 := 10, [4'h1:4'h3] :/ 70, " and
   "opcode dist { 4'h0 := 10, [4'h1:4'h3] := 70, "). I may not edit the exceptions file.
2. figure@1153 (randc deck, both compositions), figure@21 panel 2 (both compositions) and svg@2974 (recap):
   the dealt-card strike is one continuous diagonal slash through the card and its digit again, as in BEFORE
   (21 strikes, each a `fig-solid` rect with `data-fig-strike`). I also tried a slash broken around the digit with
   longer arms; at 1440 it still read as corner ticks, so I dropped it.
   Gate: G5 fails on the struck digits only (0, 1, 2, 3; about 1.01:1), because G5 measures a glyph's pixels
   against what is behind them and the strike is behind them. G12 already exempts `data-fig-strike`. G5 does not.
   This needs a reviewer G5 exception or a G5 change that treats a declared strike like G12 does. Otherwise the
   strike has to stay broken, which is the fault the review raised.
3. Same as 1 (the words lens): the words are visible at first paint, and there is no unnamed focusable scroll box.

## Closing stage

The lead's rulings L1 to L8 applied; ids are the ids after the closing edits. Lesson commit 7791d9062. Fresh
captures (390 and 1440, both themes, one sheet per figure) are in
test-results/design-previews/batch-10/T2_Intermediate--I-SV-2A_Constrained_Randomization_Fundamentals--index/close/.
I looked at each sheet beside the batch's sheet in after/ (the after/ sheets carry the ids from before the line
shift: figure@852, figure@1159, figure@1871, figure@1997, figure@2157, svg@2988).

1. Recap picture svg@2973 (was svg@2974): the opening `<svg>` tag and its block were indented two spaces against the
   base. I removed two leading spaces from each of its 137 lines, so it starts at column 0 as at the base. No word
   changed. The full lesson gate's G2 now passes (finding 26 closed).
2. figure@846 (reversed range), phone composition: the dashed rose outline sat under 4 units from the text above and
   below it. Everything from the first well down moved 2 units and everything from the second row's code line down
   moved 4 units (viewBox 332 x 142 to 332 x 146). The outline's outer edge is now about 5 units from the ink of
   "→ empty: no legal len" above it and from "len inside {[16:8], 20}" below it. The outline still sits 1.75 units
   inside the well edge, as before.
3. figure@2143 (priority ladder), ruling L7: the title strip is removed; the svg `<title>` and the in-drawing heading
   stay. While gating it, G5 failed at 390 on the rotated "higher priority" label (1.51:1 dark, 1.88:1 light), because
   the phone arrow line at x = 18 ran through the label's descenders. I moved the arrow to x = 22 and the label from
   x = 15 to x = 14, so the label keeps about 5 units clear of the arrow. The rerun passed (G5 min 8.74:1).
4. figure@21 (stencil map) and figure@1153 (randc deck), phone compositions, redrawn so the drawings use the well's
   width and the notes follow without a gap. Scripts: tools/batch-10/isv2a/close/close21.py and closedeck.py in the
   project memory folder; each replaces only the phone svg, and both check the text strings against the base in order.
   - figure@21: grid cells 17 to 26 units; the legend and then the note sit beside the grid instead of under it
     (randc panel: cards 24 x 32 to 26 x 36, "one deck per object" and the note beside the cards). viewBox 332 x 786
     to 332 x 694. Height at 390 (figure with caption, CSS px): 1136 to 1040. The 1440 composition is unchanged.
   - figure@1153: panel 1 sets objects a and b side by side with "call 4: only 1" under each row; panel 2 spreads
     the five cards over the width; panel 3 puts "one shared deck" beside a larger deck; panel 4 spreads the three
     items over the width; each note follows its drawing directly. viewBox 332 x 746 to 332 x 646. Height at 390:
     994 to 890. The 1440 composition is unchanged.
   - Both keep the full diagonal strike on every dealt card (one `fig-solid` rect with `data-fig-strike` each, L8)
     and the deck keeps the arrowhead on the repeat arc (L2).
   - The least height is bounded by the eight 15-unit lines of legend and note beside each grid (11.5 units, so
     about 11.8 px at 390); a shorter phone drawing would need the notes re-wrapped, which G2 forbids.
5. figure@1853 and figure@1981 (dist bars), desktop composition: the panel cap went from 458 to 500 px, as in I-SV-4A.
   Measured in the browser at 1280: the drawing is 482 px wide and the code line renders at 11.65 px (was 10.63).
   The phone compositions are unchanged.
6. Evidence: fresh captures of figure@21, figure@846, figure@1153, figure@1853, figure@1981, figure@2143 and
   svg@2973 are in close/ (figure@2143 recaptured after the arrow fix). I deleted after/sheet--figure@2041.png, a
   stale capture of the second dist bar from before the line shift. I kept the other after/ sheets: they show
   figures that still exist, under the ids they had when the batch captured them.

What I looked at: every close/ sheet at 390 and 1440 in both themes, and the 390 single captures of figure@21 (light),
figure@1153 (dark), figure@846 (dark) and figure@2143 (dark). Text holds 11 px at 390 (G6), and I saw no label
touching a border or another label.

Gate runs (all after the last edit to each figure; --only runs from an unmodified file):

| run | result |
| --- | --- |
| --only figure@21 | PASS, every required gate (G5 texts min 6.66:1, marks min 3.80:1) |
| --only figure@846 | PASS, every required gate (G17 16 views, 0 findings) |
| --only figure@1153 | PASS, every required gate (G5 texts min 9.11:1) |
| --only figure@1853 | PASS, every required gate (KNOWN G2 reviewer exception, composition 2 words[0]) |
| --only figure@1981 | PASS, every required gate (KNOWN G2 reviewer exception, composition 2 words[0]) |
| --only figure@2143 | first run FAIL G5 (min 1.51:1, "higher priority" at 390); after the arrow fix PASS, every required gate |
| --only svg@2973 | PASS, every required gate (G5 texts min 6.57:1) |
| full lesson | FAIL 2 of 17: G1 and G14; G2 to G13 and G15 to G17 PASS (G2 0 differences, prose identical) |

Full lesson failures:
- G1 "2 old": ConstraintSolverVisualizer @1029 is another lane's interactive that this batch did not touch (record
  and leave). The priority ladder @2143 is reported old because G1 counts a panel as the new look only when it has a
  title strip (scripts/figure-gates/browser.cjs, `styled` needs `el.titleStrip`), and ruling L7 removed the strip.
  This needs a G1 reviewer exception for that figure (value "old") or a G1 change for strip-less panels; only the gate
  job may write either. Not waived by me.
- G14, 10 findings, all on interactives this batch did not touch (another lane): ConstraintSolverHeatmapVisualizer
  @1039, @2110, @2237, @2604 and ConstraintSolverExplorer @2840 at 1440, both themes (first drawing pixels under the
  5.5% floor). Record and leave.

Prose check: I compared the base file and HEAD after replacing every `<figure>…</figure>` and every `<svg>…</svg>`
(the two recap pictures inside VisualRecap) with a placeholder; the two texts are identical, so
git diff 626921f0eb5c37f267c466742e5dfaf70d144387..HEAD changes only lines inside the batch's figures. The full
gate's G2 agrees (0 differences).
