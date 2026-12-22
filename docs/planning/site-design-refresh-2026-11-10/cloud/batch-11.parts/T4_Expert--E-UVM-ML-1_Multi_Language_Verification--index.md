## E-UVM-ML-1_Multi_Language_Verification (index)

This lesson has two hand-drawn figures in this batch. Both sit inside a closed `<details>` block. Gate base 83974b99d. Captures are in `test-results/design-previews/batch-11/T4_Expert--E-UVM-ML-1_Multi_Language_Verification--index/` (before and after, 390 and 1440, both themes, with before|after compare sheets). Both figures have a focal part, so no waiver line was needed and no report file was written.

### Figures (page order)

1. figure@246 (still figure@246; nothing above it changed), "Client A waits after every call; client B makes three calls and waits once".
   - Idea: both clients end at 30 ns, but A lets simulation time advance three times and B only once. The text calls this temporal decoupling: "B let simulation time advance once instead of three times".
   - Focal part: client B's single bar, "one wait of 30 ns". The paragraph's point is B's one wait.
   - What changed:
     - The figure is in a `glass-liquid fig-panel`, capped at 500 px. The title strip shows the `<title>` text. There was no visible title before, so no sr-only copy was needed.
     - The wait bars are neutral glass plates. Each row is one card base with the `fig-grad-quiet` gradient, a lit rim and a shadow. Client A's three bars keep their own 1.5 px `stroke-fig-generic` outlines and still meet at 10 and 20 ns. A wait is a time span, which is a concept and has no role, so the bars are neutral.
     - B's bar is the focal part. It has a 2.5 px `stroke-tier-current` outline (the tier's focal mark, which carries its own label), a raised shadow (offset 7), the one glow and `data-fig-focus="one-wait"`. Its label "one wait of 30 ns" is now weight 600. The pattern (quiet body with a tier outline) is the one used for B-AXI-1's recap focal part.
     - The call dots are solid strong-neutral dots (r 4.5, was 4) with a card-coloured ring, so they read on top of the bar edges.
     - The axis and its ticks are `stroke-fig-generic` at 1.5 px (were currentColor at 1 px).
     - Text sizes went from 10 and 11 units to 12, and to 12.5 for the two row headings. The viewBox is unchanged (0 0 340 152), and so are all positions apart from the bar labels' baselines (37.2 and 89.2, centred in the 22-unit bars) and "3 calls" (x 51, was 50).
   - H3: every mark of the old figure is still there: four call dots, three abutting A bars, one B bar, the axis with four ticks, and every label in the same order.
   - H1: at 390 and 1440 in both themes, the closest pair is the B call dot and "3 calls", about 6 px apart at 390. Every label is inside its bar with more than 4 px clear.
   - Gate (`--only figure@246`, one unmodified run after the last edit): "PASS — every required gate passed". G2 0 differences; G5 48 texts (min 11.57:1), 52 marks (min 6.20:1), 0 below floor; G6 0 phone text samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings.
   - Attempts: 1 capture round, 1 gate run.
   - Commit: e6a82365e.

