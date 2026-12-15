# Antigravity lane: the 2026-12-15 task list

The owner asked on 2026-12-15 to delegate tasks to Antigravity. Figures batch 7 holds the machine's one dev server
that week, so this list holds only work that needs no dev server: checks are unit tests, the type check, lint, and
figure-gate runs against the live site through `scripts/browser-slot.sh`.

| Task | What | Proof the driver runs |
|---|---|---|
| `AGY-KEYS-PLAYBACK` | Kit `PlaybackControls`: focus stays in the group when the pressed button becomes disabled (W21, second half) | new jsdom test, kit users' tests |
| `AGY-KEYS-MAILBOX` | `MailboxSemaphoreGame`: focus after a sandbox get; 24 px target for the failing-run button (V12, V14) | jsdom tests |
| `AGY-KEYS-SUBROUTINE` | `SubroutineLab`: 24 px targets; keyboard-scrollable expected log (V15) | jsdom tests |
| `AGY-KEYS-RUNEND` | `RunEndingExplorer` checkbox focus (W22); Play continues past a pending jump (W23) | jsdom tests |
| `AGY-TIMESCALE-U1` | `TimescaleLab`: the focal lane scrolled into view inside its scroller, never the page (U1) | jsdom test |
| `AGY-GATE-G5-CLIP` | G5 measures only what scrolling or clipping ancestors show (R3, T4, U1, S17) | gate unit tests; live gate on F3A `TimescaleLab@1151` and `@1975`, F2D tasks-functions `SubroutineLab@604` must pass G5 (`@1151` fails today) |
| `AGY-GATE-G14-KIT` | G14 leaves out unchanged kit drawings and marked released shared parts when another drawing remains (S1) | gate unit tests; live gate on F2D `TimeSlotTraceVisualizer@280` must pass G14 (fails today) |
| `AGY-FLASHCARDS` | `TASKS.md` row 12: the three decks of removed modules folded into current decks | registry tests, tsc, no reference left |

The driver gained one check kind for this list, `command`: a fixed argument list from the task file (never from the
model), run without a shell in the worktree, passing on its `expect` patterns and failing on its `reject` patterns.

## Launch

After checkpoint 47 is on `origin/curriculum-quality-program` (the branch is cut from it), from the repository root:

```bash
python3 docs/curriculum-quality/workflows/agy-backlog.py \
  --tasks docs/curriculum-quality/workflows/agy-backlog-tasks-2026-12-15.json \
  --branch antigravity/backlog-2026-12-15 \
  --base origin/curriculum-quality-program \
  --worktree ../sv-uvm-guide-agy-2026-12-15 \
  --state-dir "<claude project dir>/tools/agy-backlog-2026-12-15" \
  --weekly-stop 50
```

The weekly stop of 50% Gemini remaining is the owner's line from 2026-12-04, kept until the owner sets another.
Stop the run by creating `STOP` in the state folder. Nothing from the branch reaches main without Claude's review.

## Result (2026-12-15)

- The first task ran on the full profile (Neon plan, Carbon edit, Neon review); from the second on, at the owner's
  request, every task ran lean with `--executor gemini-pro-orchestrator-neon` (one call that plans and edits) and
  the Neon medium reviewer. Each lean task cost 2 to 3 points of Gemini's weekly quota.
- Done and released in checkpoint 48: AGY-KEYS-PLAYBACK, AGY-KEYS-MAILBOX, AGY-KEYS-SUBROUTINE, AGY-KEYS-RUNEND,
  AGY-TIMESCALE-U1, AGY-GATE-G5-CLIP. The lead's review changed two things: the kit transport hands focus to its
  scrubber, or to Next after Reset (not the nearest button: a repeated Enter there stepped back or started playback), and G5 clips an absolutely
  positioned box only at or above its containing block.
- Not run (the lane stopped at 50% Gemini weekly remaining): AGY-GATE-G14-KIT and AGY-FLASHCARDS. To run them, start
  the driver again with the same command; the state folder remembers what is done.
- The hand-drawn figure lane (`codex-figures.py --runner agy`, `agy-figures-tasks-2026-12-15.json`) drew two
  I-UVM-3B figures at about 3 points each, also released in checkpoint 48.
