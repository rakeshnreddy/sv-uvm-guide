# array-method-explorer: ArrayMethodExplorer

Job `array-method-explorer` on branch `figures/dynamic-structures`. Files edited:

- `src/components/visuals/ArrayMethodExplorer.tsx`
- `tests/components/ArrayMethodExplorer.test.tsx` (two tests added; no expectation changed)

No lesson file, no kit file, no reserved height and no other component was changed. The component has one embed,
in this lesson only, so there is no other lesson to re-gate.

## Status

| # | Gate id | Name | Status | Attempts | Gate (final line) |
| --- | --- | --- | --- | --- | --- |
| 18 | `ArrayMethodExplorer@911` | Array method explorer | done | 2 | PASS — every required gate passed |

Attempt 1 passed every gate. After it, the compile-error plate was changed (it wrapped into three lines at 390,
the ✕ alone on the first; see below), so the gate was run a second time on the final code. Both runs: G2 0 differences,
G5 200 texts (min 6.10:1), 96 marks (min 4.50:1), 0 below floor, G6 0 phone text samples under 11 px, G7 0 new literal
paints, G11 to G17 0 findings, no kit notes, no review decisions. Logs:
`test-results/design-previews/codex/F2B_Dynamic_Structures/draw/array-method-explorer/gate-1.log` and `gate-2.log`;
gate JSON `test-results/design-previews/codex/F2B_Dynamic_Structures/F2B_Dynamic_Structures.only-18.json`.

## Visual 18 · Array method explorer · `ArrayMethodExplorer@911`

One idea (plan): a method's return type and result width decide the answer: `sum()` wraps to the element type and
`max()` returns a queue. Seen on the page: matches.

Focal part (plan): the result, the return type and the value; it exists only after the reveal. Decided here:

- **Before the reveal** the picture is the array: the `data` strip carries `data-fig-focus="data"`.
- **After the reveal** the strip gives the focus up and rests at 40%, and the readout (`Returns`, the type chip, the
  value plate and the overflow or ✓ line) carries `data-fig-focus="result"`. A `RevealSignal` mounted inside the
  revealed content sets this; a new configuration resets the prediction and the strip is focal again. One visible
  focal declaration per state; a unit test proves it (`["data"]` → `["result"]` → `["data"]`).
- Both drawing roots (the `data` well and the result well) carry `data-fig-art` (HTML drawing).

### What the plan said holds today, against the page

The plan's "Holds today" says the `selected` strip shows "the chosen chips outlined". On the released page it does
not: the wrapper's classes `outline outline-2 outline-offset-1 outline-cyan-500` go through `cn` (tailwind-merge),
which drops `outline`, so `outline-style` stays `none` (measured in the browser: `outline: rgb(6, 182, 212) none 2px`).
The BEFORE captures show eight identical chips under `selected` for `find() with (item > 20)`. Only the screen-reader
text "(selected by the method)" marked them. The redesign draws the selection (below); the sr-only text is unchanged.

### What differs from BEFORE, and why it serves the idea

- **Panel.** The frame takes `fig-panel` (tier field, glass highlight and shadow of section 14).
- **The array (default state).** The `data` strip sits in a recessed well (`border-fig-generic`, the well tint, an
  inner top shadow). Each element is a lit indigo object (body gradient `--fig-indigo-body` at `--fig-obj-top` →
  `--fig-obj-bottom`, `border-fig-indigo`, `text-fig-indigo-text`, a top rim and a 3 px shadow): an element is a
  multi-bit value. Before, it was the kit `ValueChip`, which draws a stored `0` or `1` as a slate or cyan logic bit;
  `ElementCell` keeps the chip's box, padding, font, both spans and the exact `aria-label`. The well's padding and
  border hang into the gaps around it (`-my-[7px]` inside a `flow-root`), so the explorer keeps its reserved height
  (the gaps above and below the well are 9 px instead of 16).
- **The result (after the reveal), the focal part.** The answer is a lit indigo plate: `border-2`, raised (7 px
  shadow), a soft indigo glow, the value at 18 px semibold mono (it was 16 px plain foreground text). The return type
  is on neutral glass with a rim, 14 px (it was a 12 px indigo chip: indigo means a multi-bit value, and a type name
  has no protected colour). So the two parts of the answer read as two things: the type that decides, and the value
  it produced. A compile error takes the value's place as a rose plate (`border-2`, rose body, raised, rose glow) with
  its ✕ and clause, flowing as one paragraph (it was a rose pill; at 390 the first redraw wrapped it into three
  lines with the ✕ alone, fixed in attempt 2).
- **Width.** `✕ Overflow, silently: …` is a rose plate (rose fill, `border-fig-rose`, rim) under the value: the silent
  wrap is an error state. When the result fits, `✓ …` is emerald text (ok); it was muted grey.
- **Selected.** In the `selected` strip the elements the method selected stand at full strength, raised, with a cyan
  ring (`ring-fig-cyan`, a state); the others rest at 40%. `sum() with (item > 20)` now shows its three selected
  items beside the value `1`, which is the lesson's point ("is 1, although three items exceed 20"). For `sum()` with
  no clause the model selects all eight, so all eight are ringed.
