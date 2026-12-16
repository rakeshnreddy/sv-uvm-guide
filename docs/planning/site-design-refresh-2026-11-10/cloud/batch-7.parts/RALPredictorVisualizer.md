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

### Closing stage

Commit `bc7b5c09`, only `src/components/visuals/RALPredictorVisualizer.tsx`. Ruling D7 (review 4) applied; D4 (the kit
`BlockDiagram` at 390, F1) left as ruled, no change.

- **The ring moves to the rerun verdict.** In Debug, once a fix is chosen (the rerun verdict shows), the focal ring
  leaves the `connect_phase` code and stands around the verdict box (`data-fig-focus="rerun-verdict"`), 5 px outside
  it so it is not read as the verdict's own rose or emerald border. Before a fix is chosen it stays on the code. The
  same `FocalRing`; its `onScreen` prop is renamed `outset` (it now serves the verdict too). The verdict sits in a new
  `relative` wrapper that took its `mt-3`; the `aria-live` box, its words and classes are otherwise unchanged. The
  kit `PredictionPrompt` reveal is not involved here, so the ring follows the fix state directly, not a `RevealSignal`.
- Proof: the earlier jsdom walk (scratch) with the batch-head file as base: 1,600 steps, 254 distinct states, 0
  differences, 0 focus differences; 47 of the steps had the verdict ring. A planted extra space in "Review: " was
  caught.

Heights: default 2004 (390) and 1339 (1440) on both embeds and both themes, equal to the reserved heights. Debug
(index route): start 1613 / 1072, culprit found 2005 / 1340, fix rejected 2279 / 1494, fix accepted 2279 / 1474,
the same as the batch's measurements.

Ring position (Debug): rejected fix 390 ring 697-969 around verdict 702-964; 1440 683-835 around 688-830. Ring
clears the last fix card above by about 7 px and stays inside the panel at 390.

Gates, unmodified runs after the last edit, `--base ed12fb1925789a24524105cd382ce24e9d9eb744`:

- `explicit-vs-implicit.mdx --only RALPredictorVisualizer@237`: `PASS — every required gate passed` (G5 294 texts min
  4.89:1, 78 marks min 3.75:1; G17 16 views 0 findings; NOTE G7 19 existing palette classes on untouched lines).
- `index.mdx --only RALPredictorVisualizer@649`: `PASS — every required gate passed` (same figures).
- The gate does not reach Debug; the moved ring was checked on the captures.

Looked at (`test-results/design-previews/batch-7/RALPredictorVisualizer/close/`, not committed): Debug with a rejected
fix at 390 light (verdict crop and the frame), with the accepted fix at 1440 dark (whole frame; the site's sticky header
is painted over the middle by the screenshot method). Captured but not opened: the other theme/width pairs. Tests
`tests/components/RALPredictorVisualizer.test.tsx`, `tests/lib/block-diagram-overlap.test.ts`,
`tests/components/a11y-phase0.test.tsx` pass; eslint clean; `npx tsc --noEmit -p .` rc 0.