2. figure@931 (now figure@950; figure 1 added 19 lines), "The opcode byte ends up in addr[2] after memcpy on a little-endian host".
   - Idea: the byte 0x5A goes from the most significant position of the SV vector to host byte 3 and then into `addr[2]`, so `opcode` gets 0x34.
   - Focal part: the 5A box in the C struct row (`addr[2]`). The title and the caption say where the opcode byte "ends up": "memcpy puts ... 0x5A into addr[2]".
   - What changed:
     - The figure is in a `glass-liquid fig-panel`, capped at 500 px, with the `<title>` text in the title strip.
     - The caption says "Follow the shaded box", so the three 5A boxes are still the only shaded ones. They are now cyan bodies (followed or selected; see the decisions below). The SV and host-memory copies are at rest (`fig-grad-rest`, 1.5 px cyan outline). The `addr[2]` copy is at full strength, with a 2.5 px outline, a raised shadow (offset 7), the one glow and `data-fig-focus="opcode-in-addr2"`.
     - The other byte boxes are unshaded card plates with a 1.5 px `stroke-fig-generic` outline, a lit rim and a shadow. They have no body gradient, so "shaded" still points only at 5A.
     - The `opcode ✕` box (34) has a 1.5 px rose outline (mismatch, with the ✕ in its label as the non-colour cue) and no fill.
     - Boxes are 40 units tall (were 38), so the 12-unit sublabels stay 4 px or more above the bottom edge. Value baselines moved up 1 unit. The row headings moved up 1 unit (77 and 141), which centres them between the rows. The viewBox is unchanged (0 0 340 204).
     - Text sizes: sublabels went from 10 to 12 units, headings from 11 to 12.5. The 13-unit values are unchanged.
   - H3: the old figure had twelve boxes and no connectors. All twelve boxes are there, in the same places, with every label in the same order.
   - H1: at 390 in both themes, the headings are about 5 px from the boxes above and below. "addr 23:16" is about 6 px from its box's sides. No label touches a border.
   - Gate (`--only figure@950`, one unmodified run after the last edit): "PASS — every required gate passed". G2 0 differences; G5 108 texts (min 10.19:1), 48 marks (min 4.07:1), 0 below floor; G6 0 phone text samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings.
   - Attempts: 2 capture rounds (after the first, the headings sat about 4 px from the boxes below; they were moved up 1 unit), 1 gate run.
   - Commit: 8fd67270b.

### Heights

No viewBox changed, and neither figure has a separate phone composition. At 390 the 340-unit drawing is about 322 px wide, so the 12-unit text draws at about 11.4 px. The outer heights changed because of the panel and the title strip (which wraps to two lines at 390), and at 1440 because the width cap went from 560 to 500 px:
- figure@246: 390 from 332 x 236 to 332 x 312 px; 1440 from 774 x 298 to 774 x 351 px (the figure element; the drawing is narrower inside the panel).
- figure@950: 390 from 332 x 347 to 332 x 420 px; 1440 from 774 x 404 to 774 x 444 px.
No height changed in order to raise text above 11 px. The only geometry change was the byte boxes (38 to 40 units), which made room for the larger sublabels inside the same viewBox.

### Decisions a reviewer may overturn

- figure@246: the focal part is B's single wait. Another reading is "no focal part: the caption keys dots and bars across two equal rows". Taking that reading means dropping the glow and the tier outline and adding a waiver line.
- figure@246: the focal bar uses the tier colour (amber in tier 4) as an outline only, on a neutral body. Amber also means testbench. Client B is bench code, but client A is too and is drawn neutral, so the amber means focus here, not role.
- figure@950: the followed byte is cyan ("active": the byte the caption asks the reader to follow). Indigo (multi-bit value) was rejected because every byte in the figure is a multi-bit value. If cyan reads as logic 1 here, a tier outline on neutral bodies is the alternative, with no word changing.
- figure@950: the `opcode ✕` box got a rose outline (mismatch). Before, it was neutral.

### Unresolved

