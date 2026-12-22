# ProtocolWaveform (batch 12)

This component had no drawing stage in batch 12; its only item is the lead's F5. Six embeds: B-AHB-1 @138 and @169,
B-AHB-2 @427, B-AXI-1 @178, @459 and @505.

## Closing stage

Component commit: "Figures batch 12: ProtocolWaveform closing fixes" (src/lib/wavedrom.ts and a new unit test,
tests/lib/wavedrom-skin-scope.test.ts). ProtocolWaveform.tsx itself did not change.

### What was done (F5)

- **Where the rule lives.** `grep -rn 11pt src/components` finds nothing: the rule is not in WaveDromSurfaceStyle or
  src/lib/wavedrom-surface.ts. It is the first rule of the `<style>` that WaveDrom's own default skin
  (node_modules/wavedrom/skins/default.js) puts inside every diagram's svg:
  `text{font-size:11pt;...;fill-opacity:1;font-family:Helvetica}`. A `<style>` in inline svg applies to the whole page.
- **The fix.** `renderWaveDromToElement` (src/lib/wavedrom.ts, the one place both ProtocolWaveform and WaveformStudio
  render through) rewrites that bare `text{` selector to `:where(#svgcontent_N) text{`, N being the diagram's own svg
  id. `:where()` keeps the specificity of a type selector, so the skin's .h1 to .h6 classes still win over it as
  before. The other skin rules (.s1 to .s16 and the state classes) are left as they are: the lane shapes are drawn
  through `<use>` shadow trees, which a selector naming an ancestor cannot reach (see wavedrom-surface.ts).
- **Unit test.** tests/lib/wavedrom-skin-scope.test.ts renders a real WaveDrom diagram in jsdom and checks that no
  rule starts with a bare `text` selector, that the scoped rule is there, and that `.h1{font-size:33pt` is untouched.
  The five wavedrom test files pass (27 tests). eslint 0 on the changed files; tsc --noEmit 0 at the end of the job.

### Leak measured on the page (scratch Playwright probe, 390 and 1440, both themes)

