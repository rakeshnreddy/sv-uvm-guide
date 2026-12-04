# containers: container strips (DynamicStructureVisualizer, QueueOperationLab, SystemVerilog3DVisualizer queue scene)

Job `containers` on branch `figures/dynamic-structures`. Files edited:

- `src/components/curriculum/f2/DynamicStructureVisualizer.tsx` (the shared strips, the free lab and the three presets)
- `src/components/curriculum/f2/QueueOperationLab.tsx`
- `src/components/curriculum/f2/SystemVerilog3DVisualizer.tsx`
- `tests/e2e/f2-lessons.spec.ts` (the F2B test that starts on line 56: its `Container lab` region locator, now the free lab's full name; handoff item 2)

No lesson file, no kit file, no reserved height and no test expectation was changed.

## Status

Gate ids are the ones the lesson had when each final gate ran (the lesson-file jobs move the lines).

| # | Gate id | Name | Status | Attempts | Gate (final line) |
| --- | --- | --- | --- | --- | --- |
| 3 | `DynamicStructureVisualizer@208` | Container lab (opens on the dynamic array) | done, G2 decision below | 2 | FAIL — 1 of 11 gates failed (G2: the region's accessible name, handoff item 2; every other gate PASS) |
| 8 | `DynamicStructureVisualizer@488` | Container lab preset: queue slices and writes | done, G2 decision below | 2 | FAIL — 1 of 11 gates failed (G2 as above) |
| 16 | `DynamicStructureVisualizer@750` | Container lab preset: reads, defaults, allocation | done, G2 decision below | 2 | FAIL — 1 of 11 gates failed (G2 as above) |
| 24 | `DynamicStructureVisualizer@1209` | Container lab preset: delete while walking | done, G2 decision below | 2 | FAIL — 1 of 11 gates failed (G2 as above) |
| 7 | `QueueOperationLab@457` | Queue lab, four calls in a row | done | 2 | PASS — every required gate passed |
| 14 | `QueueOperationLab@637` | Queue lab, bounded comparison | done | 2 | PASS — every required gate passed |
| 12 | `SystemVerilog3DVisualizer@584` | Array sandbox, queue scene | done | 4 | PASS — every required gate passed |

Attempts: one gate run per round. Round 1 found two G5 faults (the `·` dots, the wrapped warning chip; visuals 8, 16, 14), fixed in round 2. Visual 12 passed in rounds 1 and 2, but the 1280 capture showed the 2D strip's `zoom` adding 6 px where the grid has one column; attempt 3 gates the fix (the zoom now applies only in the two-column layout) and attempt 4 gates the last 3D colour change (which the gate cannot see: it has no WebGL).

The four G2 failures have one cause, the change the closing checks asked for (handoff item 2): the four `Container lab` regions now have four names. A script that runs the gate's own collection (`interactiveWords` from `scripts/figure-gates/browser.cjs`) on the page and compares it with the base at `7195ee2b` found, for every one of the seven embeds, default and revealed, dark and light, exactly one difference, and only in the four container labs: `aria[0]` (the frame's `aria-label`), `Container lab` → `Container lab: dynamic array, queue, associative array` / `…: queue slices and writes` / `…: reads, defaults, allocation` / `…: delete while walking`. Every other figure string and aria attribute is identical. With the old name the redesign passes G2 (it did nothing else to any aria). See "Needs a reviewer decision".

## What changed, for all seven embeds (the shared strip)

The strip is the picture, so it was restyled once, in `DynamicStructureVisualizer.tsx`, and every embed draws it:

- **Element cells.** Each element is `ElementCell`, a copy of the kit's `ValueChip` box (same padding, font, text, `aria-label` and ▲ span, so widths, wrapping and G2 strings are the same), painted as a lit object: an indigo body gradient (`--fig-indigo-body` at `--fig-obj-top` → `--fig-obj-bottom`), `border-fig-indigo`, `text-fig-indigo-text`, a top rim and a 3 px shadow. Before, the kit chip drew `0` as a slate logic-0 bit and `1` as a cyan logic-1 bit inside `int` containers (`Gamma = 1`, `[4] size 0`, `q = '{0, 1, …}`), which said "bit" where the lesson means a multi-bit value. Now every value is indigo; only `x` keeps its own look, the rose hatch (`border-fig-rose`, rose fill, the same 135° hatch).
- **Just written.** The cell the last statement wrote keeps ▲ and the ring, now `ring-fig-cyan` with `text-fig-cyan-text`, and stands higher (7 px shadow).
- **Rest and focus.** A strip that is not its figure's point draws its cells at 40% (`fig-grad-rest` in HTML: the body alpha × 0.4). The focal part of each state carries `data-fig-focus`.
- **Neutral parts.** The bound marker `$:N` (was amber) is a neutral end stop, `border-l-2 border-fig-generic`, text in the foreground colour. Free bounded slots are dashed `border-fig-generic`, text `text-muted-foreground` (was `/70`). The `key`/`id` iterator ▶ (was cyan) is the foreground colour.
- **Discarded.** `✕ discarded` with the struck value: rose (`border-fig-rose bg-fig-rose-fill text-fig-rose-text`), lit rim.
- **Diagnostics.** ⚠ chips use the site's warning token (`border-warning/70 bg-warning-subtle text-warning`, dashed for "may warn"); ✕ error chips are rose. Their corners went from `rounded-full` to `rounded-xl`: on a phone a long chip wraps to three lines and the pill became an ellipse whose border crossed the clause (`§7.10.5` measured 1.68:1 at 390). The clause lost its `opacity-75`.
- **Wells.** The cards that hold a strip are recessed wells: `fig-stage`, `border-fig-generic`, `bg-[hsl(var(--fig-well))]` with an inner top shadow (inside a tinted prediction box, `bg-card` instead of the well tint so the amber does not show through). Each carries `data-fig-art`.
- **Panel.** `DynamicStructureVisualizer` and `QueueOperationLab` frames take `fig-panel` (the tier field and glass of section 14), as `SystemVerilog3DVisualizer` already did.

## Visual 3 · Container lab (opens on the dynamic array) · `DynamicStructureVisualizer@208`

One idea (plan): every button runs one real statement, and the strip shows what the container holds afterwards, with a chip where the standard requires or allows a warning. Seen on the page: matches.

Focal part: the strip in the `Elements`/`Entries` well (`data-fig-focus="strip"`). When a tricky statement's result has been revealed inside the prediction, the result strip there takes the focus and the state well's strip gives it up, so one focus is visible per state (`RevealSignal` in the revealed content sets this).

What differs from BEFORE: the state card is a well on the tier field; the cells are indigo objects (the `0` of `'{0, 10, 20, 30}` was a slate bit); `x` cells are the rose hatch with a rim; the written cell is raised with the cyan ring and ▲; in the queue, the `$:3` stop and the free slot are neutral, and the discarded item is a rose object; in the associative array, `"Gamma" = 1` is no longer a cyan bit and ▶ is neutral; warnings are warning-token chips, errors rose. The buttons, fields and code panel are as before.

| Sentence (source) | What makes it true now |
| --- | --- |
| "Every button is the exact statement it runs, and the strip shows the result." (line 206) | `ContainerControls` (unchanged text); the strip in the `container-state` well, focal. |
| "The lab asks for your prediction before each of these." (line 206) | "Predict before tricky operations" on by default; `PredictionPrompt` (kit), unchanged. |
| "`arr = new[N]` is a fresh array. Every element restarts at its type's default …: `x` for 4-state `logic`, `0` for 2-state `int`" (line 222) | After `new[6]` on `logic [7:0]`: six rose hatched `x` cells (aria "unknown (X)"); on `int`, `0` cells in indigo. |
| "A `push_back` past the bound behaves as if the item were written, and then the item is discarded with a required warning" (line 224) | The strip keeps 4 cells before `$:3`; the rose `✕ discarded 5` chip; the `⚠ Warning (required):` chip with a solid outline. |
| "`first()`, `next()` and `foreach` follow index order, and `"Gamma"` comes before `"alpha"`" (line 225) | `AssocStrip` draws entries in index order (`"Gamma"`, `"alpha"`, `"beta"`) and ends with `index order →`; ▶ marks `key`. |
| Report, "Holds today": one dashed free position `[3]` and the `$:3` marker after it | Dashed `border-fig-generic` slot `[3]`, then the neutral end stop `$:3`. |
| Report, "Holds today": a compile error is a ✕ chip, a required warning a ⚠ chip with a solid outline, an optional warning a ⚠ chip with a dashed outline | `diagnosticStyle`: error rose ✕; warning solid; may-warn dashed. |

## Visual 8 · Container lab preset: queue slices and writes · `DynamicStructureVisualizer@488`

One idea (plan): where the a and b handles sit on the index track decides what a slice holds, and where i sits decides whether a write updates, appends or is ignored. Seen on the page: matches.

Focal part: the handles (`data-fig-focus="handles"` on the wrapper of the `a`/`b` or `i` rows). Each handle is a cyan cursor: cyan body gradient, `border-2 border-fig-cyan`, raised, with a soft cyan glow (cyan is "selected position", the cursor of the cost chart and of waveform viewers). A handle pinned to an edge (its index is off the visible track) is hollow and dashed cyan (it was dashed rose: an index past the track is not an error); the `kx ('x)` note is rose text.

What differs from BEFORE: the track's cells inside `0..$` were cyan (a protected "active/1" colour) and are now indigo values at rest with a rim; cells outside are dashed `border-fig-generic`; the handles are lit and raised; the track card is a well on the tier field; the result strips after the reveal are the shared strip. The track keeps its fewer, wider columns on a phone (`useTrackRange`, unchanged).

Handoff item 1: `$+1` is now `text-muted-foreground` (was `/60`). The `·` placeholders are at `/75`, not `/60` as the handoff asked: at `/60` the gate measured them at 2.67 to 2.69:1 in light (12 findings, G5), under the 3:1 floor for a glyph; at `/75` the track's lowest mark is 3.62:1.

| Sentence (source) | What makes it true now |
| --- | --- |
| "Drag the `a` and `b` handles, or type an index, and predict the slice" (line 486) | `TrackHandle` sliders (drag, arrow keys) and the `a`/`b` fields, unchanged; the handles are the focal part. |
| "in write mode, predict whether `q[i] = v` updates an item, appends or is ignored" (line 486) | Write mode shows the `i` handle; the result strip after the reveal shows `q` with ▲ on the written cell. |
| "Notice which handle positions give the empty queue." (line 486) | The `s` strip after the reveal reads `empty · size() = 0`. |
| "Dashed cells lie outside 0..$." (the component's own sentence under the track) | Cells outside `0..$` are `border-dashed`, empty of values (`·`, `$+1`); cells inside are solid indigo. |
| Report, "Holds today": index 4 reads `$+1` | Unchanged text, now in the secondary colour. |

## Visual 16 · Container lab preset: reads, defaults, allocation · `DynamicStructureVisualizer@750`

One idea (plan): for one statement on a missing key, what value results, whether a warning is required, and whether an entry appears. Seen on the page: matches.

Focal part: the `After` strip, after the reveal (`data-fig-focus="strip"`). Before the reveal no focal part is shown; the `Before` strip rests at 40%.

What differs from BEFORE: `Before` and `After` are wells; the `Before` cells rest; the `After` cells are at full strength, a new entry raised with the cyan ring and ▲, and "An entry appeared." is in `text-fig-cyan-text` (the colour of the ▲ it describes; it was the palette cyan); the `a[3] = 7` cell is indigo either way.

| Sentence (source) | What makes it true now |
| --- | --- |
| "pick a statement …, a key and the element type …, and switch the declared default on or off" (line 748) | The `Statement`, `Key k`, `Element type` controls and the `Declares default:1` box, unchanged. |
| "notice what a missing-key read returns now" (line 748) | `Returned:` cell in `OpResultPanel`: `'x` read is the rose hatched cell with `(8'hxx)`. |
| "then notice whether an entry appeared" (line 748) | The `After · num() = n` well: a new entry stands raised with ▲; the line "An entry appeared." / "No entry appeared." / "An entry was removed." |

## Visual 24 · Container lab preset: delete while walking · `DynamicStructureVisualizer@1209`

One idea (plan): three ways to delete the empty IDs while walking `exp_by_id`; `foreach` with a delete inside is undefined, the other two are defined. Seen on the page: matches.

Focal part, one per state: the key `id` is on (▶ in the foreground colour, `border-2`, raised, a soft indigo glow; the other keys rest), or, when `id` is on no key (`id = 0 (not a key)` at the start, `id = 4 (not a key)` after its delete), the `exp_by_id` strip itself; in `foreach + delete`, the last frame's `Undefined (§12.7.3)` panel (dashed rose, `border-2`, raised, rose glow), whose "last defined state" strip rests.

What differs from BEFORE: a key whose queue is empty (`size 0`) is drawn hollow and dashed (it was a slate logic-0 chip); keys with items are indigo objects; ▶ was cyan and is neutral; the state card is a well; the Undefined panel is raised and lit. `PredictionRecap` and the "Answer the prediction" note keep the prediction amber.

| Sentence (source) | What makes it true now |
| --- | --- |
| "The lab runs this cleanup on the same keys 1, 4 and 9 three ways" (line 1207) | `Cleanup strategy` control, unchanged; the start strip holds `[1] size 2`, `[4] size 0`, `[9] size 0`. |
| "notice which one the lab marks undefined (§12.7.3)" (line 1207) | `foreach + delete`, last frame: the panel headed `Undefined (§12.7.3)`, dashed, the focal part. |
| "`next(id)` finds the smallest key greater than `id`, even if `id` itself was just deleted" (line 1207) | After `exp_by_id.delete(id)` the strip has no ▶ (id is no key) and the line reads `id = 4 (not a key)`; after `next(id)` ▶ sits on `[9]`. |
| Report, "Holds today": one chip per key, reading `[key] size n`, ▶ before the key `id` holds, and the line `id = …` | Same text and order; ▶ before the focal key. |

## Visual 7 · Queue lab, four calls in a row · `QueueOperationLab@457`

One idea (plan): four calls in a row on `int q[$]`; the final contents and the popped value follow from which items change index at each call. Seen on the page: matches. No drawing before the reveal.

Focal part: the `q` strip of the current step (`data-fig-focus="strip"`).

What differs from BEFORE: the step card is a well (on a card floor, inside the prediction box) and carries `data-fig-art`; the cells are indigo objects (the `0` pushed by `push_front(0)` and the `1` were slate and cyan bits); the written cell is raised with ▲; the `Index shifts` chips were amber (testbench/Z) and are neutral glass (`QUIET_GLASS`), told apart by their words.

| Sentence (source) | What makes it true now |
| --- | --- |
| "starts from `int q[$] = '{1, 2, 3};` and runs four of these calls in a row" (line 455) | `Program` code trace (kit), unchanged. |
| "Commit to the final contents of `q` and to what `pop_back()` returned" (line 455) | `PredictionPrompt` (kit), unchanged. |
| "step through the calls and watch which items change index at each one" (line 455) | `PlaybackControls` (kit); the step well: the `q` strip (focal) with ▲ on the written cell, and the `Index shifts` list `value: [from] → [to]`, or "No surviving item changed index." |

## Visual 14 · Queue lab, bounded comparison · `QueueOperationLab@637`

One idea (plan): the same program on `int q[$]` and `int bq[$:N]`; the two diverge at the first write that lands past the bound, and which end loses an element depends on the write. Seen on the page: matches. No drawing before the reveal.

Focal part: the step at `comparison.firstDivergence` (`data-fig-focus="first-divergence"` on the `li` that has `aria-current="step"`): a cyan cursor, `border-2 border-fig-cyan` (padding 11 px, so the box is the same), raised, with a soft cyan glow; its strips at full strength. The other steps are wells whose strips rest. If a program never diverges, the final `bq` strip takes the focus instead.

What differs from BEFORE: the first divergence was amber (testbench/Z) and is the cyan cursor that `visual-language.md` gives "compare two executions"; the tag `◆ first divergence` is `text-fig-cyan-text` on `bg-fig-cyan-fill`; `≠ contents differ` is rose (mismatch, with its `≠`), `= same contents` stays muted; the final `bq` card was amber and is a neutral well like the `q` card; the strips are the shared strip with the neutral `$:N` stop and the rose discarded chip.

| Sentence (source) | What makes it true now |
| --- | --- |
| "The same program runs on `int q[$]` and on `int bq[$:N]`." (line 635) | Two final wells, `Final · int q[$]` and `Final · int bq[$:N] · n warnings`; each step shows a `q` and a `bq` strip. |
| "Predict what the bounded queue keeps, then find the first step where the two diverge." (line 635) | The focal step with the cyan cursor and `◆ first divergence`. |
| "Pay attention to which end loses an element." (line 635) | The `bq` strip of the step that lost it: `✕ discarded 4` (the old last item) for `push_front(9)`; the new item for `push_back`. |
| "`[$:3]` holds four items" (line 639) | Four cells (or free slots) before the `$:3` stop. |

## Visual 12 · Array sandbox, queue scene · `SystemVerilog3DVisualizer@584`

One idea (plan): the same queue as cubes and as text; run `insert(1, 5)` and `pop_back()` and see what `q` holds and which values changed index. Seen on the page (3D in the app's browser pane, which has WebGL): matches.

Focal part: in 2D, the strip (`data-fig-focus="strip"`); in 3D, the viewport that holds the cubes (`data-fig-focus="cubes"`, outlined `border-fig-generic`).

What differs from BEFORE:

- **2D** (the view the gate and the captures see, no WebGL there): the strip is centred in its well; when the grid has two columns (a container query on the grid, `min-width: 656px`: two 320 px columns and the gap) the well is as tall as the controls beside it and the strip is drawn 1.25 times larger (`zoom`) so the row fills the screen. In one column (phones, and 1280 with the course outline open) the well hugs the strip and the strip keeps its size, so no height changes. Cells are the shared indigo objects, the written one raised with ▲.
- **3D** (looked at in the app's browser pane, which has WebGL, in both themes, on this lesson and on `/visualizations/systemverilog-3d?scene=queue`): the cubes were literal three.js colours (cyan values, emerald keys, a pink highlight) on an always-dark code surface. They now read the figure tokens of the current theme (on the dark well the hue's stroke value, on the light well its pale `-body` value, each with a little emissive light so the shaded faces keep the hue): values indigo, `x` rose, the cube the last operation wrote cyan, more emissive, standing 0.35 higher; associative keys slate, the key `key` is on in the secondary neutral and lifted. Labels are the foreground token (they were white, which a light well could not carry); the grid takes `--border` and sits under the cubes (it cut them in half before). The screen is the same well as 2D (`bg-[hsl(var(--fig-well))]`). The row is centred on the origin (it was offset by half a pitch), and the camera sits closer and a little to the right (`[2.6, 3.4, 8]`, fov 50; was `[6, 6, 10]`, fov 60, where three cubes filled a sixth of the screen), with light from the top left, so the side faces show. The packed/unpacked block keeps its old camera (the canvas is keyed by scene group).

| Sentence (source) | What makes it true now |
| --- | --- |
| "The array sandbox below draws the same queue as cubes; the 2D view shows the identical state as text." (line 582) | Both views read `containers.queue`; 3D one cube per element labelled `[i] value`, 2D the strip. |
| "It opens on `int q[$] = '{10, 20, 30}`." (line 582) | Three cubes / three cells `[0] 10`, `[1] 20`, `[2] 30`. |
| "after `q.insert(1, 5)` and then `v = q.pop_back()`, what does `q` hold, what is `v`, and which values changed index?" (line 582) | After `insert(1, 5)`: four cubes, `[1] 5` cyan and lifted (2D: ▲); after `pop_back()`, `v = 30` in the result panel. Which values moved is read from the labels (`[2] 20` was `[1] 20`), as before: the model marks only the written element. |

## Self-review checklist (section 3 rules)

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 · Container lab | ok: no size or position changed; looked at 390, 768, 1280, 1440 both themes; G11, G12 pass | ok: HTML text, 12 px and up (G6: none under 11 px at 390) | ok: no legend; every hue is labelled in place (▲ "just changed", ✕ discarded, ⚠ Warning (required)) | caption table above | cells are lit objects (body gradient, rim, shadow), the state card a well, the written cell raised | ok: G5 min 6.39:1 text, 5.14:1 marks (first round); compared with BEFORE at every width | `ValueChip` replaced by `ElementCell` with the same box and aria; `SegmentedControl`, `CodeTrace`, `PredictionPrompt` untouched (kit) | int values indigo (0 and 1 no longer bit colours); bound, free slots, ▶ neutral; warning token for warnings | written raised + ring + ▲; discarded rose ✕; G15 pass | ok: no glow on cells; G17 pass | n/a (no ordered scale) | ok: no words added; G2 differs only by the region name (item 2) |
| 8 · Slices | ok as above; phone track unchanged | ok | ok: no legend; the sentence under the track names "dashed" | caption table above | handles lit and raised, cells objects, track a well | `·` raised from `/60` to `/75` to reach 3:1; G5 min 3.62:1 marks | kit untouched | track cells cyan → indigo; handles cyan as cursor; off-track handle cyan dashed (was rose) | handle focus ring kept; G15 pass | handle glow 12 px at `--fig-glow`; outline 2 px holds (G17 pass) | n/a | ok (G2 as above) |
| 16 · Access semantics | ok | ok | ok | caption table above | Before/After wells, cells objects | ok: G5 min 4.74:1 | kit untouched | Before at rest, After full; cyan only for the new entry and its line | new entry raised ▲; G15 pass | ok | n/a | ok (G2 as above) |
| 24 · Delete walk | ok | ok | ok | caption table above | well, objects, focal key raised, Undefined panel raised | ok (G5 pass) | `PlaybackControls`, `CodeTrace` untouched | ▶ neutral; size 0 hollow dashed; Undefined rose | focal key heavier and raised; G15 pass | glow on the focal key and the Undefined panel only; G17 pass | n/a | ok (G2 as above) |
| 7 · Mixed | ok | ok | ok | caption table above | step well, objects | ok (G5 pass) | kit untouched | shift chips amber → neutral glass; 0 and 1 indigo | written raised ▲ | ok | n/a | ok (G2 pass) |
| 14 · Bounded comparison | ok: the cursor step keeps its box (border 2 + padding 11) | ok | ok | caption table above | final and step wells, objects, cursor step raised | ok: G5 min 4.70:1 text; the phone warning chip fixed (was 1.68:1) | kit untouched | first divergence amber → cyan cursor; `≠ contents differ` rose; final bq card amber → neutral | cursor step + tag; `aria-current` kept | cyan glow on the cursor step only; G17 pass | n/a | ok (G2 pass) |
| 12 · Sandbox, queue | ok: 2D zoom only in the two-column layout (it first added 6 px at 1280, fixed); heights below | ok | ok | caption table above | 2D: well and objects; 3D: lit cubes, side faces, lifted written cube | ok (G5 pass); 3D labels larger on screen | `MemBlockScene` untouched | cubes: cyan values/pink highlight/emerald keys → indigo/cyan/slate tokens | written cube cyan, emissive, lifted | ok | n/a | ok (G2 pass) |

## Shared checks

Run once at the end, after the last change, from the worktree, one browser job at a time.

- **Released F2A index, `SystemVerilog3DVisualizer@1128`** (mem-block scene; it shares this component's frame, Structure and View controls, and now the theme hook): `node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2A_Core_Data_Types/index.mdx --base 7195ee2b --url http://127.0.0.1:3210 --only 'SystemVerilog3DVisualizer@1128'` → `FAIL — 1 of 11 gates failed`: G15 `(0 baseline, 1 new)` `mem[5]: 2.45:1 against an inactive sibling`, light 1440; G14 `(2 baseline, 0 new)`; G2 0 differences; every other gate PASS. The same G15 finding on `mem[5]` was there before any edit (shared-lessons.md: light 1280 2.45:1, dark 1440 and 768 1.95:1, with the widths changing from run to run). `mem[5]` is a case chip of `MemBlockScene.tsx`, which this job did not edit, and the mem-block branch renders none of the changed markup. So no finding is new because of this job. The run wrote `F2A_Core_Data_Types.only-21.partial.json` into the F2A evidence folder; it was moved to `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/containers/gate/F2A-out/` and the folder left as it was. Log: `…/draw/containers/gate/F2A-SystemVerilog3DVisualizer@1128.log`.
- **`/visualizations/systemverilog-3d`** (not a lesson, no gate): opened with `?scene=queue` in both themes, 3D and 2D, ran `q.insert(1, 5)`; no error boundary, cubes and labels as in the lesson.
- **Heights**: `NODE_PATH=$PWD/node_modules node scripts/measure-lazy-interactive-heights.cjs --base http://127.0.0.1:3210 --lessons T1_Foundational/F2B_Dynamic_Structures/index,T1_Foundational/F2A_Core_Data_Types/index --bands desktop,mid,phone,tablet --concurrency 1 --out …/draw/containers/heights.json`. Desktop, mid and phone: 0 over in both lessons. Every instance of the three components has the same rendered height as in `before/heights.json`, in all four bands (delta 0 at desktop, mid and phone; tablet unchanged at +32, +6, +0, +68, +99, +88, +48, as before the edits). F2A `SystemVerilog3DVisualizer`: 1316, 1316, 1690 (delta 0); tablet 1351 (+35; no earlier tablet value on record for F2A). The last 3D colour change came after this run; it touches only the canvas, which these headless runs never draw.
- **Unit tests**: `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 2 tests/components/DynamicStructureVisualizer.test.tsx tests/components/QueueOperationLab.test.tsx tests/components/SystemVerilog3DVisualizer.test.tsx` → 3 files, 75 tests passed (after the last change too).
- **tsc**: `npx tsc --noEmit -p .` → no errors at all (not only in these files).
- **ESLint**: `npx eslint --max-warnings 0` on the three components and `tests/e2e/f2-lessons.spec.ts` → clean.
- **e2e**: `tests/e2e/f2-lessons.spec.ts` was updated (region name) but not run: Playwright e2e needs the e2e server setup, which this job does not start.

## Evidence

- Captures, every state the capture tool reaches, four widths, both themes, with before|after sheets: `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/containers/after/` (all seven visuals; `SystemVerilog3DVisualizer` there predates the zoom fix) and `…/draw/containers/after-sv3d/` (the sandbox after the fix).
- The capture tool switches the preset labs to their first experiment and the queue labs to their first scenario before it reveals anything, so it never shows the slices result, the access-semantics `After` strip, the delete-walk steps or the mixed sequence after the reveal. Those were operated and looked at in the app's browser pane: the free lab's queue after two `push_back(5)` (neutral `$:3`, rose `✕ discarded 5`, the warning chip) and the associative array after `first()` and a write (▶ neutral, `"Gamma" = 1` indigo, the new `"eve"` raised with ▲), at 375 px; `foreach + delete` to its Undefined panel at 375 px; the `first()/next()` walk on key 1 (focal key) at 1024 px; the mixed sequence at step 2 at 1440 px; the sandbox in 3D at 1024 and 1440 px, both themes.
- Gate logs: `…/draw/containers/gate/`. Gate JSON: `test-results/design-previews/codex/F2B_Dynamic_Structures/F2B_Dynamic_Structures.only-{3,7,8,12,14,16,24}[.partial].json`.
- The aria comparison script (the gate's own `interactiveWords`, run against the base): `/private/tmp/claude-502/-Users-Rakesh-Projects-sv-uvm-guide/fad7daaa-3c6d-48c0-ba00-7e4657feb953/scratchpad/aria-diff.cjs` (scratch, not committed).

## Test expectations changed

None. The three component test files were not edited; all 75 tests pass.

## Kit requests

1. `ValueChip` (`src/components/visual-system/ValueChip.tsx`): a way to draw a value as a multi-bit value whatever it holds (for example `kind="vector"`). It classifies `0` and `1` as logic bits (slate, cyan), which is wrong inside an `int` container; this job copied its box into `ElementCell` to draw them indigo. With the option, `ElementCell` could go back to the kit chip.
2. `ValueChip`: the ring and ▲ are palette cyan (`ring-cyan-400`, `text-cyan-600`), not the figure tokens; `ElementCell` uses `ring-fig-cyan` and `text-fig-cyan-text`.

## Needs a reviewer decision

1. **G2 against handoff item 2.** The four container labs now have distinct region names (`Container lab: dynamic array, queue, associative array`, `…: queue slices and writes`, `…: reads, defaults, allocation`, `…: delete while walking`; the preset labs follow the selected experiment). G2 compares every aria attribute of an interactive with the base, so visuals 3, 8, 16 and 24 FAIL G2 on exactly that attribute and nothing else (proved above). The rename and its e2e update are a separate commit (the one after the redesign commit), so it can be dropped or kept. Keeping it needs a reviewer to accept the G2 difference; dropping it brings back the strict-mode failure of `tests/e2e/f2-lessons.spec.ts`.
2. **Handoff item 1, the `·` dots.** Kept at `/75`, not `/60`: `/60` fails G5 (2.67 to 2.69:1 against the 3:1 floor for a glyph).
3. **Defaults vs written values.** `lesson-figures-1` draws a type's default that nothing wrote (the `0`s of `new[N]`) as neutral glass and a written value as indigo. The interactives draw every element indigo: the model's state holds values only, not where they came from. If the lesson should keep that distinction in the labs too, the model would have to carry it.
4. **Out of scope, left as they were:** the packed/unpacked 3D block (categorical `fixedColors` and a pink highlight) and the mem-block scene; the operation buttons' tones (write cyan, danger and illegal rose: buttons, not the figure); the amber prediction boxes, the checkbox accent and the "Apply and continue" button.
