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
