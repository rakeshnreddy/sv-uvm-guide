## WaitForGraph (shared part)

Commit `92f1c6b6`. File: `src/components/visuals/ipc/WaitForGraph.tsx`. User: `IpcSmellClinic` (a batch component;
nothing else in `src`, `content` or `tests` imports the part). Base commit: `36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6`.
No user component was edited.

### What it draws

A wait-for graph for semaphores at one trace step. Processes are boxes in two outer columns, semaphores are pills
(`⚿ s1`) in the middle column. A solid arrow "waits for" goes from a process to the semaphore it is queued on in
`get()`. A dashed arrow "held by*" goes from a semaphore to the process that took its key; the key under the
drawing says this edge is model bookkeeping. Edges and nodes on a closed cycle are drawn in rose, and the key says
"Rose: a closed cycle."

`IpcSmellClinic` draws it in two places, both after the learner's prediction:

- Deadlock mode, F2D `ipc.mdx` @562. The lesson text before it: "Predict first, then step the wait-for graph ...
  Notice what each change does to the cycle". The frame summary says to "step the wait-for graph and watch whether
  its cycle closes". The status line under the graph reads "Cycle closed at t = 5 ns: ..." or "No cycle in the
  wait-for graph ...".
- Triage mode, F2D `ipc.mdx` @581, in the leaked-key and circular-wait rounds (rounds 5 and 2 in the first order):
  the graph at the end of the run, beside the process lanes, with the cycle described under it.

The piece that carries the point is the closed cycle: its edges, and the nodes it passes through. In the deadlock
stepper it closes at t = 5 ns with opposite orders and never closes with the same order or a 10 ns start. In the
leaked-key round the cycle is the driver waiting on the key it took itself (driver and bus).

### What changed

- **Box.** The viewBox is still 320 units wide and the same height (PAD 40, ROW 74), and the `<svg>` keeps
  `w-full max-w-[420px] text-foreground`, adding `mx-auto overflow-visible` so shadows can spread into the padding.
  The figure keeps its 8 px padding (`!p-2`) and 1 px border. Measured heights are the same before and after in
  all 28 captures (below).
- **Stage.** The figure was `bg-card` with a hairline border. It is now a recessed well:
  `bg-[hsl(var(--fig-well))]`, an inset shadow in `--fig-obj-shadow`, and a `border-fig-generic` border (the
  secondary neutral). With a cycle the border is `border-fig-rose` (it was `rose-500/60`).
- **Nodes.** Processes were cyan and semaphores amber. Neither has a protected meaning (cyan means logic 1 or
  active, amber means Z or testbench), so both are now neutral glass objects: an opaque card base, the quiet
  gradient, a lit rim and a soft shadow (rise 3), with a `stroke-fig-generic` 1.5 outline. They are told apart by
  shape (plate with radius 8, against the pill), by the ⚿ glyph and by column. A node on a cycle has a rose body at
  rest (40%), a `stroke-fig-rose` 2 outline and sits higher (rise 7).
- **Edges.** "waits for" is the primary ink at 75% (`stroke-foreground/75`), solid, 1.5. "held by*" is the
  secondary neutral (`stroke-fig-generic`), dashed 5 4 as before, 1.5. An edge on a cycle is `stroke-fig-rose` at
  2.5 (as before), with a rose lit trace band under it (`fig-trace`, 7 wide) and a soft rose glow (`fig-glow-soft`,
  one blurred pass). Arrowheads are `fig-solid` in the edge's colour, so forced colours keep them solid.
- **Focal piece.** The closed cycle is the only part in colour, with the only glow and the raised nodes. With no
  cycle nothing is lit and the waits-for lines lead.
- **Text at 390.** Node labels went from 11.5 to 12.75 units and edge labels from 9.5 to 12.75 units. At 390 the
  drawing is 280 px wide (scale 0.875), so the smallest text went from 8.31 px to 11.16 px. At 1440 it went from
  9.86 to 13.23 px.
