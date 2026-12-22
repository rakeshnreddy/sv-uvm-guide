# Figures batch 8: six interactives in the new figure look

Branch `figures/batch-8`, cut from `curriculum-quality-program` at `0d2a422a7` (checkpoint 55). Base commit for every
gate run: `0d2a422a7783608ff53d3acfc566fb96ec3fe808`. The gate bases (`reports/<lesson>.0d2a422a7783.base.json`, 13
files, one per lesson) were captured before any edit and committed in `c578f270c`, which changes no source file. One
restyle commit and one write-up commit per component, plus review-fix commits for `AxiMemoryMathVisualizer`
(`55aac2a15`) and `TelemetryEventBusVisualizer` (`d715d575b`, write-up `9525fc307`). The write-ups are kept in
`batch-8.parts/<Component>.md`. State per component: `batch-8-status.md`. The closing stage on the lead's rulings and its gate record (19 of 19
embeds pass) are in "Closing stage (2026-12-21)" near the end; the sections before it describe the batch before that
stage.

**Deferred to a later run, not restyled here**: none.

**Shared parts**: none. None of the six components imports an old-look file under `src/components` outside the diagram
kit and the ui primitives (every component-level import is a kit file, the rest are `src/lib` models and utils), so no
shared part was restyled and no other users needed gate runs.

## Result

Six interactives are restyled. Each component job worked only on its own file:

| Component | Commits (write-up) | File | Embeds |
|---|---|---|---|
| `TelemetryEventBusVisualizer` | `b312831e0`, review fix `d715d575b` (`90cdb65fa`, `9525fc307`) | `src/components/visuals/TelemetryEventBusVisualizer.tsx` | 3 |
| `UvmPhasingDiagram` | `b734978ce` (`41399fee2`) | `src/components/diagrams/UvmPhasingDiagram.tsx` | 3 |
| `AxiChannelHandshakeVisualizer` | `f3a007e68` (`99501d3e5`) | `src/components/visualizers/AxiChannelHandshakeVisualizer.tsx` | 4 |
| `AxiDeadlockSimulator` | `86a6eda7c` (`a68239421`) | `src/components/visualizers/AxiDeadlockSimulator.tsx` | 3 |
| `MultiAgentCoordinationVisualizer` | `108c092b2` (`d5b380628`) | `src/components/visuals/MultiAgentCoordinationVisualizer.tsx` | 3 |
| `AxiMemoryMathVisualizer` | `98ead1110`, review fix `55aac2a15` (`f8f61e12b`, `55aac2a15`) | `src/components/visualizers/AxiMemoryMathVisualizer.tsx` | 3 |

19 embeds in 13 lesson files: I-UVM-1C (`UvmPhasingDiagram@363`), A-UVM-6 (`UvmPhasingDiagram@495`), E-UVM-ML-1
(`UvmPhasingDiagram@467`), I-UVM-1D (`TelemetryEventBusVisualizer@335`), A-UVM-9 (`TelemetryEventBusVisualizer@690`,
`MultiAgentCoordinationVisualizer@375`), E-DBG-1 (`TelemetryEventBusVisualizer@114`), B-AMBA-2
(`AxiChannelHandshakeVisualizer@433`, `AxiDeadlockSimulator@757`), B-AXI-1 (`AxiChannelHandshakeVisualizer@203` and
`@367`), E-PYUVM-1 (`AxiChannelHandshakeVisualizer@220`), A-UVM-8 (`MultiAgentCoordinationVisualizer@437` and `@795`,
`mode="debug"`), B-AMBA-F3 (`AxiDeadlockSimulator@394`, `AxiMemoryMathVisualizer@405`), B-AXI-5
(`AxiDeadlockSimulator@122`, `AxiMemoryMathVisualizer@426`) and B-AXI-2 (`AxiMemoryMathVisualizer@143`). All are
`index.mdx`. No lesson changed since the base. Two test files gained one test each in the review fixes
(`tests/components/AxiMemoryMathVisualizer.test.tsx`, `tests/components/visuals/TelemetryEventBusVisualizer.test.tsx`);
no existing expectation changed. No kit file, gate file, exceptions file, existing baseline, `TASKS.md` or tracker file
was edited.

### Gate record (wrap job, 2026-12-21)

Every line is the last line of an unmodified run on the branch head `9525fc307` (the last source change is `d715d575b`),
`node scripts/figure-gates.cjs <lesson> --base 0d2a422a7783608ff53d3acfc566fb96ec3fe808 --url http://127.0.0.1:3210
--only '<id>'`, through `scripts/browser-slot.sh`, one at a time (logs kept outside the repository with the batch-8
tools, not committed). **16 of 19 embeds pass; the 3 `AxiDeadlockSimulator` embeds fail G12 only** (see "Gate failures
left"). The passing runs exited 0, the failing ones 1; none timed out or was retried. Each run took 33 to 503 s.

| Embed | Last line | Notes |
|---|---|---|
| `UvmPhasingDiagram@363` (I-UVM-1C) | `PASS — every required gate passed` | G2 0 differences; G5 64 texts min 5.49:1, 60 marks min 3.46:1; G6 0; G7 0 new literal paints; G11 to G17 0 findings. |
| `UvmPhasingDiagram@495` (A-UVM-6) | `PASS — every required gate passed` | The same, G5 texts min 5.50:1. |
| `UvmPhasingDiagram@467` (E-UVM-ML-1) | `PASS — every required gate passed` | The same as @363. |
| `TelemetryEventBusVisualizer@335` (I-UVM-1D) | `PASS — every required gate passed` | G2 0; G5 588 texts min 5.34:1, 220 marks min 5.42:1; G6 0; G7 0; G11 to G17 0. REVIEW G14 "No drawing isolated…", 1440 dark and light (S1). |
| `TelemetryEventBusVisualizer@690` (A-UVM-9) | `PASS — every required gate passed` | The same figures and REVIEW notes as @335. |
| `TelemetryEventBusVisualizer@114` (E-DBG-1) | `PASS — every required gate passed` | The same, G5 texts min 5.31:1. |
| `AxiChannelHandshakeVisualizer@433` (B-AMBA-2) | `PASS — every required gate passed` | G2 0; G5 20 texts and 16 marks, min 6.25:1; G6 0; G7 0; G11 to G17 0. 84 KIT NOTE lines on the kit waveform (S8): G5 transparent hit rects and grid lines (`stroke-muted-foreground/25` 1.45 to 1.61:1, `stroke-border/70` 1.14 to 1.27:1), G15 READY toggle cells against inactive siblings. |
| `AxiChannelHandshakeVisualizer@203` (B-AXI-1) | `PASS — every required gate passed` | The same figures and 84 kit notes as @433. |
| `AxiChannelHandshakeVisualizer@367` (B-AXI-1, channels) | `PASS — every required gate passed` | The same figures; 208 kit notes of the same kinds (five channel waveforms). |
| `AxiChannelHandshakeVisualizer@220` (E-PYUVM-1) | `PASS — every required gate passed` | The same figures and 84 kit notes as @433. |
| `MultiAgentCoordinationVisualizer@437` (A-UVM-8) | `PASS — every required gate passed` | G2 0; G5 12 texts min 6.11:1, 8 marks min 4.26:1; G6 0; G7 0; G11 to G17 0 (G17 16 views). 302 KIT NOTE lines on the kit `BlockDiagram` and timeline: G6 labels at 6.75 px at 390, G12 edge labels crossing marks (`data_sqr`, `irq_sqr`, `data_seq`, `returned`), G5 grid lines 1.62:1. |
| `MultiAgentCoordinationVisualizer@795` (A-UVM-8, debug) | `PASS — every required gate passed` | G2 0; G5 260 texts min 5.68:1, 8 marks min 6.14:1; G6 0; G7 0; G11 to G17 0. REVIEW G14 "No drawing isolated…", 1440 dark and light (S1). |
| `MultiAgentCoordinationVisualizer@375` (A-UVM-9) | `PASS — every required gate passed` | The same figures and 302 kit notes as @437. |
| `AxiDeadlockSimulator@757` (B-AMBA-2) | `FAIL — 1 of 11 gates failed` | **FAIL G12** 8 views, 26 findings ("N / path (label intersects a painted mark)"). Every other gate passes: G2 0; G5 164 texts min 6.05:1, 100 marks min 3.92:1; G6 0; G7 0; G11, G13 to G17 0. |
| `AxiDeadlockSimulator@394` (B-AMBA-F3) | `FAIL — 1 of 11 gates failed` | **FAIL G12**, 24 findings; the rest as @757. |
| `AxiDeadlockSimulator@122` (B-AXI-5) | `FAIL — 1 of 11 gates failed` | **FAIL G12**, 26 findings; the rest as @757. |
| `AxiMemoryMathVisualizer@405` (B-AMBA-F3) | `PASS — every required gate passed` | G2 0; G5 148 texts min 6.16:1, 120 marks min 3.91:1; G6 0; G7 0; G11 to G17 0. REVIEW G14 "No drawing isolated…", 1440 dark and light (S1). |
| `AxiMemoryMathVisualizer@143` (B-AXI-2) | `PASS — every required gate passed` | The same figures and REVIEW notes as @405. |
| `AxiMemoryMathVisualizer@426` (B-AXI-5) | `PASS — every required gate passed` | The same figures and REVIEW notes as @405. |

Before each run swap used was 9.5 to 10.2 GB, memory free 40 to 49%, disk free 17 to 18 GB; no run had to wait. The load
average was high (about 38 to 72 at the end, from other projects on the machine).

### Checks at the end of the job

- `npx tsc --noEmit -p .`: rc 0, no output.
- `eslint --max-warnings 0` on the six changed `.tsx` files and the two changed test files: rc 0.
- `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1 --testTimeout 60000` on
  `tests/components/UvmPhasingDiagram.test.tsx`, `tests/components/visuals/TelemetryEventBusVisualizer.test.tsx`,
  `tests/components/AxiChannelHandshakeVisualizer.test.tsx`, `tests/components/AxiDeadlockSimulator.test.tsx`,
  `tests/components/MultiAgentCoordinationVisualizer.test.tsx`, `tests/components/AxiMemoryMathVisualizer.test.tsx`,
  `tests/components/InteractiveSlot.test.tsx`, `tests/lib/block-diagram-overlap.test.ts`,
  `tests/amba-curriculum-content.spec.ts` (a Vitest file) and `tests/components/a11y-phase0.test.tsx`: 10 files, 106 of
  106 tests pass. (The longer test timeout was set because `a11y-phase0` timed out once at 18 s for two component jobs
  on a loaded machine; here it passed on the first run.)

### Heights

Every default state is on its reserved height (`lazy-mdx-interactives.ts`) at 390 and 1440 in both themes, and every
state the capture tool reached has the same height as its BEFORE capture: `TelemetryEventBusVisualizer` 120 of 120,
`AxiChannelHandshakeVisualizer` 80 of 80, `UvmPhasingDiagram` every captured state of each embed except the two revealed
states at 390, `AxiDeadlockSimulator` 192 of 192, `MultiAgentCoordinationVisualizer` 68 of 68, `AxiMemoryMathVisualizer` 144 of
144. **One operated state grew**: `UvmPhasingDiagram` revealed at 390, +59 px (lock-in 3018 to 3077, trace open 3210 to
3269), because the timeline's labels were about 5 px and are now 11 px (the drawing is laid out at 1 unit = 1 px below a
685 px box). The states the capture tool does not reach (other scenario tabs, presets, debug states, failing runs) have
AFTER heights only, from scratch Playwright scripts. Tablet widths and 1280 were not captured by the component jobs;
the reviewer measured the default state at 1280 off its reserved height for five components (finding 24, most likely the
base's behaviour).

## How the evidence was taken

- Every browser job (captures, gate runs, scratch Playwright scripts) went through `scripts/browser-slot.sh`, one at a
  time per job, against the worktree's dev server on port 3210. No job had to wait on memory, swap or disk (swap used
  stayed between 9 and 12.2 GB, memory free 36 to 59%, disk free 17 to 26 GB).
- BEFORE captures were taken by the setup job with `figure-capture --states all` at 390 and 1440 in both themes. They
  took 2 h 10 min; the A-UVM-6 and A-UVM-9 pages loaded slowly (about 400 s and 260 s per width and theme). The
  capture tool's own sequence ended early for `AxiChannelHandshakeVisualizer` (5 states per embed) and
  `MultiAgentCoordinationVisualizer` (5 or 7), so their other scenario tabs, debug and failure states have no BEFORE.
- AFTER captures were taken by each component job the same way, with compare sheets, plus scratch-script states for
  what the capture tool does not reach. Captures are not committed; after the wrap only the AFTER contact sheets are
  kept under `test-results/design-previews/batch-8/<Component>/after/`.
- Scratch-script shots taller than the window have the site's sticky header painted over a band of the figure (the
  screenshot method, not the component); those bands were not reviewable from the images (finding 15).
- The words-and-behaviour proof is a jsdom walk per component: the base file (`git show 0d2a422a7:...`) and the new
  file side by side, the same action on both, comparing all text, every attribute but `class`, `style` and
  `data-fig-*` (ids normalised), input values, checked, disabled and open state after every action, with a planted
  change in a base copy caught. Totals: `TelemetryEventBusVisualizer` 2,064 steps, `UvmPhasingDiagram` 1,834 states,
  `AxiChannelHandshakeVisualizer` 3,966 steps (two configurations), `AxiDeadlockSimulator` 7,192 steps,
  `MultiAgentCoordinationVisualizer` 4,682 steps, `AxiMemoryMathVisualizer` 1,800 states: 0 differences in each. The
  scripts are scratch files, not committed; those for `UvmPhasingDiagram` and `AxiMemoryMathVisualizer` were deleted
  after use (finding 36). The two review fixes were not walked again; the checker and reviewer read their diffs, and the
  fixes change classes, one `data-fig-focus` placement and decorative `aria-hidden` spans only.
- An independent review looked at the rendered pages and the diff through three lenses (art, robust, code) after the
  component jobs; fix jobs took the four faults (two causes); a checker measured the result on the page in Chromium and
  WebKit (see "Independent review").

## Rules applied to all

- No word, `aria-*` value, role, title, test id, form value or behaviour changes in any state (proof above).
- The default state keeps its outer height; one operated state grew where text under 11 px had to become legible
  (`UvmPhasingDiagram` revealed at 390, +59 px).
- Every `VisualFrame` gets `fig-panel`. Containers and trays are recessed opaque wells with a `border-border` hairline
  (S12); parts are glass objects. The focal part is raised and carries a focal outline that takes no layout; other parts
  rest at 40% (S3). One focal part at a time, taken from the lesson's words; it appears or moves on the reveal.
- The focal outline is on a plain wrapper, a table row's cells, an SVG group or a card, never on a `<button>` or a
  `<figure>` (S4). Four components ring in the foreground colour (`AxiChannelHandshakeVisualizer`, `AxiDeadlockSimulator`
  and `AxiMemoryMathVisualizer` with a 2 px ring or outline; `UvmPhasingDiagram` with a 2.5-wide foreground end line);
  `TelemetryEventBusVisualizer` and `MultiAgentCoordinationVisualizer` use a 2.5 px `border-fig-generic` overlay
  (finding 33).
- Colour only through the figure tokens and the protected role and state hues. No literal palette class is left in the
  six files (a grep of the base files finds 166 such classes, 16 to 38 per file; the same grep on the head finds 0; G7
  0 new literal paints on every embed). Info blue is not a figure state:
  endings that are neither an error nor a clean end are neutral (S10), with one exception read the other way in
  `UvmPhasingDiagram` (findings 7, 28).
- Code, logs and traces stay the dark code screen in both themes (S5).
- A well, tray, verdict or card on the amber prediction card is opaque (S7).
- Controls (S2, S14): action buttons are the filled `bg-primary` button with `min-h-10` kept; checkboxes and radios take
  `accent-primary`; a selected choice card `border-primary bg-primary/10`. Class constants stay plain strings (S9).
- Shadow tokens are written `hsl(var(--fig-obj-shadow))` with no second alpha (S18).
- Kit parts keep their own look (S8); what is seen in the old look is listed as kit requests.

## Decisions a reviewer may want to overturn

- **Focal parts chosen**: the packet 5 SCB report, its row in the fate table after the reveal
  (`TelemetryEventBusVisualizer`; before the reveal a code-ink outline on the packet 5 log line, not declared as
  `data-fig-focus`); the run_phase end line, or PH_TIMEOUT in a run that never ends (`UvmPhasingDiagram`; nothing before
  the reveal); the edge readout after the answer is shown (`AxiChannelHandshakeVisualizer`; nothing of its own before);
  the wait-for graph screen after the reveal (`AxiDeadlockSimulator`); `v_sqr` in Explore and the failing log in Debug
  (`MultiAgentCoordinationVisualizer`); the transfer table in all three embeds (`AxiMemoryMathVisualizer`).
