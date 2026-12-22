# B-AXI-1_AXI_Channel_Architecture (index.mdx)

Route `/curriculum/T3_Advanced/B-AXI-1_AXI_Channel_Architecture/index`. Gate base 83974b99d. Two hand-drawn figures.
No word, aria-label or reading order changed (G2: 0 differences on both). Neither figure had a `<title>`, so neither
has a title strip and no sr-only copies were needed.

**Found on this page, not fixed here (see Unresolved):** the lesson's three `ProtocolWaveform` (WaveDrom) figures put
WaveDrom's skin CSS in a page-wide `<style>` whose first rule is a bare `text { font-size: 11pt; font-weight: normal;
fill-opacity: 1; font-family: Helvetica }`. It beats every presentation attribute, so on this page every hand-drawn
svg text was drawn at 14.67 user units in Helvetica, normal weight, full opacity, whatever the figure said (found
with Chrome's matched styles on the 390 page). Both redrawn svgs carry
`[&_text]:[font-family:inherit] [&_text]:[font-size:inherit] [&_text]:[font-weight:inherit] [&_text]:[fill-opacity:inherit]`
(the override B-AHB-1 already uses), and the few texts that are bold or at 0.85 set it in an inline `style`. So the
figures now draw in the site font at their own sizes. The BEFORE captures show the leaked Helvetica.

## Figures (page order)

1. svg@388 (id unchanged), the recap picture of "The handshake and its three dependencies" (aria-label "AW handshake
   and WLAST handshake both lead to BVALID; ...").
   - Idea: only three things wait across channels. BVALID waits for both the AW and the WLAST handshakes, RVALID waits
     for the AR handshake, and no arrow joins AW and W.
   - Focal: the "then BVALID may rise" plate (`data-fig-focus="bvalid-after-both"`), where the two arrows meet. The
     card's mistake line says a slave that answers on WLAST alone breaks AXI4. It is a neutral glass plate with a
     2.5 px outline in the tier colour, a tier glow ring and its text at 600. It is the only raised part.
   - Changed: the three handshake plates and the RVALID plate are neutral glass plates (card base, quiet gradient,
     rim, shadow). The old "then ... may rise" texts were loose; each now sits in a plate. The handshake boxes were
     cyan (AW, WLAST) and violet (AR) literal tints. No caption or text gives those hues a meaning, and violet means
     design and cyan means logic 1 or active, so they are neutral now. The three dashed arrows and their
     arrowheads are kept, in the strong neutral at 0.8, 1.5 px: two converge on BVALID and one runs from AR to
     RVALID. The old arrows crossed the text "handshake" in the WLAST box. They now start at the plates' right edge.
     The layout is the old one: two plates stacked on the left, converging right, with the read row under them.
     Text is 13 units (11.41 px at 390, 12.96 px at 1440). Width cap 405 px kept. No `data-recap-picture` (the old
     figure had none).
   - Gate (`--only svg@388`), last run after the last edit: "PASS — every required gate passed" (G2 0 differences;
     G5 24 texts min 10.70:1, 32 marks min 6.46:1; G6 0 under 11 px; G7, G11 to G17 0 findings).
   - Attempts: 3 capture rounds. Round 1 (12 units, 340 wide, rows stacked) was drawn while the leaked Helvetica
     rule still applied. Round 2 drew 13 units in a 340 × 136 box, 13 px taller than the old one. Round 3 went back to
     360 × 130 to keep the old height. 2 gate runs (after rounds 2 and 3), both PASS.
   - Commits: c58879b3c, then 2498d6460 (back to the old outer height).
2. figure@1293 (now figure@1321, because the recap above it gained 28 source lines), "AXI channels at a glance" (the
   recall card under Practice & Reinforce).
   - Idea: five one-way channels between master and slave (AW, W and AR out, B and R back), with the handshake and
     dependency rules under them.
   - Focal: none. Waiver line in `reports/B-AXI-1_AXI_Channel_Architecture.md`: "figure@1321 — no focal part: a recall
     card ...". The caption reads the channels and the rules as equals.
   - Changed: the bordered `<figure>` (rounded border, p-3) is now a `glass-liquid fig-panel` capped at 460 px, with a
     `fig-stage` and the caption under the panel. Master and Slave are neutral glass header plates over the two
     ends. Each channel name is on a small neutral glass chip at the master end. The five channel lines are indigo
     (data flow) with a trace band. Their arrowheads are solid indigo triangles (they were `<marker>`s in
     currentColor), and B and R still point back to the master. The descriptions sit above their lines as before.
     The three write channels and the two read channels each sit in a recessed well. The old divider line at 0.3
     became the top of a third well that holds the eight rule lines. One composition serves every width. Text is
     13 units (11.9 px at 390, about 15 px in the 460 px panel; the old 11-unit attributes would have been 9.6 px at
     390 without the leak). viewBox 380 × 352 became 380 × 399.
   - Gate (`--only figure@1321`), last run after the last edit: "PASS — every required gate passed" (G2 0
     differences; G5 84 texts min 9.17:1, 64 marks min 3.96:1; G6 0 under 11 px; G7, G11 to G16 0 findings; G17 0
     views, nothing to check). Run 1 failed G5: `fig-solid fill-fig-indigo` sat on the `<g>` that holds the five
     heads, and the gate sampled the group's whole box (1.00:1). Fixed by putting the class on each polygon.
   - Attempts: 6 capture rounds, one of them wasted: a generator error left the figure unchanged for round 3.
     Round 1 had a separate phone composition, sized with the leaked font. Descriptions
     lay on the channel chips, and one rule line was cut off at the right. After the font override, one composition
     fits. Later rounds moved the chips off the well border, put back the 4 px stage padding at 390, and tightened
     the rows. 3 gate runs: FAIL, PASS, PASS.
   - Commits: 15bfb756a (with the report waiver), then 44a8251e9 (tighter rows). The class move on the arrowheads
     came after the round-5 capture and before round 6. Round 6 is the final capture and shows it.

## Heights

Outer CSS px, before → after (from the capture records):

| Figure | 390 | 1440 |
|---|---|---|
| svg@388 | 316 × 114 → 316 × 114 | 359 × 130 → 359 × 130 |
| figure@1293 → figure@1321 | 358 × 422 → 358 × 463 | 800 × 509 → 800 × 530 |

figure@1321 is 41 px taller at 390 and 21 px taller at 1440. It now draws at its own sizes: 13 units in the site
font, which is 11.9 px at 390. With the old 11-unit sizes the text would be 9.6 px. The leaked rule hid that, and
the old figure measured 12.8 px only because of it. The extra height also holds the wells and the plate padding
(label clearance, H1). The recap card's height did not change.

## Decisions a reviewer may overturn

- Focal part of svg@388: the BVALID plate. The card's rule lists three equal dependencies, so "no focal part" is a
  fair reading too. I took the join because the card's mistake line is about it.
- The cyan and violet of the recap's handshake boxes (write and read) were dropped as hues with no stated meaning.
- The channel lines in figure@1321 are all indigo (data flow), with one colour for both directions. Direction is
  carried by the arrowheads, as before.
- The write and read wells in figure@1321 add a grouping (AW, W, B and AR, R) that the old drawing showed only by
  row order. They carry no words.
- No title strip on figure@1321: it has no `<title>`. The gate allows only strip text that is a base title, and
  "AXI channels at a glance" exists only in the aria-label and the caption.
- The font override classes on both svgs (see the top of this file).

## Unresolved

- The WaveDrom skin CSS leak (a bare `text {…}` rule from `ProtocolWaveform`) affects every other hand-drawn svg on
  this page and on any page with a `ProtocolWaveform`. It belongs to `src/components/mdx/ProtocolWaveform.tsx` or
  `WaveDromSurfaceStyle.tsx`, which this job may not edit. Until it is scoped, every hand-drawn figure on such a page
  needs the override classes.
- No full lesson gate was run, only the two `--only` runs. G1 is not checked by `--only`.
- Checked at 390 and 1440 only. At 768 the recap picture cell is narrower, so its text may be under 11 px there. G6
  checks 390 only, and the old figure had the same box.

## Closing stage

Commit c3e5de66e. One figure changed, `svg@388` (the recap picture). `figure@1321` was not changed.

- R1 (recap `svg@388`, the review's finding 1). I raised the text and did not mark the picture wide. Marking it wide
  stacks the card at 768 and 1280; the base card has two columns there, so raising the text keeps the card closer
  to its old layout. The text stays 13 units. The viewBox goes from 360 to 324 units wide and the cap from 405 to
  365 px (same largest text as before, 14.6 px). The plates are 140 and 146 units wide (were 148 and 164). The
  arrows are 21 units long (were 39) and end at y 28 and 38 so the two heads do not touch. No word, aria value or
  role changed.
  - Rendered text, light (computed font size x CTM scale; viewBox width 324): 390: 12.68 px (svg 316 px);
    768: 12.80 px (svg 319 px); 1280: 11.19 px (svg 279 px); 1440: 14.40 px (svg 359 px). Before: 11.41, 11.52,
    10.08 and 12.96 px.
  - Margins: outlines start at x 5 and y 5 (1.5 stroke, outer edge 4.25 units from the edge). The focal BVALID
    plate ends at x 316 with a 2.5 stroke (outer edge 6.75 units from the right edge).
  - Whole recap card captured at 768 and 1280 in light (`close/recap-card--768-light.png`,
    `close/recap-card--1280-light.png`): two columns at both widths as at base, the picture fills its cell, and
    the card does not break.
- R14: the waiver ids of this lesson (`svg@388`, `figure@1321` in `reports/B-AXI-1_AXI_Channel_Architecture.md`)
  match `figure-capture.cjs --list` after the edit (the edit changed no line count). No line needed correcting.
- Prose: `git diff 83974b99d..HEAD` of the lesson, with every `<figure>…</figure>` and every `<svg>…</svg>` blanked
  on both sides, is identical (checked with a script that compares the rest exactly). This stage's commit is 33
  lines in and 33 out, all inside the recap svg.

What I looked at: `close/sheet--svg@388.png` (390 and 1440, both themes) beside `after/sheet--svg@388.png`, a zoom
of the arrowheads at 390 dark and 1440 light, and the two card captures. The plates are a little narrower and the
arrows shorter; the two arrows into the BVALID plate keep apart.

Gate (`--base 83974b99d`, `--url http://127.0.0.1:3211`):

