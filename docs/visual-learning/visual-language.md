# Visual language and motion system

**Purpose.** Every concept a learner meets should become a mental picture they can recall while writing or debugging a testbench. This document fixes the conventions so the picture means the same thing in every lesson, flashcard, exercise and capstone.

**Code.**
- Tokens and primitives: `src/components/visual-system/`.
- Reference implementation: the F3C lesson (`content/curriculum/T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index.mdx`) and its model `src/lib/sv-scheduler-model.ts`.

---

## 1. Principles

1. **Model first, pixels second.**
   - Behavioral visuals render the output of a pure, tested model (`src/lib/*-model.ts`). Rendering never invents state.
   - Code shown beside a model is generated from the same data the model executes (`scenarioToSource`), so it cannot drift.
2. **Declare fidelity.** Every visual carries a `FidelityBadge`:
   - **Conceptual illustration** ◇: explains, executes nothing.
   - **Deterministic educational model** ◆: rule-based, tested, with stated assumptions.
   - **Actual simulator execution** ▶: produced by a real SV tool. Only lab runs qualify.

   List assumptions and limits next to the visual, and cite the clause the model implements.
3. **Predict before reveal.** Results that a learner could reason about are gated behind `PredictionPrompt`. Every option carries feedback that diagnoses the misconception behind it. A "Reveal without predicting" escape exists but is de-emphasized.
4. **Causality in six beats.** Animations show:
   - the initial state;
   - the trigger;
   - what executes;
   - why it executes (the governing rule);
   - the resulting state;
   - the practical consequence.

   Each step has a **What** sentence and a **Why** sentence (`TraceNarration`).
5. **One picture per concept, reused everywhere.** The anchor for scheduling is the *time-slot ladder*. Flashcards, quizzes, exercises and later lessons (clocking blocks, SVA sampling, UVM drivers) refer back to it by name and shape.
6. **Learner-controlled time.** No autoplay. Play/pause, step back/forward, reset, speed and scrubbing are always available. Step back restores the exact prior state, because steps are full snapshots.
7. **Progressive disclosure.** Advanced controls (`#0` toggles, extra scenarios) sit behind an explicit "Show advanced" control.
8. **Never more than one moving thing at a time.** A lesson section has at most one animated visual. Static recaps follow animations.

## 2. Encodings (tokens in `visual-language.ts`)

Each encoding pairs colour with a **non-colour cue**. Meaning must survive greyscale and screen readers.

| Meaning | Colour | Non-colour cue | Component |
|---|---|---|---|
| Logic 0 | slate | low line in waveforms; "0" text | `ValueChip`, `StepWaveform` |
| Logic 1 | cyan | high line; "1" | same |
| Unknown X | rose | **diagonal hatch** + "X" + aria "unknown (X)" | same |
| High-Z | amber | **dashed border** + "Z" | `ValueChip` |
| Multi-bit value | indigo | bus shape with value label at each change | `StepWaveform` |
| Value just changed | cyan ring | **▲** glyph + aria "just changed" | `ValueChip`, `BitStrip` |
| Sign bit | neutral ring inside the cell (foreground at 80%) | **S** under the cell | `BitStrip` |
| Design (DUT) code / component | violet | **square corners** + `DUT` tag | `CodeTrace`, diagrams |
| Testbench code / component | amber | **rounded pill** + `TB` tag | same |
| Read-only scheduler region | slate | **dashed outline** | `RegionLadder` |
| Active region set | cyan | solid rung, first loop bracket | `RegionLadder` |
| Observed | sky | solid rung inside the first loop (in neither region set, §4.4.1) | `RegionLadder` |
| Reactive region set | violet | solid rung, second loop bracket | `RegionLadder` |
| Executing now | cyan glow | **▶** marker + aria "executing now" | `RegionLadder`, `CodeTrace` (`aria-current="step"`) |
| Event origin (moved event) | amber | **↺ came from here** label | `RegionLadder` |
| Read vs write location | violet / amber | **▼ read**, **◆ write** glyphs; collision = red cell | `RegionStrip` |
| Expected | teal outline | **dashed** border + `EXP` tag | `comparisonStyles` |
| Actual | sky fill | solid border + `ACT` tag | same |
| Match / mismatch | emerald / rose | **✓ / ✕** glyphs | same |
| Scheduler choice (nondeterminism) | amber | "Scheduler choice" badge + the option list | `TraceNarration` |
| Prediction | amber | "PREDICT" chip | `PredictionPrompt` |
| Recap | cyan→violet wash | "RECAP" chip | `VisualRecap` |

