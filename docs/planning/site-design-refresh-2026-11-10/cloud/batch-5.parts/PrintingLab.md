## PrintingLab

Commit `7a0d419b522276ed2353eace89d60f941e1f104a`. File: `src/components/visuals/PrintingLab.tsx`. Base commit for every gate run:
`36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6`. No other source file, test, lesson, kit, gate or baseline file was edited.
Kit parts the lab uses (`VisualFrame`, `CodeTrace`, `SegmentedControl`, the `FidelityBadge` inside the frame) keep their
own look. The lab still reads the kit's `valueStyles` cue words ("logic 0", "unknown (X)") and `comparisonStyles`
glyphs (✓, ✕), but no longer their literal palette classes.

### Proved in

All three embeds are in `content/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx` (the lesson
is unchanged since the base, so the lines are the base lines).

| Embed | Props | Gate, last line |
|---|---|---|
| @153 | `mode="format"` | Not run |
| @412 | `mode="monitor"` | Not run |
| @1442 | `mode="monitor" preset="replaced-list"` | Not run |

**No browser job was run for this component: no AFTER capture and no gate.** Before the first one, swap used was over
the 10 GB line, and it stayed over at six checks five minutes apart (14:07 to 14:32: 10,826, 10,826, 10,818, 10,794,
10,786 and 10,786 MB; free disk 13 GB each time). The rules say to wait and look again six times at most, then report,
so the captures and the three gate runs were not started. Nothing that needs a browser in this report was done.

Next step, when swap used is under 10 GB (each through `scripts/browser-slot.sh`, one at a time, from the worktree
root):