- **Ordering methods.** `data after` is drawn at full strength in the result well under the value plate
  `data = '{…}'`; the `Returns` chip reads `void (reorders in place)`.
- **Context at rest.** After the reveal the `data` strip above rests at 40%, so the only full-strength indigo in view
  is the answer and the selected elements.
- **Colours removed.** The "Keep this order in data" button lost its cyan border (cyan in this drawing now means
  "selected"); it is neutral like "Next seed". The "Values were wrapped" note uses the `text-warning` token (was
  palette amber). No literal palette colour is left in the file.
- **Unchanged.** Every word, every control, the code panel (kit `CodeTrace`), the prediction box (kit
  `PredictionPrompt`), the order of everything, every aria attribute (G2: 0 differences, default and revealed).

Looked at: the capture tool at 390, 768, 1280 and 1440 in both themes with `--states all` (default, assumptions open,
`int`, Locate, `find()`, `with (item > 20)`, the correct option, the reveal), compared with BEFORE
(`compare--ArrayMethodExplorer@911--{dark,light}.png`); in the app's browser pane: `sum()` revealed (390 light,
overflow), `sum() with (item > 20)` revealed (390 dark), `data[string]` with `sort()` (768 dark; 390 light after the
fix), `data[$]` with `sort()` (768 dark, `data after`), `max()` (768 light), `data[string]` with
`find_index() with (item > 20)` (768 light). Legibility did not go down at any width: the cells keep their
size and text, the value and the type are larger, the overflow line keeps its size on a rose fill (G5 min text 6.10:1).

### Caption contract

| Sentence (source) | What makes it true now |
| --- | --- |
| "The explorer opens on `bit [7:0] data[$] = '{200, 15, 8, 15, 23, 4, 8, 99}` with `sum()` selected." (line 909) | Defaults unchanged: `data[$]`, `bit [7:0]`, the eight values in the `data` well, Reduce, `sum()`, no with clause; the code panel shows the declaration. |
| "Commit to an answer for `sum()`, then `sum() with (item > 20)`, then `max()`." (line 909) | `PredictionPrompt` (kit) gates the result well; nothing is shown before a lock-in or "Reveal without predicting". |
| "Last, switch the array kind to `data[string]` and try `sort()`." (line 909) | Array kind control unchanged; `data[string]` + Reorder + `sort()` shows `Returns —` and the rose compile-error plate. |
| "`sum()` is **116**, not 372. The exact sum wraps to the element type `bit [7:0]` (372 − 256) …" (line 915) | Value plate `116` (focal); type chip `bit [7:0] (element type)`; rose plate `✕ Overflow, silently: exact value 372, result type bit [7:0] (8 bits, unsigned) → 116. No warning is issued.` |
| "`sum() with (int'(item))` gives 372." (line 915) | Value plate `372`; chip `int (type of the with expression)`; emerald `✓ exact value 372, result type int (32 bits, signed).` |
| "`sum() with (item > 20)` is **1**, although three items exceed 20. A relational expression is 1 bit wide …" (line 916) | Value plate `1`; chip `1-bit (type of the with expression)`; rose overflow plate `(1 bit, unsigned) → 1`; in `selected`, three raised cells with the cyan ring (`[0] 200`, `[4] 23`, `[7] 99`), the rest at 40%. Unit test: three "(selected by the method)". |
| "`with (int'(item > 20))` counts properly: 3." (line 916) | Value plate `3`; emerald ✓ line. |
| "`max()` returns the **queue** `'{200}`, not the number 200 (§7.12.1)." (line 917) | Chip `queue of bit [7:0]`; value plate `'{200}` (the braces are in the value); `[0] 200` ringed in `selected` (looked at, 768 light). |
| "`sort()` on `data[string]` does not compile …" (line 918) | Rose plate `✕ Compile error: sort() is not allowed on an associative array §7.12.2`, raised with a rose glow, in the value's place. |
| "On `data[string]`, `find_index` returns string keys, the index type (§7.12.1)." (line 918) | With `with (item > 20)`: chip `queue of string`; value plate `'{"a", "e", "h"}`; `"a" 200`, `"e" 23`, `"h" 99` ringed in `selected` (looked at, 768 light). |
| Title and summary: "return types and result widths"; "most bugs here are a wrong return type or a sum that silently wraps." (component) | The type chip and the value plate are the focal readout; the silent wrap is the rose plate directly under the value. |
| Report, "Holds today": "the `selected` strip with the chosen chips outlined" | Now true (cyan ring, raised, full strength against 40%); it was not drawn before (see above). |

