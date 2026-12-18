# Figures batch 9: four interactives in the new figure look

Branch `figures/batch-9`, cut from `curriculum-quality-program` at `ff51a686` (the Codex task 6 brief, after checkpoint
53). Base commit for every gate run: `ff51a6869521559c155978b386b2cc50b2cb9067`. The gate bases
(`reports/<lesson>.ff51a6869521.base.json`, 7 files, one per lesson) were captured before any edit and committed in
`86eb96ca2`, which changes no source file; every `--capture-base` run returned exit 0. One restyle commit and one
write-up commit per component, plus one review-fix commit (`ConfigDbExplorer`, `812647c25`). The write-ups are kept in
`batch-9.parts/<Component>.md`. State per component: `batch-9-status.md`.

**Deferred to a later run, not restyled here**: none. The four components that batch 7 deferred are all restyled here.

**Possible clash with Codex**: `CODEX-TASK-6-2026-12-18.md` (the last commit on the base) lists all four components of
this batch in its packages (`AxiIdOrderingVisualizer` in package G, the other three in later tables). The lead should
take them out of the Codex brief, or drop one of the two restyles, before either is released.

## Result

Four interactives are restyled. Each component job worked only on its own file:

| Component | Commits (write-up) | File | Embeds |
|---|---|---|---|
| `TemporalLogicExplorer` | `f4ae2b6e7` (`4f7e91a11`) | `src/components/curriculum/interactives/TemporalLogicExplorer.tsx` | 2 |
| `AxiIdOrderingVisualizer` | `98544a893` (`199859ffc`) | `src/components/visualizers/AxiIdOrderingVisualizer.tsx` | 2 |
| `ConfigDbExplorer` | `85de0dc74`, review fix `812647c25` (`b467540d7`, `abe27fdf3`, `812647c25`) | `src/components/curriculum/interactives/ConfigDbExplorer.tsx` | 2 |
| `MethodologyPhaseVisualizer` | `2a1d75689` (`876769a95`) | `src/components/visuals/MethodologyPhaseVisualizer.tsx` | 1 |

7 embeds in 7 lesson files: I-SV-4A `index.mdx` (`TemporalLogicExplorer@277`), I-SV-4B `index.mdx`
(`TemporalLogicExplorer@96`), I-UVM-2C `index.mdx` (`ConfigDbExplorer@296`), A-UVM-7 `index.mdx`
(`ConfigDbExplorer@210`), B-AXI-3 `index.mdx` (`AxiIdOrderingVisualizer@294`), B-AMBA-F3 `index.mdx`
(`AxiIdOrderingVisualizer@512`, `initialPreset="interconnect"`) and E-CUST-1 `index.mdx`
(`MethodologyPhaseVisualizer@479`). No lesson changed since the base. No test file changed. No kit file, gate file,
exceptions file, existing baseline, `TASKS.md` or tracker file was edited.

### Gate record (wrap job, 2026-12-18)

Every line is the last line of an unmodified run on the branch head `812647c25`,
`node scripts/figure-gates.cjs <lesson> --base ff51a6869521559c155978b386b2cc50b2cb9067 --url http://127.0.0.1:3210
--only '<id>'`, through `scripts/browser-slot.sh`, one at a time (logs in `test-results/design-previews/batch-9/final/`,
not committed). **7 of 7 embeds pass.** Every run exited 0; none timed out or was retried.

| Embed | Last line | Notes |
|---|---|---|
| `TemporalLogicExplorer@277` (I-SV-4A) | `PASS — every required gate passed` | G2 0 differences; G5 100 texts min 5.84:1, 52 marks min 4.26:1; G6 0; G7 0 new literal paints; G17 8 views 0 findings. 190 KIT NOTE lines, all kit `CycleWaveform` (S8): G5 hit rects and grid lines (`stroke-muted-foreground/25` about 1.45 to 1.61:1, `stroke-border/70` about 1.15 to 1.27:1), G15 trace cells 1.00:1 against an inactive sibling, and G15 on the focal result card (1.57:1 dark against an inactive sibling; it is told apart by its ring, body and shadow). |
| `TemporalLogicExplorer@96` (I-SV-4B) | `PASS — every required gate passed` | The same figures and the same 190 kit notes as @277. |
| `ConfigDbExplorer@296` (I-UVM-2C) | `PASS — every required gate passed` | G2 0; G5 288 texts min 4.78:1, 132 marks min 3.39:1; G6 0; G7 0 new; G17 16 views 0 findings. REVIEW G14 "No drawing isolated in the default state or after the first reveal", 1440 dark and light (S1). |
| `ConfigDbExplorer@210` (A-UVM-7) | `PASS — every required gate passed` | The same figures and REVIEW notes as @296. |
| `AxiIdOrderingVisualizer@294` (B-AXI-3) | `PASS — every required gate passed` | G2 0; G5 152 texts min 5.58:1, 116 marks min 5.61:1; G6 0; G7 0 new; G11 to G17 0 findings. 62 KIT NOTE lines on the kit `CycleWaveform`: G5 row rules and edge guides (1.10 to 1.63:1), G6 bus values and edge numbers at 390 (10 and 10.5 px). |
| `AxiIdOrderingVisualizer@512` (B-AMBA-F3) | `PASS — every required gate passed` | G2 0; G5 232 texts min 5.59:1, 136 marks min 5.59:1; G6 0; G7 0 new; G17 16 views 0 findings. The same 62 kind of kit notes as @294. |
| `MethodologyPhaseVisualizer@479` (E-CUST-1) | `PASS — every required gate passed` | G2 0; G5 104 texts min 6.86:1, 168 marks min 4.78:1; G6 0; G7 0 new; G17 8 views 0 findings. REVIEW G14 "No drawing isolated…", 1440 dark and light (S1). |

Before the runs memory free was 62 to 63%, swap used 3.7 GB, disk free 41 GB, load average about 6.

### Checks at the end of the job

- `npx tsc --noEmit -p .`: rc 0, no output.
- `eslint --max-warnings 0` on the four changed `.tsx` files: rc 0.
- `NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1` on
  `tests/components/TemporalLogicExplorer.test.tsx`, `tests/components/AxiIdOrderingVisualizer.test.tsx`,
  `tests/components/ConfigDbExplorer.test.tsx`, `tests/components/visuals/MethodologyPhaseVisualizer.test.tsx`,
  `tests/components/InteractiveSlot.test.tsx`, `tests/amba-curriculum-content.spec.ts` (a Vitest file) and
  `tests/components/a11y-phase0.test.tsx`: 7 files, 74 of 74 tests pass. No expectation changed.

### Heights

Every default state is on its reserved height (`lazy-mdx-interactives.ts`) at 390 and 1440 in both themes, and every
operated state the capture tool reached has the same height as its BEFORE capture: `TemporalLogicExplorer` 64 of 64,
`AxiIdOrderingVisualizer` 56 of 56, `ConfigDbExplorer` 56 of 56 on @296 (the @210 and @296 1440-light gaps are compared
with the matching @296 or dark BEFORE), `MethodologyPhaseVisualizer` 24 of 24. **No state grew.** The revealed states the
capture tool does not reach (it spends its state budget on tabs and selects and never locks a prediction in on
`ConfigDbExplorer`) have AFTER heights only, from scratch Playwright scripts; they rest on the restyles adding no padding,
border width or margin (rings are inset or overlays). Details in each section. Tablet widths were not measured.

## How the evidence was taken

- Every browser job (captures, gate runs, scratch Playwright scripts) went through `scripts/browser-slot.sh`, one at a
  time per job, against the worktree's dev server on port 3210. No job had to wait on memory, swap or disk.
- BEFORE captures were taken by the setup job with `figure-capture --states all` at 390 and 1440 in both themes. Two of
  them are incomplete: `ConfigDbExplorer@296` lost states s11 to s14 at 1440 light (900 s timeout), and
  `ConfigDbExplorer@210` has no 1440 captures (two timeouts; about 12.5 minutes per width and theme on A-UVM-7). The
  setup took about 95 minutes against a 40-minute budget, mostly on those captures.
