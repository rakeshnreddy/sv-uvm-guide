# AxiIdOrderingVisualizer (figures batch 9)

File: `src/components/visualizers/AxiIdOrderingVisualizer.tsx`. Base commit for every gate run:
`ff51a6869521559c155978b386b2cc50b2cb9067`. Restyle commit: `98544a893`.

## Idea and focal part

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

## What changed in the look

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

## Proof that words and behaviour are unchanged

jsdom (Vitest), base file from `ff51a6869` in a scratch copy, rendered beside the new file; at every step every
`aria-*` value, role, title, test id, id (React ids normalised), name, type, tabindex, disabled, hidden, open, value,
input value and checked state, and all text compared. Three configurations (no props, `initialPreset="interconnect"`,
and `initialPreset="read-after-write"`), 12 seeded walks of 120 clicks each over every button, input and summary of
the component: **4,356 states, 0 differences**; 989 of them with the checker list revealed, all 6 situations
reached. The check catches a change: with "Illegal. " changed to "Illegal! " in a copy, it reported 264
differences. The scripts were scratch files, removed, not committed.

## Heights (outer height of the component, CSS px)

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

## Evidence

- `test-results/design-previews/batch-9/AxiIdOrderingVisualizer/after/AxiIdOrderingVisualizer-294/` and
  `.../AxiIdOrderingVisualizer-512/`: 28 captures each, 0 errors, sheets and before|after compare sheets.
- `test-results/design-previews/batch-9/AxiIdOrderingVisualizer/after/extra/`: the two-master and read-after-write
  revealed states, 390 and 1440, both themes (the site's sticky header covers part of some shots; that is the
  scratch capture, not the component).
- Looked at: @512 default sheet and light compare sheet, @294 1440 light Send B, @294 390 dark Send B, two masters
  revealed 390 dark, read after write 1440 light and 390 dark.

## Gate results (each from an unmodified run after the last edit)

- `AxiIdOrderingVisualizer@294` (B-AXI-3): **PASS**. G2 0 differences; G5 152 texts (min 5.58:1), 116 marks
  (min 5.61:1); G6 0 phone samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings.
- `AxiIdOrderingVisualizer@512` (B-AMBA-F3): **PASS**. G2 0 differences; G5 232 texts (min 5.59:1), 136 marks
  (min 5.59:1); G6 0; G7 0; G11 to G17 0 findings.
- Both runs print KIT NOTE lines (not failures), all on the kit `CycleWaveform` (S8): G5 for its row rules
  (`stroke-border/70`, 1.10 to 1.22:1) and edge guides (`stroke-muted-foreground/25`, about 1.45:1), and G6 for its
  bus values and edge numbers at 390 (10 and 10.5 px).

## Decisions a reviewer may overturn

- Focal part of @294 is the checker's list (from "watch the checker mark each transfer"), not the last-transfer
  sentence above the tray: that sentence has no padding of its own, and giving it an outline would have changed its
  line breaks and the height.
- In the two-master situation (also reachable in @294) the table is the focal part and the transfer list is not lit.
- The focal outline is a 1 px secondary-neutral rim plus a 2 px inset foreground ring, rather than an outer ring with
  an offset: the outer ring reached 6 px past the column (S13) and touched the list text.
- Send, Undo and Clear keep the site's outline buttons (S2); they are not turned into filled primary buttons.

## Unresolved

- The kit `CycleWaveform` shows its old-look marks noted above, and at 390 its drawing scrolls inside its frame with
  the last columns behind the edge, as before (S17). The read-after-write wave's "B" marker is the kit's info blue.
  Kit requests, not changed here.
- The ID-extension table's caption wraps after "{master" at every width, because the caption takes the table's
  300 px minimum width. This was so before and is not changed (it is a word layout, not paint).
- No BEFORE capture exists for the two-master and read-after-write revealed states, so their heights are argued from
  the cancelling margins rather than measured against the base.
