# Figures batch 7: five interactives and the shared RalRegisterMapVisualizer in the new figure look

Branch `figures/batch-7b`, cut from `curriculum-quality-program` at `ed12fb19` (checkpoint 48). Base commit for every
gate run: `ed12fb1925789a24524105cd382ce24e9d9eb744`. The gate bases (`reports/<lesson>.ed12fb192578.base.json`, 16
files, for the lessons of the five components here and of the four deferred ones) were captured before any edit and
committed in `18c3c7d0`, which changes no source file; all 16 `--capture-base` runs returned rc=0, and the files were
checked for machine paths and email addresses before the commit. One commit per component (one for the shared part),
one review-fix commit (`RALPredictorVisualizer`) and one write-up commit each; the write-ups are kept in
`batch-7.parts/<Component>.md`. State per component: `batch-7-status.md`.

**Deferred to a later run, not restyled here**: `TemporalLogicExplorer`, `ConfigDbExplorer`, `AxiIdOrderingVisualizer`
and `MethodologyPhaseVisualizer`. Their gate bases are already committed in `18c3c7d0`, so the later run can gate
against `ed12fb19` without a new capture. The setup job's notes on them: the `ConfigDbExplorer` BEFORE captures never
reach the revealed state (the capture tool spends its state budget on the selects and move/add buttons and never picks
a prediction option), so that state needs a short scratch Playwright script; `ConfigDbExplorer@210` on
`A-UVM-7_VIP_Construction` takes about 27 minutes per width and theme to capture, and three cells of its default contact
sheet (390 light, 1440 dark, 1440 light) came out tiled and garbled and were not retaken; use `ConfigDbExplorer@296`
(`I-UVM-2C`) as the clean BEFORE reference.

## Result

Five interactives and one shared part are restyled. Each component job worked only on its own file:

| Change | Commits (write-up) | File | Embeds |
|---|---|---|---|
| `RalRegisterMapVisualizer` (shared part, and its own embeds) | `838eaa9b` (`57118406`) | `src/components/visualizers/RalRegisterMapVisualizer.tsx` | 2 own; its `RegisterValueTable`, `StepCard` and `UvmLog` are also drawn by `RALPredictorVisualizer` |
| `BindDirectiveVisualizer` | `fcfe0748` (`173bc8af`) | `src/components/visuals/BindDirectiveVisualizer.tsx` | 1 |
| `GenerateElaborationVisualizer` | `6d653806` (`e9ca5e89`) | `src/components/visuals/GenerateElaborationVisualizer.tsx` | 1 |
| `RALPredictorVisualizer` | `4b8581e0`, review fix `88a6597e` (`75531f1e`, `88a6597e`) | `src/components/visuals/RALPredictorVisualizer.tsx` | 2 |
| `PowerDomainVisualizer` | `4e279d72` (`2b9f584d`) | `src/components/curriculum/interactives/visuals/PowerDomainVisualizer.tsx` | 2 |
| `AmbaFamilyExplorer` | `51d6a01b` (`6a97893b`) | `src/components/visualizers/AmbaFamilyExplorer.tsx` | 1 |

9 embeds in 8 lesson files: I-SV-4C `index.mdx` (`BindDirectiveVisualizer@346`), I-SV-6 `index.mdx`
(`GenerateElaborationVisualizer@438`), I-SV-8 `index.mdx` (`PowerDomainVisualizer@302`), E-PWR-1 `index.mdx`
(`PowerDomainVisualizer@169`), A-UVM-4A `index.mdx` (`RalRegisterMapVisualizer@406`), A-UVM-4B
`frontdoor-vs-backdoor.mdx` (`RalRegisterMapVisualizer@271`), A-UVM-4B `explicit-vs-implicit.mdx`
(`RALPredictorVisualizer@237`), A-UVM-4B `index.mdx` (`RALPredictorVisualizer@649`) and B-AMBA-1 `index.mdx`
(`AmbaFamilyExplorer@633`). No lesson changed since the base. No test file changed.

### Gate record (wrap job, 2026-12-16)

Every line is the last line of an unmodified run on the branch head `88a6597e`,
`node scripts/figure-gates.cjs <lesson> --base ed12fb1925789a24524105cd382ce24e9d9eb744 --url http://127.0.0.1:3210
--only '<id>'`, through `scripts/browser-slot.sh`, one at a time. **7 of 9 embeds pass.**

| Embed | Last line | Notes |
|---|---|---|
| `PowerDomainVisualizer@302` (I-SV-8) | `FAIL — 1 of 11 gates failed` | G14 "first drawing pixels (0.00% changed (floor 5.5%))", 1440 dark and light. All other gates pass: G5 200 texts min 6.01:1, 108 marks min 4.02:1; G6 0; G7 0 new. Kit notes: G5 kit `CycleWaveform` grid lines (`stroke-muted-foreground/25`) 1.45:1 in light; G15 kit `Select` edge. |
| `PowerDomainVisualizer@169` (E-PWR-1) | `FAIL — 1 of 11 gates failed` | The same G14 finding and the same figures as @302. |
| `BindDirectiveVisualizer@346` (I-SV-4C) | `PASS — every required gate passed` | G5 84 texts min 6.09:1, 48 marks min 4.22:1. REVIEW G14 "No drawing isolated…", 1440 both themes (S1). |
| `GenerateElaborationVisualizer@438` (I-SV-6) | `PASS — every required gate passed` | G5 60 texts min 5.59:1, 12 marks min 4.46:1. REVIEW G14 as above (S1). |
| `RALPredictorVisualizer@237` (A-UVM-4B explicit-vs-implicit) | `PASS — every required gate passed` | G5 294 texts min 4.89:1, 78 marks min 3.75:1; G17 16 views 0 findings. Kit notes G12 (kit `BlockDiagram` labels on its own lines). NOTE G7 19 existing palette classes on untouched lines (two changed files: this one and the shared part). |
| `RALPredictorVisualizer@649` (A-UVM-4B index) | `PASS — every required gate passed` | The same figures as @237. |
| `AmbaFamilyExplorer@633` (B-AMBA-1) | `PASS — every required gate passed` | G5 488 texts min 4.78:1, 412 marks min 3.33:1. REVIEW G14 as above (S1). |
| `RalRegisterMapVisualizer@406` (A-UVM-4A) | `PASS — every required gate passed` | G5 342 texts min 4.89:1, 126 marks min 3.75:1. REVIEW G14 as above (S1). NOTE G7 12 existing palette classes on untouched lines. |
| `RalRegisterMapVisualizer@271` (A-UVM-4B frontdoor-vs-backdoor) | `PASS — every required gate passed` | The same figures as @406. |

At the start of the runs memory free was 49%, swap used 7.2 GB, disk free 31 GB and the load average 6 to 12; no run timed out or lost its browser.

### Checks at the end of the job

- `npx tsc --noEmit -p .`: rc 0, no output.
- `eslint --max-warnings 0` on the six changed `.tsx` files: rc 0.
- `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1` on the touched components' tests and the
  a11y source test: `tests/components/visuals/PowerDomainVisualizer.test.tsx`,
  `tests/components/visuals/BindDirectiveVisualizer.test.tsx`,
  `tests/components/visuals/GenerateElaborationVisualizer.test.tsx`, `tests/components/RALPredictorVisualizer.test.tsx`,
  `tests/components/AmbaFamilyExplorer.test.tsx`, `tests/components/RalRegisterMapVisualizer.test.tsx`,
  `tests/amba-curriculum-content.spec.ts`, `tests/lib/block-diagram-overlap.test.ts`,
  `tests/components/a11y-phase0.test.tsx`: 9 files, 73 of 73 tests pass. No expectation changed.
- Literal palette classes (the gate's `literalColours()`), base then now: `PowerDomainVisualizer` 38 to 0,
  `AmbaFamilyExplorer` 39 to 0, `BindDirectiveVisualizer` 12 to 0, `GenerateElaborationVisualizer` 4 to 0,
  `RalRegisterMapVisualizer` 56 to 12, `RALPredictorVisualizer` 26 to 7. The 19 left are the Debug suspect buttons on the
  dark code screen and the shared `UvmLog` severity colours, on untouched lines (no code-screen token yet).

### Heights

Every default state is on its reserved height (`lazy-mdx-interactives.ts`) at 390 and 1440 in both themes. One operated
state grows: `PowerDomainVisualizer` at 390 after the lock-in, +163 px (4597 to 4760, tallest step 4623 to 4786), because
its schematic was recomposed so that its text (about 7 to 8 px at the base) reaches 11 px. At 1440 nothing grows. The
other components' captured states are within 2 px of base. Some operated states (the clash and wrong-answer states of
`BindDirectiveVisualizer`, the runtime view of `GenerateElaborationVisualizer`, Debug and broken-step states of
`RALPredictorVisualizer`, Build-your-own of `PowerDomainVisualizer`, ACE with DMA revealed of `AmbaFamilyExplorer`) have
after heights only, from scratch Playwright runs; no base was taken. Details in each section.

## How the evidence was taken

- Every browser job (captures, gate runs, scratch Playwright scripts) went through `scripts/browser-slot.sh`, one at a
  time per job, against the worktree's dev server on port 3210. No job had to wait on memory, swap or disk.
- BEFORE captures were taken by the setup job with `figure-capture --states all` at 390 and 1440 in both themes. AFTER
  captures were taken by each component job the same way, with compare sheets, plus `operated/` scratch-script states
  for what the capture tool does not reach. Captures are not committed; after the wrap only the AFTER contact sheets are
  kept under `test-results/design-previews/batch-7/<Component>/after/`.
- The words-and-behaviour proof is a jsdom walk per component: the base file (`git show ed12fb19:...`) and the new file
  side by side, each in its own `form`, seeded walks over every enabled control, comparing text, every attribute but
  `class`, `style` and `data-fig-*`, form values, checked and disabled state, the whole text and focus after every
  action, with a planted change in the base copy caught by every walk. Totals: `RalRegisterMapVisualizer` 1,200 steps,
  `RALPredictorVisualizer` 1,200 (over the shared part) and 1,600 (its own file), `BindDirectiveVisualizer` 1,440,
  `GenerateElaborationVisualizer` 1,440, `PowerDomainVisualizer` 1,200, `AmbaFamilyExplorer` 1,600: 0 differences in
  each. The scripts are scratch files, not committed. The `RALPredictorVisualizer` review fix (`88a6597e`, one prop and
  one class string on the ring overlay) was not walked again; its diff changes no text, attribute or handler.
- An independent review looked at the rendered pages through three lenses (art, robustness, code), after the component
  jobs; a fix job took the faults; a checker measured the result on the page (see "Independent review").

## Rules applied to all

- No word, `aria-*` value, role, title, test id, form value or behaviour changes in any state (proof above).
- The default state keeps its outer height; an operated state grows only where text under 11 px had to become legible
  (one case, `PowerDomainVisualizer` at 390).