- AFTER captures were taken by each component job the same way, with compare sheets, plus `extra/` or `revealed/`
  scratch-script states for what the capture tool does not reach. Captures are not committed; after the wrap only the
  AFTER contact sheets are kept under `test-results/design-previews/batch-9/<Component>/after/`.
- The scratch-script shots taller than the window have the site's sticky header painted over a band of the figure (the
  screenshot method, not the component); those bands were not reviewable from the images (review finding 9).
- The words-and-behaviour proof is a jsdom walk per component: the base file (`git show ff51a686:...`) and the new file
  side by side, the same action on both, comparing all text, every attribute but `class`, `style` and `data-fig-*`
  (React ids normalised), input values, checked, disabled and open state after every action, with a planted change in
  the base copy caught. Totals: `TemporalLogicExplorer` 1,765 states, `AxiIdOrderingVisualizer` 4,356 (three
  configurations), `ConfigDbExplorer` 1,308 steps (re-run after its last pre-review edit), `MethodologyPhaseVisualizer`
  2,496: 0 differences in each. The scripts are scratch files, not committed. The `ConfigDbExplorer` review fix
  (`812647c25`, one wrapper `div` that moves `space-y-2` off the ring's parent) was not walked again; its diff adds a
  plain `div` and re-indents, and changes no text, attribute or handler (the checker read the diff).
- An independent review looked at the rendered pages and the diff through three lenses (art, robust, code) after the
  component jobs; a fix job took the one fault; a checker measured the result on the page (see "Independent review").

## Rules applied to all

- No word, `aria-*` value, role, title, test id, form value or behaviour changes in any state (proof above).
- The default state keeps its outer height; no operated state grew.
- Every `VisualFrame` gets `fig-panel`. Containers and trays are recessed opaque wells; parts are glass objects. The
  focal part takes its hue at full strength (or a neutral opaque card where it has no state hue), is raised, and carries
  a focal outline that takes no layout; other parts rest at 40% (S3).
- One focal part at a time, taken from the lesson's words; it moves on the reveal.
- The focal outline is on a plain wrapper, never on a `<button>` or a `<figure>` (S4). Three components use a 2 px
  foreground ring (`ring-2 ring-foreground` with an offset in `TemporalLogicExplorer`; a 1 px `border-fig-generic` rim
  plus a 2 px inset foreground ring in `AxiIdOrderingVisualizer` and `MethodologyPhaseVisualizer`, the rim so that G17
  can measure it). `ConfigDbExplorer` uses a 2.5 px `border-fig-generic` overlay span (review findings 2 and 17).
- Colour only through the figure tokens and the protected role and state hues; no literal palette class is left in the
  four files (G7 0 new literal paints on every embed). Info blue is not a figure state: neutral endings (PENDING,
  DISABLED, "matches, loses", "runs, but calls nothing") are neutral (S10).
- Code, logs and traces stay the dark code screen in both themes (S5). The one exception kept from the base is the
  `UVM_FATAL` line in `MethodologyPhaseVisualizer`, which was a rose panel before and stays one.
- A well, tray or card on the amber prediction card is opaque (S7); trays are recessed with a `border-border` hairline
  (S12).
- Controls (S2, S14): action buttons keep the filled `bg-primary` look and `min-h-10`; secondary and outline buttons
  keep the site's looks; a selected choice card `border-primary bg-primary/10`. Class constants stay plain strings (S9).
- Kit parts keep their own look (S8); what is seen in the old look is listed as kit requests.

## Decisions a reviewer may want to overturn

- **Focal parts chosen**: the selected operator's result card after the reveal (`TemporalLogicExplorer`; before it the
  kit waveform's predicted attempt); the checker's list "Transfers sent so far" after the reveal on @294 and the
  ID-extension table on @512 (`AxiIdOrderingVisualizer`); the `get()` call before the reveal and the returned entry (or
  the nearest miss) after it (`ConfigDbExplorer`); the schedule that received `load_fw`, or the `UVM_FATAL` line when
  `add()` fails (`MethodologyPhaseVisualizer`).
- **A state condition changed**: `MethodologyPhaseVisualizer` outlines the target schedule only when `add()` succeeds
  (`highlight={result.ok && target === ...}`); on the base the target kept its cyan border in the `PH_BAD_ADD` case.
  Classes and `data-fig-focus` only; no word or attribute (review findings 10 and 23).
- **Hues changed meaning**: `MethodologyPhaseVisualizer` custom phase chip and parallel-branch outline amber (testbench)
  where they were violet (design) (finding 5); `ConfigDbExplorer` `get()` call cyan (active), `set()` rows neutral;
  `TemporalLogicExplorer` PENDING (was amber) and DISABLED (was sky) neutral; `AxiIdOrderingVisualizer` transaction
  chips neutral.
- **Filled primary button on the code screen**: `MethodologyPhaseVisualizer`'s `exec_task` toggle is now `bg-primary`
  (S2, S14, as in `UVMTreeExplorer`), the brightest object in its default state (finding 3).
- **Two focal-ring looks in the batch**: the foreground ring in three files, `border-fig-generic` in `ConfigDbExplorer`
  (findings 2, 17).
- **Margin overrides to hold the height**: `AxiIdOrderingVisualizer` cancels the focal card's padding with negative
  margins (`!mt-2.5 !-mb-1.5` on the stage, `-mx-2 -mb-1.5` in the tray), so the focal block sits closer to its
  neighbours than other blocks (findings 7, 20).
- **"+ Add set()" stays a secondary button** in `ConfigDbExplorer` (S14 asks for filled action buttons; it is a minor
  editor action beside icon buttons and would compete with Lock in prediction).

## Components

One section per component, built from `batch-9.parts/<Component>.md` (kept). Each section is the component job's own
account; the wrap job only shifted the heading levels.

## TemporalLogicExplorer

File: `src/components/curriculum/interactives/TemporalLogicExplorer.tsx`. Base commit for every gate run:
`ff51a6869521559c155978b386b2cc50b2cb9067`. Restyle commit: `f4ae2b6e7`.

### Idea and focal part

The two embeds use the same component with no props, so they have the same configuration.

- **I-SV-4A SVA Fundamentals (`TemporalLogicExplorer@277`).** Idea: one trace, one attempt (A1), and three implication
  operators that report different results for it. The lesson asks "which of `req |-> gnt`, `req |=> gnt` and
  `req |-> ##[1:2] gnt` passes?", then says "compare the three operators". Focal part: the result card of the
  selected operator in the comparison list ("Every operator in this family, attempt A1").
- **I-SV-4B Advanced Temporal Logic (`TemporalLogicExplorer@96`).** Idea: the same comparison for the Repetition
  family (`[*2]`, `[->2]`, `[=2]`): "write down for each of the three operators whether the attempt at edge 1
  passes or fails, and at which edge." Focal part: the same, the selected operator's result card.

Before the reveal the focal part is the predicted attempt A{k} on the trace, which the kit `CycleWaveform` draws
(highlight band and the "?" marker). The component adds nothing there.

### What changed in the look

- The frame is a figure panel (`className="fig-panel"` on `VisualFrame`): the tier field behind the figure.
- Result cards (the comparison list): no literal palette colours left (`emerald-500`, `rose-500`, `amber-500`,
  `sky-500`, `slate-400`, `ring-cyan-500` are gone). Each card is opaque (`bg-card` under its tint), because it sits
  on the amber prediction card (S7).
  - PASS is emerald (ok), FAIL is rose (error): the body gradient in the state's `-body` hue, at 40% for a card at
    rest, with the lit rim and the offset-3 shadow.
  - VACUOUS, PENDING and DISABLED are neutral glass (S10), with the secondary neutral outline; VACUOUS keeps its
    dashed outline. PENDING was amber and DISABLED was sky.
  - The selected operator's card (the focal part) takes its state hue at full strength, the offset-7 shadow, a
    glow in its state hue (none for the neutral states), and a `ring-2 ring-foreground` ring with a 2 px offset in
    the card colour (S11). It carries `data-fig-focus="selected-operator-result"` on the `<li>` (S4). The ring
    takes no layout.
  - Card text is the foreground; the glyph (✓ / ✕) on the coloured body stays the foreground (S15).
- The "how it matched" step list: the ✓ glyph takes the ok text hue and the ✕ glyph the error text hue; … and →
  stay muted. Nothing else in the list changed.
- Unchanged: the dark code screen (`bg-code-surface`) of the assertion line (S5), the kit parts (SegmentedControl,
  CycleWaveform, PredictionPrompt, VisualFrame), all buttons.

### Proof that words and behaviour are unchanged

jsdom (Vitest), base file from `ff51a6869` in a scratch copy, rendered beside the new file; at every step every
`aria-*` value, role, title, test id, id (useId values normalised), name, type, tabindex, disabled, hidden/open,
input value and checked state, and all text compared. 10 seeded walks of 150 actions (clicks, Enter, ArrowRight on
every button, radio, input and summary in the component) plus a scripted walk through all 3 families, every
operator, every prediction option locked in, and Reveal without predicting: **1,765 states (255 scripted),
0 differences**. The check catches a change: with one word altered in the revealed heading of a copy, it reported
96 differences. Scripts were scratch files, removed, not committed.

### Heights (outer height of the frame, CSS px)

From the capture tool (`--states all --max-states 14`, same 8 states as BEFORE: default, open assumptions, pick
family, pick operator, pick option, lock in, pick in the timing check, reveal without predicting). Both embeds,
both themes; before = after in all 64 captures.

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 1810 | 1810 | 1230 | 1230 |
| assumptions open / family / operator / option picked | 2026 | 2026 | 1334 | 1334 |
| lock in prediction (revealed) | 2544 | 2544 | 1578 | 1578 |
| timing-check option picked | 2544 | 2544 | 1578 | 1578 |
| reveal without predicting | 2568 | 2568 | 1614 | 1614 |

Default matches the reserved heights (mobileHeight 1810, height 1230). No state grew.
Extra AFTER states from a scratch Playwright script (4B route, no BEFORE pair; layout is unchanged since only
paint and a no-layout ring were added): Repetition family with `ack[=2]` revealed 2723 (390) / 1626 (1440);
Conditions over time revealed 2593 / 1575.

### Evidence

- `test-results/design-previews/batch-9/TemporalLogicExplorer/after/TemporalLogicExplorer-277/` and
  `.../TemporalLogicExplorer-96/`: 32 captures each, 0 errors, sheets and before|after compare sheets.
- `test-results/design-previews/batch-9/TemporalLogicExplorer/after/extra/`: Repetition and Conditions reveals at
  390 and 1440, both themes (the site's sticky header covers part of the 1440 shots; that is the scratch capture,
  not the component).
- Looked at: @277 1440 dark and light after lock-in, @96 390 light after reveal without predicting, Repetition
  reveal 1440 dark, Conditions reveal 1440 light.

### Gate results (each from an unmodified run after the last edit)

- `TemporalLogicExplorer@277` (I-SV-4A): **PASS**. G2 0 differences; G5 100 texts (min 5.84:1), 52 marks
  (min 4.26:1); G6 0 phone samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings.
- `TemporalLogicExplorer@96` (I-SV-4B): **PASS**, same figures.
- Both runs print KIT NOTE G15 lines (not failures): the kit trace cells ("req at edge 1: 1. Toggle." and the like,
  1.00:1 against an inactive sibling) and the focal result card ("req |-> gnt ✕ FAIL at edge 1 ...", 1.57:1 dark,
  1.20:1 light against an inactive sibling). The cells are the kit CycleWaveform (S8). The card note measures the
  focal card's fill against its siblings; it is told apart by its ring, full-strength body and raised shadow.

### Decisions a reviewer may overturn

- PENDING (was amber) and DISABLED (was sky) result cards are neutral glass under S10. The kit waveform still draws
  its own pending marker in its own tone; the card and the marker no longer share a hue.
- The focal ring has a 2 px card-coloured offset so it reads apart from the card's own state border.
- The step list stays plain text on the prediction card (no well), because a well's padding would add height to
  the revealed state; only its ✓ / ✕ glyphs took the ok and error text hues.

### Unresolved

- The VACUOUS, PENDING and DISABLED cards were not seen on the page: none of the captured states reveals one. They
  use the same classes as the neutral readouts of earlier batches.
- No focal outline in the default state: the focal part there (the predicted attempt) is drawn by the kit
  `CycleWaveform` (S1, S8).
- Kit requests: none new from this component; the G15 kit notes above are on the kit trace cells.


## AxiIdOrderingVisualizer

File: `src/components/visualizers/AxiIdOrderingVisualizer.tsx`. Base commit for every gate run:
`ff51a6869521559c155978b386b2cc50b2cb9067`. Restyle commit: `98544a893`.

### Idea and focal part

- **B-AXI-3 AXI Ordering and IDs (`AxiIdOrderingVisualizer@294`, no props, opens on "Reads, same ID").** Idea: for
  each situation the ID decides which response or data orders are legal. The lesson says "choose the order ... then
  play the slave ... and watch the checker mark each transfer: a check mark is legal, a cross is a broken rule".
  Focal part: the checker's record, the list "Transfers sent so far" (for read after write, the list "Read results
  checked"). It sits inside the prediction card, so it exists only after the reveal; in the default state the focal
  part is the kit `PredictionPrompt` and the component adds no outline there.
- **B-AMBA-F3 Interview Debug Clinic (`AxiIdOrderingVisualizer@512`, `initialPreset="interconnect"`).** Idea: two
  masters use the same ARID, and the interconnect's extra master bit makes the IDs differ at the slave. The lesson
  says "use the extended IDs the slave sees to decide which read-data orders are legal at the slave". Focal part:
  the ID-extension table ("ARID at slave"), in the default state and after the reveal. In the two-master situation
  the transfer list is not lit, so there is one focal part at a time.

### What changed in the look

- The frame is a figure panel (`className="fig-panel"` on `VisualFrame`): the tier field behind the figure.
- Transaction chips (issue order): neutral glass at rest (quiet gradient, `border-fig-generic`, lit rim, offset-3
  shadow). They were `bg-background/50` with a faded border.
- The play area ("Play the slave ...") is a recessed, opaque tray (`bg-card` under the well tint, inset shadow,
  `border-border`) because it sits on the amber prediction card (S7, S12).
- The focal part is an opaque raised card (offset-7 shadow) with a 1 px `border-fig-generic` rim and a 2 px
  foreground ring drawn inside it (`ring-inset`, S4, S11). No layout change: in the tray the list takes the tray's
  own padding (`-mx-2`, and top and bottom margins that cancel its 5 px padding plus 1 px rim); the table on the
  stage takes `!mt-2.5 !-mb-1.5` against the frame's `space-y-4` (16 px), so the frame keeps its height. The 1 px
  rim is there so the gate can measure the focal outline: with the ring alone G17 printed "revealed focal part has
  no measurable outline" (a kit note, not a failure) on the first run.
- Verdicts: the last-transfer line and the list rows used literal `emerald-700/300` and `rose-700/300`; now
  `text-fig-emerald-text` for legal and `text-fig-rose-text` for a broken rule. The ✓ / ✕ glyph in each row takes
  that hue; the text of a legal row stays the foreground.
- Unchanged: every button (the site's outline buttons; the selected "R1 returns ..." choice keeps
  `border-primary bg-primary/10`, S14), the kit parts (VisualFrame, SegmentedControl, PredictionPrompt,
  CycleWaveform), every word, attribute and behaviour.

### Proof that words and behaviour are unchanged

jsdom (Vitest), base file from `ff51a6869` in a scratch copy, rendered beside the new file; at every step every
`aria-*` value, role, title, test id, id (React ids normalised), name, type, tabindex, disabled, hidden, open, value,
input value and checked state, and all text compared. Three configurations (no props, `initialPreset="interconnect"`,
and `initialPreset="read-after-write"`), 12 seeded walks of 120 clicks each over every button, input and summary of
the component: **4,356 states, 0 differences**; 989 of them with the checker list revealed, all 6 situations
reached. The check catches a change: with "Illegal. " changed to "Illegal! " in a copy, it reported 264
differences. The scripts were scratch files, removed, not committed.

### Heights (outer height of the component, CSS px)

From the capture tool (`--states all --max-states 14`, the same 7 states as BEFORE: default, open assumptions,
pick "Reads, same ID", pick an option, lock in, Send A, Send B). Both embeds, both themes, 390 and 1440:
**before = after in all 56 captures.**

| Embed | State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- | --- |
| @294 | default | 851 | 851 | 589 | 589 |
| @294 | assumptions open / pick / option | 1235 | 1235 | 781 | 781 |
| @294 | lock in (revealed) | 2033 | 2033 | 1355 | 1355 |
| @294 | Send A / Send B | 2117 / 2181 | 2117 / 2181 | 1399 / 1423 | 1399 / 1423 |
| @512 | default | 1089 | 1089 | 723 | 723 |
| @512 | assumptions open | 1473 | 1473 | 915 | 915 |
| @512 | later states (it switches to "Reads, same ID") | as @294 | as @294 | as @294 | as @294 |

Default matches the reserved heights (height 589, mobileHeight 851; interconnect variant 723 and 1089). No state
grew. Extra AFTER states from a scratch Playwright script (no BEFORE pair, since the base file cannot be served
beside the new one; layout is held by the cancelling margins above): two masters revealed then "Send M1:B" 1839
(390) / 1269 (1440); read after write revealed then "R1 returns 0x42" 2149 / 1528; then "R2 returns 0x00" 2189 /
1528. A first version of the table without the important margins measured 12 px taller in the @512 default; that
was fixed before the final captures.

### Evidence

- `test-results/design-previews/batch-9/AxiIdOrderingVisualizer/after/AxiIdOrderingVisualizer-294/` and
  `.../AxiIdOrderingVisualizer-512/`: 28 captures each, 0 errors, sheets and before|after compare sheets.
- `test-results/design-previews/batch-9/AxiIdOrderingVisualizer/after/extra/`: the two-master and read-after-write
  revealed states, 390 and 1440, both themes (the site's sticky header covers part of some shots; that is the
  scratch capture, not the component).
- Looked at: @512 default sheet and light compare sheet, @294 1440 light Send B, @294 390 dark Send B, two masters
  revealed 390 dark, read after write 1440 light and 390 dark.

### Gate results (each from an unmodified run after the last edit)

- `AxiIdOrderingVisualizer@294` (B-AXI-3): **PASS**. G2 0 differences; G5 152 texts (min 5.58:1), 116 marks
  (min 5.61:1); G6 0 phone samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings.
- `AxiIdOrderingVisualizer@512` (B-AMBA-F3): **PASS**. G2 0 differences; G5 232 texts (min 5.59:1), 136 marks
  (min 5.59:1); G6 0; G7 0; G11 to G17 0 findings.
- Both runs print KIT NOTE lines (not failures), all on the kit `CycleWaveform` (S8): G5 for its row rules
  (`stroke-border/70`, 1.10 to 1.22:1) and edge guides (`stroke-muted-foreground/25`, about 1.45:1), and G6 for its
  bus values and edge numbers at 390 (10 and 10.5 px).

### Decisions a reviewer may overturn

- Focal part of @294 is the checker's list (from "watch the checker mark each transfer"), not the last-transfer
  sentence above the tray: that sentence has no padding of its own, and giving it an outline would have changed its
  line breaks and the height.
- In the two-master situation (also reachable in @294) the table is the focal part and the transfer list is not lit.
- The focal outline is a 1 px secondary-neutral rim plus a 2 px inset foreground ring, rather than an outer ring with
  an offset: the outer ring reached 6 px past the column (S13) and touched the list text.
- Send, Undo and Clear keep the site's outline buttons (S2); they are not turned into filled primary buttons.

### Unresolved

- The kit `CycleWaveform` shows its old-look marks noted above, and at 390 its drawing scrolls inside its frame with
  the last columns behind the edge, as before (S17). The read-after-write wave's "B" marker is the kit's info blue.
  Kit requests, not changed here.
- The ID-extension table's caption wraps after "{master" at every width, because the caption takes the table's
  300 px minimum width. This was so before and is not changed (it is a word layout, not paint).
- No BEFORE capture exists for the two-master and read-after-write revealed states, so their heights are argued from
  the cancelling margins rather than measured against the base.


## ConfigDbExplorer

Commit `85de0dc74`. File: `src/components/curriculum/interactives/ConfigDbExplorer.tsx` (only this file). Base commit
for every gate run: `ff51a6869521559c155978b386b2cc50b2cb9067`. Its kit parts (`VisualFrame`, `SegmentedControl`,
`HintLadder`, `PredictionPrompt`, `CodeTrace`) keep their own look. No test, lesson, kit, gate, exceptions or baseline
file was edited.

### Idea and focal part per embed

Both embeds are `<ConfigDbExplorer />` with no props, so the component has one configuration.

- **I-UVM-2C `index.mdx` @296.** The words before it: the explorer lists the `set()` and `get()` calls in execution
  order; "Before you click Reveal, predict the value the `get()` returns and which rule decides it". The debrief names,
  for each scenario, which `set()` wins and why. Idea: several `set()` calls compete for one `get()`, and the lookup
  returns one database entry (or none). Focal part: before the reveal, the `get()` call being predicted
  (`data-fig-focus="get-call"`); after the reveal, the database entry the `get()` returned
  (`data-fig-focus="returned-entry"`).
- **A-UVM-7 `index.mdx` @210.** The words: choose "Debug: type mismatch" and predict why `get()` misses although field
  name and path match; the debrief: "the database matches on the exact type". Idea: the same lookup, here missing on the
  type alone. Focal part: before the reveal, the `get()` call; after the reveal no entry is returned, so the focal part
  is the nearest miss, the first entry the lookup considered (`data-fig-focus="nearest-miss"`), whose rose
  "✕ type ..." chip names the cause.
- With an empty database at the moment of `get()` the `get()` call stays the focal part after the reveal. One focal
  declaration in every state (checked in the reveal captures: `get-call`, `returned-entry` or `nearest-miss`).

### What changed in the look

- **Panel.** `VisualFrame` takes `fig-panel`. No size change.
- **Focal ring.** An empty `aria-hidden` span with `data-fig-focus`, `absolute inset-0` on the part's own border
  (2.5 px `border-fig-generic`, soft shadow and glow), so it takes no layout, reaches past no column (S13) and is not on
  a button or `<figure>` (S4). In the `get()` row it is the last child, so the row's `space-y-2` margins do not move
  (a first-child ring added 8 px in round 1; fixed).
- **`get()` row.** Was sky (info, not a figure hue, S10). Now the active call, cyan: the cyan body gradient at full
  strength and raised while it is the focal part; after the reveal the body rests at 40% and the rim keeps full
  `border-fig-cyan` (at `/70` the rim measured 2.65:1 in light in the gate; full strength clears it). Its `get` chip:
  `bg-fig-cyan-fill text-fig-cyan-text`.
- **`set()` rows.** Were `bg-background/60` (see-through). Now opaque neutral glass at rest (`bg-card`, quiet gradient,
  lit rim, soft shadow, `border-border`): a `set()` call has no protected meaning. Chip text set to the foreground.
- **Database entries** (on the amber prediction card, so all opaque, S7). Returned: emerald (ok) object, full strength,
  raised, with the focal ring; "★ Returned" in `text-fig-emerald-text`. "Matches, loses": was amber (testbench/Z, no
  such meaning), now a neutral readout with foreground text. Not matching: was transparent at 80% opacity, now a
  recessed opaque well with muted text, except the nearest miss when nothing is returned, which is a readout under the
  ring.
- **Match marks.** ✓ chips `border-fig-emerald bg-fig-emerald-fill text-fig-emerald-text`; ✕ chips the rose
  equivalents, so the field, type or scope that causes a miss carries the error hue (S15). Glyphs and words kept.
- **Trace disclosure.** A recessed opaque well (was transparent); the log inside stays the dark code screen (S5).
- **Reach tree.** Opaque neutral readout at rest. Found chip: emerald fill and text. "— get returns 0": dashed
  `border-fig-slate` (logic 0), was literal `slate-400`.
- **Kept.** All buttons (`↑ ↓ ✕`, "+ Add set()") keep their secondary look, class constant and size (S2, S9); the
  inputs and selects keep theirs. All 21 literal palette classes (sky, emerald, rose, amber, slate) removed, none added.
- No word, aria value, role, title, test id, form value, border width, padding or element order changed. Added
  elements: the `FocalRing` span (one at a time). The `get()` row and each entry `li` took `relative`.

### Proof (words and behaviour)

In jsdom (scratch, not committed): the base file (`git show ff51a686:src/components/curriculum/interactives/ConfigDbExplorer.tsx`
into the git-ignored `test-results/proof-configdb/`) and the new file rendered side by side. Compared after every
action: every element's own text, every attribute except `class`, `style` and `data-fig-*` (React `useId` values
mapped in order of first appearance), input value, checked and disabled state, and the whole text. The `FocalRing`
span is skipped (the check fails if it ever holds text or children or is not `aria-hidden`).

