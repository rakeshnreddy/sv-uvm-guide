# scoreboard-tracker: ScoreboardMatchingVisualizer, plain-SV tracker

Job `scoreboard-tracker` on branch `figures/dynamic-structures`. Files edited:

- `src/components/visuals/ScoreboardMatchingVisualizer.tsx`: the plain-SV functions only (`ExpChip`, `QueueStrip`,
  two new helpers `Drawer` and `PendingAtFinal`, `ConsumedList`, `CounterRow`, `PerIdPanel`, `InOrderPanel`, and the
  call list, stage and frame of `PlainSvTracker`). Every changed hunk starts at line 704 or later.
- `tests/components/ScoreboardMatchingVisualizer.test.tsx`: two tests added; no expectation changed.

No lesson file, no kit file, no reserved height and no other component was changed. The UVM explorer
(`ScoreboardExplorer`, with its lanes svg and the kit `BlockDiagram`) and the debug challenge
(`ScoreboardDebugChallenge`) in the same file are untouched: no line of them is in the diff. They are not drawn in
the new look and `--only` on them still reports them as they were (see "Shared checks").

## Status

| # | Gate id | Name | Status | Attempts | Gate (final line) |
| --- | --- | --- | --- | --- | --- |
| 26 | `ScoreboardMatchingVisualizer@1362` | Expected-by-ID tracker walkthrough | done | 1 | PASS — every required gate passed |
| 31 | `ScoreboardMatchingVisualizer@2062` | Checker A against checker B | done | 1 | PASS — every required gate passed |

Both gates passed on the first run, on the final code (the one change after the first look, the stage's edge, was
made before either gate run). Visual 26: G2 0 differences, G5 92 texts (min 5.54:1) and 28 marks (min 5.78:1), G6 0
phone text under 11 px, G7 0 new literal paints, G11 to G16 0 findings, G17 16 views 0 findings. Visual 31: G2 0
differences, G5 144 texts (min 5.49:1) and 56 marks (min 5.38:1), G6 0, G7 0, G11 to G16 0 findings, G17 0 views (no
focal part, as declared). No kit notes, no review decisions. Logs:
`test-results/design-previews/codex/F2B_Dynamic_Structures/draw/scoreboard-tracker/gate-1362-1.log` and
`gate-2062-1.log`; gate JSON `test-results/design-previews/codex/F2B_Dynamic_Structures/F2B_Dynamic_Structures.only-26.json`
and `.only-37.json`.

## The plan against the page

The planner's one idea, focal part and "Holds today" for both visuals match what the page shows; nothing contradicts
them. One detail the plan does not say: the capture tool switches `INJECT_BUGS` to 0 as its second state, so its later
states of visual 26 show the correct DUT. The buggy run (both MISMATCH plates, the pending key 3 at final) was
operated in the app's browser pane.

## What differs from BEFORE, and why it serves the idea (both visuals: one component)

Before, the "drawing" was a white or dark card of grey chips: the key, its queue items, the counters and the deleted
keys were all the same flat `bg-muted` pill, and the only colour was the teal dashed outline of an expected item and
the sky outline of a response. The drawing is now:

- **A stage.** The checker panels stand on a recessed well (`fig-stage`, the well tint, an inner shadow, a hairline
  edge). It carries `data-fig-art`. Its 6 px padding and 1 px border hang into the 16 px gaps and into the frame's
  padding (negative margins in a flow root), so the panels keep their width and the tracker its reserved height.
- **The focal part (visual 26 only).** The panel "Inside exp_by_id" carries `data-fig-focus="exp_by_id"`: neutral
  glass, raised (shadow offset 7), with a 2 px secondary-neutral outline that gives back 1 px of padding (`p-[11px]`),
  so its outer size is unchanged. It is the same treatment as the released `heavyNeutral` plates of Operators and
  Expressions. A key, its queue and the panel have no protected colour, so the panel takes no hue and no glow.
- **exp_by_id as a cabinet of drawers.** Each key is now a drawer: the key name on neutral glass with a rim, joined
  to its queue, a recessed track. "A key appears on its first request" is now a new drawer sliding in; "the key is
  deleted" is the drawer leaving the cabinet for the "Deleted keys" list, where it is a hollow dashed frame struck
  through: what is gone has no body. Checker A's `exp_q` is drawn the same way, as one drawer, so the two checkers
  differ by the number of drawers, which is the Kata's point.
