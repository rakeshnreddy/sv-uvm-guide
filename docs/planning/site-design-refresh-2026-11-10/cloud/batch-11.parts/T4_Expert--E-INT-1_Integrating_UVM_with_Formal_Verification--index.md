## E-INT-1_Integrating_UVM_with_Formal_Verification (index)

This lesson has one figure, the recap picture in the "One library, two engines, two loops" card. Gate base 83974b99d. Captures are in `test-results/design-previews/batch-11/T4_Expert--E-INT-1_Integrating_UVM_with_Formal_Verification--index/` (before and after, 390 and 1440, both themes, with before|after compare sheets).

### Figure

1. svg@604 (still svg@604; nothing above it changed), the recap picture "fifo_props bound once and read by two engines: formal and simulation".
   - Idea: one bound property library feeds both engines. Each engine reports its own results, and two loops connect them: a counterexample (CEX) comes back as a replay test, and simulation checks every assumption.
   - Focal part: the `fifo_props, bound once` pill. The card's rule starts "One bound property library serves both engines", and the picture's aria-label starts "fifo_props is bound once and read by two engines". No waiver line was needed, so no report file was written.
   - What changed:
     - The pill is the one lit object. It is amber (testbench, its old colour), on an opaque card base with its body gradient at full strength, a 2.5 px outline, a lit rim, a raised shadow (offset 7) and the one glow. It carries `data-fig-focus="fifo-props"`. Its label is now 12.5 and weight 600.
     - The two engine boxes are neutral glass plates at rest: card base, the `fig-grad-quiet` gradient, a 1.5 px `stroke-fig-generic` outline, a lit rim and a shadow at offset 3. Before, they were a cyan tint (Formal tool) and an indigo tint (Simulation). Neither colour had a stated meaning, and cyan and indigo are protected (active, multi-bit data), so both were made neutral.
     - The branch lines from the pill are `stroke-fig-generic` at 1.5 px. Before, they were currentColor at 0.6.
     - The loops are still the strong neutral (currentColor at 0.75, was 0.7), now 1.5 px (was 1). The CEX loop is still solid and the assumption loop is still dashed (4 3). Both keep their arrowheads, directions and start and end columns.
     - Text went from 10 and 11 units to 12, and 12.5 for the two headings and the pill. The secondary lines ("every allowed trace", "only the traces run") are at 0.8 (they were 0.85).
     - The root now has `data-recap-picture="wide"` and the F3A width style (`maxWidth: 360` plus the `marginLeft` clamp). Without it, a 280 px recap cell would draw the 12-unit text under 11 px.
   - H3 check: I compared the before and after captures part by part. Every connector, arrowhead, dash and direction of the old figure is there: two branch lines, the solid CEX loop from Formal to Simulation, and the dashed loop from Simulation to Formal. Every string and their order are unchanged (G2: 0 differences).
   - H1 check: on the 390 and 1440 captures in both themes, every label is at least 4 px from every border and line. The closest is "assert: proven, bounded", about 8 px from the Formal plate's right edge at 390.
   - Gate (`--only svg@604`, one unmodified run after the last edit): "PASS — every required gate passed". Results: G2 0 differences; G5 60 texts (min 7.64:1), 28 marks (min 4.43:1), 0 below floor; G6 0 phone text samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings. G1 is not run by `--only`.
   - Attempts: 1 capture round and 1 gate run.
   - Commit: b7f9cf903.

### Heights

The viewBox went from 0 0 340 220 to 0 0 340 248, so the picture is 12.7% taller at any width. At 390 it is 316 by 231 px (was 316 by 205). At 1440 it is 359 by 263 px (was 359 by 233). The reason is text under 11 px at 390: the 10-unit lines drew at 9.3 px at 316 px, and at 12 units they draw at 11.15 px. The width did not change.

### Decisions a reviewer may overturn

- The focal part is the library pill. The other reading is "no focal part: the card names one rule across library, engines and loops", as batch 3 did for its recap pictures. Taking that reading is one edit: drop the glow and the focal outline, and add a waiver line.
- The cyan and indigo tints on the engine boxes were dropped (neutral glass). If either colour was meant to say something, it can come back without any word changing.
- The pill stays amber (testbench): `fifo_props` is checker code bound into the DUT. Its label is in the foreground colour, not amber text, so it keeps the strongest contrast on the lit body.
- `data-recap-picture="wide"` was added. It changes the recap card's grid: the two cells sit side by side only when each gets 360 px.

### Unresolved

- None for this figure. The full-lesson gate (with G1) was not run, as the job order asked for `--only`.

## Closing stage

No edit. R12 only, for the recap picture marked wide, `svg@604`.

- Whole recap card captured at 768 and 1280 in light (`close/E-INT-1--svg604--card-768-light.png`,
  `close/E-INT-1--svg604--card-1280-light.png`). The picture sits centred above the rule; the card does not break or
  overflow. Smallest rendered text, light (computed font size x CTM scale): 390: 11.15 px; 768: 12.71 px; 1280:
  12.71 px; 1440: 12.67 px. No fix.
- Full lesson gate (base 83974b99d): NOT COMPLETED. Two runs, each stopped by the 15-minute limit while the machine
  was loaded (load average 11 to 15, another lane's gates in the other browser slot). Both ended "FAIL — 12 of 17
  gates failed" with every browser gate reading "Browser measurement incomplete: locator.count: Target page, context
  or browser has been closed". The source gates passed in both runs: G2 PASS (22 source instances, 0 differences),
  G4 PASS, G7 PASS, G8 PASS, G9 PASS (tsc 0, Vitest 0, ESLint 0/0). The page itself loaded and rendered for the
  recap measurement above. A third run is left for a quieter machine.
- R14: this lesson has no waiver lines in `reports/`.
- Prose: every changed line of `git diff 83974b99d..HEAD` for the lesson lies inside a `<figure>…</figure>` or
  `<svg>…</svg>` block on its own side (checked with a script that walks the diff hunks: 3 hunks, 0 lines outside).
