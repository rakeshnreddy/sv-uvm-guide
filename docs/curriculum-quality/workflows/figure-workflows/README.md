# Figure workflows

Copies of the Claude Code Workflow scripts that redraw this site's figures in the new figure look, kept here so a
new session or agent can run them. They were written for the 16 GB Mac that hosts the project; the machine rules in
`../RESTART.md` apply (one dev server on port 3210, at most two browser jobs through `scripts/browser-slot.sh`,
Vitest with `--maxWorkers 2`, a watchdog on swap and disk).

| Script | What it does | Args |
|---|---|---|
| `figures-batch.js` | One batch of old-look interactive components: shared parts first, then one Opus worker per component (two at once), three budgeted reviewers on rendered pages, fixes, a write-up, the branch pushed. It never touches `main` or `curriculum-quality-program`. | `batch-7-args.json`, `batch-8-args.json` |
| `figures-close.js` | A batch's closing stage: the lead's rulings carried out one file per job, gated and captured, on the batch branch. | written per batch from the batch's review notes (see `cloud/batch-6.md` for the last one) |
| `figures-close-lessons.js` | The closing stage of a hand-drawn batch (first used for batch 10): one job alone fixes gate faults, with a test both ways for each change; then the lead's rulings are carried out one lesson group per job, a budgeted reviewer looks at the rendered pages, faults are fixed and checked, and the write-up is extended. It takes its own port (`args.port`). | the lead's rulings (`decisions`), a `gateJob` and a list of lesson `jobs`, written per batch (see `cloud/batch-10.md`) |
| `figures-lessons.js` | Hand-drawn figures, one Opus worker per lesson file (the method of cloud batch 3). The Antigravity lane (`../codex-figures.py --runner agy`) does the same job on Gemini. | a list of lessons and figures |

## Running one

1. Copy the args file and fill in the three folders: `root` (the repository checkout), `wt` (the batch worktree,
   created by the script from `from` if it does not exist), and `tools` (a state folder outside the repository; the
   script keeps its dev server script, logs and gate bases there).
2. Start it with the Workflow tool: `scriptPath` set to the script, `args` set to the filled-in JSON.
3. When it ends, review its write-up and the rendered pages, write the lead's rulings, run the closing stage,
   then release with `../checkpoint-release.sh` (the files listed explicitly). Nothing reaches `main` before that.

## Where things stand (2026-12-15, after checkpoint 48)

- Batch 7 (nine components that finish 10 lessons) has not run: a first run was stopped in its setup stage. Start
  it from checkpoint 48 with `batch-7-args.json` (branch `figures/batch-7b`).
- Batch 8 (`batch-8-args.json`) follows batch 7 and its closing stage.
- The order of all remaining figure work: `docs/planning/site-design-refresh-2026-11-10/FINISH-PLAN-2026-12-15.md`.
