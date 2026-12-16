## BindDirectiveVisualizer

Commit `fcfe0748`. File: `src/components/visuals/BindDirectiveVisualizer.tsx`. Unit tests
`tests/components/visuals/BindDirectiveVisualizer.test.tsx` unchanged. Base commit for every gate run:
`ed12fb1925789a24524105cd382ce24e9d9eb744`. No other source, test, lesson, kit, gate, exceptions or baseline file was
edited. The kit parts it uses (`VisualFrame`, `CodeTrace`, `PredictionPrompt`, `SegmentedControl`) keep their own look.

### Idea and focal part

- **Embed:** `content/curriculum/T2_Intermediate/I-SV-4C_Checkers/index.mdx` @346 ("Predict the bind, then check it").
- **The lesson's words:** "For each of the four bind forms, predict the full path of every `chk_inst` before you
  reveal the hierarchy. That path is what you will type into waveform viewers..."
- **Idea:** the bind statement's target, not the place where the bind is written, decides where the checker instance
  lands in the elaborated hierarchy.
- **Focal part:** before the reveal, the bind statement (`sva_bindings.sv`), because its target is what the learner
  reads to predict. After the reveal, the elaborated hierarchy, where the bound `chk_inst` nodes are. There is one
  declaration per state. A `RevealSignal` inside the revealed content tells the panel to move the ring, the same
  pattern as the batch 7 RalRegisterMapVisualizer.

### What changed

Every colour is a figure token, a protected role or state hue, or a site token. Literal palette classes went from 12
matches to 0. G7 reports 0 new literal paints.

- **Panel.** `VisualFrame` gets `fig-panel`.
- **Focal ring.** `FocalRing` is an empty `aria-hidden` span with `data-fig-focus`, absolutely positioned. It has a
  2.5 px `border-fig-generic` outline, a soft shadow and a glow, takes no layout and holds no text.
  - On the bind statement it stands 5 px outside the dark code screen (`-inset-[5px]`). It sits on the panel, so it
    reads in both themes and covers nothing on the screen.
  - On the hierarchy well it is `inset-0`.
- **Verdict.** "✓ Bound" is opaque emerald (ok). The elaboration-error list is opaque rose (error). Both take the
  object rim and soft shadow, and their text stays the foreground colour (S15). Before, they were translucent
  `emerald-500/10` and `rose-500/10` with tinted text, on the amber prediction card.
- **Hierarchy.** The card is a recessed, opaque well (`bg-card` under `--fig-well`, an inset shadow and a `border-border`
  hairline; S7, S12). Before, it was a plain `bg-card` box. The tree guide lines go from `border-border/70` to
  `border-muted-foreground/60`, so they read as marks in light mode.
- **Bound `chk_inst` nodes.** They take the testbench role (amber: `border-fig-amber bg-fig-amber-fill
  text-fig-amber-text`) with the object rim and shadow. Before, they were violet.
  - In the "two binds, same name" state the elaboration error names this `chk_inst` as the clash, so the node takes the
    error hue (`fig-rose`; S15).
  - The `(ahb_protocol_chk, bound)` suffix lost `opacity-75`. The suffix now has the no-op class `font-normal`. At 75%
    it measured 3.63:1 in light, which failed G5.
- **Unchanged.** No word, aria value, role, title, test id, border width, padding or element order changed. The code
  screens (`CodeTrace`) stay the dark code screen in both themes, with no tint (S5).
- **Added elements:**
  - a `relative` wrapper `<div>` around the bind `CodeTrace`;
  - the `FocalRing` span (two places);
  - `RevealSignal`, which renders nothing.

### Proof (words and behaviour)

The scratch files live in git-ignored `test-results/proof-bind/` and are not committed. In jsdom, the base file
(`git show ed12fb19:…`) and the new file each rendered in their own `<form>` in one document. The walks were seeded
and randomized: 12 walks of 120 actions over whatever controls were enabled, the same action on both trees.

After every action I compared:
- every element's own text;
- every attribute except `class`, `style` and `data-fig-*` (React ids normalised in order of appearance);
- form value, checked and disabled state;
- the whole text;
- the element each tree focused.

**Result: 1,440 steps, 116 distinct states, 0 differences, 0 focus differences.**

The check catches a change: with two spaces put into one revealed string of the base copy ("Elaborated  hierarchy"),
all 12 walks reported a difference.

Unit tests: `BindDirectiveVisualizer.test.tsx` (5) and `a11y-phase0.test.tsx` both pass, 19 of 19 tests, with no
expectation changed. `eslint --max-warnings 0` on the component and its test: clean. `npx tsc --noEmit -p .`: 0
errors.

### Heights

The reserved height is 1760 at 390 and 1046 at 1440. Heights come from `scripts/figure-capture.cjs --states all`, in
both themes:

| State | 390 before | 390 after | 1440 before | 1440 after |
|---|---|---|---|---|
| default | 1760 | 1760 | 1046 | 1046 |
| assumptions open | 1912 | 1912 | 1134 | 1134 |
| form picked | 1912 | 1912 | 1134 | 1134 |
| option picked | 1912 | 1912 | 1134 | 1134 |
| lock in prediction (revealed) | 2252 | 2252 | 1414 | 1414 |

The scratch Playwright script measured two more states after the change, in both themes:

| State | 390 | 1440 |
|---|---|---|
| "two binds, same name", locked in | 2319 | 1438 |
| "one instance path", wrong answer locked in | 2132 | 1374 |

I did not capture the base for these two. No class that affects size changed: only colour, shadow and background
classes changed, plus the one wrapper div and the absolute overlays. No operated state grew.

### Evidence

The files are in `test-results/design-previews/batch-7/BindDirectiveVisualizer/` and are not committed:
- `after/I-SV-4C_Checkers/`: 20 captures (390 and 1440, both themes), contact sheets, and before|after compare sheets.
- `after/operated/`: the clash and wrong-answer states from the scratch Playwright script.

What I looked at:
- both compare sheets;
- the 1440 states sheet in both themes (round 1);
- full size: 390 light revealed (round 1), 1440 dark clash (round 1) and 390 light clash (round 1).

The operated screenshots show the site's sticky header over the top part. That comes from the scratch script's
scrolling, not from the component.

Rounds:
1. Ring `inset-0` on the screen: in light the ring over the dark screen's edge measured 2.81:1 (G17), and the bound
   suffix measured 3.63:1 (G5).
2. Ring in `border-foreground`, outside the screen: the gate found no measurable outline, because it only measures
   borders in a `fig-` colour.
3. Ring in `border-code-foreground` inside the screen: same reason.
4. Final: ring in `border-fig-generic` 5 px outside the screen, as `TimescaleLab` does. I looked at it at 390 and
   1440 in both themes. The ring clears the panel edge at 390 and clears the note text below it.

### Gate

`node scripts/figure-gates.cjs content/curriculum/T2_Intermediate/I-SV-4C_Checkers/index.mdx --base ed12fb19… --url
http://127.0.0.1:3210 --only 'BindDirectiveVisualizer@346'`. This was an unmodified run after the last edit.

- **Result:** `PASS — every required gate passed`.
- **Gates:** G2 0 differences; G5 84 texts (min 6.09:1) and 48 marks (min 4.22:1), 0 below floor; G6 0 under 11 px;
  G7 0 new literal paints; G11–G17 0 findings.
- **REVIEW:** G14 "No drawing isolated in the default state or after the first reveal" at 1440 in both themes. Accepted
  under S1.

### Decisions a reviewer may want to overturn

- **Bound node hue.** Bound `chk_inst` is amber (testbench), where the base had violet. The checker is testbench code
  (its lines carry the `TB` tag), even though it lands inside a design scope. Violet means design in the visual
  language.
- **Clash state.** In the clash state the existing bound `chk_inst` nodes turn rose, because the error message names
  that name as the clash.
- **Moving focal part.** The focal part moves from the bind statement (before the reveal) to the hierarchy (after it),
  instead of declaring only the hierarchy.
- **Ring colour.** The ring is the secondary neutral (`fig-generic`), not the foreground colour. The gate measures only
  `fig-` colour borders. The 2.5 px width keeps it the strongest outline in the figure.
- **Ring position.** On the bind statement the ring stands 5 px outside the code screen.

### Unresolved

- I did not capture base heights for the clash and wrong-answer states (see Heights).
- At 1440 the prediction option labels (`tb_top.dut.u_slave_0.chk_ins…`) are cut at their card's right edge, as at
  the base. That is the kit `PredictionPrompt`'s layout, and I left it unchanged (S8).

## Closing stage

No source change (rest-and-rings job).

- **Leftover `data-fig-wrap`.** There is none in this file (`grep data-fig-wrap` finds nothing). The attribute the
  review noted (finding 32) was in `GenerateElaborationVisualizer.tsx`, and it was removed there (`333146f7`).
- **The ring after the reveal goes round the whole hierarchy well, not the bound `chk_inst` chip (finding 11).** Left
  as the brief says, and recorded here for a later pass.

Words and behaviour: the same jsdom comparison as the other two components, batch head against the current file, default
and revealed: identical (the file is unchanged). Unit tests `BindDirectiveVisualizer.test.tsx` pass. No new captures:
the file has not changed since its AFTER captures.

Gate, an unmodified run: `node scripts/figure-gates.cjs content/curriculum/T2_Intermediate/I-SV-4C_Checkers/index.mdx
--base ed12fb19… --url http://127.0.0.1:3210 --only 'BindDirectiveVisualizer@346'`: `PASS — every required gate passed`
(G5 84 texts min 6.09:1, 48 marks min 4.22:1). REVIEW G14 "No drawing isolated", 1440 both themes: accepted (D2).
