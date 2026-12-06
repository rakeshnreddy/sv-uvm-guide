# Antigravity lane: the 2026-12-06 task list

## Launch

Before launching:

1. The run of `agy-backlog-tasks-2026-12-04.json` has finished (one driver at a time: both share the Gemini pool,
   and the Mac's memory is the limit).
2. Claude has reviewed the 2026-12-04 branch and merged it into `curriculum-quality-program`, and that branch is
   pushed. The new branch is cut from `origin/curriculum-quality-program` when the worktree is first created, so
   what is not pushed is not on it. Two things depend on this: the `KIT-OVERLAP-COMPONENTS` tasks need
   `tests/lib/block-diagram-overlap.test.ts` and `tests/lib/diagram-kit-mdx.ts` (from `KIT-OVERLAP-CI`; until they
   are on the branch the driver skips those tasks and leaves them pending), and the `KIT-FOCUS` tasks edit lessons
   whose diagrams the `KIT-REQUESTS` tasks changed, so cutting after that merge avoids conflicts.

Then, from the repository root (`antigravity/backlog-2026-12-04` stays as it is):

```bash
python3 docs/curriculum-quality/workflows/agy-backlog.py \
  --tasks docs/curriculum-quality/workflows/agy-backlog-tasks-2026-12-06.json \
  --branch antigravity/backlog-2026-12-06 \
  --base origin/curriculum-quality-program \
  --worktree ../sv-uvm-guide-agy-2026-12-06 \
  --state-dir "<claude project dir>/tools/agy-backlog-2026-12-06" \
  --weekly-stop 50
```

`<claude project dir>` is the Claude Code project folder of this repository (the one that holds `tools/agy-backlog`
for the first run). Add `--list` to print every task, agy call and check without calling agy. Stop the run by
creating `STOP` in the state folder. The editing model of the `KIT-FOCUS` tasks can be changed with
`--judge-executor`, the reviewer with `--judge-reviewer`.

## What is in the list (95 tasks, in this order)

| Group | Tasks | Profile | Models |
|---|---|---|---|
| `KIT-OVERLAP-COMPONENTS-1` to `-4` | 4 | full | Gemini 4 Neon plans and reviews, Gemini 4 Carbon edits |
| `KIT-FOCUS-01` to `-91` | 91 | judge (new) | Claude Opus 5.5 (`claude-opus-5-5-high`, Antigravity's Claude pool) edits, Gemini 4 Neon high reviews |

### KIT-OVERLAP-COMPONENTS (follow-up to KIT-OVERLAP-CI, TASKS.md row 8)

`tests/lib/block-diagram-overlap.test.ts` covers 2 of the 15 React components that draw a `<BlockDiagram>`. The
other 13, named in its header, are split into four tasks: each exports the component's diagram spec (a constant or
a pure function the component then calls) without changing what it renders, and adds a test that runs
`containerOverlapWarnings` over every input the component can show. Checks: the overlap test, the components' own
unit tests, eslint on the changed files.

1. AnimatedUvmTestbenchDiagram, UvmVirtualSequencerDiagram, VIPReuseVisualizer, PssIntentMapVisualizer
2. TLMPortConnector, TlmConnectionBuilderVisualizer, ScoreboardConnectorExercise, AnalysisBroadcastVisualizer
3. CallbackTimingVisualizer, MultiAgentCoordinationVisualizer, RALPredictorVisualizer, ScoreboardMatchingVisualizer
4. CounterBenchLab (a Tier 1 component, alone so it can be held back with `--only` while another lane restyles it)

One owner per file: while these tasks are pending, the cloud lane's component batches (track 1) should not take
these 13 components, or the lead holds the overlapping tasks back.

### KIT-FOCUS (track 3 of PLAN-2026-12-06.md)

One task per lesson: set `focus="<node id>"` on an `<ArchitectureDiagram>` only where its caption, `<desc>` or
introducing sentence names one part as the point of the figure (DESIGN.md section 14). Only `<ArchitectureDiagram>`
takes `focus` (DiagramKit.tsx, check-mdx, figure-guard); sequence and timing diagrams are listed in each report
as "n/a". The editor writes one line per kit figure (line, title, focus or "none named", the words that justify
it); the driver checks those lines against the file, the reviewer judges each one against the lesson, and the
lines go into the commit message for Claude's review.

Checks per task: `focus-only` (the file differs from the base only by added focus lines, every existing focus
kept), `figure-guard.py --strict --base <task base commit> <lesson>`, `figure-report`, `check-mdx.mjs --render`,
and `tests/lib/diagram-kit-content.test.ts` with `--maxWorkers 1`.

Counted by script on `curriculum-quality-program` (2026-12-06; 112 lessons, 1123 kit figures, 15 `focus`
attributes on kit figures):

| | Lessons | Kit figures | Architecture | Sequence | Timing | With focus |
|---|---|---|---|---|---|---|
| In scope: Tier 3 (tasks 01 to 25) | 25 | 362 | 127 | | | 1 |
| In scope: Tier 4 (tasks 26 to 40) | 15 | 180 | 98 | | | 0 |
| In scope: Tier 2 (tasks 41 to 91) | 51 | 434 | 221 | | | 0 |
| In scope, total | 91 | 976 | 446 | 258 | 272 | 1 |
| Out: Tier 1 (other lanes edit these files) | 19 | 140 | 73 | 28 | 39 | 13 |
| Out: no architecture diagram (I-SV-2A index) | 1 | 2 | 0 | 2 | 0 | 0 |
| Out: every architecture diagram has a focus (I-UVM-1A index) | 1 | 5 | 1 | 4 | 0 | 1 |

PLAN-2026-12-06.md gives 1127 kit figures and 34 focal parts; this count (the figure guard's tag scanner, code
blocks masked) finds 1123 and 15.

### TASKS.md rows 6 to 17: nothing added

The rows still `todo` with no task in the 2026-12-04 list either need a browser or a decision: `E2E-NON-CI`
(Playwright), `OPERATORS-BASELINE` (a figure-gate baseline from captures), `F2D-FOLDER-NAME` and
`DMA-1-LAB-VERSION` (owner decisions), `F1B-TABLET-21PX` (measured heights, frozen lesson). No work was invented.

## Driver changes for this list (additive; the 2026-12-04 list behaves as before)

- Profile `judge`: one edit call by `--judge-executor`, the driver's checks, up to `--judge-fix-rounds` fixes, one
  review by `--judge-reviewer`; the executor returns `figures` (one item per kit figure). A lesson with no named
  focal part ends as `no-change`. Margin `--margin-judge` (its review is the only Gemini call). Two judge tasks in
  a row whose executor call fails outright stop the run and go back to pending.
- Check kinds `focus-only`, `figure-guard`, `figure-report`; `vitest` takes an optional `max_workers`.
- Optional task field `requires`: paths that must exist on the branch, otherwise the task is skipped and stays
  pending.
- `--list`: prints the tasks, the agy calls and the check commands; calls nothing and creates nothing.
- A judge commit names the model that wrote it in its trailer and carries the figure lines in its body.
