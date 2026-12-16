## RalRegisterMapVisualizer (shared part)

Commit `838eaa9b`. File: `src/components/visualizers/RalRegisterMapVisualizer.tsx`. Users: `RalRegisterMapVisualizer` (the
file's own default export, the whole visual of A-UVM-4A `index.mdx` @406 and A-UVM-4B `frontdoor-vs-backdoor.mdx` @271)
and `RALPredictorVisualizer` (A-UVM-4B `index.mdx` @649 and `explicit-vs-implicit.mdx` @237), which imports
`RegisterValueTable`, `StepCard`, `UvmLog` and `RAL_MODEL_ASSUMPTIONS`. Base commit for every gate run:
`ed12fb1925789a24524105cd382ce24e9d9eb744`. No user component file other than this one, no test, lesson, kit, gate,
exceptions or baseline file was edited. The kit parts the file uses (`VisualFrame`, `CodeTrace`, `HintLadder`,
`PredictionPrompt`, `SegmentedControl`) keep their own look.

### What it draws

- **The lab** (default export): three modes over one I2C register block. Predict (seven challenges: test code, the
  register's values "Before the call", a prediction, then "After the call (model)" and a card per executed call),
  Sandbox (pick a prediction path, a register and a field, call the register model, predict the mirror, an operation
  log) and Debug a mismatch (a regression log, pick the guilty `configure()` line, choose a fix, the model reruns).
- **The lessons' words.** A-UVM-4A, around @406: "Three values per field: desired, mirrored, DUT ... commit an answer to
  each challenge *before* the lab shows the three columns." A-UVM-4B, around @271: "What do the DUT column and the
  mirror column show?" Idea: each call moves three values per field differently. The piece that carries the point is
  the register's value table (desired, mirrored, DUT side by side). That table is the focal part.
- **Pieces shared with RALPredictorVisualizer.** `RegisterValueTable`, `StepCard` and `UvmLog`. In that visual the
  point is carried by its own path diagram (the kit's `BlockDiagram`), so these pieces rest and declare no focal part;
  the RALPredictorVisualizer drawer can name its focal part without a second declaration.

### What changed

Every colour is a figure token, a protected role or state hue, or a site token. Literal palette classes: 56 matches
at the base (setup count); the gate now reports 12 "existing palette classes on untouched lines", all on the dark code
screen (below); none added (G7: 0 new literal paints).

- **Panel.** The lab's `VisualFrame` gets `fig-panel` (the tier field). No size change.
- **RegisterValueTable** (shared). The table's box is opaque neutral glass (`bg-card` under the quiet gradient, the lit
  rim, the soft shadow, a `border-border` hairline). Before: `border-border/70` on the page. The owner tags take their
  roles: `TB` testbench amber, `RAL` register model teal (was cyan, which means active), `DUT` design violet, each
  with the role's stroke as a 1 px border, its soft fill and its text hue. The tags are 11 px below `sm` and 9 px
  (the kit's tag size) from `sm` up; they were 9 px at every width (G6). A value the last call changed takes the
  active hue's soft fill (`bg-fig-cyan-fill`, was `bg-cyan-500/10`) and its ▲ `text-fig-cyan-text`; ↻ (update
  pending) `text-fig-amber-text`; ✕ (stale mirror) `text-fig-rose-text`.
- **StepCard** (shared). The same opaque neutral glass as the table (rim and soft shadow); "✕ twice" and
  `UVM_NOT_OK` take `text-fig-rose-text`.
- **UvmLog** (shared). Unchanged: the dark code screen in both themes. Its severity colours (`text-slate-300`,
  `text-amber-300`, `text-rose-300`) stay literal; there is no code-screen token for them (as in batch 5 R14 and
  batch 6 `SchedulerLoopView`).
- **The focal part.** `FocalRing`, an empty `aria-hidden` `<span>` with `data-fig-focus="value-table"`, absolutely
  over the table's wrapper: a 2.5 px outline in the secondary neutral (`border-fig-generic`, the strongest outline in
  the figure), raised (offset 7) with a soft neutral glow. It takes no layout and holds no text. The table holds all
  three owners, so the ring takes no role hue. One declaration per state: in Predict the ring sits on "Before the
  call" until the answer is revealed, then on "After the call (model)" (a `RevealSignal` inside the revealed content
  tells the panel, the pattern of batch 6 `SchedulerLoopView`); in Sandbox on "<reg> now"; Debug has no table and
  declares none.
- **Sandbox controls** (S14). A selected field button takes `border-primary bg-primary/10` (was cyan); the "Predict
  the mirror before each call" checkbox `accent-primary` (was amber); an invalid value input `border-destructive`
  (was `border-rose-500`) and its message `text-fig-rose-text`. "Apply to the model and continue" is the filled
  `bg-primary` button (S2), keeping `buttonClass` and so `min-h-10`; "Cancel this call" is unchanged. The field's
  policy note is a recessed opaque well (was `bg-muted/20`).
- **Debug.** "✓ Found it" / "✕ Not this one" take `text-fig-emerald-text` / `text-fig-rose-text`. A fix card takes
  `border-primary bg-primary/10` when chosen and its radio `accent-primary` (were cyan). The rerun verdict is opaque, at
  rest: emerald (ok) for an accepted fix with no error, rose (error) otherwise (was amber); its glyphs and text stay
  the foreground colour (S15). The suspect buttons on the code screen keep their literal look, as in every restyled
  user of the same pattern (`SelfCheckBenchLab`, `ScoreboardMatchingVisualizer`).
