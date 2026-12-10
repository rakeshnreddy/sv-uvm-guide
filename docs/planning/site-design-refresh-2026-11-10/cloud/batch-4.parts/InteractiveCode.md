## InteractiveCode

Component commits `e7f1cbc0` and `b2707405` (the focal rail made a real border so G17 can measure it). Files: `src/components/ui/InteractiveCode.tsx` and its test
`tests/components/InteractiveCodeTheme.test.tsx`. `Button`, `CodeEditor`, the Monaco theme and the global
`.monaco-highlighted-line` rule (in `src/app/globals.css`) are shared and were not edited.
Base commit for every gate run: `42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Idea and focal part

No embed has a caption. Every lesson asks the reader to step through the code; the point of each step is
the explanation of the lines that step lights. The focal part is the current step's explanation card
(`data-fig-focus="step"`), read together with the lines Monaco highlights for it.

- F2D `index.mdx` @1146 (`file_io_demo.sv`): "Predict the one line it prints, then step through the calls and
  compare each one with the file I/O table above". Focal: the step card for the current call.
- F4B `index.mdx` @335 (`interface_modports.sv`): three modports give one bundle several views. Focal: the
  step card ("Signal bundle", then each modport).
- I-SV-2B `randomization-methods.mdx` @313 (`randsequence_basic.sv`): "each step lights up the line that one
  grammar word names". Focal: the step card naming that word.
- I-UVM-3B `virtual-sequences.mdx` @99 (`soc_vseq.sv`): "before each step predict what the highlighted lines
  are for". Focal: the step card that answers it.
- B-AHB-2 `index.mdx` @99 (`anatomy.sv`): "Step through one property from Pitfall 4 to see each of those
  words in place" (clock and disable, antecedent, consequent). Focal: the step card for the part.
- E-INT-1 `index.mdx` @307 (`constraint_vs_assumption.sv`): which constraint rules could become assumptions.
  Focal: the step card's verdict on the highlighted rule.
- E-PERF-1 `index.mdx` @178 (`profile_baseline.txt`): read the flat profile and decide which row to fix
  first. Focal: the step card for the highlighted row.

### What changed

- Frame: the standard figure panel (`glass-liquid fig-panel`, no backdrop blur) with the tier field, in place
  of the flat card (`rounded-xl border bg-card shadow-card`). Same 1 px border and the same `p-4`.
- Code: still the dark code screen in both themes (`bg-code-surface`, `border-code-border`, Monaco's one dark
  theme). It now sits in a well: a 3 px ring in `--fig-well` and a soft drop shadow (box-shadow only).
- File-name strip: opens with the small lit indicator in the tier colour (`bg-tier-current` with a glow, a
  `before:` pseudo-element, no text), the signature of section 14. Same height.
- Step card (focal): it was a flat `bg-muted` box. It is now a lit cyan object (cyan means active: it is the
  current step): a 3 px `border-l-fig-cyan` rail that matches the bar Monaco draws beside the step's lines,
  a `--fig-cyan-fill` tint over the card, a cyan hairline rim, the top highlight, a drop shadow and a soft
  cyan glow. The left padding is 13 px so the rail and padding take the same 16 px as before: the text wraps
  at the same place.
- Step counter ("Step n of m"): set in a recessed chip (`--fig-well` fill, inset shadow, hairline), with
  tabular figures. Same `text-sm` and colour; `py-1` sits inside the row the buttons already set.
- Previous / Next: the shared `Button` (outline), not edited.
- The off-by-default heuristic analysis panel and the review log (no embed uses either) are not edited; their
  two existing literal colours in the d3 code (`#3b82f6`, `#555`) were there before and remain.
- No literal palette class was added.

### Proof (words and behaviour)

In jsdom, the base file (`git show 42ed5f9d:src/components/ui/InteractiveCode.tsx`, imports re-pointed) and the
new file were each rendered with the exact JSX of each of the 7 embeds (copied from the MDX at run time), one
after the other with the same timing, and walked through the same 20 actions (Next ×8, Previous ×8, Next,
Previous, Next, Next), so every step of every walkthrough and both ends (disabled buttons) were reached. At each
state the check compared all text and every attribute except `class`, `style` and `data-fig-focus` (so every
`aria-*` value, role, title, test id and `data-editor`), plus value, disabled, checked and readOnly of every
element.

- Coverage: 14 walks (each embed twice: once with Monaco blocked, so the plain editor and its "Line n" target
  text show; once with a Monaco stand-in, which falls back to the plain editor after the 8 s load limit part-way
  through the walk, so both editor modes were seen). 294 states compared.
- Result: 294 states, 0 differences, on the final file (the run was also made after the first edit, 0).
- The check does catch a change: with one character added to the plain editor's target-line text in the base
  copy, it reported 189 differing states.
- The scripts were scratch files and are not in the repository.

### Heights

Captures at 390 and 1440 in both themes, the default state plus every operated state (`--states all`: Next
pressed up to 3 times), 16 per embed (12 for B-AHB-2, whose walkthrough has 3 steps): 108 captures. Every one
of them is equal to BEFORE, 0 px, in both themes (the last AFTER round, after the final edit).

