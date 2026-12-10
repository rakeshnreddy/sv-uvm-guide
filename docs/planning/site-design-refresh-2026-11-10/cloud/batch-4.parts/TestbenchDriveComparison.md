## TestbenchDriveComparison

Commit `0e02a931`. File: `src/components/visuals/TestbenchDriveComparison.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`. Not edited, because other components use them: the kit parts
`PredictionPrompt`, `CodeTrace`, `ValueChip` and `FidelityBadge`, and the shared `scheduler/RegionStrip.tsx`.

### Idea and focal part

The component has no props, so both embeds render the same thing. Its three cards appear once the prediction is locked
in or revealed.

- F2E `index.mdx` @252: "read only the verdict and the values". The first point listed after it is "`din = 7` is a
  race. Some legal orders let the flop capture 7, one cycle early". Idea: of the three drive styles, only the blocking
  one races. Focal part: the `din = 7` card and its "⚠ race" verdict (`data-fig-focus="race"`).
- F3C `index.mdx` @355: "which styles make the flop capture the pre-edge value in every order?", and after it, "`din = 7`
  writes in Active, the region where the flop reads `din`, so the flop captures 3 or 7 depending on the order". Idea and
  focal part are the same as in F2E.

### What changed

- Frame: the standard figure panel (`glass-liquid fig-panel`), with the tier field. In the default state this is the
  only visible change, because everything else on screen there is the kit's `FidelityBadge` and `PredictionPrompt`.
- The `din = 7` card (focal) is a lit rose object at full strength (rose means error): body gradient
  `--fig-rose-body` at `--fig-obj-top`/`-bottom`, the lit rim, raised (shadow offset 7) with a rose glow, and a heavier
  outline drawn as a 1 px ring outside the 1 px border, so the box keeps its size. Before, it had a flat
  `rose-500/[0.06]` fill.
- The two deterministic cards rest as emerald objects (emerald means match) at 40% of their body, with the rim and a
  flat shadow (offset 3). The outline is full `fig-emerald`. Before, it was `emerald-500/40` fill and border.
- Verdict chips: the race chip is a solid rose chip with a rose hairline and a small glow, in `fig-rose-text`. The
  deterministic chips are emerald chips in `fig-emerald-text`. Before, both used literal palette colours.
- The value readout ("Flop captures", "Testbench read of q") is a neutral glass tray on the card base
  (`hsl(var(--card)/0.85)` with a hairline and rim). Negative margins cancel its padding, so nothing moves. It is
  there so the value chips keep their contrast on the lit rose card (see Gates).
- The captured `q` value that differs from the pre-edge `din` (the `q 7` of the race) gets a 2 px rose ring. The
  value is taken from the scenario's `initial.din`, not hard-coded.
- The region strip sits in a well (fill and inset shadow, no padding). The strip itself is unchanged.
- The code stays the dark code screen in both themes. It gets an inset shadow plus a small drop shadow.
- G7: 0 new literal paints. Two literal-palette lines were removed.

### Proof (words and behaviour)

In jsdom, the base file (`git show 42ed5f9d:<file>`, as an untracked scratch copy beside the component) and the new
file were rendered side by side and put through the same seeded walks. Each walk acted, by click, Enter or Space, on
whatever controls were on screen: the four prediction options, "Lock in prediction", "Reveal without predicting",
"Assumptions and limits" and any control that appeared later. At each step it compared, for every element in DOM order,
all text, every `aria-*` value, role, title, test id, name, type, value, checked and disabled state, tabindex, `open`,
and the whole text content.

- Coverage: one configuration (the component has no props, and both embeds are `<TestbenchDriveComparison />`). 16
  seeded walks of 80 steps. 1,195 of the states compared show the three cards, and 155 show a wrong-answer feedback.
- Result: 1,296 states compared, 0 differences.
- The check does catch a change. With "Testbench read of q" changed to "Testbench read of Q" in a copy of the base,
  1,195 states reported a difference (every state that shows the cards).
- The scripts and the base copies were scratch files. They were deleted and are not in the repository.

### Heights

Captures were taken at 390 and 1440 in both themes, in the four states the capture tool walks, so 16 per embed and 32
in all. Every AFTER height equals its BEFORE height (0 px difference), and the two embeds give the same numbers:

| State | 390 before | 390 after | 1440 before | 1440 after |
|---|---|---|---|---|
| default | 688 | 688 | 462 | 462 |
| open "Assumptions and limits" | 1040 | 1040 | 638 | 638 |
| choose "Only the clocking block" | 1040 | 1040 | 638 | 638 |
| lock in prediction (cards shown) | 3009 | 3009 | 1909 | 1909 |