- The full-lesson gate (with G1) was not run, because the order asked for `--only` runs. The lesson's other visuals (kit figures, `DPIBoundaryInspector`) belong to other lanes and were not touched.
- In figure@246 the drawing leaves about 25 units of empty stage at the right of the 340-unit viewBox (the old figure's composition). It was kept because the method keeps the viewBox.

### Closing stage

Rulings R11 and R3 (lead's review). Lesson commit 31f9689f9. No word, number, title, desc, caption or aria value changed; outside the two `<figure>` blocks the file is byte-identical to the gate base (checked by removing every `<figure>…</figure>` block from the base and the current file and comparing the rest: identical; the lesson has two `<figure>` blocks at base and now, both this batch's).

- figure@950, R11 (the shaded box). The two resting 5A boxes used the 40% (`fig-grad-rest`) gradient and read as nearly plain (1.05 to 1.08:1). Now all three 5A boxes carry the same shade: a `fill-fig-cyan-body/60` rect over the card, under the full-strength cyan gradient (`eumlx-lane-focal`). The unused `eumlx-lane-rest` gradient was removed (one line less inside the figure; `figure-capture.cjs --list` after the last edit still gives the later visuals the ids the closing gate run used: `DPIBoundaryInspector@1049`, `InterviewQuestionPlayground@1088`, `@1099`, `@1111`, `ArchitectureDiagram@1131`, `@1300`; the lesson has no waiver report). The focal addr[2] box keeps its 2.5 outline and glow. Measured on the 1440 captures (pixel colour inside each box, left of the text, top, middle and bottom), against the plain box beside it: light 1.51 to 1.55:1, dark 1.33 to 1.47:1, the same for the focal box (light 1.52 to 1.54:1, dark 1.38 to 1.45:1). Text on the shade: G5 min 9.56:1 for the figure. The figure's lowest mark is now 3.09:1 (was 4.07:1): the cyan outline against the stronger shade, above the 3:1 floor.
- figure@246, R11 (scale). The bars, dots, ticks and time axis now run from x=40 to x=328 of the 340-unit viewBox (10 ns = 96 units, was 90); the "wait 10 ns" labels, "one wait of 30 ns" (x 200) and "simulation time (ns)" (x 184) moved with them. Every word and tick value is unchanged. 12 units remain at the right for the focal bar's glow.
- figure@246, R3 (width cap). The panel's cap went back to its base value, 560 (was 500). At 1440 the title strip is now one line (before: "once" alone on a second line). At 390 nothing changes: the drawing is about 322 px wide, so the 12-unit text draws at about 11.4 px (G6: 0 samples under 11 px).

Looked at: `test-results/design-previews/batch-11/T4_Expert--E-UVM-ML-1_Multi_Language_Verification--index/close/sheet--figure@246.png` and `sheet--figure@950.png` (390 and 1440, both themes) beside the sheets in `after/`. In figure@950 the three 5A boxes read as one shaded set in both themes, the focal box stands out by its outline and glow, and the rose `opcode ✕` box stays unshaded. In figure@246 the bars fill the stage to its right inset at 1440 and at 390, the strip is one line at 1440, and no label touches a border. Left as it was: figure@950's strip still wraps "host" alone at 1440 (cap 500, not named in R3).

Gates (base 83974b99d, port 3211, unmodified runs after the last edit):
- `--only figure@246`: "PASS — every required gate passed". G2 0 differences; G5 48 texts (min 11.57:1), 52 marks (min 6.20:1), 0 below floor; G6 0 phone text samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings.
- `--only figure@950`: "PASS — every required gate passed". G2 0 differences; G5 108 texts (min 9.56:1), 48 marks (min 3.09:1), 0 below floor; G6 0; G7 0; G11 to G17 0 findings.
- Full lesson: "FAIL — 5 of 17 gates failed". Line per gate:
  - G1 FAIL: 20 source instances, 20 rendered; 1 old — `UvmPhasingDiagram @486` (an interactive this batch did not touch; it was redrawn by batch 8, which this branch's base predates). Both batch figures read new.
  - G2 PASS (20 instances, 0 differences). G3 PASS. G4 PASS (0 errors, 0 warnings).
  - G5 FAIL: 630 texts (min 5.02:1), 186 marks (min 1.20:1), 24 below floor: all 24 in `UvmPhasingDiagram@486` (another lane's visual).
  - G6 FAIL: 18 phone text samples under 11 px, all in `UvmPhasingDiagram@486`; recap pictures at 1280: 9 texts under 11 px (min 8.10 px) in `ArchitectureDiagram@1131` "The Make It Work seam" (a kit figure this batch did not touch; the new 1280 recap check).
  - G7 PASS. G8 PASS. G9 PASS (tsc 0, Vitest 0, ESLint 0/0). G10 PASS. G11 PASS (0 findings).
  - G12 FAIL: 20 findings, all `UvmPhasingDiagram@486`.
  - G13 PASS. G14 FAIL: 4 findings, all `UvmPhasingDiagram@486`. G15, G16, G17 PASS.
  No failure is in a figure of this batch. Recorded and left.