- **S10 read two ways**: the false-pass "warn" verdict in `UvmPhasingDiagram` is rose (a fault in the test), where
  `TelemetryEventBusVisualizer` ("fails for the wrong reason") and `AxiDeadlockSimulator` (latent violation) made the same
  kind of outcome neutral (findings 7, 28).
- **Filled primary buttons on the code screen**: `UvmPhasingDiagram`'s five code-line toggles are filled `bg-primary`
  (as in `MethodologyPhaseVisualizer`, which the lead let stand in batch 9), while `MultiAgentCoordinationVisualizer`'s
  suspect buttons on the same kind of screen use the code inks (findings 8, 35).
- **Three verdict looks in one batch**: flat soft fill with hue text (`UvmPhasingDiagram`, `AxiDeadlockSimulator`), glass
  at rest with foreground text (`TelemetryEventBusVisualizer`, `MultiAgentCoordinationVisualizer`), full-strength raised
  with foreground text (`AxiMemoryMathVisualizer`, a second raised object beside the focal table; findings 4, 29, 34).
- **Two focal-ring looks**: `border-fig-generic` overlays in `TelemetryEventBusVisualizer` and
  `MultiAgentCoordinationVisualizer` (the gate measures only `border-fig-*` marks), foreground rings elsewhere (finding
  33). `MultiAgentCoordinationVisualizer`'s debug ring sits 5 px outside the log, in the frame's padding (finding 32).
- **Hues changed meaning**: `$error: invisible to UVM` amber to rose (`TelemetryEventBusVisualizer`); drain time amber to
  neutral, ▼ and ◆ slate and violet to neutral (`UvmPhasingDiagram`); allowed waits outside a loop amber to emerald,
  forbidden amber to rose (`AxiDeadlockSimulator`); `join_any` and `join_none` fix results amber to rose, the cycle
  readout cyan to neutral (`MultiAgentCoordinationVisualizer`); "↺ wrapped" amber to neutral, WSTRB lane toggles on the
  cyan and rose state tokens (`AxiMemoryMathVisualizer`); the debug task card's rose wash to a neutral tray
  (`AxiChannelHandshakeVisualizer`).
- **Phone layouts**: `UvmPhasingDiagram` lays the timeline out at 1 unit = 1 px below a 685 px box (ResizeObserver;
  the one height growth); `AxiDeadlockSimulator` sets larger SVG text and badge radius below `sm` (a viewport switch,
  finding 31).
- **`AxiMemoryMathVisualizer` focal table**: a single focal part for all three embeds (no props), though in B-AMBA-F3 and
  B-AXI-5 the verdicts carry most of the point.

## Components

One section per component, built from `batch-8.parts/<Component>.md` (kept). Each section is the component job's own
account (with its review-fix section where there is one); the wrap job only shifted the heading levels.

## TelemetryEventBusVisualizer

Commit `b312831e0`. File: `src/components/visuals/TelemetryEventBusVisualizer.tsx` (only this file). Base commit for
every gate run: `0d2a422a7783608ff53d3acfc566fb96ec3fe808`. Its kit parts (`VisualFrame`, `SegmentedControl`,
`PredictionPrompt`) keep their own look. No test, lesson, kit, gate, exceptions or baseline file was edited.

### Idea and focal part per embed

All three embeds are `<TelemetryEventBusVisualizer />` with no props, so the component has one configuration.

- **I-UVM-1D `index.mdx` @335.** The words before it: `crc_inject_test` corrupts the CRC of packets 2 and 4 on purpose
  (two *expected* `CRC` errors); "packet 5 then exposes a *real* DUT bug through an `SCB` error"; five questions on what
  each knob does to the count. Idea: reporting knobs change which errors are counted, and the one that matters is the
  real bug. Focal part: the packet 5 `SCB` report.
- **A-UVM-9 `index.mdx` @690.** The words: predict the `UVM_ERROR` count for `none`, `crc_demoter` and
  `error_swallower`; the debrief: "`crc_demoter` leaves 1: the real bug still fails the run", "`error_swallower` leaves 0:
  the run passes with a real bug in it". Same focal part: the packet 5 report.
- **E-DBG-1 `index.mdx` @114.** The words: three presets (demote, catch every error, `UVM_NO_ACTION`); the debrief judges
  each verdict honest or "a lie" by whether the real `SCB` mismatch is counted. Same focal part.
- In the component: after the reveal the focal part is the real bug's row in the fate table (`data-fig-focus="real-bug-row"`,
  a 2.5 px `border-fig-generic` overlay with a soft glow, `absolute inset-0` on the row, so it takes no layout). Before the
  reveal the packet 5 line in "Reports issued" carries a 2 px outline in the code screen's own ink (`border-code-foreground`),
  which is **not declared** as `data-fig-focus` (see Decisions). It hides through `group-has-[[data-fig-focus=real-bug-row]]`
  once the row exists, so one part is ringed at a time (checked in jsdom at every step of the proof walks).

### What changed in the look

- **Panel.** `VisualFrame` takes `fig-panel` (plus the `group/tele` name for the ring switch). No size change.
- **Knobs tray.** Was a plain `bg-card` box; now a recessed opaque well (`border-border`, `--fig-well`, inset shadow; S12).
- **Issued log.** Stays the dark code screen (S5). The time and source columns were literal `slate-400`; now
  `text-code-muted`. The packet 5 line takes the outline above; its `li` is `w-max min-w-full`, so at 390 the ring wraps
  the whole scrolled line and its right end goes behind the scroller's edge instead of crossing the code text.
- **Fate table.** Sits on the amber prediction card: now opaque (`bg-card`, `border-border`; S7). Real bug row: the rose
  soft fill (`bg-fig-rose-fill`, error) at full strength with the focal ring; its "Real bug" chip
  `bg-fig-rose-fill text-fig-rose-text`.
- **Fate cues.** Rose (`text-fig-rose-text`) is an error lost to UVM's count: caught, `UVM_NO_ACTION`, and `$error`
  (invisible to UVM; it was amber, which means testbench or Z). Emerald (`text-fig-emerald-text`) is "shown + counted".
  "counted, not shown" was sky (info, not a figure hue; S10): now the foreground. Filtered and not reached stay muted.
  Glyphs and words kept. The "↓ demoted to" chip was amber: now a neutral chip (`border-border bg-muted text-foreground`).
- **Verdict.** Right reason: emerald object at rest strength (ok). Bug escapes: rose object at rest strength (error).
  Fails for the wrong reason (was amber): neutral opaque readout (S10). Border width and padding unchanged.
- **Kept.** The simulator log, report summary, catcher and test code stay the dark code screen in both themes (S5). No
  button or control was restyled (S2, S9). All 25 literal palette classes removed, none added.
- No word, aria value, role, title, test id, form value, border width, padding or element order changed. Added elements:
  two empty `aria-hidden` spans (the log outline, the `FocalRing`); the packet 5 `li` and the real bug `tr` took
  `relative`.

### Proof (words and behaviour)

In jsdom (scratch, not committed): the base file (`git show 0d2a422a:src/components/visuals/TelemetryEventBusVisualizer.tsx`
into the git-ignored `test-results/proof-telemetry/`) and the new file rendered side by side. Compared after every action:
every element's own text, every attribute except `class`, `style` and `data-fig-*` (React ids mapped in order), input
value, checked, disabled and `details` open state, and the whole text. The two ring spans are skipped (the check fails
if one holds text or children or is not `aria-hidden`); it also fails if more than one `data-fig-focus` exists or the log
outline is missing.

- Eight seeded walks of 150 actions over every enabled control (presets, the four knobs by click and by arrow key,
  prediction options, lock in, reveal without predicting, every `summary`): **1,200 steps, 254 distinct states, 86 steps
  in a revealed state, 0 differences.**
- A scripted walk: every knob combination (3 x 3 x 3 x 2 = 54), each with every prediction option locked in and with
  reveal without predicting, all `details` opened, then the prediction re-armed by a knob: **864 steps, 0 differences.**
- The check catches a change (one word altered in a snapshot is reported).
- Run again after the last change to the component's paint: same counts, 0 differences.

Unit tests `tests/components/visuals/TelemetryEventBusVisualizer.test.tsx` and `tests/components/a11y-phase0.test.tsx`:
19 of 19 pass, unchanged. `eslint --max-warnings 0` on the component and its test: clean. `npx tsc --noEmit -p .`: one
error, in my own scratch config under `test-results/proof-telemetry/` (since deleted); none in the component or its test.

### Heights

Reserved: height 1122, midHeight 1078, tabletHeight 1122, mobileHeight 1676. Measured with `scripts/figure-capture.cjs`
(`--states all --max-states 20`, 390 and 1440, both themes) for all three embeds; every AFTER height equals its BEFORE
(120 of 120 captures).

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 1676 | 1676 | 1122 | 1122 |
| "Assumptions and limits" open, presets, knobs, option picked | 2112 | 2112 | 1318 | 1318 |
| "Lock in prediction" (revealed) | 4234 | 4234 | 2837 | 2837 |
| "Pipeline steps" open | 4354 | 4354 | 2893 | 2893 |

Revealed preset states (scratch Playwright, after only, both themes equal): Demote 4445 / 3181, Catch every error
4461 / 2973, `UVM_NO_ACTION` 3874 / 2733, `+UVM_MAX_QUIT_COUNT=2` 3694 / 2641 (390 / 1440). No class that sets a size
changed, so no operated state grew.

### Gate result per embed

From unmodified runs after the last change to anything that runs (a comment in the file's header was reworded after the
runs, before the commit):

- **TelemetryEventBusVisualizer@335:** PASS, every required gate (G2, G5 min texts 5.34:1 and marks 5.42:1, G6, G7, G11
  to G17). G14 REVIEW: "No drawing isolated in the default state or after the first reveal" (1440 dark and light),
  accepted under S1.
- **TelemetryEventBusVisualizer@690:** PASS, same gates and the same two G14 REVIEW notes.
- **TelemetryEventBusVisualizer@114:** PASS, same gates (G5 min texts 5.31:1) and the same two G14 REVIEW notes.
- An earlier run on @335 failed G17 ("default/revealed focal part has no measurable outline"): the outline was then a
  `border-code-foreground` span in the log and an inset shadow on the row's cells (a `tr` outline does not paint in a
  collapsed table). Fixed by the `border-fig-generic` overlay on the row and by not declaring the log outline.

### Evidence

`test-results/design-previews/batch-8/TelemetryEventBusVisualizer/after/` (not committed): one folder per lesson (all
states, sheets) and `revealed/` (the four presets revealed, `heights.json`). Looked at: 1440 light and 1440 dark revealed
with pipeline steps open, 390 dark default, the @114 default sheet, 390 light revealed with steps open (@690), and crops
of 1440 light demote and catch-every-error, 390 light catch-every-error and default, 390 dark demote.

### Decisions a reviewer may overturn

- **The log outline before the reveal is not declared as the focal part.** No figure token holds 3:1 on the code screen
  in both themes (the code screen is dark in light mode; `fig-generic` is 36% grey there), and the gate only measures
  `border-fig-*` marks. So the default state has an undeclared outline in the code screen's ink, and the declared focal
  part exists only after the reveal (G14 counts the revealed one). The alternative is no outline before the reveal.
- **`$error: invisible to UVM` is rose** (was amber): it is an error UVM never counts, the same story as caught and
  dropped errors. Amber means testbench or Z.
- **"Test FAILS for the wrong reasons / not because of the real bug" is a neutral readout** (was amber), under S10: it is
  neither the escape (rose) nor the honest fail (emerald).
- **The focal ring is `border-fig-generic` 2.5 px** (as `ConfigDbExplorer` in batch 9), not the foreground, because the
  gate measures only `border-fig-*` marks.

### Kit requests

- `PredictionPrompt`: amber card, amber "Lock in prediction" button and literal emerald/rose option and feedback colours
  are old look (S8).

### Unresolved

- At 390 the fate table scrolls sideways (base layout): after the capture tool opens "Pipeline steps" the table is
  scrolled and the left columns and the ring's left edge sit behind the scroller's edge (S17, recorded, not changed).
- At 390 the issued log, the logs and the code scroll sideways as before (S17).

### Review fixes

Two review faults, one cause: the revealed focal ring was an `absolute inset-0` span inside the real bug's `<tr>`,
which took `relative`. WebKit (Safari and every iOS browser) does not make a relatively positioned table row a
containing block (WebKit bugs 240961 and 291407), so there the ring resolved against the figure panel and the row had no
ring.

- **Reproduced** with a scratch Playwright probe in WebKit 26.0 at 1440 light before the fix (the reviewer's numbers:
  ring 798x2491 on the panel, `tr` position `static`). After the fix the same probe gives the row 714x89 and three ring
  segments that tile it exactly (45.6 + 186.6 + 481.8 px wide, 88 px tall) in WebKit 1440 light and dark and 390 light
  and dark, and in Chromium 1440 light and dark and 390 dark. Firefox did not launch on this machine (sandbox error), so
  it was not checked.
- **Fix:** `data-fig-focus="real-bug-row"` moves to the `<tr>` (no paint, no position); each of its three cells takes
  `relative` and holds one `border-fig-generic` 2.5 px segment (left+top+bottom, top+bottom, right+top+bottom). Each
  segment is clipped at its seams with `clip-path`, and its glow sits on a child that runs 24 px past each seam, so the
  glow is even along the row and nothing shows inside the row (pixel check in Chromium 1440 dark: no change across the
  seams inside the row, a 1-level notch of 765 in the glow band above and below). The log line's pre-reveal outline still
  hides through the same `:has([data-fig-focus=real-bug-row])` rule. No word, aria value, role or behaviour changed.
- **Unit test added:** after the reveal there is one `data-fig-focus`, it is the `tr`, the `tr` is not `relative`, and
  its three cells are `relative` and hold the start, middle and end segments.
- **Heights:** AFTER capture of @335 (`--states all --max-states 20`, 390 and 1440, both themes, 40 captures, 0 errors)
  equals the table above in every state (1676/1122 default, 4234/2837 revealed, 4354/2893 with steps open).
- **Looked at:** the 1440 states sheet with steps open (both themes), WebKit row and table crops at 1440 light and dark
  and 390 light, Chromium 390 dark and 1440 dark row crops, a 390 light revealed crop.
- **Gate (base `0d2a422a7783608ff53d3acfc566fb96ec3fe808`):** @335, @690 and @114 PASS every required gate (G2, G5 min
  texts 5.34:1 / 5.34:1 / 5.31:1 and marks 5.42:1, G6, G7, G11 to G17; G17 finds the segments as the focal outline).
  The same G14 REVIEW note "No drawing isolated in the default state or after the first reveal" at 1440 dark and light
  for each embed, accepted under S1.
- Unit tests: the component's 6 pass; `a11y-phase0` failed once on its whole-`src` scan of "Reveal without predicting"
  buttons when run together with the component test under load, and passed 14 of 14 when run again alone (this
  component has no such button). `eslint --max-warnings 0`: clean. `tsc --noEmit -p .`: clean.
- The gate and the captures are Chromium; WebKit was checked only with the scratch probe above.

## UvmPhasingDiagram (figures batch 8)

File: `src/components/diagrams/UvmPhasingDiagram.tsx`. Base commit for every gate run:
`0d2a422a7783608ff53d3acfc566fb96ec3fe808`. Restyle commit: `b734978ce`. The unit test file
`tests/components/UvmPhasingDiagram.test.tsx` did not change.

### Idea and focal part

All three embeds are `<UvmPhasingDiagram />` with no props, so they have one configuration. The component's own
question is "When does run_phase end, and is the last response (due at 430 ns) checked?".

- **I-UVM-1C UVM Phasing (`UvmPhasingDiagram@363`).** The lesson says "Pick a preset, **predict** when `run_phase`
  ends, and only then look at the timeline." Idea: what decides the moment run_phase ends (objection, drain,
  phase_ready_to_end, timeout). Focal part: the run_phase end line on the timeline (`data-fig-focus="run-phase-end"`),
  or, in a run that never ends, the PH_TIMEOUT line (`data-fig-focus="timeout"`, rose: an error).
- **A-UVM-6 Scoreboards (`UvmPhasingDiagram@495`).** The lesson asks: "does `run_phase` end before or after the
  430 ns response reaches the scoreboard". Same idea and focal part: the end line, read against the response dot.
- **E-UVM-ML-1 Multi-Language (`UvmPhasingDiagram@467`).** "Predict when `run_phase` ends before you look at the
  timeline." Same focal part.

Before the reveal the component draws nothing of its own (the timeline is inside the prediction card's hidden
part), so the default state has no focal part (G14 found nothing to report; accepted under S1).

### What changed in the look

- The frame is a figure panel (`className="fig-panel"` on the kit `VisualFrame`).
- The timeline sits in a recessed, opaque well (`bg-card` under `--fig-well`, inset shadow; S7, S12), not a flat
  card on the amber prediction card.
- The focal end line is 2.5 wide in the foreground colour (was 1.5) with a soft glow band behind it (`fig-fx`), and
  its label is semibold. In a timeout run the PH_TIMEOUT line takes that place in rose, with a rose glow.
