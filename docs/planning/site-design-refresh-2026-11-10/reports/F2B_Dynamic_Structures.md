# F2B: Dynamic Structures

Lesson file: `content/curriculum/T1_Foundational/F2B_Dynamic_Structures/index.mdx`. Route: `/curriculum/T1_Foundational/F2B_Dynamic_Structures/index`.

## Status

Plan only, written on 2026-12-04 on branch `figures/dynamic-structures` (cut from `7195ee2b`). No lesson source and no component was edited for this plan; nothing was drawn, gated or measured. The plan was written from the lesson file, the component sources, their git history and the before crops of visuals 2, 12, 22 and 30. Every row of the checklist is pending.

- 31 visuals: 15 hand-drawn, 4 kit figures, 12 interactive embeds of 7 components.
- 4 kit figures are kit-drawn. One takes a `focus`; the other three take no lesson edit.
- 3 components already have the new look from earlier lessons (`SystemVerilog3DVisualizer`, `ArraySelectExplorer`, `ScenarioSorter` behind `PacketSorterGame`). Their jobs prove this lesson's presets.
- 6 lesson-file edits are listed below, not applied.

## Baseline

A separate step was capturing the base at `7195ee2b` while this plan was written. When the plan was finished the worktree held `F2B_Dynamic_Structures.7195ee2bc9cd.base.json` (untracked) and 31 crops per theme under `test-results/design-previews/codex/F2B_Dynamic_Structures/before/`: `01` to `28` and `35` to `37`. The gate numbers 37 source instances; `29` to `34` are the six question cards, which it lists as controls. Visuals 1 to 28 here have the gate's numbers; visuals 29, 30 and 31 are the gate's 35, 36 and 37.

## Visual inventory and teaching intent

The gate id is what `--only` takes: the component or figure key plus the line in the current file. Lines are those of the file at `7195ee2b`; they move as the lesson file is edited.

| # | Gate id | Name | Kind | Component | One idea | Focal part | Look now |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `drawing@20` | Tray, conveyor, filing cabinet | hand-drawn | the lesson file (hand-drawn `<svg>` in a `<figure>`) | The three containers as a tray, a conveyor with an end stop and a filing cabinet, each drawn where its rule bites: `new[N]` swaps the tray, the stop drops what does not fit, the cabinet files by character code. | none named (three panels of equal standing, one per container) | old look |
| 2 | `architecture@160` | Which container? Three questions, asked in order | kit | diagram kit, `<ArchitectureDiagram>` (`BlockDiagram`) | Ask three questions in order; the first yes picks the container. | the `queue` node (caption: "lands on the queue: give it a bound"); declared with `focus="queue"`, see the edit list | kit-drawn |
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

After the redraw: pending.

### 2 · Which container? Three questions, asked in order · line 160

Gate id `architecture@160`. Kind: kit. Look now: kit-drawn.

Line 158, prose:

> Ask three questions, in this order. The first yes picks the container.

Line 162, caption:

> Start at the top; the first yes picks the container. A FIFO of fixed depth answers no to the first question, because its slots are not all in use, and lands on the queue: give it a bound. When a job has two parts, combine containers: an associative array of queues finds an ID by key and keeps arrival order inside each ID.

Holds today:

- The three questions sit in the left column, top to bottom; each `yes` arrow goes right to a container and each `no` arrow goes down.
- The queue node's second line reads `stim_q [$]; fixed depth: add [$:N]`, which is the caption's "give it a bound".
- Every arrow is dashed (style `causal`) and labelled yes or no; `legend={false}`, so there is no key.

Note. No node takes a role: the seven nodes are questions and kinds of container, which are concepts, not components (DESIGN.md section 13, decision procedure, step 1).

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

### 7 · Queue lab, four calls in a row (`initialScenario='mixed'`) · line 457

Gate id `QueueOperationLab@457`. Kind: interactive. Look now: old look.

Line 455, prose:

> Put the table to work on a whole sequence. The lab below starts from `int q[$] = '{1, 2, 3};` and runs four of these calls in a row. Commit to the final contents of `q` and to what `pop_back()` returned, then step through the calls and watch which items change index at each one.

