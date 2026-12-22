## B-AMBA-2_Protocol_Intuition_and_Memory_Hooks (index)

Lesson `content/curriculum/T3_Advanced/B-AMBA-2_Protocol_Intuition_and_Memory_Hooks/index.mdx`, gate base 83974b99d.
Three figures: two hand-drawn drawings and one HTML picture (the four hooks card grid). All three are in the new
figure look. Each passed its own gate (`--only <id>`, "PASS — every required gate passed") on an unmodified run after
its last edit, and was captured at 390 and 1440 in both themes and looked at next to its BEFORE capture. Captures:
`test-results/design-previews/batch-11/T3_Advanced--B-AMBA-2_Protocol_Intuition_and_Memory_Hooks--index/` (before,
after, with `compare--<id>--<theme>.png`). Ideas, focal parts and the two waiver lines are in
`reports/B-AMBA-2_Protocol_Intuition_and_Memory_Hooks.md` (new file).

Common to the two drawings: a `glass-liquid fig-panel` capped at 500 px, a title strip that shows the figure's own
`<title>` (neither figure had a visible title outside the svg, so no sr-only copies were needed and no strip was
removed), the desktop viewBox unchanged, and a separate phone composition (`sm:hidden`, ids ending `-s`) with text at
11.5 to 12.5 units. Every word, title, description, caption and aria attribute is unchanged and in the same order (G2
passed on each). No literal colour class or hex paint was added (G7).

### Figures (page order)

1. figure@53 (now figure@53) "The two-stage bridge: one AHB pipeline cycle".
   - Idea: in one AHB cycle the next transfer's address phase (the gate) runs while the current transfer's data phase
     (the bay) runs; on the next edge both move up one stage.
   - Focal part: none. Waiver: the point is the overlap of two equal stages; the caption names the gate and the bay
     as equals and moves both trucks together.
   - Changed: the gate and the bay are lit cyan plates at rest (cyan = active: both stages are in use in this one
     cycle; see decisions). The decoder and multiplexor boxes are neutral glass and keep their dashed outline (the
     caption: "The dashed boxes are the two interconnect blocks"). The links from each stage to its block are solid
     neutral lines now (they were dashed; the dash belongs to the boxes, H2). The "next edge" arrow keeps its filled
     head, neutral. Phone composition 332 x 222: the gate over the bay, each with its block beside it, the "next
     edge" arrow pointing down between them, each stage heading inside its plate (text was 9.9 px at 390).
   - Gate: PASS after 2 runs. Run 1 failed G2 (the phone copy's ids were `amba2-bridge-s-title`; the gate wants the
     base ids with `-s` at the end); run 2 passed after the ids became `amba2-bridge-title-s` and `amba2-bridge-desc-s`
     (no visible change). One capture round. Commit 9676af8b3 (with the new report file).
2. figure@233 (now figure@285, inside the details "Check: the five channels drawn ...") "Who drives VALID and READY on
   the five AXI channels".
   - Idea: VALID and the payload travel from source to destination, READY travels back; on B and R the slave is the
     source.
   - Focal part: the BREADY arrow (`data-fig-focus="bready"`), the answer to the lesson's "Predict first" question
     just above ("On the write response channel B, who drives BREADY?"). It stays dashed (dashed = READY), in the tier
     colour, 2.5 px, with a glow and its label at weight 600.
   - Changed: master and slave are neutral glass columns. The five solid VALID-and-payload arrows are indigo lit traces
     (indigo = data flow) with indigo heads; the other four dashed READY arrows are neutral. Every arrow, its
     direction and its head is kept. Payload labels moved 2 units up and READY labels 2 units down, so each keeps 4 px
     from its line and band. Phone composition 320 x 330 (the figure sits in a `<details>`, so its stage is about
     322 px at 390; text was about 10.9 px at 390).
   - Gate: PASS, 1 run (G17 16 views, 0 findings). Two capture rounds: the focal arrowhead was too large at 2.5 px
     (marker sized from the stroke) and the BREADY label sat 3.75 px from the focal line; the marker was made smaller
     and the READY labels moved down. Commit 709a4f184.