- **Layout inside the box.** To fit the larger labels, the nodes are 66 units wide (they were 76) and the process
  columns sit at x = 37 and 283 (they were 52 and 268). The semaphore column is unchanged. Each edge label now sits
  beside its line, not across it. For a pair of opposite edges it goes on the pair's own side. For a lone edge it
  goes on the side away from the middle of the drawing. It is placed as close to the line as it can be while
  keeping 6 units from a node's sides, 3 from its top and bottom, 1 from other labels and inside the box. Before,
  labels overlapped nodes in the leaked-key and circular-wait graphs (seen in `head-before/`, for example
  "waits for" over `checker`, and "waits for" crossing `driver`).
- **Key.** The `→` glyph is `text-foreground/75` (it was literal amber), matching the waits-for line. "Rose" is
  `text-fig-rose-text`. Words and order are unchanged.
- No literal colour class is left in the file. The base had 27 (fill, stroke, text and border in amber, rose, slate
  and cyan, with their `dark:` pairs). The label halo stays `hsl(var(--background))` as before.
- Props, DOM order of every element that carries text or a name, every word, `aria-label`, role, `<title>` and
  behaviour are as they were. The added depth elements (`fig-fx`) carry no text. They have no `aria-hidden`; they sit
  inside `role="img"`, whose children are presentational.

### Proof (words and behaviour)

The check ran in jsdom from a scratch vitest file; it is not committed. It used untracked copies of the base part
(`git show 36a3a3fe:...`) and of `IpcSmellClinic` importing that base part, rendered beside the new files. At each
state it compared, in document order, every element that has its own text or a semantic attribute: its tag, own
text, every `aria-*` value, role, title, test id, id, name, `for` (ids and names normalised in order of first
appearance), type, value, open, hidden, disabled, tabindex, min, max, step, href, checked, and the input value and
checked state. It also compared the whole text content. Elements inside `<defs>` (markers, gradients, filters) are
not rendered and were left out on both sides.

- The part alone: every trace step of the four deadlock configurations and of each of their explored outcomes, every
  trace step of each triage round's run and fixed run, and three synthetic graphs (empty, a lone node, a
  three-process ring). That is 387 graphs, with **0 differences**.
- The user, scripted walk: deadlock mode in all four configurations, opened in four ways (each of the three
  verdicts, then "Reveal without predicting"), then every scrubber step, reset, next, next, previous, play and six
  timer advances. Triage mode with three ways of answering (two different picks and the reveal), each over two full
  games: a hint, the answer, "Apply fix and rerun", then the next round or "Play again in a new order". Kata mode:
  four states. That is 616 states, with a wait-for graph on screen in 488 of them, and **0 differences**.
- Check of the check: a copy of the new part with "held by*" changed to "held by" differed from the base in all
  184 of the 184 graphs that have a holder edge. Inside the user it differed in 376 of the 616 states.
- The copies and the scratch test were deleted before the commit.

### Heights

There is no default-state height to keep: the graph appears only after a prediction or reveal in both embeds, so
the reserved heights in `lazy-mdx-interactives.ts` are not affected. Measured on the page, the figure's own height
is the same before and after in every captured state, 28 of 28 captures:

| Width | Two-row graph (deadlock, triage circular wait) | One-row graph (triage leaked key) |
|---|---|---|
| 390 | 236.8 px (SVG 280 px wide, scale 0.875) | 172 px |
| 1440 | 245.8 px (SVG 332 px wide, scale 1.037) | 169 px |

No operated state grew.

### Look (what was seen)

Images are in `test-results/design-previews/batch-5/parts/WaitForGraph/`. They are not committed.

- `head-before/`: the graph element in seven states on the dev server before any edit (the base look), at 390 and
  1440 in both themes. The states are deadlock opposite/0 ns at step 1, step 4 and the end (cycle closed); same
  order at step 5; opposite/10 ns at the end; triage circular wait; triage leaked key. `measure.json` holds the
  measurements.
- `r1`, `r2`, `r3`: three rounds of the same states. `r3` is the final code. `pairs-390-{dark,light}.png` and
  `pairs-1440-{dark,light}.png` put each state's before beside its after.

