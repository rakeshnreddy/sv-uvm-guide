# Integration review, 2026-12-17: Codex task 5 packages B to F and Codex round 3

Reviewed by Claude with one independent Opus reviewer per package (rendered pages, diffs, gate reruns) and one Opus
fixer per package for the faults. Released as one checkpoint.

| Package | Scope | Faults | Outcome |
|---|---|---|---|
| B (PR 398) | UVM connections and sequences, 5 components | 2 | Fixed: phone map handles clear of the agent labels; reserved height no longer drops after the first click |
| C (PR 396) | UVM utilities and advanced methods, 6 components | 1 | Fixed: policy flag selects no longer pad the code screen |
| D (PR 397) | SystemVerilog language, 4 components | 1 | Fixed: only the word `virtual` is underlined |
| E (PR 399) | AMBA protocols, 5 components | 2 | Fixed: AXI waveforms keep their native pitch on phones; no bracket gives away the predicted read beats |
| F (PR 395) | TASKS.md rows 6, 8, 10 | 0 | Released as submitted |
| Round 3 | 39 hand-drawn figures in 21 lessons | 0 | Four minors fixed (I-UVM-1A, 1B, 2A) |

Every component fix was proved with a side-by-side jsdom walk (0 differences) and rerun gates.

## Lead's rulings

- I-UVM-5 figure@211: the caption now shows `{5, 9}`. The base rendered "a queue holding '9" because MDX
  evaluated `{5, 9}` as an expression. Accepted as a fix of a rendering bug, not a word change.
- ProtocolWaveform: G5 1.00:1 on the AXI channel braces is the gate's mask losing to WaveDrom's `!important` rule
  (direct reading 9.16:1); G5 1.22:1 on WaveDrom labels at 390 was in the base drawing. Both accepted; gate request.
- G14 "missing comparable art capture" at base 15b428dfa (VirtualSequencerExplorer@225, ProtocolWaveform): a
  base-capture gap, not a drawing fault. Accepted.
- Minor findings not fixed are listed in the review output and stay as follow-ups: the phone layouts chosen in
  an effect after hydration (packages B, C), the call log's lost error hue in UvmSequenceHierarchyVisualizer, the
  warning tone in TlmConnectionBuilderVisualizer.
