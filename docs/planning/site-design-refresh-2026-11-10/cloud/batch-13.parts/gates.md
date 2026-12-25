# Batch 13, job gates (H12)

Files: `scripts/figure-gates.cjs`, `scripts/figure-gates/{audit,browser,source}.cjs`,
`tests/scripts/figure-gates.test.ts` (92 tests, 12 new). No exception entry and no base file was changed.

## (a) G14 under S19

- The base files held, per captured drawing, `partKinds`, `kitOnly`, `parts` and `state`, but no look.
  `--capture-base` now also writes `look`, the word G1 reads (`new look`, `old`, `kit-drawn, not redesigned`).
- Where the base says `new look`, the 5.5% floor raises nothing, and the G14 line ends "pixel floor not applied to N
  visuals already in the new look at the base". Without the field, or with another look, the floor stays. A missing
  capture stays a finding whatever look is recorded.
- **The base files of this batch (`4fe22bf15d47`) have no look, so the lead's runs on them still print the floor
  findings (S19 by hand).** Capturing a base again adds the look when its words and pictures are the same as before;
  otherwise the tool stops and keeps the old file.
- Checked on B-AXI-2 `figure@594`, unchanged in this batch, with a scratch base taken from the dev server: with the
  look PASS ("not applied to 1 visual"); the same base without the look FAIL (0.00%). The capture command itself was
  not run, because it writes into `reports/`; the function it calls was.

## (b) G6 on recap pictures in the narrowest two-column cell

- In the 1280 light view the gate finds, for each measured recap picture, the viewport below 1280 (479 to 1279) where
  its cell is narrowest with two columns, measures there and sets the viewport back. This runs after everything else
  measured at 1280, so no other reading follows a resize; only the page-overflow scroll comes after it.
- A finding there carries that viewport as its width (for example 686), so an exception must name that width.
- advanced-constraints `svg@1055`: 1280 min 11.31 px; narrowest cell min 11.27 px at viewport 686 (cell 318.0 px).
- Control, the same lesson on the live site (the base, 280 px minimum): 1280 min 11.02 px, 0 under; narrowest cell
  min 9.48 px, 13 of 13 under 11 px, at viewport 594 (cell 280.0 px). The 1280 view alone passed it.

## (c) G1 through a bare wrapper

- The frame lookup also steps through an element with no class, no style attribute and exactly one element child.
- On the page, both themes at 1440: `AxiMemoryMathVisualizer@143` (B-AXI-2) and `AxiDeadlockSimulator@863` (B-AMBA-2)
  read new look. `AxiChannelHandshakeVisualizer@539` (B-AMBA-2) now has its panel and reads "kit-drawn, not
  redesigned", because its only drawing is the kit's; G1 does not count that as old.

## (d) Words moved into an aria-hidden svg

- No test covered it, and the gate did pass it: only the words and their order were compared. A test alone would have
  failed, so `source.cjs` was changed too: G2 now also compares which words lie in an aria-hidden svg, both in a
  figure whose svgs are all hidden and beside an announced drawing.
- Source-level G2 of all 112 lessons as they stand against four bases (checkpoints 40, 50 and 55, and `4fe22bf15`): the
  new comparison raises nothing, and every lesson passes against itself.

## Gate lines (`--only`, base 4fe22bf15d47)

| Visual | Result |
|---|---|
| advanced-constraints `svg@1055` | 10 of 11 pass; G14 pixel floor, dark 5.21%, light 4.86%: S19, as in the recap job |
| B-AXI-2 `AxiMemoryMathVisualizer@143` | PASS, 11 of 11; two G14 review notes "No drawing isolated" (S1) |
| B-AXI-2 `figure@594` | 10 of 11 pass; G14 pixel floor 0.00%: S19 |

`mutation-proofs.cjs`: the clean figure passes and all nine mutations fail, as they should. tsc and eslint are clean.

## Documents

The G6 row of `CODEX-TASK-2026-11-19.md`, the G14 row of `CODEX-TASK-2-2026-11-20.md` and the gate follow-ups item of
`docs/curriculum-quality/workflows/RESTART.md`. Dated records (batch-11, batch-12) were left as written.