3. figure@1119 (now figure@1225) the four hooks card grid (no title; aria-labels "Hook 1: the two-stage bridge (AHB)"
   to "Hook 4 ..."). HTML picture: it stays HTML, as F3B's card grid did in batch 10.
   - Idea: each hook with its real rule and the place its picture breaks.
   - Focal part: none. Waiver: the caption reads the four cards as equals.
   - Changed: a glass panel with no title strip (the figure has no title) and a stage; the four `section` cards are
     neutral glass objects at rest (quiet gradient, 1.5 px `fig-generic` border, lit rim, resting shadow), two by two
     from 640 px (before: auto-fit, three in a row and the fourth alone under them at 1440, with empty space beside it),
     stacked in the same order on a phone. The small uppercase labels went from `text-muted-foreground` to
     `text-foreground/80`, as in F3B. Elements (`section`, `p`, `strong`), words, aria-labels and the caption are
     unchanged; only `div` wrappers and classes were added or changed.
   - Gate: PASS, 1 run. G5 and G6 measured nothing ("0 texts", the gate does not sample the text of an HTML picture);
     G17 0 views. One capture round. Commit 6602ccf49.

### Heights

Outer height of the figure element with its caption, in CSS px, before -> after (from the captures, light theme):

| Figure | 390 | 1440 |
|---|---|---|
| figure@53 | 321 -> 400 | 378 -> 423 |
| figure@233 (now @285) | 430 -> 547 | 570 -> 567 |
| figure@1119 (now @1225) | 1177 -> 1187 | 757 -> 615 |

- At 390 both drawings had text under 11 px (9.9 and about 10.9 px); the phone compositions are what make them taller.
- figure@53 at 1440 grew by 45 px from the panel and its title strip; no text there was under 11 px. That is outside
  the letter of the height rule, and it is the same panel the other jobs of this batch and batch 10 used.
- The card grid is 10 px taller at 390 (panel padding) and 142 px shorter at 1440 (two by two instead of three and one).

### Decisions a reviewer may overturn

- figure@53: the two stage plates are cyan at rest, read as "active: both stages are in use in this cycle". The
  lesson's words support it ("While truck A unloads at the bay ..., truck B stands at the gate"), but no word names a
  colour; if read as decoration they can go neutral with no word change.
- figure@53: the links from stage to block became solid (they were dashed with the boxes).
- figure@233: the focal BREADY arrow is drawn in the tier colour, which in tier 3 is the violet that also means design.
  It is a labelled focal mark (allowed by section 14), but a reviewer may prefer it neutral and heavier.
- figure@233: VALID-and-payload arrows are indigo as data flow; the caption names them only as "Solid arrows".
- The decoder and multiplexor stay neutral: the lesson calls them interconnect blocks, not part of a design it builds.

### Unresolved

- G1 was not run (`--only` runs do not check it); no full lesson gate was run. The lesson's kit figures and
  interactives were not touched.
- G5, G6 and G17 do not measure the HTML picture (figure@1225); its contrast rests on the tokens (the same classes as
  F3B's cards, measured by hand there), not on the gate.

## Closing stage

No edit (R6: the cyan stage plates of `figure@53` are accepted).

- Full lesson gate (base 83974b99d), on the lesson as committed: "FAIL — 5 of 17 gates failed". G1 FAIL "29 source
  instances, 29 rendered; 2 old — AxiDeadlockSimulator @863, AxiChannelHandshakeVisualizer @539"; G5 FAIL (36 marks
  below floor, all in AxiDeadlockSimulator @863); G6 FAIL (24 phone text samples under 11 px, all in
  AxiDeadlockSimulator @863, smallest 8.33 px); G12 FAIL (32 findings, all in AxiDeadlockSimulator @863); G14 FAIL
  (3 findings, AxiDeadlockSimulator @863). G2, G3, G4, G7 to G11, G13, G15 to G17 PASS. Every failure is in an
  interactive component this batch did not touch (another lane's visual: batch 8 redrew both components after this
  branch's base). Recorded and left.
- R14: the one waiver id in `reports/B-AMBA-2_Protocol_Intuition_and_Memory_Hooks.md` (`figure@1225`) matches
  `figure-capture.cjs --list`.
- Prose: every changed line of `git diff 83974b99d..HEAD` for the lesson lies inside a `<figure>…</figure>` or
  `<svg>…</svg>` block on its own side (checked with a script that walks the diff hunks: 13 hunks, 0 lines outside).
