# Codex figure lane (2026-12-06)

`codex-figures.py` lets the Codex CLI redraw the hand-drawn figures of Tier 1 lessons, one figure per call, under a
driver shaped like `agy-backlog.py`. Codex runs sandboxed (`codex exec -s workspace-write`, effort high): it edits
only the lesson file in the lane's worktree, and cannot commit, start a browser or reach the network. The driver
does all three.

- **Work list.** `codex-figures-tasks-2026-12-06.json`: F4C, F4B, F4A, F3C, F3B, F3A (Tier 1 from the end upward).
  The figures of each lesson come from the figure gate's inventory (`scripts/figure-gates/source.cjs`): hand-drawn
  drawings only, in page order, skipping any already in the figure tokens. Kit figures and interactives are other
  lanes' work, and a scope check fails any call that touches them. F4A has no hand-drawn figures and is skipped.
- **Prompt.** `docs/planning/site-design-refresh-2026-11-10/CODEX-TASK-3-2026-12-06.md`, filled in per figure.
- **Browser jobs.** Codex asks for them with a one-line file in `<worktree>/.browser-queue/` (`capture <id>`,
  `capture <id> --states all` or `gate <id>`); the driver runs them through `scripts/browser-slot.sh` and answers
  with `<name>.log` and `<name>.done`. Before the first figure of a lesson it takes the BEFORE capture and, if
  missing, the gate's base capture (committed on its own).
- **After each call.** Strays outside the lesson are reverted; then the scope check, `check-mdx --render`, the gate
  with `--only`, and `git diff --stat`. Pass: one commit, `WIP figures (Codex): <lesson>, <figure id>`. Fail: the
  output goes back to Codex, at most three calls a figure; then the lesson is restored and the figure is "stuck".

## Launch

The worktree must exist on a branch of its own, and the dev server on `--url` must serve that worktree (capture
ids are source lines). Nobody else should load its pages while Codex runs.

```
python3 docs/curriculum-quality/workflows/codex-figures.py --worktree <lane worktree> --url http://127.0.0.1:3210
python3 docs/curriculum-quality/workflows/codex-figures.py --worktree <lane worktree> --list        # plan only
python3 docs/curriculum-quality/workflows/codex-figures.py --selftest                              # no browser
```

Useful options: `--only-lesson F4C`, `--max-figures 1` (the first real run), `--base <commit>` (kept in the state
after the first run), `--effort medium|high|xhigh`, `--retry F4C_Clocking_Blocks:3`, `--no-render`.

## State, pause and stop

State lives in `<claude project dir>/tools/codex-figures`: `status.json`, `summary.md`, `run.log`, `jobs/` (each
check and browser job's output) and `transcripts/` (prompt, JSON events, stderr and final message of every call).
A rerun resumes where it stopped.

- `touch <state>/PAUSE`: no new figure starts and no new browser job runs (Codex waits) until the file is removed.
  Use it while a release gate runs.
- `touch <state>/STOP`: the run ends after the current figure. Remove the file before the next launch.
- Ctrl-C or SIGTERM: stops at once; the lesson goes back to its last commit and the figure stays pending.
- A usage limit reported by Codex stops the run the same way.

## What the reviewer gets

One commit per figure on the lane's branch. `summary.md`: per lesson, the counts; per figure, its status, number of
calls, commit, the gate's last line, the gate's REVIEW and KNOWN lines, and Codex's final message (what changed and
why, the focal part, the images it looked at, anything to check). Images are under
`test-results/design-previews/codex/<lesson>/` in the worktree: `before/` and `draw/<n>/` with contact sheets and
before | after sheets. Nothing is pushed; the lead reviews and merges.
