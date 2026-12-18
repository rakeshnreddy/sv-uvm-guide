# MethodologyPhaseVisualizer (figures batch 9)

File: `src/components/visuals/MethodologyPhaseVisualizer.tsx`. Base commit for every gate run:
`ff51a6869521559c155978b386b2cc50b2cb9067`. Restyle commit: `2a1d75689`. Unit tests unchanged
(`tests/components/visuals/MethodologyPhaseVisualizer.test.tsx`).

## Idea and focal part

- **E-CUST-1 UVM Methodology Customization (`MethodologyPhaseVisualizer@479`, no props).** Idea: whether a custom
  phase runs, and where, depends on the container `add()` is called on, an anchor that lives in that container, and
  an `exec_task` override. The lesson asks the reader to predict, for each setting, one of four outcomes ("it fails
  with `PH_BAD_ADD`; it runs in its own slot; it runs in a parallel branch; it runs but calls nothing"). Focal part:
  the place the answer is read after the reveal. When `add()` succeeds that is the schedule that received `load_fw`
  (the common domain or `uvm_sched`); when it fails it is the `UVM_FATAL [PH_BAD_ADD]` line, and both schedules
  rest. One focal part at a time. In the default state the reveal does not exist yet, so the component adds no focal
  outline (the kit `PredictionPrompt` and `CodeTrace` keep their own look).

## What changed in the look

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

## Proof that words and behaviour are unchanged

jsdom (Vitest), base file from `ff51a6869` in a scratch copy, rendered beside the new file; at every step every
attribute other than `class`, `style` and `data-fig-*` (so every `aria-*` value, role, title, test id, id with React
ids normalised, name, type, disabled), input value and checked state, `details` open state, tab index, and all text
compared. Two passes: 16 seeded walks of 150 actions each (clicks on every button, radio, input, label and summary,
and ArrowRight on segmented radios), **2,416 states, 0 differences**, 182 of them revealed, 71 distinct page texts;
and a systematic pass over every configuration (2 containers x 4 positions x exec_task on/off) x (each of the 4
answers locked in, and "Reveal without predicting"), **80 revealed states, 0 differences**. The check catches a
change: with "Added to node" changed to "Added to Node" in the base copy it reported 243 and 40 differences. The
scripts were scratch files, removed, not committed.

## Heights (outer height of the component, CSS px)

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

## Gate result

`node scripts/figure-gates.cjs content/curriculum/T4_Expert/E-CUST-1_UVM_Methodology_Customization/index.mdx --base
ff51a6869521559c155978b386b2cc50b2cb9067 --url http://127.0.0.1:3210 --only 'MethodologyPhaseVisualizer@479'`, one
unmodified run after the last edit: **PASS**. G2 0 differences; G5 104 texts (min 6.86:1), 168 marks (min 4.78:1);
G6 0 phone texts under 11 px; G7 0 new literal paints; G11 to G17 0 findings. REVIEW G14 "No drawing isolated in the
default state or after the first reveal" at 1440 dark and light: accepted under S1.

## Evidence

- `test-results/design-previews/batch-9/MethodologyPhaseVisualizer/after/MethodologyPhaseVisualizer-479/`: 24
  captures, 0 errors, sheets and before|after compare sheets.
- `test-results/design-previews/batch-9/MethodologyPhaseVisualizer/after/extra/`: serial, parallel and no-exec_task
  revealed states, 390 and 1440, both themes.
- Looked at: the dark compare sheet (default, 390 and 1440); 1440 dark and light fatal reveal (both schedules at
  rest, code screen dark); 390 dark fatal reveal (the rose focal line); 1440 dark and light `.with_phase(main)`
  (focal `uvm_sched` card, amber branch and chip); 1440 dark no-exec_task; 390 light serial reveal.

## Decisions a reviewer may overturn

1. The custom phase is amber (testbench), not violet. Violet is the design role; the phase class is testbench code
   (CodeTrace marks every line TB). It sits on the opaque schedule card, so it does not merge with the amber
   prediction card.
2. In the fatal case the target schedule is no longer outlined (before, it kept the cyan border); the fatal line is
   the one focal part. The fatal message itself names the node.
3. The UVM_FATAL line is a rose error panel, not the dark code screen, although it is a log line (S5). It was a rose
   panel before; turning it into a code screen would change its look more than the brief allows.
4. The exec_task toggle is the filled `bg-primary` button, as in `UVMTreeExplorer`. It is now the brightest object in
   the default state, on the code screen.

## Unresolved

- The `∥` glyph before each branch lane renders as a thin bar in the mono face (it did before as well); not changed.
- No kit requests from this component.
