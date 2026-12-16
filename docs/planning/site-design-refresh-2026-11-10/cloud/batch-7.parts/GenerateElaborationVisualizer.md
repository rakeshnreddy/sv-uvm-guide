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

## Closing stage

Commit `333146f7` (only `src/components/visuals/GenerateElaborationVisualizer.tsx`). Rulings D7 and the closing brief
(rest-and-rings job).

- **Resting parts rest in full (S3, review finding 6).** A resting path chip now has the amber rim at 80% and its path
  in `text-muted-foreground`; the body stays at 40%. The focal chip keeps the full rim and `text-foreground`. I tried
  the rim at 50% first: G5 failed it in light at 2.03:1 (mark floor 3:1). 80% is the lowest that keeps 3:1 in light
  (computed 3.26:1; the gate measured 3.27:1). So in light the resting rims are still visibly amber; the rest reads
  through the 40% body and the secondary text colour, and the asked chip is the only one with the dark text, the full
  body, the raised shadow and the ring.
- **Ring clears its neighbours (S16, finding 31).** First try: ring on the chip's edge (`-inset-px`). G5 then read the
  focal chip's own amber rim under the ring at 1.00:1, so I dropped it. Final: the ring stands 3 px out
  (`-inset-[3px]`), clear of the rim, and the list spacing goes from `space-y-1.5` to `space-y-2.5` (6 px to 10 px), so
  the ring keeps a 7 px band to the chips above and below (was about 2 px). No negative margins. This grows the
  revealed list by 4 px per gap; the default state is unchanged.
- **Leftover `data-fig-wrap=""` (finding 32).** Removed from the CodeTrace wrapper. Nothing changes on the page.
- **Fresh AFTER captures.** Taken after the last edit, all states the capture tool reaches (36 captures, 0 errors), with
  compare sheets against `before/`: `test-results/design-previews/batch-7/GenerateElaborationVisualizer/close/`
  (not committed).

Words and behaviour: a jsdom comparison of the batch-head file (`cbe555ac`) against the new file, class, style and
`data-fig-*` removed and empty `aria-hidden` ring spans dropped, over 22 states (each of the four predictions locked,
reveal without predicting after a channel change, both checkboxes then reveal, the runtime view): identical. Scratch
script, not committed. Unit tests `GenerateElaborationVisualizer.test.tsx` and `a11y-phase0.test.tsx` pass; eslint is
clean on the file; `npx tsc --noEmit -p .` exits 0.

Heights (default state, from the capture index): 390 dark and light 1229, 1440 dark and light 859; reserved 1229 and
859. Difference 0.

Gate, an unmodified run after the last edit: `node scripts/figure-gates.cjs
content/curriculum/T2_Intermediate/I-SV-6_Compiler_Directives_and_Generates/index.mdx --base ed12fb19… --url
http://127.0.0.1:3210 --only 'GenerateElaborationVisualizer@438'`: `PASS — every required gate passed` (G2 0
differences; G5 60 texts min 5.71:1, 12 marks min 3.27:1; G17 16 views, 0 findings). REVIEW G14 "No drawing isolated",
1440 both themes: accepted (D2).

Looked at: the revealed state (lock in prediction, `if (EN_COV)` first) at 1440 light and dark and 390 light, before and
after the spacing fix, and crops of the elaborated hierarchy. The ring has a clear band on both sides; resting chips
read quieter than the asked chip in both themes. 390 dark was measured by the gate, not viewed.

Left for a later pass (per D7): kit `PredictionPrompt` layout (finding 12), keyboard focus at the channel minimum (22),
20 px checkbox rows (24).
