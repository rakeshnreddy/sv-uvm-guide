# packet-sorter: PacketSorterGame (ScenarioSorter, deck `containers`)

Job `packet-sorter` on branch `figures/dynamic-structures`. Files edited:

- `src/components/visuals/ScenarioSorter.tsx` (the option plates in `ChoiceButton`, their state badges, and the frame of
  the results; nothing deck-specific, nothing in the anchors, stack, grid or log)
- `tests/components/ScenarioSorter.test.tsx` (three tests added; no expectation changed)

Not edited: `src/components/curriculum/f2/PacketSorterGame.tsx` (the 33-line wrapper needs nothing) and
`tests/components/PacketSorterGame.test.tsx`. No lesson file, no kit file, no reserved height, no deck data
(`src/lib/scenario-sorter-decks.ts`) and no other component was changed. No lesson-file request.

## Status

| # | Gate id | Name | Status | Attempts | Gate (final line) |
| --- | --- | --- | --- | --- | --- |
| 30 | `PacketSorterGame@1912` | Pick the container | done | 3 | PASS — every required gate passed |

Before any edit the same gate already passed (`logs/packet-sorter/gate-pre-edit.log`: every gate PASS, G14 included,
so the 5.5% pixel floor was met by the released look itself; the gate prints no number when it passes). The
planner's trap did not happen. I changed the component only for the defects listed below, which the gate does not
measure (it measured 0 texts and 0 marks in G5 here: the plates are HTML, not SVG).

Attempts (one gate run each, all PASS with the same lines): 1 after the first three fixes plus a three-column row for
three options; 2 after the badge fix; 3 after I took the three-column row back out (see "Needs a reviewer decision",
item 1). Logs: `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/packet-sorter/gate-{1,2,3}.log`; JSON
copies `gate-2.json`, `gate-3.json` beside them. Final captures: `draw/packet-sorter/` (four widths, both themes,
`--states all`, compared with BEFORE: `compare--PacketSorterGame@1912--{dark,light}.png`); the two earlier rounds are
in `draw/packet-sorter/after-1/` and `after-2/`.

## Visual 30 · Pick the container · `PacketSorterGame@1912`

One idea (plan): six testbench jobs, one container each: pick first, then every option explains itself. Seen on the
page: matches. Focal part (plan): none before an answer (three options of equal standing); after an answer the
states mark the pick and the best option. Seen: matches; the report's line `PacketSorterGame@1912 — no focal part:`
is what the gate reads (G14 passes, G17 has nothing to check). Nothing on the page contradicts the plan.

Looked at: the shared capture tool at 390, 768, 1280 and 1440 in both themes, `--states all` (default, a wrong pick,
"Why not the others?" open and closed, a correct pick, scenarios 1 to 4), full size at 390 and 1440 in both themes for
the default, a wrong pick and a correct pick. The tool stops after 10 states, so in the app's browser pane I also
operated scenarios 5 and 6 (revealed, 1280 light, on the final code: each declaration on one line, the badges on the
next line whole, the pick raised) and the results (1280 light and dark, 390 light and dark, after picks that gave one
or two correct of six; 390 on the final code, 1280 on the code of attempt 2, whose results view is the final one).
Before any edit I played the whole drill once at 1440 dark to see the results as released. Every final capture has
the same outer size as BEFORE (80 of 80, `index.json` against `before/index.json`).

### What differs from BEFORE, and why it serves the idea

1. **The learner's pick now sits higher than every other option (a state that read backwards).** Before, the pick's
   class list ended in `border-2 shadow-sm`; `cn` is tailwind-merge, which dropped the object shadow for `shadow-sm`
   (measured in the page: `rgba(0,0,0,.05) 0 1px 2px`, no rim). So after a wrong answer the rose pick was flat while
   the emerald best option kept its rim and shadow: the pick read lower than the best. Now the pick keeps its rim and
   takes the raised shadow (offset 7, `0 7px 14px -4px` in `--fig-obj-shadow`, the same class string the other
   new-look components of this lesson and `OperatorExplorer` and `StreamPackLab` use), with its 2 px outline. The best option rests at offset 3; the other options are dimmed and flat.
   This is the plan's "after an answer the states mark the pick and the best option", in depth as well as colour.
2. **Before an answer the three options are raised plates, not outlines.** They had the neutral glass body and the
   rim but no shadow. They now take the resting shadow (offset 3) that every kit part has, the same three plates at
   the same strength (no hue: they have no role), so the stage reads as three equal objects in a well (rule 5).
3. **The results keep the panel.** The results frame had no `fig-panel` class, so when "See results" replaced the
   cards the tier field and the panel shadow disappeared. It now has the same panel as the drill (no size change:
   `fig-panel` sets no padding).