- No word, border width, padding, font weight or element order changed. Added elements: the `FocalRing` span (three
  places), one `relative` wrapper `<div>` around the "After the call" table and one around the Sandbox table, and the
  `RevealSignal` component (renders nothing). The "Before the call" wrapper already existed; it took `relative
  self-start`.

### Heights

Measured with `scripts/figure-capture.cjs`, reserved 1394 (390) / 909 (1440):

- A-UVM-4A @406 and A-UVM-4B @271: default 1393 at 390 (base 1394; the 11 px tags) and 909 at 1440 (base 909);
  every captured state within 2 px of the base (390: 1661 / 2411 against 1662 / 2413; 1440: 1033 / 1588, equal).
- RALPredictorVisualizer @237: all 36 captured states (390 and 1440, both themes) equal to their base heights.

### Proof (words and behaviour)

In jsdom (scratch vitest config and test in the git-ignored `test-results/proof-ral/`, not committed): the base file
(`git show ed12fb19:…`) and the new file, and the base `RALPredictorVisualizer` (unchanged since the base, rewired to
the base part) beside the current one, each in its own `<form>` in one document. Eight seeded walks of 150 actions per
component over whatever controls are enabled (clicks, selects, text values including invalid ones; fake timers
advanced 1.2 s between actions), the same action on both trees, compared after every action: every element's own
text, every attribute except class, style and `data-fig-*` (React ids normalised in order of appearance), input
value, checked and disabled state, the whole text, and the element focused by each tree's own action.

- RalRegisterMapVisualizer: 1,200 steps, 568 distinct states, 0 differences, 0 focus differences.
- RALPredictorVisualizer: 1,200 steps, 224 distinct states, 0 differences, 0 focus differences.
- The check catches a change: with two spaces put into one revealed sentence of the base copy ("Operation log"),
  all eight walks reported a difference.

Unit tests: `tests/components/RalRegisterMapVisualizer.test.tsx`, `tests/components/RALPredictorVisualizer.test.tsx`
and `tests/components/a11y-phase0.test.tsx`: 30 of 30 pass, no expectation changed. `eslint --max-warnings 0` on the
file: clean. `npx tsc --noEmit -p .`: clean.

### Evidence

`test-results/design-previews/batch-7/parts/RalRegisterMapVisualizer/` (not committed): `A-UVM-4A_RAL_Fundamentals/`
and `A-UVM-4B--frontdoor-vs-backdoor/` (390 and 1440, both themes, default to the revealed answer, with before|after
compare sheets), `RALPredictorVisualizer--explicit-vs-implicit/` (to the revealed path, table and step card), and
`operated/` (scratch Playwright, 390 and 1440, both themes: Sandbox with a pending prediction, revealed and applied;
Debug with a rejected and an accepted fix). Looked at: the contact sheets, the compare sheets, and at full size the
1440 dark revealed state, the 390 dark revealed table, the 390 light tags, the RALPredictor revealed table in light, and
the Sandbox and Debug states at 390 dark and 1440 light.

### Gates

From unmodified runs after the last edit, `--base ed12fb1925789a24524105cd382ce24e9d9eb744`:

- `content/curriculum/T3_Advanced/A-UVM-4A_RAL_Fundamentals/index.mdx --only RalRegisterMapVisualizer@406`:
  `PASS — every required gate passed` (G2, G5 min 4.89:1 text / 3.75:1 marks, G6, G7, G11–G17). REVIEW G14 "No
  drawing isolated in the default state or after the first reveal" at 1440 in both themes: accepted under S1.
- `content/curriculum/T3_Advanced/A-UVM-4B_Advanced_RAL_Techniques/frontdoor-vs-backdoor.mdx --only
  RalRegisterMapVisualizer@271`: `PASS — every required gate passed`; the same two REVIEW G14 notes (S1).
- The first run of @406 failed G6 (the 9 px TB and RAL tags at 390); fixed by the 11 px phone size above.
- RALPredictorVisualizer's embeds were not gated in this job (its drawer gates them later, per the task).

### Decisions a reviewer may want to overturn

- The focal part is the value table as a whole, not the mirrored column alone: a column cannot carry one measurable
  outline without editing the shared table, and adding a prop to mark it would change the part's API.
- The ring is neutral (secondary colour), not teal: the table holds testbench, register-model and design values.
- `RAL` tag teal instead of cyan (cyan means active in the visual language; teal is the register model).
- The tags grow to 11 px below `sm` only; from `sm` up they keep the kit's 9 px tag size.
- A rejected fix's verdict is rose where it was amber.

### Unresolved

- At 390 the value table scrolls sideways inside its box (the DUT column starts off-screen), as at the base (S17).
- At 1440 the "Before the call" table in Predict mode is cut at its right edge by its own scroller (the DUT column),
  as at the base.
- At 390 in Debug, the fix cards' right edges appear clipped in the capture; their layout classes are unchanged from
  the base and I did not compare a base capture of that state.
- The log severity colours and the suspect buttons on the code screen keep literal palette classes (no code-screen
  token exists).