- Eight seeded walks of 150 actions over every enabled control (scenario radios, prediction options, lock in, reveal,
  hints, the trace and assumptions disclosures, every select with a random option, every text field with a value from a
  list of field names, scopes and values, the move, remove and add buttons): **1,200 steps, 515 distinct states,
  43 steps in a revealed state, 0 differences.**
- A scripted walk: each of the 8 scenarios, each prediction option locked in, the trace opened, then reveal without
  predicting and the hint: **108 steps, 0 differences.**
- The check catches a change: with one character added to the base tree's snapshot at step 5, all 8 walks reported it.
- Run again after the last edit: same counts, 0 differences.

Unit tests `tests/components/ConfigDbExplorer.test.tsx`, `tests/components/InteractiveSlot.test.tsx` and
`tests/components/a11y-phase0.test.tsx`: 46 of 46 pass, unchanged. `eslint --max-warnings 0` on the file: clean.
`npx tsc --noEmit -p .`: 0 errors (run twice: the first run reported only my scratch proof test, which I then moved
out of the tree).

### Heights

Reserved: height and midHeight 1404, tabletHeight 1551, mobileHeight 2293. Measured with `scripts/figure-capture.cjs`
(`--states all --max-states 14`, 390 and 1440, both themes) against the BEFORE captures.

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 2293 | 2293 | 1404 | 1404 |
| "Assumptions and limits" open | 2593 | 2593 | 1576 | 1576 |
| "Test vs env (build)" | 2593 | 2593 | 1576 | 1576 |
| tb_top (cntxt null) chosen | 2547 | 2547 | 1576 | 1576 |
| uvm_test_top (this) | 2593 | 2593 | 1576 | 1576 |
| env (this) / agt0 (this) / build_phase / int | 2545 | 2545 | 1622 | 1622 |
| run_phase | 2617 | 2617 | 1622 | 1622 |
| bit [31:0] / apb_config | 2569 | 2569 | 1622 | 1622 |
| uvm_active_passive_enum | 2585 | 2585 | 1638 | 1638 |
| virtual apb_if / virtual apb_if.drv_mp | 2585 | 2585 | 1622 | 1622 |