Holds today:

- Before the reveal: the program (`int q[$] = '{1, 2, 3};`, `int v;`, four calls) and one prediction about the final `q` and the value `pop_back()` returned. No drawing yet.
- After the reveal: step controls, the `q` strip for the step with ▲ on the cells it wrote, the returned value, a list `Index shifts` (`value: [from] → [to]`) or "No surviving item changed index.", and the Why sentence.

Note. The first state with a drawing is the state after the reveal; the gate's pixel floor is read there (CODEX-TASK-2 section 7.2, item 3).

After the redraw: pending.

### 8 · Container lab preset: queue slices and writes (`initialPreset='slices'`) · line 488

Gate id `DynamicStructureVisualizer@488`. Kind: interactive. Look now: old look.

Line 486, prose:

> Once you have checked your eight answers, try bounds of your own on the same `'{10, 20, 30, 40}`. Drag the `a` and `b` handles, or type an index, and predict the slice before the lab shows it; in write mode, predict whether `q[i] = v` updates an item, appends or is ignored. Notice which handle positions give the empty queue.

Holds today:

- The track card reads `q = '{10, 20, 30, 40} · $ = 3`; handles `a` and `b` (slice mode) or `i` (write mode) sit above a row of index columns, each with its index under it.
- Columns inside 0..$ are solid cells with their value; columns outside are dashed, reading `·`, and index 4 reads `$+1`. The component's own sentence under the track says "Dashed cells lie outside 0..$.": those cells must stay dashed.
- Fields `a` and `b` (or `i` and `v`) take a typed index; a group of example buttons (`Lesson examples`) sets them.

Note. `initialKind='queue'` has no effect here: a valid `initialPreset` opens the preset lab. The track has fewer, wider columns on a phone (`useTrackRange`), so 390 is a different view from 768 and up.

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

### 16 · Container lab preset: reads, defaults, allocation (`initialPreset='access-semantics'`) · line 750

Gate id `DynamicStructureVisualizer@750`. Kind: interactive. Look now: old look.

Line 748, prose:

> Test these rules before you read the summary table further down. In the lab, pick a statement (a read, a write, `a[k]++`, `a[k] += 2`, a `ref` argument, `exists()` or `delete()`), a key and the element type (`int` or `logic [7:0]`), and switch the declared default on or off. Then switch the element type to `logic [7:0]` and notice what a missing-key read returns now. For each combination, predict the value, whether a warning is required, and `num()` afterwards; then notice whether an entry appeared.

Holds today:

- Controls for the statement (read, write, `a[k]++`, `a[k] += 2`, a `ref` argument, `exists()`, `delete()`), the key, the element type (`int`, `logic [7:0]`) and the declared default.
- Before the reveal: the statement under test and the strip `Before · num() = 1`. Three predictions: value, warning, `num()` afterwards.
- After the reveal: the strip `After · num() = n` with ▲ on a new entry, and one of "An entry appeared.", "No entry appeared.", "An entry was removed."

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

### 22 · Array select explorer, query functions (`mode="query" preset="query-functions"`) · line 1098

Gate id `ArraySelectExplorer@1098`. Kind: interactive. Look now: new look already.

Line 1096, prose:

> Now drill it. The explorer below holds the five arrays from the prediction above, plus `exp_by_id` and the queue under one of its keys, `exp_by_id[5]`: pick an array and a dimension number, predict all eight functions, then check. Does `$right` on the associative array change between keys 5 and 9 and no keys at all? What happens when you ask about dimension 2 of `exp_by_id`?

Holds today:

- The `Array` control holds seven arrays: the five from the prediction, `bit [31:0] exp_by_id [int][$]` and `exp_by_id[5]: the queue under key 5`. The `Dimension number` control has one choice per dimension and one beyond the last.
- Opens on `int f [7:0]`, dimension 1: two columns, `dim 1: [7:0] unpacked` (outlined as the chosen one) with chips [7] to [0], and `dim 2: [31:0] packed`.
- A form with the eight calls; after the check each has ✓ or ✕, its value and the reason. Dimension 2 of `exp_by_id` gives a rose ✕ summary.

