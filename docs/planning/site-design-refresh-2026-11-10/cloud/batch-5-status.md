# Figures batch 5: status

- Not released. Branch `figures/batch-5`, cut from `curriculum-quality-program` at `36a3a3fe` (checkpoint 42), which has
  not moved since. Base commit for every gate run: `36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6`; gate bases of the seven
  lessons in `80d0c357`.
- State after the closing stage (2026-12-10): eight interactives and the shared `WaitForGraph` restyled, 29 embeds in
  7 lessons (F2D index, tasks-functions and ipc; F3B; I-SV-5 mailboxes and semaphores; I-UVM-2B). The lead's rulings
  R1 to R13 are carried out (R14 lists follow-ups outside the batch). Words and behaviour proved unchanged in jsdom
  after every edit. Every closing job captured its embeds at 390 and 1440 in both themes after its last edit and looked
  at the states it changed; every default state, measured after the last edit that touches it, sits on its reserved
  height.
- Review: the batch review's fault V10 and the closing review's fault C1 were fixed and checked closed. Of the batch
  review's 27 minor findings, 16 are closed, answered or accepted by a ruling, V3 and V6 are done except for C4, V7 is
  done for the lesson's directions, and 8 are follow-ups under R14 (V11 to V16, V26, V28). The closing review's 9 minor
  findings (C2 to C10) are open; none was worked in this stage.
- Gate record taken by the closing wrap job on 2026-12-10 (head `efea77ed`): 18 of 29 embeds pass. The 11 failures are
  G14 on unchanged shared or kit drawings (9, accepted under R1) and G5 on text behind the base's scrollers in
  `SubroutineLab` @482 and @604 (2, accepted under R3). No failure is left without a ruling.
- End of the closing stage: `npx tsc --noEmit -p .` exit 0; `eslint` clean on the 14 changed `.ts`/`.tsx`; 9 unit-test
  files, 326 of 326 pass.
- Report: `batch-5.md` in this folder; its "Closing stage (2026-12-10)" section has the rulings, the closing work, the
  gate record, the closing review and what is open. Figure tracker files not regenerated (the lead does that at the
  release). Evidence pruned to the contact and compare sheets of the `close/` folders (not committed).

| Component | Commits | Gates (closing record) | Review | Open |
|---|---|---|---|---|
| `visuals/ipc/WaitForGraph.tsx` (shared part) | `92f1c6b6`, closing `bebf6609`; write-ups `dd13ad68`, `94e133cf` | drawn in `IpcSmellClinic` @562 and @581 (both fail G14 on `ProcessLanes`, not on the graph; R1) | V4, V27 closed (R12) | nothing |
| `visuals/SubroutineLab.tsx` | `8d14af24`, closing `c15614fa`, review fix `87742e46`; write-ups `64da5624`, `9d821ab0`, `efea77ed` | 4 of 6 pass; @482 and @604 fail G5 (text behind the base's scrollers at 390; R3, looked at scrolled on the fixed file) | fault C1 closed; V7, V9 done (R13), V21 not needed; minor C2 open; V15, V16, V26, V28 under R14 | the key's ✓ (C2); V7 remainder (an inout row followed by an input or inout row, computed only) |
| `visuals/FileReadCursorVisualizer.tsx` | `616d81df`, `75d7c6cd`, closing `a56c2130`; write-ups `18aa7634`, `c32ddc20`, `b75f21ae` | 5 of 6 pass; @1382 fails G14 (kit `BlockDiagram`; R1) | fault V10 closed; V22, V23 closed (R11, R7, R8); V6 done except C4; minor C3, C4, C5, C6, C10 open; V11, V28 under R14 | ▼ glyph on the border of the cell above (C3); "Rerun with this fix" look (C5); lock button `transition-opacity` (C4); R8 structure (C6) |
| `visuals/PrintingLab.tsx` | `7a0d419b`, closing `8570e524`; write-ups `4ad4f05d`, `f62abae7` | 3 of 3 pass | V1, V8, V20 closed (R9, R10, R8, R7); minor C6, C8 open | dashed band double edge (C8); R8 structure (C6) |
| `visuals/IpcSmellClinic.tsx` (with `WaitForGraph`) | `6a5aecde`, write-up `d1857f81`; not edited in the closing stage | 1 of 3 pass; @562 and @581 fail G14 (`ProcessLanes`; R1) | V24 accepted (R1) | nothing |
| `visuals/EventMemoryMatrix.tsx` | `5c841848`, closing `baf5470a`; write-ups `0484fe40`, `63b6809d` | 1 of 1 pass | V1, V19 closed (R8); minor C9 open; V16 under R14 | faint 0 ns block in dark mode (C9) |
| `visuals/ReadmemLoader.tsx` | `91d4c591`, closing `a8b78f5b`; write-ups `64f17226`, `49749e14` | 1 of 1 pass | V3 done except C4 (R4); minor C4, C5 open | button padding and weight against `PrintingLab`'s (C4); secondary buttons (C5) |
| `visuals/MailboxSemaphoreGame.tsx` | `731eb87b`, closing `7b27442d`; write-ups `2eb96e3a`, `b91b55c7`, `f48e3c2c` | 2 of 7 pass; @439, @864, @151, @164, @335 fail G14 (`ProcessLanes`; R1) | V1, V5, V18, V25 closed (R6); minor C5, C7 open; V12, V14, V28 under R14 | picked fix and triggered `drv_done` at full strength (C7); Reset button (C5) |
| `visuals/RegionTraceExercise.tsx` | `da98d271`, closing `7e01e074`; write-ups `e1f86574`, `9ceaa07e`, `578ed990` | 1 of 2 pass; @1049 fails G14 (`RegionLadder`; R1) | V2 closed (R5), V3 closed (R4, applied beyond the brief's wording); V17 answered; minor C5 open; V16 under R14 | secondary buttons (C5); confirm R4 on its Check buttons; rung declared from outside the shared ladder |
