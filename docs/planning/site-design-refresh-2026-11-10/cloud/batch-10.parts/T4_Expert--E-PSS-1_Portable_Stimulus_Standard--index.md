# E-PSS-1_Portable_Stimulus_Standard (figures batch 10)

Lesson `content/curriculum/T4_Expert/E-PSS-1_Portable_Stimulus_Standard/index.mdx`, gate base `626921f0eb5c`. Waiver
and focal lines are in `../../reports/E-PSS-1_Portable_Stimulus_Standard.md` (new file). BEFORE captures:
`test-results/design-previews/batch-10/E-PSS-1_Portable_Stimulus_Standard/before/`; AFTER captures (390 and 1440, both
themes): `test-results/design-previews/batch-10/T4_Expert--E-PSS-1_Portable_Stimulus_Standard--index/after/`. All three
figures were looked at in both themes at 390 and 1440 against BEFORE.

## Figures (page order)

1. figure@92 (now figure@92), the release timeline, no title. Idea: the PSS releases in order; 3.0 is the current
   standard and 3.1 only a draft. Focal: the 3.0 dot (`data-fig-focus="current-standard"`), from the caption ("The
   larger, darker dot is the current standard"). Changed: panel (`glass-liquid fig-panel`, `fig-stage`, capped at
   480 px, no title strip because the figure has no title); the 3.0 dot is the one lit mark, solid tier colour with a
   2.5 outline, glow and a deeper shadow, still the largest; the other three releases are neutral glass dots (the
   cyan had no stated meaning); the draft keeps its dashed dot and the dashed line to it; the axis is the secondary
   neutral at 1.5; text from 10 to 11.5 units (was about 10.5 px at 390), second lines at 0.8. Same viewBox.
   Gate: "PASS — every required gate passed" (G17 16 views, 0 findings). Attempts: 1. Commit 6e72486aa.
2. figure@583 (now figure@597), "P(len) for burst_write", inside the answer `<details>`, no title. Idea: `dist`
   puts all the probability on 1, 4 and 8 to 16; 2, 3, 5, 6 and 7 never occur. Focal: none; waiver line ("the
   caption reads the chart as one distribution ... and names no one bar as the point"). Changed: panel capped at
   480 px; a recessed plot well; bars are solid neutral marks (`fig-solid fill-fig-generic`, shaded toward the base,
   soft shadow) instead of unexplained cyan; bars are twice as tall as before in the same proportions (20:60:13 became
   40:120:26), so the plot fills the panel instead of leaving the top third empty; text from 9 and 10 to 12 units
   (tick labels were about 9 px at 390). Same viewBox. Gate: "PASS — every required gate passed". Attempts: 1 gate run
   (one capture round before it: the first drawing left the top of the panel empty). Commit 5e12f8d31.
3. svg@725 (now svg@760), recap picture "Six timing rules, each drawn as bars over scenario time ..." in the
   VisualRecap "PSS scenario rules at a glance". Idea: each rule allows a different overlap of actions over scenario
   time. Focal: none; waiver line keyed by the svg's name (the recap card sets six rules side by side as equals; the
   key under the picture carries the reading). Changed: no panel (the recap card is the glass),
   `data-recap-picture="wide"`; each rule in its own recessed well, which replaces the old hairline separators;
   filled bars are solid neutral marks shaded toward the base, outlined bars stay hollow neutral outlines (1.5), as
   the key under the picture says; text from 11 to 12 units (was about 10.2 px at 390); rows 14 units apart (they
   were 11, and the last row of "state" sat on its separator). Gate: "PASS — every required gate passed". Attempts:
   2 (1: G14 "missing a declared focal part or a report reason": the waiver was keyed "svg@760", but the gate matches
   an svg by its name, the aria-label; keyed by the name, 2: pass). Two capture rounds (the first had the headings
   3 units under the well tops; moved down 1 unit per block). Commit 87134e8f1.

## Heights

- svg@760: viewBox 340 x 304 became 340 x 351, because text under 11 px at 390 had to become 12 units with room
  between rows. At 390 the picture goes from 284 to 327 CSS px.
- figure@92 and figure@597 keep their viewBox; each gains only the panel's padding (at 390 the captured figure,
  caption included, goes from 235 to 247 and from 298 to 306 CSS px).

## Decisions a reviewer may overturn

1. figure@92: the focal 3.0 dot takes the tier colour (amber in tier 4), as the I-SV-9 timeline of this batch did.
   In light mode it is the darker dot, as the caption says; in dark mode it is the filled, larger dot among hollow
   ones (the base was the same: a brighter cyan fill). Its label stays the primary colour, bold.