Note. New look already: the frame, the stage and the columns took the figure tokens with Core Data Types (commit `815e425e`). Left in this mode: `border-violet-500/60 bg-violet-500/10` on the key chips (violet means design), `border-cyan-500` on the queue chips when dimension 2 is chosen, and no `data-fig-focus`. The amber of the prediction form is the protected meaning of amber there.

After the redraw: pending.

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

After the redraw: pending.

### 24 · Container lab preset: delete while walking (`initialPreset='delete-walk'`) · line 1209

Gate id `DynamicStructureVisualizer@1209`. Kind: interactive. Look now: old look.

Line 1207, prose:

> The lab runs this cleanup on the same keys 1, 4 and 9 three ways: `foreach` with a `delete` inside it, the two-pass `find_index` version above, and a one-pass `first()`/`next()` walk. The lab opens on the `first()`/`next()` walk; start with `foreach`. Answer the predictions where `foreach` and the `first()`/`next()` walk stop, and notice which one the lab marks undefined (§12.7.3). For the `first()`/`next()` walk, one fact helps: `next(id)` finds the smallest key greater than `id`, even if `id` itself was just deleted (§7.9.6). The `first()`/`next()` walk returns in Push Further.

Holds today:

- The `Cleanup strategy` control has the three ways and opens on `first()/next() walk`.
- The state card shows the `exp_by_id` strip: one chip per key, reading `[key] size n` (keys 1, 4 and 9 at the start), ▶ before the key `id` holds, and the line `id = …`.
- A step that has a prediction asks before it shows its result.
- In `foreach + delete` the last frame is a dashed panel headed `Undefined (§12.7.3)`.

After the redraw: pending.

### 25 · Control flow of add_expected, check_actual, and final · line 1238

Gate id `architecture@1238`. Kind: kit. Look now: kit-drawn.

Line 1240, caption:

> Dashed arrows trace control flow through each procedure: (a) allocate and enqueue on a request, (b)–(d) guard with exists(id), pop, compare, and delete empty queues on a response, and (e) flag any leftover keys in final.

Holds today:

- "Dashed arrows": all six edges have style `causal`, which the kit draws dashed.
- (a) on the arrow from `add_expected(id,d)` to `create [id] queue`, then `then` to `push_back(data)`; (b) from `check_actual(id,d)` to `exists(id) ?`; `no` to `$error UNEXPECTED`; `yes (c)` to `pop_front() & !==`; `empty (d)` to `delete(id) if empty`; (e) is the badge `(e) sim end` on the `final` node, which spans both columns.
- `legend={false}`: no key.

Note. No `focus`: it could only name a part in the normal state, and the caption singles none out. No node takes a role: the nodes are steps of a procedure, and four of them are in a state, which wins over a role. The figure scan's warning on "empty" is about "delete empty queues", which is the queue, not the drawing.

After the redraw: pending.

### 26 · Expected-by-ID tracker walkthrough (`variant="plain-sv" traffic="f2b-lesson"`) · line 1362

Gate id `ScoreboardMatchingVisualizer@1362`. Kind: interactive. Look now: old look.

Line 1360, prose:

> Now run the same `tb_top` one call at a time. Before each `check_actual` and before `final`, predict what happens, then watch `exp_by_id` change: a key appears on its first request, its queue empties from the front, and the key is deleted when the queue is empty. Then switch `INJECT_BUGS` to 0, replay, and compare which keys are left for `final` to report. The two `mem` lines run as one step just before `final`.

Holds today:

- Opens on `INJECT_BUGS` = 1 with nothing run: "No keys: the array holds no entries."
- The call list marks the next call; each `check_actual` and `final` asks for a prediction first.
- In the panel: one row per key (`key 1` and its chips, the first chip tagged `front`), a list `Deleted keys` with the key struck through, `Responses checked`, and the three counters; at the end a pending key carries `▲ pending at final: $error PENDING`.
- "The two mem lines run as one step just before final": one step in the call list.

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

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