- Every `VisualFrame` gets `fig-panel`. Containers and screens are wells; parts are objects. The focal part takes its hue
  at full strength, is raised and carries a 2.5 px focal ring that takes no layout; other parts rest at 40% (S3).
- One focal part at a time, taken from the lesson's words, and it moves on the reveal through a `RevealSignal` child
  mounted inside the kit `PredictionPrompt`'s revealed content (the batch 6 `SchedulerLoopView` pattern). The shared
  `RalRegisterMapVisualizer` pieces declare no focus, so `RALPredictorVisualizer` names its own.
- The focal ring is a `border-fig-generic` overlay (an absolute, `aria-hidden` span with `data-fig-focus`), never on a
  `<button>` or a `<figure>` (S4). Around a dark code screen it stands 5 px outside the screen (`-inset-[5px]`) so it is
  measured against the panel. `PowerDomainVisualizer` is the exception: its focal part is an SVG cell, ringed by a
  `stroke-foreground` `<rect>`.
- Colour only through the figure tokens and the protected role and state hues. Testbench parts are amber, register-model
  parts teal, design parts violet, interfaces indigo, active cyan, error rose, ok emerald. Info blue is not used as a
  figure state; neutral endings and "works, but" notes are neutral (S10).
- Code, logs and traces stay the dark code screen in both themes (S5).
- A well or screen on the amber prediction card is opaque (S7); trays and wells are recessed, opaque, with a
  `border-border` hairline (S12).
- Controls (S2, S14): action buttons keep the filled `bg-primary` look and `min-h-10`; checkboxes and radios
  `accent-primary`; a selected choice card `border-primary bg-primary/10`. Class constants stay plain strings (S9).
- Kit parts keep their own look (S8); what is seen in the old look is listed as kit requests.
- Not edited: the kit, `lazy-mdx-interactives.ts`, the lesson MDX, the gate, its exceptions file, existing baselines,
  `TASKS.md` and the figure tracker files.

## Decisions a reviewer may want to overturn

- **The focal ring is `border-fig-generic`, not the foreground colour S11 asks for**, in five of the six files: G17
  measures only borders whose class is a figure token (`border-fig-*`), so a `border-foreground` ring reads as "no
  measurable outline" (seen in `AmbaFamilyExplorer` and `BindDirectiveVisualizer`). `PowerDomainVisualizer` uses a
  `stroke-foreground` rect in its SVG, so the batch has two focal-ring colours. A gate change (measure a
  `border-foreground` ring) would let the rings follow S11.
- **Taller operated state for a legible schematic**: `PowerDomainVisualizer` at 390, +163 px. The alternative is a
  sideways-scrolling schematic at the base's size.
- **Hues changed meaning**: `BindDirectiveVisualizer` bound `chk_inst` nodes amber (testbench), not violet, and rose in
  the name-clash state; `GenerateElaborationVisualizer` elaborated instances amber, not emerald; `RalRegisterMapVisualizer`
  RAL tag teal (was cyan); `PowerDomainVisualizer` domains neutral wells (were emerald and sky), the isolation cell cyan
  while it clamps (was amber), RET violet (was emerald), boundary wires indigo (were cyan); `AmbaFamilyExplorer` channels
  indigo (were sky and violet), optional and limited chips neutral (were amber), "Works, but pays for" neutral (was
  amber).
- **A rejected or review-failed fix is rose where it was amber**: `RalRegisterMapVisualizer` and `RALPredictorVisualizer`
  Debug. For three of the four fixes this puts "✓ no UVM_ERROR in either check" on a rose body (review finding).