- **Queued items are expected values.** Teal, dashed, a lit teal body with a rim and a shadow (figure tokens, as
  visual 27 draws them). "front" stays in the first item, now in the primary colour at 80% so it holds on the body.
- **Checked responses.** The response is an actual value: sky (`border-info`, `bg-fig-info-fill`), solid, with a
  rim. A match is emerald text with its ✓. A MISMATCH or UNEXPECTED is now a rose plate with its ✕ (it was rose text
  only), so an error reads as a state at a glance; the "! false alarm" and "! exp_q out of step" notes are neutral
  glass. A key or `exp_q` still holding items at final carries a rose plate "▲ pending at final…" (it was red text).
- **Counters** are neutral glass readouts with a rim (they were flat grey pills).
- **The call list reads as progress.** Calls already run are neutral glass with a rim; the next call is the lit cyan
  one, raised, with a 2 px leading edge (cyan is the colour the code panel gives the same line, the active line);
  calls still to come stay flat and muted. Before, the next call was `bg-muted` with a 2 px primary edge, and run
  calls were plain cards. The ✓ and ✕ of a run call use the emerald and rose text tokens.
- **The frame** takes `fig-panel` (tier field, glass highlight and shadow of section 14).
- **Unchanged.** Every word, every control and what it does, the order of everything, every aria attribute (G2: 0
  differences, default and revealed, for both embeds), the prediction cards, the stray probe, the narration, the code
  panel (kit `CodeTrace`), the output panel and the phone excerpt.

Looked at (see "Evidence"): the shared capture tool's after captures of both embeds at 390, 768, 1280 and 1440 in both
themes with every state it reaches, beside BEFORE; in the app's browser pane at about 800 px: visual 26 run to the end
with `INJECT_BUGS = 1` (light), visual 31 run to `check_actual(3, 32'hC1)` with `INJECT_BUGS = 0` (light and dark).

## Visual 26 · Expected-by-ID tracker walkthrough · `ScoreboardMatchingVisualizer@1362`

One idea (plan): run `tb_top` one call at a time: a key appears on its first request, its queue empties from the
front, and the key is deleted when the queue is empty. Seen on the page: matches.

