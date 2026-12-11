## ReadmemLoader

Commit `91d4c59152a6cf226b0cbec1cd6c8a5eefcaa685`. Files: `src/components/visuals/ReadmemLoader.tsx` and its test
`tests/components/ReadmemLoader.test.tsx`. Base commit for every gate run: `36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6`.
No other source file, lesson, kit, gate or baseline file was edited. The component imports only the kit
(`VisualFrame`, `SegmentedControl`, `visual-language`) and `lib`, so it has no parts of its own in this batch; the kit
parts keep their own look.

### Proved in

| Lesson | Embed | Props | Gate, last line |
|---|---|---|---|
| `T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx` | @940 | none (`rom-hex`, no addresses) | `PASS — every required gate passed` |

The lesson is unchanged since the base, so the line is the base line.

### Idea and focal part

The embed has no caption. The words before it: "The loader below opens on the lesson's `rom.hex` and steps through the
file one token at a time, showing which cell each number lands in", and "Notice that the address only moves on an `@`
line or after a number, and that every cell the file never reaches keeps its old value, which is X here". The lab's own
summary says the call's start and finish "set where the load pointer begins and which way it moves". Idea: a load
pointer walks the memory, and each number lands where it points. Focal part: the cell under the load pointer, the part
the lab already marks (`▸` and "load pointer here" in the cell's name), declared with `data-fig-focus="load-pointer"`
once the file is revealed. Before the reveal there is no pointer and the learner is still predicting, so the default
state declares no focal part (the gate's G14 counts the one in the revealed state).

### What changed and why

- **Panel.** `VisualFrame` gets `fig-panel`, so the lab sits on the tier field. No size change.
- **Memory (the instrument).** The cell grid sits in a recessed well (`fig-well`, inset shadow), declared
  `data-fig-art`, so the gate's first-drawing check compares the memory. The well's padding is paid back by an equal
  negative margin, so no cell moved or changed size.
- **Cells.** Every cell is an object with the lit rim and a soft shadow, and its background stops inside its outline
  (`bg-clip-padding`), so each outline reads against the well.
  - X (never written, or written with x digits): keeps the rose hatch (`fig-rose` stripes at 16%, were rose-500 at 18%)
    and the rose `xx` (`fig-rose-text`). Its outline was `rose-500/80`; it is now the neutral `fig-generic`, so sixteen
    unwritten cells no longer make a wall of rose. The hatch and the rose text carry X, as the legend says.
  - A known number (was a neutral card cell): an indigo object at rest (40% of the indigo body, full `fig-indigo`
    outline), with its digits in `fig-indigo-text`: a written word is a multi-bit value. It is still drawn with a solid
    outline, so "Solid cells hold a fully known number" stays true.
  - Z: the amber dash (`border-dashed border-fig-amber`, `fig-amber-fill`, `fig-amber-text`). No preset of the lab
    produces a z word, so this look was not seen rendered.
  - The load pointer (focal): a `fig-cyan` outline (it kept its 2 px left edge, which was `primary`) and a 1.5 px cyan
    frame drawn as an inset shadow, so the cell keeps its size; raised (shadow offset 7) with the cyan glow; a known
    number under it is lit at full strength. The `▸` is `fig-cyan-text`.
  - A picked cell before the reveal (a pressed toggle): the same cyan outline and 2 px left edge, a 1 px frame, at
    rest, no glow; "● Picked" is `fig-cyan-text` (was `foreground`).
  - Verdict words in the cells and the verdict heading's glyph: `fig-emerald-text` (match) and `fig-rose-text`
    (mismatch). They were the kit `comparisonStyles` literal emerald and rose; the lab still takes the glyphs from it.
- **Code screens.** "The call" and the file stay the dark code screen in both themes, with a soft shadow under them. The
  current token keeps its code-screen highlight (`bg-code-border`, underline). It is not cyan: the token's number lands
  in the cell before the pointer, so a cyan token beside a cyan pointer cell would point at the wrong cell.
- **Panels and buttons.** The prediction, verdict, stepper and report panels were `bg-card` boxes; they are neutral
  glass with a lit rim (same hairline border). "Check my prediction" was a solid `primary` button; it is a lit cyan object
  (cyan body, a 1 px inset cyan outline, `text-foreground`). The other buttons are neutral glass objects (they were
  `bg-muted`). The step slider's accent is `fig-cyan` (was `primary`).
- **Report.** Error lines were `text-danger` and are `fig-rose-text`; warnings were `text-warning` and are
  `fig-amber-text`; notes stay `muted-foreground`.
- **Literal colour classes:** 0 in the base file and 0 now. No border width, padding, margin, font weight or text size
  was added or removed on any element.

### Proof (words and behaviour)

In jsdom, from a scratch vitest file outside the repository (not committed): the base file
(`git show 36a3a3fe:src/components/visuals/ReadmemLoader.tsx`) and the new file rendered side by side, compared at every
step on: each element's tag, own text, every `aria-*` value, role, title, test id, `data-state`, type, name, `for`, id
(normalised by first appearance), href, tabindex, min, max, step, disabled, hidden, open, value, `data-token`,
`data-current`, the input, select and details state, the whole text content, and where the focus is (each tree keeps
its own focus).

- Scripted walk of the embed's configuration (no props): the assumptions opened, then for each of the 7 files and each
  of the 4 start and finish choices, the reveal without predicting and every token step, the four step buttons at both
  ends, the slider, a wrong prediction (picks, unpick, clear, clear again) checked and stepped through, and a right one:
  **804 compared states, 0 differences**.
- Seeded random walks: 12 walks of 150 actions over whatever controls are on screen (buttons, radios, the file select,
  the slider, the disclosure, arrow and Enter keys), six with no props (the embed) and six with other preset, mode and
  picker props: **1,812 compared states, 32 kinds of control operated, 0 differences**.
- The check catches a change: with two words altered in revealed states of a copy ("In word:", "Revealed without
  predicting."), the scripted walk reported 514 differences and the random walks 235 more.

Run again on the worktree file after the gate run (the file then committed unchanged): same result.

### Heights

Default state, measured on the captures (`test-results/design-previews/batch-5/ReadmemLoader/`), both themes:

| Width | Before | After | Reserved (`lazy-mdx-interactives.ts` line 678) |
|---|---|---|---|
| 390 | 1310 | 1310 | 1310 (`mobileHeight`) |
| 1440 | 776 | 776 | 776 (`height`) |

Operated states: the capture tool's 10 states plus the default at 390 and 1440 in both themes, 44 pairs, all equal
before and after. The tool's states never reach a reveal, so the revealed and checked states were captured with a
scratch script before and after the edit (`before-extra/`, `after-extra/`: two picks; the reveal at step 1, 4 and the
end; a checked prediction at the end; the sized-number file, the `@10` file and the Kata 2 file stepping downward),
32 pairs, all equal (390: 1342, 1820, 1760, 1800, 1932, 1858, 1912, 1684; 1440: 828, 1138, 1118, 1158, 1350, 1204,
1274, 1134). No operated state grew. The 768 and 1280 bands were not measured.

### Gate result per embed

`node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx --base
36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6 --url http://127.0.0.1:3210 --only 'ReadmemLoader@940'`, through
`scripts/browser-slot.sh`, an unmodified run after the last edit, first try:

- G2 PASS (0 differences), G5 PASS (288 texts, min 5.38:1; 204 marks, min 4.01:1), G6 PASS (0 phone text under 11 px),
  G7 PASS, G11 to G17 PASS (G14 and G17 included: the focal pointer cell's outline is measured).
- Last line: `PASS — every required gate passed`. JSON (not committed):
  `test-results/design-previews/codex/F2D_Reusable_Code_and_Parallelism/F2D_Reusable_Code_and_Parallelism.only-17.json`.

Unit tests: `tests/components/ReadmemLoader.test.tsx` 25 of 25 and `tests/components/lazy-mdx-heights.test.ts` 28 of 28
pass. `eslint --max-warnings 0` is clean on both of my files. `npx tsc --noEmit -p .` is clean (0 errors).

### Test expectations changed

One: "marks the pointer and picked cells with a 2 px accent edge" expected `border-l-2 border-l-primary` on a picked
cell; it now expects `border-l-2` and `border-l-fig-cyan`. It also checks the pointer: after the reveal and one step, the
pointer cell has the same edge, carries `data-fig-focus="load-pointer"`, and is the only focal declaration on the page.

### Decisions a reviewer may want to overturn

- X cells keep the rose hatch and rose `xx`, but their outline is the neutral `fig-generic` instead of rose, so the
  unwritten memory is quiet and the written cells stand out.
- A known number is now indigo (a multi-bit value); before it was a neutral card cell.
- The focal part is the cell under the load pointer, not the cell the current token just wrote. The lab already marks
  the pointer; the step text names both cells. The current token in the file keeps its code-screen highlight.
- No focal part in the predict state.
- "Check my prediction" is a lit cyan object instead of a solid `primary` button, so it is less loud than before,
  especially in dark mode.
- Warnings in the report are `fig-amber-text`; amber's protected meanings are Z, testbench and badges, not warnings.
  FileReadCursorVisualizer made the same choice.
- A picked cell before the reveal uses the same cyan as the pointer (a pressed toggle is active); the two never show at
  once.

### Unresolved

- At 1440 the eight-column grid is narrow: "● Picked" breaks inside the word ("Picke / d"), and the `▸` before the
  pointer cell's address sits on a line of its own, so those cells are taller than their row neighbours. The same
  happens in BEFORE, with the same heights. It needs a layout change (fewer columns or a different line) that this
  paint-only pass does not make.
- Swap used was over the 10 GB line at every look: six looks five minutes apart (14:55 to 15:20, 10,770 to 11,039 MB,
  13 GB disk free, memory free 56 to 64%). The swap figure did not move between looks, so after the sixth I ran the
  browser jobs one at a time through the slot (BEFORE extras 15:20, AFTER captures 15:21, gate 15:27). None timed out.
- No preset holds a z word, so the dashed amber cell was not seen rendered.
- The 768 and 1280 bands were not measured.
- Kit parts the lab shows keep their old look: `SegmentedControl` and the frame's fidelity badge and disclosure.

### Closing stage (2026-12-10)

Component commit `a8b78f5b` (`ReadmemLoader.tsx` and its test). Base for the gate run: `36a3a3fe`. No lesson, kit,
gate, exceptions or baseline file was edited. Machine at each browser job: swap used 10.1 GB, memory free 59 to 63%, disk
free 14 to 15 GB; every job went through `scripts/browser-slot.sh`, one at a time.

**R4 applied (V3).** "Check my prediction" returns to the filled `bg-primary` button; its class string is now the
base's, character for character (`bg-primary`, `text-primary-foreground`, `hover:bg-primary/90`). PrintingLab draws its
own "Check my prediction" on the same page with the same fill and text colour, but with `px-4` and `font-semibold`
where this button has `px-3` and `font-medium`, as in the base. I kept the base's padding and weight, because the hard
rules allow paint only and a wider button could wrap the row at 390; the two buttons now share one look (filled
primary) and differ by 4 px of padding and one weight step. Not changed: "Clear picks", "Reveal without predicting" and
the step buttons stay the neutral glass buttons the batch made them (R4 names only this control); the lead may want them
back to the base's `bg-muted`.

**Unit test.** "marks the pointer and picked cells with a 2 px accent edge" now also expects "Check my prediction" to
have `bg-primary` and `text-primary-foreground`. No expectation was removed.

**Proof, words and behaviour.** A scratch jsdom test (not committed) rendered the batch-head file (`f62abae7`) beside
the new one with the embed's props (none) and compared, after every action, every element's tag, own text and every
attribute except `class`, `style` and `data-fig-*` (ids normalised), live input, select, details and button state, the
whole text, and where each tree's own focus is. Ten seeded walks of 120 actions (clicks, keys, slider, file select),
biased toward Reveal, Check and the step buttons: 1,210 states, **0 differences**. The same run's check (a word changed
in the head copies, "Check my prediction" to "Check my predictions" here) reported 2,070 differences over the six
configurations it walks.

**AFTER captures** (`test-results/design-previews/batch-5/ReadmemLoader/close/`, not committed; a scratch Playwright
script on the dev server): the default state at 390 (2x) and 1440, both themes. No BEFORE was retaken.

**Looked at:** the whole default frame at 1440 dark and light, and the prediction panel with its buttons at 390 dark and
light. Seen: "Check my prediction" is the filled primary button (light cyan with dark text in dark mode, deep teal with
white text in light), the one filled button in the panel; "Clear picks" (disabled) and "Reveal without predicting" are
quiet neutral buttons beside it; the memory well, the X cells and the two code screens are as the batch left them.

**Heights** (CSS px of the frame; reserved: 1310 mobile, 776 desktop): default 1310 at 390 and 776 at 1440, in both
themes, exactly on the reserve. Operated states were not measured again: the change is the button's fill and text colour
only (the class string is the base's, so its box is the base's).

**Gate** (`node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/index.mdx
--base 36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6 --url http://127.0.0.1:3210 --only 'ReadmemLoader@940'`, an unmodified
run after the last edit, first try, 31 s; log in `test-results/close-c3/logs/`, not committed):

- **@940:** `PASS — every required gate passed`. G2 0 differences, G5 288 texts (min 5.38:1) and 204 marks (min 4.01:1),
  G6, G7, G11 to G17 PASS (G17: the pointer cell's outline is measured, 8 views).

**Checks.** `tests/components/ReadmemLoader.test.tsx` 25 of 25 and `lazy-mdx-heights` 28 of 28 pass. `eslint
--max-warnings 0` on my files: clean. `npx tsc --noEmit -p .`: exit 0, no output (run once, after the gates).