- **Focal parts chosen**: the whole value table in `RalRegisterMapVisualizer` (not the mirrored column alone, which
  cannot carry one outline without changing the shared table's props); the env wiring code before the reveal in
  `RALPredictorVisualizer` (the question is the kit's), and the ring staying on the Debug code after a fix is chosen; the
  whole hierarchy well after the reveal in `BindDirectiveVisualizer` (not the bound node chip); the `top_cpu_out` cell in
  `PowerDomainVisualizer`; the channel strip, then the best-fit card, in `AmbaFamilyExplorer`.
- **Owner tags 11 px below 640 px only**: `RalRegisterMapVisualizer`'s TB, RAL and DUT tags stay 9 px (the kit's tag
  size) from `sm` up.
- **Literal classes kept on the dark code screen**: the Debug suspect buttons and `UvmLog` severity colours (19 classes),
  as in other restyled users of the same pattern; there is no code-screen token.

## Components

One section per component, built from `batch-7.parts/<Component>.md` (kept). Each section is the component job's own
write-up; the `RALPredictorVisualizer` section includes the review fix.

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

## GenerateElaborationVisualizer

Commit `6d653806`. File: `src/components/visuals/GenerateElaborationVisualizer.tsx`. Unit tests
`tests/components/visuals/GenerateElaborationVisualizer.test.tsx` unchanged. Base commit for every gate run:
`ed12fb1925789a24524105cd382ce24e9d9eb744`. No other source, test, lesson, kit, gate, exceptions or baseline file was
edited. The kit parts it uses (`VisualFrame`, `CodeTrace`, `PredictionPrompt`, `SegmentedControl`) keep their own look.

### Idea and focal part

- **Embed:** `content/curriculum/T2_Intermediate/I-SV-6_Compiler_Directives_and_Generates/index.mdx` @438.
- **The lesson's words:** "change `NUM_CH` and predict the path of the last checker before you reveal the elaborated
  hierarchy. Next, untick the loop label and read the construct comment on the loop line". After the embed: "The
  label names the block, and the genvar value indexes it."
- **Idea:** the loop's label (or, without one, its place among the generate constructs) names the block, and the
  genvar indexes it; that gives the path of each checker before time 0.
- **Focal part:**
  - Generate view, before the reveal: the source with the loop line and its construct comment, the thing the learner
    reads to predict. Ring 5 px outside the dark code screen.
  - Generate view, after the reveal: the path the question asks about (`tb_top.<block>[NUM_CH-1].chk_inst`) in the
    elaborated hierarchy, at full strength with the ring; the other instances rest at 40%.
  - Runtime view: the runtime execution panel ("One process repeats these steps"), ring inset on its well.
  - One ring per state. A `RevealSignal` inside the revealed content tells the panel to move the ring, the same pattern
    as BindDirectiveVisualizer and RalRegisterMapVisualizer in this batch.

### What changed

Literal palette classes went from 4 matches to 0. G7 reports 0 new literal paints.

- **Panel.** `VisualFrame` gets `fig-panel`.
- **Focal ring.** `FocalRing` is an empty `aria-hidden` span with `data-fig-focus`, absolutely positioned, `!m-0` (the
  runtime well is a `space-y-2` box, whose sibling margin first pushed the ring 8 px down; seen on the page and fixed).
  2.5 px `border-fig-generic` outline, a soft shadow and a glow; no layout, no text.
- **Elaborated instances.** Were `border-emerald-500/50 bg-emerald-500/10` (emerald means match or ok, which these
  are not). Now testbench objects (every source line carries the TB tag): `border-fig-amber` with an opaque `bg-card`
  base under the amber body gradient (S7: they sit on the amber prediction card), the object rim and shadow. The asked
  path is at full strength and raised (shadow 7); the others at 40% (S3). Text stays the foreground colour.
- **Runtime execution panel.** Was `border-border bg-card`; now a recessed opaque well (`--fig-well` over `bg-card`,
  inset shadow, `border-border` hairline; S12).
- **Checkboxes.** `accent-amber-500` became `accent-primary` (S14).
- **Unchanged.** Words, aria values, roles, titles, test ids, element order, border widths and paddings. The code screen
  stays the dark code screen in both themes (S5). The stepper buttons keep their site look (S2).
- **Added elements:** a `relative` wrapper `<div data-fig-wrap>` around the `CodeTrace`, the `FocalRing` span (three
  places, one shown at a time), `RevealSignal` (renders nothing). The instance `li` and the runtime well gained
  `relative`.

### Proof (words and behaviour)

Scratch files in git-ignored `test-results/proof-gen/`, not committed. In jsdom the base file
(`git show ed12fb19:…`) and the new file render side by side, each in its own `<form>`. 12 seeded walks of 120 actions
over every enabled control (view switch, both channel buttons, both checkboxes, the four options, lock in, reveal,
the assumptions disclosure), the same action on both trees. After every action: every element's own text, every
attribute except `class`, `style` and `data-fig-*` (React ids normalised), form value, checked and disabled state, the
whole text, and the focused element.

**Result: 1,440 steps, 415 distinct states, 0 differences, 0 focus differences** (run again after the last edit, same
result). The check catches a change: with a double space planted in one revealed string of the base copy, all 12 walks
reported a difference.

Unit tests: `GenerateElaborationVisualizer.test.tsx` and `a11y-phase0.test.tsx`, 20 of 20 pass, no expectation changed.
`eslint --max-warnings 0` on the component and its test: clean. `npx tsc --noEmit -p .`: 0 errors.

### Heights

Reserved: 1229 at 390, 859 at 1440. From `scripts/figure-capture.cjs --states all`, identical in both themes:

| State | 390 before | 390 after | 1440 before | 1440 after |
|---|---|---|---|---|
| default | 1229 | 1229 | 859 | 859 |
| assumptions open (s01 to s05) | 1365 | 1365 | 947 | 947 |
| EN_COV block first (s06, s07) | 1509 | 1509 | 1067 | 1067 |
| lock in prediction (s08, revealed) | 1823 | 1823 | 1293 | 1293 |

Runtime view (scratch Playwright script, after the change, both themes): 945 at 390 and 689 at 1440 with NUM_CH 2;
1017 and 729 with NUM_CH 4. I did not capture the base for the runtime view; no class that affects size changed there
(the well keeps `border` and `p-3`; the ring is absolute). No operated state grew.

### Evidence

`test-results/design-previews/batch-7/GenerateElaborationVisualizer/after/` (not committed):
`I-SV-6_Compiler_Directives_and_Generates/` has 36 captures (390 and 1440, both themes, default and 8 states), sheets
and before|after compare sheets; `operated/` has the runtime view at 390 and 1440 in both themes.

Looked at: the light compare sheet; 1440 light and dark revealed (s08); 390 light revealed; runtime 1440 light and
390 dark (round 1, ring 8 px low) and 390 light (round 2, fixed). The `!m-0` edit came after the 36 captures; it only
affects the runtime ring (the other two rings have no `space-y` parent), and the runtime view was captured again after
it. The operated screenshots at 390 show the site's sticky header over the top of the panel; that comes from the
script's scrolling.

### Gate

`node scripts/figure-gates.cjs content/curriculum/T2_Intermediate/I-SV-6_Compiler_Directives_and_Generates/index.mdx
--base ed12fb19… --url http://127.0.0.1:3210 --only 'GenerateElaborationVisualizer@438'`, an unmodified run after the
last edit.

- **Result:** `PASS — every required gate passed`.
- G2 0 differences; G5 60 texts (min 5.59:1), 12 marks (min 4.46:1), 0 below floor; G6 0 under 11 px; G7 0 new literal
  paints; G11 to G17 0 findings.
- **REVIEW:** G14 "No drawing isolated in the default state or after the first reveal" at 1440 in both themes. Accepted
  under S1.

### Decisions a reviewer may want to overturn

- **Instance hue.** Elaborated instances are amber (testbench), where the base had emerald. `tb_top` and every line
  in it carry the TB tag; emerald would claim a match.
- **Focal after the reveal is the answer path.** The ring and full strength go to the path the question asks about.
  It is shown only after the learner commits or reveals, so it gives nothing away.
- **Moving focal part.** Source before the reveal, the asked path after it, the execution panel in the runtime view.
- **Ring colour and place.** Secondary neutral (`fig-generic`), as the sibling components of this batch, because the
  gate measures only `fig-` colour borders; 5 px outside the code screen, 4 px outside the asked chip, inset on the
  runtime well.
- **In dark mode** the focal chip's full-strength amber body differs little from the resting chips; the ring and the
  deeper shadow carry the focus.

### Unresolved

- No base capture of the runtime view (see Heights).
- At 1440 the option label `tb_top.gen_chk[1].chk_inst` and the ✕ beside it touch the option card's right edge, as at
  the base. That is the kit `PredictionPrompt`'s layout (S8), left unchanged; kit request.
- The kit `PredictionPrompt` still paints its option states with literal amber, emerald and rose classes (S8, kit
  request).
- The NUM_CH stepper buttons are `h-9 w-9` (36 px), as at the base; they never had `min-h-10`, and I did not change
  control sizes.

## RALPredictorVisualizer

Commit `4b8581e0`. File: `src/components/visuals/RALPredictorVisualizer.tsx` (only this file). Base commit for every
gate run: `ed12fb1925789a24524105cd382ce24e9d9eb744`. It uses the shared part `RalRegisterMapVisualizer`
(`RegisterValueTable`, `StepCard`, `UvmLog`), already restyled in `838eaa9b`, and the kit parts `BlockDiagram`,
`CodeTrace`, `HintLadder`, `PlaybackControls`, `PredictionPrompt`, `SegmentedControl` and `VisualFrame`, which keep
their own look. No test, lesson, kit, gate, exceptions or baseline file was edited.

### Idea and focal part per embed

- **A-UVM-4B `explicit-vs-implicit.mdx` @237.** The words: "Set auto-predict to 0 and the predictor to *none* ...
  decide what `ral.CTRL.get_mirrored_value()` returns before you commit", and the debrief: "Firmware traffic reaches
  the mirror only through the predictor." Idea: the env's wiring decides which path, if any, carries an access back to
  the mirror. Focal part: before the reveal, the generated env wiring (the `connect_phase` code that sets
  auto-predict and connects the predictor); after the reveal, the register access path diagram that shows the path.
- **A-UVM-4B `index.mdx` @649.** The words send the learner to "Debug: the mirror never updates": "predict which line
  of `connect_phase` is the culprit". The default state is the same Experiment mode as @237 (same focal parts). In
  Debug mode the focal part is the env's `connect_phase` code with its suspect buttons.

### What changed in the look

- **Panel.** `VisualFrame` takes `fig-panel`. No size change.
- **Focal part.** A `FocalRing` (the same as the shared part's): an empty `aria-hidden` span with `data-fig-focus`,
  absolutely over a `relative` wrapper, 2.5 px `border-fig-generic`, raised with a soft neutral glow; no layout, no
  text. Declared once per state: `env-wiring` over "Generated env wiring" until the prediction is revealed (a
  `RevealSignal` inside the revealed content, as in the shared part); `access-path` over the `BlockDiagram` after the
  reveal; `connect-phase` over the Debug code. Not on a button and not on a `<figure>` (S4).
- **Modes table** ("Three ways the mirror gets updated"): opaque neutral glass readout (`bg-card`, the quiet gradient,
  lit rim and soft shadow, `border-border`), was `border-border/70` on the page.
- **Path step narration** (on the amber prediction card, so opaque, S7): an active step is cyan at rest strength
  (0.4 of the object alphas, `border-fig-cyan`); a broken step rose (error); a "not involved" step a recessed neutral
  well. Was cyan / rose / muted at 6-10% alpha over the amber card.
- **Debug.** "✓ Found it" / "✕ Not this one" take `text-fig-emerald-text` / `text-fig-rose-text`. A chosen fix card
  takes `border-primary bg-primary/10`, its radio `accent-primary` (S14; were cyan). The rerun verdict is opaque at rest:
  emerald when every probe passes and the review accepts it, rose otherwise (was amber); the probe glyphs ✓/✕ on that
  body take the foreground colour (S15; were emerald/rose text).
- **Kept.** The suspect buttons on the dark code screen keep their literal look (`border-amber-400`, `slate-*`,
  `ring-cyan-300`), as in the shared part and the other restyled users of the pattern: there is no code-screen token.
  The code screens, the log and the diagram are the kit's.
- No word, aria value, role, title, test id, border width, padding or element order changed. Added elements: three
  `relative` wrapper divs (around the env wiring, around the diagram, and the Debug code's existing wrapper took
  `relative self-start`), three `FocalRing` spans and `RevealSignal` (renders nothing).

### Proof (words and behaviour)

In jsdom (scratch in the git-ignored `test-results/proof-ralpred/`, not committed): the base file
(`git show ed12fb19:src/components/visuals/RALPredictorVisualizer.tsx`, wired to the base shared part) and the new
file (with the current part), each in its own `<form>`. Eight seeded walks of 200 actions over every enabled control
(clicks, selects, text values; fake timers advanced 1.2 s between actions), the same action on both trees, compared
after every action: every element's own text, every attribute except class, style and `data-fig-*`, input value,
checked and disabled state, the whole text, and the focused element. The component has no props, so both embeds are
one configuration.

- **1,600 steps, 254 distinct states, 0 differences, 0 focus differences.**
- The check catches a change: with one extra space in the base copy's "Why: " label, all eight walks reported a
  difference.

Unit tests `tests/components/RALPredictorVisualizer.test.tsx`, `tests/lib/block-diagram-overlap.test.ts` and
`tests/components/a11y-phase0.test.tsx`: 38 of 38 pass, unchanged. `eslint --max-warnings 0` on the file: clean.
`npx tsc --noEmit -p .`: 0 errors.

### Heights

Reserved: mobile 2004, desktop 1339. Measured with `scripts/figure-capture.cjs` (`--states all`, 390 and 1440, both
themes), before vs after:

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 2004 | 2004 | 1339 | 1339 |
| "Assumptions and limits" open, picks | 2324 | 2324 | 1483 | 1483 |
| "Lock in prediction", "Play" | 3597 | 3596 | 2679 | 2679 |
| "Pause", "Play" (2) | 3617 | 3616 | 2679 | 2679 |
| speeds 0.5x / 1x / 2x | 3637 | 3636 | 2679 | 2679 |

Every state captured under the same label in both runs is within 1 px, both embeds, both themes. The two runs did not
reach the same states after "Play" (2): the base run pressed "Next path step" up to three times, the after run got
fewer, because "Play" runs on wall time and the tool's walk depends on when playback ends. At 390 the after run's
"Next path step" state is 3636 where the base run's is 3617: they show different path steps (a later step has a longer
narration), not a size change; the jsdom walk above shows the same text in every step.

Debug and a broken-wiring step (scratch Playwright, after only; there is no base capture of these states):
broken step 6 of 7 with the predictor "built, not connected" 3161 (390) / 2456 (1440); Debug start 1613 / 1072;
wrong suspect 1689 / 1108; a fix chosen 2279 / 1494 (rejected), 2279 / 1474 (accepted). No class that sets a size
changed in these states.

### Evidence

`test-results/design-previews/batch-7/RALPredictorVisualizer/after/` (not committed): both embeds (`--states all`,
390 and 1440, both themes, 58 and 62 images with sheets) and `operated/` (the Debug and broken-step states above).
Looked at: both default sheets, 1440 dark revealed playback, 390 light revealed, 390 dark broken step, 1440 light
Debug with a rejected fix. The `operated/` images taken of an element taller than the window show the site's sticky
header painted over part of the visual; that is the screenshot method, not the component.

### Gates

From unmodified runs after the last edit, `--base ed12fb1925789a24524105cd382ce24e9d9eb744`:

- `explicit-vs-implicit.mdx --only RALPredictorVisualizer@237`: `PASS — every required gate passed` (G2, G5 min
  4.89:1 text / 3.75:1 marks, G6, G7, G11-G17).
- `index.mdx --only RALPredictorVisualizer@649`: `PASS — every required gate passed` (same figures).
- KIT NOTES only, both embeds: G12 edge labels of the kit `BlockDiagram` touching its own lines (kit); G5 the kit
  diagram's muted container fills in light; G17 "2.81:1 default focal outline" in light for the `env-wiring` ring
  (the neutral `border-fig-generic` ring against the page, a note and not a finding).
- G7: 19 existing literal palette classes on untouched lines (the suspect buttons and the shared part's log), 0 new.

### Decisions a reviewer may want to overturn

- Before the reveal the focal part is the env wiring code, not the prediction question: the question is the kit's
  `PredictionPrompt` (its own look), and the wiring is what the learner changes to decide the answer.
- A ring around a dark code screen (env wiring, Debug `connect_phase`): the screen itself is untouched (S5).
- In Debug the ring stays on the code after the culprit is found, while the verdict below changes.
- A rejected fix's verdict is rose where it was amber (as in the shared part's Debug).
- The probe glyphs ✓/✕ on the verdict body are foreground, not emerald/rose (S15).

### Unresolved

- At 390 the modes table scrolls sideways inside its box, so only "Mode" and "Turn it on" show (as at the base, S17).
- At 390 the kit `BlockDiagram` scales down to the column and its labels are small (kit; the diagram props and minWidth are unchanged from the base). Kit request:
  a phone layout for wide block diagrams.
- The suspect buttons on the code screen keep literal palette classes (no code-screen token).
- The Debug and broken-step states have no base capture; their heights are reported after only.

### Review fixes

- Fault (default focal ring on the code screen, light): the `env-wiring` ring (Experiment, before the reveal) and the
  Debug `connect-phase` ring were `inset-0` overlays on the edge of the dark CodeTrace screen; in light the ring read as
  the screen's own rim (G17 noted 2.81:1). `FocalRing` now takes `onScreen`: around a code screen the ring stands 5 px
  outside it (`-inset-[5px] rounded-[16px]`, as in BindDirectiveVisualizer and GenerateElaborationVisualizer), on the
  panel. Both code-screen rings use it; the diagram ring (`access-path`) is unchanged. No word, role, aria value or
  behaviour changed; the ring takes no layout, so no height changed.
- Looked at: default state of @237 at 390 and 1440, both themes (ring clear of the screen, not clipped at 390); default
  and first operated states of @649 at 390 and 1440, both themes; the Debug state (scratch Playwright script, 390 and
  1440, both themes): the ring sits in the 12 px grid gap beside the register table and clears it. Images in
  `test-results/design-previews/batch-7/RALPredictorVisualizer/fix1/` (not committed).
- Gates, `--base ed12fb1925789a24524105cd382ce24e9d9eb744`: `explicit-vs-implicit.mdx --only RALPredictorVisualizer@237`
  and `index.mdx --only RALPredictorVisualizer@649` both `PASS — every required gate passed` (G5 min 4.89:1 text /
  3.75:1 marks, G17 16 views 0 findings). The G17 2.81:1 focal-outline note is gone; the kit notes (G5, G6, G12 of the
  kit BlockDiagram) and the G7 note of 19 existing palette classes remain as before.
- The gate does not reach the Debug state; the Debug ring was checked on the captures only.
- Tests: `tests/components/RALPredictorVisualizer.test.tsx`, `tests/lib/block-diagram-overlap.test.ts`,
  `tests/components/a11y-phase0.test.tsx` 38 passed; eslint clean; tsc no errors.

## PowerDomainVisualizer

Commit `4e279d72`. File: `src/components/curriculum/interactives/visuals/PowerDomainVisualizer.tsx`. Base commit for
every gate run: `ed12fb1925789a24524105cd382ce24e9d9eb744`. No other source file, test, lesson, kit, gate, exceptions or
baseline file was edited. The kit parts it uses (`VisualFrame`, `SegmentedControl`, `PredictionPrompt`,
`PlaybackControls`, `CodeTrace`, `ValueChip`, `CycleWaveform`) keep their own look.

### Idea and focal part

- **I-SV-8 @302.** The words before the embed: "before you press play, write down the first step at which the
  always-on side (`top_out`) shows X". The debrief names that step for each preset.
- **E-PWR-1 @169.** "At which step does PD_TOP first see X, and does `ctx` come back as 8'hA5 at the end?"
- Idea (both): the order of the PMU actions decides whether X ever crosses into the always-on domain. The part that
  carries the point is the value PD_TOP receives, `top_cpu_out`, in the schematic. That value cell is the focal part
  in both embeds. Before the reveal no drawing is shown, so the default state has no focal declaration.

### What changed

Every colour is now a figure token, a protected role or state hue, or a site token. The base had 38 literal colour
matches and no figure tokens; the file now has 0 literal palette classes and no `rgba()` (G7: 0 new literal paints).

- **Panel.** `VisualFrame` gets `fig-panel` (the tier field). No size change.
- **The schematic, recomposed.** Before, it was 360 x 210 units with text at 8.5 to 12 units, which came out at about
  7 to 8 px at 390 and about 8 to 11 px at 1440. Now it is 300 x 336 units, stacked in the order the value flows: the
  switch, PD_CPU, the isolation cell, then PD_TOP. Its smallest text is 11.5 units (G6: 0 phone samples under 11 px).
  Every `<text>` keeps its words, its order in the DOM and its condition. The `role="img"` and its `aria-label` are
  the same. It sits on an opaque screen (`bg-card`, `border-border`, rounded), so the amber prediction card does not
  show through it (S7).
  - The two domains are recessed wells (`fig-well stroke-fig-generic`). Before, PD_TOP was emerald and PD_CPU sky.
    Neither colour has a protected meaning for "always on" or "switchable", so both domains are now neutral. PD_CPU
    keeps its dash while its supply is off.
  - The **focal part**, the `top_cpu_out` cell, is drawn at full strength in the indigo body (a multi-bit value) with a
    2.5 px outline. It is raised (offset 7) with an indigo glow, and it carries a 2 px foreground ring
    (`data-fig-focus="top-cpu-out"` on that ring's `<rect>`). The ring takes no layout. When the cell is X, the rose
    hatch covers its body, and its outline and glow turn rose (error). The ring stays the same.
  - `ctx`, `scratch` and the retention element `RET (VDD_LV)` are design registers. They are violet at rest (40%),
    with the lit rim and a soft shadow. Before, `ctx` and `scratch` were violet and `RET` was emerald. An X value is
    the rose hatch (`fill-fig-rose-fill` and `stroke-fig-rose`; before, these were literal `rgba()`) with a rose
    outline.
  - The isolation cell is cyan (active) at full strength while it clamps. While it passes, it is neutral glass.
    Before, it was amber.
  - The boundary wires are indigo data lines with a lit trace band, and rose where the value is X. Before, they were
    cyan. The switch's stub is cyan when closed (`pwr_en=1`) and dashed slate when open.
  - "◆ save" and "◆ restore" are badge text in `fill-fig-amber-text`. "✕ X reached PD_TOP" is `fill-fig-rose-text`.
- **Outcome line.** It is opaque and at rest: emerald for the clean outcome (ok) and rose otherwise (error, S10). Its
  text and glyph are the foreground colour (S15). Before, the text was emerald or rose on the bare card.
- **Narration (What and Why) and the assertion list.** Both are opaque neutral glass readouts with the lit rim and a
  soft shadow. Before, they were translucent (`bg-background/50`) or bare. A failing assertion takes
  `text-fig-rose-text`.
- **Sequence chips.** Opaque neutral glass. Before, they were translucent.
- **Build-your-own buttons.** Unchanged. They keep the site's secondary look and `min-h-10` (S2).
- No word, aria value, role, title, test id, form value or behaviour changed. The elements added are all `aria-hidden`
  paint: gradients, filters, shadow and glow groups, body and rim rects, and the focal ring.

### Proof (words and behaviour)

The proof ran in jsdom, with a scratch vitest config and test in the git-ignored `test-results/proof-pdv/` (not
committed). It rendered the base file (`git show ed12fb19:…`) and the new file side by side, each in its own `<form>`.
Eight seeded walks of 150 actions each ran over the enabled controls: clicks, ArrowRight and End keys, select changes
and range changes. Fake timers advanced 1.2 s after every action. After every action the two trees were compared on
every element's own text, every aria-*, role, title, test id, id, for, type, name, value, href, disabled and tabindex
attribute (React ids normalised), every input's value and checked state, every button's disabled state, and the whole
text. Elements inside `.fig-fx` and the focal ring were left out, and so were paint-server ids in `<defs>`.

- **1,200 steps, 219 distinct states, 0 differences.**
- The check catches a change: with "always on (VDD)" changed to "always-on (VDD)" in the base copy, it reported 966
  differences.

Unit tests: `tests/components/visuals/PowerDomainVisualizer.test.tsx`, 5 of 5 pass, and no expectation changed.
`eslint --max-warnings 0` on the file: clean. `npx tsc --noEmit -p .`: clean.

### Heights

Heights were measured with `scripts/figure-capture.cjs` (CSS px). The reserved height is 1109 at 390 and 712 at 1440.
The numbers are the same for both embeds and both themes.

| State | 390 before | 390 after | 1440 before | 1440 after |
|---|---|---|---|---|
| default | 1109 | 1109 | 712 | 712 |
| assumptions open / preset chosen / option picked | 1489 | 1489 | 900 | 900 |
| locked in (step 0) | 4597 | 4760 | 3261 | 3261 |
| later steps (tallest captured) | 4623 | 4786 | 3261 | 3261 |

- At 390, the operated states grow by 163 px. The cause is the recomposed schematic, which was resized so that its
  text, under 11 px before, became legible.
- At 1440 nothing grows, because the UPF trace in the right-hand column sets the row height.
- Build-your-own, captured by a scratch script: 4297.6 at 390 and 3025 at 1440, with no base measurement of that
  state.

### Evidence

All evidence is in `test-results/design-previews/batch-7/PowerDomainVisualizer/` (not committed):

- `after/<lesson>/` holds 390 and 1440 in both themes: the default state, then the states the tool reaches (the
  prediction picks, lock in, play, pause, next step, the speeds). Each lesson has a `compare--…--{dark,light}.png`
  sheet against `before/`.
- `after/operated/` holds scratch Playwright captures:
  - "Power off before isolation" at step 2, which shows X reaching PD_TOP with the focal cell hatched rose.
  - Build-your-own after "+ Power off", in all four views.

I looked at the compare sheets, the 1440 dark and light operated states, the 390 dark and light schematic and
readouts, the four X-state schematics and the 1440 light Build-your-own state.

### Gates

These are unmodified runs after the last edit, with `--base ed12fb1925789a24524105cd382ce24e9d9eb744`.

- **I-SV-8 @302** (`--only PowerDomainVisualizer@302`):
  - G2, G5 (min 6.01:1 text, 4.02:1 marks), G6 (0 phone samples under 11 px), G7, G11, G12, G13, G15, G16 and G17
    pass.
  - G14 fails on "first drawing pixels 0.00% changed" at 1440 in dark and light.
- **E-PWR-1 @169** (`--only PowerDomainVisualizer@169`): the same result. Every gate passes except G14, with the same
  two "first drawing pixels 0.00%" findings.
- **Why G14 fails.** No drawing shows before the reveal, so the gate takes its art after the reveal. A scratch check
  found two parts there: this schematic (not kit) and the kit `CycleWaveform` (`data-figure-kit`). The gate scores the
  smallest change over any pair of parts. The kit waveform is unchanged, so the score is 0.00%. This is S1 (the drawing
  is the diagram kit's `CycleWaveform`), and I did not chase it.

### Decisions a reviewer may want to overturn

- **The schematic was recomposed** from side by side to a vertical stack, 300 units wide. This is the only way the
  text reaches 11 px at 390 without a sideways scroll. It costs 163 px in the operated states at 390.
- **The domains are neutral wells.** PD_TOP was emerald and PD_CPU sky, and neither hue means "always on" or
  "switchable".
- **The isolation cell is cyan (active) while it clamps.** It was amber, which means Z or testbench.
- **`RET` is violet (a design register on the always-on supply).** It was emerald. "Retention register" is the case
  DESIGN.md section 13 names as design.
- **The boundary wires are indigo (multi-bit data).** They were cyan, which means logic 1.
- **The focal ring is the foreground colour** (S11). The cell inside it keeps indigo, or rose when it is X.

### Unresolved

- G14 "first drawing pixels 0.00%" on both embeds, accepted under S1 (the kit `CycleWaveform`).
- The capture tool's walk never selects a preset where X reaches PD_TOP. I checked that state with a scratch script
  instead ("Power off before isolation", step 2). The same script's first attempt to pick "Release isolation before
  restore" did not take: the capture shows the default preset. I did not retry it.
- The amber prediction card, the Predict chip and the playback controls are kit parts and keep their look.

## AmbaFamilyExplorer

Commit `51d6a01b`. File: `src/components/visualizers/AmbaFamilyExplorer.tsx` (only this file). Base commit for every
gate run: `ed12fb1925789a24524105cd382ce24e9d9eb744`. Its kit parts (`VisualFrame`, `SegmentedControl`,
`PredictionPrompt`) keep their own look. No test, lesson, kit, gate, exceptions or baseline file was edited.

### Idea and focal part per embed

- **B-AMBA-1 `index.mdx` @633** (one embed, no props). The words before it: "Pick APB, AHB and AXI4 in turn. Compare
  their lanes and the Bursts and Outstanding rows ... notice that AC points *into* the master", then "lock in a
  prediction". The debrief: the fit check rules out every protocol that lacks a need, then "prefers the protocol with
  the fewest features the block would never use". Idea: each protocol is a set of channels and capabilities, and the
  fit is the one that has every need and wastes the least. Focal part: until a prediction is revealed, the channel
  strip of the picked protocol (`data-fig-focus="channel-strip"`, "compare their lanes"); after the reveal, the
  best-fit card (`data-fig-focus="best-fit"`, the debrief's answer). One focal declaration in each state.

### What changed in the look

- **Panel.** `VisualFrame` takes `fig-panel`. No size change.
- **Focal ring.** An empty `aria-hidden` span with `data-fig-focus`, absolute in a `relative` parent, 2.5 px
  `border-fig-generic`, raised with a soft neutral glow; no layout, no text. Around the channel strip it stands 8 px
  out (inside the card's 12/16 px padding, so no tray reaches past the column, and the strip's label keeps its band);
  on the best-fit card 4 px out, inside the grid gap. Not on a button, not on a `<figure>` (S4). The parent learns of
  the reveal through a `RevealSignal` inside the revealed content (draws nothing), as in RALPredictorVisualizer.
- **Channels.** Were sky (out) and violet dashed (in): sky is info and violet is design, neither true of a channel.
  Now indigo (interface traffic) objects: the body gradient, lit rim and soft shadow; full strength while the strip is
  the focal part, at rest (40%) after the reveal. Direction stays carried by the arrow glyph, the dashed border of an
  inward channel and the screen-reader words. The name is `text-fig-indigo-text`; what it carries is the foreground at
  80% (was muted-foreground) so it holds on the lit body.
- **Support chips.** yes: emerald (match) chip; no: slate (logic 0) chip; n/a: dashed slate; optional and limited
  were amber (testbench/Z, a protected hue with no such meaning): now a neutral chip, told apart by the ◐ glyph and the
  word.
- **Profile card and comparison.** Opaque neutral glass readouts (`bg-card`, quiet gradient, lit rim, soft shadow,
  `border-border`). The facts list and the scenario text are recessed opaque wells with the parts' hairline (S12).
  The caveat note was amber-tinted: now a neutral well (S10).
- **Fit results** (on the amber prediction card, so all opaque, S7). Best fit: emerald (ok) object at full strength,
  raised (shadow offset 7), with the focal ring; text `text-fig-emerald-text`. Lacks a need: rose (error) at rest;
  text `text-fig-rose-text`. Works but pays for extras: was amber, now a neutral readout with foreground text (S10:
  neither an error nor the clean answer).
- **Kept.** The "Show the X profile" buttons keep their secondary look and `min-h-10` (S2). All 39 literal palette
  classes are gone; none added.
- No word, aria value, role, title, test id, border width, padding or element order changed. Added elements: the two
  `FocalRing` spans (one at a time) and `RevealSignal` (renders nothing). The `LaneStrip` outer div took `relative`,
  each fit `li` took `relative`.

### Proof (words and behaviour)

In jsdom (scratch in the git-ignored `test-results/proof-amba/`, not committed): the base file
(`git show ed12fb19:src/components/visualizers/AmbaFamilyExplorer.tsx`) and the new file, each in its own `<form>`.
Eight seeded walks of 200 actions over every enabled control (clicks on protocol and block picks, prediction options,
lock in, reveal, the profile buttons, the two disclosures; fake timers advanced 1.2 s between actions), the same action
on both trees, compared after every action: every element's own text, every attribute except class, style and
`data-fig-*`, input value, checked and disabled state, the whole text, and the focused element. One configuration (no
props).

- **1,600 steps, 754 distinct states, 0 differences, 0 focus differences** (run again after the last edit).
- The check catches a change: with one extra space in the base copy's "Why: " label, all eight walks reported a
  difference.

Unit tests `tests/components/AmbaFamilyExplorer.test.tsx`, `tests/amba-curriculum-content.spec.ts` and
`tests/components/a11y-phase0.test.tsx`: 24 of 24 pass, unchanged. `eslint --max-warnings 0` on the file: clean.
`npx tsc --noEmit -p .`: 0 errors.

### Heights

Reserved: mobile 2842, tablet 1906, mid and desktop 1908. Measured with `scripts/figure-capture.cjs` (`--states all`,
390 and 1440, both themes), before vs after: all 44 captures equal to the pixel.

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 2842 | 2842 | 1908 | 1908 |
| "Assumptions and limits" open | 3142 | 3142 | 2064 | 2064 |
| APB picked | 3008 | 3008 | 2028 | 2028 |
| comparison open, UART, APB option | 3407 | 3407 | 2427 | 2427 |
| "Lock in prediction", "Show the APB profile" | 4243 | 4243 | 2855 | 2855 |
| "Show the AXI4-Lite profile" | 4295 | 4295 | 2853 | 2853 |
| "Show the AXI4 profile" | 4377 | 4377 | 2891 | 2891 |
| "Show the ACE profile" | 4275 | 4275 | 2835 | 2835 |

Same in both themes. No operated state grew. ACE picked with DMA engine revealed (rose "Lacks" cards; scratch
Playwright, after only, no base capture): 3548 (390) / 2276 (1440), both themes; no class that sets a size changed.

### Evidence

`test-results/design-previews/batch-7/AmbaFamilyExplorer/after/` (not committed): the 44 captures with sheets and
before|after compare sheets, and `operated/` (ACE with DMA engine revealed, 390 and 1440, both themes). Looked at:
1440 dark default, 1440 light revealed (UART), 390 light default (crop of the ring), 390 dark revealed (fit cards),
1440 light ACE with DMA revealed, the light compare sheet and the 1440 states sheet 3 after the last edit. The
`operated/` image of an element taller than the window shows the site's sticky header painted over part of the
visual; that is the screenshot method, not the component.

### Gates

From an unmodified run after the last edit, `--base ed12fb1925789a24524105cd382ce24e9d9eb744`:

- `index.mdx --only AmbaFamilyExplorer@633`: `PASS — every required gate passed` (G2 0 differences; G5 488 texts min
  4.78:1, 412 marks min 3.33:1; G6 0 under 11 px; G7 0 new literal paints; G11-G17 0 findings).
- REVIEW G14 "No drawing isolated in the default state or after the first reveal" (1440, both themes): accepted (S1).
- The first run failed G17 ("default focal part has no measurable outline", 16 of 16) because the ring was
  `border-foreground`, which the gate does not read as a figure outline (it measures `border-fig-*` classes). The ring
  is now `border-fig-generic`, as in the other batch 7 parts; the second run passed.

### Decisions a reviewer may want to overturn

- The focal part moves: the channel strip before the reveal, the best-fit card after it. The lesson's two passes ask
  for both.
- The focal ring is `border-fig-generic`, not the foreground colour of S11: the gate's G17 measures only figure-token
  borders. It is still the strongest outline (2.5 px against 1 px part borders).
- Channels are indigo (interface) in both directions, where they were sky and violet.
- "Optional" and "limited" chips and the "Works, but pays for" cards are neutral, where they were amber.
- "No" chips are slate (logic 0) and close to the neutral chips; the ✕ / ◐ glyphs and words tell them apart.

### Unresolved

- At 390 the comparison table scrolls sideways inside its box, as at the base (S17).
- Kit requests: `PredictionPrompt` still paints its card, chosen and revealed options with literal amber, emerald and
  rose (S8); `SegmentedControl` keeps its own pill look.
- The ACE-with-DMA state has no base capture; its heights are reported after only.


## Independent review

The review looked at the rendered pages and the diff after the component jobs, through three lenses: **art** (the look on
the page), **robust** (measurements and keyboard on the page) and **code** (the diff). It found 2 faults and 34 minor
findings. A fix job took the faults; a checker then measured the result on the page at 390 and 1440 in both themes. The
reviewer's and checker's scratch scripts, measurements and images were kept outside the repository and are not
committed; image paths below under `test-results/design-previews/batch-7/` were pruned at the wrap except the AFTER
contact sheets.

### Faults

| # | Component | Lens | Finding | How it was taken | Checker's verdict |
|---|---|---|---|---|---|
| F1 | `RALPredictorVisualizer` (kit `BlockDiagram`, not edited) | art (also robust, minor) | A-UVM-4B @237 and @649, Experiment after the reveal, 390: the register access path diagram is the declared focal part (`data-fig-focus=access-path`) and is shrunk to fit the column; the svg renders 300 x 150 px for a 660 x 330 viewBox (scale 0.455), so its labels come out at about 4 to 5 px. The ring points the learner at an unreadable part. Its scroller scrolls only 20 px and the right edge (firmware, DUT registers) is cut at rest. | Not taken: the diagram is the kit's (`BlockDiagram width=660 minWidth=300`), which this batch may not edit. | **Still open**, measured afresh on `88a6597e`. A kit request (a phone layout for wide block diagrams), or a ruling on whether the focal ring should name this part at 390. |
| F2 | `RALPredictorVisualizer` | code | The default-state `env-wiring` ring and the Debug `connect-phase` ring were `inset-0` overlays on the edge of the dark CodeTrace screen; in light they measured 2.81:1 and read as the screen's own rim. | `88a6597e`: `FocalRing` takes `onScreen`; around a code screen the ring stands 5 px outside it (`-inset-[5px] rounded-[16px]`), as in `BindDirectiveVisualizer` and `GenerateElaborationVisualizer`. Both gates pass again, the 2.81:1 G17 note is gone. | **Closed.** Ring box 5 px outside the screen on every side at 390 and 1440, both themes; not clipped; in Debug it clears the register table (7 px at 1440, 7 px at 390); default heights 2004 / 1339 unchanged. The checker looked at the light images; dark was measured, not viewed. |

### Minor findings

None of these was taken in this batch. "Base" means the reviewer judged the cause to be the base's layout or behaviour,
not the restyle.

**Art lens**

1. `RalRegisterMapVisualizer`, Debug with a fix chosen and rejected, 390, both themes: the four fix cards and the rose
   verdict box run past the panel's right edge. Layout classes unchanged; no before image of this state.
2. `RalRegisterMapVisualizer` @406 Predict, 1440 (and inside `RALPredictorVisualizer` Debug): the ringed "Before the
   call" table shows two and a half of its three columns (the DUT column cut by its scroller). Base layout.
3. `RALPredictorVisualizer` @237 and @649, default, 390, light: the "Three ways the mirror gets updated" table is now a
   grey glass slab; at 390 only two of five columns show and the rows are tall and mostly empty, so it reads heavier than
   the focal code screen. Clipping is the base's (S17); the grey weight is new.
4. `RALPredictorVisualizer` @649, Debug after a fix is chosen: the ring stays on the `connect_phase` code while the answer
   is now the rerun verdict. The other components move the ring on reveal. (Listed by the drawer as a decision.)
5. `RALPredictorVisualizer` @649, Debug, 1440: the code column is half the panel, so lines wrap two to five times while
   the right column is empty for about 400 px. Base layout.
6. `GenerateElaborationVisualizer` @438 after the reveal: resting instances keep a full-strength amber border (only the
   fill is at 40%), so in light all three paths look the same weight and in dark the resting rims are as bright as the
   focal one; the asked path differs only by its ring.
7. `AmbaFamilyExplorer` @633 after the reveal (ACE, DMA engine), 1440: channel chips keep full indigo borders; with three
   rose "Lacks" cards at full rose border the revealed state has about twelve outlines near full strength; the best-fit
   card wins only by its ring and raised fill. Same pattern as 6.
8. `AmbaFamilyExplorer` @633, default: the focal ring around the channel strip sits a few pixels from the facts well and
   the profile card's inner edge: three stacked outlines with no band between them (S16).
9. `AmbaFamilyExplorer` @633, comparison open, 1440 light: eight of nine protocols show; the ACE-Lite last chip is cut and
   CHI is behind the scroller edge with no cue. Base layout; the opaque box gives the cut a hard edge.
10. `AmbaFamilyExplorer` @633, default, light: the profile card and the compare bar turned from white to a grey gradient
    slab, the largest grey area in the figure, heavier than the lit channel strip inside it.
11. `BindDirectiveVisualizer` @346 after the reveal: the ring goes round the whole hierarchy well, which is drawn recessed
    and is also raised with a glow; the part that carries the answer is the small bound `chk_inst` chip inside it. In the
    clash state the rose error list is a stronger shape than the ringed well.
12. Kit `PredictionPrompt` (not edited), `BindDirectiveVisualizer` @346 and `GenerateElaborationVisualizer` @438 at 1440:
    long mono paths run out of their option cards and hide the correct option's tick. The before images show the same.
    Kit request.
13. `PowerDomainVisualizer` @302: "◆ save" and "◆ restore" are amber text (the testbench role) for a design event, with no
    part behind them.
14. `PowerDomainVisualizer` @302, clean sequence at step 5: four parts at or near full strength (rose X hatch on
    scratch, cyan ISO, violet RET and ctx with full violet outlines, the focal cell); in light the resting violet cells do
    not look weaker than the focal indigo one. The focal cell still wins by its ring.
15. Kit `CycleWaveform` (not edited), `PowerDomainVisualizer` @302: at 390 the row names are out of view and the first
    bus value is cut; in Build your own the 160 px waveform sits centred in a 730 px well. Kit request.
16. `PowerDomainVisualizer` @302, stepped states, 1440: the left column ends about 500 px down while the UPF column runs
    about 1400 px, leaving about 900 px of bare panel under the focal schematic. Base layout.

**Robust lens**

17. `RALPredictorVisualizer` @649, Experiment after the reveal, 390, light: measured text in the access path diagram 4.1
    to 5.2 px (focal span 298 x 168 at 390 against 716 x 367 at 1440). The same part as F1.
18. `RalRegisterMapVisualizer`: the TB, RAL and DUT tags are 9 px from 640 px up (11 px below). Disclosed as a decision.
19. `RalRegisterMapVisualizer` @271, Sandbox operated by keyboard, 1440 dark and 390 light: React logged "Encountered two
    children with the same key" once per theme. Not attributed; no `key=` in the file changed; probably base.
20. `BindDirectiveVisualizer` @346, 1440: the long instance paths run past their option cards (kit `PredictionPrompt`,
    same as 12). Base.
21. `PowerDomainVisualizer`, Build your own, keyboard: Enter on a "+ action" button or Clear drops focus to the page body
    (the button disables itself). Lines unchanged; base behaviour.
22. `GenerateElaborationVisualizer`, keyboard: Enter on "Decrease channels" at its minimum drops focus to the body. Base.
23. `RalRegisterMapVisualizer`, Sandbox with predict-first and Debug hint ladder, keyboard: focus drops to the body after
    set(value), "Apply to the model and continue", write(status, value) and the last "Another hint (2/3)": each control is
    replaced by the step it opens. Base behaviour.
24. `GenerateElaborationVisualizer`: the two checkbox rows are 20 px high, under the 24 px touch target. Size is the
    base's; only the accent changed.
25. `AmbaFamilyExplorer`: the "Compare all 9 protocols side by side" summary is 20 px high (306 x 20 at 390). Base.
26. Kit `CycleWaveform`, `PowerDomainVisualizer` revealed: value labels 10.5 px and step ticks 10 px, under 11 px, in the
    state where the schematic was recomposed to reach 11.5 px. Kit request.

**Code lens**

27. `PowerDomainVisualizer`: the schematic's viewBox went from 360 x 210 to 300 x 336 with `w-full h-auto` and no max
    width; at a one-column width wider than a phone (about 600 px) it would be about 670 px tall with text near 23 px.
    Arithmetic from the classes, not measured; heights were measured only at 390 and 1440.
28. `PowerDomainVisualizer`: the focal cell's own hue outline (2.5) is thicker than its focal ring (2), against S11; and
    its ring is `stroke-foreground` while the other five files use `border-fig-generic`.
29. `PowerDomainVisualizer`: an X cell keeps its role gradient under the rose hatch, so the error state is rose hatch on
    an indigo or violet tint (a lilac cast on the focal cell); the write-up says the hatch covers the body.
30. `RalRegisterMapVisualizer` and `RALPredictorVisualizer` Debug: a fix that passes the model but fails review is now the
    rose error body, so "✓ no UVM_ERROR in either check" sits on rose for three of the four fixes. Not mentioned in the
    write-ups.
31. `GenerateElaborationVisualizer` @438 revealed: the ring on the asked path stands 4 px outside the chip while chips are
    6 px apart, so its edge is about 2 px from the neighbour and its shadow falls on it (S16).
32. `GenerateElaborationVisualizer`: a leftover `data-fig-wrap=""` attribute on the CodeTrace wrapper (line 219); nothing
    reads it. (It is `data-fig-*`, so the proof ignores it.)
33. `RalRegisterMapVisualizer` and `RALPredictorVisualizer`: the Debug suspect buttons keep literal palette classes on a
    control (S14). Untouched lines; disclosed. A ruling or a code-screen token is needed.
34. All six files: the ring moves on reveal through `RevealSignal`, which is sound only while the kit `PredictionPrompt`
    mounts revealed children on reveal and unmounts them on reset (it does: `PredictionPrompt.tsx:146`). No unit test
    covers the ring's position before and after the reveal. A coupling to record, not a defect.

## Gate failures left

1. **G14 "first drawing pixels (0.00% changed (floor 5.5%))"**, 1440, dark and light: `PowerDomainVisualizer@302`
   (I-SV-8) and `PowerDomainVisualizer@169` (E-PWR-1).
   - What: no drawing shows before the reveal, so G14 takes its art after the reveal. There it finds two parts: the
     component's schematic and the kit `CycleWaveform` (`data-figure-kit`). `artworkDifference` keeps the smallest change
     over the parts, and the kit waveform is unchanged, so the score is 0.00%. The component job found this with a scratch
     Playwright check; the schematic itself was redrawn (recomposed, new colours), as the captures show.
   - Caused by the restyle: **no**. The 0.00% belongs to the unchanged kit drawing.
   - Proposed ruling: accept under S1 (the drawing is the kit's `CycleWaveform`), as batches 4b, 5 and 6 did for kit and
     shared drawings.
2. **G14 REVIEW notes** (not failures): "No drawing isolated in the default state or after the first reveal", 1440, both
   themes, on `BindDirectiveVisualizer@346`, `GenerateElaborationVisualizer@438`, `AmbaFamilyExplorer@633`,
   `RalRegisterMapVisualizer@406` and `@271`. Proposed ruling: accept under S1.
3. **Kit notes** (not failures): G5 kit `CycleWaveform` grid lines at 1.45:1 in light (`PowerDomainVisualizer`), G15 kit
   `Select` edge, G12 kit `BlockDiagram` labels on their own lines (`RALPredictorVisualizer`). Kit requests.

## Still open

- **F1** (kit `BlockDiagram` at 390, the declared focal part unreadable in `RALPredictorVisualizer` after the reveal):
  kit request, or a ruling to move the ring at phone widths.
- **Rulings for the lead**: G14 on the kit `CycleWaveform` (gate failure 1, S1); the REVIEW notes (2); the focal ring
  colour (`border-fig-generic` because G17 does not measure `border-foreground`, or a gate change); the 163 px growth of
  `PowerDomainVisualizer` at 390; the rose body under "✓ no UVM_ERROR" (finding 30); the literal suspect-button classes on
  the code screen (33); amber "◆ save / ◆ restore" (13).
- **Small component fixes a closing stage could take**: resting parts at 40% only in fill, not border (6, 7, 14); ring
  spacing (8, 31); `PowerDomainVisualizer` ring weaker than its cell's outline (28) and the role tint under the X hatch
  (29); the grey slab weight in light (3, 10); `BindDirectiveVisualizer`'s ring on the whole well (11); the leftover
  `data-fig-wrap` (32); a max width or a measured tablet height for the recomposed schematic (27).
- **Kit requests**: `BlockDiagram` phone layout (F1, 17); `PredictionPrompt` option overflow and its literal amber,
  emerald and rose option states (12, 20); `CycleWaveform` row names at 390, its sub-11 px labels and its width in a wide
  well (15, 26); `SegmentedControl` pill look; ValueChip, CodeTrace and the playback controls in the old look.
- **Base behaviour seen** (not this batch's): keyboard focus dropping to the body after a self-disabling or replaced
  control (21, 22, 23); 20 px touch targets (24, 25); the duplicate-key warning in the Sandbox (19); scroller cuts at 390
  and 1440 (1, 2, 5, 9, 16, S17).
- **Evidence gaps**: no base capture of several operated states (heights after only, listed under Heights); the
  `GenerateElaborationVisualizer` 36 AFTER captures predate its last edit (`!m-0` on the runtime ring, re-checked by a
  runtime capture only); the `RALPredictorVisualizer` review fix was not walked in jsdom (diff read: one prop and class
  strings); the `RALPredictorVisualizer` Debug state is not reached by the gate and was checked on scratch captures; the
  `PowerDomainVisualizer` "Release isolation before restore" preset selection in the scratch script did not take and was
  not retried; `RalRegisterMapVisualizer` Debug at 390 has no base image to confirm the clipped fix cards are the base's.
- **Deferred components**: `TemporalLogicExplorer`, `ConfigDbExplorer`, `AxiIdOrderingVisualizer` and
  `MethodologyPhaseVisualizer` wait for a later run; their bases are committed.

## Closing stage (2026-12-16)

The lead ruled on the open questions above. Two closing jobs carried out ruling D7 (`power-and-ral` and
`rest-and-rings`), each on its own files, with its own write-up in `batch-7.parts/`; a reviewer then looked at the
rendered result; the wrap job ran the gate record below. "Gate failures left" and "Still open" above describe the state
before this stage; this section supersedes them.

### Lead's decision

Lead's rulings on batch 7 (2026-12-16), as given:

- D1. G14 'first drawing pixels 0.00%' on PowerDomainVisualizer@302 and @169 comes from the unchanged kit CycleWaveform:
  accepted under S1 (a pending gate change, branch codex/tooling-2026-12-16, makes G14 judge the figure's own drawing
  first).
- D2. The G14 REVIEW notes 'No drawing isolated in the default state or after the first reveal' on five embeds: accepted
  under S1.
- D3. Focal rings drawn in border-fig-generic rather than the foreground colour: accepted (G17 measures only fig-
  borders); a ring must still be the strongest outline of its figure (S11).
- D4. F1, RALPredictorVisualizer @237 at 390: the access-path BlockDiagram is shrunk to scale 0.455 by the kit. Base
  layout and a kit part: accepted for release; recorded as a kit request (BlockDiagram phone layout). No change in this
  stage.
- D5. '✓ no UVM_ERROR' on a rose verdict body: accepted; a fix that only hides the error is a fault, so rose is the true
  state; the glyph takes the foreground colour (S15).
- D6. Literal suspect-button and log-severity classes on the dark code screen, and the amber save/restore marks: accepted
  until the code-screen token set (kit pass).
- D7. Taken now (the closing jobs below): resting parts rest in full, border included (S3); focal rings clear their
  neighbours (S16); PowerDomain's ring is the strongest outline (S11); PowerDomain's 390 operated-state height; the
  leftover data-fig-wrap attribute; fresh AFTER captures of GenerateElaborationVisualizer. Every other minor finding is
  left for a later pass and listed as such.

### What the closing jobs did

**`power-and-ral`**: `78b9cd5a` (`PowerDomainVisualizer`), `bc7b5c09` (`RALPredictorVisualizer`), write-up `1de1e0c2`.

| Item | Outcome | How |
|---|---|---|
| `PowerDomainVisualizer`: resting parts rest in full, border included (S3); ring strongest (S11); no role tint under the X hatch (finding 29) | done | ctx, scratch (when not X) and RET keep violet only in their 40% body; their outline is now the neutral `stroke-fig-generic`. A 40% violet outline was tried first and failed G5 at 1.90:1 (12 marks under 3:1). The focal ring is now 3 units in the foreground colour and the cell's own outline 2 units (was ring 2, cell 2.5). An X part shows the rose hatch over the neutral quiet gradient, not over its role body. On the captures the ring sits about 6 to 8 units clear of the well, the `top_cpu_out` label and the X message (S16). jsdom walk against the batch-head file: 0 differences over 1,200 steps. |
| `PowerDomainVisualizer`: the 390 operated state was 163 px taller than the base | done | The schematic was recomposed again at a 300 x 176 viewBox (switch and PD_CPU on top, ISO and PD_TOP side by side; was 300 x 336 stacked; the base renders 300 x 175 at 390). Text stays 11.5 units (G6 passes); every `<text>` keeps its words and DOM order. Measured with the same scratch script against the live base: every operated state at 390 is now +3 px (4109.3 to 4112.3, 4083.9 to 4086.9, 4205.2 to 4208.2): 1 px of drawing plus the 2 px border of the opaque screen. 1440 unchanged (3025 / 3045); default 1109 / 712. |
| `RALPredictorVisualizer`: move the focal ring to the rerun verdict after a fix is chosen (finding 4) | done | In Debug the ring stays on the `connect_phase` code until a fix is chosen; then `FocalRing data-fig-focus=rerun-verdict` stands 5 px outside the verdict box, in a new relative wrapper that took the verdict's `mt-3`. The prop `onScreen` is renamed `outset`. Kit `BlockDiagram` untouched (D4). No `RevealSignal` (the verdict is the component's own state). jsdom walk against the batch-head file: 0 differences and 0 focus differences over 1,600 steps, 47 with the verdict ring; a planted change was caught. Debug heights unchanged (2279/1494 rejected, 2279/1474 accepted, 1613/1072 start). |
| Tests, eslint, tsc | done | Vitest 43 of 43 (PowerDomain, RALPredictor, block-diagram-overlap, a11y-phase0); eslint clean on both files; tsc rc 0. |

**`rest-and-rings`**: `333146f7` (`GenerateElaborationVisualizer`), `b132bdec` (`AmbaFamilyExplorer`), write-up
`fe666080`.

| Item | Outcome | How |
|---|---|---|
| Resting parts rest in full: `GenerateElaborationVisualizer` (finding 6) | done, partly reached | Resting path chips: amber rim at 80% and `text-muted-foreground`; body stays at 40%; the focal chip is unchanged. A 50% rim failed G5 in light at 2.03:1; 80% is the lowest level that clears the 3:1 mark floor (gate 3.27:1), so in light the resting rims are still visibly amber. |
| Resting parts rest in full: `AmbaFamilyExplorer` (finding 7) | done | After the reveal the channel chips take the indigo rim at 70% and muted text (name and description); the Lacks cards the rose rim at 70% and a muted protocol name; the neutral "Works, but pays for" line is muted. 70% is the lowest level that keeps 3:1 in light (computed 3.51:1 indigo, 3.31:1 rose). The "Lacks" line keeps its rose text (it is the error). |
| Focal rings clear their neighbours: `GenerateElaborationVisualizer` (finding 31) | done | A ring on the chip's own edge was tried first: G5 then read the focal chip's rim under the ring at 1.00:1. Final: the ring sits 3 px out (`-inset-[3px]`) and the list spacing goes from `space-y-1.5` to `space-y-2.5`, leaving a 7 px band to the chips above and below (was about 2 px). The revealed list grows 4 px per gap; the default state is unchanged. |
| Focal rings clear their neighbours: `AmbaFamilyExplorer` (finding 8) | done | Channel-strip ring from `-inset-2` to `-inset-1.5` (about 6 px from the card's inner edge, about 10 px above the facts well at 390). Best-fit ring to `-inset-[3px]`, clear of the emerald rim; fit grid gap from `gap-2` to `gap-3` (10 px from the ring to the nearest card at 390 and 1440, both themes). The revealed grid grows 4 px per gap. |
| Leftover `data-fig-wrap` (finding 32) | done in another file | The brief named `BindDirectiveVisualizer`, which has none; the attribute was in `GenerateElaborationVisualizer.tsx` (line 219) and was removed there in `333146f7`. `BindDirectiveVisualizer` is unchanged. |
| Fresh AFTER captures of `GenerateElaborationVisualizer` | done | 36 captures after the last edit (390 and 1440, both themes, every state the capture tool reaches, 0 errors), with compare sheets against `before/`, in `test-results/design-previews/batch-7/GenerateElaborationVisualizer/close/` (not committed). |

Heights after the stage: every default state equals its reserved height at 390 and 1440 in both themes
(`PowerDomainVisualizer` 1109 / 712, `RALPredictorVisualizer` 2004 / 1339, `GenerateElaborationVisualizer` 1229 / 859,
`AmbaFamilyExplorer` 2842 / 1908; `BindDirectiveVisualizer` unchanged and not re-measured). Operated states:
`PowerDomainVisualizer` +3 px at 390 against the live base (was +163), equal at 1440; the revealed list of
`GenerateElaborationVisualizer` and fit grid of `AmbaFamilyExplorer` grow 4 px per gap.

The jobs' own gate runs and what they looked at are in their part write-ups. Each job reported that it opened only some
of its captures (listed in the part write-ups); the remaining width and theme pairs were captured but not opened.

### Gate record (closing stage, 2026-12-16)

Every line is the last line of an unmodified run on `fe666080`, `node scripts/figure-gates.cjs <lesson> --base
ed12fb1925789a24524105cd382ce24e9d9eb744 --url http://127.0.0.1:3210 --only '<id>'`, through `scripts/browser-slot.sh`,
one at a time (the embed ids and lines were checked with grep first; none moved). **7 of 9 embeds pass; the two
failures are covered by D1.** At the start memory free was 41%, swap used 7.8 GB and disk free 30 GB; no run timed out.

| Embed | Last line | Notes | Ruling |
|---|---|---|---|
| `PowerDomainVisualizer@302` (I-SV-8) | `FAIL — 1 of 11 gates failed` | G14 "first drawing pixels (0.00% changed (floor 5.5%))", 1440 dark and light. G5 200 texts min 6.01:1, 108 marks min 4.02:1, 0 below floor; G6 0 under 11 px; G7 0 new; G11 to G13, G15 to G17 0 findings. Kit notes: G5 kit `CycleWaveform` lines, G6 kit waveform labels 10 to 10.5 px. | D1 |
| `PowerDomainVisualizer@169` (E-PWR-1) | `FAIL — 1 of 11 gates failed` | The same G14 finding and the same figures as @302. | D1 |
| `BindDirectiveVisualizer@346` (I-SV-4C) | `PASS — every required gate passed` | G5 84 texts min 6.09:1, 48 marks min 4.22:1; G17 16 views 0 findings. REVIEW G14 "No drawing isolated…", 1440 both themes. | D2 (REVIEW) |
| `GenerateElaborationVisualizer@438` (I-SV-6) | `PASS — every required gate passed` | G5 60 texts min 5.71:1, 12 marks min 3.27:1; G17 16 views 0 findings. REVIEW G14 as above. | D2 (REVIEW) |
| `RALPredictorVisualizer@237` (A-UVM-4B explicit-vs-implicit) | `PASS — every required gate passed` | G5 294 texts min 4.89:1, 78 marks min 3.75:1; G17 16 views 0 findings. NOTE G7 19 existing palette classes on untouched lines. | D6 (NOTE) |
| `RALPredictorVisualizer@649` (A-UVM-4B index) | `PASS — every required gate passed` | The same figures as @237. | D6 (NOTE) |
| `AmbaFamilyExplorer@633` (B-AMBA-1) | `PASS — every required gate passed` | G5 488 texts min 4.78:1, 412 marks min 3.29:1; G17 16 views 0 findings. REVIEW G14 as above. | D2 (REVIEW) |
| `RalRegisterMapVisualizer@406` (A-UVM-4A) | `PASS — every required gate passed` | G5 342 texts min 4.89:1, 126 marks min 3.75:1. REVIEW G14 as above. NOTE G7 12 existing palette classes. | D2, D6 |
| `RalRegisterMapVisualizer@271` (A-UVM-4B frontdoor-vs-backdoor) | `PASS — every required gate passed` | The same figures as @406. | D2, D6 |

The gate does not reach `RALPredictorVisualizer` Debug (where the ring moved) nor the `AmbaFamilyExplorer` DMA engine
state (the Lacks cards' 70% rose rim): those were checked on the jobs' scratch captures, not by the gate.

### Checks at the end of the stage

- `npx tsc --noEmit -p .`: rc 0, no output.
- `eslint --max-warnings 0` on the six changed `.tsx` files: rc 0.
- `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1` on the same nine files as the batch wrap
  (the six components' tests, `tests/amba-curriculum-content.spec.ts`, `tests/lib/block-diagram-overlap.test.ts`,
  `tests/components/a11y-phase0.test.tsx`): 9 files, 73 of 73 tests pass. No test file changed.

### Review of the closing stage

The reviewer looked at the closing jobs' captures and diffs. It found **no faults** and 13 minor findings, so there was
no fix job and no checker verdict in this stage. None of the minor findings was taken; they are left for a later pass
(D7).

| # | Component | Severity | Finding | Status |
|---|---|---|---|---|
| C1 | `GenerateElaborationVisualizer` | minor | In dark, the two resting path chips keep an amber rim at 80% that looks about as bright as the focal chip's; the asked path is told apart by its ring, darker body and white text. S3 is reached in light, only partly in dark. The G5 3:1 mark floor stops a lower rim. | Open: needs a rest-rim token or a ruling. |
| C2 | `GenerateElaborationVisualizer` (kit `PredictionPrompt`) | minor | Revealed with a wrong pick at 1440: long mono paths fill the option cards; the cross of the wrong pick is half hidden under the next card and the tick stands outside its card. Finding 12 (base, kit). | Open: kit request. |
| C3 | `GenerateElaborationVisualizer` | minor | The fresh AFTER captures reach the revealed state in one configuration only (NUM_CH = 2, unlabelled, if-block first, wrong pick); more channels, a labelled loop, a correct pick and Runtime Loop after a reveal were not captured. | Open: evidence gap. |
| C4 | `PowerDomainVisualizer` | minor | The power-switch stub between `psw_cpu` and PD_CPU is 6 units long; dashed `2 3`, the open switch reads as a stray dot and closed as a short tick. Reported by the job itself. | Open: later pass. |
| C5 | `PowerDomainVisualizer` | minor | With the neutral outline, the resting design registers (ctx, scratch, RET) cannot be told from the neutral ISO cell in "pass" in dark; the violet role shows only in the text labels. A consequence of D7/S3 and the G5 floor, not a ruling missed. | Recorded. |
| C6 | `PowerDomainVisualizer` | minor | In the 300 x 176 composition the lower-left corner is tight (ISO, its wire, the well edge and the ring within about 20 units). Nothing overlaps, no text is cut; S16 and S11 are met. | Recorded. |
| C7 | `PowerDomainVisualizer` | minor | Finding 27 made smaller, not closed: the schematic is still `w-full h-auto` with no max width; at a 700 px column about 410 px high with text near 27 px. Proportion is now the base's (no height regression), but no tablet width was measured. | Open: tablet width not measured. |
| C8 | `RALPredictorVisualizer` | minor | The verdict ring stands 5 px outside the verdict box, so it breaks the column's left and right edge by 5 px and comes to about 5 px from the frame edge at 390. About 7 px under the last fix card, so it clears it. | Open: later pass. |
| C9 | `RALPredictorVisualizer` | minor | The eight `debug-fix-*--focal--*` crops are cut at the verdict box, so the ring is not in them; only the whole-frame captures and `crop-rejected-390-light.png` show it. The reviewer checked the ring on whole frames at 1440 dark and light and 390 dark and light. | Evidence note. |
| C10 | `RALPredictorVisualizer` | minor | Base layout (finding 5): the half-width code column breaks `agent.mon.ap.connect(predictor.bus_in)` mid-word on the code screen and in the first fix card at 1440. | Open: base layout. |
| C11 | `AmbaFamilyExplorer` | minor | DMA engine revealed: the three Lacks cards (full rose text, 70% rose rim) still carry more colour than the one emerald best-fit card, most of all at 390. The best-fit card wins by its ring, filled body and dark title. Reported by the job. | Open: later pass. |
| C12 | `AmbaFamilyExplorer` | minor | The Lacks cards' 70% rose rim is not measured by any gate (the gate's revealed state is UART); 3.31:1 is the job's calculation. On the captures it reads clearly in both themes. | Evidence note. |
| C13 | `BindDirectiveVisualizer` | minor | Nothing changed. Finding 11 stays: the ring goes round the whole recessed well, not the bound `chk_inst` chip. Not in D7's list. | Open: later pass. |

### Still open after the closing stage

- **Gate**: G14 on the two `PowerDomainVisualizer` embeds (kit `CycleWaveform`), accepted under D1; it should clear when
  the G14 change on `codex/tooling-2026-12-16` lands. The G14 REVIEW notes on five embeds, accepted under D2.
- **Accepted by ruling, not changed**: F1 / finding 17, kit `BlockDiagram` at 390 (D4, kit request); the rose body under
  "✓ no UVM_ERROR" (D5); literal suspect-button and `UvmLog` severity classes and the amber "◆ save / restore" marks
  (D6, until the code-screen token set); `border-fig-generic` rings (D3).
- **Resting depth limited by G5**: resting role rims cannot go under about 80% (amber) or 70% (indigo, rose) in light
  without failing the 3:1 mark floor, so Generate's resting chips stay visibly amber in light and about as bright as the
  focal rim in dark (C1); `PowerDomainVisualizer` uses a neutral outline instead, which loses the violet role in dark
  (C5). A deeper rest needs a rest-rim token or a rule from the lead.
- **Left for a later pass (D7)**: findings 1, 2, 3, 5, 9, 10, 11, 12, 15, 16, 18 to 26 and 34 of the batch review, and
  closing findings C2, C4, C6 to C8, C10, C11, C13. Taken in this stage: 4, 6, 7, 8, 14, 28, 29, 31, 32, and 27 in part
  (C7). Accepted by ruling: F1 and 17 (D4), 30 (D5), 13 and 33 (D6). On D5, the wrap job read the source: the
  "✓ no UVM_ERROR" line is already a `text-foreground` paragraph in `RalRegisterMapVisualizer.tsx`, so the glyph takes
  the foreground colour without a change; no job edited it.
- **Kit requests**: `BlockDiagram` phone layout (F1, 17); `PredictionPrompt` option overflow (12, 20, C2);
  `CycleWaveform` row names at 390, sub-11 px labels and width in a wide well (15, 26); `SegmentedControl`, ValueChip,
  CodeTrace and the playback controls in the old look.
- **Evidence gaps**: the gate does not reach `RALPredictorVisualizer` Debug or the `AmbaFamilyExplorer` DMA engine state
  (C9, C12); the Generate AFTER captures cover one revealed configuration (C3); no tablet width measured for the
  `PowerDomainVisualizer` schematic (C7); the `RALPredictorVisualizer` review fix `88a6597e` was not walked in jsdom, but
  the closing walk of `bc7b5c09` against the batch head covers the file after it. The wrap job did not open any image;
  it relied on the closing jobs' and the reviewer's viewing.
- **Deferred components**: `TemporalLogicExplorer`, `ConfigDbExplorer`, `AxiIdOrderingVisualizer` and
  `MethodologyPhaseVisualizer` (bases committed in `18c3c7d0`).

## For the release

Changed files against `ed12fb19` (`git diff --name-only ed12fb1925789a24524105cd382ce24e9d9eb744..HEAD`), 30 files
(unchanged by the closing stage, which edited four of the six source files and five of the part write-ups):

- Source (6):
  - `src/components/curriculum/interactives/visuals/PowerDomainVisualizer.tsx`
  - `src/components/visualizers/AmbaFamilyExplorer.tsx`
  - `src/components/visualizers/RalRegisterMapVisualizer.tsx`
  - `src/components/visuals/BindDirectiveVisualizer.tsx`
  - `src/components/visuals/GenerateElaborationVisualizer.tsx`
  - `src/components/visuals/RALPredictorVisualizer.tsx`
- Write-ups (8): `docs/planning/site-design-refresh-2026-11-10/cloud/batch-7.md`, `batch-7-status.md`, and
  `batch-7.parts/` `AmbaFamilyExplorer.md`, `BindDirectiveVisualizer.md`, `GenerateElaborationVisualizer.md`,
  `PowerDomainVisualizer.md`, `RALPredictorVisualizer.md`, `RalRegisterMapVisualizer.md`.
- Gate bases (16), `docs/planning/site-design-refresh-2026-11-10/reports/<lesson>.ed12fb192578.base.json` for
  `A-UVM-4A_RAL_Fundamentals`, `A-UVM-4B_Advanced_RAL_Techniques`, `A-UVM-4B_Advanced_RAL_Techniques--explicit-vs-implicit`,
  `A-UVM-4B_Advanced_RAL_Techniques--frontdoor-vs-backdoor`, `A-UVM-7_VIP_Construction`,
  `B-AMBA-1_Protocol_Families_and_Tradeoffs`, `B-AMBA-F3_Interview_Debug_Clinic`, `B-AXI-3_AXI_Ordering_and_IDs`,
  `E-CUST-1_UVM_Methodology_Customization`, `E-PWR-1_Power_Aware_Verification`, `I-SV-4A_SVA_Fundamentals`,
  `I-SV-4B_Advanced_Temporal_Logic`, `I-SV-4C_Checkers`, `I-SV-6_Compiler_Directives_and_Generates`,
  `I-SV-8_Power_Intent_and_UPF`, `I-UVM-2C_Configuration_and_Resources`.

The figure tracker files were not regenerated (the lead does that at the release).

Proposed checkpoint message:

> Checkpoint 49: figures batch 7 in the new figure look: BindDirectiveVisualizer, GenerateElaborationVisualizer,
> RALPredictorVisualizer with the shared RalRegisterMapVisualizer, PowerDomainVisualizer and AmbaFamilyExplorer (9 embeds
> in 8 lessons: I-SV-4C, I-SV-6, I-SV-8, E-PWR-1, A-UVM-4A, A-UVM-4B index, explicit-vs-implicit and
> frontdoor-vs-backdoor, B-AMBA-1); words and behaviour proved unchanged in jsdom; independent review on rendered pages
> (fault F2, the RALPredictor code-screen ring, fixed and checked closed; F1, the kit BlockDiagram at 390, left as a kit
> request, D4); closing stage on the lead's rulings D1 to D7: resting parts rest border included, focal rings clear their
> neighbours, PowerDomainVisualizer's ring the strongest outline and its 390 operated height back to +3 px, the
> RALPredictor ring moves to the rerun verdict; gate: 7 of 9 embeds pass, the two PowerDomainVisualizer embeds fail G14
> only on the unchanged kit CycleWaveform (D1, S1); gate bases for the four deferred components (TemporalLogicExplorer, ConfigDbExplorer,
> AxiIdOrderingVisualizer, MethodologyPhaseVisualizer); see cloud/batch-7.md
