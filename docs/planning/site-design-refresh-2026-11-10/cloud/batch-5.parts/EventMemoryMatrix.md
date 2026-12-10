## EventMemoryMatrix

Commit `5c84184849c8d5430b1636cc5b60d27f219ce8b3`. File: `src/components/visuals/EventMemoryMatrix.tsx`. Base commit for
every gate run: `36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6`. No other source file, test, lesson, kit, gate or baseline file
was edited. Kit parts the matrix uses (`VisualFrame`, `CodeTrace`, `PredictionPrompt`, `OutcomeGroups`, the
`FidelityBadge` inside the frame) keep their own look.

### Proved in

| Lesson | Embed | Props | Gate, last line |
|---|---|---|---|
| `T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc.mdx` | @887 | none (preset `late-arrival`) | Not run |

**No browser job was run for this component: no AFTER capture and no gate.** Before the first one, swap used was over
the 10 GB line: 10,778 MB at 14:43, then 10,770 MB at each of six checks five minutes apart (14:48 to 15:13), and still
10,770 MB at a last look at 15:13; free disk was 13 GB each time and no browser slot was taken. The rules say to wait
and look again six times at most, then report, so the captures and the gate run were not started.

Next step, when swap used is under 10 GB (each through `scripts/browser-slot.sh`, one at a time, from the worktree
root):

1. `node scripts/figure-capture.cjs --url http://127.0.0.1:3210 --route /curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc --out test-results/design-previews/batch-5/EventMemoryMatrix/after/F2D_Reusable_Code_and_Parallelism--ipc --only EventMemoryMatrix@887 --widths 390,1440 --states all --sheet-width 1440 --compare test-results/design-previews/batch-5/EventMemoryMatrix/before/F2D_Reusable_Code_and_Parallelism--ipc`
2. `node test-results/proof-emm/extra.cjs test-results/design-previews/batch-5/EventMemoryMatrix/after/extra` (a
   scratch script in the git-ignored `test-results/`, not committed): the states the capture tool never reaches,
   because its ten states only select cells and open the assumptions: the start cell after a right prediction (level
   span), `@(ev)` at 50 ns after a wrong one (instant mark, "still blocked"), `wait (ev.triggered)` at 20 ns revealed
   without a prediction (time-step bracket and the time-step order), `@(ev)` at 20 ns with its second run loaded,
   the start cell revisited (the verdict panel), and the completed matrix with `sem.get(1)` from 0 ns selected; 390
   and 1440, both themes.
3. `node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc.mdx --base 36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6 --url http://127.0.0.1:3210 --only 'EventMemoryMatrix@887'`
   (the gate base `reports/F2D_Reusable_Code_and_Parallelism--ipc.36a3a3fe1cc9.base.json` exists).

### Idea and focal part

From the lesson's words around the embed ("Expert: When a signal must last, use a level, not an event") and the
visual's own title and summary:

- @887, no props, so the `late-arrival` preset. The lesson: "No event construct can tell a process that starts
  waiting at 50 ns about a trigger at 20 ns. When late arrivals must pass, keep the fact in a variable and wait on its
  level", then "The 50 ns column checks what you just read … Notice which rows change their answer as you move right."
  The title asks "How long does each wait remember a notification?" and the summary "The waiter arrives at 50 ns, 30
  ns after the only notification. Which forms still let it through?" Idea: each wait form holds a notification for a
  different time (an instant, the rest of the time step, until cleared, until taken), and that is why the late column
  splits. Focal part, one at a time:
  - Before the asked cell is revealed: the asked cell, the one the prediction is about (`data-fig-focus="asked-cell"`;
    in the default state `wait (flag)` at 50 ns).
  - Once the selected cell is revealed: the notification memory mark on the lanes
    (`data-fig-focus="notification-memory"`), the drawn answer to the title's question: a 2 px instant for `@(ev)`, a
    bracket around the time step for `wait (ev.triggered)`, a span for `wait (flag)` and `sem.get(1)`.
  The two never coexist: the cell drops its declaration in the render where it becomes revealed, and the lanes exist
  only for a revealed cell (or the prompt's answer, which reveals it).

### What changed and why

- **Panel.** `VisualFrame` gets `fig-panel` (the tier field behind the matrix). No size change.
- **The matrix is the drawing** (`data-fig-art` on its panel): a recessed tray (`fig-well` tint, inset shade,
  `fig-generic` outline) of cells.
  - A cell not revealed yet is an empty slot: recessed (well tint and inset shade), dashed `fig-generic` outline,
    secondary text. Before: a dashed `border` hairline on the card.
  - A revealed cell is a lit object in its verdict's protected hue, at rest (40% body, 1 px outline, lit rim, shadow
    at offset 3): passes is emerald (the pass band), blocks forever is rose (the fail band), depends on order is
    neutral glass (no protected meaning; its ◐ carries it). The verdict glyph takes the hue's text token
    (`fig-emerald-text`, `fig-rose-text`); "✓ predicted" and "✕ predicted" moved from `text-success` and
    `text-danger` to the same two text tokens.
  - The current cell, before its reveal (focal): a cyan object (active) at full strength, a 2.5 px outline (1 px
    border and a 1.5 px ring in the same hue, so the box does not grow), raised (offset 7), with a cyan glow.
  - The current cell, after its reveal: its verdict at full strength with a 2.5 px outline in its own hue (the neutral
    one for "depends"), raised, no glow.
  - Before, the current cell was `bg-muted` with a 2 px `border-l-primary` leading edge. That edge is gone; the cell
    keeps a 1 px border all round, so its content box is 1 px wider. The cell's height is set by `min-h-14` and its
    content, not by that edge.
- **Lanes** are a screen (a well). The "blocked in the wait" bar was `bg-muted` with a hairline; it is neutral glass
  with its rim. The sleep dashes and the ◆ notification stay neutral. The ✓ of "passed" takes `fig-emerald-text`
  and the ✕ of "still blocked" `fig-rose-text` (their chips keep `bg-card`). The memory mark was the foreground at
  20% to 70%; it is cyan (the notification is still held, so "active"), the focal part: full body, 2.5 px outline
  where it has a box (border and ring), raised and glowing; the instant is a 2 px solid cyan bar with a glow. The
  axis line went from `border-border` to `muted-foreground` at 50%.
- **Time-step order** panel and the **completed-matrix takeaway**: neutral glass with its rim (no role).
- **The verdict panel of a revisited cell**: its verdict's hue at rest (emerald, rose or neutral glass) with its rim;
  its glyph and the "Your prediction" line take the emerald and rose text tokens (they were `text-success` and
  `text-danger`). It rests because the lanes below carry the focal part.
- **Run log**: the dark code screen in both themes, unchanged in colour; an inset shade says it sits lower.
- **Not changed.** The buttons ("Reveal all", "Clear the matrix and start over"), the "Try next" link, the headings,
  the legend lines and every text size. No literal colour class was added; every new colour is a figure token or the
  protected role and state hues.

### Proof

Words and behaviour unchanged, in jsdom: the base file (`git show 36a3a3fe…:src/components/visuals/EventMemoryMatrix.tsx`,
copied into the git-ignored `test-results/proof-emm/`) and the new file rendered side by side in one document, the
same action applied to both, and the two compared after every action:

- Scripted walk: 3 configurations (no props, which is the embed; `late-arrival`; `named-event-mistakes`) × 12 cells
  × 4 choices (each of the three predictions locked in, or Reveal without predicting). Each: select the cell, choose,
  lock in (or reveal), load every run of an order-dependent cell, select another cell, come back (the revisited
  verdict panel) and load its runs again, Try next where offered, the keys ArrowRight, ArrowDown, ArrowLeft, ArrowUp,
  End, Home and Enter on the cell, Reveal the rest, select four cells of the completed matrix and load their runs,
  Clear the matrix: 2,916 compared states, 0 differences.
- Seeded random walks: the same 3 configurations × 8 walks × 120 actions over whatever controls are on screen
  (buttons, radios, the assumptions summary; on a matrix cell, 35% of the time an arrow, Home or End key instead of a
  click): 2,904 compared states, 0 differences.
