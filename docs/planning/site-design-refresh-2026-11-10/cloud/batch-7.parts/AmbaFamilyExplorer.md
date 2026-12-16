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