@296: 56 of 56 captures that have a BEFORE are equal to the pixel, both themes (the four 1440 light states with no
BEFORE equal their 1440 dark BEFORE). @210: every capture equal to its BEFORE where one exists (390) and to the @296
BEFORE of the same state at 1440. Round 1 was 8 px taller everywhere (ring as first child of a `space-y` row, and two
chip borders I had added): fixed, recaptured.

Revealed states (scratch Playwright, after only; the capture tool's states never lock in a prediction): Test vs env
locked in on "= 20" 3189 / 2030; Debug: type mismatch locked in with the trace open 2658 / 1779; Set after get revealed
2921 / 1884; How far does * reach? revealed 2569 / 1565 (390 / 1440, both themes equal). No class that sets a size
changed; no operated state grew.

### Gate result per embed

From unmodified runs after the last edit:

- **ConfigDbExplorer@296:** PASS, every required gate (G2, G5 min marks 3.39:1, G6, G7, G11 to G17). G14 REVIEW
  notes "No drawing isolated in the default state or after the first reveal" (1440 dark and light), accepted under S1.
- **ConfigDbExplorer@210:** PASS, same gates and the same two G14 REVIEW notes.
- Before the last edit G5 failed on both embeds: the resting `get()` rim at `border-fig-cyan/70` measured 2.65:1 in
  light. That was my restyle; fixed by keeping the full cyan rim.

### Evidence

`test-results/design-previews/batch-9/ConfigDbExplorer/after/` (not committed): `ConfigDbExplorer-296/` and
`ConfigDbExplorer-210/` (all states, sheets and before|after compare sheets) and `revealed/` (the revealed states,
`heights.json`). Looked at: the @296 dark compare sheet (round 1), 1440 light default, 390 dark Test vs env locked in
(lower half), 1440 light type mismatch locked in with the trace, 1440 dark How far does * reach? revealed (lower half),
and the gate's 1440 light revealed image after the last edit. The `after/` captures were taken with the `/70` cyan rim;
the last edit changed only that rim's alpha (seen in the gate image). The revealed images of a visual taller than the
window show the site's sticky header painted over part of it: the screenshot method, not the component.

### Decisions a reviewer may overturn

- The `get()` call is cyan (active), not amber (testbench), although a testbench component makes it; cyan marks it as
  the call under question, and every part being testbench would leave amber meaning nothing here. `set()` rows are
  neutral for the same reason.
- When `get()` returns 0, the focal part is the nearest miss (the first entry in the list's own order), not the whole
  list. With an empty database the `get()` call stays focal.
- In "How far does * reach?" the reach tree arguably carries the point; the focal part stays the returned entry, so the
  focal rule is the same in every scenario. The reach tree's emerald chips are chips, not raised objects.
- "+ Add set()" keeps the secondary button look, not the filled `bg-primary` action look (S14): it is a minor editor
  action beside the icon buttons, and the primary look would compete with Lock in prediction. Its class constant is
  shared with the icon buttons and read by the a11y test.

### Kit requests

- `PredictionPrompt`: "Lock in prediction" is `bg-amber-500 ... text-slate-950` (literal palette, seen in the reveal
  script's locator log).
- `CodeTrace`: its active line is a cyan band on the code screen; kept as is.

### Unresolved

- The `after/` capture folders predate the final rim alpha edit (no size change); no third capture round was run.
- BEFORE captures for @210 at 1440 and for @296 1440 light s11 to s14 were never taken; those rows are compared with
  the matching @296 or dark BEFORE instead.

### Review fixes

- **Fault (art): the get() card's focal ring sat 8 px below the card's top edge** in the default state of both embeds.
  Cause: `FocalRing` (`absolute inset-0`) was the last child of the row's `space-y-2`, so space-y gave the ring itself
  `margin-top: 0.5rem`, which moves an absolutely placed inset-0 box down. Fix: the row's two parts (the call line and
  the field grid) now sit in their own `space-y-2` wrapper, and the ring is a sibling of that wrapper, so no margin
  reaches it. Nothing else changed: same words, controls, classes on the parts, and the same outer height (the 1440 dark
  and 390 light default images are 2810 and 4588 device px tall before and after). The entry cards' rings were already
  outside a space-y parent and are unchanged.
- Looked at: fresh default captures of @296 and @210 at 390 and 1440 in both themes (`fix/` beside `after/`). The ring
  now lies on the cyan border on all four sides, and the `if (!uvm_config_db` line no longer touches it.
- Checks: `tests/components/ConfigDbExplorer.test.tsx` and `tests/components/a11y-phase0.test.tsx` pass (19 tests),
  eslint clean, tsc clean. Gate with `--only` against `ff51a6869521559c155978b386b2cc50b2cb9067`: @296 PASS and @210 PASS
  (G2, G5 min marks 3.39:1, G6, G7, G11 to G17), each with the two accepted G14 REVIEW notes ("No drawing isolated").


## MethodologyPhaseVisualizer

File: `src/components/visuals/MethodologyPhaseVisualizer.tsx`. Base commit for every gate run:
`ff51a6869521559c155978b386b2cc50b2cb9067`. Restyle commit: `2a1d75689`. Unit tests unchanged
(`tests/components/visuals/MethodologyPhaseVisualizer.test.tsx`).

### Idea and focal part

- **E-CUST-1 UVM Methodology Customization (`MethodologyPhaseVisualizer@479`, no props).** Idea: whether a custom
  phase runs, and where, depends on the container `add()` is called on, an anchor that lives in that container, and
  an `exec_task` override. The lesson asks the reader to predict, for each setting, one of four outcomes ("it fails
  with `PH_BAD_ADD`; it runs in its own slot; it runs in a parallel branch; it runs but calls nothing"). Focal part:
  the place the answer is read after the reveal. When `add()` succeeds that is the schedule that received `load_fw`
  (the common domain or `uvm_sched`); when it fails it is the `UVM_FATAL [PH_BAD_ADD]` line, and both schedules
  rest. One focal part at a time. In the default state the reveal does not exist yet, so the component adds no focal
  outline (the kit `PredictionPrompt` and `CodeTrace` keep their own look).

### What changed in the look

- The frame is a figure panel (`className="fig-panel"` on `VisualFrame`): the tier field behind the figure.
- Built-in phase chips: neutral glass at rest (quiet gradient, `border-fig-generic`, lit rim, offset-3 shadow). They
  were `bg-card` with a faded border.
- The custom phase chip (`✚ load_fw`): amber (testbench) at full strength over the opaque card, `border-fig-amber`,
  foreground text, offset-4 shadow. It was literal violet (`violet-500`, `violet-900/100`). The dashed parallel-branch
  outline moved from literal violet to `border-fig-amber`.
- A schedule at rest: a recessed, opaque tray (`bg-card` under the well tint, inset shadow, `border-border`), since
  both schedules sit on the amber prediction card (S7, S12).
- The focal schedule: an opaque raised card (offset-7 shadow), 1 px `border-fig-generic` rim and a 2 px foreground
  ring drawn inside it (`ring-inset`, S4, S11), `data-fig-focus="schedule-with-load-fw"`. It was a literal
  `border-cyan-500/60`. The highlight now needs `result.ok` as well as the target: in the fatal case the target
  schedule holds no `load_fw`, so it rests and the fatal line is focal. Only the class changes; the `highlight` prop
  is internal and no word or attribute depends on it.
- The `UVM_FATAL` line: an error (rose body gradient at full strength, `border-fig-rose`, foreground text, S15) with
  the foreground ring inside, `data-fig-focus="uvm-fatal"`. It was literal `rose-500/10` with `rose-800/200` text.
  Same padding, size and font.
- "✓ load_fw runs for every component." (the `<strong>`) takes `text-fig-emerald-text` (a clean end, ok). "! load_fw
  runs, but calls nothing." stays the foreground (neither an error nor a clean end, S10).
- The `remove exec_task` / `add exec_task` toggle inside the code screen: the filled `bg-primary` button with
  `ring-code-foreground` focus, the same classes as `UVMTreeExplorer`'s code-line button (S2, S14). It was literal
  cyan (`cyan-400/50`, `cyan-100`, `cyan-300`). `min-h-7` kept (it never had `min-h-10`).
- Unchanged: the kit parts (VisualFrame, SegmentedControl, CodeTrace, PredictionPrompt), the soc_env `<pre>` (the dark
  code screen in both themes, S5), the notes list, every word, attribute and behaviour.

### Proof that words and behaviour are unchanged

jsdom (Vitest), base file from `ff51a6869` in a scratch copy, rendered beside the new file; at every step every
attribute other than `class`, `style` and `data-fig-*` (so every `aria-*` value, role, title, test id, id with React
ids normalised, name, type, disabled), input value and checked state, `details` open state, tab index, and all text
compared. Two passes: 16 seeded walks of 150 actions each (clicks on every button, radio, input, label and summary,
and ArrowRight on segmented radios), **2,416 states, 0 differences**, 182 of them revealed, 71 distinct page texts;
and a systematic pass over every configuration (2 containers x 4 positions x exec_task on/off) x (each of the 4
answers locked in, and "Reveal without predicting"), **80 revealed states, 0 differences**. The check catches a
change: with "Added to node" changed to "Added to Node" in the base copy it reported 243 and 40 differences. The
scripts were scratch files, removed, not committed.

### Heights (outer height of the component, CSS px)

From the capture tool (`--states all --max-states 14`, the same 6 states as BEFORE: default, open assumptions, pick
`get_common_domain()`, pick `.with_phase(main)`, pick the PH_BAD_ADD answer, lock in). Both themes, 390 and 1440:
**before = after in all 24 captures.**

| State | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| default | 2149 | 2149 | 1279 | 1279 |
| assumptions open / pick / pick / pick answer | 2453 | 2453 | 1455 | 1455 |
| lock in (fatal revealed) | 3286 | 3286 | 2003 | 2003 |

Default matches the reserved heights (height 1279, mobileHeight 2149). No state grew; nothing under 11 px had to
change. Extra AFTER states from a scratch Playwright script (no BEFORE pair, since the base file cannot be served
beside the new one; the restyle adds no padding, border width or margin, rings are inset): `get_uvm_schedule()` and
reveal 2977 (390) / 1809 (1440); plus `.with_phase(main)` 2985 / 1851; plus exec_task removed 2909 / 1777; same in
both themes.

### Gate result

`node scripts/figure-gates.cjs content/curriculum/T4_Expert/E-CUST-1_UVM_Methodology_Customization/index.mdx --base
ff51a6869521559c155978b386b2cc50b2cb9067 --url http://127.0.0.1:3210 --only 'MethodologyPhaseVisualizer@479'`, one
unmodified run after the last edit: **PASS**. G2 0 differences; G5 104 texts (min 6.86:1), 168 marks (min 4.78:1);
G6 0 phone texts under 11 px; G7 0 new literal paints; G11 to G17 0 findings. REVIEW G14 "No drawing isolated in the
default state or after the first reveal" at 1440 dark and light: accepted under S1.

### Evidence

- `test-results/design-previews/batch-9/MethodologyPhaseVisualizer/after/MethodologyPhaseVisualizer-479/`: 24
  captures, 0 errors, sheets and before|after compare sheets.
- `test-results/design-previews/batch-9/MethodologyPhaseVisualizer/after/extra/`: serial, parallel and no-exec_task
  revealed states, 390 and 1440, both themes.
- Looked at: the dark compare sheet (default, 390 and 1440); 1440 dark and light fatal reveal (both schedules at
  rest, code screen dark); 390 dark fatal reveal (the rose focal line); 1440 dark and light `.with_phase(main)`
  (focal `uvm_sched` card, amber branch and chip); 1440 dark no-exec_task; 390 light serial reveal.

### Decisions a reviewer may overturn

1. The custom phase is amber (testbench), not violet. Violet is the design role; the phase class is testbench code
   (CodeTrace marks every line TB). It sits on the opaque schedule card, so it does not merge with the amber
   prediction card.
2. In the fatal case the target schedule is no longer outlined (before, it kept the cyan border); the fatal line is
   the one focal part. The fatal message itself names the node.
3. The UVM_FATAL line is a rose error panel, not the dark code screen, although it is a log line (S5). It was a rose
   panel before; turning it into a code screen would change its look more than the brief allows.
4. The exec_task toggle is the filled `bg-primary` button, as in `UVMTreeExplorer`. It is now the brightest object in
   the default state, on the code screen.

### Unresolved

- The `∥` glyph before each branch lane renders as a thin bar in the mono face (it did before as well); not changed.
- No kit requests from this component.

## Independent review

The review looked at the rendered pages and the diff after the component jobs, through three lenses: **art** (the look on
the page), **robust** (measurements and keyboard on the page) and **code** (the diff). It found **1 fault and 22 minor
findings**. A fix job took the fault; a checker then measured the result on the page at 390 and 1440 in both themes on
both lessons. The reviewer's and checker's scratch scripts, measurements and images were kept outside the repository and
are not committed; image paths below under `test-results/design-previews/batch-9/` were pruned at the wrap except the
AFTER contact sheets.

### Fault

| # | Component | Lens | Finding | How it was closed | Checker's verdict |
|---|---|---|---|---|---|
| 1 | `ConfigDbExplorer` | art | Both embeds, default state, 390 and 1440, both themes: the focal ring of the `get()` card was drawn 8 px below the card's top edge, so the card showed two top edges and the ring touched the first code line (S16). Cause: `FocalRing` (`absolute inset-0`) was a child of the row's `space-y-2`, which gave the ring `margin-top: 0.5rem`. | `812647c25`: the call line and the field grid moved into their own `space-y-2` wrapper; the ring is a sibling of that wrapper. Same words, controls and outer height. Fresh default captures of @296 and @210 at 390 and 1440 in both themes, looked at; unit tests, eslint, tsc clean; both gates PASS. | **Closed.** In all 8 cases (2 lessons x 390/1440 x dark/light) the ring has computed `margin-top: 0px`, sits 1 px inside the card's border box on every side, radius 8 px like the card; the first code line starts 5.5 px below the ring's inner top; card height 174 px in every case. Three crops looked at (1440 dark @296, 390 light @296, 390 dark @210). Side note, not checked: the A-UVM-7 page reports two `data-fig-focus` elements in the default state against one on I-UVM-2C; the checker did not check whether the second belongs to another figure on that page. |

### Minor findings (left open; none was fixed in this batch)

| # | Component | Lens | Where | Finding |
|---|---|---|---|---|
| 2 | `ConfigDbExplorer` | art | Both embeds, default and revealed | The focal ring is the secondary neutral (`border-fig-generic`, 2.5 px) where the other three use a foreground ring (S11). In dark the grey ring on the `get()` card is weaker than the card's own full cyan rim; after the reveal the resting `get()` card keeps its full cyan rim beside the focal entry. |
| 3 | `MethodologyPhaseVisualizer` | art | Default and later states, dark most | The `exec_task` toggle on the code screen became a filled `bg-primary` button: the most saturated object in the default state and a competitor after the reveal. Follows S2/S14 as written: a ruling question. |
| 4 | `MethodologyPhaseVisualizer` | art | Revealed, `add()` succeeds | Two emphases: the ring is on the whole schedule tray (13 chips) while the one full-strength hue object is the amber `load_fw` chip inside it (and the amber dashed branch box for `with_phase`). The lesson asks where `load_fw` runs, so the chip is the part the words name. The dashed branch outline puts testbench amber on a structural grouping line. |
| 5 | `MethodologyPhaseVisualizer` | art | Revealed | The custom phase chip changed hue family, violet (design) to amber (testbench). No lesson sentence names its colour; the lead should confirm amber is the intended role for a user-defined phase. |
| 6 | `AxiIdOrderingVisualizer` | art | Both embeds, revealed | The focal part is a ring around plain text (the transfer list, or the ID-extension table) with no body hue, under the kit waveform that carries all the colour; it reads as a text-box outline more than a lit object, and the tick glyphs sit a few px from the ring at 1440. @294 has no focal part in the default state (stated in the write-up). |
| 7 | `AxiIdOrderingVisualizer` | art | @512 default | The focal table holds the frame height by `!mt-2.5 !-mb-1.5`, so it sits about 10 px from its neighbours where every other block is 16 px apart: the most crowded block is the focal one. |
| 8 | `TemporalLogicExplorer` | art | @96 Repetition revealed, 1440 dark (same pattern elsewhere) | Resting result cards keep their full state rim: two rose-rimmed FAIL cards beside the focal PASS card, three coloured outlines of similar weight. Allowed by S11; recorded because the two rose rims outweigh the single emerald focal card. |
| 9 | all four | art | Scratch AFTER captures of revealed states | The site's sticky header is stitched into the middle of the tall scratch shots and hides a band of the figure in each (prediction options in the AXI read-after-write reveal, set #1 in the ConfigDb type-mismatch reveal, waveform markers in the temporal repetition reveal, code lines 13 to 15 in the methodology reveal). Those bands were not reviewable (S6). |
| 10 | `MethodologyPhaseVisualizer` | robust | Revealed, common domain + `.after_phase(reset)` (`add()` fails) | A state condition changed: neither schedule is marked now and the `UVM_FATAL` line has the only focal ring (on the base the Common domain kept its border). No word, role or aria value changed; the unit-test flow passes. |
| 11 | `MethodologyPhaseVisualizer` | robust | 390, both themes, code line 12 | Beside the toggle, `virtual task exec_task(uvm_component comp, uvm_phase phase);` breaks into six short lines, one splitting a word. The button kept its size classes and the default height equals the reserved 2149 px, so this is the base layout (S17); the filled button makes it more noticeable in dark. |
| 12 | `ConfigDbExplorer` | robust | Every `set()` and `get()` row, all states | Text input and select borders measure about 1.1 to 1.3:1 against the field and the row, under 3:1. `inputClass` is unchanged from the base (`border-border` on `bg-background`): pre-existing, not improved by the new row body. |
| 13 | `ConfigDbExplorer` | robust | Revealed, 1440 | The "Log with +UVM_CONFIG_DB_TRACE (abbreviated)" summary is 20 px high, under the 24 px target. The summary's classes are the base's: pre-existing. It opens with Enter and shows a focus ring. |
| 14 | kit `PredictionPrompt` | robust | All four, after Lock in or Reveal by keyboard | Kit request (S8): the feedback block that receives focus draws its focus outline flush against its text, so "Not quite." / "Correct." / "Why the answer holds:" touch the outline (S16). Focus moves there as designed. |
| 15 | kit waveform | robust | `TemporalLogicExplorer` @96, `AxiIdOrderingVisualizer` both | Kit request (S8): text under 11 px inside the kit trace (attempt and marker labels 9 px, edge numbers 10 px, bus values 10.5 px). None of the four components' own text is under 11 px. |
| 16 | `AxiIdOrderingVisualizer`, `MethodologyPhaseVisualizer` | code | Play tray and resting schedule tray | The recess shadow is `hsl(var(--fig-obj-shadow)/0.5)`, but `--fig-obj-shadow` already carries an alpha (`224 50% 2% / 0.62`, light `/ 0.32`), so the colour has two alphas, which is invalid CSS; the browser should drop the whole box-shadow and the tray has no recess. Not confirmed with computed styles. The same pattern is already in five earlier components (`SVSchedulerRegionVisualizer`, `FsmEdgeStepper`, `ModportExplorer`, `ClockingBlockSkewVisualizer`, `InterfaceSignalFlow`): a copied defect. |
| 17 | `ConfigDbExplorer` | code | Both embeds | Same ring as 2, from the diff: `border-fig-generic` is `muted-foreground`, not the foreground S11 asks for; with `absolute inset-0` it lies inside the 1 px hue border, two concentric outlines, not on the part's own border as the comment says. |
| 18 | `ConfigDbExplorer` | code | All AFTER captures | The committed AFTER captures predate the last pre-review edit (resting `get()` rim from `/70` to full strength); the drawer saw only the gate's 1440 light revealed image after it, so the final file was not seen at 390 or in dark (S6). The review fix job later took fresh default captures of both embeds at 390 and 1440 in both themes (`fix/`), which show the final rim in the default state. |
| 19 | `TemporalLogicExplorer` | code | Both embeds, VACUOUS, PENDING, DISABLED cards | Three of the five restyled card states were committed without being seen on the page (S6). A learner reaches them by toggling trace cells. PENDING and DISABLED are now neutral glass, so a selected card in one of them is told apart only by its ring and shadow. |
| 20 | `AxiIdOrderingVisualizer` | code | @294 revealed, with a transfer sent | The focal list is pulled into the tray's padding (`-mx-2 -mb-1.5`), so its outline sits 4 px from the tray's sides and 6 px from its bottom; the corners crowd. |
| 21 | `AxiIdOrderingVisualizer` | code | @294 send-a-transfer situations, revealed, before the first Send | No focal part: the focal look and `data-fig-focus` apply only when `replay.length > 0`. |
| 22 | `MethodologyPhaseVisualizer` | code | Revealed, `add()` succeeds | The custom phase chip is amber at full strength with its own raised shadow (offset 4): a second lit, raised object beside the focal outline (S3), in the same hue as the prediction card the schedule sits on (only the opaque schedule card separates them). |
| 23 | `MethodologyPhaseVisualizer` | code | Fatal reveal | Same change as 10, from the diff: `highlight={result.ok && target === "common"}` (and `uvm_sched`). The drawer lists it as a decision the lead may overturn. |

## Gate failures left

None. All 7 embeds pass every required gate.

Recorded, not failures:

1. **G14 REVIEW notes** "No drawing isolated in the default state or after the first reveal", 1440, both themes, on
   `ConfigDbExplorer@296`, `ConfigDbExplorer@210` and `MethodologyPhaseVisualizer@479`. Caused by the restyle: no
   (these components draw no isolated drawing; the gate asks a person to look). Proposed ruling: accept under S1, as in
   batches 4b to 7.
2. **KIT NOTE lines** on the kit `CycleWaveform` in `TemporalLogicExplorer` (190 per embed) and
   `AxiIdOrderingVisualizer` (62 per embed): G5 grid and row lines under 3:1, G6 labels at 10 to 10.5 px at 390, G15 trace
   cells. Caused by the restyle: no (kit, S8). Proposed ruling: kit requests (see "Still open"). One G15 kit note
   measures the `TemporalLogicExplorer` focal result card's fill against its siblings (1.57:1 dark); the card is set
   apart by its ring, full-strength body and raised shadow, not by fill. Proposed ruling: accept under S11.

## Still open

- **Rulings for the lead**: the `ConfigDbExplorer` focal ring colour (2, 17; the batch-7 reason for `border-fig-generic`
  was that G17 does not measure a `border-foreground` ring, which the other three files here meet with a 1 px
  `border-fig-generic` rim under the foreground ring); the filled `exec_task` button on the code screen (3); amber for the
  custom phase (5) and the amber dashed branch outline (4); the `result.ok` highlight condition (10, 23); the
  `UVM_FATAL` line kept as a rose panel rather than a code screen; the Codex task 6 overlap (all four components).
- **Small component fixes a closing stage could take**: `ConfigDbExplorer` ring to the foreground look (2, 17);
  `MethodologyPhaseVisualizer` ring on the `load_fw` chip rather than the whole tray, and the chip's own raised shadow
  (4, 22); `AxiIdOrderingVisualizer` focal card spacing (7, 20), a focal part before the first Send (21) and a body for
  the focal list (6); `TemporalLogicExplorer` resting rims (8).
- **Copied defect across nine components**: the double-alpha recess shadow (16). It wants one fix (a shadow token
  without alpha, or `hsl(var(--fig-obj-shadow))` with no extra alpha) and a computed-style check on the page.
- **Not seen on the page**: `TemporalLogicExplorer` VACUOUS, PENDING and DISABLED cards (19); the bands under the sticky
  header in the scratch shots (9); `ConfigDbExplorer` final rim in the revealed states at 390 and in dark (18); tablet
  widths for all four.
- **Heights with no BEFORE pair**: the revealed states reached only by scratch scripts (all four components) and
  `ConfigDbExplorer@210` at 1440.
- **Pre-existing, recorded**: `ConfigDbExplorer` field borders under 3:1 (12) and the 20 px log summary (13);
  `MethodologyPhaseVisualizer` code line 12 at 390 (11, S17); the `AxiIdOrderingVisualizer` table caption wrap and the
  kit waveform scrolling at 390 (S17); the `∥` glyph in the mono face.
- **Kit requests (S8)**: `PredictionPrompt` focus outline flush on the feedback text (14) and its literal
  `bg-amber-500` / `text-slate-950` Lock in button; `CycleWaveform` text under 11 px (15), row rules and edge guides
  under 3:1 in light, and the info-blue "B" marker; `CodeTrace` active line band.

## For the release

Changed files against `ff51a686` (`git diff --name-only ff51a6869521559c155978b386b2cc50b2cb9067..HEAD`), 17 files once
this write-up is committed:

- Source (4):
  - `src/components/curriculum/interactives/ConfigDbExplorer.tsx`
  - `src/components/curriculum/interactives/TemporalLogicExplorer.tsx`
  - `src/components/visualizers/AxiIdOrderingVisualizer.tsx`
  - `src/components/visuals/MethodologyPhaseVisualizer.tsx`
- Write-ups (6): `docs/planning/site-design-refresh-2026-11-10/cloud/batch-9.md`, `batch-9-status.md`, and
  `batch-9.parts/AxiIdOrderingVisualizer.md`, `batch-9.parts/ConfigDbExplorer.md`,
  `batch-9.parts/MethodologyPhaseVisualizer.md`, `batch-9.parts/TemporalLogicExplorer.md` (same folder).
- Gate bases (7), `docs/planning/site-design-refresh-2026-11-10/reports/`:
  - `A-UVM-7_VIP_Construction.ff51a6869521.base.json`
  - `B-AMBA-F3_Interview_Debug_Clinic.ff51a6869521.base.json`
  - `B-AXI-3_AXI_Ordering_and_IDs.ff51a6869521.base.json`
  - `E-CUST-1_UVM_Methodology_Customization.ff51a6869521.base.json`
  - `I-SV-4A_SVA_Fundamentals.ff51a6869521.base.json`
  - `I-SV-4B_Advanced_Temporal_Logic.ff51a6869521.base.json`
  - `I-UVM-2C_Configuration_and_Resources.ff51a6869521.base.json`

The figure tracker files were not regenerated (the lead does that at the release). Before the release, settle the
Codex task 6 overlap: all four components are in that brief.

Proposed checkpoint message:

> Checkpoint 54: figures batch 9 (TemporalLogicExplorer, AxiIdOrderingVisualizer, ConfigDbExplorer,
> MethodologyPhaseVisualizer in the new figure look; 7 embeds in 7 lessons, all gates pass), independently reviewed by
> Claude (1 fault fixed and checked, 22 minor findings open; cloud/batch-9.md)

## Lead's rulings (Claude, 2026-12-18)

- Released as reviewed: one fault (the ConfigDbExplorer get() ring sitting 8 px low) was fixed in the batch, and
  all seven embeds pass their gates.
- MethodologyPhaseVisualizer: the filled `exec_task` toggle stands (S2, S14). The custom phase in amber (testbench
  role) stands: a user-defined phase is testbench code. Marking a schedule only when `add()` succeeds stands: in the
  fatal case nothing was added, so no schedule should look like the target. Code text breaking beside the toggle at
  390 is the base layout (S17).
- ConfigDbExplorer focal ring: a foreground `ring-2` over the hairline was tried and fails G5 (the hairline then
  measures 1.00:1 against the card rim), so the reviewed ring stays. Follow-up: a foreground ring that the gate can
  measure.
- Follow-ups, not blocking: the ring on the `load_fw` chip rather than the whole tray; AxiIdOrderingVisualizer focal
  spacing, a focal part before the first Send and a body for the ringed list; TemporalLogicExplorer's resting rims
  and a look at its VACUOUS, PENDING and DISABLED cards; the recess shadow `hsl(var(--fig-obj-shadow)/0.5)` is
  invalid CSS because the token already has an alpha (here and in five earlier components): fix it in one pass,
  with captures; kit requests for PredictionPrompt's focus outline and the CycleWaveform labels under 11 px.