After the redraw: pending.

### 30 · Pick the container (`PacketSorterGame`) · line 1912

Gate id `PacketSorterGame@1912`. Kind: interactive. Look now: new look already.

Line 1910, prose:

> Six testbench jobs, one container each. Answer before you read the options twice: every option explains itself after you answer, and the score is how many you got right.

Holds today:

- Six scenarios, one at a time, each with three options; the answer stays hidden until a pick.
- After a pick: the verdict, the reason for the pick, the best option, "Why not the others?", the code and the source; then the score.

Note. New look already: `ScenarioSorter` took the panel, the stage and the figure tokens with The Verification Mindset (commits `515cb383` and `669f7d7b`).

After the redraw: pending.

### 31 · Checker A against checker B (`compare={["in-order", "per-id"]}`) · line 2062

Gate id `ScoreboardMatchingVisualizer@2062`. Kind: interactive. Look now: old look.

Line 2060, prose:

> Replay the solution with both checkers side by side. For each response, predict which checker reports an error before you run it, first with `INJECT_BUGS = 0` and then with 1. Notice which checker objects to the legal ID 2 overtake, and whether both flag the ID 1 swap. Which one compares it against the right expected item?

Holds today:

- Opens on `INJECT_BUGS` = 0 (the Kata's setting).
- Two panels side by side where the width allows: `Checker A: one queue` (`exp_q`) and `Checker B: one queue per ID` (`exp_by_id`), each with its queue chips, its checked responses and its counters.
- Each `check_actual` asks which checker reports an error before it runs.

After the redraw: pending.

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

Pending. Each component job records here what it re-gated and re-measured in the lessons above.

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

None yet.

## Needs a reviewer decision

None yet.

## Self-review checklist

Rules are numbered as in section 3 of `CODEX-TASK-2-2026-11-20.md`. Each cell becomes "ok" or a note with what changed.

| Visual | 1 Neighbours | 2 Font | 3 Legend | 4 Caption | 5 Depth | 6 Legibility | 7 Kit | 8 Colour | 9 States | 10 Rim | 11 Order | 12 Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 · Tray, conveyor, filing cabinet | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 2 · Which container? Three questions, asked in order | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 3 · Container lab (opens on the dynamic array) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 4 · Element strips for buffer[] and lens[] | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 5 · Ragged rows and class-handle slots | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 6 · Queue anatomy: two constant-time ends | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 7 · Queue lab, four calls in a row (`initialScenario='mixed'`) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 8 · Container lab preset: queue slices and writes (`initialPreset='slices'`) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 9 · Same value, different references | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 10 · Two consumers, one queue: wait and pop are two steps | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 11 · A mailbox: get() waits and removes in one call | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 12 · Array sandbox, queue scene (`initialScene="queue"`) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 13 · Saved index vs ref across q.insert(1, 5) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 14 · Queue lab, bounded comparison (default opening) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 15 · Full bounded queue: int q[$:3] | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 16 · Container lab preset: reads, defaults, allocation (`initialPreset='access-semantics'`) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 17 · 32-bit address space: sparse vs contiguous | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 18 · Array method explorer | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 19 · What with (...) does to bit [7:0] a[$] | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 20 · Recap picture: three containers, three rules | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 21 · Dimension order, and $high against $right | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 22 · Array select explorer, query functions (`mode="query" preset="query-functions"`) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 23 · By value and by ref: zero_first(q) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 24 · Container lab preset: delete while walking (`initialPreset='delete-walk'`) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 25 · Control flow of add_expected, check_actual, and final | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 26 · Expected-by-ID tracker walkthrough (`variant="plain-sv" traffic="f2b-lesson"`) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 27 · exp_by_id after the requests and after the responses | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 28 · Narrow traversal variable and narrow key type | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 29 · One-glance recall: dynamic structures | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 30 · Pick the container (`PacketSorterGame`) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
| 31 · Checker A against checker B (`compare={["in-order", "per-id"]}`) | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending | pending |
