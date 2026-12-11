# Figures batch 5: status

- Not released. Branch `figures/batch-5`, cut from `curriculum-quality-program` at `36a3a3fe` (checkpoint 42). Base
  commit for every gate run: `36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6`; gate bases of the seven lessons in `80d0c357`.
- State: eight interactives and the shared `WaitForGraph` restyled, 29 embeds in 7 lessons (F2D index, tasks-functions
  and ipc; F3B; I-SV-5 mailboxes and semaphores; I-UVM-2B). Words and behaviour proved unchanged in jsdom against the
  base in every component. Independent review: 1 fault, fixed and checked closed; 27 minor findings (V13, the shared
  prediction step's focus loss, predates the batch and is in no row below).
- Gate record taken by the wrap job on 2026-12-10 (head `c32ddc20`): 13 of 29 embeds pass. Failures: G14 on unchanged
  shared or kit drawings (9), G5 on the `FileReadCursorVisualizer` ▼ glyph (2) and on text behind scrollers in
  `SubroutineLab` (2), G17 on focal parts the gate does not sample (3).
- End of job: `npx tsc --noEmit -p .` exit 0; `eslint` clean on the 14 changed `.ts`/`.tsx`; 9 unit-test files, 323 of
  323 pass.
- Not seen after the edit: `PrintingLab`, `EventMemoryMatrix` and `MailboxSemaphoreGame` have no AFTER capture and no
  height measured after their edits.
- Report: `batch-5.md` in this folder. Figure tracker files not regenerated (the lead does that at the release).

| Component | Commits | Gates (wrap record) | Review | Open |
|---|---|---|---|---|
| `visuals/ipc/WaitForGraph.tsx` (shared part) | `92f1c6b6`, write-up `dd13ad68` | drawn in `IpcSmellClinic` @562 and @581 (both fail G14 on `ProcessLanes`, not on the graph) | minor V4, V27 | translucent well on the amber card (lead's decision) |
| `visuals/SubroutineLab.tsx` | `8d14af24`, write-up `64da5624` | 4 of 6 pass; @482 and @604 fail G5 (text behind scrollers at 390) | minor V7, V9, V15, V16, V21, V26, V28 | G5 ruling or gate change; title size at 390 (V21); kit `ValueChip` ▲; heights table in its write-up misreads the reserves |
| `visuals/FileReadCursorVisualizer.tsx` | `616d81df`, review fix `75d7c6cd`, write-ups `18aa7634`, `c32ddc20` | 2 of 6 pass; @739 and @1705 fail G5 (▼ glyph), @1382 G14 (kit `BlockDiagram`), @1542 G17 (focal log) | fault V10 closed; minor V6, V11, V22, V23, V28 | ▼ fix (leading check); G17 fix; G14 ruling; "Lock in prediction" look (V6) |
| `visuals/PrintingLab.tsx` | `7a0d419b`, write-up `4ad4f05d` | 2 of 3 pass; @1442 fails G17 (focal log) | minor V1, V3, V8, V20 | no AFTER capture or height after the edit; G17 fix; band text at 390 (V20) |
| `visuals/IpcSmellClinic.tsx` (with `WaitForGraph`) | `6a5aecde`, write-up `d1857f81` | 1 of 3 pass; @562 and @581 fail G14 (`ProcessLanes`) | minor V24 | G14 ruling |
| `visuals/EventMemoryMatrix.tsx` | `5c841848`, write-up `0484fe40` | 0 of 1 pass; @887 fails G17 (default state: the asked cell is a button) | minor V1, V16, V19 | no AFTER capture or height after the edit; G17 fix |
| `visuals/ReadmemLoader.tsx` | `91d4c591`, write-up `64f17226` | 1 of 1 pass | minor V3 | "Check …" button look (lead's decision) |
| `visuals/MailboxSemaphoreGame.tsx` | `731eb87b`, write-up `2eb96e3a` | 2 of 7 pass; @439, @864, @151, @164, @335 fail G14 (`ProcessLanes`, from the code) | minor V1, V5, V12, V14, V18, V25, V28 | no AFTER capture or height after the edit (`mx-1`, `mx-1.5`); G14 ruling; focal weight (V5) and focal after grading (V25) |
| `visuals/RegionTraceExercise.tsx` | `da98d271`, write-ups `e1f86574`, `9ceaa07e` | 1 of 2 pass; @1049 fails G14 (`RegionLadder`) | minor V2, V3, V16, V17 | G14 ruling; step card against the rung (V2); tracker lists it new look already |