- `--only 'svg@388'`, after the last edit: PASS, every required gate passed. G2 0 differences; G5 24 texts min
  10.70:1, 32 marks min 6.50:1; G6 "0 phone text samples under 11 px; recap pictures at 1280: 6 texts (min 11.19
  px), 0 under 11 px"; G7, G11 to G17 pass.
- Full lesson, after the last edit: FAIL, 3 of 17 gates failed. None is in a figure of this batch.
  - G1 FAIL: "2 old — AxiChannelHandshakeVisualizer @203, AxiChannelHandshakeVisualizer @367": another lane's
    interactive, not touched. Recorded and left.
  - G2 PASS (32 instances, 0 differences); G3 PASS; G4 PASS.
  - G5 FAIL: 32 below floor, all in `ProtocolWaveform` "Complete AXI write transaction" @487 (16) and "Complete AXI
    read transaction" @533 (16): WaveDrom paths and labels. Another lane's interactive; the WaveDrom text rule is
    left alone by R14.
  - G6 PASS: "0 phone text samples under 11 px; recap pictures at 1280: 6 texts (min 11.19 px), 0 under 11 px".
  - G7 PASS; G8 PASS; G9 PASS (tsc 0, Vitest 0 of 14 files, ESLint 0/0); G10 PASS; G11, G12, G13 PASS.
  - G14 FAIL: 6 findings, "first drawing pixels 0.00% changed" for `ProtocolWaveform` @178, @487 and @533 at 1440
    in both themes: another lane's interactive, not redrawn by this batch. Recorded and left.
  - G15, G16, G17 PASS.