- In all, 5,820 compared states, 0 differences.
- Compared at every state, in document order: every element with its own text or a semantic attribute (every
  `aria-*`, role, title, data-testid, name, for, type, value, open, hidden, disabled, tabindex, href, scope, id; ids
  normalised in order of appearance), the value, checked and disabled state of every input and button, whether each
  details element is open, the element of each root that last took focus (recorded per root), and the whole text.
  Class, style, `data-fig-focus` and `data-fig-art` are left out.
- Mutant check: the same run with three words changed on the base side ("Notification memory", "Predict", "of 12
  revealed") reports all 5,820 states (the progress line is on screen in every state), so the comparison sees a
  changed word.
- The proof ran on the committed file (there was no edit after it).
- Unit tests: `tests/components/EventMemoryMatrix.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`, 48 of 48
  pass, no expectation changed and the test file is unchanged. `eslint --max-warnings 0` clean on the component and
  its test. `npx tsc --noEmit -p .`: 0 errors in the whole project when it ran.

### Heights

Default state, CSS px of the visual at 390 / 1440, from the capture tool's BEFORE index:

| State | Before | After | Reserved by `lazy-mdx-interactives.ts` (mobile / desktop) |
|---|---|---|---|
| default | 1498 / 1188 | not measured | 1498 / 1188 |
| assumptions open (s01) | 1798 / 1344 | not measured | |
| a cell selected, assumptions still open (s02 to s10) | 1750 to 1798 / 1324 to 1344 | not measured | |

The after heights were not measured (no browser job, see Proved in). From the diff, the only change to a box is the
current cell losing its 2 px leading edge for a 1 px border (1 px more content width inside one cell, no height
change: the cell is sized by `min-h-14` and its content). Every panel keeps `rounded-xl border p-3`, every cell keeps
`border`, `min-h-14`, its padding and its text sizes, and every lane, segment and mark keeps its size and position.
What was added is colour, background images, box shadows (rims, rings, glows, inset shades) and two data attributes,
none of which takes layout space. No text size changed (the smallest text is `text-xs`, 12 px, as before), so no
operated state needed to grow. The revealed states have no BEFORE measurement: the capture tool never reveals a cell.

### Looked at

The BEFORE contact sheets (default at 390 and 1440, both themes; the 1440 states sheet with the default, assumptions
open and `@(ev)` from 0 ns selected). **The restyled matrix has not been looked at in a browser**: no AFTER image
exists. Everything under "What changed" is what the code paints, not what was seen.

### Gate result

| Embed | Result |
|---|---|
| EventMemoryMatrix@887 | Not run (swap over the 10 GB line; see Proved in) |

### Decisions a reviewer may overturn

- The focal part moves: the asked cell before its reveal, the notification memory mark after. A single focal part for
  every state would be the memory mark only, and then the default state (no lanes yet) has none.
- The asked cell is cyan (active). The selected revealed cell carries its verdict's hue at full strength with a
  heavier outline instead of the site's `border-l-primary` selection edge; the old edge is gone.
- The memory mark is cyan ("the notification is still held" read as active). It has no other protected meaning in
  this visual; its lane label names it.
- Blocks forever is rose (fail band) and passes is emerald (pass band); depends on order is neutral glass.
- Empty slots carry a dashed `fig-generic` outline at full strength (before: the `border` hairline), so the "not
  revealed" outline meets the 3:1 mark floor. With eleven of them on screen in the default state this may read
  heavier than intended; only a look at the AFTER captures can say.
- The matrix panel is declared as the drawing (`data-fig-art`), so the gate's pixel comparison (G14) uses the matrix
  in the default state.

### Unresolved

- The AFTER captures, the extra revealed captures and the gate run (see Proved in). Until they run, nothing here says
  the matrix looks right in either theme, passes its contrast floors or keeps its height in a browser.
- Gate risks I expect but could not check: G17 measures the focal outline of the asked cell (default) and of the
  `wait (flag)` span (after the gate's "Reveal without predicting"); both are a 1 px border plus a 1.5 px ring in cyan
  over the tray, and the light cyan stroke is the closest to 3:1 of the hues. G14's pixel comparison depends on what
  the base report holds for this row, which I did not decode. The time-step bracket has borders only at its sides,
  so a focal-outline measurement there (not reached by the gate's reveal) might come back unmeasured.
- The axis line uses `border-muted-foreground/50`; the tick labels and the lane labels are unchanged.