- The objection count is the cyan lit trace (active: the phase is held open): the 2.5 line over a 6-wide
  `fig-trace` band (`fig-fx`). Raise ▲ takes the cyan text hue.
- The last response is a state: emerald dot and text when checked, a rose ring (card-filled) and rose text when
  lost.
- Drain time has no protected meaning (a time span), so it is neutral: a hatch in the secondary neutral and a dashed
  neutral top edge (it was amber, which means testbench). The other three sides of the old dashed box are drawn by
  the trace, the axis and the end line, so only the top edge is drawn now; the old box's own edge measured 2.2 to
  3.0:1 against its hatch and the lines on it (G5).
- ▼ drop and ◆ phase_ready_to_end are neutral (were slate and violet; violet means design, the hook is in the
  scoreboard). The axis and ticks are the secondary neutral at 1.5 (they were `stroke-border`, under 3:1 in light).
- Labels keep clear of the focal line and of each other: the end label goes left of the line when it would run
  past the right edge, the response label takes the side of its dot that the end line does not cross (or the left
  of the end line), "drain" moves left and up when the end line would cross it, and ▼ sits just left of the step
  down instead of on the trace (G12 and G5 found ▼ on the trace and the drain box in the first gate round).
- Phones: below a 685 px box (where the 9-unit labels of the 560-unit drawing would fall under 11 px) the drawing is
  laid out at 1 unit = 1 px from the measured box width, with 11 px labels and 13 px glyphs; from 685 px up it is the
  560-unit drawing as before. The text, the aria-label and the DOM order are the same in both layouts.
- The scoreboard verdict line: ok is the emerald fill and text; error is the rose fill and text; the "warn" case
  (the false pass of "Ends at 0 ns" and "Raise too late") is rose too, with its "!" glyph kept (it was amber). All
  sit on `bg-card`, so the amber card does not show through.
- The objection-trace disclosure sits on `bg-card` (was `bg-muted/20` over the amber card); its log stays the dark
  code screen (S5).
- The five code-line toggles (timeout, drain, raise, drop, hook) on the code screen: the filled `bg-primary` button
  with `text-primary-foreground` and a `ring-code-foreground` focus ring, as `MethodologyPhaseVisualizer` and
  `UVMTreeExplorer` have (S14). They were literal cyan outline buttons. `min-h-7` kept.
- Unchanged: the kit `CodeTrace`, `SegmentedControl`, `PredictionPrompt` and `VisualFrame` (S8), every word,
  aria value, role, title, test id and behaviour.

### Proof that words and behaviour are unchanged

jsdom (Vitest), the base file from `0d2a422a7` in a scratch copy rendered beside the new file; at every step every
`aria-*` value, role, title, test id, id (useId values normalised), name, type, tabindex, disabled, hidden, open,
value and checked state, and all text compared. A scripted walk (each of the 6 scenarios × each of the 4
predictions and "Reveal without predicting", every code toggle before the reveal, the trace disclosure, every code
toggle twice after) plus 10 seeded walks of 120 clicks and keys over every button, radio, input and summary:
**1,834 states (624 scripted), 0 differences**. It catches a change: with "response lost" altered in a copy it
reported 15 differences. Run again on the committed file: 0 differences. jsdom has no `ResizeObserver`, so the
walks render the wide layout; the phone layout uses the same JSX text, and the gate's G2 (strings in the default and
revealed states, every width) found 0 differences. Scripts were scratch files, removed, not committed.

### Heights (outer height of the frame, CSS px)

From the capture tool (`--states all --max-states 20`, 15 states, 390 and 1440, both themes, all three embeds; the
three embeds measure the same).

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 2008 | 2008 | 1203 | 1203 |
| s01 to s12 (assumptions, scenarios, toggles, an option picked) | as before | as before | as before | as before |
| s13 lock in prediction (revealed) | 3018 | 3077 | as before | as before |
| s14 objection trace open | 3210 | 3269 | as before | as before |

Default matches the reserved heights (mobileHeight 2008, height 1203). The only growth is the revealed timeline at
390, +59 px, because its labels went from about 5 px to 11 px (the drawing is now 150 px tall at 1:1 where it was
about 92 px at 0.54 scale). At 1440 the smallest timeline text is 11.22 px, as before.
Extra states (scratch Playwright script, no BEFORE pair, each scenario locked in): 390 px 2461 to 2701; 1440 px 1641
to 1829; smallest timeline text 11 px at 390 and 11.22 px at 1440 in every scenario.

### Evidence

- `test-results/design-previews/batch-8/UvmPhasingDiagram/after/<lesson>/`: 60 captures each, 0 errors, sheets and
  before|after compare sheets for all three embeds.
- `test-results/design-previews/batch-8/UvmPhasingDiagram/after/extra-I-UVM-1C-final/`: each of the six scenarios
  revealed, timeline and frame, 390 and 1440, both themes, after the last edit.
- Looked at: 1440 dark revealed (Healthy test, edited), 390 light revealed, the compare sheets of 1C (light) and
  E-UVM-ML-1 (dark), and all six scenario timelines at 390 and 1440 in both themes after the last edit.

### Gate results (each from an unmodified run after the last edit)

| Embed | Last line |
| --- | --- |
| `I-UVM-1C_UVM_Phasing/index.mdx` `UvmPhasingDiagram@363` | `PASS — every required gate passed` |
| `A-UVM-6_Scoreboards_and_Reference_Models/index.mdx` `UvmPhasingDiagram@495` | `PASS — every required gate passed` |
| `E-UVM-ML-1_Multi_Language_Verification/index.mdx` `UvmPhasingDiagram@467` | `PASS — every required gate passed` |