**Bit strips** (`BitStrip`, 2026-12-03, kit fixes, checkpoint 36). Segments (the fields of a struct or a stream) are neutral: one neutral rule, the name in the foreground colour and the range in the muted colour. They are told apart by name, range and position, never by hue, because a hue in a figure means a role or a state. The `tone` prop is deprecated and ignored. The sign bit is an inset neutral ring plus **S**; "just changed" keeps its cyan ring plus **▲**. Bit numbers and marks are 11 px. Known limit: one bit cannot carry two marks (changed together with sign, extension or dropped). The two glyphs run into the next cell's mark, and on a sign bit the sign ring replaces the changed ring. A host must not ask for it; a second mark row is needed first.

**Lines** (`lineConventions`):
- **Structure / containment:** thin solid line, no arrowhead.
- **Data or transaction flow:** solid line with a filled arrowhead, labelled with the payload (e.g. `req`, `item`).
- **Execution order / causality:** dashed line with an open arrowhead, labelled with a verb (e.g. "repeat until empty", "wakes").

Never use an unlabelled arrow.

## 3. Time labelling

Two kinds of time must never be confused:
- **Simulation time** is written `t = 10 ns`.
- **Conceptual / model time** is written "step 4 of 17" or "Δ 2".

Every waveform states its x-axis in its caption. For example, the F3C waveform says that all steps occur at `t = 10 ns` and a real viewer would draw them at one instant.

## 4. Typography and layout

- **Code.**
  - JetBrains Mono with **ligatures disabled** (global rule in `globals.css`, plus `[font-variant-ligatures:none]` on visual code). `<=` must never render as `≤`.
  - Inline code renders without backticks (prose override on the lesson article).
- **Labels.** 11 px uppercase tracking for section eyebrows; 15 px for step narration; body text uses the lesson prose scale.
- **Lesson grids** are content-based, not viewport-based: `grid-cols-[repeat(auto-fit,minmax(min(100%,Npx),1fr))]`. The lesson column is narrow even on desktop, so `md:`/`lg:` breakpoints inside lessons squeeze panels. Always give grid/flex children that hold code `min-w-0`, or rely on the lesson layout's `minmax(0,1fr)`.
- **Phones.** Verify at 390 px: no horizontal page scroll; code scrolls inside its own panel.
- **Theme.** Use semantic tokens (`bg-card`, `text-foreground`, `border-border`) plus the palette above with `dark:` variants. Code panels are always dark slate for contrast.

## 5. Motion

- Instructional motion is **stepped**, not continuous. Transitions are colour and position changes of about 200–300 ms.
- Every transition class carries `motion-reduce:transition-none`. `usePrefersReducedMotion()` is available for logic-level decisions.
- Playback speed options are 0.5× / 1× / 2× (base step 1.4 s).
- Do not animate layout during playback. Highlight the active code line, rung or signal instead.

## 6. Interaction patterns

