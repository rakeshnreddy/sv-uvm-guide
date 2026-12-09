## ModportExplorer

Commit `0a86c03c`. File: `src/components/visuals/ModportExplorer.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`.

### Proved in

| Lesson | Embed | Gate, last line |
|---|---|---|
| `T1_Foundational/F4B_Interfaces_and_Modports/index.mdx` | line 394, no props | `PASS — every required gate passed` |

This comes from one unmodified `--only 'ModportExplorer@394'` run, taken after the last edit. No fix round was
needed.
- G2: 0 differences.
- G5: 80 texts, lowest 5.84:1; 68 marks, lowest 4.02:1; 0 below the floor.
- G6: no phone text under 11 px.
- G7: 0 new literal paints.
- G11 to G17: 0 findings.

The run also printed two REVIEW lines for G14, at 1440 in dark and light: "No drawing isolated in the default state
or after the first reveal". The component has no drawing apart from the small arrows in each row, so these are
review notes, not failures.

### Idea and focal part

From the words before the embed: "Pick each view below and read the arrows from that module's side: ◀ means the
signal flows *into* the module (`input`), ▶ means the module drives it (`output`)". The learner then predicts what
the tool does with `bus.ready <= 1'b1;` inside the module that uses the `master` view. The bullets that follow
make the point: "Direction violations are static … a modport's `input` is such a port".

- Idea: a modport is one module's view of the bundle. It sets which way each signal flows for that module, so the
  view alone decides whether a statement compiles.
- Focal part: the row of the signal that the statement under test touches (`data-fig-focus="statement-signal"`).
  - By default this is the `bus.ready` row, an input in `master`, which is the one the prediction asks about.
  - It follows the chosen view and statement.
  - If the statement names a signal the view does not list (`bus.valid <= 1;` through `drv`), no row is focal.
    The "not reachable" note and the verdict then carry the point.

### What changed and why

- **Frame.** `VisualFrame` takes `fig-panel`.
- **The module's view is a container.** It is a recessed well (`fig-well` over the card, an inset shadow and a
  `fig-generic` border).
  - It is now `self-start`, so at two columns it ends below its last line. Before, it stretched to the height of
    the code screen and left about 600 px of empty card.
  - This changes no outer height: the code screen sets the height of the row.
- **Direction, coloured as in the lesson's own picture.** The lesson's cable figure marks what a module drives with
  a filled dot and what it only reads with a hollow dot, and uses no colour for either.
  - Output (the module drives it) takes the kit's drive tone, amber. This is the ◆ of the clocking-block timeline
    and the testbench hue. The chip is `bg-fig-amber-fill text-fig-amber-text`, and the arrow is `stroke-fig-amber`
    / `fill-fig-amber`.
  - Input (the module only reads it) is neutral: a `bg-muted` chip and a `fig-generic` arrow.
  - Before, input was cyan, and cyan means 1 or active. In the `monitor` view no amber is left, which matches its
    note: "it can observe the bus but cannot drive it".
  - The interface name on the right of the side labels is in indigo text, the cable's hue in the lesson figure.
- **Depth.**
  - Rows at rest are lit objects: an output row is the amber body at 40%; an input row is neutral glass. Each has
    the rim and the 3 px shadow, and the old `border-border/60` outline.
  - The focal row sits higher: a 2 px `fig-cyan` outline with 1 px less padding (so it keeps its size), the 7 px
    shadow and a cyan glow. Cyan here means the selected statement's target.
  - The focal row's body is its own hue at full strength: amber for an output, neutral for an input. Its signal name
    is semibold, and a cyan lit trace (`fig-fx fig-trace`, 6 px) lies under its arrow, between the arrowheads.
- **Verdict.**
  - "✓ Legal" is an emerald object (full body, `border-fig-emerald`, rim). "✕ Compile-time error" is a rose object
    (full body, `border-fig-rose`, rim).
  - The heading is in the state's text hue; the rule is in the primary colour. The clause, which was `opacity-80`,
    is now `text-muted-foreground`.
  - The old literal `emerald-*` and `rose-*` classes are gone.
- **No literal colour classes left** (`cyan-*`, `amber-*`, `emerald-*` and `rose-*` were removed).
- **Not changed.**
  - The kit parts: `SegmentedControl`, `CodeTrace` (the dark code screen), `PredictionPrompt` and `FidelityBadge`.
  - Every word, `aria-*` value, role, title and test id, the DOM order and all behaviour.
  - The one added SVG element (the trace band) is `fig-fx`, `aria-hidden` through its SVG, and carries no text.

### Proof that words and behaviour did not change

The base file (`git show 42ed5f9d…:src/components/visuals/ModportExplorer.tsx`, a scratch copy) and the new file
were rendered side by side in jsdom.

- **What was compared after every action:** in document order, every `aria-*` value, role, title, test id, id
  (`useId` values normalised), name, type, value, `open`, `disabled`, input checked state and value, and all text.
  An element marked `fig-fx` with no text and no ARIA attribute is left out; the walk checks that no `fig-fx`
  element has text or ARIA.
- **The scripted walk:** each of the four views and each of its statements (13 in all). For each one:
  - with "Assumptions and limits" opened;
  - "Reveal without predicting";
  - a lock-in of each of the three options, then a change of statement and a second lock-in;
  - a reveal followed by a change of view.
  - One more walk uses the keyboard on the view group (ArrowRight, ArrowRight, End, Home, ArrowLeft).
