## AxiDeadlockSimulator

Commit `86a6eda7c`. File: `src/components/visualizers/AxiDeadlockSimulator.tsx` (only this file). Base commit for every
gate run: `0d2a422a7783608ff53d3acfc566fb96ec3fe808`. Its kit parts (`VisualFrame`, `PredictionPrompt`) and the depth
helpers it draws with (`FigureDepthDefs`, `ObjectBody`, `ObjectRim`, `ObjectShadow` from `figure-depth.tsx`) were not
edited. No test, lesson, kit, gate, exceptions or baseline file was edited.

### Idea and focal part per embed

One configuration (the component takes no props; the placeholder heights are the wrapper's).

- **B-AXI-5 `index.mdx` @122.** The words: "it draws the wait-for graph and lists every loop", and before it the method
  "Draw the arrows and look for a closed loop. Classify every arrow in the loop as legal or illegal". Idea: a write
  deadlocks when the waits close a loop; an illegal arrow is a bug even when no loop closes. Focal part: the wait-for
  graph, with the loop lit inside it.
- **B-AMBA-2 `index.mdx` @757.** The words: "The simulator below builds the wait-for graph for a write from the waits
  you tick on each side ... check that unticking the master's wait clears it". Same idea and focal part.
- **B-AMBA-F3 `index.mdx` @394.** The words: "This model checks a write against a wait-for graph ... Predict the outcome
  before you reveal it". Same idea and focal part.
- In the component: the wait-for graph screen (`data-fig-focus="wait-for-graph"`) is the focal part. It exists only
  once the answer is revealed, so there is at most one focal part at a time (checked in jsdom at every step of the proof
  walks). It is a recessed opaque screen (`bg-card` with `--fig-well`, inset shadow, `border-border`) with a 2 px
  `ring-inset ring-foreground`, so it takes no layout (S4, S11, S12). Inside it the loop is the one lit, raised thing:
  loop nodes at full rose (error) with a 2 px rose outline and the offset-7 shadow, loop edges 2.5 px solid rose on a
  rose trace band; every other node is neutral glass at rest with the offset-3 shadow. Before the reveal no part of this
  file is lit.

### What changed in the look

- **Panel.** `VisualFrame` takes `fig-panel` (the tier stage field). No size change.
- **Wait-for graph.** Was a translucent `bg-background/60` box; now the focal screen above (opaque, since it sits on the
  amber prediction card, S7). Nodes are kit depth objects (`ObjectBody`, `ObjectRim`, `ObjectShadow`): loop nodes rose
  at full strength, the others neutral glass at rest, outlines `stroke-fig-rose` (2 px) or `stroke-fig-generic` (was
  1 px, now 1.5 px). Edges: in a loop `stroke-fig-rose` solid 2.5 px with a `fig-trace` band that stops short of both
  ends (so each rose arrowhead sits on the screen, not on rose); a forbidden wait outside a loop rose dashed (error, as
  its "forbidden wait" tag; was amber); an allowed wait emerald dashed (ok, as its "allowed wait" tag; was amber); a wait
  AXI4 requires `stroke-fig-generic` dashed (was `slate-400`), so "grey arrows are waits AXI4 requires" stays true.
  Arrowheads take their line's colour and `fig-solid`. Number badges: `fill-card` on a rose or generic hairline.
- **Phone legibility of the graph.** Below `sm` the SVG's text is 13.5 units (was 10 and 11) and the badge circles
  r 10 (CSS `r`, was 8); at 390 the drawing is shown at 300 units wide, so its smallest text is now 11 px or more (the
  gate's G6 went from 24 samples under 11 px, smallest 8.33 px, on the base to 0). Text is centred with
  `dominant-baseline="central"` instead of a fixed `y` offset. From `sm` up the sizes are as before. No height changed
  (the viewBox and the drawn width are unchanged).
- **Verdict.** Deadlock: rose (`border-fig-rose`, rose soft fill over `bg-card`, `text-fig-rose-text`). Completes and
  legal: emerald the same way. Latent violation: a neutral panel (`bg-card`, `border-border`, foreground text; was amber),
  per S10; the forbidden wait in the graph and its rose tag carry the rule break.
- **Loop list.** `text-fig-rose-text` (was literal rose).
- **Wait list.** Each wait is an opaque resting card (`bg-card border-border`, was translucent on the amber card, S7);
  tags `text-fig-rose-text` (forbidden), `text-fig-emerald-text` (allowed), muted (required).
- **Controls (S2, S14).** A pressed preset is a selected choice: `border-primary bg-primary/10` (was cyan-500);
  checkboxes `accent-primary` (was `accent-cyan-600`); `min-h-10` kept. The two "waits" fieldsets are recessed opaque
  trays (S12).
- All 31 literal palette classes removed, none added. No word, aria value, role, title, test id, form value or behaviour
  changed; the SVG keeps its elements and their order, except the decoration the restyle adds (`<defs>` and `fig-fx`
  groups, all `aria-hidden`).

### Proof (words and behaviour)

In jsdom (scratch, git-ignored `test-results/proof-deadlock/`, not committed): the base file (`git show
0d2a422a:src/components/visualizers/AxiDeadlockSimulator.tsx`) and the new file rendered side by side. After every
action: every element's tag, every attribute except `class`, `style` and `data-fig-*` (on SVG elements also the paint
and placement attributes `fill`, `stroke`, `stroke-width`, `filter`, `y`, `dominant-baseline`; React ids mapped in
order), its own text, input value, checked and disabled, button disabled, `details` open, and the whole text. Elements
the restyle added as decoration (`<defs>`, `fig-fx`) are left out of the comparison.

- Twelve seeded walks of 150 actions over every enabled control (presets, the eight checkboxes, prediction options,
  lock in, reveal without predicting, the assumptions summary).
- A scripted walk: every subset of the eight waits (256) x each of the three predictions, then lock in and open the
  assumptions; then each of the four presets.
- Total: **7,192 steps, 2,871 distinct states, 0 differences.** At most one `data-fig-focus` at every step.
- The check catches a change: with "Model result:" and "allowed wait" altered in a copy of the base, the same walks
  report 6,750 differences.

Unit tests `tests/components/AxiDeadlockSimulator.test.tsx`, `tests/components/InteractiveSlot.test.tsx`,
`tests/amba-curriculum-content.spec.ts` and `tests/components/a11y-phase0.test.tsx`: 51 of 51 pass, unchanged.
`eslint --max-warnings 0` on the component: clean. `npx tsc --noEmit -p .`: 0 errors.

### Heights

Reserved (`lazy-mdx-interactives.ts`): 822 / 857 / 857 / 1340 (desktop, mid, tablet, mobile); B-AMBA-F3 passes its own
placeholders (787, tablet 857, mobile 1292). Measured with `scripts/figure-capture.cjs` (`--states all --max-states 20`,
390 and 1440, both themes, 64 captures per embed): every AFTER height equals its BEFORE (192 of 192).

| Embed | State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- | --- |
| @122, @757 | default | 1340 | 1340 | 822 | 822 |
| @122, @757 | "Lock in prediction" (revealed, tallest) | 3698 | 3698 | 2187 | 2187 |
| @394 | default | 1292 | 1292 | 787 | 787 |
| @394 | "Lock in prediction" (revealed, tallest) | 3574 | 3574 | 2092 | 2092 |

The capture tool reveals only the configuration it ends on (every wait ticked). Each of the four presets revealed was
captured AFTER only, with a scratch Playwright script on @122 (390 and 1440, both themes, 16 images in
`after/scratch-states/`): 2482 / 2336 / 2578 / 2522 at 390 and 1635 / 1580 / 1690 / 1635 at 1440 (classic, legal,
latent, B-channel). There is no BEFORE image of these; no padding, border width or element changed and the SVG's
viewBox and drawn width are unchanged, so their heights cannot have moved. This is reasoned, not measured.

### Gates

Each from an unmodified run after the last edit (`node scripts/figure-gates.cjs <lesson> --base 0d2a422a... --url
http://127.0.0.1:3210 --only <id>`):

- B-AXI-5 `AxiDeadlockSimulator@122`: FAIL, 1 of 11 (G12, 26 findings).
- B-AMBA-2 `AxiDeadlockSimulator@757`: FAIL, 1 of 11 (G12, 26 findings).
- B-AMBA-F3 `AxiDeadlockSimulator@394`: FAIL, 1 of 11 (G12, 24 findings).

In all three: G2 0 differences, G5 min 6.05:1 text and 3.92:1 marks with 0 below floor, G6 0 phone text under 11 px,
G7 0 new literal paints, G11, G13 to G17 0 findings (G14: 2 views, 0 findings).

**G12 is there before the restyle.** Every finding is "N / path (label intersects a painted mark)": an edge's number
badge sits on its own line by design (an opaque `fill-card` disc covers the line under the digit, which the gate does
not take into account), and where lines cross, a line drawn later can pass over an earlier badge. The same gate with
the base file in place (B-AXI-5 @122, same run settings) reports 32 such G12 findings, plus G5 36 below floor (min
1.22:1), G6 24 phone samples under 11 px and G14 4 findings, all of which the restyle cleared. Drawing every badge
after every line would fix the real crossings, but it changes the SVG's element order (each edge is one `<g>` today),
which this job may not do; I did not bend the component further.

An earlier run of mine failed G5 (7 rose arrowheads at 2.38 to 2.98:1, sitting on the loop's glow and trace band). I
removed the glow under the loop nodes and stopped the trace band short of both ends; the final runs pass G5.

### Decisions a reviewer may overturn

- The latent violation's verdict is a neutral panel, no longer amber (S10). The rule break is carried by the forbidden
  wait: a rose dashed line in the graph and its rose "✕ forbidden wait" tag.
- Waits outside a loop take the hue of their legality tag: forbidden rose dashed, allowed emerald dashed (both were
  amber, which means testbench or Z here). Required waits stay grey.
- The loop nodes have no glow (the gate's mark floor failed with it); they stand out by full rose body, 2 px outline and
  the higher shadow, and the loop's lines by the trace band.
- The graph text is larger on phones only (13.5 units below `sm`), which makes the 390 drawing denser but legible; the
  drawing still scrolls sideways at 390 as the base did (S17).

### Unresolved

- G12 on all three embeds, as above: a later line can cross an earlier number badge. Fixing it needs the badges drawn
  in their own group after the lines (an element-order change), for the lead to rule on.
- At 390 the right column of nodes (AWREADY, WREADY, BVALID) is behind the scroller's edge until scrolled, as in the
  base (S17).
- Kit parts were not judged against the new look here (S8); the amber prediction card and the "Lock in prediction"
  button are the kit's own look.

## Closing stage

Commit `a40b87bb3` (only `src/components/visualizers/AxiDeadlockSimulator.tsx`). Lead's rulings applied: V9, then V4.

### V9: badges after the lines, graph centred

- Each edge `<g>` now holds only its line and arrowhead; the number badges (disc and digit) follow in their own `<g>`
  per edge, after every line and before the nodes, in the same number order. The SVG's text order (Master, Slave, 1..N,
  node names) is unchanged, so G2 reports 0 differences on all three embeds; no exception is needed.
- Moving the badges after the lines did not by itself clear G12: the gate tests a label against every stroke under it
  and does not take paint order into account, so a digit on its own line still counts. Two layout changes, view only:
  each badge takes the first place along its own line (0.35 as before, then 0.3, 0.4, 0.25 and so on) that clears
  every other line, every node and every badge already placed by its radius plus 2 units; and each line is drawn as
  two pieces of the same curve with a gap under its own badge. The loop's trace band (decoration, `fig-fx`) keeps the
  whole curve under the gap. No badge sits on a node.
- The SVG is `mx-auto block`, so the drawing sits in the middle of its screen at 1440 (finding 13) instead of leaving
  an empty band on the right.

### V4: legends inside their trays

Both `PolicyGroup` legends float (`float-left w-full mb-1`) with a `clear-both` block after them, so each legend sits
inside its tray on its own band, clear of the rim and the inset shadow. The legend element and its words are
unchanged. The tray's top padding went from 12 to 8 px so the default height stays within the reserved height
(a first try without it grew the default state by 10 px at 390 and 5 px at 1440).

### Words and behaviour

jsdom comparison (scratch, git-ignored `test-results/proof-deadlock-close/`, not committed) of the batch-head file
(`git show HEAD:...` before this commit) against the new file, with the batch's walks: twelve seeded walks of 150
actions and the scripted walk over all 256 subsets x 3 predictions, then the four presets. Outside the SVG the
comparison is the batch's (tag, every attribute but class, style and data-fig-*, own text, input state, whole text).
Inside the SVG, since element order moved on purpose, it compares the svg's own attributes (role, aria-label), the
ordered list of SVG texts, and the sorted set of SVG elements with their non-geometry attributes (d, cx, cy, x, points
and r left out). Result: 7,192 steps, 2,871 distinct states, 0 differences, at most one `data-fig-focus`. With the
badge numbers changed in a copy of the base the scripted walk reports 12,288 differences.

### Tests

`tests/components/AxiDeadlockSimulator.test.tsx`, `tests/components/InteractiveSlot.test.tsx`,
`tests/amba-curriculum-content.spec.ts`, `tests/components/a11y-phase0.test.tsx`: 51 of 51 pass. `eslint
--max-warnings 0` on the component: clean. `npx tsc --noEmit -p .`: 0 errors.

### Heights (default state, measured on the component root)

| Embed | Reserved 390 | 390 | Reserved 1440 | 1440 |
| --- | --- | --- | --- | --- |
| B-AXI-5 @122 | 1340 | 1342 | 822 | 823 |
| B-AMBA-2 @757 | 1340 | 1342 | 822 | 823 |
| B-AMBA-F3 @394 | 1292 | 1294 | 787 | 788 |

Both themes equal. Revealed presets at 390 / 1440 on @122: classic 2484 / 1636, legal 2338 / 1581, latent 2580 /
1691, B-channel 2524 / 1636 (each about 2 px taller per tray than at batch head; revealed heights are not reserved).

### Gates (each an unmodified run after the last edit)

- B-AXI-5 `AxiDeadlockSimulator@122`: PASS, every required gate (G12 8 views, 0 findings; G2 0; G5 min 6.05:1 text,
  3.59:1 marks, 0 below floor).
- B-AMBA-2 `AxiDeadlockSimulator@757`: PASS, every required gate (G12 0; G2 0; G5 marks min 3.92:1).
- B-AMBA-F3 `AxiDeadlockSimulator@394`: PASS, every required gate (G12 0; G2 0; G5 marks min 3.92:1).

Before this stage the same run on @122 reported G12 26 findings (labels 1, 2, 3, 4 against a path).

### What I looked at

Scratch Playwright captures (default state, then each of the four presets revealed after a prediction) of all three
embeds at 390 and 1440, both themes, in `test-results/design-previews/batch-8/AxiDeadlockSimulator/close/<lesson>-<line>/`,
with the site's sticky bars hidden for the capture. Read: @122 1440 dark classic, 1440 light latent, 390 dark classic,
390 light B-channel; @394 1440 dark latent. Seen: the graph centred in its screen; each badge on a gap in its own line,
no line through a digit, no badge on a node; the legends on their own band inside both trays. Badge 4 in the latent
and classic graphs sits about 3 units from line 3's dashes: clear, but close. At 390 the right column of nodes is
behind the scroller's edge until scrolled, as in the base (S17). Two earlier capture rounds were spoiled by my own
capture CSS (a static header let its glass layer cover the page, then fullPage clipping painted sticky bars over the
figure); those images were replaced.