| Pattern | Primitive | Rule |
|---|---|---|
| Step through a model trace | `usePlayback` + `PlaybackControls` | Keyboard: ←/→ step, Space play/pause, Home reset (focus inside the group). The scrubber has `aria-valuetext` with the step's sentence. |
| Synchronized views | `CodeTrace` + `RegionLadder`/diagram + `ValueChip`s + `StepWaveform` + `TraceNarration` | All read the same `TraceStep`; nothing keeps its own clock |
| Predict, then reveal | `PredictionPrompt` (`resetKey` on config change) | Options are full sentences, with per-option diagnostic feedback |
| Experiment | Toggles rendered *inside* the code line (`CodeTrace.renderLineControl`) | Changing code re-runs the model and resets the prediction |
| Exhaustive check | Model explores all legal choices | Show grouped outcomes, not one run |
| Compare two executions | Side-by-side traces from the first divergent step | Cursor on the divergence |
| Debug challenge | Suspect → fix → graded by the model on two axes (deterministic, hardware-faithful) | Diagnostic feedback for every wrong suspect; three fading hints |
| Recap | `VisualRecap` | Picture, rule, minimal code, common mistake, where it appears in a real testbench; no animation |

## 7. Accessibility checklist (every visual)

- [ ] All controls are `<button>`/`<input>`; SVG controls use `role="button"`, `tabIndex=0`, Enter/Space.
- [ ] Every encoding has a non-colour cue (glyph, outline, text).
- [ ] Live narration uses `aria-live="polite"`; the current code line uses `aria-current="step"`.
- [ ] SVGs have `role="img"`/`group` and an `aria-label` describing the state, not the shape. Static pictures (the MDX kit) use `role="img"` with `<title>` and `<desc>`; `group` is for SVGs with focusable or live children.
- [ ] Works with `prefers-reduced-motion`; nothing autoplays.
- [ ] No hover-only information.
- [ ] At 390 px: no page overflow; touch targets ≥ 40 px tall.

## 8. Recipe: adding a concept visual set

1. **Model.** `src/lib/<concept>-model.ts`: pure functions, scenario-as-data, a trace of full snapshots, an exhaustive explorer if nondeterminism matters. Write semantic tests first, citing the clause each one pins.
2. **Scenarios.** `src/lib/<concept>-scenarios.ts`: presets with titles and one-line summaries.
3. **Visuals** in `src/components/visuals/`:
   - a conceptual map (◇);
   - a synchronized trace (◆);
   - an experiment with a prediction gate (◆);
   - optionally a comparison;
   - a debugging challenge (◆).
4. **Register** the names in `lazy-mdx-interactives.ts` and loaders in `LazyMdxInteractive.tsx`.
5. **Lesson.** Follow this order, keeping the required H2 order from `PROJECT_GUIDE.md` §5:
   1. picture;
   2. animation;
   3. experiment;
   4. comparison;
   5. `<VisualRecap>`;
   6. debug challenge;
   7. checklist;
   8. retrieval quiz with no animation;
   9. guided kata;
   10. independent kata.
6. **Reinforce.** Add flashcards that name the visual anchor (for example "Picture the ladder…"). Register the deck.
7. **Validate.** Component tests that fail on wrong semantics; full suite; build; Playwright captures at 1440 and 390 px.

## 9. MDX diagram kit (static diagrams written as data)

Use the kit when a concept needs an accurate picture but not an interactive model. It draws with the same encodings as the visuals above: role tags (DRV, MON…), TLM port symbols (■ port, ○ export, ● imp, ◆ analysis port), line styles, and theme-safe colours. It is readable at 390 px and has an accessible name. Data errors (unknown node, overlapping cells, a waveform longer than its edge count) appear on the page as a "Diagram data error" notice. They are never drawn silently, and the lesson sweep fails on them.