Svg text outside a WaveDrom diagram whose computed font family was Helvetica: B-AHB-1 85, B-AHB-2 176, B-AXI-1 129
before; 0, 0, 0 after. The waveform texts themselves stay 14.6667px Helvetica (11pt) before and after. Text whose
computed size changed: only B-AXI-1 svg@388 (6 texts, 14.67 to 11 px) and figure@1293 (21 texts, 14.67 to 11 and 12
px), the two figures the lead said to ignore. Elsewhere only the family changed (Helvetica to the figure's own font).

### Words and behaviour

The probe read every waveform's svg text strings, role/aria values and shape count on the live site (base) and on the
dev server after the edit: 0 differences at 390 and 1440 in both themes. ProtocolWaveform has no controls.

### Captures (test-results/design-previews/batch-12/ProtocolWaveform/close/)

BEFORE (`<lesson>--before--*`) and AFTER of the six embeds at 390 and 1440, both themes, with compare sheets
(`<lesson>--compare--*`). The 24 AFTER element captures are pixel-identical to the BEFORE ones (sharp, 0 channels
differing by more than 8). Looked at: the compare sheet of B-AHB-2 @427 (light) and the sheet of B-AXI-1 @459.
Looked at two hand-drawn figures base (live) against after: B-AHB-1 "Transfer A's address phase..." at 390 dark (the
labels now draw in the figure's own font, same size and place) and B-AHB-2 "Two pipelined reads..." at 1440 light (the
kit timing diagram's event glyphs take their own sizes: the ▼ is smaller and the wait dot larger than under 11pt).

### Heights (default state, px; identical on the live site and after the edit)

Reserved: 438 (desktop and mid), 462 (tablet), 558 (phone).

| Embed | 390 | 1440 |
| --- | --- | --- |
| B-AHB-1 @138 | 388 | 364 |
| B-AHB-1 @169 | 460 | 388 |
| B-AHB-2 @427 | 466 | 394 |
| B-AXI-1 @178 | 558 | 438 |
| B-AXI-1 @459 | 774 | 678 |
| B-AXI-1 @505 | 660 | 588 |

Only B-AXI-1 @178 sits within 4 px of the reserved height; the others were already this far from it at the base and
did not move (the reserved height is one value for every waveform).

### Full lesson gates before and after (no --only)

Run one at a time. The B-AHB-2 and B-AXI-1 BEFORE runs timed out twice (15 and 25 minutes: G8 sweeps 21 pages for the
other job's changed component in parallel with the browser measurement); they completed with a 60-minute limit. The
first B-AHB-2 AFTER run broke in the gate's own browser step (strict-mode violation: two `[data-gate-audit-root]`
elements); its retry completed.

- B-AHB-1: before G2 FAIL (2 differences), G3 FAIL (2 capture discrepancies), G10 FAIL (1), G14 FAIL; after G2 PASS,
  G3 FAIL (1 changed model: src/lib/wavedrom.ts), G10 PASS, G14 FAIL (S1). G5, G6, G12 PASS both.
- B-AHB-2: G5, G6, G12 PASS before and after; G8 FAIL both (InterfaceSignalFlow on F4B, phone, +32 px: the other
  job's component); G14 FAIL both (S1); after G3 FAIL (src/lib/wavedrom.ts).
- B-AXI-1: before G1, G5 (40 below floor), G12 (16) and G14 FAIL; after G1, G3, G5 (36 below floor), G6 (54 under
  11 px) and G14 FAIL, G12 PASS. Every G5, G6 and G12 change is in svg@388 or figure@1293.

Per hand-drawn figure (G5 below-floor count and lowest text ratio, G6 phone texts under 11 px, G12 findings and G12 kit
notes), before | after:


**B-AHB-1_AHB_Design_Timing_Mechanics**

| Figure | Before | After |
| --- | --- | --- |
| AHB Basic Pipelining | G5 bad 0 min 10.89, G6 0, G12 0 (kit 0) | G5 bad 0 min 10.89, G6 0, G12 0 (kit 0) |
| Wait-State Insertion | G5 bad 0 min 10.89, G6 0, G12 0 (kit 0) | G5 bad 0 min 10.89, G6 0, G12 0 (kit 0) |
| WRAP8 and WRAP4 of words from 0x34, drawn on an address ruler | G5 bad 0 min 6.59, G6 0, G12 0 (kit 0) | G5 bad 0 min 6.60, G6 0, G12 0 (kit 0) |
| Three ways to send words from 0x3F8 near the 1KB boundary at 0x400 | G5 bad 0 min 5.92, G6 0, G12 0 (kit 0) | G5 bad 0 min 5.96, G6 0, G12 0 (kit 0) |
| AhbPipelineBurstVisualizer | G5 bad 0 min 5.63, G6 0, G12 0 (kit 24) | G5 bad 0 min 5.63, G6 0, G12 0 (kit 24) |
| Transfer A's address phase ends at edge 1 and its data phase lasts two | G5 bad 0 min 6.41, G6 0, G12 0 (kit 0) | G5 bad 0 min 6.41, G6 0, G12 0 (kit 0) |
| A single-master AHB system: decoder, multiplexor and the HREADY loop | G5 bad 0 min -, G6 0, G12 0 (kit 56) | G5 bad 0 min -, G6 0, G12 0 (kit 56) |
| HREADYOUT is one slave's output; HREADY is what everyone obeys | G5 bad 0 min -, G6 0, G12 0 (kit 16) | G5 bad 0 min -, G6 0, G12 0 (kit 16) |
| A locked read-then-write sequence | G5 bad 0 min -, G6 0, G12 0 (kit 8) | G5 bad 0 min -, G6 0, G12 0 (kit 8) |

**B-AHB-2_AHB_Pitfalls_and_Deadlocks**

| Figure | Before | After |
| --- | --- | --- |
| InteractiveCode | G5 bad 0 min 6.46, G6 0, G12 0 (kit 0) | G5 bad 0 min 6.46, G6 0, G12 0 (kit 0) |
| Two-Cycle ERROR Response | G5 bad 0 min 10.89, G6 0, G12 0 (kit 0) | G5 bad 0 min 10.89, G6 0, G12 0 (kit 0) |
| AhbPipelineBurstVisualizer | G5 bad 0 min 6.10, G6 0, G12 0 (kit 24) | G5 bad 0 min 6.10, G6 0, G12 0 (kit 24) |
| Two pipelined reads, A and B, with one wait state on A | G5 bad 0 min -, G6 0, G12 0 (kit 16) | G5 bad 0 min -, G6 0, G12 0 (kit 16) |
| An AHB system: decoder, multiplexor and slaves | G5 bad 0 min -, G6 0, G12 0 (kit 16) | G5 bad 0 min -, G6 0, G12 0 (kit 16) |
| Why the ERROR response needs a first cycle with HREADY low | G5 bad 0 min -, G6 0, G12 0 (kit 24) | G5 bad 0 min -, G6 0, G12 0 (kit 24) |
| A locked read-modify-write holds out a higher-priority master | G5 bad 0 min -, G6 0, G12 0 (kit 46) | G5 bad 0 min -, G6 0, G12 0 (kit 46) |
| Lock counter: a locked read and write of A, MAX_LOCK_CYCLES = 4 | G5 bad 0 min -, G6 0, G12 0 (kit 16) | G5 bad 0 min -, G6 0, G12 0 (kit 16) |
| Retiming the multiplexor select to the data phase | G5 bad 0 min -, G6 0, G12 0 (kit 20) | G5 bad 0 min -, G6 0, G12 0 (kit 20) |
| A waited read from S0, with a retimed and an unretimed select | G5 bad 0 min -, G6 0, G12 0 (kit 8) | G5 bad 0 min -, G6 0, G12 0 (kit 8) |
| Where the checkers bind, and where their reports go | G5 bad 0 min -, G6 0, G12 0 (kit 8) | G5 bad 0 min -, G6 0, G12 0 (kit 8) |
| Triage path from a failing assertion to a fix | G5 bad 0 min -, G6 0, G12 0 (kit 16) | G5 bad 0 min -, G6 0, G12 0 (kit 16) |
| An INCR4 read cancelled after ERROR on its second beat | G5 bad 0 min -, G6 0, G12 0 (kit 6) | G5 bad 0 min -, G6 0, G12 0 (kit 6) |

**B-AXI-1_AXI_Channel_Architecture**

| Figure | Before | After |
| --- | --- | --- |
| AXI VALID/READY handshake: one transfer | G5 bad 0 min 7.79, G6 0, G12 0 (kit 0) | G5 bad 0 min 7.79, G6 0, G12 0 (kit 0) |
| AxiChannelHandshakeVisualizer | G5 bad 0 min 6.25, G6 0, G12 0 (kit 0) | G5 bad 0 min 6.25, G6 0, G12 0 (kit 0) |
| AW handshake and WLAST handshake both lead to BVALID; AR handshake lea | G5 bad 4 min 1.05, G6 0, G12 16 (kit 0) | G5 bad 0 min 9.61, G6 12, G12 0 (kit 0) |
| Complete AXI write transaction | G5 bad 16 min 1.22, G6 0, G12 0 (kit 0) | G5 bad 16 min 1.22, G6 0, G12 0 (kit 0) |
| Complete AXI read transaction | G5 bad 16 min 1.22, G6 0, G12 0 (kit 0) | G5 bad 16 min 1.22, G6 0, G12 0 (kit 0) |
| figure | G5 bad 4 min 14.95, G6 0, G12 0 (kit 0) | G5 bad 4 min 9.49, G6 42, G12 0 (kit 0) |
| One write and one read, named | G5 bad 0 min -, G6 0, G12 0 (kit 22) | G5 bad 0 min -, G6 0, G12 0 (kit 22) |
| The deadlock in the IHI0022E A3.3.1 Caution | G5 bad 0 min -, G6 0, G12 0 (kit 16) | G5 bad 0 min -, G6 0, G12 0 (kit 16) |

Only B-AXI-1 svg@388 (G5 4 to 0, G6 0 to 12, G12 16 to 0) and figure@1293 (G6 0 to 42) changed a result; the lead said
to ignore both, so the change is kept. Elsewhere the lowest text ratio moved by at most 0.04 and stayed far above the
floor. "Complete AXI write/read transaction" (@459, @505) have 16 below-floor samples before and after: the "0x1000"
and data labels at 390 crossed by the hatching, which was already there before this edit.

### Gate per embed (--only, unmodified runs after the commit's edit)

- B-AHB-1 ProtocolWaveform@138: 10 of 11 PASS; G14 first drawing pixels 0.00% (S1).
- B-AHB-1 ProtocolWaveform@169: 10 of 11 PASS; G14 0.00% (S1).
- B-AHB-2 ProtocolWaveform@427: 10 of 11 PASS; G14 0.00% (S1).
- B-AXI-1 ProtocolWaveform@178: 10 of 11 PASS; G14 0.00% (S1).
- B-AXI-1 ProtocolWaveform@459: G5 FAIL (16 below floor, min 1.22:1, the same 16 as before the edit), G14 0.00% (S1).
- B-AXI-1 ProtocolWaveform@505: G5 FAIL (16 below floor, min 1.22:1, the same as before), G14 0.00% (S1).

### Process notes

One of my scratch browser jobs (two figure screenshots) ran while my own B-AHB-2 retry gate held a slot, so for a few
minutes two of my browser jobs ran at once. The machine had over 40% memory free throughout.

## Closing review fixes (reserved heights)

- Fault reported: five of six embeds far from the registry's 438/558. Not a fault: five embeds state their own reserve in the lesson (`placeholderHeight` and `placeholderMobileHeight`, B-AHB-2 also `placeholderTabletHeight`), and the placeholder uses them. Measured with `scripts/measure-lazy-interactive-heights.cjs` on dev (client navigation, placeholder seen), all six are within 0 px (desktop/phone, reserved = rendered): B-AHB-1 @138 364/388, @169 388/460; B-AHB-2 @427 394/466; B-AXI-1 @178 438/558, @459 678/774, @505 588/660. No change made.
- Gate (`--only`, base `822afc439`, dev): @138, @169, @178, @427: 10 of 11 PASS, G14 first drawing pixels 0.00% (S1). @459 and @505: G5 FAIL 16 below floor (min 1.22:1, the same 16 the closing job recorded before its edit) and G14 0.00% (S1). No component file changed in this fix.
