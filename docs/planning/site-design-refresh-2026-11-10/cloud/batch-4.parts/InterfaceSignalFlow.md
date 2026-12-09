## InterfaceSignalFlow

Commit `dd0ca126`. File: `src/components/animations/InterfaceSignalFlow.tsx`. The unit test file
`tests/components/InterfaceSignalFlow.test.tsx` was not changed. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `T1_Foundational/F4B_Interfaces_and_Modports/index.mdx` | line 556, no props | `PASS — every required gate passed` |

The line comes from an unmodified `--only 'InterfaceSignalFlow@556'` run taken after the last edit. G2: 0
differences (default and revealed). G5: 232 texts, min 5.79:1; 88 marks, min 4.10:1; 0 below floor. G6: no phone
text under 11 px. G7: 0 new literal paints. G11 to G17: 0 findings. G14 also printed two REVIEW lines at 1440 (dark
and light): "No drawing isolated in the default state or after the first reveal". The component draws no SVG; it
is HTML boxes, a code screen and a table, so there is no drawing to isolate. These lines are notes, not failures.

One fix round was needed. The first run failed G5 on six samples, all in light mode at 390 and 1440: the clause
`(§25.3)`, `(§25.9)` and `(§14.16)` inside a revealed path step measured 4.16:1. That span had `opacity-80` over
muted text, and the step's new emerald body made it fall under 4.5:1. The span is now `text-muted-foreground`
with no opacity. The words did not change.

### Idea and focal part

The words before the embed: "Load each scenario in turn and **predict** before you reveal: does it compile and run,
fail before simulation starts, or stop with a fatal error at run time?" The figure after it is titled "Where each
of the five cases ends up, and which link broke". So the visual makes one point: an access from a class to a pin
passes four links (instance, handle, modport, signal), and the outcome is decided by the first link that breaks.

Focal part: the path step that decides the outcome, once revealed (`data-fig-focus="path-step"`). That is the step
in error (rose) when one fails, or the signal step (emerald) when every link holds. Before the reveal nothing is
focal, because the answer is not shown yet. In the jsdom walk, all 203 revealed states have exactly this focal
part, and no unrevealed state has one.

### What changed and why

- **Frame.** `VisualFrame` takes `fig-panel` (tier field and sheen). The frame's padding and border are the same.
- **Path steps (the focal area).** The four steps of the path are objects. Each has a body gradient in its state's
  hue over the card, a lit rim and a soft shadow. The colours by state:
  - pending (before the reveal) is neutral glass with the secondary neutral outline, because no state is known yet;
  - ok is emerald at rest (40% of the body gradient) with a full emerald outline;
  - error is rose at full strength;
  - not reached stays a dashed neutral outline at 70% opacity, as before.

  The focal step sits higher (shadow offset 7) and has an outer 1 px ring in its hue, so its outline is heavier
  but the layout does not move. It also has a soft glow in its hue. The ✓ and ✕ glyphs are in the emerald and
  rose text colours.
- **Path well.** The list of steps sits in a recessed well (`--fig-well` with an inset shadow). The well is built
  as `-m-2 p-2`, so the negative margin gives back exactly what the padding takes and the box does not change
  size.
- **Verdict box (revealed).** A legal run is an emerald object at full strength (pass). A compile-time or run-time
  failure is a rose object at full strength (error). Before, these were `emerald-500/10` and `rose-500/10` tints.
- **Scenario buttons.** The pressed preset is a lit cyan object (active). It was `cyan-500`.
- **Direction matrix.** The table sits in a well. A frame child keeps its box with `!mt-2 !-mb-2`, because the
  frame's `space-y-4` sets both vertical margins. The column of the modport named in the current handle type is
  tinted with the cyan soft fill (selected), and its header is in cyan text. With a handle that has no modport,
  no column is tinted. This links the table to the "Handle type" control. It is paint only: no cell, label or
  `aria-label` changed.
- **No literal colour classes left.** Before: `emerald-500`, `rose-500` and `cyan-500`.
- **Not changed.** The kit parts inside: `CodeTrace` (the dark code screen in both themes), `SegmentedControl`
  and `PredictionPrompt`. Also unchanged: DOM order, every word, every `aria-*` value, role, title and behaviour.
  The only new attribute is `data-fig-focus`.

### Proof that words and behaviour are unchanged

In jsdom, the base file (`git show 42ed5f9d:src/components/animations/InterfaceSignalFlow.tsx`, as a scratch copy
under the git-ignored `test-results/`) and the new file were rendered side by side. At every step the walk
compared every `aria-*` value, role, title, test id, form value, checked state and all text. The walk was
scripted:
- every handle type × assignment × statement (48 setups), each revealed without predicting and then changed again,
  and each with each of the three predictions locked in;
- the five presets with the assumptions disclosure open, each revealed, then the next preset loaded and a
  prediction locked in;
- a keyboard walk over the three segmented controls.

In all, 1,193 states (203 of them revealed): **0 differences**. The check catches a change: a copy with one word
changed in a revealed state ("Debug habit" to "Debug habits") gave 42 differences. The scripts are scratch files
and were not committed.

### Heights

The reserved heights are 1692 / 1692 / 1810 / 2576 (desktop / mid / tablet / phone).

| State | 390 before | 390 after | 1440 before | 1440 after |
|---|---|---|---|---|
| default | 2608 | 2608 | 1692 | 1692 |
| assumptions open | 2860 | 2860 | 1816 | 1816 |
| each preset or control pressed (s02 to s10) | 2860 or 2884 | same | 1816 or 1840 | same |

All 44 AFTER captures (390 and 1440, both themes, default plus 10 operated states) have the same height as
BEFORE, with 0 px difference. The default at 390 is 32 px over the reserved phone height both before and after.
That was already so before any edit; fixing it means editing `lazy-mdx-interactives.ts`, which is not this
component's file. No state grew: the component had no text under 11 px.

The capture tool's `--states all` never reveals an answer: its s10 only picks an option. So the five revealed
presets were captured with a separate scratch script at 390 and 1440 in both themes (in
`test-results/design-previews/batch-4/InterfaceSignalFlow/after/revealed/`), and I looked at them. After heights,
presets 1 to 5:
- 390: 3014 / 3046 / 3086 / 3186 / 3126;
- 1440: 1810 / 1870 / 1850 / 1914 / 1850.

No BEFORE was captured for the revealed states. Their heights are equal to BEFORE only by construction: the edits
are paint, plus wells whose margins cancel their padding, and every captured state measured equal. A first round
used `!-my-2` on the matrix well, which made every state 16 px taller. That round was caught by these captures and
fixed before the final set.

### Decisions a reviewer may overturn

- The focal part is the deciding step of the path, not the verdict box. The verdict box is also at full strength,
  because it is a state (pass or error), so a failed run shows two rose objects at full strength: the step and
  the verdict.
- Ok steps that are not focal rest at 40% of the emerald body but keep a full emerald outline. The outline carries
  the state, along with the ✓ glyph and the `aria-label`.
- The selected modport's column in the direction matrix is tinted cyan (selected). This is new emphasis. It adds
  no word, but it does make the table respond to a control where before it was static paint.
- The wells are drawn with negative margins, so the path well and the matrix well reach 8 px into the gaps around
  them. At 390 the panel padding is 12 px, so the well edge sits 4 px inside the panel edge.

### Unresolved

- The default at 390 is 2608 px against a reserved 2576. This was so before any edit and is unchanged.
- No BEFORE images exist for the revealed states. See Heights.
- `PredictionPrompt` (kit) still paints its card in its own amber, emerald and rose. That is not this component's
  file.