**Geometry warnings.** `layoutGridDiagram` also measures what it will draw, with the same anchors and label chip (`edgeLabelBox`: 6.2 px per character + 8, 16 px tall, centred on the edge's midpoint) that `BlockDiagram` uses, and reports in `warnings`:

| Code | Means | Usual fix |
|---|---|---|
| `label-hides-edge` | The label chip covers so much of its line that less than one arrowhead (or 6 px of a plain line) shows. A 10-character label over the default 64 px column gap hides the whole line. | Shorter label, wider `gapX`/`gapY`/`cellWidth`, or name it in the caption. |
| `label-same-point` | Two labels are centred on the same point (crossing or converging edges). | Move an edge end, add `via`, or set `spreadAnchors`. |
| `label-overlap` | Two label chips overlap. | As above. |
| `label-on-node` | A label chip covers a node it does not connect, or a container's name. | Re-route with `via` or move the node. |
| `container-same-span` | Two containers span the same cells, so they share one rectangle and their names overprint. | Drop one (a badge or sublabel can carry it), or make the outer one larger. |
| `node-text-overflow` | A part's label or sublabel does not fit inside the part even after wrapping, or cannot clear its tag chip. | Shorter text, a wider `cellWidth`, or a `colSpan`. |
| `edge-through-node` | A line runs through a part it does not connect, so it reads as if it did. | Add a `via` point, or move a node. |
| `label-on-border` | An edge label sits on a container's border and no place along its own line is clear. | Widen `gapX`/`gapY`, move an edge end, or add `via`. |
| `label-on-line` | An edge label sits on another edge's line and no place along its own line is clear. | As above. |
| `container-label-overflow` | A container's name is wider than the container. | Shorten it, or make the container span more columns. |
| `container-overlap` | A container's border runs through a part it does not hold, or two containers cross and neither holds the other. | Move the part out of the container's cells, or give the rows more room (`gapY`). |

Since 2026-12-03 (kit fixes, checkpoint 36) the MDX kit also moves text to avoid these where it can: a label or sublabel wraps inside its part (after a space or `::`, keeping every word) and clears the tag chip and the status badge; an edge label moves along its own line off a border or another line; a container's name band grows for the containers nested in its top row, and pushes the rows below down rather than reach into a part above. The warnings report what it could not fix. The rules are in DESIGN.md section 13, "Text fit and placement".

Warnings show under the diagram as a "Diagram layout warning" in development and tests, not in production. `tests/lib/diagram-kit-content.test.ts` runs every `<ArchitectureDiagram>` and `<SequenceDiagram>` in `content/curriculum/**/*.mdx` through the layout and fails on any data error or warning that is not in `tests/lib/diagram-kit-known-issues.json` (the findings that existed when the checks were added; remove an entry when you fix its diagram). `DIAGRAM_KIT_REPORT=1 npx vitest run tests/lib/diagram-kit-content.test.ts` prints every current finding with its file and line.

**Phone width.** A diagram up to 400 units wide shrinks to fit a phone as before (`min(width, 360)` px). A wider one never draws below 0.9 scale (`MIN_RENDER_SCALE`; node labels stay at 10.4 px, edge labels at 9 px) and scrolls sideways inside its own frame. Since 2026-12-03 (kit fixes, checkpoint 36), below 640 px an `<ArchitectureDiagram>` or `<SequenceDiagram>` keeps its smallest text at 11 px instead, and scrolls with a thin scrollbar. A "Scroll for the rest →" line under the drawing and a soft fade on the edge with more to show mark it from the first paint; at the scrolled end the line and the right fade turn transparent and the line keeps its height. At 640 px and wider nothing changes. While it overflows, the frame is a focusable region ("Scrollable diagram: <title>") so the arrow keys scroll it. The page itself never scrolls sideways. Narrower grids (`cellWidth={120} gapX={48}`) still read best on a phone, and a figure whose answers sit in its right column shows them only after a scroll.

**Accessibility.** An `<ArchitectureDiagram>` is `role="img"`, named by its `title` (`<title>`) and described by a generated `<desc>` that lists the components, what each container holds, and every connection with its label. A `<SequenceDiagram>` is `role="img"` with a "Steps as text" list.

Every diagram needs a `title` (its accessible name) and a `caption` that tells the learner what to look at.

### `<ArchitectureDiagram>`: components and connections on a grid

Nodes sit on a grid by `col` and `row` (zero-based), with optional `colSpan` and `rowSpan`. Containers (`container: true`) are drawn around the cells they span, with growing margins when nested. Edges connect node ids or port ids. `via` adds bend points in grid units (fractions allowed).

```mdx
<ArchitectureDiagram
  title="A UVM environment with one active agent and a scoreboard"
  caption="Data flows from the sequencer to the driver, and from the monitor's analysis port to the scoreboard."
  nodes={[
    { id: "env", label: "env", kind: "env", col: 0, row: 0, colSpan: 3, rowSpan: 2, container: true },
    { id: "agt", label: "agent (active)", kind: "agent", col: 0, row: 0, colSpan: 2, rowSpan: 2, container: true },
    { id: "sqr", label: "sqr", kind: "sequencer", col: 0, row: 0 },
    { id: "drv", label: "drv", kind: "driver", col: 0, row: 1 },
    { id: "mon", label: "mon", kind: "monitor", col: 1, row: 1 },
    { id: "scb", label: "scb", kind: "scoreboard", col: 2, row: 1 }
  ]}
  ports={[
    { id: "drv.port", node: "drv", side: "top", kind: "port", label: "seq_item_port" },
    { id: "sqr.export", node: "sqr", side: "bottom", kind: "export", label: "seq_item_export" },
    { id: "mon.ap", node: "mon", side: "right", kind: "analysis_port", label: "ap" },
    { id: "scb.imp", node: "scb", side: "left", kind: "analysis_imp", label: "analysis_export" }
  ]}
  edges={[
    { from: "drv.port", to: "sqr.export", style: "control", label: "get_next_item" },
    { from: "mon.ap", to: "scb.imp", style: "data", label: "write(t)" }
  ]}
/>
```

Node kinds: `test env agent sequencer driver monitor scoreboard subscriber predictor model fifo sequence dut interface reg generic`. Edge styles: `data` (solid with a filled arrow), `control` (dotted), `causal` (dashed, call order), `structural` (plain).

The legend (on by default when there are ports or edges) lists only the node roles, port symbols and line styles the diagram draws, each with its colour and shape drawn beside the term, so a protocol diagram with plain bus lines shows "connection (no direction)" and no UVM port symbols. In a shown legend every role colour in use has its term: "design" and "testbench" whenever any part is drawn in that role, from its kind or from a `role` (plain words, true of every part they cover: a `dut` node already says DUT on its tag), and "interface" and "register model" for those kinds. A part whose side a role overrode counts under the role it is drawn in, and a part drawn in a state (active, error, ok, dim) adds no role term. `legend={false}` hides the lines and ports, and the role terms too unless a part takes its colour from a role; then the caption should say what the lines mean. Whenever a part takes its colour from a `role`, the role terms still show, in an architecture figure with no legend and under a `<SequenceDiagram>` too, so every role colour drawn has its term.

Colours follow DESIGN.md section 13 (`docs/planning/site-design-refresh-2026-11-10/DESIGN.md`): design nodes violet and square, testbench nodes amber and rounded, `interface` indigo, `reg` teal, `generic` a near-neutral tint of the lesson's tier unless it has a `role`; states win over roles; data lines indigo, control dotted (amber where it touches a testbench node, neutral elsewhere), causal and structural neutral; numbered steps ("1. ") on filled badges; ok and error also marked ✓ and ✕.

**Roles without tags.** A node or participant whose kind is `generic` can take `role: "design" | "testbench"`: the role's colour, corner shape (design square, testbench pill) and lifeline, with no tag chip and no change to the text or geometry; the legend lists the role's term. Because no tag says it, the role is said in words in the accessible description ("Decoder (design side)") and in a selectable node's name ("arbiter, design side"). Interface and register are not text-free roles: their corner shape matches a neutral box, so they keep their IF and REG tags. A role must agree with a tagged kind; any other value is a data error. The exception is the side-overridable kinds, `fifo` and `reg` (`SIDE_OVERRIDABLE_KINDS` in `figure-colours.ts`), which lessons use on both sides: a mailbox, `uvm_tlm_fifo` or analysis FIFO is testbench and a register-model register is the register model, with no role; an RTL FIFO, buffer or queue inside a design block, or a hardware register, takes `role: "design"`, keeps its FIFO or REG tag and draws as design, and the side is said in words in the description. Hand-drawn SVG figures take the same meanings with `data-fig="<role>"` (`design`, `testbench`, `interface`, `register` or `expected`, `bit-low`, `bit-high`, `active`, `x`, `mismatch`, `z`, `match`, plus `tint` for the soft fill on component boxes and `solid` for a filled mark with no text on it whose own label names its side; see DESIGN.md section 13, "Role only, tint or solid"). Assign a role only where the lesson's own words place the part on one side; the decision procedure, the arrowhead rule and the tools are in DESIGN.md section 13, "Assigning roles in lessons".

Edges attach to the centre of the node side that faces them, so several edges meeting one side share a point. `spreadAnchors` spreads them evenly along that side, ordered by where each edge comes from (off by default, so existing diagrams do not move).

### `<TimingDiagram>`: cycle-accurate waveforms

`values[k]` is the value **sampled at rising edge k**, drawn as changing just after edge k−1, like a flop output. Use `undefined` for X. Markers sit on an edge and must explain themselves through `label`.

```mdx
<TimingDiagram
  title="VALID/READY handshake"
  caption="The transfer happens at edge 3, the first edge where VALID and READY are both 1."
  edges={5}
  signals={[
    { name: "ACLK", kind: "clock" },
    { name: "VALID", kind: "bit", values: [0, 1, 1, 1, 0] },
    { name: "READY", kind: "bit", values: [0, 0, 0, 1, 0] },
    { name: "DATA", kind: "bus", values: [undefined, "D0", "D0", "D0", undefined] }
  ]}
  markers={[{ edge: 3, tone: "pass", label: "transfer: VALID and READY both 1" }]}
/>
```

For AMBA figures that already use WaveDrom, `<ProtocolWaveform>` remains available. Prefer generating that JSON from a tested model, as B-AXI-1 does.

### `<SequenceDiagram>`: who calls whom, in order

Message kinds:
- `call` (default): solid line with a filled head.
- `return`: dashed.
- `async`: no wait, open head.
- `self`: loops back to the same lifeline.
- `note`: spans `from` to `to`.
- `divider`: time passes or an event, e.g. `@(posedge clk)`.

Calls, async sends and returns are numbered. A "Steps as text" list under the drawing repeats every step for screen readers. The canvas widens when a self-message's text would run past the right edge (the last lifeline has only a few characters of room); the lifelines keep their phone scale and the extra width scrolls.

```mdx
<SequenceDiagram
  title="Sequence-driver handshake for one item"
  caption="The driver pulls items; finish_item() returns only after the driver calls item_done()."
  participants={[
    { id: "seq", label: "seq", kind: "sequence" },
    { id: "sqr", label: "sequencer", kind: "sequencer" },
    { id: "drv", label: "driver", kind: "driver" }
  ]}
  messages={[
    { from: "drv", to: "sqr", label: "get_next_item(req)" },
    { from: "seq", to: "sqr", label: "start_item(req)" },
    { kind: "note", from: "seq", to: "sqr", label: "start_item returns when the sequencer grants this sequence" },
    { from: "seq", to: "sqr", label: "finish_item(req)" },
    { kind: "return", from: "sqr", to: "drv", label: "req" },
    { kind: "self", from: "drv", label: "drive req on the pins" },
    { kind: "async", from: "drv", to: "sqr", label: "item_done()" },
    { kind: "return", from: "sqr", to: "seq", label: "finish_item returns" }
  ]}
/>
```

**Accuracy rule.** A diagram is part of the lesson's claims. Every node name, port, method and edge must match the code on the page and the standard. Reviewers check diagrams with the same rigour as code.