## Self-review checklist (section 3 rules)

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 18 · Array method explorer | ok: default layout unchanged in size (well padding taken from the gaps); looked at 390, 768, 1280, 1440 both themes; G11, G12 pass; heights below | ok: HTML text; value 16 → 18 px, type 12 → 14 px, error 12 → 14 px; nothing smaller; G6 none under 11 px | ok: no legend; each hue is labelled in place (`selected` + sr text, ✕ Overflow, ✕ Compile error, ✓) | caption table above; "chosen chips outlined" made true | cells are lit objects in a well; the value plate raised and glowing; result in a well; panel `fig-panel` | ok: G5 min 6.10:1 text, 4.50:1 marks; compared with BEFORE at every width | `ValueChip` replaced by `ElementCell` (same box and aria; kit request 1); `CodeTrace`, `PredictionPrompt`, `SegmentedControl` untouched | type chip indigo → neutral glass; elements and value indigo (0 and 1 no longer bit colours); cyan only for selected; rose overflow and error; emerald ✓; cyan button border → neutral; amber note → `text-warning` | selected: ring + raise + full vs 40%; error rose ✕; overflow rose ✕; fits emerald ✓; G15 pass | glow only on the focal plate (indigo, or rose for an error); outline `border-2` holds, G17 pass | n/a (no ordered scale) | ok: no word added or removed; G2 0 differences |

## Shared checks

Run once at the end, after the last change, from the worktree, one browser job at a time.

- **Other lessons:** none embed `ArrayMethodExplorer` (`shared-lessons.md`: used only in this lesson).
- **Heights:** `NODE_PATH=$PWD/node_modules node scripts/measure-lazy-interactive-heights.cjs --base http://127.0.0.1:3210 --lessons T1_Foundational/F2B_Dynamic_Structures/index --bands desktop,mid,phone,tablet --concurrency 1 --out test-results/design-previews/codex/F2B_Dynamic_Structures/draw/array-method-explorer/heights.json` (after the last change). `ArrayMethodExplorer`: desktop 883 (reserved 883, delta 0), mid 883 (883, 0), phone 1407 (1407, 0), the same as `before/heights.json`. Tablet 899 against 883 (+16), also the same as before the edits (the tablet band was already over for 15 instances of the lesson; the script exits 1 for that band, as before). No other instance of the lesson changed height against `before/heights.json`.
- **Unit tests:** `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 2 tests/components/ArrayMethodExplorer.test.tsx` → 7 tests passed (5 existing, unchanged; 2 added).
- **tsc:** `npx tsc --noEmit -p .` → exit 0, no errors at all (run once, at the end).
- **ESLint:** `npx eslint --max-warnings 0 src/components/visuals/ArrayMethodExplorer.tsx tests/components/ArrayMethodExplorer.test.tsx` → clean.
- **e2e:** `tests/e2e/phase9-visuals.spec.ts` ("ArrayMethodExplorer in F2B renders and interacts") was read, not run (the gate does not run it, and this job starts no e2e server). It uses the region name `Array method explorer`, the radios, `array-method-result` and the group name `data after: …`, all unchanged.

## Evidence

- Captures after the first draw, every state the capture tool reaches, four widths, both themes, with before|after
  sheets: `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/array-method-explorer/after1/`
  (`sheet--ArrayMethodExplorer@911*.png`, `compare--ArrayMethodExplorer@911--{dark,light}.png`). The only later change
  is the compile-error plate (block instead of inline-flex), which the capture tool never reaches; it was looked at in
  the app's browser pane at 390 light.
- The capture tool and the gate reveal only the default `sum()` and the `find() with (item > 20)` sequence; the error,
  ordering, `max()`, `find_index` on `data[string]` and the `sum()` with-clause states were operated in the app's
  browser pane (listed above), not captured by the shared tool.
- Gate: `draw/array-method-explorer/gate-1.log`, `gate-2.log`. Heights: `draw/array-method-explorer/heights.json`
  and `heights.log`.

## Test expectations changed

None. Added: "figure: one focal part per state, the array before the reveal and the result after it", and
"§7.12.3: sum() with (item > 20) selects the three items that exceed 20 and still returns 1".

## Kit requests

1. `ValueChip` (`src/components/visual-system/ValueChip.tsx`): a way to draw a value as a multi-bit value whatever
   it holds (already asked by the `containers` job, item 1). This job also copied its box into a local
   `ElementCell`. With the option, both could go back to the kit chip.
2. `PredictionPrompt` (`src/components/visual-system/PredictionPrompt.tsx`): its box, option states and button use
   palette amber, emerald and rose classes; the result well inside it sits on `bg-card` so the amber tint does not
   show through. Not changed here.

## Needs a reviewer decision

1. **Gaps around the `data` well.** To keep the reserved height (883 / 883 / 1407) the well's 6 px padding and 1 px
   border hang into the 16 px gaps, which leaves 9 px between the code panel and the well and between the well and
   the prediction box. A 16 px rhythm would need about 14 px more height and new reserved heights.
2. **No glow on the default focal strip.** Before the reveal the eight cells are lit at full strength with a rim but
   neither raised nor glowing: a glow on eight equal cells reads as noise, and the 7 px raise would spill past the
   well's 6 px padding. The focus is declared on the strip and G17 passes on its outlines.
3. **All eight ringed for `sum()`.** The model selects every element for a reduction without a with clause, so all
   eight cells are raised and ringed. This is what the method uses; it is busier than the other states.
4. **Light mode, selected against rest.** In light the indigo body is pale at full strength and at 40% alike, so
   there the selection is carried by the ring and the raise more than by the body.