1. Round 1: the diamond read as intended in both themes: a rose ring of four edges with the glow and band, and
   neutral glass nodes on the well. In the one-row leaked-key graph, "held by*" and "waits for" were squeezed into
   the gap between `driver` and `bus` and touched the lines.
2. Round 2: labels now keep 6 units from a node's sides, so in the one-row graph they move above and below the row.
   The script's overlap check (label boxes against node boxes, other labels and the viewBox, from `getBBox`) found
   no clash in any of the 28 captures. Measured label widths: "waits for" 49.3 units, "held by*" 47.8.
3. Round 3: the label width estimate was raised (0.43 to 0.45 em per letter), because it had under-estimated
   "held by*" by 2 units. Seen at 390 and 1440 in both themes, again with no clash. `checker`, the widest label,
   keeps 6.2 units to its box on each side.

The well is translucent, so in light mode it shows the warm field of the frame behind it. Before, it was an opaque
white card.

### Unit tests and lint

- `tests/components/IpcSmellClinic.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`: 37 of 37 pass.
  No test was changed. The part has no test file of its own.
- `eslint --max-warnings 0` on the part: clean.
- `npx tsc --noEmit -p .`: exit 0, run once at the end.

### Gate result per embed

None was run. The task named no embeds for this part. The two `IpcSmellClinic` embeds that show the graph (F2D
`ipc.mdx` @562 and @581, and @1187, which does not draw it) are gated by that component's drawer.

### Decisions a reviewer may want to overturn

- Processes and semaphores are neutral, where they were cyan and amber. Those hues meant nothing in this graph and
  read as roles (active, testbench). With no cycle the graph has no hue at all.
- "waits for" is the primary ink at 75%. It is a state with no protected meaning: blocked is neutral in
  `ProcessTreeView` too.
- Nodes on a cycle take a rose body at rest (40%), not at full strength. In the deadlock end state every node is on
  the cycle, and four full rose bodies plus four rose traces read as a wall of rose. The edges carry the full
  strength and the glow.
- The part does not declare `data-fig-focus`. The gate counts more than one declaration in a visual as a failure,
  and the user is the one that knows its focal part. If the drawer of `IpcSmellClinic` wants the cycle as the
  focal part of the deadlock embed, it can wrap the graph in its own element with
  `data-fig-focus={graph.cycles.length ? "wait-cycle" : undefined}`. The marks inside would then be the graph's
  outlines and edges, all at 3:1 or more by design (G17 measures them); this was not measured here.
- The well is translucent (`--fig-well` over whatever is behind), like `ProcessTreeView`, not an opaque card.

### Unresolved

- No figure gate was run on the user's embeds (see above), so the rendered contrast of the rose 11 px labels, the
  well border and the 75% waits-for line was not measured by the gate. They use the figure tokens the contrast test
  covers, except `stroke-foreground/75` and `text-foreground/75`, which are the same primary-at-75% ink as
  `ProcessTreeView`'s focal outline.
- Forced colours and print were not tried.
- The label placement is a small search from estimated text widths. It was checked on every graph the lesson can
  show: the 7 captured graph states (28 captures) by bounding box, and all 387 graphs for words only. A future graph with more rows or
  longer names could still place a label on a line of another edge. The label halo keeps it legible.
- The capture tool's `--states all` sets were not retaken for this part. The `head-before`/`r3` element pairs cover
  the states that draw the graph.

### Closing stage (2026-12-10)

Commit `bebf6609` (`src/components/visuals/ipc/WaitForGraph.tsx` only; `IpcSmellClinic` was not edited). Base for every
gate run: `36a3a3fe`. Machine at each browser job: swap used 10.1 GB, memory free 57 to 64%, disk free 14 to 15 GB;
every job went through `scripts/browser-slot.sh`, one at a time.

**R12 applied (V4).** The figure's screen is opaque: `bg-card` under the well tint, which is now a flat background
image (`bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))]`) instead of a translucent background colour.
In light mode the well tint is almost clear, so the drawing sits on the white card, not on the amber prediction card
of `IpcSmellClinic`; in dark mode it is the well over the dark card. Border, inset shadow, padding and the user's ring
(`className`) are unchanged.

