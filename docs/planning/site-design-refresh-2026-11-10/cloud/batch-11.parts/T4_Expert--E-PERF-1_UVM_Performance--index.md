# E-PERF-1_UVM_Performance (figures batch 11)

Lesson `content/curriculum/T4_Expert/E-PERF-1_UVM_Performance/index.mdx`, route
`/curriculum/T4_Expert/E-PERF-1_UVM_Performance/index`. Gate base 83974b99d. Three hand-drawn figures, all redrawn
in the same viewBox and committed. Each passed its own `--only` gate run ("PASS — every required gate passed", 11
gates, G17 16 views), run after the last edit of that figure. Ideas and focal parts are in
`../../reports/E-PERF-1_UVM_Performance.md` (new file; no waiver lines, every figure names a focal part). BEFORE and
AFTER captures (390 and 1440, both themes) are in
`test-results/design-previews/batch-11/T4_Expert--E-PERF-1_UVM_Performance--index/`. The final AFTER captures were
taken after the last edit of all three figures, and I looked at them next to BEFORE.

Common treatment:
- **No title strip, visible title kept as text.** None of the three svgs has a `<title>`; each has an `aria-label`
  and a visible `<p>` title above it. The gate accepts a strip only when its words are a base `<title>`, so a
  `fig-titlebar` was not possible. The `<p>` keeps its words and its place (first in reading order, before the
  image) and is now the panel's head: inside `glass-liquid fig-panel`, a bottom border, and a lit indicator `<span>` in the
  tier colour with no text (the pattern of E-RISCV-1's "What a bmc pass at depth N covers"). The span has no
  `aria-hidden`: G2 counts that attribute as a changed wrapper aria (first gate run of figure 1).
- **G1 will likely read these figures as "old"** in the full lesson gate: G1 matches the rendered svg `<text>` against the
  source words, and the source words include the `<p>` title outside the svg. The `--only` runs do not check G1.
  Batch 3 moved such titles into an sr-only `<text>` and showed the `<title>` in the strip; here there is no
  `<title>` for a strip, and moving the only visible heading into the image would hide it from screen readers
  (the svg is `role="img"`), so I did not. This needs a reviewer's G1 exception or a ruling.
- Panels capped at 440 px (figure 1 was 480, figures 2 and 3 were 480 and 440); the stage uses 4 px sides under
  480 px (`max-[479px]:!px-1`). One composition each: at the new text sizes the smallest text at 390 is 11 px or
  more (G6: 0 samples under 11 px), so no phone copy was needed.
- Every word, its order, the `aria-label` and the caption are unchanged (G2 PASS). Each `figcaption` gained `mt-2`.

## Figures (page order)

1. figure@59 (still figure@59) "Three clocks of one regression job".
   - Idea: a job's wall-clock time splits into four parts, each shrunk by a different change; only "simulate" is
     CPU time that a performance fix reduces, and simulated time does not move.
   - Focal: the "simulate" part of the wall-clock bar (caption: "only the "simulate" part is the simulator's CPU
     time, the part a performance fix reduces"): neutral glass body, raised (deeper shadow), 2.5 outline in the tier
     colour, tier glow, label bold at 12. Its explanation row carries a solid tier rail beside it; the other three
     rows have quiet neutral rails (`fig-fx`).
   - Changed: the four parts are neutral glass objects with rims; they used an opacity ladder (0.1/0.2/0.3) that
     no word explained. Their x proportions are unchanged (0-70-120-300-340), and they now nearly touch, with 1 to
     2.5 units between them. I/O keeps its dashed outline. The simulated-time axis, its heading and its line sit in
     a recessed well; the well's top border takes the place of the old separator line at y 197 (H3: the separation
     is still drawn, as the well edge). The axis and its end ticks are `stroke-fig-generic` 1.5. Text went from 10
     to 11-12 units (it was about 10.5 px at 390). Second lines are at 0.85.
   - Gate: PASS. Attempts: 2 gate runs (run 1: G2 "caption or wrapper aria changed", from `aria-hidden` on the
     indicator span; removed), 2 capture rounds (round 1: "compile" touched its box at 11.5; the parts were
     widened to abut and labels set at 11).
   - Commit: 160f972a5.
2. figure@107 (now figure@132) "Five runs before the change, one after", inside the "Check your prediction" answer.
   - Idea: the one run after the change falls inside the spread of the five before, so the gain may be noise.
   - Focal: the open "after" dot (caption: "Open dot: the one run after the change, inside the spread"): still
     hollow (card fill), 2.5 outline in the tier colour, tier glow, raised; its row label "after" is bold.
   - Changed: the spread stays a shaded band at its exact limits (29.6 to 32.4), with a quiet glass gradient over
     the tint. Two dotted `fig-fx` guides drop from the spread's ends to the axis so "inside the spread" can be
     read on the after row. The five before dots are solid foreground marks (`fig-solid`) shaded toward the base
     with a soft shadow. The median bar is 2.5 wide with round caps. The axis and ticks are `stroke-fig-generic`
     1.5. Text went from 10 to 12 units. "33 s" is end-anchored at x 337 (it was centred on its tick at 330 and
     was cut at the svg edge before).
   - Gate: PASS. Attempts: 2 gate runs (run 1: G6 10.89 px, because the figure sits inside the `<details>` box
     and is narrower there, and G14 "missing a stage with depth" plus first-drawing pixels at 5.32% in light; text
     raised to 12, shade gradients added to the dots, quiet gradient added to the band), 3 capture rounds.
   - Commit: 3850c8146.
3. figure@210 (now figure@255) "Who owns the CPU time: baseline attribution".
   - Idea: the testbench owns most of the CPU time and causes most of the library time; the DUT is 3%.
   - Focal: the Testbench (TB) bar (lesson: "This bench is testbench-bound"; caption: "most "UVM library" time is
     caused by three lines of TB code"). It stays `testbench solid` (amber), with a 2.5 amber outline that carries
     `data-fig-focus`, amber glow, rim, shade, raised. Its label and "46.5%" are bold.
   - Changed: UVM library bar became `fig-solid fill-fig-generic` (it was `currentColor` at 0.4, 2.39:1 on the light
     page per DESIGN §13); DUT keeps `design solid` (violet), and its stroke opacity went from 0.7 to 1. Kernel and
     I/O stays a dashed hollow bar, now `stroke-fig-generic` 1.5. A zero line (`stroke-fig-generic` 1.5) runs at
     the bars' left edge. Every `data-fig` of the base is kept on the same elements. Text went from 11 to 11.5.
   - Gate: PASS. Attempts: 2 gate runs (run 1: G17 "focal part has no measurable outline", because the focus was
     on a filled rect with no stroke, so I added the outline rect; G5 one rect at 2.93:1 in light at 1440. The gate
     did not name which rect. I took it to be the DUT bar's 0.7 stroke and raised that to 1. After that, G5 found
     0 below the floor, with the lowest mark at 3.44:1), 1 capture round before the gate, then the final capture.
   - Commit: 56bdd1381.

## Heights (outer height of the figure, CSS px, before → after, dark)

- figure@59: 390 500 → 515; 1440 495 → 473.
- figure@132: 390 214 → 235; 1440 216 → 223.
- figure@255: 390 243 → 262; 1440 231 → 247.

The panel adds most of each change: the title is now a bordered strip with padding, and the stage has its own
padding. The rest comes from larger text at a fixed viewBox (figure 1 at 390). Text under 11 px at 390 had to become
legible only in figures 1 and 2. Figure 3's text was already about 11.5 px at 390, so its height change comes from
the panel alone. That goes beyond the brief's height rule, so a reviewer should decide whether the panel's chrome is
accepted.

## Decisions a reviewer may overturn

- The visible `<p>` title is kept as text in a strip-like head rather than moved into the drawing (see above; G1
  exception needed in the full gate).
- Focal of figure 3 is the testbench bar. The caption's last sentence is about "UVM library" time, but it gives
  that time's cause as TB code, so I lit the TB bar and not the neutral library bar. The other choice would be a
  waiver line ("no focal part: the chart reads four owners as a set").
- In light mode the neutral UVM library bar (`fill-fig-generic`) reads as a dark slate bar, heavier than its old
  40% grey. It holds its 3:1 floor and sits beside the amber focal bar. It is the secondary neutral that DESIGN §14
  gives to parts with no role.
- Figure 1's old separator line is now the top border of the well around the simulated-time axis.
- Figure 2's guides from the spread's ends to the axis are new (decoration, `fig-fx`, dotted). The caption gives
  dashed and dotted lines no meaning.
- Tier colour (T4 amber) marks the focal parts of figures 1 and 2. Figure 3 uses the testbench amber for its own
  role. Under DESIGN §14 the tier hue belongs to a focal mark with its own label, so in this lesson the same amber
  appears with both meanings, in different figures.

## Unresolved

- The full lesson gate was not run. G1 is expected to read all three as "old" because their titles are loose `<p>` text (above).
- The run-1 G5 finding in figure 3 named no element. My fix (DUT stroke opacity) was followed by a passing run, but
  I did not confirm which rect it was.

## Closing stage

Ruling R2 (lead's review). Lesson commit db9bb4686.

- figure@59, figure@132, figure@255: each `<p>` head now reads `<p className="m-0 fig-titlebar">` with its words unchanged. The hand-made classes (flex, gap, border, padding, text size, weight), the indicator `<span>` and its inline box-shadow are gone; the strip, its tier field and its lit indicator now come from the kit's `.fig-titlebar` rule, so the stage under it also takes the strip's padding (`.fig-panel:has(> .fig-titlebar) .fig-stage`). The edit is three lines, one per figure, so no line moved; the waiver report `reports/E-PERF-1_UVM_Performance.md` names figure@59, figure@132 and figure@255, which match `figure-capture.cjs --list` after the edit.
- Prose: outside the three `<figure>` blocks the file is byte-identical to the gate base (checked by removing every `<figure>…</figure>` block from the base and the current file and comparing the rest: identical; 3 `<figure>` blocks at base and now, all this batch's).

Looked at: `test-results/design-previews/batch-11/T4_Expert--E-PERF-1_UVM_Performance--index/close/` (sheets for the three figures, 390 and 1440, both themes) beside the sheets in `after/`, and beside the kit strip of `ArchitectureDiagram@295` on the same page, captured into the same folder as a reference (`sheet--ArchitectureDiagram@295.png`). The three strips now match the kit strip: the same square lit indicator, the same tier field fading to the right, the same weight (500, was 600) and the same padding. The drawings are unchanged; each figure is a few px taller because of the strip's and stage's padding (accepted under R3).

Gates (base 83974b99d, port 3211, unmodified runs after the last edit):
- `--only figure@59`: "PASS — every required gate passed". G2 0 differences; G5 68 texts (min 9.14:1), 32 marks (min 6.20:1), 0 below floor; G6 0 phone text samples under 11 px; G7 0; G11 to G17 0 findings.
- `--only figure@132`: "PASS — every required gate passed". G2 0 differences; G5 28 texts (min 13.24:1), 52 marks (min 6.62:1), 0 below floor; G6 0; G7 0; G11 to G17 0 findings.
- `--only figure@255`: "PASS — every required gate passed". G2 0 differences; G5 32 texts (min 6.49:1), 20 marks (min 3.44:1), 0 below floor; G6 0; G7 0; G11 to G17 0 findings.
- Full lesson: did not complete. Both runs (the first and the one retry the brief allows) hit the 15-minute limit with the browser closed under them: "FAIL — 12 of 17 gates failed", every browser gate (G1, G3, G5, G6, G10 to G17) "Browser measurement incomplete" (run 1: "browserContext.close: Protocol error"; run 2: "locator.count: Target page, context or browser has been closed"). The source gates passed in both: G2 20 source instances, 0 differences; G4 render exit 0, 0 errors, 1 warning; G7 0 new literal paints; G8 0 changed interactives; G9 tsc 0, Vitest 0, ESLint 0/0. Other gate runs (E-INT-1, I-SV-2B and I-UVM-1C of this batch, F2C of another) held the machine's second slot during both runs. So G1 for the three figures (the point of R2) was not read by a full run: still open.