G5 min text 5.49:1, min mark 3.46:1; G6 0 phone text under 11 px; G12, G13, G14, G17 0 findings. The first round
failed G5 and G12 in all three (▼ on the trace, the drain box's edge); fixed as above. A second round did not run
the right gates (the shared scratch runner had been overwritten by another job); the third round is the one above.

### Decisions a reviewer may overturn

1. Five filled `bg-primary` toggles on the code screen: the rule for action buttons (S14), but they are now the
   brightest things in the default state. A quieter outline on the code screen is the alternative.
2. The "warn" verdict (a false pass) is rose: S10 calls a stop caused by a fault an error. Neutral is the other
   reading, since the log line is a UVM_INFO.
3. Drain is neutral, not amber.
4. The phone layout measures the box width and lays the timeline out again (a short re-render after the reveal);
   the drawing is not two SVGs.
5. In "Lost response" the response label stands left of the end line, under the end label, while its rose ring is
   right of the line (at 1440 and 390): the label does not fit right of the ring in the drawing.

### Unresolved

- ▼ and ◆ are small glyphs; in "phase_ready_to_end" at 390 the two ▼ (400 and 430 ns) sit side by side.
- Kit requests (S8): `PredictionPrompt` still paints its card and verdicts with literal amber, emerald and rose.
- Not changed: the base 1440 placement of "■ run_phase ends" (right of the line) moved left of the line in "Lost
  response" because the width estimate (0.6 em) is conservative.

## AxiChannelHandshakeVisualizer

Commit `f3a007e68`. File: `src/components/visualizers/AxiChannelHandshakeVisualizer.tsx` (only this file). Base commit for
every gate run: `0d2a422a7783608ff53d3acfc566fb96ec3fe808`. Its kit parts (`VisualFrame`, `SegmentedControl`,
`CycleWaveform`, `PredictionPrompt`, `HintLadder`, `CodeTrace`) keep their own look. No test, lesson, kit, gate,
exceptions or baseline file was edited.

### Idea and focal part per embed

Two configurations: `focus="handshake"` (three embeds) and the default `channels` (one embed).

- **B-AMBA-2 `index.mdx` @433** (`focus="handshake"`). The words: "predict the edge that completes the transfer, then
  click READY cells to change the destination's choices and watch the transfer edge move"; the last scenario is a
  spot-the-violation. Idea: a transfer happens at the one edge where VALID and READY are both 1. Focal part: the
  transfer edge, read out as "Edge N: what happens there and why".
- **B-AXI-1 `index.mdx` @203** (`focus="handshake"`). The words: "predict the transfer edge before you reveal it; then
  click READY cells to move the handshake"; the debrief table gives the transfer (or violation) edge per scenario. Same
  idea and focal part.
- **B-AXI-1 `index.mdx` @367** (channels). The words: "at which edge can BVALID first be high? ... at which edge can
  RVALID first be high? The last scenario hides a dependency bug; find its edge." Idea: across channels only R waits for
  AR and B waits for AW and WLAST. Focal part: the dependent edge (or the violation edge), read out the same way.
- **E-PYUVM-1 `index.mdx` @220** (`focus="handshake"`). The words: "at which edge does the third address (0x3000)
  transfer? Then open Debug: dropped VALID and find the edge where the source breaks the rule". Same focal part.
- In the component: the edge readout (`EdgeNarration`, `data-fig-focus="edge-readout"`) is the focal part. It exists
  only once the answer is shown (after lock-in or reveal, or after the debug edge is found or the answer is shown), so
  there is at most one focal part at a time (checked in jsdom at every step of the proof walks). It is an opaque raised
  card (`bg-card`, `border-fig-generic`, offset-7 shadow, lit rim) with a 2 px `ring-inset ring-foreground`, so it takes no
  layout. Before the reveal no part of this file is lit; the kit waveform leads.

### What changed in the look

- **Panel.** `VisualFrame` takes `fig-panel` (the tier stage field). No size change.
- **Edge readout.** Was a translucent `bg-background/50` box on the amber prediction card; now the opaque focal card
  above (S4, S7, S11). Padding and border width unchanged. Handshake lines `text-fig-emerald-text` (ok), fault lines and
  the Violation line `text-fig-rose-text` (error); stalls and waits stay the foreground. Glyphs kept.
- **Debug task card.** Was a rose wash (`border-rose-500/40 bg-rose-500/[0.05]`); now a recessed opaque tray
  (`border-border`, `bg-card`, `--fig-well`, inset shadow; S12), so the readout is the one lit part. Padding unchanged.
- **"Check this edge".** Was `bg-rose-500 text-white`; now the site's filled primary button (`bg-primary
  text-primary-foreground`, S2, S14). `h-10`, disabled opacity and focus ring kept. "Show the answer" is unchanged.
- **Verdicts.** "Found it." and "this trace is legal" `text-fig-emerald-text` (ok); "Edge N is legal." (a wrong pick)
  `text-fig-rose-text` (error). Were literal emerald and rose classes.
- **Kept.** The SVA `CodeTrace` stays the dark code screen in both themes (S5); the waveform, scenario tabs, prediction
  card and hint ladder are kit parts (S8). All 16 literal palette classes removed, none added.
- No word, aria value, role, title, test id, form value, element or element order changed; only class strings, plus the
  `data-fig-focus` attribute on the readout.

### Proof (words and behaviour)

In jsdom (scratch, git-ignored `test-results/proof-axi/`, not committed): the base file (`git show
0d2a422a:src/components/visualizers/AxiChannelHandshakeVisualizer.tsx`) and the new file rendered side by side, for both
configurations. After every action: every element's tag, every attribute except `class`, `style` and `data-fig-*`
(React ids mapped in order), its own text, input value, checked and disabled, button disabled, `details` open, and the
whole text.

- Ten seeded walks of 150 actions per configuration over every enabled control (scenario tabs by click and arrow key,
  READY cells, edge buttons, prediction options, lock in, reveal without predicting, check, show the answer, hints,
  summaries).
- A scripted walk per configuration: every scenario tab x 8 option or cell indexes x four modes (lock in, reveal
  without predicting, READY cells toggled first, the debug sequence select / check / hint / show the answer), each then
  selecting three edges on the axis and opening the assumptions.
- Total: **3,966 steps, 1,899 distinct states, 0 differences.** At most one `data-fig-focus` at every step.
- The check catches a change: with "is legal." altered in the debug verdict and the readout heading altered in a copy of
  the base, the handshake walks report 774 differences, in both the debug and the revealed states.

Unit tests `tests/components/AxiChannelHandshakeVisualizer.test.tsx`, `tests/amba-curriculum-content.spec.ts` and
`tests/components/a11y-phase0.test.tsx`: 26 of 26 pass, unchanged. `eslint --max-warnings 0` on the component and its
test: clean. `npx tsc --noEmit -p .`: 0 errors.

### Heights

Reserved (`lazy-mdx-interactives.ts`): channels 1505 / 1505 / 1541 / 2435 (desktop, mid, tablet, mobile); handshake
variant 1071 / 1071 / 1087 / 1705; @433 passes its own placeholders (mid 1087, tablet 1179, mobile 1781). Measured with
`scripts/figure-capture.cjs` (`--states all --max-states 20`, 390 and 1440, both themes): every AFTER height equals its
BEFORE (80 of 80 captures; dark shown, light identical).

| Embed | State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- | --- |
| @433 | default | 1781 | 1781 | 1071 | 1071 |
| @433 | assumptions open, first tab, option picked | 2049 | 2049 | 1195 | 1195 |
| @433 | "Lock in prediction" | 2367 | 2367 | 1389 | 1389 |
| @203, @220 | default | 1705 | 1705 | 1071 | 1071 |
| @203, @220 | assumptions open, first tab, option picked | 1957 | 1957 | 1195 | 1195 |
| @203, @220 | "Lock in prediction" | 2235 | 2235 | 1389 | 1389 |
| @367 | default | 2435 | 2435 | 1505 | 1505 |
| @367 | assumptions open, first tab, option picked | 2687 | 2687 | 1629 | 1629 |
| @367 | "Lock in prediction" | 3017 | 3017 | 1875 | 1875 |

The other scenario tabs, the debug states (wrong edge checked, answer shown, edge found) and a READY edit after the
reveal were captured AFTER only, with a scratch Playwright script on @203 and @367 (390 and 1440, both themes, 72
images in `after/scratch-states/`); the capture tool's sequence does not reach them, so there is no BEFORE image of
them. No padding, border width or element changed, so their heights cannot have moved; this is reasoned, not measured.
(The scratch images were taken in a 1000 px window, so the site's sticky header shows over the top of tall ones; it is
not part of the component.)

### Gates

Each from an unmodified run after the last edit (`node scripts/figure-gates.cjs <lesson> --base 0d2a422a... --url
http://127.0.0.1:3210 --only <id>`):

- B-AMBA-2 `AxiChannelHandshakeVisualizer@433`: PASS, every required gate passed.
- B-AXI-1 `AxiChannelHandshakeVisualizer@203`: PASS, every required gate passed.
- B-AXI-1 `AxiChannelHandshakeVisualizer@367`: PASS, every required gate passed.
- E-PYUVM-1 `AxiChannelHandshakeVisualizer@220`: PASS, every required gate passed.

In all four: G2 0 differences, G5 min 6.25:1 with 0 below floor, G6 0 phone text under 11 px, G7 0 new literal paints,
G11 to G17 0 findings (G14: 2 views, 0 findings).

### Decisions a reviewer may overturn

- The debug task card lost its rose wash and is a neutral recessed tray. Rose now marks only the fault and violation
  lines and a wrong pick, so "error" stays a state, not a task category. The eyebrow "Debug it" still names the task.
- "Check this edge" is the primary button, no longer rose (S14). In dark mode that is the site's light primary.
- The focal part is the edge readout, which exists only after the answer is shown; before that no part of this file is
  lit and the kit waveform leads.

### Unresolved

- None found in this file. Kit parts were not judged against the new look here (S8); I saw no old-look part in them on
  these captures beyond what earlier batches already listed (the amber prediction card is the kit's own look).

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

## MultiAgentCoordinationVisualizer

Commit `108c092b2`. File: `src/components/visuals/MultiAgentCoordinationVisualizer.tsx` (only this file). Base commit for
every gate run: `0d2a422a7783608ff53d3acfc566fb96ec3fe808`. Its kit parts (`VisualFrame`, `SegmentedControl`,
`BlockDiagram`, `CycleWaveform`, `CodeTrace`, `PredictionPrompt`, `HintLadder`) keep their own look. No test, lesson,
kit, gate, exceptions or baseline file was edited.

### Idea and focal part per embed

- **A-UVM-8 `index.mdx` @437** (`<MultiAgentCoordinationVisualizer />`). The words before it: "the virtual sequence must
  configure before it sends data"; sequential `start()` calls order the agents; a branch that never ends must never sit
  in a `join`. The frame's own title asks "who enforces the order?". Idea: the virtual sequence's `body()` structure, run
  on `v_sqr`, is what orders configuration before data. Focal part: `v_sqr` in the topology drawing, named through the
  kit's `focusId="vsqr"` (the kit raises it, rings it and rests the other parts).
- **A-UVM-9 `index.mdx` @375** (same props). The words: reset at 80 ns, try the three testbench reset handling choices,
  "which ... passes, and how many items does each of the other two report missing?". The answer is "flush + restart
  vseq": the virtual sequence on `v_sqr` must reconfigure after reset. Same configuration as @437, so the same focal part
  (`v_sqr`). The fate per item is carried by the items table (rose for lost items), which is not a second focal part.
- **A-UVM-8 `index.mdx` @795** (`mode="debug"`). The words: "every item matched, yet the regression job is killed by
  the watchdog. Find the line first". Idea: the symptom (all items matched, then `PH_TIMEOUT`) is what the reader has to
  explain. Focal part: the failing log (`data-fig-focus="failing-log"`). The culprit line is not lit, so the drawing does
  not give the answer away.

### What changed in the look

- **Panels.** Both `VisualFrame`s take `fig-panel` (stage field). No size change.
- **Topology.** `BlockDiagram` gets `focusId="vsqr"`; nothing else about it changes (kit look).
- **Cycle readout** under the waveform: was a cyan box (cyan means active); now neutral opaque glass (border-border,
  quiet gradient, lit rim, rest shadow). Same border width and padding.
- **Run verdict** (on the amber prediction card): pass is an emerald object at rest strength (ok), every other outcome a
  rose object at rest strength (error); both opaque (S7). Were literal emerald and rose tints.
- **Items table** (on the amber card): now on an opaque `bg-card` with a 1 px `--border` ring drawn as a box-shadow (no
  layout). The caption took `px-1.5` so it does not touch the ring (S16); horizontal only, it does not wrap. Lost-item
  fates were literal rose text; now `text-fig-rose-text`. Glyphs and words kept.
- **Reset checkbox** and **fix radios**: `accent-cyan-500` became `accent-primary` (S14).
- **Debug, failing log:** stays the dark code screen (S5). It sits in a new plain `relative` wrapper; an empty
  `aria-hidden` span over it carries the focal ring: 2.5 px `border-fig-generic`, a soft glow, `-inset-[5px]`, so the
  ring lies in the frame's padding on the stage, not on the code screen (the gate measures it there: G5 marks min 6.14:1).
  It takes no layout.
- **Suspect buttons** (inside the kit's code screen): were literal amber (selected) and slate (rest) with a cyan focus
  ring. Now the code screen's own inks: selected `border-code-foreground bg-code-foreground/20 text-code-foreground`,
  rest `border-code-muted text-code-muted`, focus `ring-ring`. Same `min-h-7`, padding and border width. They are
  controls (S2), not figure objects.
- **Suspect feedback:** "Found it" `text-fig-emerald-text`, "Not this one" `text-fig-rose-text` (were literal).
- **Fix choice cards:** selected `border-primary bg-primary/10` (was cyan), rest `border-border bg-card` (opaque).
- **Fix result:** pass is the emerald verdict, the two failing fixes the rose verdict (was amber: a run that fails is an
  error, as in batch 1). The accepted fix's code stays the dark code screen.
- All 27 literal palette classes removed, none added (`grep` for `cyan|rose|emerald|amber|slate|sky-<n>`: 0).
- No word, aria value, role, title, test id, form value, border width, padding or element order changed. Added
  elements: the `relative` wrapper around the failing log and the empty `aria-hidden` ring span.

### Proof (words and behaviour)

In jsdom (scratch, not committed, under the git-ignored `test-results/proof-mac/`): the base file
(`git show 0d2a422a:src/components/visuals/MultiAgentCoordinationVisualizer.tsx`) and the new file rendered side by
side, each in its own `<form>` so the two radio groups named `vc-fix` stay apart. Compared after every action: every
element's own text, every attribute except `class`, `style`, `data-fig-*` and SVG paint and geometry attributes (the kit
draws the focal part raised, so its shadow rect moves 4 px; words, aria, role, title and ids inside the SVG are still
compared), React ids mapped in order, input value, checked, disabled, `details` open, and the whole text. The ring span
is skipped only if it is `aria-hidden` and empty.

- Scripted, explore (both explore embeds share it): all 5 `body()` variants, each with reset off and with reset on under
  each of the 3 handling choices; for each, every prediction option locked in, every cycle of the waveform selected,
  then the prediction re-armed through the checkbox; then "Reveal without predicting": **2,242 steps, 0 differences.**
- Scripted, debug: every suspect line, the hint ladder to its end, every fix after every suspect: **40 steps, 0
  differences.**
- Seeded random walks: 8 per mode, 150 actions each over every enabled control (clicks, Enter, Space, arrow keys):
  **2,400 steps, 549 distinct states, 0 differences.**
- The check catches a change (one word altered in a snapshot is reported).
- Run again after the last edit (the caption padding): same counts, 0 differences.

Unit tests: `tests/components/MultiAgentCoordinationVisualizer.test.tsx`, `tests/lib/block-diagram-overlap.test.ts` and
`tests/components/a11y-phase0.test.tsx`: 38 of 38 pass, unchanged. `eslint --max-warnings 0` on the component and both
test files: clean. `npx tsc --noEmit -p .`: 0 errors.

### Heights

Reserved: explore 1016 / 1060 / 1119 / 1647, debug 889 / 889 / 905 / 1313 (desktop / mid / tablet / phone). Measured
with `scripts/figure-capture.cjs` (`--states all --max-states 20`, 390 and 1440, both themes) for all three embeds;
every AFTER height equals its BEFORE (68 of 68 captures).

| Embed, state | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| @437 and @375 default | 1647 | 1647 | 1016 | 1016 |
| @437 and @375 assumptions open, "cfg then data", option picked | 2047 | 2047 | 1208 | 1208 |
| @437 and @375 "Lock in prediction" (revealed, pass) | 3215 | 3215 | 2049 | 2049 |
| @795 default | 1313 | 1313 | 889 | 889 |
| @795 assumptions open | 1713 | 1713 | 1081 | 1081 |
| @795 suspect `cfg_done.trigger()` / `wait_on` / `irq_seq` / `join` | 1761 / 1825 / 1781 / 1993 | same | 1109 / 1129 / 1129 / 1211 | same |
| @795 "Change join to join_any" | 2139 | 2139 | 1317 | 1317 |

Revealed failing scenarios (scratch Playwright, after only, both themes equal): `fork cfg | data join` 3340 / 2169,
`wait for irq with a sequence` 3528 / 2097, reset with flush scoreboard 3640 / 2217 (390 / 1440); `fork + background irq,
join` 3466 at 390 and 2507 at 1440 light. The 1440 dark run of that last scenario recorded 1877 because the variant click
did not land (the image shows `cfg, then data`); a script fault, not a height. No class that sets a vertical size
changed, so no operated state grew.

### Gate result per embed

Unmodified runs after the last edit to the component:

- **MultiAgentCoordinationVisualizer@437:** PASS, every required gate (G2 0 differences, G5 min texts 6.11:1 and marks
  4.26:1, G6, G7, G11 to G17). No REVIEW line.
- **MultiAgentCoordinationVisualizer@795:** PASS, same gates (G5 min texts 5.68:1, marks 6.14:1). G14 REVIEW: "No drawing
  isolated in the default state or after the first reveal" (1440 dark and light), accepted under S1.
- **MultiAgentCoordinationVisualizer@375:** PASS, same gates (G5 min texts 6.11:1, marks 4.26:1). No REVIEW line.
- All three runs print many `KIT NOTE` lines, all in kit parts: G5 (`BlockDiagram` container outlines
  `stroke-fig-amber/40`, edge polylines, `CycleWaveform` grid `stroke-border/70` and edge guides
  `stroke-muted-foreground/25`, the run-over band `stroke-fig-rose/40`), G6 (the topology's labels at 6.75 to 8.6 px at
  390 and the waveform's labels at 10 to 10.5 px at 390), G12 (edge labels and waveform bus labels crossing marks).

### Evidence

`test-results/design-previews/batch-8/MultiAgentCoordinationVisualizer/after/` (not committed): one folder per lesson
(all states, sheets, before | after compare sheets) and `operated/` (the four revealed scenarios, `heights.json`).
Looked at: the @437 light compare sheet (390 and 1440), 1440 dark revealed (pass), the @795 light compare sheet, the
@795 1440 states sheet with "Change join to join_any" (both themes), and the operated images `fork cfg | data join` 390
dark, `fork + background irq, join` 1440 light and 1440 dark, reset with flush 1440 light.

### Decisions a reviewer may overturn

- **Explore focal part is `v_sqr`** in both lessons. A-UVM-9 is about reset handling; a reviewer may prefer the items
  table or the verdict there, but the embed has the same props as @437, so it would need a prop.
- **Debug focal part is the failing log**, not the culprit `join` line, so the drawing does not answer step 1. The ring
  sits 5 px outside the log, in the frame's padding (not a tray reaching past the column; S13 is about trays).
- **The focal ring is `border-fig-generic` 2.5 px**, as in `TelemetryEventBusVisualizer` and `ConfigDbExplorer`, not
  the foreground: the gate only measures `border-fig-*` marks. On `v_sqr` the kit draws its own ring.
- **Failing fixes (`join_any`, `join_none`) are rose** where they were amber: the run fails (count check, MISSING). Amber
  means testbench.
- **The cycle readout is neutral**; it was cyan, which means active, and a readout is not in a state.
- **Suspect buttons use the code screen's inks** (`code-foreground`, `code-muted`) rather than primary: they sit on the
  dark code screen in both themes, where the primary tint does not hold.

### Kit requests

- `PredictionPrompt` still paints its card, verdict and "Correct" line with literal amber and emerald (same request as
  batch 1).
- `BlockDiagram` at 390: labels at 6.75 to 8.6 px (G6 KIT NOTE) and edge labels crossing edges (G12 KIT NOTE).
- `CycleWaveform`: grid lines at 1.1 to 1.2:1 and edge guides at 1.4 to 1.6:1 (G5 KIT NOTE); bus labels crossing marks.

### Unresolved

- The capture tool does not reach the failing explore scenarios; they were captured AFTER only, with a scratch
  Playwright script, so there is no BEFORE image of them. Their heights cannot differ: no vertical size class changed.
- At 1440 the topology drawing is cut at its right edge inside its scroller (irq_agt), in BEFORE and AFTER alike: kit
  layout, recorded under S17.
- `npx tsc --noEmit -p .` was run twice in one command (once filtered for my files, once for the error count), not once.

## AxiMemoryMathVisualizer (figures batch 8)

File: `src/components/visualizers/AxiMemoryMathVisualizer.tsx`. Base commit for every gate run:
`0d2a422a7783608ff53d3acfc566fb96ec3fe808`. Restyle commit: `98ead1110`.

### Idea and focal part

All three embeds are `<AxiMemoryMathVisualizer />` with no props, so the component is the same figure in each lesson
and can have only one focal part. The visual's own title is "Where does each transfer of a burst land?".

- **B-AXI-2 AXI Burst Math (`@143`).** Idea: the equations give every transfer's address and byte lanes, and only the
  first transfer of an INCR burst may be unaligned. The lesson says "write down the address of the last transfer
  (N = 4) and the byte lanes of transfer 1" and "answer its prediction question". Focal part: the transfer table
  (Address_N and lanes per transfer).
- **B-AMBA-F3 Interview Debug Clinic (`@405`).** Idea: the 4KB rule; an INCR burst from 0x0FF4 crosses 0x1000, a WRAP
  from 0x0FF8 does not. The lesson says "predict whether it is legal". The point is carried by the legality verdict
  (a state: rose error or emerald ok) and by the transfer table (the "✕ next page" row).
- **B-AXI-5 AXI Pitfalls (`@426`).** Idea: WSTRB may only be high on active lanes. The lesson says "predict which
  lanes are active ... open the strobe panel and toggle `1100`". The point is carried by the active lanes in the
  transfer table and by the WSTRB panel's verdict (a state).

Chosen focal part for all three: the transfer table, which answers the title. The two verdicts are states and keep
their hue at full strength (S3, S11); the table wins by its foreground outline. In the default state the results are
not shown yet (they sit inside the kit `PredictionPrompt`), so the focal part there is the prediction card and the
component adds no outline.

### What changed in the look

- The frame is a figure panel (`className="fig-panel"` on `VisualFrame`): the tier field behind the figure.
- The five equation results (Number_Bytes ... Bytes carried): neutral glass at rest on an opaque card base (quiet
  gradient, `border-border` hairline, lit rim, offset-3 shadow). They were `bg-background/50` with a faded border.
- Legality verdict: a state part at full strength, raised (offset 7): emerald body gradient and `border-fig-emerald`
  when legal, rose body gradient and `border-fig-rose` when illegal, on an opaque card base (it sits on the amber
  prediction card, S7). Its text is the foreground colour (S15); the ✓ / ✕ glyphs stay. Before: literal
  `emerald-500` / `rose-500` tints with `emerald-800/200`, `rose-800/200` text.
- Transfer table (focal): opaque `bg-card`, offset-7 shadow, `border-border` rim and a 2 px foreground outline just
  outside the rim (`outline-offset-0`; an outline takes no layout and sits in the prediction card's padding, S4,
  S13). Header band `bg-muted/40` as before. A row on the next 4KB page takes `bg-fig-rose-fill` and its "✕ next
  page" mark `text-fig-rose-text` (were `rose-500/10` and `rose-700/300`).
- Byte-lane cells: an active lane is cyan (1, active) through `border-fig-cyan bg-fig-cyan-fill text-fig-cyan-text`;
  an inactive lane `border-border`; a strobed inactive lane (the error) `border-fig-rose bg-fig-rose-fill
  text-fig-rose-text`. Were literal `cyan-500` and `rose-500` classes.
- "↺ wrapped" mark: `text-foreground font-semibold` (was `amber-700/300`). Amber means testbench or Z; a wrap is
  neither a role nor an error, so it rests neutral (S10); the glyph and word carry it.
- WSTRB panel (`fieldset`): a recessed, opaque tray (`bg-card` under the well tint, inset object shadow written
  `hsl(var(--fig-obj-shadow))` with no alpha, S18; `border-border`, S12). Lane toggle buttons keep their size
  (`h-10 min-w-10`), dashed border for an inactive lane, focus ring; their paint uses the lane state tokens above
  (on and active cyan, on and inactive rose), off is `border-border bg-card`. The verdict sentence is
  `text-fig-emerald-text` / `text-fig-rose-text`.
- Unchanged: the inputs, the "Show all N transfers" text button, the kit parts (VisualFrame, SegmentedControl,
  PredictionPrompt, CodeTrace: the driver view stays the dark code screen, S5, S8), every word, attribute and
  behaviour, the DOM order. The 29 literal palette classes are gone; no literal colour class was added (G7: 0).

### Proof that words and behaviour are unchanged

jsdom (Vitest), base file from `0d2a422a7` in a scratch copy rendered beside the new file; at each step every
`aria-*` value, role, title, test id, id (React ids normalised), for, name, type, tabindex, disabled, hidden, open,
value, min, max, input value and checked state, and all text compared. One configuration (no props; it is the
configuration of all three embeds). 12 seeded walks of 150 actions over every enabled button, input, radio and
summary (clicks, and typed values for the hex and number fields, including invalid ones): **1,800 states, 0
differences**; 229 of them with the WSTRB panel revealed. The check catches a change: a copy with one word changed in
a revealed sentence reported 166 differences. The scripts were scratch files, removed, not committed.

### Heights (outer height of the component, CSS px)

From the capture tool (`--states all --max-states 20`, widths 390 and 1440, both themes), the same 12 states as
BEFORE: default, assumptions open, INCR4 aligned, AxSIZE 0, FIXED, 32-bit, AXI4, 0x1000, lock in prediction, and the
three WSTRB inactive-lane toggles. All three embeds: **before = after in all 144 captures (48 per embed).**

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 1330 | 1330 | 787 | 787 |
| assumptions open | 1534 | 1534 | 895 | 895 |
| INCR4 aligned / AxSIZE 0 | 1479 | 1479 | 840 | 840 |
| FIXED / 32-bit / AXI4 / 0x1000 | 1424 | 1424 | 840 | 840 |
| lock in prediction (revealed) | 2694 | 2694 | 1628 | 1628 |
| WSTRB toggles | 2754 | 2754 | 1648 | 1648 |

The default matches the reserved heights (height 787, mobileHeight 1330). No state grew. Extra AFTER states from a
scratch Playwright script (no BEFORE pair): "Crosses 4KB" revealed 2701 (390) / 1659 (1440); "WRAP4 at 0x1008"
revealed 2732 / 1662; "WRAP of 3" revealed 1994 / 1160. In the 390 dark run of that script the first preset click
did not take, so `extra--cross--390-dark.png` shows the opening preset revealed (2716), not "Crosses 4KB"; the 390
light image shows "Crosses 4KB".

### Evidence

- `test-results/design-previews/batch-8/AxiMemoryMathVisualizer/after/<lesson>/`: 48 captures per embed, 0 errors,
  sheets and before|after compare sheets.
- `.../after/extra/`: Crosses 4KB, WRAP4 and WRAP of 3 revealed, 390 and 1440, both themes (the site's sticky header
  covers the top of the 390 shots; that is the scratch capture, not the component).
- Looked at: B-AXI-2 1440 dark and light WSTRB-toggle state (twice, round 1 and round 2), 390 dark lock-in, dark
  compare sheet; extra Crosses 4KB 1440 light, WRAP4 390 dark, the opening preset revealed 390 dark (final file).
- Rounds: round 1 drew the focal ring as `ring-inset` (hidden under the header band) and the results' rims in
  `border-fig-generic`, as bright as the focal part; round 2 moved the focal mark to an outline and the results to
  the hairline; round 3 (after the first gate run) moved the outline outside the rim and the table rim to the
  hairline (see the gate note below).

### Gate results (each from an unmodified run after the last edit)

- `AxiMemoryMathVisualizer@143` (B-AXI-2): **PASS**. G2 0 differences; G5 148 texts (min 6.16:1), 120 marks (min
  3.91:1); G6 0 phone samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings.
- `AxiMemoryMathVisualizer@405` (B-AMBA-F3): **PASS**, same numbers.
- `AxiMemoryMathVisualizer@426` (B-AXI-5): **PASS**, same numbers.
- Each run prints two REVIEW G14 notes "No drawing isolated in the default state or after the first reveal"
  (accepted under S1).
- The first @143 run failed G5: the "Why" text of row 4 at 390 measured 2.47:1 (dark) and 2.99:1 (light). That text
  runs behind the table scroller's right edge (it did so in the base, S17); the measured background was the table's
  rim, which round 2 had made `border-fig-generic`. With the rim back to `border-border` the text measures 6.16:1 or
  more. Fixed in the component, not in the gate.

### Decisions a reviewer may overturn

- One focal part, the transfer table, for all three lessons, because the embeds have no props and lesson MDX may not
  be edited. In F3 and B-AXI-5 the lesson's point is mostly in the two verdicts, which are lit as states.
- The legality verdict keeps a full-strength state body and offset-7 shadow beside the focal table (S11: the table
  wins by its foreground outline).
- "↺ wrapped" is neutral foreground, no longer amber.
- The WSTRB lane toggles are buttons but carry lane state (active / error); their paint uses the cyan and rose state
  tokens rather than a plain control look. Not filled primary buttons (S2, S14 read as applying to action buttons).
- The focal outline sits 2 px outside the table's rim, in the prediction card's padding, rather than inset, so it
  never lies over the cells that scroll behind the edge.

### Unresolved

- At 390 px the transfer table scrolls sideways and the "Why" column is mostly behind the edge, as in the base (S17).
- Kit parts in the old look (S8, kit requests, not changed here): the amber `PredictionPrompt` card and its option
  tints use literal `amber-500`, `emerald-500` and `rose-500` classes; `SegmentedControl` chips keep their own look.
- `tests/components/a11y-phase0.test.tsx` timed out once on its 'Reveal without predicting' case (18 s on a loaded
  machine); it passed on rerun (14 of 14 with a 60 s timeout). Not related to this file.
- The extra revealed states have no BEFORE pair; their heights are not compared against the base.
- Component unit tests (`tests/components/AxiMemoryMathVisualizer.test.tsx`, `tests/amba-curriculum-content.spec.ts`)
  pass unchanged; no test file was edited. `npx tsc --noEmit -p .` reported 0 errors in the whole worktree at the
  time of the run.

### Review fixes

Both review faults were the same defect: the focal transfer table had no outline on the page. Reproduced: the
project's tailwind-merge (through `cn()`) returns the focal class list without the bare `outline`, because it reads
`outline` and `outline-2` as a conflict; in Tailwind 3.4 `outline-2` sets only the width, so `outline-style` stayed
`none`. The write-up above described the outline, but it was never painted, and the legality verdict read as the
strongest part.

- Fix: the table's wrapper joins its classes with a template string instead of `cn()`, so `outline` stays; a comment
  at the class constant and at the element says why. No other class, word, attribute or behaviour changed.
- New unit test in `tests/components/AxiMemoryMathVisualizer.test.tsx`: after a reveal, the `data-fig-focus` element
  carries `outline`, `outline-2` and `outline-foreground`. 8 of 8 pass; `a11y-phase0` 14 of 14.
- On the page (scratch Playwright, Chromium, through browser-slot): computed style of `[data-fig-focus=transfer-table]`
  is `solid 2px rgb(21, 27, 40)` in light and `solid 2px rgb(234, 236, 241)` in dark, offset 0, in 8 views: B-AXI-2
  "Crosses 4KB" revealed at 1440 and 390 in both themes, B-AXI-5 WSTRB `[2]` toggled at 1440 both themes and WRAP4
  revealed at 390 light, B-AMBA-F3 WRAP4 revealed at 1440 dark. Looked at the B-AXI-2 1440 light, B-AXI-5 1440 dark
  and B-AXI-5 390 light images: the table now carries a dark (light theme) or light (dark theme) 2 px ring and is the
  strongest outline in the figure; the verdict keeps its hue border. Heights unchanged (Crosses 4KB 1659 / 2701,
  WRAP4 1662 / 2732, as before); an outline takes no layout. WebKit was not run.
- Not checked: the same `outline outline-2` through `cn()` the reviewer saw in ConstraintSolverHeatmapVisualizer and
  LogicStateDiagram (outside this component).
- Gates after the fix (base `0d2a422a7`, `--only` each embed): `@143` **PASS** (the first run stopped on a
  `page.screenshot` timeout, measurement incomplete; the retry passed), `@405` **PASS**, `@426` **PASS**. Each: G2 0
  differences; G5 148 texts (min 6.16:1), 120 marks (min 3.91:1); G6 0; G7 0; G11 to G17 0 findings; two REVIEW G14
  "No drawing isolated" notes (accepted, S1). `npx tsc --noEmit -p .`: 0 errors. eslint clean.

## Independent review

The review looked at the rendered pages and the diff after the component jobs, through three lenses: **art** (the look on
the page), **robust** (measurements, keyboard and a second engine on the page) and **code** (the diff). It found **4
faults (two causes) and 32 minor findings**. Fix jobs took the faults; a checker then measured the result on the page in
Chromium 145 and WebKit 26.0. The reviewer's, fixers' and checker's scratch scripts, measurements and images were kept
outside the repository and are not committed; image paths under `test-results/design-previews/batch-8/` were pruned at
the wrap except the AFTER contact sheets.

### Faults

| # | Component | Lens | Finding | How it was closed | Checker's verdict |
|---|---|---|---|---|---|
| 1 | `AxiMemoryMathVisualizer` | art | All three embeds, every revealed state, 390 and 1440, both themes: the focal transfer table had no outline on the page, only its 1 px rim, so the full-strength legality verdict read as the focal part. Cause: the class list went through `cn()`, and tailwind-merge drops the bare `outline` as a conflict with `outline-2`; in Tailwind 3.4 `outline-2` sets only the width, so `outline-style` stayed `none`. | `55aac2a15`: the table wrapper joins its classes with a template string, not `cn()`; comments say why; a unit test checks the focal element carries `outline`, `outline-2` and `outline-foreground`. Computed `solid 2px` in the foreground colour in 8 views in Chromium; all three gates PASS. | **Closed.** Chromium: `solid 2px rgb(21,27,40)` light and `rgb(234,236,241)` dark on B-AXI-5 at 1440 and 390 in both themes, B-AXI-2 1440 light, B-AMBA-F3 390 dark; a 2 CSS px foreground band outside the rim on all four edges, 13.3 to 15.3:1 light and 14.1 to 15.1:1 dark against the card (was 1.14:1 and about 1.8:1). The ring follows the corners, is not clipped and clears the verdict and the WSTRB legend. Box unchanged (716x210 at 1440, 298x418 at 390). Not re-checked: B-AXI-2 at 390, B-AMBA-F3 at 1440, the WRAP4 and WSTRB-toggled states. |
| 16 | `AxiMemoryMathVisualizer` | robust | B-AXI-5 @426 (class shared by every embed): computed outline of `[data-fig-focus=transfer-table]` is `none` in Chromium and WebKit. Same cause as 1. The same `outline outline-2` through `cn()` is in `ConstraintSolverHeatmapVisualizer.tsx:446` and `LogicStateDiagram.tsx:308`, outside this batch. | Same fix as 1. WebKit was not re-run by the fixer. | **Closed.** Chromium as in 1. WebKit 26.0: `solid 2px rgb(21,27,40)` offset 0 at 1440 light (default revealed and Crosses 4KB) and `rgb(234,236,241)` at 390 dark; the same band on all four edges (15.1 to 15.6:1). The two components outside the batch were not checked. |
| 17 | `TelemetryEventBusVisualizer` | robust | I-UVM-1D @335 after the reveal, 1440 light, WebKit 26.0: the focal ring was drawn around the whole figure panel and the real-bug row had no ring. The ring was an absolute span inside a `<tr>` given `relative`; WebKit computes the row's position as static. | `d715d575b`: `data-fig-focus="real-bug-row"` is on the `<tr>` (no position, no paint); each of its three `<td>`s is `relative` and holds one 2.5 px `border-fig-generic` segment, clipped at its seams, with the glow on a child that runs past each seam. Unit test added. WebKit and Chromium probes show the segments tiling the row; all three gates PASS; heights equal. | **Closed.** WebKit, I-UVM-1D 1440 light: row 714x89, segments 45.6 + 186.6 + 481.8 by 88 on the row, `td`s relative, `tr` static, no bordered element taller than the row (the old ring was 798x2491); one `data-fig-focus`; the log line's ring is hidden after the reveal and 740x24 inside its line before it. Ring colour along the full top and bottom lines with no break at the seams; 6.7:1 against the table, 6.1:1 against the row fill; 1440 dark and 390 light the same. |
| 25 | `TelemetryEventBusVisualizer` | code | All three embeds (@335, @690, @114), revealed state, Safari and iOS browsers: the same ring resolves against `.fig-panel` because WebKit does not treat a relative `<tr>` as a containing block (WebKit bugs 240961, 291407). Derived from the code. | Same fix as 17. The fixer's WebKit probe covered I-UVM-1D only. | **Closed.** WebKit, A-UVM-9 1440 light: segments sum to 714 on a 714x89 row; E-DBG-1 390 dark: 45.6 + 186.6 + 170.3 = 402.5 on a 402.5x93 row, one `data-fig-focus`, log ring hidden. At 390 the ring's right end sits behind the table scroller's edge until scrolled, as the table did before (S17). Not checked: a real Safari or iOS device, other scenarios, Firefox. |

**Side effect the checker recorded (minor, not a new fault)**: in Chromium the per-cell ring has a one-device-pixel nick
through the ring at the two cell seams, on the top and bottom lines (the seams fall on fractional pixels, the first
column is 45.6 px wide, and Chromium does not join the two `clip-path` edges there). Measured at densities 1, 2 and 3 in
both themes; WebKit shows none. At normal size it is visible only when looked for. Letting each segment overlap the seam
by a pixel would likely remove it; not tried.

### Minor findings (left open; none was fixed in this batch)

| # | Component | Lens | Where | Finding |
|---|---|---|---|---|
| 2 | `AxiMemoryMathVisualizer` | art | Revealed, WSTRB legend, 390 and 1440, both themes | The legend "Debug a WSTRB: toggle the strobe lanes of transfer 1" sits on the new opaque tray's top edge; the edge and inset shadow run behind the letters (S16). At 390 the legend wraps and the edge falls between its two lines. The base fieldset was transparent, and the browser gaps only the border around a legend, not the fill or the shadow. |
| 3 | `AxiDeadlockSimulator`, `TelemetryEventBusVisualizer` | art | All states, fieldset legends ("Master waits…", "Slave waits…", "Knobs") | Same construction as 2: the tray's rim and inset shadow pass behind the legend text (S16). |
| 4 | `AxiMemoryMathVisualizer` | art | Revealed, legality verdict | A second raised, full-strength object beside the focal table (S3): same offset-7 shadow, body at full strength; the batch's other verdicts rest. Same as 29. |
| 5 | `UvmPhasingDiagram` | art | I-UVM-1C, "Lost response" revealed, 1440 | "✕ response lost" is placed left of the focal end line, under "■ run_phase ends 400 ns", so it reads as the end label's second line and the ring at 430 ns stands unlabelled. There is room on the right; the 0.6 em width estimate is too wide and flips it. |
| 6 | `UvmPhasingDiagram` | art | "Lost response" and "phase_ready_to_end" revealed, 390 and 1440 | Other marks lie on the focal end line: the cyan trace shows through the dashes where the count falls at the end time, and in "phase_ready_to_end" the emerald response dot at 430 ns is crossed by a dash. |
| 7 | `UvmPhasingDiagram` | art | "Raise too late" and "Ends at 0 ns" revealed | The false-pass `UVM_INFO … The test passes without sending any traffic.` line is now painted like `UVM_FATAL` and `UVM_ERROR` (rose); only its "!" glyph differs. It was amber. Same as 28. |
| 8 | `UvmPhasingDiagram` | art | All states, the five code-line value buttons, dark most | Filled `bg-primary` buttons (were an outlined cyan chip): five saturated blue slabs on the code screen, the brightest objects before and after the reveal, brighter than the focal line; `MultiAgentCoordinationVisualizer`'s suspect buttons on the same kind of screen are quiet code-ink buttons. Same as 35. |
| 9 | `MultiAgentCoordinationVisualizer` | art | Explore revealed, waveform, both themes | The kit highlight with `tone: "fail"`, label "run phase over", lays a rose band over the last cycles in every run, under an emerald PASS too (S10), and its edge cuts through "returned" in the body() lane. The prop is unchanged from the base. |
| 10 | `MultiAgentCoordinationVisualizer` | art | @437 "wait for irq with a sequence" revealed | The focal part is `v_sqr` in every variant (`focusId="vsqr"` is fixed); this variant's answer is about the passive `irq_agt`, which sits behind the right edge of the topology scroller. |
| 11 | `MultiAgentCoordinationVisualizer` | art | @437 "fork + background irq, join" revealed, 1440 dark | Not captured: the image named for it shows "cfg, then data" (the scratch script's click did not land). No AFTER image of this state at 1440 dark. |
| 12 | `MultiAgentCoordinationVisualizer` (kit `BlockDiagram`) | art | Explore topology, 1440 light, default | Kit request, as in the base: the "data_sqr" edge pill sits on data_agt's dashed border and its arrowhead crosses the container label; the drawing is cut at the right edge (irq_agt). The new focal ring on `v_sqr` draws the eye to it. |
| 13 | `AxiDeadlockSimulator` | art | Revealed wait-for graph, 1440 | The graph fills about three quarters of its screen and leaves a band of empty glass on the right (DESIGN.md section 14 rule 2); drawn width as in the base, but the screen now carries the focal ring, which frames the empty band. |
| 14 | `AxiChannelHandshakeVisualizer` | art | Default state, 1440 | No part of the new look inside the figure before the reveal (only the panel field differs from BEFORE) and no focal part; the kit waveform takes less than half the stage width (kit request, as in the base). |
| 15 | `AxiDeadlockSimulator`, `AxiChannelHandshakeVisualizer`, `AxiMemoryMathVisualizer` | art | Scratch captures of operated states | The site's sticky header is painted across the figure and hides parts of it (Deadlock legends and first checkbox row; Handshake @367 390 waveform rows AWVALID to WVALID; MemoryMath 390 title), so those parts were not reviewed in the operated states. |
| 18 | `MultiAgentCoordinationVisualizer` | robust | @795 debug, light, keyboard focus on a "Suspect line" button | `focus-visible:ring-cyan-300` became `ring-ring`, which in light is rgb(9,102,149) on the dark code screen: focused against unfocused 3.15:1 on unselected buttons and 2.48:1 on the selected one (under 3:1). Dark 9.16:1 and 7.2:1. `UvmPhasingDiagram`'s code-line buttons use `ring-code-foreground` and measure well. |
| 19 | `UvmPhasingDiagram` | robust | Revealed timeline at viewport 360 and 320 | The narrow drawing holds 11 px text down to 390 only: smallest text 10.58 px at 360 and 8.88 px at 320 (the smallest drawing is 260 units in a 250 or 210 px box). |
| 20 | `UvmPhasingDiagram` | robust | Revealed narrow drawing, 1280 to 320; Healthy, Ends at 0 ns, Raise too late | Labels sit tight (S16): text boxes of "✓ response" and "■ run_phase ends 450 ns" overlap 2 to 2.5 px; "◆" and a tick label 3 to 8 px. In the 390 images the ink does not collide. |
| 21 | `AxiChannelHandshakeVisualizer` | robust | @203 and @367, 390 | Touch targets under 24 px, not from this batch: "Show the answer" 92x16 px; the kit waveform's "Select edge N" 24x18 px. |
| 22 | `MultiAgentCoordinationVisualizer` | robust | @437, 390 | Touch targets under 24 px, not from this batch: "Show/Hide advanced: reset in the middle of traffic" 245x16 px; kit "Select edge N" 24x18 px. |
| 23 | `MultiAgentCoordinationVisualizer` (kit `ProtocolWaveform`) | robust | @437 "wait for irq with a sequence" revealed, 1440 light | Text boxes of the lane label "irq_wait_seq" and the value "—" overlap 6x14 px (measured only, not looked at; kit). |
| 24 | all six | robust | Default state at 1280 (and 1024, 640, 520, 360) | Reserved heights hold at 1440, 1100, 768 and 390 but not at 1280, where the lesson column is narrower: +60 (UvmPhasing), +44 (Telemetry), +180 and +272 (Handshake, two configurations), +194.5 and +32 (MultiAgent explore and debug), +123 (Deadlock), 0 (MemoryMath). No default-state size class changed, so most likely the base's behaviour; BEFORE exists only at 390 and 1440. Measured by resizing a 1440 load. |
| 26 | `UvmPhasingDiagram` | code | Write-up proof section; narrow layout | The write-up says G2 covers the phone layout "at every width"; G2 compares at 1440 only, where the wide layout is drawn, and the jsdom walks draw only the wide layout. Reading the diff the reviewer found no string that depends on the narrow flag, but no tool compared the narrow layout's words with the base. |
| 27 | `UvmPhasingDiagram` | code | Revealed timeline with a 560 to 684 px box (likely 768) | The middle branch was not looked at: drawn at 1 unit = 1 px but kept at the scaled height, so 38 to 76 px of empty well under the axis (base 38 to 46); two steps in the layout at 559/560 and 684/685 px. |
| 28 | `UvmPhasingDiagram` | code | Revealed "Ends at 0 ns", "Raise too late" | Same as 7, from the diff: S10 applied the other way from Telemetry and Deadlock; needs the lead's ruling. |
| 29 | `AxiMemoryMathVisualizer` | code | Revealed verdict | Same as 4, from the diff: `STATE_RAISED` (offset 7, as the focal table) and full-strength `VERDICT_OK` / `VERDICT_ERROR`; DESIGN.md section 14 rule 3 gives no ground for raising the emerald "Legal burst". |
| 30 | `AxiDeadlockSimulator` | code | All three embeds, revealed graph | The gate ends FAIL on G12 (26, 26, 24 findings: a number badge on its own line, later lines crossing earlier badges). The base fails G12 on the same settings; no passing run and no exception; the fix changes SVG element order. See "Gate failures left". |
| 31 | `AxiDeadlockSimulator` | code | Revealed graph, viewport about 560 to 639 px | The larger graph text and badge radius switch on the viewport (`sm`), not the drawn width: just under 640 the node text is about 18 to 19.5 px and drops to 14.4 px at 640. Computed, not looked at; at 390 the sizes are right (11.25 px). |
| 32 | `MultiAgentCoordinationVisualizer` | code | @795 debug default, failing log | The focal ring sits 5 px outside the log on every side, so it does not line up with the code screen and fieldsets (S13), and at 390 its 16 px glow has 7 px of room and is cut by the panel's `overflow: hidden`. Computed, not looked at. |
| 33 | `TelemetryEventBusVisualizer`, `MultiAgentCoordinationVisualizer` | code | Revealed row; debug log | Focal rings in `border-fig-generic` (muted foreground) at 2.5 px; the other four ring in the foreground (S11). Both drawers cite the gate measuring only `border-fig-*` marks and the `ConfigDbExplorer` precedent. |
| 34 | five components | code | Revealed verdict panels | Three verdict looks in one batch: flat fill with hue text (UvmPhasing, Deadlock), glass at rest with foreground text (Telemetry, MultiAgent), full-strength raised (MemoryMath). |
| 35 | `MultiAgentCoordinationVisualizer`, `UvmPhasingDiagram` | code | Line controls on the code screen | Two looks (filled primary against code-ink outline); in the suspect buttons selected and unselected differ only by lightness (93% against 68%), a 20% fill and the word (they were amber against slate). |
| 36 | `AxiMemoryMathVisualizer`, `UvmPhasingDiagram` | code | Proof sections | The jsdom proof scripts for these two were deleted after use and cannot be inspected or re-run. The other four are on disk (git-ignored) and their base copies match the base commit. Reading both diffs the reviewer found no changed word, aria value, role, title, test id or handler. |

## Gate failures left

1. **`AxiDeadlockSimulator`, all three embeds (@757, @394, @122): G12 "N / path (label intersects a painted mark)",
   DEADLOCK_G12.** Caused by the restyle: no. The same gate on the base file reports 32 such findings (plus G5 36 below
   floor, G6 24 under 11 px and G14 4, all cleared by the restyle). Each number badge sits on its own edge line under an
   opaque disc, which the gate does not account for, and a line drawn later can cross an earlier badge. The fix is to
   draw every badge in its own group after all lines, which changes the SVG element order (one `<g>` per edge today);
   that is outside "paint, depth and layout within the same box" as the hard rules read. Proposed ruling: accept for this
   release as a base finding the restyle reduced (32 to 24-26), record it in `figure-gates.exceptions.json` at the
   release (the lead's file), and take the badge-group change as a follow-up with its own words-and-behaviour proof (the
   text and aria order inside the SVG would move).

Recorded, not failures:

2. **G14 REVIEW notes** "No drawing isolated in the default state or after the first reveal", 1440, both themes, on
   `TelemetryEventBusVisualizer` @335, @690 and @114, `MultiAgentCoordinationVisualizer@795` and
   `AxiMemoryMathVisualizer` @405, @143 and @426. Caused by the restyle: no (these components draw no isolated drawing in those states;
   the gate asks a person to look). Proposed ruling: accept under S1, as in batches 4b to 9.
3. **KIT NOTE lines** on the kit waveform in `AxiChannelHandshakeVisualizer` (84 per embed, 208 on @367: G5 hit rects
   and grid lines under 3:1, G15 READY cells against inactive siblings) and on the kit `BlockDiagram` and timeline in
   `MultiAgentCoordinationVisualizer` @437 and @375 (302 each: G6 labels at 6.75 px at 390, G12 edge labels crossing
   marks, G5 grid lines). Caused by the restyle: no (kit, S8). Proposed ruling: kit requests (see "Still open").

## Still open

- **Rulings for the lead**: the `AxiDeadlockSimulator` G12 failure (30, above); the false-pass verdict in rose or
  neutral (7, 28); filled primary code-line toggles in `UvmPhasingDiagram` against the code-ink suspect buttons (8, 35;
  batch 9 let `MethodologyPhaseVisualizer`'s filled toggle stand); one verdict look for the batch (4, 29, 34); the
  `border-fig-generic` focal rings (33); `MultiAgentCoordinationVisualizer`'s fixed `v_sqr` focus in a variant about
  `irq_agt` (10) and the outset debug ring (32).
- **Small component fixes a closing stage could take**: legends on the tray edges (2, 3: give the legend its own band
  or put the tray's fill inside it); `UvmPhasingDiagram` label width estimate (5), marks under the end line (6), the
  narrow drawing at 360 and 320 (19), tight labels (20) and the middle-branch height (27); `AxiDeadlockSimulator` empty
  glass beside the graph (13) and the `sm` text switch (31); `MultiAgentCoordinationVisualizer` light focus ring on the
  suspect buttons (18); the Chromium seam nick in the Telemetry ring (checker's note).
- **Not seen on the page**: the bands under the sticky header in scratch shots (15); "fork + background irq, join" at
  1440 dark (11); `UvmPhasingDiagram` at 768 (27) and its narrow layout's words against the base (26); tablet widths for
  all six; a real Safari or iOS device and Firefox (WebKit checked through Playwright only).
- **Heights with no BEFORE pair**: every state the capture tool does not reach (other tabs, presets, debug and failing
  runs) for all six; default heights at 1280 off the reserved height (24, most likely base).
- **Pre-existing, recorded**: touch targets under 24 px (21, 22); the rose "run phase over" band (9, unchanged prop);
  horizontal scrollers at 390 with text or parts behind the edge (S17: Telemetry fate table, Deadlock right node
  column, MemoryMath Why column, MultiAgent topology at 1440).
- **Outside the batch**: the same `outline outline-2` through `cn()` defect in `ConstraintSolverHeatmapVisualizer.tsx`
  and `LogicStateDiagram.tsx` (16), not checked on the page.
- **Kit requests (S8)**: `PredictionPrompt` literal amber card and Lock in button, literal emerald and rose option and
  feedback colours; `BlockDiagram` labels 6.75 to 8.6 px at 390 and edge labels crossing marks (12); `CycleWaveform`
  grid lines 1.1 to 1.2:1 and edge guides 1.4 to 1.6:1; `ProtocolWaveform` text overlap (23) and narrow waveform with
  empty glass (14); "Select edge N" targets 24x18 px (21, 22).

## Closing stage (2026-12-21)

The lead ruled on the open questions after the review (S1 to S18 standing, V1 to V12 on the findings). Four closing jobs
carried the rulings out on five components (`AxiChannelHandshakeVisualizer` had none to carry out), each with its own
proof, captures, heights and gate runs; a reviewer then looked at their work; this wrap job ran the record gates and the
checks and wrote this section. Branch head before this write-up: `4d74261fc`.

### The lead's rulings for this stage (verbatim)

STANDING RULES OF THIS BATCH (S1 to S18)

- S1. G14 'first drawing pixels 0.00% changed' where that drawing is the diagram kit (src/components/visual-system/**) or a shared part already in the new look (for example ProcessLanes, RegionLadder, RegionStrip, WaitForGraph): record it with the drawing's name and do not chase it; the lead accepts it, as in batches 4b and 5. G14 REVIEW notes 'No drawing isolated in the default state or after the first reveal' are accepted.
- S2. Buttons are controls, not figure objects. A primary action keeps the filled bg-primary button (or the kit PredictionPrompt's own look); secondary and text buttons keep the site's button looks. Never paint a control as a glass figure object. Keep min-h-10 on every button that has it.
- S3. One focal part per figure, taken from the lesson's words. Every other part rests at 40%, including parts in a state other than active, error and ok; no second raised or glowing object beside the focal part.
- S4. A focal outline the gate can measure: not on a &lt;button&gt; (a one-cell wrapper around the button carries the outline and data-fig-focus, as CoverageCrossExplorerVisualizer does) and not on a &lt;figure&gt; element itself (put it on a plain div inside). A focal outline takes no layout: a ring or outline, never a thicker border.
- S5. Code, logs and traces stay the dark code screen in both themes: no fig-well tint or gradient over them.
- S6. AFTER captures include the revealed and operated states that carry the point (raise --max-states, or a short scratch Playwright script for states the tool does not reach). Never commit a restyle you have not looked at on the page.
- S7. A well or screen that sits on a coloured card (the amber prediction card, for example) is opaque, so that card's hue does not become structure behind a drawing.
- S8. Kit parts keep their own look (you may not edit them): list what you see in old look as kit requests, do not override them from the component.
- S9. The test tests/components/a11y-phase0.test.tsx reads class constants from source: keep a button's class constant a plain string or cn("...") with min-h-10 in its first string.
- S10. (batch 6, T7, T8, U2, U9) Info blue is not a figure state hue. An ending, result or limit note that is neither an error nor a clean end (suspended, nothing left, a model horizon) rests as a neutral panel or chip, so the focal part stays the one lit part. A stop caused by a fault is rose (error); a clean end is emerald (ok).
- S11. (T10, U3) Active parts may stay at full strength, so the focal part wins by its outline: its ring is the strongest outline in the figure (a ring in the foreground colour, as other focal parts have), stronger than any active part's hue border.
- S12. (T9, U4) A tray or well that groups parts is recessed and opaque; its border is the parts' own hairline (border-border), never brighter than a part's rim.
- S13. (T11) No tray reaches past the column through negative margins: trays line up with the screens above and below them, and a focal ring takes an inset or the tray's own padding.
- S14. (T15, U8, batch 5 R4) One look for the component's own controls: action buttons are the filled bg-primary button; checkboxes and radios take accent-primary; a selected choice card takes border-primary with a primary tint at rest strength. No literal palette colour (cyan-500, amber-400, slate-*) on a control.
- S15. (T15 W30, T6) No amber text on a rose body; a glyph or outcome on a coloured body takes the foreground colour. A cell or token that an error message names as its cause takes the error text hue.
- S16. (W18, U7, T5) A label never touches an outline or another label: give it its own band. Minor ticks or hairline marks clear 3:1 in light; minor and major ticks differ by length, not by faintness.
- S17. (R3, U1) Text or marks behind the edge of a scroller that the base already had at 390 px are accepted: do not restructure a layout to chase them; record them.
- S18. (batch 9) Both shadow tokens (--fig-obj-shadow, --fig-obj-highlight) already carry an alpha: write hsl(var(--fig-obj-shadow)) with no '/ alpha' after it. hsl(var(--fig-obj-shadow)/0.5) is invalid CSS and drops the whole box-shadow, rings included.

THE LEAD'S RULINGS AFTER THE REVIEW (V1 to V12; finding numbers are those of cloud/batch-8.md)

- V1. (UvmPhasingDiagram, findings 7 and 28) A false pass is an escape, so its verdict stays rose, as the Telemetry escape verdict is. It must not read as a simulator error line: the body is rose at rest strength (border and soft fill), the words take the foreground colour (S15), and the "!" glyph stays. UVM_FATAL and UVM_ERROR lines keep their own look.
- V2. (findings 8, 18, 35) A button that changes one line on a code screen is not a primary action: it is an outline chip in the code screen's own inks (the look MultiAgentCoordinationVisualizer's suspect buttons have), min-h-10 kept where it is. UvmPhasingDiagram's five line toggles take that look. A selected or edited chip is marked by border-primary as well as its aria state, never by lightness alone (MultiAgent's selected suspect too). The keyboard focus ring on a code screen is ring-code-foreground in both components.
- V3. (findings 4, 29, 34) AxiMemoryMathVisualizer's legality verdict rests: body at rest strength, hue border, the offset-3 shadow, foreground text, as Telemetry's and MultiAgent's verdicts. The flat verdicts of UvmPhasingDiagram and AxiDeadlockSimulator are accepted as they are.
- V4. (findings 2 and 3, and the Telemetry "Knobs" legend) A fieldset legend does not sit on its tray's edge: the legend is inside the tray on its own band (a float-left full-width legend with a cleared block after it is one way; the legend element and its words stay). Applies to AxiMemoryMathVisualizer (WSTRB tray), AxiDeadlockSimulator (both fieldsets) and TelemetryEventBusVisualizer (Knobs).
- V5. (finding 33) The 2.5 px border-fig-generic focal rings of Telemetry and MultiAgent are accepted, as ConfigDbExplorer's in batch 9: the gate measures only border-fig-* marks. Not to be changed here.
- V6. (finding 9) MultiAgent: the "run phase over" band is rose only in a run that fails because the phase ended; in a run that passes it takes the kit's neutral tone. If the kit has no neutral tone for that highlight, change nothing and write it as a kit request.
- V7. (finding 10) MultiAgent: in the passive irq variant the focal part is the part the revealed answer is about (irq_agt), if the component can name the focal node per variant through the kit's existing props. If it cannot, change nothing and say so. The cut at the scroller's right edge is S17.
- V8. (finding 32) MultiAgent: the debug log's focal ring is inset (S13), so its edges line up with the screens above and below and its glow is not clipped at 390.
- V9. (AxiDeadlockSimulator, G12 and findings 13, 30) Draw the number badges in one group after all edge lines, in the same number order, so no line crosses a badge; a badge still must not sit on a node. This changes element order only: no word changes. If G2's ordered-label comparison then differs only by that order, report the exact G2 lines and stop there: the lead records the exception. Centre the graph in its screen (or widen the node spacing) so there is no empty band on one side. The sm text switch (finding 31) is accepted.
- V10. (UvmPhasingDiagram, findings 5, 6, 19, 20, 27) The "response lost" label sits beside its own ring, not under the end label. The focal end line is drawn above the other marks with a halo in the well's colour, so a trace does not show through its dashes and a dot is not cut by it. The narrow drawing keeps 11 px text at 360 px. In the 560 to 684 px branch the SVG is as tall as its content (no empty well under it): capture and LOOK at 768 as well as 390 and 1440.
- V11. (checker's note) Telemetry: let each ring segment's border overlap the cell seam by one pixel instead of clipping exactly on it, so Chromium shows no nick; check in Chromium at 1440 and 390, and in WebKit at 1440.
- V12. Everything else in the review's minor list is accepted or is a kit request: reserved heights at 1280 (finding 24), touch targets that the base has (21, 22), AxiChannelHandshake's quiet default state (14), the kit timeline overlap (23). Do not work them.

### What each closing job did

Four closing jobs worked in this worktree, each on its own files, one fix commit and one write-up commit per component
(the fifth component, `AxiChannelHandshakeVisualizer`, had no ruling to carry out: V12). Each job's full account is the
"Closing stage" section of its part write-up in `batch-8.parts/`. Every proof below is a scratch jsdom Vitest outside the
repository, not committed.

**`UvmPhasingDiagram`** (`f7f45f259`, write-up `2bf1f40fb`)

| Item | Outcome | How |
|---|---|---|
| V2: the five code-line toggles | done | Outline chips in the code screen's own inks (`border-code-muted`, `text-code-muted`), as MultiAgent's suspect buttons. A toggle whose line differs from the scenario's preset is marked edited: `border-primary`, the brighter code ink and a `bg-code-foreground/20` fill. No aria state was added (the hard rules forbid it). Focus ring `ring-code-foreground`; `min-h-7` and `font-mono` kept. Constants `CODE_LINE_CHIP`, `CODE_LINE_CHIP_REST`, `CODE_LINE_CHIP_EDITED`; no unit test reads them. Looked at: code screen at rest (390 dark), an edited chip under keyboard focus (1440 light). |
| V1: the false-pass verdict | done | The warn line has a rose border, the rose body gradient at 0.4 of the object alphas (as Telemetry's verdicts) and foreground text; "!" kept, no shadow. `UVM_ERROR` and `UVM_FATAL` keep the flat rose fill and rose text; the ok line is unchanged. Looked at: "Ends at 0 ns" at 390 dark and 1440 light. |
| V10: response-lost label beside its ring | done | Label width estimate 0.52 em per character (Chromium measures about 0.48). The label fits right of its ring at 1440 and 768. In the narrow drawing (390, 360) there are about 60 px right of the end line, so the label sits on the ring's own row left of the end line, and the end label moves down beside the middle of the line. Looked at: 390 light, 768 dark, 1440 dark. |
| V10: halo under the focal end line, dot not cut | done | The end line and the PH_TIMEOUT line sit on a 5-wide halo in the well's colour (a `stroke-card` line with the `--fig-well` tint over it), both halo lines `fig-fx` so the gate does not count them as marks (without it the first I-UVM-1C gate run failed G5 and G17 on them). Where the response dot sits on the line (phase_ready_to_end, 430 ns) line and halo stop 9 units either side of the dot. Looked at: phase_ready_to_end at 390 light and 1440 dark; Lost response at 390, 768, 1440. |
| V10: 11 px text at 360 px | done | The narrow drawing is laid out at 1 unit = 1 px down to a 240 px box (was 260). The probe measured an SVG of 250x150 at 360 with 11 px minimum text in all six scenarios. |
| V10: the 560 to 684 px branch at 768 | done | The narrow drawing is 150 units tall at every narrow width; at 768 the SVG is 618x150, as tall as its rows. The step at 684/685 px into the wide drawing remains. 768 captured in both themes for four scenarios; looked at Lost response (dark) and Never dropped (light). |
| V10 / finding 20: labels sitting tight | done | End and timeout labels up 3 units; the diamond down 3 (wide) or 5 (narrow). The job's geometry probe (six scenarios at 1440, 1280, 768, 700, 600, 390, 360) found no labels overlapping or touching, none cut by the SVG edge or crossed by the end line, no dot over a label. (The reviewer's probe found two touches at 360: R4 and R8 below.) |
| Words and behaviour proof | done | Batch-head file against the new file in three layouts (no ResizeObserver, stubbed 280 px box, stubbed 600 px box), so the narrow layout is now compared too (finding 26): one scripted walk plus five seeded walks of 120 clicks, 834 states per layout, 0 differences; a mutant with one changed word and one changed aria-label gave 834 differences per layout. |
| Unit tests, eslint, tsc | done | `UvmPhasingDiagram.test.tsx` and `a11y-phase0.test.tsx` 22 of 22; eslint rc 0; tsc 0 errors. |
| AFTER captures and heights | done | 32 images plus `heights.json` in `test-results/design-previews/batch-8/UvmPhasingDiagram/close/`: four revealed scenarios at 390, 768, 1440 in both themes, the code screen at rest and with an edited focused chip at 390 and 1440 in both themes. Default 2008 at 390 and 1203 at 1440 for all three embeds, equal to the reserved heights. Revealed at 390 / 768 / 1440: Lost response 2481 / 1579 / 1641; phase_ready_to_end 2701 / 1747 / 1829; Ends at 0 ns 2461 / 1580 / 1642; Never dropped 2557 / 1580 / 1642. |
| Gates | done | @363, @495, @467 PASS after the last edit (G5 64 texts min 5.49:1, 5.50:1 at A-UVM-6; 62 marks min 3.46:1). |

Left as it was: the wide drawing (685 px and up) keeps its 170-unit height, with an empty band under the diamond row at
1440 (V10 named only the 560 to 684 px branch); in light the edited chip's `border-primary` on the dark screen is quiet
(the brighter ink and the fill also mark it).

**`MultiAgentCoordinationVisualizer`** (`3ef09ac05`, write-up `2e7479069`)

| Item | Outcome | How |
|---|---|---|
| V2: selected suspect button and focus ring | done | Selected suspect `border-code-foreground` to `border-primary`; fill, text and `aria-pressed` unchanged. Focus ring `ring-ring` to `ring-code-foreground`. Looked at: focus crops at 1440 light (unselected, selected); selected at 390 light and 1440 dark. In light the primary rim on the code screen is faint (about 3.1:1 computed, not measured). |
| V6: run-phase-over band in a passing run | not needed (kit request) | Nothing changed: `CycleWaveform` highlight tones are attempt, fail, pass and info; none is neutral and info blue is not a figure state hue (S10). Kit request for a neutral highlight tone. |
| V7: focal node in the passive irq variant | blocked (kit request) | Nothing changed: `BlockDiagram`'s `focusId` takes only a leaf part; `irq_agt` is a container and its only leaf is `mon`, which the answer is not about. `v_sqr` stays focal. Kit request. The cut at the scroller's edge is S17. |
| V8: inset debug ring | done | Ring span `-inset-[5px] rounded-[17px]` to `inset-0 rounded-xl`; glow `0 0 16px -2px` to `0 0 10px -3px`. It lines up with the details box and the code screen, glow not clipped at 390. Inset, the ring sits on the dark code screen, where `border-fig-generic` measured 2.81:1 in light (G5 and G17 failed); plain `border-code-muted` was unmeasurable (G17). Final: `border-fig-generic` with `[--muted-foreground:var(--code-muted)]` on the span only; G5 marks min 8.57:1, G17 0. This changes the ring's light-theme colour, which V5 said not to change: for the lead (R2 below). |
| Finding 11 capture | done | "fork + background irq, join" and "wait for irq with a sequence" revealed at 390 and 1440, both themes; 1440 dark height 2507, as light. |
| Unit tests, eslint, tsc | done | MultiAgent, `block-diagram-overlap` and `a11y-phase0` 38 of 38 on the final file (one run under gate load reported 1 failure of 38, output not kept; the next two runs passed). eslint clean, tsc 0 errors. Proof base against new after the V2 and V8 edits: 0 differences over 2,282 scripted plus 2,400 random-walk steps (549 states). The last edit (the ring's colour variable on an `aria-hidden` span) was not re-proved. |
| Gates | done | @437, @795, @375 PASS after the last edit. |

Heights: @437 1647 / 1016 and @795 1313 / 889 at 390 / 1440, equal to reserved, both themes; @375 has the same props as
@437 and was not captured separately.

**`AxiDeadlockSimulator`** (`a40b87bb3`, write-up `614594a6c`)

| Item | Outcome | How |
|---|---|---|
| V9: badges after all edge lines, graph centred | done | Each edge `<g>` holds only its line and arrowhead; the badges (disc and digit) follow in one `<g>` per edge after every line and before the nodes, in the same order. SVG text order is unchanged, so G2 shows 0 differences and no exception is needed. Moving the badges alone would not clear G12 (the gate tests a digit against every stroke under it, whatever the paint order), so two view-only layout changes were added: each badge takes the first place along its own line (0.35 as before, then nearby values) that clears other lines, nodes and placed badges, and each line is drawn as two pieces of the same curve with a gap under its own badge. The loop trace band (`fig-fx`) keeps the whole curve. No badge sits on a node. The SVG is `mx-auto block`, centred in its screen at 1440. Proof batch-head against new: 7,192 steps, 2,871 states, 0 differences (inside the SVG: ordered SVG texts plus a sorted element set without geometry attributes, because element order moved on purpose); a mutated badge number gave 12,288 differences. |
| V4: both fieldset legends on their own band | done | Each `PolicyGroup` legend `float-left w-full mb-1` with a `clear-both` block after it; legend element and words unchanged. Tray top padding `p-3` to `pt-2` to hold the default height (a first try grew it 10 px at 390 and 5 px at 1440). |
| G12 to 0 on all three embeds | done | @122 26 to 0, @757 26 to 0, @394 24 to 0; all three PASS every required gate. |
| Unit tests, eslint, tsc | done | AxiDeadlockSimulator, InteractiveSlot, amba-curriculum-content, a11y-phase0: 51 of 51. eslint clean, tsc 0 errors. |
| AFTER captures | done | Default plus the four presets revealed, every embed, 390 and 1440, both themes, in `test-results/design-previews/batch-8/AxiDeadlockSimulator/close/<lesson>-<line>/` (the final round hides sticky bars and uses element screenshots; two earlier rounds spoiled by the job's own capture CSS were replaced). Looked at: @122 1440 dark classic, 1440 light latent and B-channel, 390 dark classic, 390 light B-channel; @394 1440 dark latent. |
| Heights | done | @122 and @757 1342 / 823 at 390 / 1440 (reserved 1340 / 822); @394 1294 / 788 (reserved 1292 / 787); both themes, all within 4 px. |

Left: badge 4 sits about 3 SVG units from line 3 in the classic and latent graphs (clear, but close); S17 right node
column at 390.

**`AxiMemoryMathVisualizer` and `TelemetryEventBusVisualizer`** (`1facce354` and `cfaeee711`, write-ups `e95df810b` and
`4d74261fc`)

| Item | Outcome | How |
|---|---|---|
| V3: MemoryMath legality verdict rests | done | `STATE_RAISED` removed; `VERDICT_OK` and `VERDICT_ERROR` take the hue border, the hue body gradient at 0.4 of the object alphas over `bg-card` and `AT_REST` (offset-3 shadow); text stays `text-foreground`. Computed border and body checked in Chromium in both themes; looked at ok and error at 390 and 1440. |
| V4: MemoryMath WSTRB legend | done | Legend `float-left w-full mb-2`, next row `clear-both`: inside the tray, 13 to 33 px from the top edge at 1440, 13 to 53 px at 390 (two lines). The focal table outline still uses the template string (solid 2 px foreground). Not captured in WebKit; a scratch test page showed a floated legend in a block fieldset placed the same way in WebKit 26. |
| V4: Telemetry Knobs legend | done | A floated legend was placed right in Chromium but still drawn on the border in WebKit 26, so it was replaced before commit: the legend is `absolute left-3 top-1.5` inside a `relative` fieldset with `pt-7`. Chromium and WebKit at 390 and 1440: legend 7 to 23 px from the top edge, first knob row at 29 px. |
| V11: Telemetry ring seams overlap one pixel | done | Start and middle segments take `-right-px` (for example a segment to 409.6 on a cell ending at 408.6). Enlarged seam crops (Chromium 1440 light and dark, 390 light; WebKit 1440): no break in the ring line. Left: a faint 1 px vertical step in the glow above the ring at the first seam, visible only enlarged. |
| Words and behaviour proof | done | Batch-head against new for both components: 8 seeded walks of 60 actions, 488 states each, 0 differences; a planted word change caught both times (24 and 488 differences). The walks reached MemoryMath's revealed WSTRB tray in 24 of 488 states (the edits there change classes only). |
| Unit tests, eslint, tsc | done | MemoryMath, Telemetry and a11y-phase0: 28 of 28; eslint clean on both; tsc rc 0. |
| AFTER captures | done | Every embed of both at 390 and 1440 in both themes (Chromium; Telemetry I-UVM-1D also WebKit) in `test-results/design-previews/batch-8/<Component>/close/`. |
| Heights | done | MemoryMath 1330 / 787 at 390 / 1440, all embeds, both themes, equal to reserved (revealed 2725 / 1644; Crosses 4KB revealed 2710 / 1668, slightly taller from the legend band). Telemetry 1677 / 1123, all embeds, both themes, Chromium and WebKit for I-UVM-1D (reserved 1676 / 1122, +1 px). |
| Gates | done | MemoryMath @143, @405, @426 and Telemetry @335, @114, @690 PASS after the last edit (G14 REVIEW notes only, S1). |

### Gate record (closing stage wrap, 2026-12-21)

Every line is the last line of an unmodified run on `4d74261fc` (the last source change of the closing stage is
`cfaeee711`), `node scripts/figure-gates.cjs <lesson> --base 0d2a422a7783608ff53d3acfc566fb96ec3fe808 --url
http://127.0.0.1:3210 --only '<id>'` under `timeout 900`, through `scripts/browser-slot.sh`, one at a time, ids checked
against the lessons by grep first (all 19 line numbers unchanged). Logs are in the wrap job's scratch folder, not
committed. **19 of 19 embeds pass** (all exited 0; none timed out or was retried; each took 23 to 322 s). No failure is
left, so no ruling is needed for a failure. Before each run swap used was 10.2 to 11.2 GB, memory free 37 to 53%, disk
free 16 to 17 GB; no run had to wait.

| Embed | Last line | Notes |
|---|---|---|
| `UvmPhasingDiagram@363` (I-UVM-1C) | `PASS — every required gate passed` | G2 0 differences; G5 64 texts min 5.49:1, 62 marks min 3.46:1; G6 0 under 11 px; G7 0 new literal paints; G11 to G17 0 findings. |
| `UvmPhasingDiagram@495` (A-UVM-6) | `PASS — every required gate passed` | The same, G5 texts min 5.50:1. |
| `UvmPhasingDiagram@467` (E-UVM-ML-1) | `PASS — every required gate passed` | The same as @363. |
| `TelemetryEventBusVisualizer@335` (I-UVM-1D) | `PASS — every required gate passed` | G2 0; G5 588 texts min 5.34:1, 220 marks min 5.42:1; G6 0; G7 0; G11 to G17 0. REVIEW G14 "No drawing isolated…", 1440 dark and light (S1). |
| `TelemetryEventBusVisualizer@690` (A-UVM-9) | `PASS — every required gate passed` | The same figures and REVIEW notes as @335. |
| `TelemetryEventBusVisualizer@114` (E-DBG-1) | `PASS — every required gate passed` | The same, G5 texts min 5.31:1. |
| `AxiChannelHandshakeVisualizer@433` (B-AMBA-2) | `PASS — every required gate passed` | G2 0; G5 20 texts and 16 marks, min 6.25:1; G6 0; G7 0; G11 to G17 0. 84 KIT NOTE lines on the kit waveform (S8). |
| `AxiChannelHandshakeVisualizer@203` (B-AXI-1) | `PASS — every required gate passed` | The same figures and 84 kit notes as @433. |
| `AxiChannelHandshakeVisualizer@367` (B-AXI-1, channels) | `PASS — every required gate passed` | The same figures; 208 kit notes. |
| `AxiChannelHandshakeVisualizer@220` (E-PYUVM-1) | `PASS — every required gate passed` | The same figures and 84 kit notes as @433. |
| `MultiAgentCoordinationVisualizer@437` (A-UVM-8) | `PASS — every required gate passed` | G2 0; G5 12 texts min 6.11:1, 8 marks min 4.26:1; G6 0; G7 0; G11 to G17 0 (G17 16 views). 302 KIT NOTE lines on the kit `BlockDiagram` and timeline (S8). |
| `MultiAgentCoordinationVisualizer@795` (A-UVM-8, debug) | `PASS — every required gate passed` | G2 0; G5 4 texts min 16.72:1, 4 marks min 8.57:1 (the batch's wrap recorded 260 texts min 5.68:1 and 8 marks min 6.14:1; the MultiAgent closing job's run gave the same figures as this one); G6 0; G7 0; G11 to G17 0. REVIEW G14 "No drawing isolated…", 1440 dark and light (S1). |
| `MultiAgentCoordinationVisualizer@375` (A-UVM-9) | `PASS — every required gate passed` | The same figures and 302 kit notes as @437. |
| `AxiDeadlockSimulator@757` (B-AMBA-2) | `PASS — every required gate passed` | G2 0 differences; G5 164 texts min 6.05:1, 100 marks min 3.92:1; G6 0; G7 0; **G12 8 views, 0 findings** (was 26); G11, G13 to G17 0. |
| `AxiDeadlockSimulator@394` (B-AMBA-F3) | `PASS — every required gate passed` | The same as @757 (G12 was 24). |
| `AxiDeadlockSimulator@122` (B-AXI-5) | `PASS — every required gate passed` | The same, G5 marks min 3.59:1 (G12 was 26). |
| `AxiMemoryMathVisualizer@405` (B-AMBA-F3) | `PASS — every required gate passed` | G2 0; G5 148 texts min 6.16:1, 120 marks min 3.91:1; G6 0; G7 0; G11 to G17 0. REVIEW G14 "No drawing isolated…", 1440 dark and light (S1). |
| `AxiMemoryMathVisualizer@143` (B-AXI-2) | `PASS — every required gate passed` | The same figures and REVIEW notes as @405. |
| `AxiMemoryMathVisualizer@426` (B-AXI-5) | `PASS — every required gate passed` | The same figures and REVIEW notes as @405. |

The G14 REVIEW notes are accepted under S1; the KIT NOTE lines are kit requests under S8. With the `AxiDeadlockSimulator`
G12 failure cleared by V9 and G2 at 0 differences, no entry in `figure-gates.exceptions.json` is needed for this batch
(item 1 of "Gate failures left" is closed).

### Checks at the end of the closing stage (wrap job)

- `npx tsc --noEmit -p .`: rc 0, no output.
- `eslint --max-warnings 0` on every changed `.ts` and `.tsx` file against the base (the six components, the two batch-8
  test files, and `tests/lib/remark-heading-ids.test.ts` and `tests/scripts/figure-gates.test.ts` that came in with the
  checkpoint 56 merge): rc 0.
- `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1 --testTimeout 60000` on the same ten files as
  the batch's wrap (the six component test files, `InteractiveSlot`, `block-diagram-overlap`,
  `amba-curriculum-content.spec.ts` and `a11y-phase0`): 10 files, 106 of 106 pass.

### Review of the closing stage

A reviewer looked at the closing jobs' images and diffs and took its own captures and measurements on the current files
(its scratch files are outside the repository). It found **no fault and 12 minor findings** (R1 to R12 here, in the
reviewer's order; the reviewer did not number them). No fix job ran after the review and no checker ran, so none of these was fixed in this
stage and none has a checker's verdict; each is open for the lead to accept or send to a later stage.

| # | Component | Severity | Where | Finding | How closed | Checker's verdict |
|---|---|---|---|---|---|---|
| R1 | `UvmPhasingDiagram`, `MultiAgentCoordinationVisualizer` | minor | I-UVM-1C @363 code screen, edited chip (390, 1440 light); A-UVM-8 @795 "join" selected (1440 light) | V2 is carried out as written, but in light the `border-primary` rim is weaker than an unmarked chip's `border-code-muted` (computed from the tokens: about 3.2:1 against the screen and 1.9:1 against the chip's 20% fill, against about 8.5:1), so in light the mark is still carried by the fill and the brighter ink, that is by lightness. Dark reads clearly. Both closing jobs flagged it. | Not fixed (no fix job). | None ran. |
| R2 | `MultiAgentCoordinationVisualizer` | minor | A-UVM-8 @795 debug, failing log ring, light (class shared by every debug embed) | V8 is done and looks right (ring on the log's edge, lined up with the code screen, glow not cut), but it was reached by a colour change V5 said not to make: the span redefines `--muted-foreground` locally to `--code-muted`, so `border-fig-generic` on this one element is lightness 68% instead of 36% in light, and the gate measures a `border-fig-*` mark that is not the token's colour. Dark is unchanged. For the lead to accept or overturn. | Not fixed (lead's ruling needed). | None ran. |
| R3 | `UvmPhasingDiagram` | minor | I-UVM-1C @363, Lost response revealed, 390 and 360, both themes | In the narrow drawing "✕ response lost" is on its ring's row but on the other side of the focal end line from the ring, and "■ run_phase ends 400 ns" sits 6 px under it, right-aligned to the same edge, so the two still read as one two-line block (order swapped) and the ring stands alone right of the line. Measured at 390 light: response label x 132.2 to 210.8, y 31 to 45; end label x 82.4 to 213.8, y 51 to 65; end line at x 218.8. V10 holds at 768 and 1440. | Not fixed. | None ran. |
| R4 | `UvmPhasingDiagram` | minor | I-UVM-1C @363, revealed timeline at 360, light (all scenarios) | The 11 px floor at 360 is met (SVG 250x150), but by spacing: the axis tick labels sit about 2 px apart and read as one string (seen, not measured), and in Lost response the "■" of the end label touches the "▲" raise mark (text boxes overlap 0.6 x 10.0 px, S16). The job's probe had found no touching labels at 360. At 390 the same labels are clear. | Not fixed. | None ran. |
| R5 | `MultiAgentCoordinationVisualizer` | minor | A-UVM-8 @437, "wait for irq with a sequence" revealed, 1440 dark | V7 could not be done, as the job says: the focal part is still `v_sqr` while the answer is about `irq_agt`, which is behind the topology scroller's right edge (S17). The reason is right: `BlockDiagram.tsx` line 613 drops a `focusId` that names a container. Kit request stands. The rest of the state is in order. | Kit request (V7). | None ran. |
| R6 | `MultiAgentCoordinationVisualizer` (kit `CycleWaveform`) | minor | A-UVM-8 @437, "wait for irq with a sequence" revealed, waveform, 1440 dark | The rose "run phase over" band lies over cycles 12 and 13 in a run that ends by `UVM_FATAL [SEQ]`, and its left edge and a "—" value cut through the body() lane label `irq_wait_seq`. V6 could not be done: `CycleWaveform` tones are attempt, fail, pass and info. The background-irq join state at 1440 dark has no band and nothing wrong. | Kit request (V6, V12 finding 23). | None ran. |
| R7 | `AxiDeadlockSimulator` | minor | B-AXI-5 @122, revealed graph: B-channel deadlock 390 light; Classic and Latent violation 1440 | V9 is done (badges after all lines, graph centred, no line over a digit, no badge on a node, G2 unchanged), but the placement allows badges 2 SVG units apart (`Math.hypot(...) - 2 * BADGE_R - 2`, about 1.7 CSS px at a 300 px SVG): at 390 in the B-channel graph badges 3, 4 and 2 stand in one cluster beside BVALID where lines 3 and 4 run almost parallel, so which number belongs to which line is hard to tell; at 1440 badge 4 sits about 3 units from line 3's dashes. | Not fixed. | None ran. |
| R8 | `UvmPhasingDiagram` | minor | I-UVM-1C @363, Never dropped revealed, 390 light and 360 light (also 1440 dark) | "✕ PH_TIMEOUT" ends 5 units from the centre of the rose timeout line, 1 px from its 8-wide glow, so the last letter reads as joined to the focal line (S16). Measured at 360: label right edge x 225.0, line centre x 230. The closing edit moved the label up 3 units but kept the 5-unit offset. | Not fixed. | None ran. |
| R9 | `UvmPhasingDiagram` | minor | I-UVM-1C @363, every revealed scenario at 1440 (wide drawing), both themes | About 50 CSS px of empty well between the ◆ row and the legend: V10 named only the 560 to 684 px branch (now as tall as its rows at 768); the wide drawing keeps its 170-unit height (SVG 698x212 at 1440). The job reported it and left it. | Not fixed (outside V10's words). | None ran. |
| R10 | `UvmPhasingDiagram` | minor | Closing evidence, I-UVM-1C @363 | Two gaps in the evidence, neither showing a defect: the job captured four of the five non-healthy presets and left out "Raise too late", the second false-pass scenario of V1; and all 32 AFTER images were written before the source file's last edit (images 16:47:50, file 16:50:43, commit 16:57:16). The reviewer captured "Raise too late" (390 light, 1440 dark) and re-captured "Lost response" on the current file: the V1 verdict and the timeline are right and the layout matches the job's images. | Closed by the reviewer's own captures (no defect). | None ran. |
| R11 | `MultiAgentCoordinationVisualizer` | minor | Closing evidence, A-UVM-8 @795 and @437 | The operated captures (selected chip, focus ring, the two revealed explore states) were written before the file's last edit (the ring's colour variable, 17:10 against 17:20:59), and that edit was not re-proved in jsdom. Only the four default views in `A-UVM-8-debug-final` show the final ring. The edit is one class on an `aria-hidden` span, so no word or behaviour can have moved; the selected and focused states were not seen with the final ring colour. | Not fixed (evidence gap). | None ran. |
| R12 | `TelemetryEventBusVisualizer` | minor | A-UVM-9 and E-DBG-1 revealed, real-bug row ring, first cell seam, 390 dark and 1440 light, Chromium | V11 is done: the ring line is unbroken at the seams. A one-pixel step remains in the glow band just outside the ring at the first seam, visible only at 4x. The job recorded it and left it. | Not fixed. | None ran. |

### Still open after the closing stage

- **For the lead to rule on**: the MultiAgent debug ring's local token change (R2: V8 reached through a colour change
  V5 had not allowed); the light-theme `border-primary` mark on the code-screen chips, which V2 asked for but which reads
  as lightness in light (R1).
- **Small component fixes a later stage could take** (none was ordered by a ruling): `UvmPhasingDiagram` narrow
  Lost response labels (R3), tick labels and the ▲/■ touch at 360 (R4), PH_TIMEOUT label 1 px from its line's glow (R8),
  the wide drawing's empty band at 1440 (R9); `AxiDeadlockSimulator` badges 2 units apart (R7); the Telemetry glow step
  at the first seam (R12).
- **Evidence gaps (no defect seen)**: `MultiAgentCoordinationVisualizer`'s selected and focused states not seen with the
  final ring colour, and its last edit not re-proved in jsdom (R11); `AxiMemoryMathVisualizer` not captured in WebKit
  after the floated legend; MultiAgent @375 default height not captured separately (same props as @437, gate passes).
- **Kit requests (S8)**: a neutral `CycleWaveform` highlight tone (V6, R6); `BlockDiagram` `focusId` for a container
  part (V7, R5); and those listed in "Still open" above (`PredictionPrompt`, `BlockDiagram` label sizes and edge labels,
  `CycleWaveform` grid lines, `ProtocolWaveform` overlap and empty glass, "Select edge N" targets).
- **Accepted by the rulings, recorded**: reserved heights at 1280 (24), touch targets the base has (21, 22),
  AxiChannelHandshake's quiet default state (14), the kit timeline overlap (23), the `sm` text switch (31), the
  `border-fig-generic` rings (33), the flat verdicts of `UvmPhasingDiagram` and `AxiDeadlockSimulator`, S17 scroller
  edges (Telemetry fate table, Deadlock right node column, MemoryMath Why column, MultiAgent topology and `irq_agt`).
- **Not seen on the page in any stage**: a real Safari or iOS device and Firefox; tablet widths other than 768 for
  `UvmPhasingDiagram`; states the capture tool does not reach have AFTER heights only.
- **Outside the batch**: the `outline outline-2` through `cn()` defect in `ConstraintSolverHeatmapVisualizer.tsx` and
  `LogicStateDiagram.tsx` (16).

## Lead's rulings after the closing review (2026-12-21)

The closing review found no fault and 12 minor findings (numbered R1 to R12 in the closing stage section above). The lead looked at the centred deadlock graph (classic, 1440 dark) and the revealed phasing timeline at 390 and 360, then ruled:

- **R1 (edited or selected chip on a code screen, light theme): accepted.** The primary border clears 3:1 against the screen, and the fill, the brighter ink and the aria state also carry the mark. A primary tone made for the dark code screen is a token request, not a change for this batch.
- **R2 (MultiAgent inset debug ring): accepted.** The ring sits on a dark code screen in both themes, so it takes the code screen's ink. The local `--muted-foreground` override is confined to one aria-hidden span. Follow-up: a `fig-generic` tone for marks on a code screen, so no component redefines a global token.
- **R3, R4, R8, R9 (UvmPhasingDiagram narrow and wide drawings) and R7 (AxiDeadlockSimulator badge spacing): follow-ups, not blockers.** At 390 the tick labels are apart and every label reads; the run-together tick labels and the touching marks are at 360 only. They go to the follow-ups pass with these rulings: in the narrow drawing the tick step is the coarser one whenever two tick labels would be closer than 6 px; the response label and the end label never share a right edge; a label keeps 4 px clear of a line's glow; the wide drawing is as tall as its rows; badges keep 6 units between them.
- **R5 and R6: kit requests** (BlockDiagram `focusId` for a container part; a neutral CycleWaveform highlight tone).
- **R10, R11, R12: accepted** (evidence gaps with no defect seen; a one-pixel step in a glow seen only at four times enlargement).

## For the release

Changed files against `0d2a422a7` (`git diff --name-only 0d2a422a7783608ff53d3acfc566fb96ec3fe808..HEAD`): **85 files**
once this write-up is committed (the write-up adds no new path). 29 of them are this batch's own (the same 29 as before
the closing stage; `git diff --name-only d2bcb81f9..HEAD`, against the checkpoint 56 handoff this branch merged in
`4d88123dc`). The other 56 came in with that merge of `curriculum-quality-program` (checkpoint 56, batch 10's lesson
figures and gate changes, and the handoff) and are already live.

This batch's own files (29):

- Source (6):
  - `src/components/diagrams/UvmPhasingDiagram.tsx`
  - `src/components/visualizers/AxiChannelHandshakeVisualizer.tsx`
  - `src/components/visualizers/AxiDeadlockSimulator.tsx`
  - `src/components/visualizers/AxiMemoryMathVisualizer.tsx`
  - `src/components/visuals/MultiAgentCoordinationVisualizer.tsx`
  - `src/components/visuals/TelemetryEventBusVisualizer.tsx`
- Tests (2):
  - `tests/components/AxiMemoryMathVisualizer.test.tsx`
  - `tests/components/visuals/TelemetryEventBusVisualizer.test.tsx`
- Write-ups (8): `docs/planning/site-design-refresh-2026-11-10/cloud/batch-8.md`, `batch-8-status.md`, and
  `batch-8.parts/AxiChannelHandshakeVisualizer.md`, `batch-8.parts/AxiDeadlockSimulator.md`,
  `batch-8.parts/AxiMemoryMathVisualizer.md`, `batch-8.parts/MultiAgentCoordinationVisualizer.md`,
  `batch-8.parts/TelemetryEventBusVisualizer.md`, `batch-8.parts/UvmPhasingDiagram.md` (same folder).
- Gate bases (13), `docs/planning/site-design-refresh-2026-11-10/reports/`:
  - `A-UVM-6_Scoreboards_and_Reference_Models.0d2a422a7783.base.json`
  - `A-UVM-8_Multi_Agent_Topologies.0d2a422a7783.base.json`
  - `A-UVM-9_Reset_and_Error_Injection.0d2a422a7783.base.json`
  - `B-AMBA-2_Protocol_Intuition_and_Memory_Hooks.0d2a422a7783.base.json`
  - `B-AMBA-F3_Interview_Debug_Clinic.0d2a422a7783.base.json`
  - `B-AXI-1_AXI_Channel_Architecture.0d2a422a7783.base.json`
  - `B-AXI-2_AXI_Burst_Math.0d2a422a7783.base.json`
  - `B-AXI-5_AXI_Pitfalls_Interconnect_Deadlocks.0d2a422a7783.base.json`
  - `E-DBG-1_Advanced_UVM_Debug_Methodologies.0d2a422a7783.base.json`
  - `E-PYUVM-1_Python_Based_Verification.0d2a422a7783.base.json`
  - `E-UVM-ML-1_Multi_Language_Verification.0d2a422a7783.base.json`
  - `I-UVM-1C_UVM_Phasing.0d2a422a7783.base.json`
  - `I-UVM-1D_Reporting_and_Run_Control.0d2a422a7783.base.json`

Files from the checkpoint 56 merge (56, already live): 11 lesson MDX files (F2E, F3B, F3C, I-SV-1 polymorphism-pitfalls,
I-SV-2A, I-SV-3A, I-SV-4A, I-SV-9, I-UVM-2C, E-PSS-1, E-SOC-1); `docs/curriculum-quality/workflows/RESTART.md` and four
files under `docs/curriculum-quality/workflows/figure-workflows/` (`README.md`, `figures-close-lessons.js`,
`figures-close.js`, `figures-lessons.js`); `cloud/batch-10.md`, `cloud/batch-10-status.md` and 11 files under
`cloud/batch-10.parts/`; `figure-tracker.json` and `figure-tracker.md`; 18 files under `reports/` (11
`*.626921f0eb5c.base.json` gate bases and 7 lesson reports `.md`); `scripts/figure-gates.cjs`,
`scripts/figure-gates.exceptions.json`, `scripts/figure-gates/browser.cjs`, `pixels.cjs` and `source.cjs`;
`tests/lib/remark-heading-ids.test.ts` and `tests/scripts/figure-gates.test.ts`.

The figure tracker files were not regenerated by this batch (the lead does that at the release). No exception entry is
needed: all 19 embeds pass.

Proposed checkpoint message:

> Checkpoint 57: figures batch 8 (TelemetryEventBusVisualizer, UvmPhasingDiagram, AxiChannelHandshakeVisualizer,
> AxiDeadlockSimulator, MultiAgentCoordinationVisualizer, AxiMemoryMathVisualizer in the new figure look; 19 embeds in 13
> lessons, all 19 pass every required gate), independently reviewed by Claude (4 faults from two causes fixed and checked
> in Chromium and WebKit), closing stage on the lead's rulings V1 to V12 (AxiDeadlockSimulator G12 cleared, verdicts,
> legends, code-screen chips and rings; 12 minor findings left for the lead; cloud/batch-8.md)