**R12 applied (V27).** When the label search finds no free spot, the fallback now clamps y to the box as well as x
(`h / 2 + 1` to `height - h / 2 - 1`). In every graph the lessons reach, the search finds a spot, so no label moved: the
proof below compares every SVG attribute, the label `x` and `y` included.

**Proof, words and behaviour.** A scratch jsdom test (not committed) rendered `IpcSmellClinic` twice, once importing
the batch-head part (`f62abae7`) and once the new one, in the three embed modes, and compared after every action every
element's tag, own text and every attribute except `class`, `style` and `data-fig-*` (ids normalised; geometry
attributes compared as they are), live control state, the whole text and each tree's own focus. Ten seeded walks of 120
actions per mode, with timer advances for playback: 3,630 states, a wait-for graph on screen in 880 of them, **0
differences**. The run's check (three words changed in the head copies, "held by*" to "held by" in this part) reported
2,070 differences over all six configurations walked.

**AFTER captures** (`test-results/design-previews/batch-5/WaitForGraph/close/`, not committed; a scratch Playwright
script on the dev server, 390 at 2x and 1440, both themes): `IpcSmellClinic` @562 after "Hangs: both processes stay
blocked forever" was locked in, at t = 0 ns (no cycle) and at the end (cycle closed at t = 5 ns); @581 in the two rounds
that draw the graph in the page's first order (round 2, the circular wait; round 5, the leaked key), each after
"Reveal". No BEFORE was retaken.

**Looked at:** @562 at the end at 1440 light and dark (the whole result card); @581 rounds 2 and 5 at 1440 light and
dark; @562 at t = 0 at 390 light; @581 round 5 at 390 light and round 2 at 390 dark. Seen: in light mode the graph now
sits on a white surface inside the warm prediction card, as it did before the batch; the rose cycle, its glow and the
neutral nodes are unchanged; at t = 0 the graph has only the neutral nodes on white with the user's neutral ring; in dark
mode the screen is the well on the dark card. Every edge label sits beside its line, inside the box, at both widths.

**Heights.** The part has no default state of its own. Frame heights of `IpcSmellClinic` (CSS px; reserved: deadlock
1298 / 997, triage 1227 / 864, kata 1363 / 1065, mobile / desktop): default @562 1298 / 997, @581 1227 / 864, @1187
1363 / 1065 in both themes, each exactly on its reserve. Operated @562: 2881 / 2047 at t = 0 and 3033 / 2067 at the end,
equal in both themes. The figure's own height was not measured separately; the change is a background and a fallback
that no reached graph uses, and the proof found every SVG attribute equal.

**Gate** (`node scripts/figure-gates.cjs content/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc.mdx
--base 36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6 --url http://127.0.0.1:3210 --only '<id>'`, unmodified runs after the
last edit, first try, 27 to 28 s each; logs in `test-results/close-c3/logs/`, not committed):

- **IpcSmellClinic@562:** `FAIL — 1 of 11 gates failed`. G14 first drawing pixels 0.00% changed (floor 5.5%), dark and
  light: the unchanged shared `ProcessLanes`, accepted by ruling R1. G2 0 differences, G5 88 texts (min 6.09:1) and 92
  marks (min 3.22:1), G17 PASS (8 views), G6, G7 and the rest PASS.
- **IpcSmellClinic@581:** `FAIL — 1 of 11 gates failed`. G14 first drawing pixels 0.00% changed, dark and light (R1).
  G2 0 differences, G5 100 texts (min 5.95:1) and 56 marks (min 3.22:1), G17 PASS (16 views), the rest PASS.
- **IpcSmellClinic@1187:** `PASS — every required gate passed`, with the two G14 REVIEW notes "No drawing isolated in
  the default state or after the first reveal" (R2). It does not draw the graph.

Same results as the wrap job's record for these three embeds.

**Checks.** `tests/components/IpcSmellClinic.test.tsx` 12 of 12 and `lazy-mdx-heights` 28 of 28 pass. `eslint
--max-warnings 0` on the part: clean. `npx tsc --noEmit -p .`: exit 0, no output (run once, after the gates).