1. `node scripts/figure-capture.cjs --url http://127.0.0.1:3210 --route /curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/index --out test-results/design-previews/batch-5/PrintingLab/after/F2D_Reusable_Code_and_Parallelism --only PrintingLab --widths 390,1440 --states all --sheet-width 1440 --compare test-results/design-previews/batch-5/PrintingLab/before/F2D_Reusable_Code_and_Parallelism`
2. `node test-results/proof-printinglab/extra.cjs test-results/design-previews/batch-5/PrintingLab/after/extra`
   (a scratch script, not committed, in the git-ignored `test-results/`: the revealed format lab for each example,
   the revealed monitor lab and a checked `$fmonitor` bench, the debug case solved and fixed, at 390 and 1440 in both
   themes; the capture tool's ten states never reach a reveal in @153 or @412).
3. `node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx --base 36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6 --url http://127.0.0.1:3210 --only 'PrintingLab@153'`,
   then `@412`, then `@1442` (the gate base `reports/F2D_Reusable_Code_and_Parallelism.36a3a3fe1cc9.base.json`
   exists).

### Idea and focal part

From the lesson's words around each embed and the lab's own title:

- @153, `mode="format"`, "What exactly does $display print?". The prose: "Notice that `%0` shrinks the field to the
  minimum width, while the plain specifier pads to the width of the largest value the type can hold", and a hex digit
  prints `X` or `Z` from its group of bits. Idea: the exact printed text, one cell per character, is set by the field
  width and by each digit's group of bits. Focal part: the printed text (the "Printed text" panel of character cells),
  which exists once the learner checks or reveals (`data-fig-focus="printed-text"`). Before that the lab draws no
  focal part: the learner is still predicting.
- @412, `mode="monitor"`, "When does $monitor print?". The prose: "Notice that a second `$monitor` replaces the first
  list, while a `$fmonitor` runs beside it." Idea: one `$monitor` watch list is active at a time. Focal part: the
  `$monitor` row of watch-list bands on the run's timeline (`data-fig-focus="monitor-list"`), shown after the check or
  reveal: the first list's band ending where the second call's band starts, or running on when the second call is a
  `$fmonitor`, whose band rests in its own row beside it.
- @1442, `mode="monitor" preset="replaced-list"`, "The signal that went quiet" (debug case 1, "the log that lies"):
  the learner reads a log that does not show a change of `a` at 50 ns, finds the line responsible, then compares each
  fix's log with it. Focal part: the log of the bench as written ("The log", `data-fig-focus="symptom-log"`), in its
  error state (it hides a real change), the same choice SubroutineLab made for the lesson's other debug kata. The fix
  timeline's bands rest, so the visual keeps one focal part.

### What changed and why

- **Panel.** `VisualFrame` gets `fig-panel` (the tier field behind the lab). No size change.
- **Wells.** Groups that hold controls are recessed wells (`fig-well` tint, inset shade, `fig-generic` outline): the
  format lab's prediction panel, the bench controls ("Change the bench") and the slot predictions of the monitor lab.
  The two drawings are screens, also wells: the group strip ("Groups of 4 bits, counted from bit 0") and the run's
  timeline ("The run, 0 to 60 ns").
- **Code and log screens.** `CodeTrace` (kit) is unchanged. The lab's own log panels and character cells keep the
  dark code surface in both themes; a log panel carries the well's shade over the code surface (it sits lower).
- **Bits (format lab).** The bit buttons and the bits of the group strip were the kit's literal palette classes; they
  are lit objects at rest (40% of the body hue, lit rim, shadow at offset 3) in the protected value hues from the
  figure tokens: slate 0, cyan 1, rose x with its diagonal hatch (now `fig-rose` at 0.22 over the body), amber z with
  its dashed outline. Glyphs in the matching `-text` token. The bracket rules under the groups are `fig-generic`.
- **Printed text (focal in @153).** The panel is neutral glass (the text has no role), raised (shadow offset 7), with a
  heavier outline (the 1 px `fig-generic` border and a 1.5 px ring in the same neutral) and a soft neutral glow. The
  cells stay code cells; the ✓ and ✕ under them are `fig-emerald-text` and `fig-rose-text`.
- **Verdicts.** "Correct" is an emerald object at full strength, "Not quite" a rose object, both raised; their leading
  words take the emerald and rose text tokens. The partial verdict of a fix ("Partly fixes it") is neutral glass, as it
  was neutral before. The gap note ("Not part of this bug") is neutral glass.
- **Timeline lanes.** The values of `a` and `b` (4-bit vectors) were neutral chips; they are indigo objects at rest
  (multi-bit values), text in `fig-indigo-text`.
- **Watch lists (focal row in @412).** A watch list is a testbench part, so its band is amber. In @412 the `$monitor`
  row is lit: full amber body, 2 px amber outline (solid for the first call, dashed for the second, as before), raised,
  with a soft amber glow. The `$fmonitor` row (`b.log`) and every band in @1442's fix timeline rest at 40%, 1 px
  outline, same solid and dashed. The band text stays `text-foreground`.
- **Monitor off and print markers.** "$monitor flag off" spans are recessed (a well tint and inset shade) with their
  dotted outline; the P, now and ? markers are neutral glass chips that keep their dashed, solid and dotted outlines
  (the key's words describe them). The match and mismatch words of each revealed slot use the emerald and rose text
  tokens.
- **Symptom log (focal in @1442).** The dark code screen keeps its colours; its outline is `fig-rose` with a 1.5 px rose
  ring, raised, with a soft rose glow (`bg-clip-padding`, so the outline is measured against the stage, not the
  screen).
- **Not changed.** Buttons (primary, secondary, text), the selected suspect and fix markers (`border-l-primary`), the
  input, the selects and the checkbox keep the site's control look (DESIGN.md section 2). Lane baselines and the time
  axis keep their hairlines.

### Proof

Words and behaviour unchanged, in jsdom: the base file (`git show 36a3a3fe…:src/components/visuals/PrintingLab.tsx`,
copied into the git-ignored `test-results/proof-printinglab/`) and the new file rendered side by side in one document,
the same action applied to both, and the two compared after every action:

- Seeded random walks: the 6 configurations the lab takes (format with no preset, which is r1, and with `10x1`,
  `all-z`, `xz-digit`; monitor; monitor `replaced-list`; the three embeds are among them) × 8 walks × up to 120 actions
  over whatever controls are on screen (buttons, radios, selects with a random enabled option, the checkbox, the
  details summary, the prediction field typed with spaces, `·`, digits, x and z, and Enter in it): 5,808 compared
  states, 0 differences.
- Scripted format walk: 4 examples × 3 widths × 6 specifiers, each through width, specifier, a bit press, Reveal, Try
  another prediction, a typed guess and Check: 504 states, 0 differences.
- Scripted monitor walk: every bench the controls allow (second call none or 6 times × `$monitoroff` none or 6 ×
  `$monitoron` none or 6 × `$monitor` or `$fmonitor`; a time another control already holds is disabled and was left
  as it was), each set up, revealed, predicted again, answered in every slot
  and checked, with the first-list checkbox toggled: 6,174 states, 0 differences.
- Scripted debug walk: each of the 4 suspect lines, each of the 4 fixes, Start over, then Skip to the fixes and each fix
  again: 15 states, 0 differences.
- In all, 12,501 compared states, 0 differences.
- Compared at every state, in document order: every element with its own text or a semantic attribute (every `aria-*`,
  role, title, data-testid, name, for, type, value, open, hidden, disabled, tabindex, href, min, max, step, id; ids
  normalised in order of appearance), the live value, checked, selected and disabled state of every input, select and
  option, whether each details element is open, which element of each lab last took focus (recorded per lab, since
  only one element of a document can hold focus), and the whole text. Class, style and `data-fig-focus` are left out.
- Mutant check: the same run with three words changed on the base side ("Printed text", "watch list", "Not quite.")
  reports 8,243 of the 12,501 states (seeded 1,914, format 144, monitor 6,174, debug 11), so the comparison sees a
  changed word wherever one is on screen.
- Vitest exited 1 on the full run because of one unhandled worker error, "Timeout calling onTaskUpdate" (an IPC
  timeout during the 82 s synchronous monitor walk); all 5 tests of the proof passed, and the counts above are its own.
- The proof ran on the committed file (there was no edit after it).
- Unit tests: `tests/components/PrintingLab.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`, 51 of 51 pass,
  no expectation changed. `eslint --max-warnings 0` clean on the file. `npx tsc --noEmit -p .`: 0 errors in the whole
  project when it ran.

### Heights

Default state, CSS px of the lab element at 390 / 1440, from the capture tool's BEFORE index:

| Embed | Default before | Default after | Reserved by `lazy-mdx-interactives.ts` (mobile / desktop) |
|---|---|---|---|
| @153 | 1055 / 803 | not measured | 1055 / 803 |
| @412 | 2161 / 1765 | not measured | 2161 / 1765 |
| @1442 | 1300 / 1192 | not measured | 1300 / 1192 |

The after heights were not measured (no browser job, see Proved in). From the diff, no rule that sizes a box changed:
every panel keeps `rounded-xl border p-3`, the verdicts `rounded-lg border p-3`, the bits `border` with `h-10` and
`h-8`, the lane chips, markers and off spans their `border`, padding and position. What was added is colour,
backgrounds, box shadows (rims, rings, glows, inset shades) and `bg-clip-padding`, none of which takes layout space.
The one width change is the focal `$monitor` band's outline, 1 to 2 px, on an absolutely positioned band of fixed
height (`h-7`), so it changes nothing outside the band; inside, its text has 2 px less width, which can truncate the
watched arguments one character sooner in a very short band (the second call at 55 ns). Operated states: before, the
capture tool measured 390 / 1440 heights of 1383 / 971 (assumptions open) and 1359 / 971 (4-bit example) for @153;
2452 to 2726 / 1888 to 2122 for @412's benches; 1748 to 2926 / 1432 to 2368 for @1442's suspects and fixes. None was
measured after. No text size changed (the smallest text is `text-xs`, 12 px, as before), so no state needed to grow.

### Looked at

The BEFORE contact sheets and single images (default and operated states of all three embeds, 390 and 1440, both
themes). **The restyled lab has not been looked at in a browser**: no AFTER image exists. Everything under "What
changed" is what the code paints, not what was seen.

### Decisions a reviewer may overturn

- Watch-list bands are amber (testbench); they were neutral. Amber also means Z, but the timeline never shows a z value
  (a and b take 0 to 6).
- @412's focal part is the `$monitor` row only; the `$fmonitor` row beside it rests, which is how the drawing says
  "replaces" versus "runs beside".
- The values of a and b on the lanes are indigo (multi-bit values); they were neutral.
- @153's focal part, the printed text, is neutral (no role) and exists only after a check or reveal; before it the
  lab has no focal part. Bits are at rest (40%) in both strips at all times.
- @1442's focal part is the symptom log, outlined and glowing in rose (error), as SubroutineLab's debug kata; the
  fix timeline's bands rest.
- The selected suspect line and the selected fix keep the site's selection marker (`border-l-primary`); the verdict
  box under them carries the result's colour. SubroutineLab coloured its suspect buttons by verdict instead.
- The lab's own log panels carry the well's tint over the dark code surface (a screen sits lower). On the dark screen
  it changes almost nothing visible; it is also what lets the gate find a stage in @1442's default state, whose only
  other surfaces are kit parts and buttons.
- The partial fix verdict stays neutral glass (no protected hue fits "partly").

### Unresolved

- The AFTER captures, the extra operated captures and the three gate runs (see Proved in). Until they run, nothing here
  says the lab looks right, passes its contrast floors or keeps its heights in a browser.
- Gate risks I expect but could not check: G14 may ask for review ("No drawing isolated in the default state or after
  the first reveal"), since the lab draws its timeline and group strip in HTML with no SVG or `data-fig-art`; G17
  samples the focal `$monitor` row's outlines, and the second call's band is dashed, so some samples fall in the gaps;
  G5 measures the light-mode rose outline of the symptom log (outside it is the stage, because of `bg-clip-padding`).
- No BEFORE image exists of the revealed format lab or the revealed monitor lab; the capture tool's ten states end
  before a reveal. `extra.cjs` takes them only on the current file.
- Kit parts keep their own look: `CodeTrace`'s active line in @1442, the `SegmentedControl` pills, the fidelity badge
  and the kit `valueStyles` and `comparisonStyles` (the lab now uses only their words and glyphs).

### Closing stage

Commit `8570e524` ("Figures batch 5: PrintingLab closing fixes"). File: `src/components/visuals/PrintingLab.tsx` only. Base
for every gate run: `36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6`. Rulings applied: R7, R8, R9, R10.

**1. Captures of the batch's file, next to BEFORE.** The BEFORE folder of the batch held only its `index.json` (the
images were gone), so BEFORE was taken again from the live site (it serves the base): `before-live/` (the capture tool,
`--states all`, 124 images) and `before-live/extra/` (the operated states the tool does not reach, 28 images: the format
lab revealed for each example and with a wrong guess checked, the monitor lab revealed and with a `$fmonitor` bench
checked, the debug case solved and fixed). The batch's file before this stage: `after/` and `after/extra/`, the same
states. All in `test-results/design-previews/batch-5/PrintingLab/`, 390 and 1440, both themes. Every state has the same
CSS height before and after the batch (124 tool states and 28 extra states, 0 differ). Looked at: @1442 default 1440
light, the format lab checked with a wrong guess (1440 dark), and the timeline of the revealed monitor lab at 390
(light), each next to its BEFORE. Seen: the restyle reads as one figure per state, the rose symptom log is the one lit
part of @1442, the amber `$monitor` row the lit part of @412's reveal; nothing I saw needed a fix beyond the rulings.

**2. Rulings.**

- R9: the lab's log panels are the plain dark code screen (`bg-code-surface`, the well tint removed), as in the base and
  as `CodeTrace`'s screen beside them.
- R10: the focal `$monitor` band keeps a 1 px border; its heavier line is a 1 px outline drawn just inside the border
  (`outline-1 -outline-offset-2`, solid for the first list, dashed for the second), which takes no layout.
- R8 and R7: the symptom log keeps its `figure` and `figcaption` (the caption names the figure, so it stays the figure's
  direct child). The screen, the rose outline, the 1.5 px rose ring, the raise and the glow (the treatment
  `SubroutineLab` gives its failing log) are on a plain `div` inside the figure, absolutely placed on the figure's own
  box, behind the caption and the log body (both `relative`), with `data-fig-focus="symptom-log"`. The figure keeps a
  transparent 1 px border, so the box and its content sit where they sat. No element with words or a role changed.
- Found while gating (fixed): the first gate run after this change still failed G17 on @1442 (the outline now found,
  measured 1.00:1, 16 views) and G5 (4 marks at 1.00:1). A pixel probe at 1440 in both themes showed why: with
  `bg-clip-padding`, hiding the outline's colour leaves the rose ring showing through in its place, so the gate sees no
  change. `bg-clip-padding` is gone (the screen runs under the outline, as in `SubroutineLab`); the probe then read the
  dark screen under the hidden outline, and nothing painted changed (the edge pixels are the same rose as before).

**3. The `$monitor` band text at 390.** Measured in the page (scratch Playwright script) for every second-call time,
`$monitor` and `$fmonitor`, at 390 and 1440: the focal band's text area is 2 px wider than with `border-2`. Which lists
are cut is the same as before: the 55.5 px bands at 390 (the first list when the second call is at 15 ns, the second at
45 ns) and the second list at 55 ns (18.5 px at 390, 53.3 px at 1440) are cut; every other band shows its whole list.

**4. Seen and left.** In the dashed focal band, the border's dashes and the inner outline's dashes do not line up (two
1 px dashed lines on rectangles 2 px apart): at 4× zoom the edge is a doubled, slightly irregular dash; at 1:1 it
reads as a heavier dashed line. R10 rules out `border-2`, so I left it. The `prints` label of the marker row sits below
its markers; it does the same in the base.

**Proof.** The batch's jsdom proof (base file against the new file, the same walks) run on the committed file: 12,501
states, 0 differences (seeded 5,808, format 504, monitor 6,174, debug 15). Vitest again exits 1 on the same unhandled
"Timeout calling onTaskUpdate"; the 5 proof tests pass. `tests/components/PrintingLab.test.tsx` and
`tests/components/lazy-mdx-heights.test.ts`: 51 of 51 pass. `eslint --max-warnings 0` on the file: clean.
`npx tsc --noEmit -p .`: 0 errors.

**Heights** (default state, CSS px, measured in the page and by the capture tool, both themes):

| Embed | 390 | 1440 | Reserved (mobile / desktop) |
|---|---|---|---|
| @153 | 1055 | 803 | 1055 / 803 |
| @412 | 2161 | 1765 | 2161 / 1765 |
| @1442 | 1300 | 1192 | 1300 / 1192 |

Every captured state (124 tool states and 28 extra states, and the 36 states of @1442 taken again after the last edit)
has the same height as BEFORE.

**Gate**, each an unmodified run after the last edit (`node scripts/figure-gates.cjs …/index.mdx --base 36a3a3fe… --url
http://127.0.0.1:3210 --only '<id>'`):

| Embed | Last line | Notes |
|---|---|---|
| @153 | `PASS — every required gate passed` | G5 132 texts (min 6.22:1), 68 marks (min 4.25:1); two G14 REVIEW notes "No drawing isolated" (R2) |
| @412 | `PASS — every required gate passed` | G5 312 texts (min 6.34:1), 36 marks (min 4.43:1); G17 8 views, 0 findings; two G14 REVIEW notes (R2) |
| @1442 | `PASS — every required gate passed` | G5 8 texts (min 8.57:1), 4 marks (min 3.81:1); G17 16 views, 0 findings; two G14 REVIEW notes (R2) |

**Looked at** (after the change; `close/`, `close/extra/` and `close/F2D_Reusable_Code_and_Parallelism-1442-final/`):
the before|after sheets of @1442 (dark, and light after the last edit) and @153 (light); @1442's log at 390 in both
themes; the debug case solved and fixed at 1440 light (the after-the-fix log is the plain screen, the fix timeline's
band rests); the revealed monitor lab's `$monitor` row at 390 in both themes, and its dashed band at 4×.