## Closing review fixes

Commit b4aecce2f. One change: the recap `svg@388` carries `data-recap-picture="wide"`. Nothing else in the lesson
changed (one line, the attribute added; no word, aria value or role changed; line count unchanged, so the waiver
ids `svg@388` and `figure@1321` still match).

- The fault: the closing stage measured only 390, 768, 1280 and 1440. The recap grid goes to two columns at a
  viewport of about 600 px, where the picture is 243 px wide and its 13-unit text renders at 9.75 px. Reproduced
  before the fix (light, computed font size x CTM scale): 600: 9.75 px (svg 243 px), 640: 10.23, 680: 11.03.
- Raising the text was not possible: 11 px at 243 px needs 14.7 units at viewBox 324, and the plates and the
  bottom sentence do not fit at that size. So the picture is marked wide, as the component's comment asks.
- After, light, every 10 px from 390 to 1440: smallest text 12.68 px (at 390); no width under 12.68 px. Dark at
  390, 600, 768, 1280 and 1440: the same numbers.
- Layout change (recorded): with the wide mark the card stacks whenever a cell would be under 360 px. It now
  stacks from 390 to 760, at 1030 to 1040 and at 1280 to 1360, and has two columns at 770 to 1020, 1050 to 1270
  and 1370 to 1440. At 768 and 1280 the card is stacked, where it had two columns before this fix.
- Looked at: the whole recap card at 600, 768 and 1280 in light, 390 in both themes and 1440 in dark. The picture
  sits at its 365 px cap at the left of the stacked cell, the code screen and texts below are unchanged, and the
  card does not break.

Gate (`--base 83974b99d`, `--url http://127.0.0.1:3211`, `--only 'svg@388'`): PASS, every required gate passed
(G2 0 differences; G5 24 texts min 10.70:1, 32 marks min 6.50:1; G6 0 phone text samples under 11 px; G7, G11 to
G17 pass).