| Embed | 390 default | 390 operated | 1440 default | 1440 operated |
|---|---|---|---|---|
| F2D @1146 | 701 | 681, 681, 701 | 661 | 661, 641, 661 |
| F4B @335 | 681 | 681, 661, 681 | 641 | 641, 641, 641 |
| I-SV-2B @313 | 701 | 721, 681, 701 | 661 | 661, 661, 661 |
| I-UVM-3B @99 | 721 | 701, 701, 741 | 661 | 661, 661, 681 |
| B-AHB-2 @99 | 701 | 721, 721 | 661 | 661, 661 |
| E-INT-1 @307 | 741 | 701, 701, 741 | 681 | 661, 661, 681 |
| E-PERF-1 @178 | 781 | 761, 781, 781 | 681 | 681, 681, 681 |

Before and after are the same numbers. The reserved height is 701 (phone) / 661 (desktop). Four embeds were
already off it by more than 4 px before any edit, because the step text is longer or shorter than the reserve
assumes (F4B −20, I-UVM-3B +20 at 390, E-INT-1 +40 / +20, E-PERF-1 +80 / +20); the restyle does not change
that. No state grew; no text had to be enlarged (the smallest text, the file name at `text-label`, was already
measured above the floor by G6).

### Gates (unmodified runs after the last edit, `--only`, base `42ed5f9d`)

| Embed | Last line | Failing gates |
|---|---|---|
| F2D @1146 | FAIL — 3 of 11 gates failed | G11, G12, G14 |
| F4B @335 | FAIL — 4 of 11 gates failed | G5, G11, G12, G14 |
| I-SV-2B @313 | FAIL — 3 of 11 gates failed | G11, G12, G14 |
| I-UVM-3B @99 | FAIL — 4 of 11 gates failed | G5, G11, G12, G14 |
| B-AHB-2 @99 | FAIL — 1 of 11 gates failed | G14 |
| E-INT-1 @307 | FAIL — 3 of 11 gates failed | G11, G12, G14 |
| E-PERF-1 @178 | FAIL — 3 of 11 gates failed | G5, G11, G14 |

All seven pass G2 (0 word differences), G6, G7 (0 new literal paints), G13, G15, G16 and G17. G17 failed in the
first round on F2D, F4B and I-SV-2B ("default focal part has no measurable outline": the rail was an inset
shadow); that was the one fault the restyle caused, and it is fixed (`b2707405`). The lowest mark the gate
measured is now 3.94:1 (the cyan rail, light theme).

Every remaining finding was read in the gate JSON. None is in a part the restyle paints:

- G11 (text past its box) and G12 (text overlap): every finding is Monaco text, code lines or line numbers
  of rows Monaco keeps in its DOM while they are scrolled above the visible top of the editor (the step's
  `revealLineInCenter` scrolls them there), measured against the file-name strip or the sticky-scroll rows that
  cover them. Those rows are clipped by the editor and are not seen on screen (checked in the AFTER images).
- G5 (contrast, F4B, I-UVM-3B, E-PERF-1): every text below the floor is a Monaco code token on the highlighted
  or sticky lines at the top of the editor (for example "interface", "extends", "# self% total%"), with the same
  ratio (1.00 to 1.46:1) in both themes, which places it inside the dark code screen. Its colours come from the
  site Monaco theme and the global `.monaco-highlighted-line` rule, neither edited. In the images those lines read
  normally, so this looks like a measurement of hidden or overlaid rows rather than faint text.
- G14 "first drawing pixels 0.00% changed (floor 5.5%)", all seven: the drawing the gate isolates is the first
  `svg`/`canvas` inside the component, which here is Monaco's own canvas (minimap and rulers). The code screen
  stays as it was by rule, so it does not change. Same gate behaviour as in the TimeSlotTraceVisualizer part.

These were judged from the findings, not proved by a gate run on the base component (the gate's base files hold
texts and art, not findings, and the dev server serves only the edited file). I did not bend the component to
them.

### Decisions a reviewer may want to overturn

- The focal part is the step card, not the highlighted code lines. The lines are lit by Monaco through the
  global `.monaco-highlighted-line` rule (a sky bar and tint), which is shared and was not edited; the card's
  cyan rail is placed to answer that bar. Moving the line highlight to the `--fig-cyan` token would need a
  change in `globals.css` (on the dark code screen the light-theme `--fig-cyan` is too dark, so it would need
  a code-screen variant).
- The tier indicator in the file-name strip uses `--tier-current`, which in light mode is the darker tier hue;
  on the dark code screen it reads dimmer in light mode than in dark mode (visible, not strong).
- The step card is cyan (active) in every embed. It stands for "the current step", never for a role, even
  where the step talks about testbench (amber) or design (violet) parts, as in E-PERF-1.
- The Previous / Next buttons keep the shared outline style; Next is not made primary.

### Unresolved

- G5, G11, G12 and G14 fail on Monaco's DOM as described above. A reviewer who wants them settled could rerun
  the same gates on a checkout at `42ed5f9d` to confirm they were there before, or the gate could skip rows
  clipped by `.monaco-editor` and Monaco's canvases.
- F2D at 1440, first step: the highlighted line 14 is under Monaco's sticky-scroll rows in the AFTER image
  (only lines 15 on are in view). That is Monaco's scrolling, not the restyle; I did not compare it with the
  BEFORE image at that width.
- `npx tsc --noEmit -p .` was run once, clean, after the first commit; the last edit after it changed only
  class strings in the same constant.