2. figure@597: the bars are neutral, not the ramp. Probability is an ordered quantity, but the height already
   carries it and the released coverage bars of I-SV-3A are neutral too. The ramp (6.7% / 10% / 30% in three steps)
   would add colour; say so if you want it.
3. svg@760: all bars neutral; the cyan on filled bars had no stated meaning (cyan is "active", and the outlined
   bars execute too). The rules are drawn as bars in recessed wells, not as a dark code screen: they are a schedule
   picture, not a waveform (H6).
4. Waiver lines for figure@597 and svg@760 (no focal part). For figure@597 the "never" values could be argued as the
   point (the prose after it: "2, 3, 5, 6 and 7 never occur"), but they are empty slots and nothing is drawn there.

## Unresolved

- No full lesson gate was run (only `--only` runs per figure). The kit figures, TimingDiagrams and interactives of
  the lesson are not part of this order and were not touched.
- The waiver for svg@760 is keyed by its full aria-label; if that label ever changes, the line must change with it.

## Closing stage

Lesson commit 0ea041f60 ("Figures batch 10: E-PSS-1_Portable_Stimulus_Standard closing fixes"). Captures:
`test-results/design-previews/batch-10/T4_Expert--E-PSS-1_Portable_Stimulus_Standard--index/close/` (sheet for
figure@597, 390 and 1440, both themes), looked at beside the batch's sheet in `after/`.

- **figure@597, ruling L1(b) (item 1).** The nine 6.7% bars are `fig-solid fig-ramp-mark fill-fig-ramp-1`, the 10% bar
  `fill-fig-ramp-2` and the 30% bar `fill-fig-ramp-4`, each still shaded toward its base by the existing
  `fig-stop-shade` gradient (section 14, a bar). Full strength, no glow, no focal part; the waiver stays. No rose
  mark is in the figure (the rest of it is neutral: the well, the text). The ramp's 3:1 floor against a well is
  `tests/app/theme-contrast.test.ts` ("a solid ramp mark: every step holds 3:1 against its surround, a well
  included"); I ran its ramp tests (`-t ramp`): 16 passed.
- **The drop shadow under the bars is gone.** The first gate run after the recolour failed G5: 20 marks below the
  floor, all in the light theme, ramp-1 at 2.36 to 2.43:1 and ramp-2 at 2.81:1. G5 measures a solid mark against
  the page with that mark hidden, so the blurred `fig-shadow` copy under each bar was the "background" it read. The
  bars stand on the well floor, so the shadow showed only as a faint halo at the sides. I removed the shadow group
  and its filter. Nothing else about the bars changed. Rerun: marks min 3.89:1. In the capture itself the light
  6.7% bars read about 4.4:1 against the well next to them (pixel luminance 0.17 against 0.93).
- **One axis line (item 2).** The separate axis line (y 150) is removed and the well now ends at y 150 (height 142,
  was 146 ending at 154), so the well's bottom border is the axis the bars stand on. Its 2-unit shadow spill below
  the floor was trimmed first, then the shadow went (above).
- **'10%' clearance (item 2).** The well starts at x 6 (was 12, width 344, right edge unchanged at 350), so '10%'
  (centred on x 29) starts about 10 units from the well's left border (was about 4).
- **Looked at.** In both themes and at both widths there is one line under the bars, the ramp reads in order (6.7%
  palest, 30% strongest), and '10%' sits clear of the border. Heights unchanged (viewBox unchanged).
- **Prose.** A script read `git diff -U0 626921f0eb5c..` of the lesson and checked that every changed line lies
  inside one of the batch's figures (figure@92, figure@597, the recap svg now at line 757): 5 hunks, 0 outside.

Gate runs (after the last edit):

- `--only figure@597`, first run: FAIL G5 (marks min 2.36:1, 20 below floor; the shadow under the bars, above).
- `--only figure@597`, after removing the shadow: PASS — every required gate passed (G5 texts min 7.87:1, marks min
  3.89:1).
- Full lesson (no `--only`): PASS — every required gate passed (17 of 17: G1 19 instances, 0 old; G2 0 differences;
  G5 196 texts min 7.81:1, 164 marks min 3.89:1; G6 0 phone samples under 11 px; G9 tsc, Vitest and ESLint 0). It
  printed 593 KIT NOTE lines, all for kit figures (ArchitectureDiagram, SequenceDiagram, TimingDiagram and the
  PSS interactives), which no gate counts as a failure. It wrote the untracked report
  `docs/planning/site-design-refresh-2026-11-10/reports/E-PSS-1_Portable_Stimulus_Standard.json`, not committed.