`focal part: the panel "Inside exp_by_id": the keys and their queues` (source: the plan, from the prose "watch
exp_by_id change"). Declared in the component: `data-fig-focus="exp_by_id"` on the panel, in the single-checker view
only, in every state (a unit test checks one declaration before and after the keys appear).

### Caption contract

| Sentence (line 1360, prose) | What makes it true now |
| --- | --- |
| "Now run the same `tb_top` one call at a time." | The `Run <call>` button runs one call; the call list holds one entry per call, the next one lit cyan. |
| "Before each `check_actual` and before `final`, predict what happens," | `CallPrediction` gates each `check_actual` and `final` (unchanged); the counters stay `?` until the SCB_SUMMARY prediction. |
| "then watch `exp_by_id` change:" | The panel "Inside exp_by_id", the focal part: raised, 2 px outline, on the stage. |
| "a key appears on its first request," | After `add_expected(N, …)` for a new N, a drawer `key N` with its track appears in the list "Keys of exp_by_id"; before the first call the panel says "No keys: the array holds no entries." |
| "its queue empties from the front," | The first teal item of a track carries "front"; after a `check_actual` that item leaves the track and the next one becomes "front". |
| "and the key is deleted when the queue is empty." | When a track empties, its drawer leaves the list and appears under "Deleted keys" as a hollow dashed frame, struck through, "deleted after check_actual(…)". |
| "Then switch `INJECT_BUGS` to 0, replay, and compare which keys are left for `final` to report." | The `INJECT_BUGS` control (kit `SegmentedControl`, unchanged) restarts the script; at final each drawer still in the cabinet carries the rose plate "▲ pending at final: $error PENDING" (key 3 with 1; none with 0). |
| "The two `mem` lines run as one step just before `final`." | One entry "sparse memory write and reads" in the call list, just before `final`. |
| Plan, "Holds today": "Opens on `INJECT_BUGS` = 1 with nothing run" | Unchanged: `1: buggy DUT` selected, "Step 0 of 9", "No keys: the array holds no entries." |
| Plan, "Holds today": "the first chip tagged `front`, a list `Deleted keys` with the key struck through, `Responses checked`, and the three counters; at the end a pending key carries `▲ pending at final: $error PENDING`" | All present, in that order, with the same words: the front tag inside the first teal item, the struck key in its hollow dashed frame, the sky response chips with ✓ or a rose ✕ plate, three glass counters, the rose ▲ plate. |
| Component title and summary: "push per request, exists() before any read, pop_front() per response, delete a key when its queue empties, and a leftover check in final." | Push: an item joins the end of its track; pop_front: the front item leaves; delete: the drawer moves to "Deleted keys"; leftover check: the rose ▲ plate at final. |

## Visual 31 · Checker A against checker B · `ScoreboardMatchingVisualizer@2062`

One idea (plan): the same traffic through one queue (checker A) and one queue per ID (checker B): only the per-ID
checker accepts a legal overtake between IDs. Seen on the page: matches.

`no focal part: two checker panels of equal standing, side by side; the prose asks the learner which one objects`
(source: the plan; the line is in the report's "Focal declarations" at line 2062). The component declares no focal
part in this view (a unit test checks none), and the two panels are drawn alike: neutral glass, 1 px outline, rim.

### Caption contract

| Sentence (line 2060, prose) | What makes it true now |
| --- | --- |
| "Replay the solution with both checkers side by side." | Checker A and checker B, two equal panels on one stage, side by side where the width allows (one column on a phone, as before). |
| "For each response, predict which checker reports an error before you run it," | `CallPrediction` asks "Which checker calls $error on …?" before each `check_actual` (unchanged). |
| "first with `INJECT_BUGS = 0` and then with 1." | Opens on `0: correct DUT` (the Kata's setting); the control switches to 1. |
| "Notice which checker objects to the legal ID 2 overtake," | After `check_actual(2, 32'hB1)`: checker A shows the sky `id 2 B1` chip, a rose plate "✕ MISMATCH, expected A1" and the note "! false alarm: legal reorder across IDs"; checker B shows `id 2 B1` with the emerald "✓ match", and key 2 moves to "Deleted keys". |
| "and whether both flag the ID 1 swap." | With 1, each checker's ID 1 responses carry their rose ✕ plates in its own panel. |
| "Which one compares it against the right expected item?" | Checker A has one drawer, `exp_q`, whose front item is the oldest of any ID; checker B has one drawer per key, whose front item is the oldest for that ID. |
| Plan, "Holds today": opens on 0; two panels `Checker A: one queue` (`exp_q`) and `Checker B: one queue per ID` (`exp_by_id`), each with its queue chips, its checked responses and its counters; each `check_actual` asks which checker reports an error | All unchanged in words and order; the panels and their parts are drawn as above. |
| Component summary: "watch checker A misread a legal overtake across IDs" | Checker A's rose MISMATCH plate beside checker B's emerald match on the same response. |

## Self-review checklist (section 3 rules)

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 26 · Expected-by-ID tracker walkthrough | ok: no font size or position of a neighbour changed; the stage's padding and border hang into the gaps, the focal panel's 2 px outline gives back 1 px of padding; looked at 390, 768, 1280, 1440 both themes; G11, G12 pass; heights below | ok: HTML text; no size changed (12 px chips and lists, 14 px headings); G6 0 under 11 px | ok: no legend; every hue is named in place (EXP and ACT in screen-reader text as before, "front", ✓ match, ✕ MISMATCH, ▲ pending) | contract table above, every sentence true | stage is a well; panel raised (focal); drawers, items, responses, counters lit objects with rim and shadow; tracks recessed; frame `fig-panel` | ok: G5 min text 5.54:1, marks 5.78:1; compared with BEFORE at every width: same sizes, error lines now on plates | ok: not kit-drawn; `comparisonStyles` replaced by figure tokens of the same meanings (kit request 1); `CodeTrace`, `SegmentedControl` untouched | key, panel, counters neutral; items teal (expected); responses sky (actual); match emerald; mismatch, unexpected and pending rose; next call cyan (active, as in the code panel); no hue on structure | next call: cyan edge and body, raised, against flat calls to come and glass calls run; errors rose plates with ✕; match emerald ✓; deleted hollow dashed and struck; G15 pass (the `aria-current` li is skipped by G15, looked at in both themes) | no glow anywhere (neutral focal part); the 2 px focal outline holds: G17 16 views, 0 findings | n/a (no ordered scale) | ok: no word added or removed; G2 0 differences |
| 31 · Checker A against checker B | ok: as 26; the two panels keep their width and the side-by-side switch point; G11, G12 pass | ok: as 26; G6 0 under 11 px | ok: as 26 | contract table above, every sentence true | stage a well; both panels lit glass at rest (1 px outline, rim, 3 px shadow); drawers, items, plates as 26 | ok: G5 min text 5.49:1, marks 5.38:1; compared with BEFORE | ok: as 26 | as 26; both checkers are bench code, so neither panel takes the testbench amber (it would say nothing, as the plain-SV code shows no TB tags) | as 26 | no glow; no focal part (declared in the report); G17 0 views | n/a | ok: G2 0 differences |

## Evidence

- After captures, every state the capture tool reaches (it switches `INJECT_BUGS` to 0 as its second state, then runs
  the calls, locks in the first prediction and reveals), four widths, both themes, with before|after sheets:
  `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/scoreboard-tracker/after/`
  (`sheet--ScoreboardMatchingVisualizer@1362*.png`, `sheet--ScoreboardMatchingVisualizer@2062*.png`,
  `compare--ScoreboardMatchingVisualizer@{1362,2062}--{dark,light}.png`). Log: `draw/scoreboard-tracker/capture-after.log`
  (176 captures, 0 errors). The views are 2500 to 6000 px tall, so the sheets are too small to judge; I read
  before|after crops of the full-size files instead: both embeds at 390 and 1440 in both themes (default, the state
  with four keys, the state after the first reveal), visual 31 at 768 light, and the call list at 390 in both themes.
- The default heights of the full-size captures are the same before and after (for example 8348 and 8368 px at 390
  dark, at device scale 2).
- Not reached by the capture tool or the gate: the buggy run of visual 31, the final state of visual 26 with
  `INJECT_BUGS = 1` and the stray probe; I operated those in the app's browser pane (light, about 800 px wide) and
  looked at visual 31 there in dark too. The model confirms the visual 31 sentence "whether both flag the ID 1 swap":
  with `INJECT_BUGS = 1` both checkers report MISMATCH on `check_actual(1, 32'hA2)` and `check_actual(1, 32'hA1)`.
- The capture tool's first, interrupted run (stopped to change the stage edge) was deleted; nothing from it is
  evidence.

## Shared checks

Run once at the end, after the last change, from the worktree, one browser job at a time.

- **Heights** (`NODE_PATH=$PWD/node_modules node scripts/measure-lazy-interactive-heights.cjs --base http://127.0.0.1:3210
  --lessons <the five routes> --bands desktop,mid,phone,tablet --concurrency 1 --out
  test-results/design-previews/codex/F2B_Dynamic_Structures/draw/scoreboard-tracker/heights.json`, log `heights.log`).
  This lesson: visual 26 desktop 2527 (reserved 2527, delta 0), mid 2647 (2647, 0), phone 4173 (4173, 0); visual 31
  desktop 2663 (2663, 0), mid 2663 (2663, 0), phone 4183 (4183, 0): the same as `before/heights.json`. Tablet 2743
  (+216) and 2691 (+28), also the same as before the edits (the tablet band was already over for 15 instances of the
  lesson; the script exits 1 for that band, as before). No instance of this lesson changed height against
  `before/heights.json`. Other routes (desktop, mid, phone all delta 0): A-UVM-6 explorer 1008/1048/1647 and debug
  1285/1309/1897; B-AMBA-F3 debug and B-AXI-6 debug 1285/1309/1897; E-RISCV-1 explorer 1008/1048/1647. Their tablet
  deltas (+94 explorer, +80 debug) come from functions this job did not touch; there is no before measurement of
  those routes to compare with.
- **Other lessons** (`node scripts/figure-gates.cjs <lesson> --base 7195ee2b --url http://127.0.0.1:3210 --only
  'ScoreboardMatchingVisualizer@<line>'`; none of the four is released). Every gate line is the same as the run
  recorded before any edit (`logs/shared/only-<slug>-ScoreboardMatchingVisualizer@<line>.log`) except G7, which now
  counts this changed file: "0 new literal paints … and 1 changed component files" plus the note "88 existing
  palette classes on untouched lines" (all in the UVM explorer and debug challenge).
  - A-UVM-6 `@407` (explorer): FAIL, 4 of 11 gates, as before (G5, G6, G11, G14: the lanes svg and the kit
    `BlockDiagram`, old look).
  - A-UVM-6 `@1762` (debug): PASS, as before.
  - B-AMBA-F3 `@356` (debug): PASS, as before.
  - B-AXI-6 `@522` (debug): PASS, as before.
  - E-RISCV-1 `@523` (explorer): FAIL, 4 of 11 gates, as before (same four gates and numbers).
  Logs: `draw/scoreboard-tracker/shared/only-<slug>-<line>.log`. Each run wrote its JSON into
  `test-results/design-previews/codex/<slug>/`, which did not exist before; I moved those files to
  `draw/scoreboard-tracker/shared/out/<slug>-<line>/` and removed the folders, so the other lessons' evidence is as it was.
- **Unit tests:** `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 2
  tests/components/ScoreboardMatchingVisualizer.test.tsx` → 25 passed (23 existing, unchanged; 2 added).
- **tsc:** `npx tsc --noEmit -p .` → exit 0, no output (run once, at the end).
- **ESLint:** `npx eslint --max-warnings 0 src/components/visuals/ScoreboardMatchingVisualizer.tsx
  tests/components/ScoreboardMatchingVisualizer.test.tsx` → clean.

## Test expectations changed

None. Added, in a new block "figure declarations (F2B redesign)": "alone, the panel Inside exp_by_id is the one focal
part, on the stage that is the drawing" and "the Kata's two checkers are equals: one stage, both panels on it, no
focal part".

## Kit requests

1. `comparisonStyles` (`src/components/visual-system/visual-language.ts`, lines 79 to 84): expected, actual, match
   and mismatch are palette classes (`border-teal-500/70 text-teal-800 dark:text-teal-200`, `border-sky-500/70
   bg-sky-500/10 …`, `text-emerald-700 …`, `text-rose-700 …`), not the figure tokens, and carry no depth. This job
   draws the same four meanings with figure tokens instead (teal dashed with a lit teal body, sky `border-info` on
   `bg-fig-info-fill`, `text-fig-emerald-text`, a rose plate) and still takes the ✓ and ✕ glyphs from
   `comparisonStyles`. A token version of `comparisonStyles` (with a body class for depth) would let the tracker go
   back to the kit's one definition.

## Needs a reviewer decision

1. **Gaps around the stage.** To keep the reserved heights the stage's 6 px padding and 1 px border hang into the
   16 px gaps above and below it (and into the frame's side padding), which leaves 9 px between the buttons and the
   stage and between the stage and the code panel. A 16 px rhythm would need 14 px more height and new reserved
   heights.
2. **A neutral focal part with no glow.** "Inside exp_by_id" has no protected colour, so it is raised with the
   heavier outline but takes no hue and no glow (as the released neutral result plates of Operators and Expressions).
   Section 14 gives a focal part "its hue at full strength … and a glow"; a reviewer may want a tier-colour glow here.
   I did not use teal, the tier colour, because teal means "expected" and the queued items inside the panel are teal.
3. **Deleted keys are neutral, not rose.** The lesson report's colour table maps "discarded, lost, outdated, deleted"
   to rose. Here a deleted key is the tracker working as designed (deleted when its queue empties), so it is drawn
   as an absence (hollow, dashed, struck through), neutral, the same choice the `lesson-figures-4` job made for
   visual 27. Rose stays for real errors (mismatch, unexpected, pending at final).
4. **Light mode panels are grey glass.** In light mode the quiet glass of the panels, drawers and counters is the
   foreground at 4 to 8%, so the panels read light grey where they were white. Text contrast holds (G5 min 5.49:1),
   but the drawing is greyer than before in light.
5. **The next call is cyan.** The call list's next call takes the active cyan (edge, body, raised), the colour the
   code panel gives the same line. It is the call about to run, not one running; if "active" should mean "running"
   only, the next call would go back to a neutral raised plate.