- **Result:** 487 states (104 of them with the verdict shown), 0 differences.
- **Check of the check:** a copy with one word changed ("reachable" to "reachble") gave 276 differences in 487
  states. Those are the states that show that note.

The scripts are scratch files and are not committed. The capture tool's state walk and the 16 extra captures below
also ran on the final file.

### Heights

From the BEFORE and AFTER captures (24 each: 6 states, 390 and 1440, both themes). After equals before in all 24,
in both themes.

| State | 390 before / after | 1440 before / after |
|---|---|---|
| default (reserved: mobile 2153, desktop 1401) | 2153 / 2153 | 1401 / 1401 |
| assumptions open; pick "master"; pick `bus.ready <= 1;`; option picked | 2341 / 2341 | 1509 / 1509 |
| prediction locked in (revealed) | 2755 / 2755 | 1735 / 1735 |

- No state grew. No text had to be made larger: the smallest text in the component is `text-xs` (12 px), as
  before.
- The capture tool's walk stays in the `master` view. I took 16 extra AFTER captures with a scratch Playwright
  script, at 390 and 1440 in both themes, and looked at them:
  - master with `bus.addr` locked in as legal: 2199 / 1459;
  - drv with `bus.cb.valid` locked in as legal: 2287 / 1543;
  - monitor: 2105 / 1401;
  - drv with `bus.valid <= 1;` (unreachable): 2161 / 1425.
  These have no BEFORE capture to compare with. The change touches only paint, the well's self-alignment and
  1 px padding paired with a 1 px thicker border, so I expect them to match, but this was not measured.
- 768 and 1280 were not captured (the task asked for 390 and 1440).

### What I looked at

- The AFTER sheets, and at full size the 1440 default and the 1440 and 390 lock-in states in both themes.
- The 16 extra captures. At full size I looked at: master legal at 1440 light, drv legal at 390 dark, and drv
  unreachable at 390 light.
- In light mode the well is barely darker than the card. That is the `--fig-well` value in light, as in other
  components.

### Test expectations changed

None. `tests/components/visuals/ModportExplorer.test.tsx`: 7 of 7 pass. `eslint` is clean on the component and its
test. `npx tsc --noEmit -p .` printed no errors.

### Decisions a reviewer may overturn

- **Input is neutral and output is amber.** Input was cyan; the reasons are in "What changed". The alternative is
  to keep two hues. No protected hue means "read", though: cyan means active or 1, and violet (the kit's ▼ sample
  tone) means design, which would read wrongly in the `slave` view.
- **The focal row is the statement's target.** It is marked with the cyan selection outline, glow and trace band.
  Its body keeps its own hue. The words name both the arrows and the prediction about `bus.ready`; the row joins
  the two.
- **The verdict box is at full strength with the rim shadow, but no glow.** That leaves the focal row as the only
  glowing part.
- **The module view is `self-start`.** At two columns this removes the empty part of the card. The code screen
  beside it is unchanged.

### Lesson-file edits requested

None.

### Kit requests

None new. `PredictionPrompt` is a kit part and was not touched.

### Unresolved

- The `G14` REVIEW notes ("No drawing isolated…") at 1440 in both themes. They were not failures, and I did not
  change anything for them.
- There is no BEFORE capture of the `slave`, `monitor` and `drv` views or of a legal verdict (see Heights).

### Review fixes

- **Fault (art): output rows were amber.** Amber is protected for testbench and Z, and no protected hue means
  "drives". In the `slave` view the driving module is the DUT, so its output `ready` showed in the testbench hue.
  - Fix: direction now carries no hue, as in the lesson's cable figure (filled dot for what a module drives, hollow
    dot for what it reads). An output chip is filled ink (`bg-foreground text-background`) with a solid ink arrow
    (`stroke-foreground` / `fill-foreground`). An input chip is hollow (transparent, a 1 px inset ring in
    `foreground/45`) with the lighter `fig-generic` arrow. Every row body is the neutral glass at rest; the amber
    body constants are gone.
  - The focal row keeps its cyan outline, glow and trace band. No amber is left in the component's own paint (the
    amber "Lock in prediction" button belongs to the kit's `PredictionPrompt`).
  - The ring is inset, so no size changed.
- **Heights.** The capture tool's 24 AFTER states (390 and 1440, both themes) match the earlier AFTER heights in all
  24 (default 2153 / 1401, the reserved heights). Extra captures of the `slave` view: 2153 / 1401 in both themes;
  `drv` (first statement): 2161 / 1445. There is no BEFORE capture of `drv` with that statement.
- **Looked at:** the AFTER default sheet; the 1440 default at full size in both themes; `slave` at 1440 dark and
  `drv` at 390 light at full size.
- **Checks:** `ModportExplorer.test.tsx` 7 of 7 pass; eslint clean on the component and its test.
- **Gate** (`--only 'ModportExplorer@394'`, base `42ed5f9d`): `PASS — every required gate passed`. G2 0 differences;
  G5 80 texts (min 5.84:1), 52 marks (min 4.02:1), 0 below floor; G6 0; G7 0 new literal paints; G11 to G17 0
  findings. The two G14 REVIEW notes at 1440 ("No drawing isolated…") are unchanged from the first round.