4. **A state badge wraps whole.** "✕ your choice", "✓ best choice", "◐ partly right" and "• your pick" are now
   `inline-block whitespace-nowrap`. Before, a badge split between its words when the option was narrow: "✕ your" /
   "choice" at 768 and "✓ best choice •" / "your pick" at 390 (BEFORE captures). Now the badge moves to the next line
   as one piece. No size changed in any of the 80 captures; a badge that wraps keeps the 8 px margin it had, so its
   second line starts 8 px in.

Unchanged: every word, the order of options, what a click does, focus, the verdict colours (emerald match, rose
mismatch, dashed slate partly right), the dimmed options, the reveal well, the code panels, the "Next scenario" button,
the Predict chip, the results rows, every aria attribute (G2: 0 differences, default and revealed) and the layout.

### Caption contract

| Sentence (source) | What makes it true now |
| --- | --- |
| "Six testbench jobs, one container each." (prose, line 1910) | The eyebrow "Practice · scenario N of 6"; one prompt per card; one best option per card (deck data, unchanged). |
| "Answer before you read the options twice" (line 1910) | The Predict chip and "Commit one pick. The answer stays hidden until you do."; the three plates carry no verdict, badge or colour until a pick. |
| "every option explains itself after you answer" (line 1910; the frame's summary says the same) | The reveal well: the verdict sentence for the pick, "Best choice, X:" for the best, and "Why not the others?" listing the rest with their reasons (unchanged). |
| "and the score is how many you got right" (line 1910) | "N correct of M answered" under the cards and "You chose the best structure in N of 6 scenarios." in the results (unchanged). |
| "the game calls its queue `buf`" (line 1914) | Scenario 5's options `item_t buf[$]`, `item_t buf[$:8]`, `item_t buf[$:7]` (unchanged). |
| Plan, "Holds today": six scenarios, one at a time, three options each, the answer hidden until a pick | True: as above. |
| Plan, "Holds today": after a pick the verdict, the reason, the best option, "Why not the others?", the code and the source; then the score | True: as above; the pick is raised and marked "✕ your choice" or "• your pick", the best is emerald with "✓ best choice". |

## Self-review checklist (section 3 rules)

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 30 · Pick the container | ok: no position, size or viewBox changed; looked at 390, 768, 1280, 1440 both themes; G11, G12 pass; 80 of 80 captures the same size as BEFORE | ok: HTML text, no size changed; G6 none under 11 px | ok: no legend; every state colour has its badge in words (✓ best choice, ✕ your choice) | caption table above; all true | default plates gained the resting shadow (rim and neutral body were there); the pick gained the raised shadow and kept its rim (was flat); best option rests; reveal and stage wells unchanged | ok: no text smaller or fainter; badges no longer split mid-phrase at 390 and 768; G2 0 differences | n/a: no kit part in this deck | ok: no new colour; neutral plates (no role), emerald match, rose mismatch, cyan only for a locked pick in step-2 decks (not in this deck) | pick raised and 2 px, best lit at rest, others dimmed and flat; wrong pick rose ✕, best emerald ✓, in both themes; G15 pass | ok: no glow added; outlines unchanged (fig-emerald, fig-rose at 2 px on the pick) | n/a (no ordered scale) | ok: no word added or removed |

## Shared checks

Run once at the end, after the last change, from the worktree, one browser job at a time.

- **Other lessons.** `<PacketSorterGame>` is embedded only here; the component I changed is `ScenarioSorter`, so I
  re-gated every `ScenarioSorter` embed with `--only` (`shared-lessons.md` has no line for it, so there is no result
  from before the edit to compare with; for the released lessons the comparison is their released baseline). Logs:
  `draw/packet-sorter/shared/<lesson>-<line>.log`; the gate's JSONs were moved to `draw/packet-sorter/shared/out/`.
  - Released, The Verification Mindset, `ScenarioSorter@754`: **PASS (2 baseline, 0 new)**. The two are the
    baseline's G14 "missing a declared focal part or a report reason", dark and light at 1440 (plus the two REVIEW
    lines "No focal part named in the released lesson records").
  - Released, Why SystemVerilog, `ScenarioSorter@345`, `@357`, `@805`: **PASS (0 baseline, 0 new)** each.
  - Not released, F2D tasks-functions `ScenarioSorter@179` and `@222`, F2D ipc `@591`, F2E `@1224`: **FAIL — 1 of 11
    gates failed** each, G14 only, four findings each: "missing a declared focal part or a report reason" and "first
    drawing pixels: missing comparable art capture", dark and light at 1440. Both come from the lesson's records, not
    the component: those lessons have no report with a focal line for the sorter and no base capture at `7195ee2b`.
    Every other gate passed there (G2 0 differences, G5, G6, G11 to G13, G15 to G17).
  - Evidence folders of the other lessons: the gate wrote its `only-*.json` files and `review-decisions/` crops into
    them. F1B, F1C and F2E were backed up first; after the runs their file lists and `review-decisions/` are
    identical to the backup. The two F2D folders did not exist and were created by these runs; I moved their files
    out and removed them.
