# F2B: Dynamic Structures

Lesson file: `content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx`. Route: `/curriculum/T1_Foundational/F2B_Dynamic_Structures/index`.

## Status

Plan only, written on 2026-12-04 on branch `figures/dynamic-structures` (cut from `7195ee2b`). No lesson source and no component was edited for this plan; nothing was drawn, gated or measured. The plan was written from the lesson file, the component sources, their git history and the before crops of visuals 2, 12, 22 and 30. Every row of the checklist is pending.

- 31 visuals: 15 hand-drawn, 4 kit figures, 12 interactive embeds of 7 components.
- 4 kit figures are kit-drawn. One takes a `focus`; the other three take no lesson edit.
- 3 components already have the new look from earlier lessons (`SystemVerilog3DVisualizer`, `ArraySelectExplorer`, `ScenarioSorter` behind `PacketSorterGame`). Their jobs prove this lesson's presets.
- 6 lesson-file edits are listed below, not applied.

## Status per visual (drawing stage merge)

Copied from the job fragments in `F2B_Dynamic_Structures.parts/`. The first Status paragraph above is the plan as written; these lines and the sections below are the stage result.

- 1 · Tray, conveyor, filing cabinet (`drawing@20`): done, attempts: 1. PASS — every required gate passed. Job `lesson-figures-1`.
- 2: kit figure, no job drew it; checklist row still pending.
- 3 · Container lab (opens on the dynamic array) (`DynamicStructureVisualizer@208`): done, G2 decision below, attempts: 2. FAIL — 1 of 11 gates failed (G2: the region's accessible name, handoff item 2; every other gate PASS). Job `containers`.
- 4 · Element strips for buffer[] and lens[] (`drawing@288`): done, attempts: 2. PASS — every required gate passed. Job `lesson-figures-1`.
- 5 · Ragged rows and class-handle slots (`drawing@360`): done, attempts: 2. PASS — every required gate passed. Job `lesson-figures-1`.
- 6 · Queue anatomy: two constant-time ends (`drawing@412`): done, attempts: 2. PASS — every required gate passed. Job `lesson-figures-1`.
- 7 · Queue lab, four calls in a row (`QueueOperationLab@457`): done, attempts: 2. PASS — every required gate passed. Job `containers`.
- 8 · Container lab preset: queue slices and writes (`DynamicStructureVisualizer@488`): done, G2 decision below, attempts: 2. FAIL — 1 of 11 gates failed (G2 as above). Job `containers`.
- 9 · Same value, different references (`drawing@503`): done, 2 (one fix after looking, then one gate run). PASS — every required gate passed. Job `lesson-figures-2`.
- 10: kit figure, no job drew it; checklist row still pending.
- 11: kit figure, no job drew it; checklist row still pending.
- 12 · Array sandbox, queue scene (`SystemVerilog3DVisualizer@584`): done, attempts: 4. PASS — every required gate passed. Job `containers`.
- 13 · Saved index vs ref across q.insert(1, 5) (`drawing@591`): done, 2 (one fix after looking, then one gate run). PASS — every required gate passed. Job `lesson-figures-2`.
- 14 · Queue lab, bounded comparison (`QueueOperationLab@637`): done, attempts: 2. PASS — every required gate passed. Job `containers`.
- 15 · Full bounded queue: int q[$:3] (`drawing@641`): done, 2 (one fix after looking, then one gate run). PASS — every required gate passed. Job `lesson-figures-2`.
- 16 · Container lab preset: reads, defaults, allocation (`DynamicStructureVisualizer@750`): done, G2 decision below, attempts: 2. FAIL — 1 of 11 gates failed (G2 as above). Job `containers`.
- 17 · 32-bit address space: sparse vs contiguous (`drawing@813`): done, 2 (one fix after looking, then one gate run). PASS — every required gate passed. Job `lesson-figures-2`.
- 18 · Array method explorer (`ArrayMethodExplorer@911`): done, attempts: 2. PASS — every required gate passed. Job `array-method-explorer`.
- 19 · What with (...) does to bit [7:0] a[$] (`drawing@920`): done, 2 draws, 1 gate run. PASS — every required gate passed. Job `lesson-figures-3`.
- 20 · Recap picture: three containers, three rules (`drawing@989`): done, 2 draws, 1 gate run. PASS — every required gate passed. Job `lesson-figures-3`.
- 21 · Dimension order, and $high against $right (`drawing@1058`): done, 2 draws, 1 gate run. PASS — every required gate passed. Job `lesson-figures-3`.
- 22 · Array select explorer, query functions (`ArraySelectExplorer@1098`): done, attempts: 1. PASS — every required gate passed. Job `array-select-explorer`.
- 23 · By value and by ref: zero_first(q) (`drawing@1135`): done, 2 draws, 1 gate run. PASS — every required gate passed. Job `lesson-figures-3`.
- 24 · Container lab preset: delete while walking (`DynamicStructureVisualizer@1209`): done, G2 decision below, attempts: 2. FAIL — 1 of 11 gates failed (G2 as above). Job `containers`.
- 25: kit figure, no job drew it; checklist row still pending.
- 26 · Expected-by-ID tracker walkthrough (`ScoreboardMatchingVisualizer@1362`): done, attempts: 1. PASS — every required gate passed. Job `scoreboard-tracker`.
- 27 · exp_by_id after the requests and after the responses (`drawing@1382`): done, attempts: 1 gate run (one small change after the first look). PASS — every required gate passed. Job `lesson-figures-4`.
- 28 · Narrow traversal variable and narrow key type (`drawing@1478`): done, attempts: 1 gate run (phone bars redrawn after the first look). PASS — every required gate passed. Job `lesson-figures-4`.
- 29 · One-glance recall: dynamic structures (`drawing@1831`): done, attempts: 1 gate run (one fix after the first look). PASS — every required gate passed. Job `lesson-figures-4`.
- 30 · Pick the container (`PacketSorterGame@1912`): done, attempts: 3. PASS — every required gate passed. Job `packet-sorter`.
- 31 · Checker A against checker B (`ScoreboardMatchingVisualizer@2062`): done, attempts: 1. PASS — every required gate passed. Job `scoreboard-tracker`.

## Baseline

A separate step was capturing the base at `7195ee2b` while this plan was written. When the plan was finished the worktree held `F2B_Dynamic_Structures.7195ee2bc9cd.base.json` (untracked) and 31 crops per theme under `test-results/design-previews/codex/F2B_Dynamic_Structures/before/`: `01` to `28` and `35` to `37`. The gate numbers 37 source instances; `29` to `34` are the six question cards, which it lists as controls. Visuals 1 to 28 here have the gate's numbers; visuals 29, 30 and 31 are the gate's 35, 36 and 37.

## Visual inventory and teaching intent

The gate id is what `--only` takes: the component or figure key plus the line in the current file. Lines are those of the file at `7195ee2b`; they move as the lesson file is edited.

| # | Gate id | Name | Kind | Component | One idea | Focal part | Look now |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `drawing@20` | Tray, conveyor, filing cabinet | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | The three containers as a tray, a conveyor with an end stop and a filing cabinet, each drawn where its rule bites: `new[N]` swaps the tray, the stop drops what does not fit, the cabinet files by character code. | none named (three panels of equal standing, one per container) | old look |
| 2 | `architecture@159` | Which container? Three questions, asked in order | kit | diagram kit, `<ArchitectureDiagram>` (`BlockDiagram`) | Ask three questions in order; the first yes picks the container. | the `queue` node (caption: "lands on the queue: give it a bound"); declared with `focus="queue"`, see the edit list | kit-drawn |
| 3 | `DynamicStructureVisualizer@208` | Container lab (opens on the dynamic array) | interactive | `src/components/curriculum/f2/DynamicStructureVisualizer.tsx`, `ContainerLab`. Draws its own picture in HTML (no svg); each cell is the kit's `ValueChip` | Every button runs one real statement, and the strip shows what the container holds afterwards, with a chip where the standard requires or allows a warning. | the strip that shows the result (prose: "the strip shows the result"); the element the last statement wrote carries ▲ (a state) | old look |
| 4 | `drawing@288` | Element strips for buffer[] and lens[] | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`), inside a `<details>` | Plain `new[N]` gives a fresh array and loses the old contents; only `new[N](buffer)` copies first, and assigning a whole array resizes the target. | the `new[3]` row: three hatched, dashed x cells (caption: "Plain new[3] allocates three fresh 4-state slots (x, hatched and dashed) and discards the earlier contents"; summary: "what does the new[3] line print?") | old look |
| 5 | `drawing@360` | Ragged rows and class-handle slots | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | Sizing the outer dimension leaves every row unsized until it is sized on its own, and `new[N]` on class handles makes null handles, not objects. | none named (the caption makes two points of equal weight: the unsized rows and the null handles) | old look |
| 6 | `drawing@412` | Queue anatomy: two constant-time ends | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | A queue has two constant-time ends, the front at index 0 and the back at `$`; the middle carries no such promise. | none named (two ends of equal standing, set against the middle) | old look |
| 7 | `QueueOperationLab@457` | Queue lab, four calls in a row (`initialScenario='mixed'`) | interactive | `src/components/curriculum/f2/QueueOperationLab.tsx`, `MixedSequence`. Draws its own picture in HTML; the strip is `ElementStrip`, imported from `DynamicStructureVisualizer.tsx`, whose cells are the kit's `ValueChip` | Four calls in a row on `int q[$]`: the final contents and the popped value follow from which items change index at each call. | the `q` strip of the current step with the items that changed index (prose: "watch which items change index at each one"); it exists only after the reveal | old look |
| 8 | `DynamicStructureVisualizer@488` | Container lab preset: queue slices and writes (`initialPreset='slices'`) | interactive | `src/components/curriculum/f2/DynamicStructureVisualizer.tsx`, `PresetLab` with `SlicePanel`. Draws its own picture in HTML: an index track with drag handles; result strips are `ElementStrip` (kit `ValueChip` cells) | Where the a and b handles sit on the index track decides what a slice holds, and where i sits decides whether a write updates, appends or is ignored. | the a and b handles on the index track, i in write mode (prose: "Drag the a and b handles", "Notice which handle positions give the empty queue") | old look |
| 9 | `drawing@503` | Same value, different references | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | `push_back(6)` and `q = {q, 6}` leave the same value, but only the method keeps a ref to 20 valid; the assignment leaves it on an outdated element outside `q`. | the outdated element: the dashed `old 20` cell outside `q`, with the ref on it (caption: "outdates every old reference, so writes through an old ref no longer reach q"; description: "the ref now points at an outdated ghost 20 outside q") | old look |
| 10 | `sequence@542` | Two consumers, one queue: wait and pop are two steps | kit | diagram kit, `<SequenceDiagram>` | Because wait and pop are two steps, both consumers can see the same single item, and the second `pop_front()` returns the missing-element value. | the second `pop_front()` and its return `missing value` (caption; both messages are written with `tone: "error"`, a state). `SequenceDiagram` has no `focus`, so it cannot be declared | kit-drawn |
| 11 | `sequence@564` | A mailbox: get() waits and removes in one call | kit | diagram kit, `<SequenceDiagram>` | A mailbox's `get()` waits and removes in one call, so one message reaches exactly one consumer. | the return `x, removed` to consumer A (caption: "the diagram shows consumer A receiving x"). `SequenceDiagram` has no `focus`, and a message `tone` is a protected prop under G2, so it cannot be declared | kit-drawn |
| 12 | `SystemVerilog3DVisualizer@584` | Array sandbox, queue scene (`initialScene="queue"`) | interactive | `src/components/curriculum/f2/SystemVerilog3DVisualizer.tsx`. The 3D view is a WebGL canvas (three.js cubes with literal colours); the 2D view and the controls are `ContainerStateView`, `ContainerControls` and `OpResultPanel`, imported from `DynamicStructureVisualizer.tsx` | The same queue as cubes and as text: run `insert(1, 5)` and `pop_back()` and see what `q` holds and which values changed index. | the row of `q`'s elements, cubes in 3D or the strip in 2D (prose: "draws the same queue as cubes"); after an operation the element it changed (a state) | new look already |
| 13 | `drawing@591` | Saved index vs ref across q.insert(1, 5) | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`), inside a `<details>` | After a middle insert a saved index names a different item, while a ref follows its element to its new index. | none named (the caption sets two things side by side in one row: what the saved index names now, and where the ref went) | old look |
| 14 | `QueueOperationLab@637` | Queue lab, bounded comparison (default opening) | interactive | `src/components/curriculum/f2/QueueOperationLab.tsx`, the comparison view. Draws its own picture in HTML; strips and diagnostic chips are `ElementStrip` and `DiagnosticChips` from `DynamicStructureVisualizer.tsx` | The same program on `int q[$]` and `int bq[$:N]`: the two diverge at the first write that lands past the bound, and which end loses an element depends on the write. | the first step where `q` and `bq` diverge (prose: "find the first step where the two diverge"; state: `aria-current="step"` and the tag `◆ first divergence`); it exists only after the reveal | old look |
| 15 | `drawing@641` | Full bounded queue: int q[$:3] | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | Whichever element ends up past index 3 after the write is discarded: the new item on `push_back`, the old last item on `push_front` or a middle `insert`. | the bound marker `$:3`, the one line all three rows share (description: "with a bound marker at index 3"; caption: "past index 3") | old look |
| 16 | `DynamicStructureVisualizer@750` | Container lab preset: reads, defaults, allocation (`initialPreset='access-semantics'`) | interactive | `src/components/curriculum/f2/DynamicStructureVisualizer.tsx`, `PresetLab` with `AccessSemanticsPanel`. Draws its own picture in HTML: `AssocStrip` before and after (kit `ValueChip` cells) | For one statement on a missing key: what value results, whether a warning is required, and whether an entry appears. | the After strip, where an entry appears or does not (prose: "then notice whether an entry appeared"); it exists only after the reveal | old look |
| 17 | `drawing@813` | 32-bit address space: sparse vs contiguous | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | An associative memory holds an entry only at the address that was written, where an array would allocate all 2^32 slots. | the one written entry, `'h1000: DEAD_BEEF` (caption: "Only written addresses allocate entries", "leaves mem.num() == 1"; description: "allocates an entry only at the written address 32'h1000") | old look |
| 18 | `ArrayMethodExplorer@911` | Array method explorer | interactive | `src/components/visuals/ArrayMethodExplorer.tsx`. Draws its own picture in HTML: a `data` strip and a `selected` strip of kit `ValueChip` cells | A method's return type and result width decide the answer: `sum()` wraps to the element type and `max()` returns a queue. | the result: the return type and the value (prose: "Commit to an answer for sum(), then sum() with (item > 20), then max()", and the list "What the explorer showed"); it exists only after the reveal | old look |
| 19 | `drawing@920` | What with (...) does to bit [7:0] a[$] | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | The same `with` clause is a filter for a locator, a sort key for an ordering method, and both the value and the width for a reduction. | none named (four numbered panels of equal standing, one per method family) | old look |
| 20 | `drawing@989` | Recap picture: three containers, three rules | hand-drawn | the lesson file (hand-drawn `<svg>`, the child of `<VisualRecap>`; the card is `src/components/visual-system/VisualRecap.tsx`, part of the kit) | One strip per container, each at its rule: copy then pad, discard past the bound, iterate in key order. | none named (three strips of equal standing; the card's title is "Three containers, three rules") | old look |
| 21 | `drawing@1058` | Dimension order, and $high against $right | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | Unpacked dimensions are numbered before packed ones, and on an associative array `$high` stops at the largest key while `$right` is the largest possible index. | none named (two numbered panels; the caption gives one sentence to each, "Top" and "Bottom") | old look |
| 22 | `ArraySelectExplorer@1098` | Array select explorer, query functions (`mode="query" preset="query-functions"`) | interactive | `src/components/visuals/ArraySelectExplorer.tsx`, `QueryMode` with `QueryLayout`. Draws its own picture in HTML (nested columns of chips); this mode draws no kit part (the kit's `BitStrip` is used by the other two modes only) | Pick an array and a dimension: six query functions describe that dimension and two describe the whole array. | the column of the chosen dimension (a state: the active column; prose: "pick an array and a dimension number") | new look already |
| 23 | `drawing@1135` | By value and by ref: zero_first(q) | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | By value the write lands in a copy that is thrown away; by ref it lands in the caller's queue. | none named (two halves of equal standing: by value, by ref) | old look |
| 24 | `DynamicStructureVisualizer@1209` | Container lab preset: delete while walking (`initialPreset='delete-walk'`) | interactive | `src/components/curriculum/f2/DynamicStructureVisualizer.tsx`, `PresetLab` with `DeleteWalkPanel`. Draws its own picture in HTML: `WalkStrip` (kit `ValueChip` cells), stepped with the kit's `PlaybackControls` | Three ways to delete the empty IDs while walking `exp_by_id`: `foreach` with a delete inside is undefined; the two-pass version and the `first()`/`next()` walk are defined. | the key that `id` is on in the `exp_by_id` strip, marked ▶ (a state; prose: "next(id) finds the smallest key greater than id, even if id itself was just deleted"); in the `foreach` strategy, the panel marked Undefined (a state; prose: "notice which one the lab marks undefined") | old look |
| 25 | `architecture@1238` | Control flow of add_expected, check_actual, and final | kit | diagram kit, `<ArchitectureDiagram>` (`BlockDiagram`) | The control flow of the three procedures: enqueue on a request; guard, pop, compare and delete on a response; flag leftover keys in `final`. | none named (the caption is about a flow through three procedures; four parts are already drawn in a state: two active, one ok, one error) | kit-drawn |
| 26 | `ScoreboardMatchingVisualizer@1362` | Expected-by-ID tracker walkthrough (`variant="plain-sv" traffic="f2b-lesson"`) | interactive | `src/components/visuals/ScoreboardMatchingVisualizer.tsx`, `PlainSvTracker` with `PerIdPanel`. Draws its own picture in HTML (key rows and chips). The kit's `BlockDiagram` is used only by the UVM variant, not by this one | Run `tb_top` one call at a time: a key appears on its first request, its queue empties from the front, and the key is deleted when the queue is empty. | the panel `Inside exp_by_id`: the keys and their queues (prose: "watch exp_by_id change") | old look |
| 27 | `drawing@1382` | exp_by_id after the requests and after the responses | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`), inside a `<details>` | The keys left in `exp_by_id` are exactly the IDs still waiting, because a key is deleted when its queue empties. | key 3's `C1`, still pending at the end (caption: "The keys left in exp_by_id are exactly the IDs still waiting for a response"; description: "key 3 still holds C1, pending at the end of the test") | old look |
| 28 | `drawing@1478` | Narrow traversal variable and narrow key type | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | A narrower integral type keeps only the low byte: the upper 24 bits are dropped, for a traversal variable and for a key alike. | none named (two strips of equal standing; the caption says to compare the dropped bits with the kept byte in both) | old look |
| 29 | `drawing@1831` | One-glance recall: dynamic structures | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | Six anchors to check yourself against after the quiz, one per rule of the lesson. | none named (six anchors of equal standing) | old look |
| 30 | `PacketSorterGame@1912` | Pick the container (`PacketSorterGame`) | interactive | `src/components/curriculum/f2/PacketSorterGame.tsx`, a thin wrapper over `src/components/visuals/ScenarioSorter.tsx` (deck `containers`). Draws its own picture in HTML: three option plates in a well. This deck has no anchor figure, stack or grid | Six testbench jobs, one container each: pick first, then every option explains itself. | none named before an answer (three options of equal standing); after an answer the states mark the pick and the best option | new look already |
| 31 | `ScoreboardMatchingVisualizer@2062` | Checker A against checker B (`compare={["in-order", "per-id"]}`) | interactive | `src/components/visuals/ScoreboardMatchingVisualizer.tsx`, `PlainSvTracker` with `InOrderPanel` beside `PerIdPanel`. Draws its own picture in HTML | The same traffic through one queue (checker A) and one queue per ID (checker B): only the per-ID checker accepts a legal overtake between IDs. | none named (two checker panels of equal standing, side by side; the prose asks the learner which one objects) | old look |

### Not visuals

- `<InterviewQuestionPlayground>` × 6 (lines 1611, 1622, 1633, 1644, 1655, 1666). Read `src/components/curriculum/interactives/InterviewQuestionPlayground.tsx`: a title, a question, option buttons and a feedback box. The only pictures are lucide UI icons. The gate lists each as "controls only" and skips it. It is embedded in 111 lessons, the six frozen ones among them, and is not edited.
- `<Quiz>` (line 1685). Read `src/components/ui/Quiz.tsx`: questions, answer buttons and feedback as text. It draws nothing.
- `<BeforeYouStart />` (line 88). Read `src/components/mdx/BeforeYouStart.tsx`: one line of text with links.
- `<NextLesson />` (line 2138). Read `src/components/mdx/NextLesson.tsx`: one line of text with links (a pager).
- The four `<Card>`s under "Choose the right structure" (lines 119 to 156). A grid of four text cards (a title and two paragraphs each). No drawing.
- The `<VisualRecap>` card itself (line 980). The card's rule, code, mistake and testbench text are words. Its picture is visual 20.
- Markdown tables, code blocks and `<details>` text (throughout). Text. None is drawn as a figure.
- The flashcards the lesson mentions (line 1679). Not in the lesson file: the page adds them after the article, outside what the gate inventories.

## What the protected colours give this lesson

The fifteen hand-drawn figures and the container interactives draw the same few parts. Today the hand-drawn figures use cyan for a kept element, violet for a key or a sorted cell, and amber for a bound, a null handle, an inserted item or a mapped cell. None of those is the meaning `docs/visual-learning/visual-language.md` gives the colour (rule 8). No caption or sentence in the lesson names a colour, so the colours are free to change; "hatched and dashed" (visual 4), "Dashed arrows" (visual 25) and "Dashed cells" (visual 8) are the appearance words that bind. The meanings that apply:

| Part | Row in visual-language.md | So |
| --- | --- | --- |
| An element that holds a value (`int`, `logic [7:0]`) | Multi-bit value: indigo | Indigo. The kit's `ValueChip` already draws it so in the interactives (it draws a 0 as slate and a 1 as cyan, which is the kit's rule for a bit). |
| An x element | Unknown X: rose, diagonal hatch | Rose hatch. A dashed outline as well where a caption says dashed. |
| The element this step wrote | Value just changed: cyan ring, ▲ | Only as a state in an interactive. |
| Discarded, lost, outdated, deleted | Mismatch: rose, ✕ | Rose, with the ✕ or the strike the figure already has. |
| A ✓ line | Match: emerald, ✓ | Emerald text at most. |
| An item waiting in `exp_by_id` | Expected: teal, dashed, EXP | As the tracker interactive draws it (`comparisonStyles.expected`). |
| A bound marker, a key, a null handle, an inserted item, a sorted or mapped cell, a kept byte | none | Neutral, told apart by label, shape or position. The one focal mark of a hand-drawn figure may take the tier colour if it carries its own label (DESIGN.md section 14, rule 1). |

The container job (HTML) and the lesson-figures jobs (SVG) draw these parts at the same time, so they should agree on this table. What it leaves open (the shape of a cell, of the bound marker, of a discarded slot) is settled by the first lesson-figures job and passed on through the lead.

## Caption contracts

Rule 4. Every sentence of the caption, the description and the nearby prose that describes the drawing, copied from the lesson file by line. These hand-drawn figures have no `<title>` and no `<desc>`: the svg's `aria-label` is the description, and the heading inside the drawing is its first `<text>`. "Holds today" names what in the present drawing makes the sentences true. "After the redraw" is filled in by the job that draws the visual.

### 1 · Tray, conveyor, filing cabinet · line 20

Gate id `drawing@20`. Kind: hand-drawn. Look now: old look.

Line 18, prose:

> - **The Analogy:** A dynamic array is a tray of numbered slots that you swap for a new tray (`new[N]`) instead of stretching it. A queue is a conveyor belt, optionally with an end stop. An associative array is a filing cabinet with a drawer only for each label you have used, kept in label order. *Where it breaks:* the end stop holds nothing back. Whatever does not fit falls off, and after `push_front` the item that falls off is the old last one, not the new one. The cabinet files by character code, so `"Zed"` comes before `"add"`, and class-handle labels have no meaningful order at all.

Line 21, description (the svg's aria-label):

> Three stacked panels for the tray, conveyor and filing-cabinet analogy. Panel 1, tray: int a[] = '{1, 2, 3}; a = new[4] leaves 0, 0, 0, 0 with old contents gone, while a = new[4](a) leaves 1, 2, 3, 0, copied and padded. Panel 2, conveyor with an end stop $:2, int q[$:2] = '{1, 2, 3}: push_front(9) shifts 1, 2, 3 right so 9, 1, 2 stay and the old 3 falls off past $:2 with a warning. Panel 3, cabinet: drawers Zed, add, bus ordered by character code, not insertion order: 'Z' (90) sorts before 'a' (97).

Line 78, caption:

> Conceptual picture of the analogy: `new[N]` swaps in an empty tray while `new[N](a)` copies and pads (§7.5.1); the `$:2` conveyor stop discards overflow instead of blocking (§7.10.5); and the cabinet sorts strings by character code (not insertion order) and class handles in an arbitrary order (§7.8.2, §7.8.3). The lab below runs the real rules.

Text in the drawing, in source order (34 strings; G2 compares the list, so the strings and their order stay):

> `Tray, conveyor, filing cabinet` `1. Tray · int a[] = '{1, 2, 3}` `a=new[4]` `0` `0` `0` `0` `✕ contents gone` `a=new[4](a)` `1` `2` `3` `0` `✓ copied, padded` `2. Conveyor with stop · int q[$:2] = '{1, 2, 3}` `at stop $:2` `1` `2` `3` `$:2` `full (indices 0..2)` `push_front(9)` `9` `1` `2` `3` `✕ old 3 drops` `▲ overflow falls off with a warning (§7.10.5)` `3. Filing cabinet · int aa[string]` `"Zed"` `"add"` `"bus"` `index order →` `▲ char-code order: 'Z' (90) < 'a' (97) (§7.8.2)`

Holds today:

- Three panels stacked top to bottom, split by two rules, headed `1. Tray`, `2. Conveyor with stop`, `3. Filing cabinet`.
- Tray: the `a=new[4]` row has four cells reading 0, 0, 0, 0 and `✕ contents gone`; the `a=new[4](a)` row has 1, 2, 3 then a 0 and `✓ copied, padded`. The four `new[4]` cells and the pad cell are drawn alike; the three copied cells are drawn differently.
- Conveyor: one vertical stop line runs through both rows, with `$:2` under it. Row `at stop $:2`: 1, 2, 3 left of the line and `full (indices 0..2)`. Row `push_front(9)`: 9, 1, 2 left of the line, the old 3 right of it, struck through, with `✕ old 3 drops`.
- Cabinet: three drawers `"Zed"`, `"add"`, `"bus"` left to right, then `index order →`.
- "an empty tray" (caption): no cell of the `new[4]` row shows an old value.

Note. The figure scan warns that the caption uses the word "empty": the `new[4]` row must keep reading as a tray without the old contents.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "A dynamic array is a tray of numbered slots that you swap for a new tray (`new[N]`) instead of stretching it." (prose, line 18) | Each statement row has its own tray well with four slots; the two trays are separate objects. |
| "A queue is a conveyor belt, optionally with an end stop." (prose) | Panel 2: the cells stand on a belt band with a roller at each end; the post at the belt end is the stop. |
| "An associative array is a filing cabinet with a drawer only for each label you have used, kept in label order." (prose) | Panel 3: a cabinet well holding exactly three drawer fronts, `"Zed"`, `"add"`, `"bus"`, left to right, then `index order →`. |
| "the end stop holds nothing back. Whatever does not fit falls off, and after `push_front` the item that falls off is the old last one" (prose) | Row `push_front(9)`: `9, 1, 2` before the post; the old `3` past it, below the belt line, rose, struck through, `✕ old 3 drops`. |
| "Three stacked panels" (description) | Three panel wells, top to bottom, in both compositions. |
| "a = new[4] leaves 0, 0, 0, 0 with old contents gone, while a = new[4](a) leaves 1, 2, 3, 0, copied and padded" (description) | The two tray rows with those values and notes. |
| "Panel 2, conveyor with an end stop $:2 … push_front(9) shifts 1, 2, 3 right so 9, 1, 2 stay and the old 3 falls off past $:2 with a warning" (description) | One post through both belt rows with `$:2` under its foot; row 2 holds `9, 1, 2` before it and the `3` past it; `▲ overflow falls off with a warning (§7.10.5)` in the panel. |
| "Panel 3, cabinet: drawers Zed, add, bus ordered by character code, not insertion order: 'Z' (90) sorts before 'a' (97)" (description) | Drawer order and the `▲ char-code order` note beside the cabinet (column) or under it (phone). |
| "`new[N]` swaps in an empty tray while `new[N](a)` copies and pads" (caption) | The `new[4]` tray: four neutral default cells, no cell shows an old value. The `new[4](a)` tray: three indigo cells (carried over) and the pad drawn like the `new[4]` cells. |
| "the `$:2` conveyor stop discards overflow instead of blocking" (caption) | The post with `$:2`; nothing waits before it; the discarded `3` lies past it. |
| "the cabinet sorts strings by character code (not insertion order) and class handles in an arbitrary order" (caption) | Drawer order `"Zed"`, `"add"`, `"bus"`. Class handles are not drawn, as before. |
| Report, "Holds today": the `new[4]` cells and the pad drawn alike, the copied cells differently | Neutral glass (defaults) against indigo (copied values). |
| Report, "Holds today": one stop line through both rows, `$:2` under it | The post runs from above row 1's cells to below row 2's belt. |

Status: done, attempts: 1 (PASS — every required gate passed). Job `lesson-figures-1`; gate id when it last ran: `drawing@20`.

### 2 · Which container? Three questions, asked in order · line 159

Gate id `architecture@159`. Kind: kit. Look now: kit-drawn.

Line 158, prose:

> Ask three questions, in this order. The first yes picks the container.

Line 162, caption:

> Start at the top; the first yes picks the container. A FIFO of fixed depth answers no to the first question, because its slots are not all in use, and lands on the queue: give it a bound. When a job has two parts, combine containers: an associative array of queues finds an ID by key and keeps arrival order inside each ID.

Holds today:

- The three questions sit in the left column, top to bottom; each `yes` arrow goes right to a container and each `no` arrow goes down.
- The queue node's second line reads `stim_q [$]; fixed depth: add [$:N]`, which is the caption's "give it a bound".
- Every arrow is dashed (style `causal`) and labelled yes or no; `legend={false}`, so there is no key.

Note. No node takes a role: the seven nodes are questions and kinds of container, which are concepts, not components (DESIGN.md section 13, decision procedure, step 1).

After the redraw: no job drew this visual (a kit figure; the job list says kit figures 2, 10, 11 and 25 need no job), and no fragment covers it. Status: pending.

### 3 · Container lab (opens on the dynamic array) · line 208

Gate id `DynamicStructureVisualizer@208`. Kind: interactive. Look now: old look.

Line 206, prose:

> Drive each structure with real operations. Every button is the exact statement it runs, and the strip shows the result. The cards above stated the rules; now apply them before the lab shows you. Commit to three predictions: what `new[6]` leaves in a `logic [7:0]` array that holds `'{0, 10, 20, 30}`, what a second `push_back(5)` does to `int q[$:3] = '{10, 20, 30}` once the first one has filled it, and in which order `first()` and `foreach` visit the keys `"beta"`, `"alpha"` and `"Gamma"`. The lab asks for your prediction before each of these.

Line 222, prose:

> - `arr = new[N]` is a fresh array. Every element restarts at its type's default from Table 6-7 (§6.8): `x` for 4-state `logic`, `0` for 2-state `int` (§7.5.1). Of the `new[]` forms, only `arr = new[N](arr)` keeps the old values. `push_back` on a dynamic array does not compile: it is a queue method.

Line 224, prose:

> - A bounded queue never blocks. A `push_back` past the bound behaves as if the item were written, and then the item is discarded with a required warning (§7.10.5).

Line 225, prose:

> - Associative arrays do not remember insertion order. `first()`, `next()` and `foreach` follow index order, and `"Gamma"` comes before `"alpha"` because uppercase letters have smaller character codes (§7.8.2). Switch the index type to `int` and the keys come back in signed numeric order: `-5, 3, 10` (§7.8.4).

Holds today:

- Opens on `Dynamic array`, `logic [7:0] (4-state)`, with `buffer` holding [0] 0, [1] 10, [2] 20, [3] 30 and the card title `Elements · size() = 4`.
- Each operation is a button whose label is the statement. "Predict before tricky operations" is on by default; the prose says the lab asks before each of its three predictions.
- `Queue` opens on `int q[$:3]` with 10, 20, 30, one dashed free position `[3]` and the `$:3` marker after it; a discarded item shows as `✕ discarded` with the value struck through.
- `Associative array` opens on `int scores[string]`, written as beta, alpha, Gamma; the strip is labelled as index order, ends with `index order →`, and puts ▶ before the entry that `key` is on.
- An x element is the kit chip's hatched X. A compile error is a ✕ chip, a required warning a ⚠ chip with a solid outline, an optional warning a ⚠ chip with a dashed outline.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Every button is the exact statement it runs, and the strip shows the result." (line 206) | `ContainerControls` (unchanged text); the strip in the `container-state` well, focal. |
| "The lab asks for your prediction before each of these." (line 206) | "Predict before tricky operations" on by default; `PredictionPrompt` (kit), unchanged. |
| "`arr = new[N]` is a fresh array. Every element restarts at its type's default …: `x` for 4-state `logic`, `0` for 2-state `int`" (line 222) | After `new[6]` on `logic [7:0]`: six rose hatched `x` cells (aria "unknown (X)"); on `int`, `0` cells in indigo. |
| "A `push_back` past the bound behaves as if the item were written, and then the item is discarded with a required warning" (line 224) | The strip keeps 4 cells before `$:3`; the rose `✕ discarded 5` chip; the `⚠ Warning (required):` chip with a solid outline. |
| "`first()`, `next()` and `foreach` follow index order, and `"Gamma"` comes before `"alpha"`" (line 225) | `AssocStrip` draws entries in index order (`"Gamma"`, `"alpha"`, `"beta"`) and ends with `index order →`; ▶ marks `key`. |
| Report, "Holds today": one dashed free position `[3]` and the `$:3` marker after it | Dashed `border-fig-generic` slot `[3]`, then the neutral end stop `$:3`. |
| Report, "Holds today": a compile error is a ✕ chip, a required warning a ⚠ chip with a solid outline, an optional warning a ⚠ chip with a dashed outline | `diagnosticStyle`: error rose ✕; warning solid; may-warn dashed. |

Status: done, G2 decision below, attempts: 2 (FAIL — 1 of 11 gates failed (G2: the region's accessible name, handoff item 2; every other gate PASS)). Job `containers`; gate id when it last ran: `DynamicStructureVisualizer@208`.

### 4 · Element strips for buffer[] and lens[] · line 288

Gate id `drawing@288`. Kind: hand-drawn. Look now: old look.

Line 275, prose:

> Predict: which lines print x, and what does the new[3] line print? Then open.

Line 289, description (the svg's aria-label):

> Trace of buffer[] and lens[] across new[], concatenation and delete(): six element strips mirroring the %p lines. new[4] + writes: 0, 10, 20, 30. new[6](buffer): 0, 10, 20, 30, x, x (padded with unknown x). new[2](buffer): 0, 10 (truncated). new[3]: x, x, x (fresh array, old data gone). lens = {lens, 5}: 3, 1, 4, 5 (assignment resized it). lens.delete(): empty frame, size 0.

Line 353, caption:

> Plain `new[3]` allocates three fresh 4-state slots (`x`, hatched and dashed) and discards the earlier contents; only `new[N](buffer)` copies first (§7.5.1), while whole-array assignment such as `lens = {lens, 5}` resizes the target to the source (§7.6).

Text in the drawing, in source order (32 strings; G2 compares the list, so the strings and their order stay):

> `Element strips for buffer[] and lens[] (§7.5, §7.6)` `new[4]+writes` `0` `10` `20` `30` `new[6](buffer)` `0` `10` `20` `30` `x` `x` `padded` `new[2](buffer)` `0` `10` `truncated` `new[3]` `x` `x` `x` `✕ fresh: old gone` `lens={lens,5}` `3` `1` `4` `5` `resized (§7.6)` `lens.delete()` `'{}` `size 0`

Holds today:

- Six rows, top to bottom, in the order of the `%p` lines above the figure: 4 cells (0, 10, 20, 30); 6 cells (0, 10, 20, 30, x, x) and `padded`; 2 cells (0, 10) and `truncated`; 3 cells (x, x, x) and `✕ fresh: old gone`; 4 cells (3, 1, 4, 5) and `resized (§7.6)`; an empty dashed frame holding `'{}` and `size 0`.
- "hatched and dashed" (caption): every x cell is filled with the diagonal hatch `f2b-dyn-hatch` and has a dashed outline (`strokeDasharray="3 2"`). No other cell is hatched.
- "empty frame" (description): the `lens.delete()` row is a hollow dashed frame, not a cell.

Note. The hatch pattern's id is in `<defs>`; a phone composition needs its own id (ending `-s`).

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Predict: which lines print x, and what does the new[3] line print? Then open." (summary, line 275) | The `new[3]` row is the one lit part: three x cells raised and glowing. |
| "six element strips mirroring the %p lines" (description) | Six rows top to bottom in the order of the `%p` block above the figure. |
| "new[4] + writes: 0, 10, 20, 30" (description) | Four indigo cells. |
| "new[6](buffer): 0, 10, 20, 30, x, x (padded with unknown x)" (description) | Four indigo cells, two x cells at rest, `padded`. |
| "new[2](buffer): 0, 10 (truncated)" (description) | Two indigo cells, `truncated`. |
| "new[3]: x, x, x (fresh array, old data gone)" (description) | Three focal x cells, `✕ fresh: old gone` in rose. |
| "lens = {lens, 5}: 3, 1, 4, 5 (assignment resized it)" (description) | Four indigo cells, `resized (§7.6)`. |
| "lens.delete(): empty frame, size 0" (description) | A hollow dashed frame holding `'{}`, then `size 0`. |
| "Plain `new[3]` allocates three fresh 4-state slots (`x`, hatched and dashed)" (caption) | Every x cell carries the rose hatch inside a dashed rose outline; no other cell is hatched. |
| "and discards the earlier contents" (caption) | The `new[3]` row holds no indigo cell. |
| "only `new[N](buffer)` copies first (§7.5.1)" (caption) | The `new[6](buffer)` and `new[2](buffer)` rows keep `0, 10, …` as indigo cells. |
| "whole-array assignment such as `lens = {lens, 5}` resizes the target to the source (§7.6)" (caption) | The `lens={lens,5}` strip has four cells. |

Status: done, attempts: 2 (PASS — every required gate passed). Job `lesson-figures-1`; gate id when it last ran: `drawing@288`.

### 5 · Ragged rows and class-handle slots · line 360

Gate id `drawing@360`. Kind: hand-drawn. Look now: old look.

Line 358, prose:

> Each unpacked dimension can be dynamic. In `int rows [][];` each row is sized on its own: `rows = new[3];` creates three empty rows, then `rows[0] = new[4];` sizes row 0 (§7.5.1). If the elements are class handles, `new[N]` creates N `null` handles, not N objects.

Line 361, description (the svg's aria-label):

> Ragged 2D dynamic array int rows[][]: rows = new[3] creates three empty, unsized subarrays; rows[0] = new[4] gives row 0 four 0 cells while rows 1 and 2 remain empty and unsized. Below, new[3] on a class-handle array allocates three null handles, with no objects.

Line 396, caption:

> Sizing the outer dimension leaves dynamic subarrays unsized until you size each row on its own (§7.5.1), and sizing an array of class handles allocates handles initialized to `null`, not objects.

Text in the drawing, in source order (20 strings; G2 compares the list, so the strings and their order stay):

> `Ragged rows and class-handle slots (§7.5.1)` `rows = new[3];` `rows[0] = new[4];` `rows[0]` `unsized` `0` `0` `0` `0` `rows[1]` `unsized` `empty, unsized` `rows[2]` `unsized` `empty, unsized` `pkt h[] = new[3];` `null` `null` `null` `3 handles, no objects`

Holds today:

- Left column, under `rows = new[3];`: three dashed hollow frames reading `unsized`, one per row `rows[0]`, `rows[1]`, `rows[2]`.
- Right column, under `rows[0] = new[4];`: row 0 has four cells reading 0; rows 1 and 2 are one dashed hollow frame each, reading `empty, unsized`.
- "Below" (description): under a rule, `pkt h[] = new[3];` with three dashed cells reading `null` and `3 handles, no objects`.

Note. The figure scan warns on "empty" in the prose, the description and the drawing's own text: an unsized row must stay a hollow frame with nothing in it. Do not give it a fill.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "`rows = new[3];` creates three empty rows, then `rows[0] = new[4];` sizes row 0 (§7.5.1)" (prose, line 358) | Left column: three hollow dashed frames; right column: row 0 is four cells. |
| "If the elements are class handles, `new[N]` creates N `null` handles, not N objects." (prose) | Three handle slots reading `null`, each stub ending in a bar; no object is drawn. |
| "rows = new[3] creates three empty, unsized subarrays" (description) | Three hollow frames with no fill, reading `unsized`. |
| "rows[0] = new[4] gives row 0 four 0 cells while rows 1 and 2 remain empty and unsized" (description) | Right column: four `0` cells in row 0; `empty, unsized` hollow frames in rows 1 and 2. |
| "Below, new[3] on a class-handle array allocates three null handles, with no objects." (description) | The handle well sits below the rows well; `3 handles, no objects` beside the slots. |
| "Sizing the outer dimension leaves dynamic subarrays unsized until you size each row on its own (§7.5.1)" (caption) | The two columns, before and after `rows[0] = new[4];`, with only row 0 changed. |
| "sizing an array of class handles allocates handles initialized to `null`, not objects" (caption) | The `null` slots. |
| Report note: an unsized row stays a hollow frame with nothing in it, no fill | All five unsized frames are `fill="none"` with a dashed outline and no shadow. |

Status: done, attempts: 2 (PASS — every required gate passed). Job `lesson-figures-1`; gate id when it last ran: `drawing@360`.

### 6 · Queue anatomy: two constant-time ends · line 412

Gate id `drawing@412`. Kind: hand-drawn. Look now: old look.

Line 410, prose:

> A **queue** is a variable-size unpacked array with constant-time insertion and removal at either end and constant-time access to every element (§7.10). Index `0` is the front and `$` stands for the last index. A queue declared without an initial value starts empty, and `{}` is the empty queue.

Line 413, description (the svg's aria-label):

> Queue anatomy strip with four elements a, b, c, d at indices 0, 1, 2 and $. Left end is the front (index 0): push_front and pop_front, constant time. Right end is the back (index $): push_back and pop_back, constant time. Middle insert(i) moves the tail and carries no constant-time promise.

Line 444, caption:

> Index `0` is the front and `$` is the last index. End operations and indexed element access are constant-time; middle `insert(i)` and `delete(i)` move the tail and carry no constant-time promise (§7.10).

Text in the drawing, in source order (18 strings; G2 compares the list, so the strings and their order stay):

> `Queue anatomy: two constant-time ends (§7.10)` `front (0)` `push_front` `pop_front` `✓ O(1)` `a` `0` `b` `1` `c` `2` `d` `$ (3)` `back ($)` `push_back` `pop_back` `✓ O(1)` `middle insert(i) / delete(i): shifts tail`

Holds today:

- Four cells a, b, c, d left to right, with 0, 1, 2 and `$ (3)` under them.
- Left of the strip: `front (0)`, `push_front`, `pop_front`, `✓ O(1)`. Right of it: `back ($)`, `push_back`, `pop_back`, `✓ O(1)`.
- Under the middle of the strip (between b and c) a short dashed tick, and under it `middle insert(i) / delete(i): shifts tail`.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Index `0` is the front and `$` stands for the last index." (prose, line 410; caption) | `front (0)` stands at the left end, `back ($)` at the right; the indices `0`, `1`, `2`, `$ (3)` sit under the cells. |
| "constant-time insertion and removal at either end" (prose) | An in-arrow and an out-arrow at each end, each next to its method name, and `✓ O(1)` under each end block. |
| "four elements a, b, c, d at indices 0, 1, 2 and $" (description) | Four cells `a` to `d`, indices under them. |
| "Left end is the front (index 0): push_front and pop_front, constant time. Right end is the back (index $): push_back and pop_back, constant time." (description) | The two mirrored end blocks with their arrows and `✓ O(1)`. |
| "Middle insert(i) moves the tail and carries no constant-time promise." (description) | The dashed tick between `b` and `c` and `middle insert(i) / delete(i): shifts tail`, in neutral, with no ✓. |
| "End operations and indexed element access are constant-time; middle `insert(i)` and `delete(i)` move the tail and carry no constant-time promise (§7.10)." (caption) | Same as the two rows above. |
| Report, "Holds today": front left, back right, the tick under the middle | Kept. |

Status: done, attempts: 2 (PASS — every required gate passed). Job `lesson-figures-1`; gate id when it last ran: `drawing@412`.

### 7 · Queue lab, four calls in a row (`initialScenario='mixed'`) · line 457

Gate id `QueueOperationLab@457`. Kind: interactive. Look now: old look.

Line 455, prose:

> Put the table to work on a whole sequence. The lab below starts from `int q[$] = '{1, 2, 3};` and runs four of these calls in a row. Commit to the final contents of `q` and to what `pop_back()` returned, then step through the calls and watch which items change index at each one.

Holds today:

- Before the reveal: the program (`int q[$] = '{1, 2, 3};`, `int v;`, four calls) and one prediction about the final `q` and the value `pop_back()` returned. No drawing yet.
- After the reveal: step controls, the `q` strip for the step with ▲ on the cells it wrote, the returned value, a list `Index shifts` (`value: [from] → [to]`) or "No surviving item changed index.", and the Why sentence.

Note. The first state with a drawing is the state after the reveal; the gate's pixel floor is read there (CODEX-TASK-2 section 7.2, item 3).

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "starts from `int q[$] = '{1, 2, 3};` and runs four of these calls in a row" (line 455) | `Program` code trace (kit), unchanged. |
| "Commit to the final contents of `q` and to what `pop_back()` returned" (line 455) | `PredictionPrompt` (kit), unchanged. |
| "step through the calls and watch which items change index at each one" (line 455) | `PlaybackControls` (kit); the step well: the `q` strip (focal) with ▲ on the written cell, and the `Index shifts` list `value: [from] → [to]`, or "No surviving item changed index." |

Status: done, attempts: 2 (PASS — every required gate passed). Job `containers`; gate id when it last ran: `QueueOperationLab@457`.

### 8 · Container lab preset: queue slices and writes (`initialPreset='slices'`) · line 488

Gate id `DynamicStructureVisualizer@488`. Kind: interactive. Look now: old look.

Line 486, prose:

> Once you have checked your eight answers, try bounds of your own on the same `'{10, 20, 30, 40}`. Drag the `a` and `b` handles, or type an index, and predict the slice before the lab shows it; in write mode, predict whether `q[i] = v` updates an item, appends or is ignored. Notice which handle positions give the empty queue.

Holds today:

- The track card reads `q = '{10, 20, 30, 40} · $ = 3`; handles `a` and `b` (slice mode) or `i` (write mode) sit above a row of index columns, each with its index under it.
- Columns inside 0..$ are solid cells with their value; columns outside are dashed, reading `·`, and index 4 reads `$+1`. The component's own sentence under the track says "Dashed cells lie outside 0..$.": those cells must stay dashed.
- Fields `a` and `b` (or `i` and `v`) take a typed index; a group of example buttons (`Lesson examples`) sets them.

Note. `initialKind='queue'` has no effect here: a valid `initialPreset` opens the preset lab. The track has fewer, wider columns on a phone (`useTrackRange`), so 390 is a different view from 768 and up.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Drag the `a` and `b` handles, or type an index, and predict the slice" (line 486) | `TrackHandle` sliders (drag, arrow keys) and the `a`/`b` fields, unchanged; the handles are the focal part. |
| "in write mode, predict whether `q[i] = v` updates an item, appends or is ignored" (line 486) | Write mode shows the `i` handle; the result strip after the reveal shows `q` with ▲ on the written cell. |
| "Notice which handle positions give the empty queue." (line 486) | The `s` strip after the reveal reads `empty · size() = 0`. |
| "Dashed cells lie outside 0..$." (the component's own sentence under the track) | Cells outside `0..$` are `border-dashed`, empty of values (`·`, `$+1`); cells inside are solid indigo. |
| Report, "Holds today": index 4 reads `$+1` | Unchanged text, now in the secondary colour. |

Status: done, G2 decision below, attempts: 2 (FAIL — 1 of 11 gates failed (G2 as above)). Job `containers`; gate id when it last ran: `DynamicStructureVisualizer@488`.

### 9 · Same value, different references · line 503

Gate id `drawing@503`. Kind: hand-drawn. Look now: old look.

Line 501, prose:

> The value is the same; the side effect is not. The methods leave references to the surviving items valid, but any assignment to the whole queue outdates every reference to its old elements (§7.10.3). That matters only when a task holds an element by `ref`, and then it matters a lot.

Line 504, description (the svg's aria-label):

> Same value, different references. Starting from int q[$] = '{10, 20, 30} with a task holding a ref to element 20: q.push_back(6) gives '{10, 20, 30, 6} and the ref to 20 stays valid. q = {q, 6} gives the same queue value '{10, 20, 30, 6}, but the ref now points at an outdated ghost 20 outside q, so writes through it no longer reach q.

Line 535, caption:

> Both statements leave `q` holding `'{10, 20, 30, 6}`. The method mutates `q` in place and preserves references to surviving items; whole-queue assignment replaces the queue and outdates every old reference, so writes through an old `ref` no longer reach `q` (§7.10.3, §7.10.4, §13.5.2).

Text in the drawing, in source order (15 strings; G2 compares the list, so the strings and their order stay):

> `Same value, different references (§7.10.3)` `q.push_back(6);` `10` `20` `30` `6` `ref to 20: ✓ still valid (§7.10.3)` `q = {q, 6};` `10` `20` `30` `6` `20` `old 20` `✕ ref to old 20 is outdated (§7.10.3, §13.5.2)`

Holds today:

- Two rows split by a rule, `q.push_back(6);` above `q = {q, 6};`. Each row has the same four cells: 10, 20, 30, 6 ("Both statements leave q holding '{10, 20, 30, 6}").
- Top row: the 20 cell has the heavier outline, and a short line from under it leads to `ref to 20: ✓ still valid (§7.10.3)`.
- Bottom row: the four cells are drawn alike. To the right, apart from the strip ("outside q"), a dashed cell reads 20 with `old 20` beside it; a short line from under it leads to `✕ ref to old 20 is outdated (§7.10.3, §13.5.2)`.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "The value is the same; the side effect is not." (prose, line 501) | Both rows hold the same four cells, `10, 20, 30, 6`. Only the ref differs. |
| "The methods leave references to the surviving items valid, but any assignment to the whole queue outdates every reference to its old elements" (prose) | Row 1: the pin stays on the `20` inside `q`. Row 2: the pin is on the ghost outside `q`. |
| "Starting from int q[$] = '{10, 20, 30} with a task holding a ref to element 20" (description) | The pin on `20` in each row. The task is not drawn, as before. |
| "q.push_back(6) gives '{10, 20, 30, 6} and the ref to 20 stays valid." (description) | Row 1: four cells; `ref to 20: ✓ still valid (§7.10.3)` in emerald at the end of the pin. |
| "q = {q, 6} gives the same queue value '{10, 20, 30, 6}" (description) | Row 2: the same four cells in `q`'s well. |
| "but the ref now points at an outdated ghost 20 outside q, so writes through it no longer reach q" (description) | The dashed rose `20` stands outside `q`'s well, with the rose pin on it and the `✕ ref to old 20 is outdated` note. |
| "Both statements leave `q` holding `'{10, 20, 30, 6}`." (caption) | The two strips. |
| "The method mutates `q` in place and preserves references to surviving items" (caption) | Row 1's pin lands inside `q`. |
| "whole-queue assignment replaces the queue and outdates every old reference, so writes through an old `ref` no longer reach `q`" (caption) | Row 2's pin lands on the ghost, apart from `q`, and is the focal part. |
| Report, "Holds today": a dashed cell `20` with `old 20` beside it, to the right and apart from the strip | Kept. |

Status: done, attempts: 2 (one fix after looking, then one gate run) (PASS — every required gate passed). Job `lesson-figures-2`; gate id when it last ran: `drawing@503`.

### 10 · Two consumers, one queue: wait and pop are two steps · line 542

Gate id `sequence@542`. Kind: kit. Look now: kit-drawn.

Line 540, prose:

> The wait and the `pop_front()` are still two separate steps. With two consumers on one queue, anything that runs between those steps (a consumer that waits for a clock edge first, or the simulator switching to the other consumer between the two statements, which the LRM permits, §4.7) lets both see the same single item, and the second `pop_front()` then returns the missing-element value. A mailbox's `get()` waits and removes in one call, so each message goes to exactly one `get()` (§15.4.5, [I-SV-5](/curriculum/T2_Intermediate/I-SV-5_Synchronization_and_IPC/index)).

Line 544, caption:

> One legal interleaving (§4.7), not the only one; the other common cause is a consumer waiting for a clock edge between wait and pop_front(). Both consumers see size() > 0 for the single item x pushed by the producer, and the second pop_front() returns the missing-element value.

Holds today:

- Three lifelines left to right: `q`, `consumer A`, `consumer B`.
- A note across A and B (both blocked in wait); a note on `q` (`producer: push_back(x)`): one item, x.
- A asks `size() > 0: yes`, then the divider `Scheduler choice: A suspends here (§4.7)`, then B asks `size() > 0: yes`: both see the item.
- A's `pop_front()` returns `x`; B's `pop_front()`, the second, and its return `missing value` are in the error tone.

Note. No participant takes a role. The lesson calls them "two threads" and "two consumers"; it does not place them on the design or the testbench side in its own words, and colouring `q` alone would say it differs from the consumers (DESIGN.md section 13, "Assigning roles in lessons").

After the redraw: no job drew this visual (a kit figure; the job list says kit figures 2, 10, 11 and 25 need no job), and no fragment covers it. Status: pending.

### 11 · A mailbox: get() waits and removes in one call · line 564

Gate id `sequence@564`. Kind: kit. Look now: kit-drawn.

Line 540, prose:

> The wait and the `pop_front()` are still two separate steps. With two consumers on one queue, anything that runs between those steps (a consumer that waits for a clock edge first, or the simulator switching to the other consumer between the two statements, which the LRM permits, §4.7) lets both see the same single item, and the second `pop_front()` then returns the missing-element value. A mailbox's `get()` waits and removes in one call, so each message goes to exactly one `get()` (§15.4.5, [I-SV-5](/curriculum/T2_Intermediate/I-SV-5_Synchronization_and_IPC/index)).

Line 566, caption:

> Each message goes to exactly one get() (§15.4.5); the diagram shows consumer A receiving x after the producer calls put(x), while consumer B stays blocked.

Holds today:

- Three lifelines left to right: `mailbox`, `consumer A`, `consumer B`.
- A and B each call `get(v): blocks`; a note on the mailbox (`producer: put(x)`); one return, to A, `x, removed`; a note across to B, `B stays blocked`.

Note. No participant takes a role, for the reason given for the figure above.

After the redraw: no job drew this visual (a kit figure; the job list says kit figures 2, 10, 11 and 25 need no job), and no fragment covers it. Status: pending.

### 12 · Array sandbox, queue scene (`initialScene="queue"`) · line 584

Gate id `SystemVerilog3DVisualizer@584`. Kind: interactive. Look now: new look already.

Line 582, prose:

> The array sandbox below draws the same queue as cubes; the 2D view shows the identical state as text. It opens on `int q[$] = '{10, 20, 30}`. Predict first: after `q.insert(1, 5)` and then `v = q.pop_back()`, what does `q` hold, what is `v`, and which values changed index? Then press those two buttons.

Line 589, prose:

> `q` is `'{10, 5, 20}` and `v` is `30`. The insert moved `20` and `30` up one index. An index you saved before the insert now points at a different item, while a `ref` to the element `20` stays valid (§7.10.3). Moving the tail is also why a middle `insert()` on a long queue typically costs time proportional to the items behind it: the LRM promises constant time only at the ends (§7.10).

Holds today:

- Opens on `Queue` with 10, 20, 30; the right column shows `int q[$];`, the index and value fields (1 and 5), the operation buttons and an empty result card.
- 3D: one cube per element in a row, each labelled `[i] value`; the cube an operation changed uses the highlight material. 2D: the `q` strip of kit chips, ▲ on what changed.
- "the 2D view shows the identical state as text": both views read the same container state.

Note. New look already at the frame only: `fig-panel` on the frame and `fig-stage` on the viewport came with Core Data Types (commit `815e425e`). The queue scene itself was not restyled: the cubes use literal three.js colours and the 2D view is the old-look strip.

Note. In the capture run WebGL was unavailable ("3D needs WebGL, which is unavailable here"), so the before crop and the gate see the 2D view only.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "The array sandbox below draws the same queue as cubes; the 2D view shows the identical state as text." (line 582) | Both views read `containers.queue`; 3D one cube per element labelled `[i] value`, 2D the strip. |
| "It opens on `int q[$] = '{10, 20, 30}`." (line 582) | Three cubes / three cells `[0] 10`, `[1] 20`, `[2] 30`. |
| "after `q.insert(1, 5)` and then `v = q.pop_back()`, what does `q` hold, what is `v`, and which values changed index?" (line 582) | After `insert(1, 5)`: four cubes, `[1] 5` cyan and lifted (2D: ▲); after `pop_back()`, `v = 30` in the result panel. Which values moved is read from the labels (`[2] 20` was `[1] 20`), as before: the model marks only the written element. |

Status: done, attempts: 4 (PASS — every required gate passed). Job `containers`; gate id when it last ran: `SystemVerilog3DVisualizer@584`.

### 13 · Saved index vs ref across q.insert(1, 5) · line 591

Gate id `drawing@591`. Kind: hand-drawn. Look now: old look.

Line 589, prose:

> `q` is `'{10, 5, 20}` and `v` is `30`. The insert moved `20` and `30` up one index. An index you saved before the insert now points at a different item, while a `ref` to the element `20` stays valid (§7.10.3). Moving the tail is also why a middle `insert()` on a long queue typically costs time proportional to the items behind it: the LRM promises constant time only at the ends (§7.10).

Line 592, description (the svg's aria-label):

> Before and after q.insert(1, 5) on '{10, 20, 30}. Before: indices 0, 1, 2 hold 10, 20, 30; saved index 1 and a ref both point at 20. After: indices 0, 1, 2, 3 hold 10, 5, 20, 30. Saved index 1 now names 5 (a different item), while the ref to element 20 follows it to index 2 and stays valid.

Line 624, caption:

> A middle `insert()` shifts every later element up one index: a saved integer index now names the newly inserted item, while a `ref` follows its element to its new index (§7.10.3). Moving the tail typically costs time proportional to the items behind it; constant time is promised only at the ends (§7.10).

Text in the drawing, in source order (20 strings; G2 compares the list, so the strings and their order stay):

> `Saved index vs ref across q.insert(1, 5) (§7.10.3)` `Before q.insert(1, 5): '{10, 20, 30}` `10` `0` `20` `1` `30` `2` `saved idx 1 → 20; ref → 20` `After q.insert(1, 5): '{10, 5, 20, 30}` `10` `0` `5` `1` `20` `2` `30` `3` `✕ saved idx 1 now names 5 (shifted)` `✓ ref to 20 follows it to index 2 (§7.10.3)`

Holds today:

- The Before row sits above the After row, split by a rule; every cell has its index number under it.
- Before: 10, 20, 30 at 0, 1, 2; the 20 cell has the heavier outline; beside the row, `saved idx 1 → 20; ref → 20`.
- After: 10, 5, 20, 30 at 0, 1, 2, 3; the 5 at index 1 is drawn differently from the others and heavier; the 20, now at index 2, keeps the heavier outline.
- Two lines under the After row: `✕ saved idx 1 now names 5 (shifted)` and `✓ ref to 20 follows it to index 2 (§7.10.3)`.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "`q` is `'{10, 5, 20}` and `v` is `30`." (prose, line 589) | Not drawn here (the pop is not in this figure), as before. |
| "The insert moved `20` and `30` up one index." (prose) | Before: `20` at 1, `30` at 2. After: `20` at 2, `30` at 3. The indices are printed under every cell. |
| "An index you saved before the insert now points at a different item, while a `ref` to the element `20` stays valid" (prose) | The dashed line from index `1` lands on `5`. The solid ref curve lands on `20`. |
| "Before: indices 0, 1, 2 hold 10, 20, 30; saved index 1 and a ref both point at 20." (description) | The Before strip. Both connectors start at Before's `20`: the dashed one under its index `1`, the ref from the pin on its edge. `saved idx 1 → 20; ref → 20`. |
| "After: indices 0, 1, 2, 3 hold 10, 5, 20, 30." (description) | The After strip and its indices. |
| "Saved index 1 now names 5 (a different item), while the ref to element 20 follows it to index 2 and stays valid." (description) | The dashed line ends on `5`, and the ref curve ends on `20` at index 2. The notes `✕ saved idx 1 now names 5 (shifted)` and `✓ ref to 20 follows it to index 2 (§7.10.3)`. |
| "A middle `insert()` shifts every later element up one index" (caption) | `20` and `30` sit one column to the right in After. |
| "a saved integer index now names the newly inserted item" (caption) | The dashed line ends on the `5`, which carries the "just written" ring. |
| "while a `ref` follows its element to its new index" (caption) | The curve from `20` to `20`. |
| Report, "Holds today": the `5` at index 1 is drawn differently from the others; the `20` is marked in both rows | The `5` has the cyan ring. The `20` is marked by the ref pin in Before and by the ref's arrowhead in After (it is no longer a heavier outline, which would read as focal). |

Status: done, attempts: 2 (one fix after looking, then one gate run) (PASS — every required gate passed). Job `lesson-figures-2`; gate id when it last ran: `drawing@591`.

### 14 · Queue lab, bounded comparison (default opening) · line 637

Gate id `QueueOperationLab@637`. Kind: interactive. Look now: old look.

Line 635, prose:

> The same program runs on `int q[$]` and on `int bq[$:N]`. Predict what the bounded queue keeps, then find the first step where the two diverge. Pay attention to which end loses an element.

Line 639, prose:

> The rule (§7.10.5): every write to a bounded queue first behaves as if the queue were unbounded; then every element beyond index N is discarded and a warning is issued. So `push_back` on a full queue loses the **new** item, but `push_front` and a middle `insert()` lose the **old last** item. Nothing blocks, and the bound counts indices: `[$:3]` holds four items. Assigning a longer array to a bounded queue follows the same rule: the excess is ignored with a warning (§7.10.5, §10.10).

Holds today:

- Before the reveal: Scenario and Bound controls, the program for both queues, the hints and one prediction about what `bq` holds. No drawing yet.
- After the reveal: two final cards (`int q[$]`, and `int bq[$:N]` with its warning count), then one block per step with the `q` strip, the `bq` strip with its `$:N` marker, a `✕ discarded` chip holding the lost value, the warning chip and the reason.
- "which end loses an element": the lost value is named in the discarded chip of the step that lost it.

Note. Opens on `Urgent push_front` with `[$:3]`. The first state with a drawing is the state after the reveal.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "The same program runs on `int q[$]` and on `int bq[$:N]`." (line 635) | Two final wells, `Final · int q[$]` and `Final · int bq[$:N] · n warnings`; each step shows a `q` and a `bq` strip. |
| "Predict what the bounded queue keeps, then find the first step where the two diverge." (line 635) | The focal step with the cyan cursor and `◆ first divergence`. |
| "Pay attention to which end loses an element." (line 635) | The `bq` strip of the step that lost it: `✕ discarded 4` (the old last item) for `push_front(9)`; the new item for `push_back`. |
| "`[$:3]` holds four items" (line 639) | Four cells (or free slots) before the `$:3` stop. |

Status: done, attempts: 2 (PASS — every required gate passed). Job `containers`; gate id when it last ran: `QueueOperationLab@637`.

### 15 · Full bounded queue: int q[$:3] · line 641

Gate id `drawing@641`. Kind: hand-drawn. Look now: old look.

Line 639, prose:

> The rule (§7.10.5): every write to a bounded queue first behaves as if the queue were unbounded; then every element beyond index N is discarded and a warning is issued. So `push_back` on a full queue loses the **new** item, but `push_front` and a middle `insert()` lose the **old last** item. Nothing blocks, and the bound counts indices: `[$:3]` holds four items. Assigning a longer array to a bounded queue follows the same rule: the excess is ignored with a warning (§7.10.5, §10.10).

Line 642, description (the svg's aria-label):

> Three writes on a full bounded queue int q[$:3] = '{1, 2, 3, 4} with a bound marker at index 3. push_back(9) keeps 1, 2, 3, 4 and discards 9 past the bound (new item lost). push_front(9) keeps 9, 1, 2, 3 and discards 4 past the bound (old last item lost). insert(1, 9) keeps 1, 9, 2, 3 and discards 4 past the bound (old last item lost). Nothing blocks; one warning per write that discards.

Line 688, caption:

> Static recap of the bounded-queue rule: whichever element ends up past index `3` after the write (the new item on `push_back`, the old last item on `push_front` or middle `insert`) is discarded with a required warning (§7.10.5).

Text in the drawing, in source order (24 strings; G2 compares the list, so the strings and their order stay):

> `Full bounded queue: int q[$:3] = '{1, 2, 3, 4}` `push_back(9)` `1` `2` `3` `4` `9` `✕ new item lost` `push_front(9)` `9` `1` `2` `3` `4` `✕ old last lost` `insert(1, 9)` `1` `9` `2` `3` `4` `✕ old last lost` `$:3` `Never blocks; warns on each discard (§7.10.5)`

Holds today:

- Three rows, top to bottom: `push_back(9)`, `push_front(9)`, `insert(1, 9)`.
- One vertical line runs through all three rows after the fourth cell, with `$:3` under it. In each row four kept cells sit left of it and one discarded cell right of it ("past the bound"), its value struck through.
- Kept: 1, 2, 3, 4; then 9, 1, 2, 3; then 1, 9, 2, 3. Discarded: 9, 4, 4. Labels: `✕ new item lost`, `✕ old last lost`, `✕ old last lost`.
- The 9 that was written is drawn differently from the other kept cells in rows 2 and 3.
- Last line: `Never blocks; warns on each discard (§7.10.5)`.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "every write to a bounded queue first behaves as if the queue were unbounded; then every element beyond index N is discarded and a warning is issued" (prose, line 639) | Each row: four cells before the post, one rose cell past it. `Never blocks; warns on each discard (§7.10.5)`. |
| "So `push_back` on a full queue loses the **new** item, but `push_front` and a middle `insert()` lose the **old last** item." (prose) | Row 1 discards `9` (`✕ new item lost`). Rows 2 and 3 discard `4` (`✕ old last lost`). |
| "Nothing blocks, and the bound counts indices: `[$:3]` holds four items." (prose) | Four kept cells left of the post in every row. Nothing waits before it. |
| "with a bound marker at index 3" (description) | The post, labelled `$:3`, stands right after the fourth cell (index 3) in all three rows. |
| "push_back(9) keeps 1, 2, 3, 4 and discards 9 past the bound (new item lost)" (description) | Row 1. |
| "push_front(9) keeps 9, 1, 2, 3 and discards 4 past the bound (old last item lost)" (description) | Row 2. The `9` at index 0 has the ring. |
| "insert(1, 9) keeps 1, 9, 2, 3 and discards 4 past the bound (old last item lost)" (description) | Row 3. The `9` at index 1 has the ring. |
| "Nothing blocks; one warning per write that discards." (description) | The last line, and one discarded cell per row. |
| "whichever element ends up past index `3` after the write … is discarded with a required warning" (caption) | The rose cells lie past the post, struck through. The strike on each `4` is its own rose bar drawn above the 4's crossbar (review round 1): `text-decoration` fell on the crossbar and did not show. The bar is `fig-solid`, so forced colours draw it in CanvasText (closing round). |
| Report, "Holds today": one vertical line through all three rows after the fourth cell, `$:3` under it; discarded values struck through; the written 9 drawn differently in rows 2 and 3 | All kept: the post, its chip at the foot, the struck values and the rings. |

Status: done, attempts: 2 (one fix after looking, then one gate run) (PASS — every required gate passed). Job `lesson-figures-2`; gate id when it last ran: `drawing@641`.

### 16 · Container lab preset: reads, defaults, allocation (`initialPreset='access-semantics'`) · line 750

Gate id `DynamicStructureVisualizer@750`. Kind: interactive. Look now: old look.

Line 748, prose:

> Test these rules before you read the summary table further down. In the lab, pick a statement (a read, a write, `a[k]++`, `a[k] += 2`, a `ref` argument, `exists()` or `delete()`), a key and the element type (`int` or `logic [7:0]`), and switch the declared default on or off. Then switch the element type to `logic [7:0]` and notice what a missing-key read returns now. For each combination, predict the value, whether a warning is required, and `num()` afterwards; then notice whether an entry appeared.

Holds today:

- Controls for the statement (read, write, `a[k]++`, `a[k] += 2`, a `ref` argument, `exists()`, `delete()`), the key, the element type (`int`, `logic [7:0]`) and the declared default.
- Before the reveal: the statement under test and the strip `Before · num() = 1`. Three predictions: value, warning, `num()` afterwards.
- After the reveal: the strip `After · num() = n` with ▲ on a new entry, and one of "An entry appeared.", "No entry appeared.", "An entry was removed."

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "pick a statement …, a key and the element type …, and switch the declared default on or off" (line 748) | The `Statement`, `Key k`, `Element type` controls and the `Declares default:1` box, unchanged. |
| "notice what a missing-key read returns now" (line 748) | `Returned:` cell in `OpResultPanel`: `'x` read is the rose hatched cell with `(8'hxx)`. |
| "then notice whether an entry appeared" (line 748) | The `After · num() = n` well: a new entry stands raised with ▲; the line "An entry appeared." / "No entry appeared." / "An entry was removed." |

Status: done, G2 decision below, attempts: 2 (FAIL — 1 of 11 gates failed (G2 as above)). Job `containers`; gate id when it last ran: `DynamicStructureVisualizer@750`.

### 17 · 32-bit address space: sparse vs contiguous · line 813

Gate id `drawing@813`. Kind: hand-drawn. Look now: old look.

Line 814, description (the svg's aria-label):

> Address-space comparison across 0 to 32'hFFFF_FFFF (not to scale). A fixed or dynamic array would allocate 2^32 slots up front. The associative array logic [31:0] mem [bit [31:0]] in Make It Work allocates an entry only at the written address 32'h1000 (mem.num() is 1), and mem_read(32'h2000) checks exists() first to return 'x without warning or allocation.

Line 832, caption:

> Only written addresses allocate entries in `mem[bit [31:0]]` (axis not to scale; writing `mem[32'h1000]` in Make It Work leaves `mem.num() == 1`, and overwriting an existing key leaves `num()` unchanged, §7.9.1). Guarding `mem_read(32'h2000)` with `exists()` returns `'x` for the unwritten address without triggering a missing-key warning or allocating an entry (§7.8.6, §7.9.3).

Text in the drawing, in source order (10 strings; G2 compares the list, so the strings and their order stay):

> `32-bit address space: sparse vs contiguous` `Fixed / dynamic array: 2³² slots allocated` `✕ 4 billion words allocated up front` `Associative: mem[bit [31:0]] · Make It Work's calls` `'h0` `'hFFFF_FFFF` `'h1000: DEAD_BEEF` `'h2000 ?` `✓ mem.num() == 1 (only written keys exist, §7.9.1)` `✓ mem_read(32'h2000): exists() is 0 → 'x, no warning`

Holds today:

- Top: one bar across the whole width, dashed, reading `✕ 4 billion words allocated up front`.
- Below: an axis from `'h0` at the left to `'hFFFF_FFFF` at the right, drawn as three line segments with two boxes on it: a filled box `'h1000: DEAD_BEEF` and, to its right, a dashed hollow box `'h2000 ?`.
- "not to scale" (description and caption): the boxes are not placed by address.
- Two lines under the axis: `✓ mem.num() == 1 …` and `✓ mem_read(32'h2000): exists() is 0 → 'x, no warning`. The `'h2000` box stays hollow: nothing is allocated there.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Address-space comparison across 0 to 32'hFFFF_FFFF (not to scale)." (description) | The axis runs from `'h0` (left end tick) to `'hFFFF_FFFF` (right end tick). The break mark and the boxes placed near the left show it is not to scale. |
| "A fixed or dynamic array would allocate 2^32 slots up front." (description) | The bar spans its whole well and is ticked as slots end to end. `Fixed / dynamic array: 2³² slots allocated`. |
| "The associative array … allocates an entry only at the written address 32'h1000 (mem.num() is 1)" (description) | One object on the axis, `'h1000: DEAD_BEEF`, lit as the focal part. `✓ mem.num() == 1 …`. |
| "and mem_read(32'h2000) checks exists() first to return 'x without warning or allocation." (description) | `'h2000 ?` is hollow (no fill, no shadow, dashed). `✓ mem_read(32'h2000): exists() is 0 → 'x, no warning`. |
| "Only written addresses allocate entries in `mem[bit [31:0]]`" (caption) | Only the written entry is an object. Everything else on the axis is line. |
| "axis not to scale" (caption) | The `//` break and the box positions. |
| "writing `mem[32'h1000]` in Make It Work leaves `mem.num() == 1`" (caption) | One entry. The first note. |
| "Guarding `mem_read(32'h2000)` with `exists()` returns `'x` for the unwritten address without triggering a missing-key warning or allocating an entry" (caption) | The hollow `'h2000 ?` box and the second note. |
| Report, "Holds today": the `'h2000` box stays hollow | Kept: `fill="none"`, dashed. |

Status: done, attempts: 2 (one fix after looking, then one gate run) (PASS — every required gate passed). Job `lesson-figures-2`; gate id when it last ran: `drawing@813`.

### 18 · Array method explorer · line 911

Gate id `ArrayMethodExplorer@911`. Kind: interactive. Look now: old look.

Line 909, prose:

> Now predict before you look. The explorer opens on `bit [7:0] data[$] = '{200, 15, 8, 15, 23, 4, 8, 99}` with `sum()` selected. Commit to an answer for `sum()`, then `sum() with (item > 20)`, then `max()`. Last, switch the array kind to `data[string]` and try `sort()`.

Line 915, prose:

> - `sum()` is **116**, not 372. The exact sum wraps to the element type `bit [7:0]` (372 − 256) before you can assign it anywhere (§7.12.3). `sum() with (int'(item))` gives 372.

Line 916, prose:

> - `sum() with (item > 20)` is **1**, although three items exceed 20. A relational expression is 1 bit wide (§11.4.4), so the count wraps modulo 2. `with (int'(item > 20))` counts properly: 3.

Line 917, prose:

> - `max()` returns the **queue** `'{200}`, not the number 200 (§7.12.1).

Line 918, prose:

> - `sort()` on `data[string]` does not compile: an associative array's order is fixed by its index type (§7.12.2). On `data[string]`, `find_index` returns string keys, the index type (§7.12.1).

Holds today:

- Opens on `data[$]`, `bit [7:0]`, the eight values 200, 15, 8, 15, 23, 4, 8, 99, `Reduce (one value)`, `sum()`, no with clause.
- Before the reveal: the declaration and call, the `data` strip of eight chips, one prediction.
- After the reveal: `Returns` with the type on a chip, the value, the line `✕ Overflow, silently: …` or `✓ …`, the `selected` strip with the chosen chips outlined (or `data after` for an ordering method), and the Why sentence.
- `data[string]` with `sort()` shows the ✕ compile error chip.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "The explorer opens on `bit [7:0] data[$] = '{200, 15, 8, 15, 23, 4, 8, 99}` with `sum()` selected." (line 909) | Defaults unchanged: `data[$]`, `bit [7:0]`, the eight values in the `data` well, Reduce, `sum()`, no with clause; the code panel shows the declaration. |
| "Commit to an answer for `sum()`, then `sum() with (item > 20)`, then `max()`." (line 909) | `PredictionPrompt` (kit) gates the result well; nothing is shown before a lock-in or "Reveal without predicting". |
| "Last, switch the array kind to `data[string]` and try `sort()`." (line 909) | Array kind control unchanged; `data[string]` + Reorder + `sort()` shows `Returns —` and the rose compile-error plate. |
| "`sum()` is **116**, not 372. The exact sum wraps to the element type `bit [7:0]` (372 − 256) …" (line 915) | Value plate `116` (focal); type chip `bit [7:0] (element type)`; rose plate `✕ Overflow, silently: exact value 372, result type bit [7:0] (8 bits, unsigned) → 116. No warning is issued.` |
| "`sum() with (int'(item))` gives 372." (line 915) | Value plate `372`; chip `int (type of the with expression)`; emerald `✓ exact value 372, result type int (32 bits, signed).` |
| "`sum() with (item > 20)` is **1**, although three items exceed 20. A relational expression is 1 bit wide …" (line 916) | Value plate `1`; chip `1-bit (type of the with expression)`; rose overflow plate `(1 bit, unsigned) → 1`; in `selected`, three raised cells with the neutral selection ring (foreground colour; review round 1, F3.4: cyan stays for a value a step wrote) (`[0] 200`, `[4] 23`, `[7] 99`), the rest at 40%. Unit test: three "(selected by the method)". |
| "`with (int'(item > 20))` counts properly: 3." (line 916) | Value plate `3`; emerald ✓ line. |
| "`max()` returns the **queue** `'{200}`, not the number 200 (§7.12.1)." (line 917) | Chip `queue of bit [7:0]`; value plate `'{200}` (the braces are in the value); `[0] 200` ringed in `selected` (looked at, 768 light). |
| "`sort()` on `data[string]` does not compile …" (line 918) | Rose plate `✕ Compile error: sort() is not allowed on an associative array §7.12.2`, raised with a rose glow, in the value's place. |
| "On `data[string]`, `find_index` returns string keys, the index type (§7.12.1)." (line 918) | With `with (item > 20)`: chip `queue of string`; value plate `'{"a", "e", "h"}`; `"a" 200`, `"e" 23`, `"h" 99` ringed in `selected` (looked at, 768 light). |
| Title and summary: "return types and result widths"; "most bugs here are a wrong return type or a sum that silently wraps." (component) | The type chip and the value plate are the focal readout; the silent wrap is the rose plate directly under the value. |
| Report, "Holds today": "the `selected` strip with the chosen chips outlined" | Now true (neutral ring in the foreground colour since review round 1, F3.4; raised, full strength against 40%); it was not drawn before (see above). |

Status: done, attempts: 2 (PASS — every required gate passed). Job `array-method-explorer`; gate id when it last ran: `ArrayMethodExplorer@911`.

### 19 · What with (...) does to bit [7:0] a[$] · line 920

Gate id `drawing@920`. Kind: hand-drawn. Look now: old look.

Line 921, description (the svg's aria-label):

> One input array bit [7:0] a[$] = '{200, 15, 99} and what each with clause does to it. 1. Locator: a.find with (item > 20) filters 200 (yes), 15 (no), 99 (yes) and returns a new queue '{200, 99}. 2. Ordering: a.sort() with (item[3:0]) sorts in place by the low 4 bits (3, 8, 15), leaving '{99, 200, 15}. 3. Reduction: a.sum() without with wraps to 8-bit 58; a.sum() with (item > 20) sums 1-bit booleans and wraps 1+0+1 to 0; a.sum() with (int'(item)) sums in 32-bit int to 314; a.sum() with (int'(item > 20)) counts 2. 4. Transform: a.map() with (int'(item)) returns a 32-bit array '{200, 15, 99}.

Line 973, caption:

> On the same three-byte input `'{200, 15, 99}`, a `find`-family locator uses `with` as a Boolean filter and returns a queue, an ordering method uses `with` as a sort key and reorders in place, and a reduction takes both the value and the bit width of its `with` expression: count matches with `int'(item > 20)` (giving `2`), never bare `(item > 20)` (§7.12, §11.4.4).

Text in the drawing, in source order (26 strings; G2 compares the list, so the strings and their order stay):

> `What with (...) does to bit [7:0] a[$] = '{200, 15, 99}` `1. Filter · a.find with (item > 20) → queue` `200` `15` `99` `→` `200` `99` `new [$] (§7.12.1)` `2. Key · a.sort() with (item[3:0]) → void, in place` `99 (3)` `200 (8)` `15 (15)` `reorders a (§7.12.2)` `3. Value & width · a.sum() with (...) (§7.12.3)` `no with (8b)` `58 ✕ wrap` `item > 20 (1b)` `0 ✕ 1+0+1` `int'(item) (32b)` `314 ✓ exact` `4. Map (1800-2023) · a.map() with (int'(item))` `200` `15` `99` `int elements (§7.12.5)`

Holds today:

- Four numbered panels, top to bottom, split by rules: `1. Filter`, `2. Key`, `3. Value & width`, `4. Map (1800-2023)`.
- Panel 1: 200, 15 (struck through), 99, then an arrow, then 200 and 99 and `new [$] (§7.12.1)`.
- Panel 2: three cells left to right, `99 (3)`, `200 (8)`, `15 (15)`, and `reorders a (§7.12.2)`.
- Panel 3: three boxes left to right: `no with (8b)` over `58 ✕ wrap`; `item > 20 (1b)` over `0 ✕ 1+0+1`; `int'(item) (32b)` over `314 ✓ exact`.
- Panel 4: three cells 200, 15, 99 and `int elements (§7.12.5)`.

Note. Not drawn today: the description's fourth sum, "a.sum() with (int'(item > 20)) counts 2", and the caption's "(giving 2)". No text in the drawing shows it, and a word cannot be added (rule 12), so the redraw can show the three sums the drawing has and no more. Reported to the lead with this plan.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "One input array bit [7:0] a[$] = '{200, 15, 99} and what each with clause does to it." (description) | The title line; every panel starts from the same three values. |
| "1. Locator: a.find with (item > 20) filters 200 (yes), 15 (no), 99 (yes) and returns a new queue '{200, 99}." (description) | Panel 1: `200` and `99` are indigo cells, `15` is hollow, dashed and struck; after `→` a second well holds `200`, `99`; `new [$] (§7.12.1)`. |
| "2. Ordering: a.sort() with (item[3:0]) sorts in place by the low 4 bits (3, 8, 15), leaving '{99, 200, 15}." (description) | Panel 2: one well, `99 (3)`, `200 (8)`, `15 (15)` left to right, key bars 3, 8, 15 growing left to right; `reorders a (§7.12.2)`. |
| "3. Reduction: a.sum() without with wraps to 8-bit 58; a.sum() with (item > 20) sums 1-bit booleans and wraps 1+0+1 to 0; a.sum() with (int'(item)) sums in 32-bit int to 314;" (description) | Panel 3: `no with (8b)` with 8 squares and `58 ✕ wrap`; `item > 20 (1b)` with 1 square and `0 ✕ 1+0+1`; `int'(item) (32b)` with 32 squares and `314 ✓ exact`. |
| "a.sum() with (int'(item > 20)) counts 2." (description) | Not drawn, as before: the drawing has no text for it, and a word cannot be added (rule 12). See "Needs a reviewer decision" 1. |
| "4. Transform: a.map() with (int'(item)) returns a 32-bit array '{200, 15, 99}." (description) | Panel 4: a well of `200`, `15`, `99` and `int elements (§7.12.5)`. |
| "On the same three-byte input `'{200, 15, 99}`" (caption) | The title line. |
| "a `find`-family locator uses `with` as a Boolean filter and returns a queue" (caption) | Panel 1: one element filtered out, the others in a new well. |
| "an ordering method uses `with` as a sort key and reorders in place" (caption) | Panel 2: the key bars, and only one well (no new container). |
| "a reduction takes both the value and the bit width of its `with` expression" (caption) | Panel 3: each card carries a width (the gauge) and a value (the result). |
| "count matches with `int'(item > 20)` (giving `2`), never bare `(item > 20)`" (caption) | The bare `(item > 20)` card is rose, one square wide, `0 ✕ 1+0+1`. The `int'(item > 20)` count and its `2` are not drawn, as before. |
| Report, "Holds today": four numbered panels top to bottom; panel 1 with 15 struck through, an arrow, 200 and 99; panel 2 three cells left to right; panel 3 three boxes left to right; panel 4 three cells | Kept, in the same order; on a phone panel 3's boxes are stacked rows. |

Status: done, 2 draws, 1 gate run (PASS — every required gate passed). Job `lesson-figures-3`; gate id when it last ran: `drawing@920`.

### 20 · Recap picture: three containers, three rules · line 989

Gate id `drawing@989`. Kind: hand-drawn. Look now: old look.

Line 989, description (the svg's aria-label):

> Three strips. Dynamic array after new[6](mem): 0, 10, 20, 30, x, x. Bounded queue int q[$:3] after push_front(9): 9, 1, 2, 3; the old 4 is discarded past the bound. Associative array with string keys iterates Gamma, alpha, beta in index order, never by insertion.

Line 982, rule (the card's `rule`):

> A dynamic array never grows by itself: its size changes when you call new[] (destructive) or new[N](arr) (copy, then pad), assign it a whole array value such as a queue or {arr, x}, or call delete(). A queue grows at either end, and a [$:N] bound discards whatever lands past index N, with a warning. An associative array has entries only for the keys you write, and integral and string keys iterate in key order.

Line 986, common mistake (the card's `mistake`):

> Writing arr = new[N] when you meant arr = new[N](arr) silently wipes the data, and calling push_back on a dynamic array does not compile. Both come from treating a dynamic array like a C++ vector.

Text in the drawing, in source order (23 strings; G2 compares the list, so the strings and their order stay):

> `mem = new[6](mem) · dynamic array` `0` `10` `20` `30` `x` `x` `← padded` `q.push_front(9) on a full int q[$:3]` `9` `1` `2` `3` `$:3` `4` `✕ discarded` `int aa[string] · first(), next(), foreach` `"Gamma"` `"alpha"` `"beta"` `index order →` `Defaults: logic → x, int → 0` `Order: by index, never by insertion`

Holds today:

- Three strips, top to bottom, each under its own heading line.
- Strip 1: 0, 10, 20, 30, then two x cells with a dashed outline, then `← padded`.
- Strip 2: 9, 1, 2, 3, then a vertical line with `$:3` under it, then a dashed hollow cell holding a struck-through 4 and `✕ discarded` ("discarded past the bound").
- Strip 3: `"Gamma"`, `"alpha"`, `"beta"` left to right and `index order →`.
- Two last lines: `Defaults: logic → x, int → 0` and `Order: by index, never by insertion`.

Note. It sits in the recap card, which is already liquid glass, so it gets no panel of its own. `data-recap-picture="wide"` on the svg changes where the card stacks; that is a layout decision for the drawing job, not a declaration.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Three strips." (description) | Three wells, top to bottom. |
| "Dynamic array after new[6](mem): 0, 10, 20, 30, x, x." (description) | Strip 1: four indigo cells and two hatched x cells. |
| "Bounded queue int q[$:3] after push_front(9): 9, 1, 2, 3; the old 4 is discarded past the bound." (description) | Strip 2: `9, 1, 2, 3` on the belt before the post, `$:3` under its foot, the struck rose `4` past it with `✕ discarded`. The strike is its own rose bar above the 4's crossbar (review round 1). |
| "Associative array with string keys iterates Gamma, alpha, beta in index order, never by insertion." (description) | Strip 3: drawers `"Gamma"`, `"alpha"`, `"beta"` left to right and `index order →`; the last line `Order: by index, never by insertion`. |
| "its size changes when you call new[] (destructive) or new[N](arr) (copy, then pad)" (card rule) | Strip 1: the copied values are indigo, the pad is the two x cells, `← padded`. |
| "a [$:N] bound discards whatever lands past index N, with a warning" (card rule) | Strip 2: the discarded cell lies past the post. |
| "integral and string keys iterate in key order" (card rule) | Strip 3. |
| Report, "Holds today": two x cells with a dashed outline; a vertical line with `$:3` under it; a dashed hollow cell with a struck 4 and `✕ discarded` | The x cells keep the dashed outline (and gain the hatch of visual 4). The line is the post, `$:3` under its foot. The discarded cell is now a solid-outlined rose object, as in visuals 1 and 15, still struck through (by a drawn bar since review round 1). |

Status: done, 2 draws, 1 gate run (PASS — every required gate passed). Job `lesson-figures-3`; gate id when it last ran: `drawing@989`.

### 21 · Dimension order, and $high against $right · line 1058

Gate id `drawing@1058`. Kind: hand-drawn. Look now: old look.

Line 1056, prose:

> Unpacked dimensions are numbered left to right before packed dimensions (so in `logic [3:0][2:1] n [1:5][2:8]`, `[1:5]` and `[2:8]` are dimensions 1 and 2 while `[3:0]` and `[2:1]` are dimensions 3 and 4, §20.7). For `bit [31:0] exp_by_id [int][$]`, `$dimensions` is 3 (two unpacked dimensions plus the packed one) and `$unpacked_dimensions` is 2. Asking about a variable-size dimension other than the first is an error: `$size(exp_by_id, 2)` is illegal, so ask the element instead with `exp_by_id[id].size()` (§20.7.1). On a dynamic array, `size()` equals `$size(a, 1)` (§7.5.2), and when an associative array `aa` is empty, `$low(aa)` and `$high(aa)` return `'x` (§20.7).

Line 1059, description (the svg's aria-label):

> Panel 1: Dimension numbering in §20.7. Unpacked dimensions are numbered first from left to right, then packed dimensions from left to right. For bit [31:0] exp_by_id [int][$], [int] is dimension 1, [$] is dimension 2 ($size(exp_by_id, 2) is illegal per §20.7.1; use exp_by_id[id].size()), and [31:0] is dimension 3. Panel 2: For int aa[int] holding keys 5 and 9, $left is 0, $low is 5, $high is 9, and $right is 2147483647, so a loop from $low to $right runs away.

Line 1093, caption:

> Top: unpacked dimensions are numbered left to right before packed dimensions (§20.7, §20.7.1). Bottom: on `int aa[int]`, `$high(aa)` stops at the largest stored key (`9`) while `$right(aa)` sits at the maximum `int` (`2147483647`).

Text in the drawing, in source order (21 strings; G2 compares the list, so the strings and their order stay):

> `1. Dimension order: unpacked, then packed (§20.7)` `bit [31:0]` `dim 3 (packed)` `exp_by_id` `[int]` `dim 1` `[$]` `dim 2` `$unpacked_dimensions = 2 · $dimensions = 3` `✕ $size(exp_by_id, 2) illegal (§20.7.1)` `✓ use exp_by_id[id].size() instead` `2. int aa[int] (keys 5, 9): $high(aa) vs $right(aa)` `$left=0` `key 5` `$low=5` `key 9` `$high=9` `2147483647` `$right` `✓ $low(aa) .. $high(aa) spans 5 .. 9` `✕ $low(aa) .. $right(aa) loops to 2147483647`

Holds today:

- Panel 1 above panel 2 ("Top", "Bottom"), split by a rule.
- Panel 1, left to right in the order of the declaration: a box `bit [31:0]` with `dim 3 (packed)` under it, the name `exp_by_id`, a box `[int]` with `dim 1`, a box `[$]` with a dashed outline and `dim 2`. Three lines under them.
- Panel 2, left to right on one axis: a dot at `$left=0`, a box `key 5` under `$low=5`, a box `key 9` under `$high=9`, a dashed box `2147483647` under `$right`. Two lines under: `✓ $low(aa) .. $high(aa) spans 5 .. 9` and `✕ $low(aa) .. $right(aa) loops to 2147483647`.

Note. The figure scan's warnings here are false alarms: "dim" is the word dimension, and "empty" in the prose is about an array with no keys.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Unpacked dimensions are numbered left to right before packed dimensions" (prose, line 1056) | Panel 1: the path starts under `dim 1` (`[int]`), goes to `dim 2` (`[$]`), then back to `dim 3 (packed)` under `bit [31:0]`. |
| "For `bit [31:0] exp_by_id [int][$]`, `$dimensions` is 3 … and `$unpacked_dimensions` is 2." (prose) | `$unpacked_dimensions = 2 · $dimensions = 3`. |
| "`$size(exp_by_id, 2)` is illegal, so ask the element instead with `exp_by_id[id].size()`" (prose) | The rose `✕` note and the emerald `✓` note. |
| "Panel 1: … [int] is dimension 1, [$] is dimension 2 …, and [31:0] is dimension 3." (description) | The dim labels under each box. |
| "Panel 2: For int aa[int] holding keys 5 and 9, $left is 0, $low is 5, $high is 9, and $right is 2147483647, so a loop from $low to $right runs away." (description) | The axis, left to right: `$left=0` dot, `key 5`, `key 9`, break, `2147483647` under `$right`; the rose dashed range from `key 5` ends in an arrowhead at `2147483647`, `✕ … loops to 2147483647`. |
| "Top: unpacked dimensions are numbered left to right before packed dimensions (§20.7, §20.7.1)." (caption) | Panel 1, above panel 2. |
| "Bottom: on `int aa[int]`, `$high(aa)` stops at the largest stored key (`9`) while `$right(aa)` sits at the maximum `int` (`2147483647`)." (caption) | Panel 2: the emerald range stops at `key 9` under `$high=9`; `$right` stands over the box at the far end, past the break. |
| Report, "Holds today": panel 1 above panel 2; boxes in declaration order with `[$]` dashed; one axis with `2147483647` dashed | Kept. |

Status: done, 2 draws, 1 gate run (PASS — every required gate passed). Job `lesson-figures-3`; gate id when it last ran: `drawing@1058`.

### 22 · Array select explorer, query functions (`mode="query" preset="query-functions"`) · line 1098

Gate id `ArraySelectExplorer@1098`. Kind: interactive. Look now: new look already.

Line 1096, prose:

> Now drill it. The explorer below holds the five arrays from the prediction above, plus `exp_by_id` and the queue under one of its keys, `exp_by_id[5]`: pick an array and a dimension number, predict all eight functions, then check. Does `$right` on the associative array change between keys 5 and 9 and no keys at all? What happens when you ask about dimension 2 of `exp_by_id`?

Holds today:

- The `Array` control holds seven arrays: the five from the prediction, `bit [31:0] exp_by_id [int][$]` and `exp_by_id[5]: the queue under key 5`. The `Dimension number` control has one choice per dimension and one beyond the last.
- Opens on `int f [7:0]`, dimension 1: two columns, `dim 1: [7:0] unpacked` (outlined as the chosen one) with chips [7] to [0], and `dim 2: [31:0] packed`.
- A form with the eight calls; after the check each has ✓ or ✕, its value and the reason. Dimension 2 of `exp_by_id` gives a rose ✕ summary.

Note. New look already: the frame, the stage and the columns took the figure tokens with Core Data Types (commit `815e425e`). Left in this mode: `border-violet-500/60 bg-violet-500/10` on the key chips (violet means design), `border-cyan-500` on the queue chips when dimension 2 is chosen, and no `data-fig-focus`. The amber of the prediction form is the protected meaning of amber there.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "The explorer below holds the five arrays from the prediction above, plus `exp_by_id` and the queue under one of its keys, `exp_by_id[5]`" (line 1096) | The `Array` control, unchanged: seven options in the same order. |
| "pick an array and a dimension number, predict all eight functions, then check." (line 1096; the frame summary says the same) | The two controls and the form, unchanged; the column of the picked dimension is the lifted cyan object (`data-fig-focus="dimension"`), its chips cyan-outlined. |
| "Does `$right` on the associative array change between keys 5 and 9 and no keys at all?" (line 1096) | `int aa[int] (keys 5 and 9)` draws `key 5` and `key 9` as neutral chips (cyan-outlined while dimension 1 is chosen), with the gap and open-ended rows as text; `int aa[int] (empty)` draws the hollow dashed `no keys` chip. |
| "What happens when you ask about dimension 2 of `exp_by_id`?" (line 1096) | The `dim 2: [$] queue` column lifts; the queue chips `[0] [31:0]`, `[1] [31:0]` under each key take the cyan outline; after the check the summary is rose with ✕ (unchanged). |
| "6 functions describe the chosen dimension; `$dimensions` and `$unpacked_dimensions` describe the whole array (§20.7)." (component) | One column, the chosen dimension, is lifted and lit; the row of all the columns is the whole array. |
| Group name "…: dimensions as nested columns, dimension 1 first" (component, aria) | Columns in the same order, dimension 1 first; unchanged. |
| Plan, "Holds today": "`dim 1: [7:0] unpacked` (outlined as the chosen one)" | Still outlined, now 2 px, and lifted. |

Status: done, attempts: 1 (PASS — every required gate passed). Job `array-select-explorer`; gate id when it last ran: `ArraySelectExplorer@1098`.

### 23 · By value and by ref: zero_first(q) · line 1135

Gate id `drawing@1135`. Kind: hand-drawn. Look now: old look.

Line 1104, prose:

> Arrays pass to subroutines **by value** unless you say otherwise: the subroutine gets a copy, for every kind of array, associative arrays included (§7.7). Writes inside the subroutine change only the copy, and a large array is copied on every call. **`ref`** passes the array itself: no copy, and writes land in the caller's array (§13.5.2). **`const ref`** passes it without a copy and forbids writes.

Line 1136, description (the svg's aria-label):

> By value: q stays 1, 2, 3 while the copy a becomes 0, 2, 3 and is discarded when the function returns. By ref: a is another name for q, so the write makes q 0, 2, 3.

Line 1166, caption:

> By value, the function writes into its own copy, which disappears when it returns. With ref there is only one array.

Text in the drawing, in source order (18 strings; G2 compares the list, so the strings and their order stay):

> `zero_first(q): by value, a is a copy (§7.7)` `q (caller)` `1` `2` `3` `unchanged` `a (copy)` `0` `2` `3` `✕ write lost on return` `zero_first_ref(q): ref, a is q itself (§13.5.2)` `q (caller)` `0` `2` `3` `▲ write lands here` `a (ref) is another name for q: no copy`

Holds today:

- Two halves split by a rule, by value above by ref.
- Top: `q (caller)` with 1, 2, 3 and `unchanged`; under it `a (copy)` with 0 (drawn differently, heavier) and 2, 3 in dashed hollow cells, and `✕ write lost on return`.
- Bottom: `q (caller)` with 0 (drawn differently, heavier), 2, 3 and `▲ write lands here`; then the line `a (ref) is another name for q: no copy`. Only one array is drawn here ("With ref there is only one array").

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Arrays pass to subroutines **by value** … the subroutine gets a copy" (prose, line 1104) | Top half: two containers, `q (caller)` and `a (copy)`. |
| "Writes inside the subroutine change only the copy" (prose) | The ringed `0` is in the copy; q still shows `1, 2, 3`, `unchanged`. |
| "**`ref`** passes the array itself: no copy, and writes land in the caller's array (§13.5.2)." (prose) | Bottom half: one well, the ringed `0` in q, `▲ write lands here`. |
| "By value: q stays 1, 2, 3 while the copy a becomes 0, 2, 3 and is discarded when the function returns." (description) | The copy's dashed rose container and `✕ write lost on return`. |
| "By ref: a is another name for q, so the write makes q 0, 2, 3." (description) | The pin on q's well and its note; q holds `0, 2, 3`. |
| "By value, the function writes into its own copy, which disappears when it returns." (caption) | The write's ring is inside the copy, and the copy's container is the one drawn as discarded. |
| "With ref there is only one array." (caption) | The lower half draws one well; `a` is a pin on it, not a second array. |
| Report, "Holds today": the written 0 drawn differently (heavier) in both halves; only one array in the bottom half | The written `0` carries the cyan ring in both halves (no heavier outline, which would read as focal). One array below, kept. |

Status: done, 2 draws, 1 gate run (PASS — every required gate passed). Job `lesson-figures-3`; gate id when it last ran: `drawing@1135`.

### 24 · Container lab preset: delete while walking (`initialPreset='delete-walk'`) · line 1209

Gate id `DynamicStructureVisualizer@1209`. Kind: interactive. Look now: old look.

Line 1207, prose:

> The lab runs this cleanup on the same keys 1, 4 and 9 three ways: `foreach` with a `delete` inside it, the two-pass `find_index` version above, and a one-pass `first()`/`next()` walk. The lab opens on the `first()`/`next()` walk; start with `foreach`. Answer the predictions where `foreach` and the `first()`/`next()` walk stop, and notice which one the lab marks undefined (§12.7.3). For the `first()`/`next()` walk, one fact helps: `next(id)` finds the smallest key greater than `id`, even if `id` itself was just deleted (§7.9.6). The `first()`/`next()` walk returns in Push Further.

Holds today:

- The `Cleanup strategy` control has the three ways and opens on `first()/next() walk`.
- The state card shows the `exp_by_id` strip: one chip per key, reading `[key] size n` (keys 1, 4 and 9 at the start), ▶ before the key `id` holds, and the line `id = …`.
- A step that has a prediction asks before it shows its result.
- In `foreach + delete` the last frame is a dashed panel headed `Undefined (§12.7.3)`.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "The lab runs this cleanup on the same keys 1, 4 and 9 three ways" (line 1207) | `Cleanup strategy` control, unchanged; the start strip holds `[1] size 2`, `[4] size 0`, `[9] size 0`. |
| "notice which one the lab marks undefined (§12.7.3)" (line 1207) | `foreach + delete`, last frame: the panel headed `Undefined (§12.7.3)`, dashed, the focal part. |
| "`next(id)` finds the smallest key greater than `id`, even if `id` itself was just deleted" (line 1207) | After `exp_by_id.delete(id)` the strip has no ▶ (id is no key) and the line reads `id = 4 (not a key)`; after `next(id)` ▶ sits on `[9]`. |
| Report, "Holds today": one chip per key, reading `[key] size n`, ▶ before the key `id` holds, and the line `id = …` | Same text and order; ▶ before the focal key. |

Status: done, G2 decision below, attempts: 2 (FAIL — 1 of 11 gates failed (G2 as above)). Job `containers`; gate id when it last ran: `DynamicStructureVisualizer@1209`.

### 25 · Control flow of add_expected, check_actual, and final · line 1238

Gate id `architecture@1238`. Kind: kit. Look now: kit-drawn.

Line 1240, caption:

> Dashed arrows trace control flow through each procedure: (a) allocate and enqueue on a request, (b)–(d) guard with exists(id), pop, compare, and delete empty queues on a response, and (e) flag any leftover keys in final.

Holds today:

- "Dashed arrows": all six edges have style `causal`, which the kit draws dashed.
- (a) on the arrow from `add_expected(id,d)` to `create [id] queue`, then `then` to `push_back(data)`; (b) from `check_actual(id,d)` to `exists(id) ?`; `no` to `$error UNEXPECTED`; `yes (c)` to `pop_front() & !==`; `empty (d)` to `delete(id) if empty`; (e) is the badge `(e) sim end` on the `final` node, which spans both columns.
- `legend={false}`: no key.

Note. No `focus`: it could only name a part in the normal state, and the caption singles none out. No node takes a role: the nodes are steps of a procedure, and four of them are in a state, which wins over a role. The figure scan's warning on "empty" is about "delete empty queues", which is the queue, not the drawing.

After the redraw: no job drew this visual (a kit figure; the job list says kit figures 2, 10, 11 and 25 need no job), and no fragment covers it. Status: pending.

### 26 · Expected-by-ID tracker walkthrough (`variant="plain-sv" traffic="f2b-lesson"`) · line 1362

Gate id `ScoreboardMatchingVisualizer@1362`. Kind: interactive. Look now: old look.

Line 1360, prose:

> Now run the same `tb_top` one call at a time. Before each `check_actual` and before `final`, predict what happens, then watch `exp_by_id` change: a key appears on its first request, its queue empties from the front, and the key is deleted when the queue is empty. Then switch `INJECT_BUGS` to 0, replay, and compare which keys are left for `final` to report. The two `mem` lines run as one step just before `final`.

Holds today:

- Opens on `INJECT_BUGS` = 1 with nothing run: "No keys: the array holds no entries."
- The call list marks the next call; each `check_actual` and `final` asks for a prediction first.
- In the panel: one row per key (`key 1` and its chips, the first chip tagged `front`), a list `Deleted keys` with the key struck through, `Responses checked`, and the three counters; at the end a pending key carries `▲ pending at final: $error PENDING`.
- "The two mem lines run as one step just before final": one step in the call list.

After the redraw:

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

Status: done, attempts: 1 (PASS — every required gate passed). Job `scoreboard-tracker`; gate id when it last ran: `ScoreboardMatchingVisualizer@1362`.

### 27 · exp_by_id after the requests and after the responses · line 1382

Gate id `drawing@1382`. Kind: hand-drawn. Look now: old look.

Line 1383, description (the svg's aria-label):

> exp_by_id after the four requests: key 1 holds A1 then A2, key 2 holds B1, key 3 holds C1. After the three responses: keys 1 and 2 were deleted when their queues emptied, and key 3 still holds C1, pending at the end of the test.

Line 1415, caption:

> The keys left in exp_by_id are exactly the IDs still waiting for a response, because a key is deleted when its queue empties. The trace table above walks every step.

Text in the drawing, in source order (18 strings; G2 compares the list, so the strings and their order stay):

> `After the four add_expected() calls (trace step 4)` `front: pop_front() takes this one` `id 1` `A1` `A2` `id 2` `B1` `id 3` `C1` `keys in key order: 1, 2, 3` `After the three responses (trace step 7)` `id 1` `✕ queue emptied, delete(1): 2 mismatches` `id 2` `✓ B1 matched, delete(2)` `id 3` `C1` `▲ still pending at end: a failure`

Holds today:

- Two halves split by a rule: after the four `add_expected()` calls (trace step 4) above, after the three responses (trace step 7) below.
- Top: three key rows `id 1`, `id 2`, `id 3` top to bottom (`keys in key order: 1, 2, 3`). Key 1 holds A1 then A2, left to right; key 2 holds B1; key 3 holds C1. The line `front: pop_front() takes this one` sits over the first item of the rows.
- Bottom: `id 1` and `id 2` are dashed hollow boxes with the text struck through, followed by `✕ queue emptied, delete(1): 2 mismatches` and `✓ B1 matched, delete(2)`. `id 3` is drawn as in the top half, and its C1 is drawn differently and heavier, followed by `▲ still pending at end: a failure`.
- "The trace table above": the figure follows the table.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "exp_by_id after the four requests: key 1 holds A1 then A2, key 2 holds B1, key 3 holds C1." (description) | Top panel: three drawers top to bottom; key 1's queue well holds `A1` then `A2` left to right; key 2's holds `B1`; key 3's holds `C1`. |
| "After the three responses: keys 1 and 2 were deleted when their queues emptied" (description) | Bottom panel: `id 1` and `id 2` are hollow dashed frames, struck through, with no queue; their notes say `delete(1)` and `delete(2)`. |
| "and key 3 still holds C1, pending at the end of the test." (description) | Bottom panel: `id 3` is still a drawer, its queue holds `C1`, which is the focal part (full teal body, 2.5 dashed outline, raised, glow), with `▲ still pending at end: a failure` beside it. |
| "The keys left in exp_by_id are exactly the IDs still waiting for a response" (caption) | In the bottom panel only `id 3` is a solid drawer with a queue, and its queue holds the one pending item. |
| "because a key is deleted when its queue empties." (caption) | Rows 1 and 2 of the bottom panel: no queue, the key a hollow frame, the note naming the delete. |
| "The trace table above walks every step." (caption) | The panels follow the table: step 4 above step 7, with the table's step numbers in their headings, and the keys on the same rows in both. |
| In the drawing: `front: pop_front() takes this one` | Over the front column (every queue's first item sits in it), with a pointer at `A1`. |
| In the drawing: `keys in key order: 1, 2, 3` | Beside the rail that runs down the three key rows. |
| Report, "Holds today": two halves split by a rule; top step 4, bottom step 7 | Two panel wells, step 4 above. |
| Report, "Holds today": `id 1` and `id 2` dashed hollow boxes with the text struck through | Kept (now neutral, not rose). |
| Report, "Holds today": key 3's `C1` drawn differently and heavier | It is the focal part: full body, heavier outline, raised, glow. |
| Brief: the items in `exp_by_id` are expected values (the tracker draws them teal and dashed) | Every queued item is a teal dashed object. |

Status: done, attempts: 1 gate run (one small change after the first look) (PASS — every required gate passed). Job `lesson-figures-4`; gate id when it last ran: `drawing@1382`.

### 28 · Narrow traversal variable and narrow key type · line 1478

Gate id `drawing@1478`. Kind: hand-drawn. Look now: old look.

Line 1479, description (the svg's aria-label):

> Two bit-truncation strips. Top: string aa[int] with key 1000 (32'h0000_03E8) traversed using byte ix; aa.first(ix) returns -1, drops upper 24 bits 24'h000003, and truncates to the low 8 bits 1110_1000 (8'hE8, 232 unsigned, -24 as signed byte, §7.9.8). Bottom: int aa[byte] indexed with aa[300] = 1; 300 (32'h0000_012C) drops upper 24 bits 24'h000001 and casts to byte key 0010_1100 (8'h2C = 44), so aa[300] and aa[44] alias key 44 (§7.8.4).

Line 1500, caption:

> Compare the dropped upper 24 bits (`24'h000003` and `24'h000001`) against the kept low byte in the first two bullets below. Match the traversal variable and key expression width to the declared index type.

Text in the drawing, in source order (14 strings; G2 compares the list, so the strings and their order stay):

> `1. Narrow traversal var: aa.first(ix) (§7.9.8)` `key 1000 = 32'h0000_03E8 → byte ix` `24'h000003` `dropped` `ix = 8'b1110_1000` `8'hE8 (232 / -24)` `✕ first(ix) returns -1; %0d prints -24` `2. Narrow key type: int aa[byte] (§7.8.4)` `300 = 32'h0000_012C → byte key` `24'h000001` `dropped` `key = 8'b0010_1100` `8'h2C = 44` `✕ aa[300] and aa[44] alias key 44`

Holds today:

- Two strips, top and bottom, split by a rule: `1. Narrow traversal var` above `2. Narrow key type`.
- In each strip the dropped part is the left box, dashed (`24'h000003` over `dropped`; `24'h000001` over `dropped`), and the kept low byte is the right box (`ix = 8'b1110_1000` over `8'hE8 (232 / -24)`; `key = 8'b0010_1100` over `8'h2C = 44`).
- One ✕ line under each strip.
- "in the first two bullets below": the figure sits above the bullet list.

Note. The 24 dropped bits are drawn narrower than the 8 kept bits; the description does not claim a scale.

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Two bit-truncation strips." (description) | Two panel wells, top and bottom, drawn alike. |
| "Top: string aa[int] with key 1000 (32'h0000_03E8) traversed using byte ix; aa.first(ix) returns -1" (description) | Top strip: heading, `key 1000 = 32'h0000_03E8 → byte ix`, and the rose note `✕ first(ix) returns -1; %0d prints -24`. |
| "drops upper 24 bits 24'h000003" (description) | The left field, 24 bit widths, rose and dashed, labelled `24'h000003` over `dropped`. |
| "and truncates to the low 8 bits 1110_1000 (8'hE8, 232 unsigned, -24 as signed byte, §7.9.8)" (description) | The right field, 8 bit widths, indigo, labelled `ix = 8'b1110_1000` over `8'hE8 (232 / -24)`. |
| "Bottom: int aa[byte] indexed with aa[300] = 1; 300 (32'h0000_012C) drops upper 24 bits 24'h000001 and casts to byte key 0010_1100 (8'h2C = 44)" (description) | Bottom strip, the same drawing with its own labels. |
| "so aa[300] and aa[44] alias key 44 (§7.8.4)" (description) | The rose note `✕ aa[300] and aa[44] alias key 44`. |
| "Compare the dropped upper 24 bits (`24'h000003` and `24'h000001`) against the kept low byte" (caption) | In both strips the dropped bits are the wide dashed field on the left and the kept byte the solid field on the right, at the same bit scale, so the 24:8 split can be compared directly. |
| "in the first two bullets below" (caption) | The figure still sits right above the bullet list. |
| "Match the traversal variable and key expression width to the declared index type." (caption) | No drawing claim; the scale shows how much a byte leaves out. |
| Report, "Holds today": dropped part the left box, dashed; kept low byte the right box | Kept. |
| Report note: the 24 dropped bits were drawn narrower than the 8 kept bits, with no scale claimed | Now drawn to scale (24:8). No word claims a scale, so this adds no claim the words do not make; the widths now agree with the numbers. |

Status: done, attempts: 1 gate run (phone bars redrawn after the first look) (PASS — every required gate passed). Job `lesson-figures-4`; gate id when it last ran: `drawing@1478`.

### 29 · One-glance recall: dynamic structures · line 1831

Gate id `drawing@1831`. Kind: hand-drawn. Look now: old look.

Line 1832, description (the svg's aria-label):

> One-glance visual summary of the six core rules in this lesson: 1) Dynamic array logic [7:0] a[]: new[3] wipes to x, x, x, while new[3](a) copies 10, 20 and pads with x (§7.5.1). 2) Queue int q[$:2]: methods keep surviving refs, push_front(9) leaves 9, 1, 2 and drops old 3 past $:2 (§7.10). 3) Associative int aa[string]: reads never allocate, keys walk in index order Gamma, alpha, beta (§7.8). 4) Array methods with(...): locators return a queue, cast sum width with int'(item) (§7.12). 5) Subroutines and loops: pass large arrays by const ref, use mailbox for two consumers (§13.5.2, §15.4). 6) Tracker exp_by_id[int][$]: guard with exists(id), pop_front(), delete(id) when empty, fail if pending != 0.

Line 1889, caption:

> After the quiz, check yourself against these six anchors: dynamic-array allocation, queue refs and bounds, associative reads and ordering, `with` widths, subroutine passing, and the per-ID scoreboard lifecycle.

Text in the drawing, in source order (29 strings; G2 compares the list, so the strings and their order stay):

> `One-glance recall: dynamic structures (§7.5–§7.12)` `logic [7:0] a[]` `x` `x` `x` `vs` `10` `20` `x` `new[N] wipes; new[N](a) copies & pads with default (§7.5.1)` `int q[$:2]` `9` `1` `2` `$:2` `3` `Methods keep surviving refs; [$:N] drops past N (§7.10)` `int aa[string]` `"Gamma"` `"alpha"` `"beta"` `→ key` `Reads never allocate; walk in index order (§7.8)` `with : find → [$] · sort → void · sum: cast int'(item)` `Locators return [$]; cast sum width (§7.12)` `Args & sync : by value = copy · ref = same array` `Read-only large array: const ref; mailbox for 2 consumers` `Tracker exp_by_id[int][$] : exists → pop_front → delete` `Fail at final unless mismatches=0 & pending=0`

Holds today:

- A heading and six framed rows, top to bottom, in the caption's order: dynamic-array allocation, queue refs and bounds, associative reads and ordering, `with` widths, subroutine passing, the per-ID scoreboard lifecycle.
- Row 1: three dashed x cells, `vs`, then 10, 20 and one dashed x cell. Row 2: 9, 1, 2, a vertical line, `$:2`, a dashed cell holding a struck-through 3. Row 3: `"Gamma"`, `"alpha"`, `"beta"` and `→ key`. Rows 4 to 6: two lines of text each.

Note. Its cell text is 10 units and `$:2` is 9.5 in a 340-unit drawing: the smallest text in the lesson. The figure scan's warning on "empty" is about "delete(id) when empty".

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "One-glance visual summary of the six core rules in this lesson" (description) | Six anchor wells under the heading. |
| "1) Dynamic array logic [7:0] a[]: new[3] wipes to x, x, x, while new[3](a) copies 10, 20 and pads with x (§7.5.1)." (description) | Row 1: three hatched x cells, `vs`, `10` and `20` as values, one hatched x cell; the rule line under them. |
| "2) Queue int q[$:2]: methods keep surviving refs, push_front(9) leaves 9, 1, 2 and drops old 3 past $:2 (§7.10)." (description) | Row 2: `9, 1, 2`, the post with `$:2`, the old `3` past the post, rose and struck through. |
| "3) Associative int aa[string]: reads never allocate, keys walk in index order Gamma, alpha, beta (§7.8)." (description) | Row 3: three drawers left to right in that order, `→ key`. |
| "4) Array methods with(...): locators return a queue, cast sum width with int'(item) (§7.12). 5) … 6) …" (description) | Rows 4 to 6, two lines each, as before. |
| "After the quiz, check yourself against these six anchors: dynamic-array allocation, queue refs and bounds, associative reads and ordering, `with` widths, subroutine passing, and the per-ID scoreboard lifecycle." (caption) | Six wells top to bottom in that order, all at the same strength. |
| Report, "Holds today": row 1 three dashed x cells, `vs`, 10, 20, one dashed x cell | Kept; the x cells also carry the rose hatch, as in visual 4. |
| Report, "Holds today": row 2 a vertical line, `$:2`, a dashed cell with a struck-through 3 | The line is now visual 1's post. The discarded `3` has a solid rose outline, as visuals 1, 15 and 20 draw a discarded cell (see "Needs a reviewer decision", 5). |
| Report, "Holds today": row 3 `"Gamma"`, `"alpha"`, `"beta"` and `→ key`; rows 4 to 6 two lines each | Kept. |

Status: done, attempts: 1 gate run (one fix after the first look) (PASS — every required gate passed). Job `lesson-figures-4`; gate id when it last ran: `drawing@1831`.

### 30 · Pick the container (`PacketSorterGame`) · line 1912

Gate id `PacketSorterGame@1912`. Kind: interactive. Look now: new look already.

Line 1910, prose:

> Six testbench jobs, one container each. Answer before you read the options twice: every option explains itself after you answer, and the score is how many you got right.

Holds today:

- Six scenarios, one at a time, each with three options; the answer stays hidden until a pick.
- After a pick: the verdict, the reason for the pick, the best option, "Why not the others?", the code and the source; then the score.

Note. New look already: `ScenarioSorter` took the panel, the stage and the figure tokens with The Verification Mindset (commits `515cb383` and `669f7d7b`).

After the redraw:

| Sentence (source) | What makes it true now |
| --- | --- |
| "Six testbench jobs, one container each." (prose, line 1910) | The eyebrow "Practice · scenario N of 6"; one prompt per card; one best option per card (deck data, unchanged). |
| "Answer before you read the options twice" (line 1910) | The Predict chip and "Commit one pick. The answer stays hidden until you do."; the three plates carry no verdict, badge or colour until a pick. |
| "every option explains itself after you answer" (line 1910; the frame's summary says the same) | The reveal well: the verdict sentence for the pick, "Best choice, X:" for the best, and "Why not the others?" listing the rest with their reasons (unchanged). |
| "and the score is how many you got right" (line 1910) | "N correct of M answered" under the cards and "You chose the best structure in N of 6 scenarios." in the results (unchanged). |
| "the game calls its queue `buf`" (line 1914) | Scenario 5's options `item_t buf[$]`, `item_t buf[$:8]`, `item_t buf[$:7]` (unchanged). |
| Plan, "Holds today": six scenarios, one at a time, three options each, the answer hidden until a pick | True: as above. |
| Plan, "Holds today": after a pick the verdict, the reason, the best option, "Why not the others?", the code and the source; then the score | True: as above; the pick is raised and marked "✕ your choice" or "• your pick", the best is emerald with "✓ best choice". |

Status: done, attempts: 3 (PASS — every required gate passed). Job `packet-sorter`; gate id when it last ran: `PacketSorterGame@1912`.

### 31 · Checker A against checker B (`compare={["in-order", "per-id"]}`) · line 2062

Gate id `ScoreboardMatchingVisualizer@2062`. Kind: interactive. Look now: old look.

Line 2060, prose:

> Replay the solution with both checkers side by side. For each response, predict which checker reports an error before you run it, first with `INJECT_BUGS = 0` and then with 1. Notice which checker objects to the legal ID 2 overtake, and whether both flag the ID 1 swap. Which one compares it against the right expected item?

Holds today:

- Opens on `INJECT_BUGS` = 0 (the Kata's setting).
- Two panels side by side where the width allows: `Checker A: one queue` (`exp_q`) and `Checker B: one queue per ID` (`exp_by_id`), each with its queue chips, its checked responses and its counters.
- Each `check_actual` asks which checker reports an error before it runs.

After the redraw:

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

Status: done, attempts: 1 (PASS — every required gate passed). Job `scoreboard-tracker`; gate id when it last ran: `ScoreboardMatchingVisualizer@2062`.

## Focal declarations

The gate reads the focal part of a lesson that is not frozen from the source: `focus` on a kit figure, `data-fig-focus` on one element of a hand-drawn figure or an interactive. Exactly one may be visible in a visual at a time. Where the words name none, it reads a `no focal part:` line from this report, matched by the visual's key and current line.

**In the lesson source** (the edit list below): visual 2 (`focus="queue"`), and `data-fig-focus` on visuals 4, 9, 15, 17 and 27. `data-fig-focus` has no style of its own, so the attribute changes nothing on screen until the figure is redrawn; the job that redraws a figure carries it onto the redrawn focal part, once in each composition.

**In the component source**, by the component's job: visuals 3, 7, 8, 12, 14, 16, 18, 22, 24 and 26, each on the part the inventory names.

**Named, but the kit cannot declare it:** visuals 10 and 11 (`SequenceDiagram` has no `focus`). The gate prints its G14 line for them as a KIT NOTE.

**None named.** These lines are what the gate reads. Keep each id's line number equal to the visual's line in the current lesson file.

- drawing@20 — no focal part: three panels of equal standing, one per container
- drawing@360 — no focal part: the caption makes two points of equal weight, the unsized rows and the null handles
- drawing@412 — no focal part: the figure is about two ends of equal standing, front and back, set against the middle
- drawing@591 — no focal part: the caption sets two things side by side in one row, what the saved index names now and where the ref went
- drawing@920 — no focal part: four numbered panels of equal standing, one per method family
- drawing@989 — no focal part: three strips of equal standing, one per container, under the title Three containers, three rules
- drawing@1058 — no focal part: two numbered panels, and the caption gives one sentence to each
- drawing@1135 — no focal part: two halves of equal standing, by value and by ref
- architecture@1238 — no focal part: the caption is about a flow through three procedures, and four parts are already drawn in a state
- drawing@1478 — no focal part: two strips of equal standing, and the caption says to compare the dropped bits with the kept byte in both
- drawing@1831 — no focal part: six anchors of equal standing
- PacketSorterGame@1912 — no focal part: three options of equal standing before an answer; after it the pick and the best option are states
- ScoreboardMatchingVisualizer@2062 — no focal part: two checker panels of equal standing, side by side; the prose asks the learner which one objects

## Lesson-file edits, not applied

Every edit to the lesson file that follows from the words alone. No visible word changes. Line numbers are those of the file at `7195ee2b`; apply from the bottom up, or find each line by its quoted text.

| Visual | Line | Edit | The words that justify it |
| --- | --- | --- | --- |
| 2 | 165 | Add the prop `focus="queue"` to `<ArchitectureDiagram>`: a new line `  focus="queue"` after line 165 (`  legend={false}`). | Caption, line 162: "A FIFO of fixed depth answers no to the first question, because its slots are not all in use, and lands on the queue: give it a bound." The caption follows one example to this node, as the released "Is this expression signed?" figure does with its `u` node. |
| 4 | 329 | Wrap lines 329 to 334 (the three hatched cells of the `new[3]` row and their three `x` texts) in `<g data-fig-focus="fresh-array">` … `</g>`: the opening tag on a new line before line 329, the closing tag on a new line after line 334. | Caption, line 353: "Plain new[3] allocates three fresh 4-state slots (x, hatched and dashed) and discards the earlier contents". Summary, line 275: "what does the new[3] line print?". In the drawing: "✕ fresh: old gone". |
| 9 | 529 | Add the attribute `data-fig-focus="outdated-ref"` to the `<rect x="172" y="112" …>` on line 529 (the dashed `old 20` cell). | Caption, line 535: "whole-queue assignment replaces the queue and outdates every old reference, so writes through an old ref no longer reach q". Description, line 504: "the ref now points at an outdated ghost 20 outside q". |
| 15 | 654 | Add the attribute `data-fig-focus="bound"` to the `<line x1="197" y1="20" x2="197" y2="112" …>` on line 654 (the bound marker). | Description, line 642: "with a bound marker at index 3", "discards 9 past the bound". Caption, line 688: "whichever element ends up past index 3 after the write … is discarded". |
| 17 | 825 | Add the attribute `data-fig-focus="written-entry"` to the `<rect x="64" y="86" width="104" …>` on line 825 (the `'h1000: DEAD_BEEF` box). | Caption, line 832: "Only written addresses allocate entries in mem[bit [31:0]]" and "leaves mem.num() == 1". Description, line 814: "allocates an entry only at the written address 32'h1000". |
| 27 | 1411 | Add the attribute `data-fig-focus="pending"` to the `<rect x="66" y="222" width="40" …>` on line 1411 (the `C1` cell after the responses). | Caption, line 1415: "The keys left in exp_by_id are exactly the IDs still waiting for a response". Description, line 1383: "key 3 still holds C1, pending at the end of the test". In the drawing: "▲ still pending at end: a failure". |

No role is added. Visual 2 and visual 25: the nodes are questions, kinds of container and steps of a procedure, which are concepts. Visuals 10 and 11: the lesson calls the participants threads and consumers and does not place them on a side in its own words. No `kind` can be added to a participant, because G2 accepts only `focus` and a `design` or `testbench` role.

## Routes embedding the interactives

From `grep -rl "<Name" content/curriculum`. Frozen lessons: `F1A`, `F1B`, `F1C`, the Core Data Types index, Structs, Unions and Enums, and Operators and Expressions.

- `DynamicStructureVisualizer` · `src/components/curriculum/f2/DynamicStructureVisualizer.tsx` · old look
  - `T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 4 (lines 208, 488, 750, 1209)
  - Also the source of the shared views (`ElementStrip`, `AssocStrip`, `ContainerStateView`, `ContainerControls`, `OpResultPanel`, `DiagnosticChips`) that `QueueOperationLab` and `SystemVerilog3DVisualizer` import.
- `QueueOperationLab` · `src/components/curriculum/f2/QueueOperationLab.tsx` · old look
  - `T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 2 (lines 457, 637)
- `SystemVerilog3DVisualizer` · `src/components/curriculum/f2/SystemVerilog3DVisualizer.tsx` · new look already (frame and stage, commit `815e425e`); the queue scene's own drawing is not restyled
  - `T1_Foundational/F2A_Core_Data_Types/index.mdx`: 1 (line 1128, `initialScene="mem-block"`) (released, frozen)
  - `T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 1 (line 584, `initialScene="queue"`)
  - Also the page `/visualizations/systemverilog-3d` (`src/app/(learning)/visualizations/systemverilog-3d/page.tsx`), which the lesson links to on line 629. The released baseline of Core Data Types holds two findings for `SystemVerilog3DVisualizer@1128`: G14 "missing a stage with depth", dark and light at 1440. The mem-block scene is `MemBlockScene.tsx`, which this lesson does not use.
- `ArrayMethodExplorer` · `src/components/visuals/ArrayMethodExplorer.tsx` · old look
  - `T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 1 (line 911)
- `ArraySelectExplorer` · `src/components/visuals/ArraySelectExplorer.tsx` · new look already (commit `815e425e`); the query mode still has literal palette classes (violet on the key chips, cyan on the queue chips of dimension 2) and no focal declaration
  - `T1_Foundational/F2A_Core_Data_Types/index.mdx`: 3 (lines 1021, 1033, 1134: `select` and `part-select` modes) (released, frozen)
  - `T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 1 (line 1098, `mode="query"`)
  - Only this lesson uses the query mode. The released baseline of Core Data Types holds no finding for the three `ArraySelectExplorer` embeds, so any finding there after a change is new.
- `ScoreboardMatchingVisualizer` · `src/components/visuals/ScoreboardMatchingVisualizer.tsx` · old look
  - `T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 2 (lines 1362, 2062: `variant="plain-sv"`)
  - `T3_Advanced/A-UVM-6_Scoreboards_and_Reference_Models/index.mdx`: 2 (lines 407 and 1762, the second `mode="debug"`)
  - `T3_Advanced/B-AMBA-F3_Interview_Debug_Clinic/index.mdx`: 1 (line 356, `mode="debug"`)
  - `T3_Advanced/B-AXI-6_AXI_Verification_Performance/index.mdx`: 1 (line 522, `mode="debug"`)
  - `T4_Expert/E-RISCV-1_RISC_V_Verification_Methodology/index.mdx`: 1 (line 523)
  - Only this lesson uses the plain-SV variant (`PlainSvTracker`). The other four lessons use the UVM explorer and the debug challenge, which are separate functions in the same file.
- `PacketSorterGame` · `src/components/curriculum/f2/PacketSorterGame.tsx (a wrapper over src/components/visuals/ScenarioSorter.tsx)` · new look already (`ScenarioSorter`, commits `515cb383` and `669f7d7b`)
  - `T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 1 (line 1912, deck `containers`)
  - `<PacketSorterGame>` is embedded here only. `<ScenarioSorter>`, which it renders, is embedded in: `T1_Foundational/F1B_The_Verification_Mindset/index.mdx` (1, released, frozen), `T1_Foundational/F1C_Why_SystemVerilog/index.mdx` (3, released, frozen), `T1_Foundational/F2D_Reusable_Code_and_Parallelism/tasks-functions.mdx` (2), `T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc.mdx` (1), `T1_Foundational/F2E_First_Self_Checking_Testbench/index.mdx` (1). The released baseline of The Verification Mindset holds one kind of finding for `ScenarioSorter@754`: G14 "missing a declared focal part or a report reason".
- `InterviewQuestionPlayground (not a visual)` · `src/components/curriculum/interactives/InterviewQuestionPlayground.tsx` · controls only
  - `111 lessons`: 6 in this lesson (all six frozen lessons embed it)
  - Listed so nobody edits it: `F1A`, `F1B`, `F1C`, the Core Data Types index, Structs, Unions and Enums, and Operators and Expressions all embed it.

## Shared interactive checks

### array-method-explorer

Run once at the end, after the last change, from the worktree, one browser job at a time.

- **Other lessons:** none embed `ArrayMethodExplorer` (`shared-lessons.md`: used only in this lesson).
- **Heights:** `NODE_PATH=$PWD/node_modules node scripts/measure-lazy-interactive-heights.cjs --base http://127.0.0.1:3210 --lessons T1_Foundational/F2B_Dynamic_Structures/index --bands desktop,mid,phone,tablet --concurrency 1 --out test-results/design-previews/codex/F2B_Dynamic_Structures/draw/array-method-explorer/heights.json` (after the last change). `ArrayMethodExplorer`: desktop 883 (reserved 883, delta 0), mid 883 (883, 0), phone 1407 (1407, 0), the same as `before/heights.json`. Tablet 899 against 883 (+16), also the same as before the edits (the tablet band was already over for 15 instances of the lesson; the script exits 1 for that band, as before). No other instance of the lesson changed height against `before/heights.json`.
- **Unit tests:** `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 2 tests/components/ArrayMethodExplorer.test.tsx` → 7 tests passed (5 existing, unchanged; 2 added).
- **tsc:** `npx tsc --noEmit -p .` → exit 0, no errors at all (run once, at the end).
- **ESLint:** `npx eslint --max-warnings 0 src/components/visuals/ArrayMethodExplorer.tsx tests/components/ArrayMethodExplorer.test.tsx` → clean.
- **e2e:** `tests/e2e/phase9-visuals.spec.ts` ("ArrayMethodExplorer in F2B renders and interacts") was read, not run (the gate does not run it, and this job starts no e2e server). It uses the region name `Array method explorer`, the radios, `array-method-result` and the group name `data after: …`, all unchanged.

### array-select-explorer

Run once at the end, after the last change, from the worktree, one browser job at a time.

- **Other lessons:** the released Core Data Types index embeds the select and part-select modes (lines 1021, 1033,
  1134), whose code did not change. Re-gated each with `--only`:
  - `ArraySelectExplorer@1021`: PASS (0 baseline, 0 new)
  - `ArraySelectExplorer@1033`: PASS (0 baseline, 0 new)
  - `ArraySelectExplorer@1134`: PASS (0 baseline, 0 new)
  The same as before any edit (`shared-lessons.md`). Logs: `draw/array-select-explorer/shared-F2A-{1021,1033,1134}.log`;
  the gate JSONs were moved to `draw/array-select-explorer/shared-F2A-out/`. The gate wrote them into
  `test-results/design-previews/codex/F2A_Core_Data_Types/`; that folder was backed up before the runs and checked
  after them (the `review-decisions/` crops are byte-identical; the three new `only-*.json` files were moved out), so
  the other lesson's evidence is as it was.
- **Heights:** `NODE_PATH=$PWD/node_modules node scripts/measure-lazy-interactive-heights.cjs --base http://127.0.0.1:3210 --lessons T1_Foundational/F2B_Dynamic_Structures/index,T1_Foundational/F2A_Core_Data_Types/index --bands desktop,mid,phone,tablet --concurrency 1 --out test-results/design-previews/codex/F2B_Dynamic_Structures/draw/array-select-explorer/heights.json`.
  - F2B `query-functions`: desktop 1183 (reserved 1183, delta 0), mid 1183 (0), phone 1737 (0), tablet 1243 (+60), all
    the same as `before/heights.json`. No other F2B instance differs from `before/heights.json`.
  - F2A `packed-unpacked` 752/752/1108 (0/0/0), `indexed-part-select` 719/719/1043 (0/0/0), `mixed-dimensions`
    1132/1132/1398 (0/0/0). Tablet 788 (+36), 774 (+55), 1167 (+35): these modes' code did not change; the tablet
    band was already over for many instances (it was not part of the registry's bands at `7195ee2b`). The script exits
    1 for the tablet band, as before.
- **Unit tests:** `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 2 tests/components/ArraySelectExplorer.test.tsx` → 21 passed (20 existing, unchanged; 1 added).
- **tsc:** `npx tsc --noEmit -p .` → exit 0, no errors at all (run once, at the end).
- **ESLint:** `npx eslint --max-warnings 0 src/components/visuals/ArraySelectExplorer.tsx tests/components/ArraySelectExplorer.test.tsx` → clean.
- **Test expectations changed:** none.

### containers

Run once at the end, after the last change, from the worktree, one browser job at a time.

- **Released F2A index, `SystemVerilog3DVisualizer@1128`** (mem-block scene; it shares this component's frame, Structure and View controls, and now the theme hook): `node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2A_Core_Data_Types/index.mdx --base 7195ee2b --url http://127.0.0.1:3210 --only 'SystemVerilog3DVisualizer@1128'` → `FAIL — 1 of 11 gates failed`: G15 `(0 baseline, 1 new)` `mem[5]: 2.45:1 against an inactive sibling`, light 1440; G14 `(2 baseline, 0 new)`; G2 0 differences; every other gate PASS. The same G15 finding on `mem[5]` was there before any edit (shared-lessons.md: light 1280 2.45:1, dark 1440 and 768 1.95:1, with the widths changing from run to run). `mem[5]` is a case chip of `MemBlockScene.tsx`, which this job did not edit, and the mem-block branch renders none of the changed markup. So no finding is new because of this job. The run wrote `F2A_Core_Data_Types.only-21.partial.json` into the F2A evidence folder; it was moved to `test-results/design-previews/codex/F2B_Dynamic_Structures/draw/containers/gate/F2A-out/` and the folder left as it was. Log: `…/draw/containers/gate/F2A-SystemVerilog3DVisualizer@1128.log`.
- **`/visualizations/systemverilog-3d`** (not a lesson, no gate): opened with `?scene=queue` in both themes, 3D and 2D, ran `q.insert(1, 5)`; no error boundary, cubes and labels as in the lesson.
- **Heights**: `NODE_PATH=$PWD/node_modules node scripts/measure-lazy-interactive-heights.cjs --base http://127.0.0.1:3210 --lessons T1_Foundational/F2B_Dynamic_Structures/index,T1_Foundational/F2A_Core_Data_Types/index --bands desktop,mid,phone,tablet --concurrency 1 --out …/draw/containers/heights.json`. Desktop, mid and phone: 0 over in both lessons. Every instance of the three components has the same rendered height as in `before/heights.json`, in all four bands (delta 0 at desktop, mid and phone; tablet unchanged at +32, +6, +0, +68, +99, +88, +48, as before the edits). F2A `SystemVerilog3DVisualizer`: 1316, 1316, 1690 (delta 0); tablet 1351 (+35; no earlier tablet value on record for F2A). The last 3D colour change came after this run; it touches only the canvas, which these headless runs never draw.
- **Unit tests**: `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 2 tests/components/DynamicStructureVisualizer.test.tsx tests/components/QueueOperationLab.test.tsx tests/components/SystemVerilog3DVisualizer.test.tsx` → 3 files, 75 tests passed (after the last change too).
- **tsc**: `npx tsc --noEmit -p .` → no errors at all (not only in these files).
- **ESLint**: `npx eslint --max-warnings 0` on the three components and `tests/e2e/f2-lessons.spec.ts` → clean.
- **e2e**: `tests/e2e/f2-lessons.spec.ts` was updated (region name) but not run: Playwright e2e needs the e2e server setup, which this job does not start.

Review round 1 (fixes in `DynamicStructureVisualizer.tsx` and `SystemVerilog3DVisualizer.tsx`; evidence under `test-results/design-previews/codex/F2B_Dynamic_Structures/fix/containers/`):

- **F1.1 (visuals 3, 16, and every strip that shares the views):** the wells (`FIG_WELL`, `FIG_WELL_ON_CARD`) sink deeper (inner shadow `0 3px 9px` and a lit lower lip). A focal strip (`ElementStrip`, `AssocStrip`, `WalkStrip` with focus) now sits on a lit indigo tray with a thin rim and a soft glow, painted with spread shadows so no box changes size, and its elements are raised (7 px shadow). Visual 16's Before strip stays at rest (40%, no tray) in the sunk well; its After strip is focal and gets the tray.
- **F1.2 / F4.2 (visual 12):** in the 2D view the well takes its strip's height and sits at the top of its row (`self-start`); only the 3D canvas keeps the tall box. The mem-block and packed/unpacked scenes are unchanged.
- **F4.1 (visual 24), and the same answer for visuals 3 and 16:** the wells beside a code panel sit at the top of their row at their content's height (`self-start`).
- **F2.4 (visual 24):** a key whose queue is empty (`[4] size 0`, `[9] size 0`) is a solid lit chip like `[1]`; only the value 0 tells it apart. Dashed is left to parts that no longer exist.
- **F3.2 (visuals 8, 16, 24):** a preset lab's region name comes from the experiment it opens on (`initialPreset`), so switching experiments never gives two regions the same name. The visible title still follows the selected experiment.
- **F3.5 (visuals 7, 14, and the lab's queue):** the `$:N` bound marker is wrapped with the last position before it (`whitespace-nowrap`), so at 390 it never wraps alone to the next line.
- **F3.1 (G2 exception path):** not changed here; it needs `scripts/figure-gates.cjs`, outside this job.
- **Gates** (`--only`, base `7195ee2b`, after the last change, logs in `fix/containers/gate2/`): `QueueOperationLab@457`, `QueueOperationLab@637`, `SystemVerilog3DVisualizer@584` PASS. `DynamicStructureVisualizer@208`, `@488`, `@750`, `@1209` FAIL 1 of 11, G2 only, 4 differences each (the accepted region names, dark and light, initial and revealed); G5, G14, G15, G17 pass on all four.
- **Heights** (`measure-lazy-interactive-heights.cjs`, desktop, mid, phone, `fix/containers/heights2.json`): 0 over 4 px; every instance of the three components delta 0.
- **Unit tests:** 3 files, 78 passed (3 tests added in `tests/components/DynamicStructureVisualizer.test.tsx`: preset region name after a switch, solid size-0 keys, bound kept with the last position). ESLint clean. No test expectation changed.

Closing round (fixes in `DynamicStructureVisualizer.tsx` only; captures in `fix/containers/r2-dsv/` and `fix/containers/r2-qsv/`, gate logs in `fix/containers/gate3/`):

- **R1.1 (visuals 3, 7, 8, 12, 14, 24: the focal tray):** the tray is now painted on a `::before` layer that reaches 8 px past the strip at the sides and 6 px above and below it: one even indigo floor, a 1 px rim and the glow outside the rim. The name label, a chip that wraps to a new row and the cyan ring of a just-written chip all sit inside the rim (r2-dsv `DynamicStructureVisualizer@208--390-dark--s05-buffer-new-6.png`). The strip's own box is unchanged, so no embed height moves.
- **F1.1, visual 16:** the Before strip stays at rest (40%, not focal: the After strip, shown after the reveal, is the focal part), but it now lies on a neutral glass tray of the same shape (no hue, no glow), so the opening view is no longer the old strip in an outline (r2-dsv `DynamicStructureVisualizer@750--1440-light--default.png`, `--390-dark--default.png`).
- **R1.2 (empty left column beside the controls, visuals 12 and 24):** not changed. Filling it means moving the result panel or the declaration into the left column, which changes the rendered height of the embed by tens of px at two-column widths; the reserved heights are in `src/components/mdx/lazy-mdx-interactives.ts`, outside this job. The reviewer marked it optional.
- **Gates** (`--only`, base `7195ee2b`, after the change, `fix/containers/gate3/`): `QueueOperationLab@457`, `QueueOperationLab@637`, `SystemVerilog3DVisualizer@584` PASS. `DynamicStructureVisualizer@208`, `@488`, `@750`, `@1209` FAIL 1 of 11, G2 only, the same 4 differences each (the accepted region names); G5, G7, G11 to G17 pass.
- **Heights** (`measure-lazy-interactive-heights.cjs`, desktop, mid, phone, `fix/containers/heights3.json`): 18 instances per band, 0 over 4 px, page height change 0.
- **Unit tests:** 3 files, 78 passed. ESLint clean on the component. No test expectation changed.

### lesson-figures-1

- `node scripts/check-mdx.mjs --render content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 0 errors, 0 warnings; the render smoke test passed (2 tests).
- `npx tsc --noEmit`, once, at the end: exit 0, no errors (it also saw the other jobs' files as they were then).
- Every visual of the lesson sits on the line the report names (`drawing@20`, `architecture@160`, `DynamicStructureVisualizer@208`, `drawing@288`, `drawing@360`, `drawing@412`, and every later id through `ScoreboardMatchingVisualizer@2062`), checked by reading each line after the last edit. `git diff 7195ee2b` of the lesson changes only the four figures, the `focus="queue"` line and the four one-line `data-fig-focus` attributes of the edit list; the file has the same number of lines as at `7195ee2b`.
- No interactive and no shared file was touched, so no height was measured and no other lesson was re-gated.
- The edit list's declarations are in: `focus="queue"` (visual 2), and `data-fig-focus` on visuals 9 (`outdated-ref`), 15 (`bound`), 17 (`written-entry`) and 27 (`pending`); visual 4's `fresh-array` is now on the redrawn focal row, once in each composition.
- Gate runs for the four visuals: one `--only` run per attempt, each PASS (logs not kept in the repository). Gate output JSON: `test-results/design-previews/codex/F2B_Dynamic_Structures/F2B_Dynamic_Structures.only-{1,4,5,6}.json`, overwritten by each run.

### lesson-figures-2

- `node scripts/check-mdx.mjs --render content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 0 errors and 0 warnings; the render smoke test passed (2 tests).
- `npx tsc --noEmit`, once, at the end: exit 0, no errors. It also saw the other jobs' files as they were then.
- Line numbers: the file has 2138 lines, and every visual id of the report is on its line (see "Line numbers").
- No interactive and no shared file was touched, so I measured no heights and re-gated no other lesson.
- Gate output JSON: `test-results/design-previews/codex/F2B_Dynamic_Structures/F2B_Dynamic_Structures.only-{9,13,15,17}.json`. Logs: `test-results/design-previews/codex/F2B_Dynamic_Structures/logs/lesson-figures-2/` (`gate-v9-a1.log`, `gate-v13-a1.log`, `gate-v15-a2.log`, `gate-v17-a2.log`). Each figure was written by a small generator (`gen.cjs`, a copy is in that folder) so that each keeps its exact source line count; it is not in the repository.

### lesson-figures-3

- `node scripts/check-mdx.mjs --render content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 0 errors, 0 warnings; the render smoke test passed (2 tests).
- `npx tsc --noEmit`, once, at the end: exit 0, no errors (it also saw the other jobs' files as they were then).
- Line numbers: the file has 2138 lines and every visual id stays on its `7195ee2b` line (see "Line numbers").
- No interactive, no component and no shared file was touched, so no height was measured and no other lesson was re-gated.
- Gate output JSON: `test-results/design-previews/codex/F2B_Dynamic_Structures/F2B_Dynamic_Structures.only-{19,20,21,23}.json`. Logs: `test-results/design-previews/codex/F2B_Dynamic_Structures/logs/lesson-figures-3/` (`gate-v19-a1.log`, `gate-v20-a1.log`, `gate-v21-a1.log`, `gate-v23-a1.log`, the capture logs, `check-mdx.log`, `tsc.log`). The figures were written by a generator, `gen3.cjs`, in that folder (built on lesson-figures-2's `gen.cjs`); `words.cjs` there compares the `<text>` strings of each composition with the figure at `7195ee2b`. Neither is in the repository.
- The card layout of visual 20 at 768 and 1280 was looked at in the desktop Browser pane, one browser job at a time; the pane was reset and closed afterwards.

### lesson-figures-4

- `node scripts/check-mdx.mjs --render content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx`: 0 errors, 0 warnings; the render smoke test passed (2 tests).
- `npx tsc --noEmit -p .`, once, at the end: it printed nothing. The shell did not capture its exit code (I used bash's `PIPESTATUS` in zsh), so "no errors" rests on the empty output. tsc does not read MDX, so it says nothing about this job's file.
- Line numbers: see "Line numbers" above. All 13 `no focal part:` lines carry their visual's current line.
- No interactive, component or shared file was touched, so no height was measured and no other lesson was re-gated.
- The generator scripts that wrote the three figures are in this session's scratchpad, not in the repository.

### lesson-figures, review fixes (round 1)

- Visuals 15 and 20: on each struck `4` (two in each composition of visual 15, one in the recap) the `line-through` fell on the 4's crossbar and did not show. Each loses its `textDecoration="line-through"` (in fonts where it does not sit on the crossbar, such as the Courier-like face of the fix captures, it showed as a second bar) and gains its own bar: a 1.2-unit rect, `fig-fx fill-fig-rose-text`, `shapeRendering="crispEdges"`, half a font size above the baseline and 0.9 em wide. Without `fig-fx` G12 reads the bar as a mark crossing the label, and without crisp edges G5 reads the bar's antialiased rows under the glyph as text at 1.04:1; with both, G5, G12 and the rest pass. In forced colours the bar drops with the other `fig-fx` parts, so the `4` shows no strike there; the rose `✕` note beside it still names the loss. A negative `text-underline-offset` was tried first: Chromium ignores it on SVG text. The struck `3`s (visuals 1, 29) and `9`s (visual 15) showed their strike and were left as they were.
- Visual 17, phone composition: the dashed `'h2000 ?` box is 8 units wider (64 to 72, text centre 204 to 208); the axis segment after it starts at 244.
- Line count and every visual id unchanged; no component, interactive or shared file touched. Captures: `test-results/design-previews/codex/F2B_Dynamic_Structures/fix/lesson-figures/`; gate logs `gate-figure-641.log`, `gate-figure-813.log`, `gate-svg-989.log` there. In that capture set the monospace text renders in a Courier-like face, unlike `after-2`; no source change in the lesson explains it.

### lesson-figures, review fixes (closing round)

- R1.3, visuals 15 and 20: the five strike bars on the discarded `4`s (four in visual 15, one in the recap) are now `fig-solid fill-fig-rose-text` with `stroke="none"` instead of `fig-fx fill-fig-rose-text`. Normal rendering is unchanged (same rose fill, same size; captures `fix/lesson-figures/sheet--figure@641.png`, `sheet--svg@989.png`). In forced colours the bars now draw in CanvasText instead of dropping: measured with Playwright `forcedColors: 'active'` at 1440, each bar computes `display: inline`, fill `rgb(255,255,255)` in dark and `rgb(0,0,0)` in light (`fix/lesson-figures/forced/forced-active-*.png`). `stroke="none"` keeps the forced-colour stroke rule from thickening the 1.2-unit bar.
- Gate, `--only`: `svg@989` passes every gate. `figure@641` passes G2, G5 (marks min 3.99:1), G6, G7, G11, G13 to G17 and fails G12 with 2 findings, `4 / rect (label intersects a painted mark)`: the gate skips `fig-fx` parts but now counts the strike, which crosses its label by design. Recorded for the lead; no exception entry was added, since no reviewer ruling covers it. Logs `fix/lesson-figures/gate-figure-641-r13.log`, `gate-svg-989-r13.log`.

### packet-sorter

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

### scoreboard-tracker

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
- **Review round 1 (finding F4.3).** The plain-SV prediction box (`CallPrediction`) now takes the amber frame of the
  lesson's other labs (`border-fig-amber/40 bg-fig-amber/[0.06]`, figure tokens, so G7 stays clean), and its "Lock in
  prediction" button, and the stray probe's, take an amber fill with dark text (`plainPredictButton`: `bg-fig-amber-body
  text-foreground`, in dark `bg-fig-amber text-background`) in place of the cyan primary. "Run" keeps the primary.
  Only the `plain-sv` variant draws these, and only this lesson embeds it. Captures in `fix/scoreboard-tracker/`;
  gates `--only` @1362 and @2062: PASS, every required gate (G5 min 5.54:1 and 5.49:1, G7 0 new literal paints).
  Heights (desktop, mid, phone): visual 26 2527/2647/4173 and visual 31 2663/2663/4183, delta 0. Unit tests 25 passed
  (no expectation changed); ESLint clean.

## Job list

No two jobs edit the same file. The lesson-figures jobs run one after another, in this order. Kit figures 2, 10, 11 and 25 need no job.

| Job | Kind | Visuals | Files |
| --- | --- | --- | --- |
| `containers`: Container strips: `DynamicStructureVisualizer`, `QueueOperationLab`, `SystemVerilog3DVisualizer` (queue scene) | component | 3, 8, 16, 24, 7, 14, 12 | `src/components/curriculum/f2/DynamicStructureVisualizer.tsx`<br>`src/components/curriculum/f2/QueueOperationLab.tsx`<br>`src/components/curriculum/f2/SystemVerilog3DVisualizer.tsx`<br>`tests/components/DynamicStructureVisualizer.test.tsx`<br>`tests/components/QueueOperationLab.test.tsx`<br>`tests/components/SystemVerilog3DVisualizer.test.tsx` |
| `array-method-explorer`: `ArrayMethodExplorer` | component | 18 | `src/components/visuals/ArrayMethodExplorer.tsx`<br>`tests/components/ArrayMethodExplorer.test.tsx` |
| `array-select-explorer`: `ArraySelectExplorer`, query mode | component | 22 | `src/components/visuals/ArraySelectExplorer.tsx`<br>`tests/components/ArraySelectExplorer.test.tsx` |
| `scoreboard-tracker`: `ScoreboardMatchingVisualizer`, plain-SV tracker | component | 26, 31 | `src/components/visuals/ScoreboardMatchingVisualizer.tsx`<br>`tests/components/ScoreboardMatchingVisualizer.test.tsx` |
| `packet-sorter`: `PacketSorterGame` (`ScenarioSorter`, deck `containers`) | component | 30 | `src/components/curriculum/f2/PacketSorterGame.tsx`<br>`src/components/visuals/ScenarioSorter.tsx`<br>`tests/components/PacketSorterGame.test.tsx`<br>`tests/components/ScenarioSorter.test.tsx` |
| `lesson-figures-1`: Hand-drawn figures 1, 4, 5, 6 | lesson-figures | 1, 4, 5, 6 | `content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx` |
| `lesson-figures-2`: Hand-drawn figures 9, 13, 15, 17 | lesson-figures | 9, 13, 15, 17 | `content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx` |
| `lesson-figures-3`: Hand-drawn figures 19, 20, 21, 23 | lesson-figures | 19, 20, 21, 23 | `content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx` |
| `lesson-figures-4`: Hand-drawn figures 27, 28, 29 | lesson-figures | 27, 28, 29 | `content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx` |

Not in any job's files, because several jobs would need them: `src/components/mdx/lazy-mdx-interactives.ts` (the reserved heights) and `tests/components/lazy-mdx-heights.test.ts`. A job keeps its component within 4 px of the reserved height; if a height has to change, it reports the measured numbers instead of editing those files. Also in no job's files: anything under `src/components/visual-system/` (the kit) and `src/components/curriculum/f2/MemBlockScene.tsx` (the released mem-block scene).

## Traps seen while planning

- G14 asks every visual that is not kit-drawn for three things: a stage with depth, one focal declaration or a `no focal part:` line, and a first drawing that differs from the before crop by 5.5% of its pixels in both themes. That holds for the three components that already have the new look too. `PacketSorterGame` (deck `containers`) may have nothing left to redraw; the released baseline of Core Data Types still carries "missing a stage with depth" for `SystemVerilog3DVisualizer`.
- `SystemVerilog3DVisualizer`: the capture run had no WebGL, so the before crop and the gate show the 2D view. The cubes (three.js materials with literal colours, among them a pink highlight) are measured by no gate and have to be looked at in a browser that has WebGL.
- `DynamicStructureVisualizer.tsx` holds the strips and controls that `QueueOperationLab` and `SystemVerilog3DVisualizer` import. One job has all three. A change to a shared view shows in the seven embeds of this lesson and on `/visualizations/systemverilog-3d`. The released mem-block scene (Core Data Types, line 1128) does not use the shared views, but it shares the frame, the Structure control and the View control in `SystemVerilog3DVisualizer.tsx`.
- The cells of every strip are the kit's `ValueChip`, which carries the `aria-label` ("[1] = 20, just changed") and the ▲. The kit may not be edited. If a job replaces the chip with its own cell, every accessible string must stay the same: G2 compares the default and revealed figure strings and aria of each interactive.
- The hand-drawn figures have no `<title>`, so none may get a title strip (rule 12; G2 fails a strip whose words are not a `<title>`). Each figure's heading is its first `<text>` and stays in the drawing. A legend chip with words would add words; G2 compares the list of text strings and their order.
- Hand-drawn text is 10.5 units in a 340-unit drawing capped at 420 px (10 and 9.5 units in visual 29; 320 units capped at 360 px in the recap). By calculation it is under 11 px whenever the drawing is narrower than 357 px, which is likely on a 390 px phone, and on a desktop the drawing fills about half of the 800 px lesson column. Not measured. Rule 2 and DESIGN.md section 14 ("Compose to the column, and again for a phone") apply.
- Visual 8 draws fewer, wider track columns on a phone. Visuals 7 and 14 have no drawing until the reveal; in visuals 16 and 18 the focal part appears only after it. Visual 24 opens on the third strategy. Visuals 26 and 31 open on different `INJECT_BUGS` settings.
- The reserved heights are in `src/components/mdx/lazy-mdx-interactives.ts`, one file for all components. In The Verification Mindset the redesign made `ScenarioSorter` 16 px taller and the reservations were replaced with the measured heights (its report, "Test expectations"). The tracker's reserved heights are 2527 and 2663 px on a desktop and 4173 and 4183 px on a phone.
- The `no focal part:` lines above are matched by line number. Every lesson-file job that adds or removes lines must move the numbers of the visuals below its edit.
- Visuals 10 and 11: the kit request for a `focus` on `SequenceDiagram` already exists (Operators and Expressions report, "Kit requests", visual 28, items 1 and 2).

## Kit requests

### array-method-explorer

1. `ValueChip` (`src/components/visual-system/ValueChip.tsx`): a way to draw a value as a multi-bit value whatever
   it holds (already asked by the `containers` job, item 1). This job also copied its box into a local
   `ElementCell`. With the option, both could go back to the kit chip.
2. `PredictionPrompt` (`src/components/visual-system/PredictionPrompt.tsx`): its box, option states and button use
   palette amber, emerald and rose classes; the result well inside it sits on `bg-card` so the amber tint does not
   show through. Not changed here.

### array-select-explorer

None. The query mode draws no kit part.

### containers

1. `ValueChip` (`src/components/visual-system/ValueChip.tsx`): a way to draw a value as a multi-bit value whatever it holds (for example `kind="vector"`). It classifies `0` and `1` as logic bits (slate, cyan), which is wrong inside an `int` container; this job copied its box into `ElementCell` to draw them indigo. With the option, `ElementCell` could go back to the kit chip.
2. `ValueChip`: the ring and ▲ are palette cyan (`ring-cyan-400`, `text-cyan-600`), not the figure tokens; `ElementCell` uses `ring-fig-cyan` and `text-fig-cyan-text`.

### lesson-figures-1

None: these four figures are hand-drawn and use no kit component.

### lesson-figures-2

None: these four figures are hand-drawn and use no kit component.

### lesson-figures-3

None: these four figures are hand-drawn and use no kit component. `VisualRecap` was not edited.

### lesson-figures-4

None: these three figures are hand-drawn and use no kit component.

### packet-sorter

None. This deck draws no kit part.

### scoreboard-tracker

1. `comparisonStyles` (`src/components/visual-system/visual-language.ts`, lines 79 to 84): expected, actual, match
   and mismatch are palette classes (`border-teal-500/70 text-teal-800 dark:text-teal-200`, `border-sky-500/70
   bg-sky-500/10 …`, `text-emerald-700 …`, `text-rose-700 …`), not the figure tokens, and carry no depth. This job
   draws the same four meanings with figure tokens instead (teal dashed with a lit teal body, sky `border-info` on
   `bg-fig-info-fill`, `text-fig-emerald-text`, a rose plate) and still takes the ✓ and ✕ glyphs from
   `comparisonStyles`. A token version of `comparisonStyles` (with a body class for depth) would let the tracker go
   back to the kit's one definition.

## Needs a reviewer decision

### array-method-explorer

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

### array-select-explorer

1. **Palette classes left in the query form.** G7 notes 17 existing palette classes on untouched lines of the file.
   In the query mode they are the prediction form (`border-amber-500/40 bg-amber-500/[0.06]`, the `bg-amber-500
   text-slate-950` button), the grade text (`text-emerald-700 dark:text-emerald-300`, `text-rose-700
   dark:text-rose-300`) and the illegal summary (`text-rose-700 dark:text-rose-300`); the rest are the shared `Notes`
   (amber), the part-select slider (`accent-cyan-500`) and the shell's unknown-preset note (rose), which the released
   Core Data Types index shows. Each keeps its protected meaning (amber
   prediction, emerald match, rose error); they are controls and feedback, not the drawing, and the brief scoped this
   job to the drawing, so I left them. Moving them to tokens would touch the released lesson's two other modes.
2. **No focal part beyond the last dimension.** With "N (beyond the last)" chosen, no column is lit and nothing is
   declared focal, because the chosen dimension does not exist. Drawing an empty slot for it would add a part with no
   words. The gate checks only the opening state, so this is recorded here.

### containers

1. **G2 against handoff item 2.** The four container labs now have distinct region names (`Container lab: dynamic array, queue, associative array`, `…: queue slices and writes`, `…: reads, defaults, allocation`, `…: delete while walking`; since review round 1 a preset lab is named from the experiment it opens on, so switching its experiment never repeats another lab's name). G2 compares every aria attribute of an interactive with the base, so visuals 3, 8, 16 and 24 FAIL G2 on exactly that attribute and nothing else (proved above). The rename and its e2e update are a separate commit (the one after the redesign commit), so it can be dropped or kept. Keeping it needs a reviewer to accept the G2 difference; dropping it brings back the strict-mode failure of `tests/e2e/f2-lessons.spec.ts`.
2. **Handoff item 1, the `·` dots.** Kept at `/75`, not `/60`: `/60` fails G5 (2.67 to 2.69:1 against the 3:1 floor for a glyph).
3. **Defaults vs written values.** `lesson-figures-1` draws a type's default that nothing wrote (the `0`s of `new[N]`) as neutral glass and a written value as indigo. The interactives draw every element indigo: the model's state holds values only, not where they came from. If the lesson should keep that distinction in the labs too, the model would have to carry it.
4. **Out of scope, left as they were:** the packed/unpacked 3D block (categorical `fixedColors` and a pink highlight) and the mem-block scene; the operation buttons' tones (write cyan, danger and illegal rose: buttons, not the figure); the amber prediction boxes, the checkbox accent and the "Apply and continue" button.

### lesson-figures-1

1. **Default values are drawn neutral, not indigo.** The report's table says an element that holds a value is indigo. Visual 1's contract ("the four `new[4]` cells and the pad cell are drawn alike; the three copied cells are drawn differently") needs a difference between what `new[N](a)` carried over and what the type's default filled in, so this job draws a value the program put there as an indigo cell and a default that nothing wrote (the `0`s of `new[4]`, the pad of `new[4](a)`, the `0`s of `rows[0] = new[4]`) as a neutral glass cell. The x cells of visual 4 are also defaults, but X has its own protected meaning (rose, hatch). If the reviewer wants every element indigo, visual 1 needs another cue for "carried over", and visual 5's row 0 would turn indigo.
2. **Visual 5 has no hue at all.** No part of it has a protected meaning (slots, frames, default zeros, null handles), so it is all neutral glass and is told apart by object against hollow frame. It has depth and two wells, but a reviewer may judge it too quiet; the only candidate for a hue would be the zeros, which leads back to point 1.
3. **Line numbers were held by writing each figure to a fixed number of source lines** (see "Line numbers"), so the four figures pack several elements on one source line. The lines are long but each holds one row of the drawing.

### lesson-figures-2

1. **Visual 15's post is in the tier colour, while visual 1's post and the `$:N` stop in `QueueOperationLab` are neutral.** The shape is the same (cap, shaft, foot, label at the foot), as the brief asked ("the same marker as in visual 1 and the recap"). Here it is the focal part, and the plan's colour table allows the tier colour for "the one focal mark of a hand-drawn figure … if it carries its own label" (DESIGN.md section 14, rule 1); `$:3` is its label. The cost is that the teal post stands beside the cyan "just written" rings, two close hues (about 16° apart in dark mode, and both dark teal-blue in light mode). I made the rings 1.5 wide so the post leads. The alternative is a neutral post raised only by strength and shadow, with no hue and no glow. That would match visual 1 exactly but make the focal part quieter than the rose cells.
2. **The "just written" ring in hand-drawn figures (visuals 13 and 15).** The plan's table says "Value just changed: cyan ring, ▲ … Only as a state in an interactive". The brief asked for the `5` and the written `9` to read as "just written", so they carry the cyan ring. That matches the interactives, where the containers job draws `ring-fig-cyan` on the written cell. The ▲ is left out because it would add a text string. The ring has no legend chip or direct label: the row headings (`After q.insert(1, 5)`, `push_front(9)`, `insert(1, 9)`) are what name the written item.
3. **Visual 17's array bar is neutral, not rose.** Its old rose dashed outline carried no protected meaning: nothing in it is an error, an X or a mismatch. The `✕` stays rose as text. I drew the unwritten slots neutral, like lesson-figures-1's default cells, and kept indigo for the one written value. If the reviewer reads "4 billion words allocated up front" as a mismatch, the bar's outline could take rose again with no word changed.
4. **The `20` in visual 13 is no longer drawn heavier in both rows.** A heavier outline reads as focal, and the figure has no focal part. The `20` is followed instead by the ref pin on Before's `20` and the ref's arrowhead on After's `20`.

### lesson-figures-3

1. **Visual 19 still does not draw the fourth sum** (review round 1: referred to the lead; nothing changed). The description names `a.sum() with (int'(item > 20)) counts 2` and the caption says "(giving 2)", but the drawing had no text for it and a word cannot be added (rule 12). As the planner asked, nothing was added. Drawing it needs a new text string, which is a lesson-text decision.
2. **Visual 19's width gauges and sort-key bars have no key of their own.** The gauge is one square per bit, so `(1b)` is one square and `(32b)` thirty-two; the key bar's length is the key in parentheses out of 15. Both are read from the words beside them. A reviewer should check that they read without a legend.
3. **Visual 19's exact sum is a neutral card with emerald text, while the two wrong sums are rose cards.** That follows the plan's table ("A ✓ line: emerald text at most"). The rose pair draws the eye to the traps; an emerald body on the exact card would balance the panel but go past the table.
4. **Visual 20 sets `data-recap-picture="wide"`, so the recap card now stacks at 768 and 1280.** The picture is centred above the rule at 360 px, and the card is 844 px tall at 768 and 904 px at 1280. Before, the card sat side by side at those widths with the picture at 319 and 279 px (text about 9.2 px at 1280). I did not measure the card's height before. Without the attribute the 12-unit text would be about 10.5 px at 1280.
5. **Visual 20's written `9` has the cyan ring and its post is neutral.** This repeats visual 15's ring, but its post is neutral as in visual 1, because the recap has no focal part (visual 15's post is the tier colour because it is focal there). The same open question as lesson-figures-2's points 1 and 2.
6. **Visual 23's copy is drawn as a dashed rose container.** Rose means discarded or lost in this lesson's table. Here it marks the whole copy, which is thrown away on return; the cells inside stay indigo. A neutral dashed container with only the `✕` note in rose would be the quieter alternative.
7. **The column compositions leave the right part of some panels empty** (visual 19 panels 1, 2 and 4; visual 21; visual 23). The wells span the column. The content keeps the text size of the sibling figures (600 units), as visuals 1 to 17 do. Section 14 says "no empty glass beside a drawing", so a reviewer may want the column rows spread wider.

### lesson-figures-4

1. **Visual 27: the deleted keys are neutral hollow frames, not rose.** The plan's colour table says "Discarded, lost, outdated, deleted: rose". Key 2 was deleted after a match, and deleting a key whose queue is empty is the tracker working as meant. A rose frame on key 2 would sit next to its emerald `✓` and say the opposite. Both deleted keys are drawn alike (hollow, dashed, struck through, no queue), and their notes carry the outcome in rose (key 1) and emerald (key 2). If the reviewer wants the table followed, both frames take `stroke-fig-rose` with no word changed.
2. **Visual 27: `▲ still pending at end: a failure` is rose text, and the focal `C1` is teal.** The cell keeps its role colour (expected), as rule 1 of section 14 asks of a focal part; the note says "a failure", an error, so it is rose. The alternative is a neutral note. Review round 1 upheld the rose note. The `▲` glyph clash is inherited from the base text: `visual-language.md` reserves `▲` (with the cyan ring) for "value just changed", which visuals 3, 7, 13, 23 and the queue labs follow, while visual 27 uses it for a pending failure and visual 1 as a note bullet (`▲ overflow falls off…`, `▲ char-code order…`). The words are protected (rule 12), so changing those glyphs to `✕` or `•` is a lesson-text decision for the lead.
3. **Visual 27: two marks with no words of their own were added**, the key-order rail beside `keys in key order: 1, 2, 3` and the pointer under `front: pop_front() takes this one`. Both are neutral `fig-fx` decoration that the words beside them explain. A reviewer should check that they read without a key.
4. **Visual 28: the source word is drawn to scale (24 bits : 8 bits),** where the old drawing made the dropped part the narrower box. On a phone the kept byte is then 77 units wide, so its labels sit under the word, right-aligned, and the word shows its 32 bit cells; in the column the labels sit inside the fields and a ruler runs under the word. The two compositions place the labels differently.
5. **Visual 29, row 2: the discarded `3` now has a solid rose outline** (the shape visuals 1, 15 and 20 give a discarded cell), where the old drawing had a dashed rose cell. The same row's x cells are dashed rose (with the hatch), so a dashed discarded `3` would sit close to them; the description says only "drops old 3", which the solid struck cell past the post shows. `$:2` sits beside the post, as before, not under its foot as in visuals 1, 15 and 20, because the row's rule line runs under it.
6. **Visual 29: rows 4 to 6 are text only, so in the column about the right 40% of those three wells is empty glass**, and the pictures of rows 1 to 3 end at about x = 470 of 600. Section 14 says "no empty glass beside a drawing". The text keeps the size of the sibling figures. Adding a picture to rows 4 to 6 would add marks the lesson's words do not name, so I did not.
7. **Visual 2's gate id is now `architecture@159`**, while the report's inventory and job list say `architecture@160`. It moved in an earlier commit, not in this job. It has `focus="queue"`, so the gate needs no waiver line for it, but anyone running `--only 'architecture@160'` will get "No visual matches".

### packet-sorter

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

### scoreboard-tracker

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

## Self-review checklist

Rules are numbered as in section 3 of `CODEX-TASK-2-2026-11-20.md`. Each cell becomes "ok" or a note with what changed.

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 · Tray, conveyor, filing cabinet | new viewBoxes (600 × 375, 336 × 390); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; text 12 to 14.5 units in the column, 11.5 to 12.5 on a phone; G6: 0 under 11 px at 390 | ok: no legend; ✕ and ✓ notes carry their colour beside the part | contract above, every sentence true | panels and containers are wells; cells, drawers and the post are lit objects (card base, gradient body, rim, shadow) | before 10.5 units capped at 420 px (≈10.3 px at 390); now ≥ 11.6 px at 390 and ≥ 12.4 px at 1280; G5 min text 5.70:1 | ok: hand-drawn | cyan (copied), amber (stop), violet (keys) removed; indigo values, neutral defaults, keys, belt and stop, rose lost item | ok: no states | ok: no glow (no focal part) | ok: no ramp | no title strip; all 34 strings in order (G2: 0 differences) |
| 2 · Which container? Three questions, asked in order | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 3 · Container lab (opens on the dynamic array) | ok: no size or position changed; looked at 390, 768, 1280, 1440 both themes; G11, G12 pass | ok: HTML text, 12 px and up (G6: none under 11 px at 390) | ok: no legend; every hue is labelled in place (▲ "just changed", ✕ discarded, ⚠ Warning (required)) | caption table above | cells are lit objects (body gradient, rim, shadow), the state card a well, the written cell raised | ok: G5 min 6.39:1 text, 5.14:1 marks (first round); compared with BEFORE at every width | `ValueChip` replaced by `ElementCell` with the same box and aria; `SegmentedControl`, `CodeTrace`, `PredictionPrompt` untouched (kit) | int values indigo (0 and 1 no longer bit colours); bound, free slots, ▶ neutral; warning token for warnings | written raised + ring + ▲; discarded rose ✕; G15 pass | ok: no glow on cells; G17 pass | n/a (no ordered scale) | ok: no words added; G2 differs only by the region name (item 2) |
| 4 · Element strips for buffer[] and lens[] | new viewBoxes (600 × 276, 336 × 234); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px at 390 | ok: no legend; the ✕ note is rose beside the rose row | contract above, every sentence true; "hatched and dashed" kept on every x cell | buffer and lens strips sit in two wells; cells are lit objects; the focal row is raised (shadow 6) | before 10.5 units capped at 420 px and the `x` on the hatch; now larger, `x` on a knockout; G5 min text 5.90:1 | ok: hand-drawn | cyan (values) changed to indigo (multi-bit value); x stays rose with its hatch; `'{}` frame neutral | ok: no states | glow under the focal row only; its dashed outline measured ≥ 3:1 (G17: 0 findings) | ok: no ramp | no title strip; all 32 strings in order (G2: 0 differences) |
| 5 · Ragged rows and class-handle slots | new viewBoxes (600 × 234, 336 × 217); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px at 390 | ok: no legend, no hue | contract above, every sentence true; unsized rows stay hollow | two wells; the outer array is a well of slots; cells, slots and handles are lit objects; the unsized frames stay flat on purpose | before 10.5 units capped at 420 px; now larger at every width; G5 min text 7.50:1 | ok: hand-drawn | cyan (row 0) and amber (null handles) removed: no part here has a protected meaning, so all neutral; told apart by solid object against hollow dashed frame | ok: no states | ok: no glow (no focal part) | ok: no ramp | no title strip; all 20 strings in order (G2: 0 differences) |
| 6 · Queue anatomy: two constant-time ends | new viewBoxes (600 × 170, 336 × 135); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px at 390 | ok: no legend; `✓ O(1)` is its own label | contract above, every sentence true | the queue body is a well, the cells and the two port plates are lit objects | before 10.5 units capped at 420 px; now larger at every width; G5 min text 5.68:1 | ok: hand-drawn | cyan cells changed to indigo (multi-bit values); amber tick changed to neutral; emerald only on the ✓ text | ok: no states | ok: no glow (no focal part) | ok: no ramp | no title strip; all 18 strings in order (G2: 0 differences) |
| 7 · Queue lab, four calls in a row (`initialScenario='mixed'`) | ok | ok | ok | caption table above | step well, objects | ok (G5 pass) | kit untouched | shift chips amber → neutral glass; 0 and 1 indigo | written raised ▲ | ok | n/a | ok (G2 pass) |
| 8 · Container lab preset: queue slices and writes (`initialPreset='slices'`) | ok as above; phone track unchanged | ok | ok: no legend; the sentence under the track names "dashed" | caption table above | handles lit and raised, cells objects, track a well | `·` raised from `/60` to `/75` to reach 3:1; G5 min 3.62:1 marks | kit untouched | track cells cyan → indigo; handles cyan as cursor; off-track handle cyan dashed (was rose) | handle focus ring kept; G15 pass | handle glow 12 px at `--fig-glow`; outline 2 px holds (G17 pass) | n/a | ok (G2 as above) |
| 9 · Same value, different references | new viewBoxes (600 × 212, 336 × 212); looked at 390, 768, 1280 and 1440 in both themes; G11 and G12 pass | two compositions; text 12 to 14.5 units in the column, 11.5 to 12.5 on a phone; G6: 0 under 11 px | ok: no legend; each note is coloured like its ✓ or ✕ and sits at the end of its pin | contract above, every sentence true | rows are wells and `q` is an inner well; cells are lit objects; the ghost is raised (shadow 6) and glows | before: 10.5 units capped at 420 px (≈10.2 px at 390); now ≥ 11.5 units on a phone and ≈ 15.6 px at 1440; G5 min text 5.69:1 | ok: hand-drawn | cyan cells → indigo (multi-bit values); ghost and its ref rose (outdated); valid-ref pin neutral, its note emerald text | ok: no states | glow under the focal ghost only; its dashed outline measured ≥ 3:1 (G17: 0 findings) | ok: no ramp | no title strip; all 15 strings in order (G2: 0 differences) |
| 10 · Two consumers, one queue: wait and pop are two steps | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 11 · A mailbox: get() waits and removes in one call | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 12 · Array sandbox, queue scene (`initialScene="queue"`) | ok: 2D zoom only in the two-column layout (it first added 6 px at 1280, fixed); heights below | ok | ok | caption table above | 2D: well and objects; 3D: lit cubes, side faces, lifted written cube | ok (G5 pass); 3D labels larger on screen | `MemBlockScene` untouched | cubes: cyan values/pink highlight/emerald keys → indigo/cyan/slate tokens | written cube cyan, emissive, lifted | ok | n/a | ok (G2 pass) |
| 13 · Saved index vs ref across q.insert(1, 5) | new viewBoxes (600 × 242, 336 × 218); looked at 390, 768, 1280 and 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px | the cyan ring has no chip or label of its own (see "Needs a reviewer decision" 2); notes coloured like their glyph | contract above, every sentence true | one well; cells are lit objects with shadows | before: 10.5 units capped at 420 px; now larger at every width; G5 min text 5.64:1 | ok: hand-drawn | cyan cells → indigo; amber `5` → indigo with the cyan "just written" ring; connectors neutral, told apart by dash and path | the ring is the "just written" state and reads in both themes | ok: no glow (no focal part) | ok: no ramp | no title strip; all 20 strings in order (G2: 0 differences) |
| 14 · Queue lab, bounded comparison (default opening) | ok: the cursor step keeps its box (border 2 + padding 11) | ok | ok | caption table above | final and step wells, objects, cursor step raised | ok: G5 min 4.70:1 text; the phone warning chip fixed (was 1.68:1) | kit untouched | first divergence amber → cyan cursor; `≠ contents differ` rose; final bq card amber → neutral | cursor step + tag; `aria-current` kept | cyan glow on the cursor step only; G17 pass | n/a | ok (G2 pass) |
| 15 · Full bounded queue: int q[$:3] | new viewBoxes (600 × 236, 336 × 270); looked at 390, 768, 1280 and 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px | ok: no legend; `$:3` labels the post; ✕ notes rose beside the rose cells | contract above, every sentence true | one well; belts, cells and the post are objects; the post is raised (shadow 6) and glows | before: 10.5 units capped at 420 px; now larger at every width; G5 min text 5.42:1 | ok: hand-drawn | amber bound → the tier colour on the focal post only; amber 9s → indigo with the cyan ring; cyan cells → indigo; discarded cells rose | the ring is the "just written" state, 1.5 wide so that the post leads | glow under the post; its outline holds 3:1 (G17: 0 findings) | ok: no ramp | no title strip; all 24 strings in order (G2: 0 differences) |
| 16 · Container lab preset: reads, defaults, allocation (`initialPreset='access-semantics'`) | ok | ok | ok | caption table above | Before/After wells, cells objects | ok: G5 min 4.74:1 | kit untouched | Before at rest, After full; cyan only for the new entry and its line | new entry raised ▲; G15 pass | ok | n/a | ok (G2 as above) |
| 17 · 32-bit address space: sparse vs contiguous | new viewBoxes (600 × 250, 336 × 226); looked at 390, 768, 1280 and 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px | ok: no legend; ✓ and ✕ notes coloured like their glyph | contract above, every sentence true | two wells; the bar and the entry are objects; the entry is raised (shadow 6) and glows; the `'h2000` box stays flat and hollow on purpose | before: 10.5 units capped at 420 px; now larger at every width; G5 min text 5.68:1 | ok: hand-drawn | violet entry → indigo (a 32-bit value); amber `'h2000` box → neutral dashed; rose bar → neutral glass, with only its `✕` note rose | ok: no states | glow under the focal entry only; its outline holds 3:1 (G17: 0 findings) | ok: no ramp | no title strip; all 10 strings in order (G2: 0 differences) |
| 18 · Array method explorer | ok: default layout unchanged in size (well padding taken from the gaps); looked at 390, 768, 1280, 1440 both themes; G11, G12 pass; heights below | ok: HTML text; value 16 → 18 px, type 12 → 14 px, error 12 → 14 px; nothing smaller; G6 none under 11 px | ok: no legend; each hue is labelled in place (`selected` + sr text, ✕ Overflow, ✕ Compile error, ✓) | caption table above; "chosen chips outlined" made true | cells are lit objects in a well; the value plate raised and glowing; result in a well; panel `fig-panel` | ok: G5 min 6.10:1 text, 4.50:1 marks; compared with BEFORE at every width | `ValueChip` replaced by `ElementCell` (same box and aria; kit request 1); `CodeTrace`, `PredictionPrompt`, `SegmentedControl` untouched | type chip indigo → neutral glass; elements and value indigo (0 and 1 no longer bit colours); cyan only for selected; rose overflow and error; emerald ✓; cyan button border → neutral; amber note → `text-warning` | selected: ring + raise + full vs 40%; error rose ✕; overflow rose ✕; fits emerald ✓; G15 pass | glow only on the focal plate (indigo, or rose for an error); outline `border-2` holds, G17 pass | n/a (no ordered scale) | ok: no word added or removed; G2 0 differences |
| 19 · What with (...) does to bit [7:0] a[$] | new viewBoxes (600 × 382, 336 × 410); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; text 12 to 14.5 units in the column, 11.5 to 12.5 on a phone; G6: 0 under 11 px | no legend: the gauges and key bars are read from the `(8b)` and `(3)` labels beside them (see "Needs a reviewer decision" 2); ✕ and ✓ results coloured like their glyph | contract above, every sentence true except the fourth sum, not drawn as before | panels and arrays are wells; cells and cards are lit objects with shadows | before: 10.5 units in 340, capped at 420 px (≈10.3 px at 390, 13 px at 1440); now ≥ 11.5 px at 390 and ≈ 15.6 px at 1440; G5 min text 5.38:1 | ok: hand-drawn | cyan, violet and amber categories removed; values indigo; filtered-out 15 neutral; wrong sums rose, exact sum neutral with emerald text | ok: no states | ok: no glow (no focal part) | ok: no ramp; key bars grow with the key in both themes (dark bar on light, light bar on dark) | no title strip; all 26 strings in order (G2: 0 differences) |
| 20 · Recap picture: three containers, three rules | new viewBox (320 × 260); `data-recap-picture="wide"`; card looked at 768 and 1280, picture at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | one composition; text 12 to 13 units in 320, ≈ 11.85 px at 390 (316 px) and 13.5 px at 360 px; G6: 0 under 11 px | ok: no legend; `✕ discarded` rose beside the rose cell | contract above, every sentence true | three wells, inner wells for the array and the cabinet; cells, drawers, belt and post are objects | before: 10.5 units, ≈ 9.2 px at 1280 (279 px picture); now ≥ 11.85 px at every width; G5 min text 6.57:1 | ok: hand-drawn (the card is kit and was not touched) | cyan cells → indigo; x cells rose hatch as visual 4; amber bound → neutral post; violet keys → neutral drawers; discarded cell rose | the cyan ring on the written 9, as in visual 15 | ok: no glow | ok: no ramp | no title strip; all 23 strings in order (G2: 0 differences) |
| 21 · Dimension order, and $high against $right | new viewBoxes (600 × 354, 336 × 332); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; text 12.5 to 13.5 units in the column, 11.5 on a phone; G6: 0 under 11 px | ok: no legend; each range has its ✓ or ✕ note under it in the same colour | contract above, every sentence true | two wells; the declaration boxes and the keys are lit objects; the variable-size `[$]` and the `2147483647` box stay hollow and flat on purpose | before: 10.5 units in 340 capped at 420 px; now larger at every width; G5 min text 5.67:1 | ok: hand-drawn | amber, violet, cyan and rose boxes removed; `bit [31:0]` indigo (32-bit value); keys and dimensions neutral; ✓ range emerald, ✕ range rose | ok: no states | ok: no glow | ok: no ramp | no title strip; all 21 strings in order (G2: 0 differences) |
| 22 · Array select explorer, query functions (`mode="query" preset="query-functions"`) | ok: no position or size changed (the 2 px outline takes 1 px of padding); looked at 390, 768, 1280, 1440 both themes; G11, G12 pass; heights unchanged | ok: HTML text, no size changed; G6 none under 11 px | ok: no legend; cyan is named by the chosen radio ("dimension N") and the column's own title | caption table above; all true | chosen column: opaque base, cyan body gradient, rim, raised shadow, glow; resting columns: card base, quiet gradient, rim, resting shadow; chips: rim and 1 px shadow | ok: G5 min 6.22:1 text, 4.07:1 marks; compared with BEFORE at every width | n/a: this mode draws no kit part (`SegmentedControl` and the frame untouched) | violet key chips → neutral; literal `border-cyan-500` → `border-fig-cyan`; cyan only for the chosen dimension | chosen column lifted, 2 px, cyan, glowing; others resting; beyond the last: none lit; G15 pass | glow spread −2 px, outside the 2 px outline; G17 pass (focal outline ≥ 3:1 in every view) | n/a (no ordered scale) | ok: no word added or removed; G2 0 differences |
| 23 · By value and by ref: zero_first(q) | new viewBoxes (600 × 236, 336 × 216); looked at 390, 768, 1280, 1440 in both themes; G11 and G12 pass | two compositions; G6: 0 under 11 px | ok: no legend; `▲ write lands here` is cyan like the ring it names; ✕ note rose beside the rose container | contract above, every sentence true | two wells; q's arrays are inner wells; cells are lit objects; the copy's container is a dashed outline on purpose | before: 10.5 units in 340 capped at 420 px; now larger at every width; G5 min text 6.37:1 | ok: hand-drawn | amber written 0 → indigo with the cyan ring; cyan cells → indigo; the copy's container rose (discarded); ref pin neutral | the ring is the "just written" state in both halves | ok: no glow | ok: no ramp | no title strip; all 18 strings in order (G2: 0 differences) |
| 24 · Container lab preset: delete while walking (`initialPreset='delete-walk'`) | ok | ok | ok | caption table above | well, objects, focal key raised, Undefined panel raised | ok (G5 pass) | `PlaybackControls`, `CodeTrace` untouched | ▶ neutral; size 0 hollow dashed; Undefined rose | focal key heavier and raised; G15 pass | glow on the focal key and the Undefined panel only; G17 pass | n/a | ok (G2 as above) |
| 25 · Control flow of add_expected, check_actual, and final | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 26 · Expected-by-ID tracker walkthrough (`variant="plain-sv" traffic="f2b-lesson"`) | ok: no font size or position of a neighbour changed; the stage's padding and border hang into the gaps, the focal panel's 2 px outline gives back 1 px of padding; looked at 390, 768, 1280, 1440 both themes; G11, G12 pass; heights below | ok: HTML text; no size changed (12 px chips and lists, 14 px headings); G6 0 under 11 px | ok: no legend; every hue is named in place (EXP and ACT in screen-reader text as before, "front", ✓ match, ✕ MISMATCH, ▲ pending) | contract table above, every sentence true | stage is a well; panel raised (focal); drawers, items, responses, counters lit objects with rim and shadow; tracks recessed; frame `fig-panel` | ok: G5 min text 5.54:1, marks 5.78:1; compared with BEFORE at every width: same sizes, error lines now on plates | ok: not kit-drawn; `comparisonStyles` replaced by figure tokens of the same meanings (kit request 1); `CodeTrace`, `SegmentedControl` untouched | key, panel, counters neutral; items teal (expected); responses sky (actual); match emerald; mismatch, unexpected and pending rose; next call cyan (active, as in the code panel); no hue on structure | next call: cyan edge and body, raised, against flat calls to come and glass calls run; errors rose plates with ✕; match emerald ✓; deleted hollow dashed and struck; G15 pass (the `aria-current` li is skipped by G15, looked at in both themes) | no glow anywhere (neutral focal part); the 2 px focal outline holds: G17 16 views, 0 findings | n/a (no ordered scale) | ok: no word added or removed; G2 0 differences |
| 27 · exp_by_id after the requests and after the responses | new viewBoxes (600 × 386, 336 × 316); looked at 390 and 1440 in both themes at full size, 768 and 1280 on the compare sheets; G11 and G12 pass | two compositions; 13.5 to 14 units in the column, 11.5 to 12 on a phone; G6: 0 under 11 px | ok: no legend; the teal dashed items match the tracker's EXP chips; ✕, ✓ and ▲ notes carry their colour beside their row | contract above, every sentence true | panels, cabinet and queues are wells; drawers and items are lit objects; the focal `C1` is raised (shadow 6) | before ≈13.0 px at 1280 and ≈10.2 px at 390; now ≈14 px at 1280 and ≥11.6 px at 390; G5 min text 5.69:1 | ok: hand-drawn | violet keys → neutral; cyan items → teal (expected); amber `C1` → teal at full strength (focal); rose deleted-key frames → neutral (notes keep rose and emerald) | ok: no states; deletion is drawn by shape (hollow, dashed, struck) | glow only under the focal `C1`; G17: 16 views, 0 findings | ok: no ramp | no title strip; all 18 strings in order (G2: 0 differences) |
| 28 · Narrow traversal variable and narrow key type | new viewBoxes (600 × 300, 336 × 272); looked at 390 and 1440 in both themes at full size, 768 and 1280 on the compare sheets; G11 and G12 pass | two compositions; 13 to 14 units in the column, 11.5 to 12 on a phone; G6: 0 under 11 px | ok: no legend; `dropped` is rose beside the rose field; the ✕ notes rose | contract above, every sentence true | each strip a well; both fields lit objects with rim and shadow | before ≈13.0 to 13.6 px at 1280 and ≈10.2 px at 390; now ≈14 px at 1280 and ≥11.6 px at 390; G5 min text 6.36:1 | ok: hand-drawn | amber and violet kept boxes (a category) → indigo (multi-bit value) in both strips; dropped bits rose (lost) | ok: no states | ok: no glow (no focal part) | ok: no ramp | no title strip; all 14 strings in order (G2: 0 differences) |
| 29 · One-glance recall: dynamic structures | new viewBoxes (600 × 414, 336 × 341); looked at 390 and 1440 in both themes at full size, 768 and 1280 on the compare sheets; G11 and G12 pass | two compositions; 13 to 14.5 units in the column, 11.5 to 12.5 on a phone; G6: 0 under 11 px | ok: no legend; every mark repeats a shape the lesson's earlier figures introduce | contract above, every sentence true | six wells; cells, post and drawers lit objects | before 9.5 to 11 units (≈11.7 to 13.6 px at 1280, ≈9.3 to 10.7 px at 390); now ≈13.5 to 15 px at 1280 and ≥11.6 px at 390; G5 min text 6.57:1 | ok: hand-drawn | cyan values → indigo; amber bound line → neutral post; violet keys → neutral drawers; x cells and the lost 3 rose | ok: no states | ok: no glow (no focal part) | ok: no ramp | no title strip; all 29 strings in order (G2: 0 differences) |
| 30 · Pick the container (`PacketSorterGame`) | ok: no position, size or viewBox changed; looked at 390, 768, 1280, 1440 both themes; G11, G12 pass; 80 of 80 captures the same size as BEFORE | ok: HTML text, no size changed; G6 none under 11 px | ok: no legend; every state colour has its badge in words (✓ best choice, ✕ your choice) | caption table above; all true | default plates gained the resting shadow (rim and neutral body were there); the pick gained the raised shadow and kept its rim (was flat); best option rests; reveal and stage wells unchanged | ok: no text smaller or fainter; badges no longer split mid-phrase at 390 and 768; G2 0 differences | n/a: no kit part in this deck | ok: no new colour; neutral plates (no role), emerald match, rose mismatch, cyan only for a locked pick in step-2 decks (not in this deck) | pick raised and 2 px, best lit at rest, others dimmed and flat; wrong pick rose ✕, best emerald ✓, in both themes; G15 pass | ok: no glow added; outlines unchanged (fig-emerald, fig-rose at 2 px on the pick) | n/a (no ordered scale) | ok: no word added or removed |
| 31 · Checker A against checker B (`compare={["in-order", "per-id"]}`) | ok: as 26; the two panels keep their width and the side-by-side switch point; G11, G12 pass | ok: as 26; G6 0 under 11 px | ok: as 26 | contract table above, every sentence true | stage a well; both panels lit glass at rest (1 px outline, rim, 3 px shadow); drawers, items, plates as 26 | ok: G5 min text 5.49:1, marks 5.38:1; compared with BEFORE | ok: as 26 | as 26; both checkers are bench code, so neither panel takes the testbench amber (it would say nothing, as the plain-SV code shows no TB tags) | as 26 | no glow; no focal part (declared in the report); G17 0 views | n/a | ok: G2 0 differences |

## Independent review and closing (2026-12-06)

Four reviewers looked at the rendered lesson on one shared capture set (every visual, every state, four widths,
both themes): two for design and truth (visuals 1 to 16 and 17 to 31), one for robustness, the gate log and the
whole page, and one for art direction on the before and after sheets. None of them drew any part of the lesson.

- All 65 decisions the drawers had listed under "Needs a reviewer decision" were upheld.
- The reviewers raised 20 findings: 3 faults, 11 minor issues and 6 notes for the diagram kit.
- Fixes were made per component, then checked by a reviewer who had not made them, with one closing round.

| Finding | Visual | Severity | What | Outcome |
|---|---|---|---|---|
| F1.1 | 3 | fault |  | fixed |
| F1.2 | 12 | minor |  | fixed |
| F2.1 | 20 | fault |  | fixed |
| F2.2 | 17 | minor |  | fixed |
| F2.3 | 19 | minor |  | accepted by the lead (ruling 3) |
| F2.4 | 24 | minor |  | fixed |
| F3.1 | page | fault |  | fixed by the lead (ruling 1) |
| F3.2 | 8 | minor |  | fixed |
| F3.3 | 27 | minor |  | fixed |
| F3.4 | 18 | minor |  | fixed |
| F3.5 | 14 | minor |  | fixed |
| F4.1 | 24 | minor |  | fixed |
| F4.2 | 12 | minor |  | fixed |
| F4.3 | 26 | minor |  | fixed |
| R1.1 | 3, 12, 24 | minor (from the first check) | Focal tray had no inner room: label and wrapped chips sat on its rim | fixed |
| R1.2 | 12, 24 | minor (from the first check) | Top-aligned well leaves the left column empty under it at two-column widths | accepted by the lead (ruling 4) |
| R1.3 | 15, 20 | fault (from the first check) | Strike bars were dropped in forced colours | fixed |
| R1.4 | 18 | minor (from the first check) | Selection ring sat too close to its chip | fixed |
| C1 | 3, 12, 16, 24 | minor (from the closing check) | The new tray ran 3 to 4 px inside the card outline and crowded the lines above and below it | fixed by the lead (ruling 2) |
| C2 | 15 | gate (from the closing check) | G12 counted the solid strike bars as marks that cross their label | fixed by the lead (ruling 5) |

### Lead rulings

1. **Region names (G2).** The four container labs now have four accessible names, so a screen-reader user can
   tell them apart and the end-to-end test finds exactly one. No visible word changed. The gate could not record
   an accepted change of an accessible name in an interactive, so G2 stayed at 16 differences. The gate now asks
   the exceptions file about each changed accessible name (`onlyAcceptedNames` in
   `scripts/figure-gates/released.cjs`, with a unit test); any other difference in an embed's words still fails.
   Eight entries record the four names in both themes.
2. **Tray clear of the card outline.** The tray under a strip now reaches 6 px past the strip at the sides and
   4 px above and below (it was 8 and 6). Its rim is 6 px inside the card outline and clear of the label above
   and the line below. No embed changed height.
3. **Visual 19, the fourth sum.** The figure's description and caption say that
   `a.sum() with (int'(item > 20))` gives 2. The drawing shows three cards and not this one. The sentence is
   true of the code and was there before the redraw. It stays as it is. If the figure is drawn again, add the
   fourth card.
4. **Empty column under the 2D well (visuals 12 and 24).** At two-column widths the well now hugs its strip and
   the space under it is empty beside the taller controls. Filling it would change the embed heights. Accepted;
   the reviewer marked it optional.
5. **Strike-through bars.** A struck value is crossed by a thin solid bar that stays visible in forced colours.
   The bar carries `data-fig-strike`, and G12 does not count a declared strike against the label it crosses
   (DESIGN.md, section on figure classes). Text decoration is not used, because in the monospace face the line
   fell on the 4's own crossbar.
6. **The three G7 paints** on the "Next scenario" button of `ScenarioSorter` come from the contrast release that
   is already live, not from this lesson. The gate's shade-only rule in this release clears them.

### Notes for the diagram kit

These are not faults of the lesson. They go to the kit backlog.

- Visual 2: Focal queue node barely marked in light mode; off-screen at 390.
- Visual 10: SequenceDiagram cannot show its focal message; right lifeline off-screen at 390.
- Visual 25: Kit block diagram still needs a sideways scroll at 390.
- Visual 10: Sequence diagrams: lifelines, low-contrast marks, label crossings, no focal.
- Visual 2: Phone width: the focal node opens off screen.
- Visual 11: Sequence diagram cannot mark the message the caption is about.

### Gates on the release candidate

- **Full gate** (`--base 7195ee2b`, normal load): 16 of 17 gates passed. G1 37 of 37 rendered. G2 0 differences
  (the 16 accepted region names are listed as KNOWN). G5 2400 texts (lowest 5.16:1), 1828 marks (lowest 3.62:1),
  none under its floor. G6 0. G7 0 new literal paints (1 shade-only). G8 231 embeds on 18 pages, none outside
  4 px. G10 0 page errors or overflows. G11 to G17 0 findings.
- **G9** failed on a type error in the figure tracker's test, not in the lesson. It is fixed: the type check is
  clean and the tracker's tests pass. The gate itself was not run again after that fix; the release script runs
  the type check, lint and the unit suite.
- **Heights** (this lesson and the Core Data Types index, desktop, mid and phone): none over 4 px.
- **Shared components in other lessons** (`--only`, 6 runs): 3 pass. 3 fail exactly as they did before this
  lesson was drawn: `SystemVerilog3DVisualizer@1128` in the Core Data Types index (G15, the `mem[5]` chip at
  2.45:1), and the UVM variant of `ScoreboardMatchingVisualizer` at `@407` in A-UVM-6 and `@523` in E-RISCV-1
  (G5, G6, G11, G14, same counts).
- **Unit tests** of the five changed components and the gate: 124 passed.
