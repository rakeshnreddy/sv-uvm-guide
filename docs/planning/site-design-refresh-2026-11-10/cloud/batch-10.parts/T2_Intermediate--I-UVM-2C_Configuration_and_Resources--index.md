# Figures batch 10: I-UVM-2C_Configuration_and_Resources

Lesson `content/curriculum/T2_Intermediate/I-UVM-2C_Configuration_and_Resources/index.mdx`, gate base `626921f0eb5c`.
One hand-drawn figure, the recap picture of "Who wins a config_db lookup", redrawn in the new figure look. It passed
its own gate (`--only svg@318`, every required gate) on an unmodified run after its last edit, was captured at 390 and
1440 in both themes, and was looked at next to its BEFORE capture. No waiver line was needed: the figure has a focal
part named by the recap's rule.

## svg@318 (still svg@318): three filters, then precedence

- Idea: `get()` keeps only entries that pass the three filters (exact field, exact type, matching scope glob); among
  those the highest precedence wins, which during build is 1000 minus the context depth.
- Focal part: the build precedence box ("build: precedence = 1000 − depth of cntxt"),
  `data-fig-focus="build-precedence"`. The recap's rule: "the highest precedence wins: during build that is the
  highest context (1000 minus depth)"; the explorer debrief above it opens on the same point (999 beats 998 although
  the env's `set()` ran later).
- What changed:
  - No panel and no title strip: the recap card is already glass, and the figure has no visible title (only its
    aria-label). `data-recap-picture="wide"` added, so the card puts the picture beside the rule only when the
    picture gets 320 px (as in I-SV-1's recap).
  - The three filter chips are neutral glass objects (quiet gradient, lit rim, soft shadow); they were cyan outlines.
  - New neutral connector: a stem from each chip joins a bar that leads, with an arrowhead, into the precedence well
    ("then precedence"). No text on it.
  - The two precedence boxes sit in one well. The build box is the focal part: neutral glass, 2.5 px outline, raised
    shadow, neutral glow, its first line at weight 600. It was an emerald tint.
  - The "before or after build" box keeps its dashed neutral outline at rest (H3).
  - All text 11.5 units (was 11 and 10), so it is 11.36 px at 390. viewBox 320 x 168 (was 320 x 150).
- Gate: PASS after 2 runs. Run 1 failed G2: I had put the ✓ of "scope glob ✓" in an emerald tspan, and the gate
  read the string as "scope glob ". The tspan was removed; run 2 passed all gates (G5: 28 texts, min 7.43:1;
  32 marks, min 6.51:1; G6: 0 phone samples under 11 px).
- Rounds of looking: 1 (plus a re-capture after the G2 fix). Checked by eye at 390 and 1440 in both themes: every
  label keeps clear of its box border; the arrowhead ends on the well's top edge.
- Commit 99e835b94.

## Heights

Rendered svg size, CSS px, from the captures (before → after):

| Figure | 390 | 1440 |
|---|---|---|
| svg@318 | 316 x 148 → 316 x 166 | 359 x 168 → 359 x 188 |

The growth (18 px at 390, 20 px at 1440) comes from making the text legible: the 10-unit lines were 9.9 px and the
11-unit lines 10.9 px at 390. There is one composition, no phone copy: at 11.5 units the one drawing keeps 11 px at 390.

## Decisions a reviewer may overturn

1. **The figure is neutral.** The old cyan filters and emerald build box had no meaning in this lesson: cyan is
   "active / 1" and emerald is "match". The focal build box is neutral glass with a neutral glow, as in I-SV-1's
   recap and parameterized-classes. A case can be made for emerald on the ✓ of "scope glob ✓" (a match), but
   colouring only the glyph splits the string and fails G2, so it stays neutral.
2. **The connector from the filters to the precedence well is new.** It is an unlabelled neutral line with an
   arrowhead, added to show "three filters, then precedence". It can be removed with no word changed.
3. **The build box as the focal part.** The figure could also be read as two equal precedence cases. I took build
   from the recap rule and the debrief. If a reviewer reads them as equals, drop `data-fig-focus` and the glow and add
   the waiver line "no focal part: the two precedence cases are equals".

## Unresolved

- None in this figure. The precedence numbers (1000, 999, 998, 997) are an ordered scale that could take the fuchsia
  ramp, but a ramp mark needs its value beside it, and the numbers share one text line; I did not split it.

## Closing stage

- No edit to the lesson (ruling L2 accepts the bracket and arrow in `svg@318`; ruling L1 keeps it neutral).
- Prose check: `git diff 626921f0eb5c..HEAD` of the lesson has one hunk, starting at line 318 inside `svg@318`.
  A script that replaces every `<figure>` and `<svg>` block with a placeholder finds the rest of the lesson
  identical to the base.
- Full lesson gate (no `--only`), one run after the last edit to any file of this job:
  "PASS — every required gate passed". G1 "13 source instances, 13 rendered; 0 old"; G2 0 differences; G5 316 texts (min 4.78:1),
  164 marks (min 3.39:1); G6 0 phone samples under 11 px; G9 tsc, Vitest and ESLint clean; G11 to G17 0 findings.
  Two REVIEW G14 lines for the `ConfigDbExplorer` interactive (another lane's visual): "no drawing isolated".
- This run was started by another job that ran this closing job's gate script by mistake (the two jobs shared a
  scratch folder and a file name). The command was this job's command, on this worktree, after this job's last edit.