The default matches the reserved heights in `lazy-mdx-interactives.ts` (mobile 688, desktop 462). No operated state
grew.

### What I looked at

- The default contact sheets of both embeds.
- The 1440 state sheets (cards shown) of both embeds, in both themes. I looked at these twice: before and after the
  readout tray was added.
- Full-size crops of the cards at 390 in both themes, for F2E (first round) and F3C (final round).

The race card reads as the lit part in both themes, and the deterministic cards sit back. The verdict chips, the
`q 7` ring and the readout tray are legible at 390. The code screen stays dark in light mode. In light mode the lit
rose card is a pale pink, and the readout tray reads as a white panel inside it.

### Gates (unmodified `--only` runs after the last edit, base `42ed5f9d`)

| Embed | Last line | Failing gates |
|---|---|---|
| F2E @252 | FAIL — 2 of 11 gates failed | G5, G12 |
| F3C @355 | FAIL — 2 of 11 gates failed | G5, G12 |

Both embeds pass G2 (0 differences), G6 (0 phone text under 11 px), G7 (0 new literal paints), G11, G13, G14, G15, G16
and G17. Each run also prints two `REVIEW G14` lines ("No drawing isolated in the default state or after the first
reveal"). These are review items, not failures.

- G5: 20 below floor in each embed. All 20 are texts inside the shared `RegionStrip`, and they fail the same way in all
  three cards: the violet `q<=din` read mark (lowest 1.93:1), the amber `din` write mark (lowest 3.35:1), and the
  region header "ReNBA" at 390. `RegionStrip` paints these with literal palette colours, and this job did not edit it.
  I did not run the gate on the base, so I cannot show the base numbers for these 20. They fail equally on the race
  card and on the two resting cards, which have different backgrounds, so the strip's own colours are the likely cause.
- The first gate run showed 6 more G5 findings, and my restyle caused them. I fixed both causes:
  - The resting cards' outline at `fig-emerald/70` measured 2.53:1 in light mode. It is now full `fig-emerald`, and
    marks now measure 3.38:1 or more.
  - The "seen" label in the race card's value chip measured 4.11:1 in light mode. Pixels show the base at about 4.55:1;
    the lit rose body under the translucent chip took it below the floor. The neutral readout tray fixed it, and "seen"
    no longer appears in the findings.
- G12: 6 findings per embed, all in `RegionStrip`. The header labels "ReIn", "ReNBA" and "Post" overlap by 2 to 5 px at
  390 and 1280. The strip's nine-column grid is unchanged, so this overlap is in the base layout too.

The component was not changed to fit these gates.

### Checks

- Unit tests: `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`, 47 of 47
  pass. No test was changed.
- `eslint --max-warnings 0` is clean on the component.
- `npx tsc --noEmit -p .` exited 0 with no errors, for the whole tree at that moment.

### Decisions a reviewer may overturn

- The focal part is the racing card, not the two deterministic ones. The question asks which styles are safe, but both
  lessons' words lead with "`din = 7` is a race".
- The deterministic cards keep a full-strength emerald outline at rest. Only their body is at 40%. At 70% the outline
  fell under 3:1 in light mode.
- The value readout is a neutral glass tray on the card base. It is an added panel, and it exists for contrast.
  Another option would be a less deep rose body, but that would break the focal part's full-strength rule.
- The `q 7` chip gets a rose ring (an error value). It is the value the lessons name ("capture 7, one cycle early"),
  but it is a second rose accent inside the focal card.

### Unresolved

- `scheduler/RegionStrip.tsx` (shared) still has the old look: literal violet and amber marks under the floors, a
  literal rose box on the region where read and write meet, and header labels that overlap at 390 and 1280. It causes
  every remaining G5 and G12 finding in both embeds. It needs one restyle together with its other users.
- The kit's `PredictionPrompt` (the whole default state) still paints the prediction card and its verdicts with literal
  amber, emerald and rose. Batch 1 already asked for this kit change.
- The kit's `ValueChip` uses literal colours and an opacity-90 name label. Its contrast depends on what sits under it,
  which is why the readout tray was needed.
- The capture tool walks one prediction path (a wrong answer, then lock). The correct answer and "Reveal without
  predicting" were walked only in the jsdom proof, not captured. The cards render the same in every reveal path.
- Captures are not committed (`test-results/design-previews/batch-4/TestbenchDriveComparison/{before,after}`).