- **Heights.** `NODE_PATH=$PWD/node_modules node scripts/measure-lazy-interactive-heights.cjs --base http://127.0.0.1:3210 --lessons <the six routes> --bands desktop,mid,phone,tablet --concurrency 1 --out test-results/design-previews/codex/F2B_Dynamic_Structures/draw/packet-sorter/heights.json`
  (log `heights.log` beside it; no page failed). Rendered / reserved (delta), desktop · mid · phone · tablet:
  - F2B `PacketSorterGame`: 380/380 (0) · 380/380 (0) · 568/568 (0) · 404/380 (+24), the same as `before/heights.json`.
    No F2B instance differs from `before/heights.json` in any band.
  - F1B `verification-methods`: 546/546 (0) · 546/546 (0) · 826/826 (0) · 582/546 (+36)
  - F1C `uvm-name-layers`: 440/440 (0) · 440/440 (0) · 580/580 (0) · 440/440 (0)
  - F1C `uvm-compile-triage`: 582/582 (0) · 600/600 (0) · 814/814 (0) · 600/582 (+18)
  - F1C `sv-features`: 526/526 (0) · 526/526 (0) · 834/834 (0) · 526/526 (0)
  - F2D `function-body`: 490/490 (0) · 490/490 (0) · 582/582 (0) · 490/490 (0)
  - F2D `task-or-function`: 322/322 (0) · 322/322 (0) · 524/524 (0) · 360/322 (+38)
  - F2D `ipc-tools`: 478/478 (0) · 478/478 (0) · 710/710 (0) · 478/478 (0)
  - F2E `regression-log`: 604/604 (0) · 604/604 (0) · 704/704 (0) · 604/604 (0)
  Every embed is within 4 px in the registry's bands. The tablet band was not one of the registry's bands at
  `7195ee2b` (the script exits 1 for it); the F2B value there is unchanged, and I have no tablet value from before
  the edit for the other lessons. The desktop, mid and phone values of all eight `ScenarioSorter` decks equal the
  heights the Verification Mindset report records after its redesign ("Test expectations"). My changes do not touch the
  default state's layout (a shadow, a class on the results frame, and badges that exist only after a pick).
- **Unit tests.** `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 2 tests/components/ScenarioSorter.test.tsx tests/components/PacketSorterGame.test.tsx`
  → 46 passed (43 + 3). Three tests added: the pick sits higher than the best option and keeps its rim (and no
  `shadow-sm`); a badge wraps whole; the results keep the figure panel.
- **tsc.** `npx tsc --noEmit -p .` → exit 0, no errors at all (run once, at the end).
- **ESLint.** `npx eslint --max-warnings 0` on `ScenarioSorter.tsx`, `ScenarioSorter.test.tsx`, `PacketSorterGame.tsx`,
  `PacketSorterGame.test.tsx` → clean.
- **Test expectations changed:** none.

## Kit requests

None. This deck draws no kit part.

## Needs a reviewer decision

1. **Two above one at 1280 px.** At 1280 the three options lay out as two above one (the flowing grid wants 200 px
   per option and the stage is about 576 px wide there; I did not check other widths between the four),
   with empty glass to the right of the third (BEFORE and now: `draw/packet-sorter/sheet--PacketSorterGame@1912.png`,
   1280). That sets the third option apart from "three options of equal standing" and makes the embed 452 px tall at
   1280 against a reserved 380 (404 at 768, 380 at 1440; the measured bands are 1440, 1100 and 390, where it is
   within 4 px). I tried one row of three from `sm` up (attempts 1 and 2: 1280 became 404 px, the third option joined
   the row; `draw/packet-sorter/after-2/`). In the browser pane, scenario 6 at 1280 then wrapped all three
   declarations onto two lines ("logic [3:0][7:0]" / "mirror", "logic [7:0] mirror" / "[4]", and with the badges three
   lines), where two above one keeps each on one line. Splitting a declaration whose point is where the dimensions
   sit is a loss of legibility (rule 6), and the same switch would also change the released Why SystemVerilog deck
   `uvm-name-layers` (three options) at 1280. So I took it back out; the layout is as released. If the reviewer
   prefers the row, it is one line in `binLayout` (`if (options.length === 3) return { options, className: "grid
   grid-cols-1 gap-2 sm:grid-cols-3" };`) and the cost is the wrapping above.
2. **Palette classes left in the file.** G7 notes 57 existing palette classes on untouched lines of
   `ScenarioSorter.tsx`: the sv-features anchor pictures, the compile stack, the axis grid, the regression log, the
   step-2 box, the caveat, the deck-error notice and the "Next scenario" button (`bg-cyan-700`). None is drawn by the
   `containers` deck except the button, which is a control, not the figure. Moving them to tokens would change the
   released Why SystemVerilog and The Verification Mindset decks, so I left them.
3. **The locked pick of a step-2 deck rests at offset 3.** In `verification-methods` (released F1B) and `ipc-tools`
   (F2D), the pick waits in cyan while step 2 is answered; it keeps its resting shadow and rises only at the reveal.
   This deck never shows that state, so I did not change it.
