# TemporalLogicExplorer (figures batch 9)

File: `src/components/curriculum/interactives/TemporalLogicExplorer.tsx`. Base commit for every gate run:
`ff51a6869521559c155978b386b2cc50b2cb9067`. Restyle commit: `f4ae2b6e7`.

## Idea and focal part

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

## What changed in the look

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

## Proof that words and behaviour are unchanged

jsdom (Vitest), base file from `ff51a6869` in a scratch copy, rendered beside the new file; at every step every
`aria-*` value, role, title, test id, id (useId values normalised), name, type, tabindex, disabled, hidden/open,
input value and checked state, and all text compared. 10 seeded walks of 150 actions (clicks, Enter, ArrowRight on
every button, radio, input and summary in the component) plus a scripted walk through all 3 families, every
operator, every prediction option locked in, and Reveal without predicting: **1,765 states (255 scripted),
0 differences**. The check catches a change: with one word altered in the revealed heading of a copy, it reported
96 differences. Scripts were scratch files, removed, not committed.

## Heights (outer height of the frame, CSS px)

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

## Evidence

- `test-results/design-previews/batch-9/TemporalLogicExplorer/after/TemporalLogicExplorer-277/` and
  `.../TemporalLogicExplorer-96/`: 32 captures each, 0 errors, sheets and before|after compare sheets.
- `test-results/design-previews/batch-9/TemporalLogicExplorer/after/extra/`: Repetition and Conditions reveals at
  390 and 1440, both themes (the site's sticky header covers part of the 1440 shots; that is the scratch capture,
  not the component).
- Looked at: @277 1440 dark and light after lock-in, @96 390 light after reveal without predicting, Repetition
  reveal 1440 dark, Conditions reveal 1440 light.

## Gate results (each from an unmodified run after the last edit)

- `TemporalLogicExplorer@277` (I-SV-4A): **PASS**. G2 0 differences; G5 100 texts (min 5.84:1), 52 marks
  (min 4.26:1); G6 0 phone samples under 11 px; G7 0 new literal paints; G11 to G17 0 findings.
- `TemporalLogicExplorer@96` (I-SV-4B): **PASS**, same figures.
- Both runs print KIT NOTE G15 lines (not failures): the kit trace cells ("req at edge 1: 1. Toggle." and the like,
  1.00:1 against an inactive sibling) and the focal result card ("req |-> gnt ✕ FAIL at edge 1 ...", 1.57:1 dark,
  1.20:1 light against an inactive sibling). The cells are the kit CycleWaveform (S8). The card note measures the
  focal card's fill against its siblings; it is told apart by its ring, full-strength body and raised shadow.

## Decisions a reviewer may overturn

- PENDING (was amber) and DISABLED (was sky) result cards are neutral glass under S10. The kit waveform still draws
  its own pending marker in its own tone; the card and the marker no longer share a hue.
- The focal ring has a 2 px card-coloured offset so it reads apart from the card's own state border.
- The step list stays plain text on the prediction card (no well), because a well's padding would add height to
  the revealed state; only its ✓ / ✕ glyphs took the ok and error text hues.

## Unresolved

- The VACUOUS, PENDING and DISABLED cards were not seen on the page: none of the captured states reveals one. They
  use the same classes as the neutral readouts of earlier batches.
- No focal outline in the default state: the focal part there (the predicted attempt) is drawn by the kit
  `CycleWaveform` (S1, S8).
- Kit requests: none new from this component; the G15 kit notes above are on the kit trace cells.
