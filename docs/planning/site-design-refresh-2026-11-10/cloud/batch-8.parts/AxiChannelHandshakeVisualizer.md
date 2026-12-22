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
