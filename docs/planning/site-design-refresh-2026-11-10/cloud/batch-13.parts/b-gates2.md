# gates2 (batch 13, second stage): the gate waits for hydration

Cause and request: `axi-math.md` (H10). The gate opened the lesson's `<details>` before React had hydrated them, and G10
counted React's warning "Extra attributes from the server: open".

## The change

- `scripts/figure-gates/browser.cjs`: `waitForHydratedDetails` waits until every `[data-lesson-article] details` has a
  key that starts with `__reactFiber`. It looks every 100 ms, for 30 s at most.
- It runs once per page, before the first of the two steps that open a `<details>` (`openDetailsForEmptyEmbeds`, then
  `openDetails`). The request named only the second; the first has the same race.
- Past the limit the gate goes on and prints
  `NOTE hydration <width> <theme>: N of M details elements not hydrated after 30 s; opened anyway, ...`.
  The line is in the console output only, not in the JSON report (`scripts/figure-gates.cjs` was not in this job).
- `openDetails` and `waitForHydratedDetails` are now exported. No other gate code changed.
- Three tests in `tests/scripts/figure-gates.test.ts`: it waits for the last element and opens none; it goes on after the
  limit with the note; it does not wait on an article with no details.
- Documents that describe G10: the gate table in `CODEX-TASK-2026-11-19.md`, `REVIEW-QUEUE.md` (two places),
  `FIGURES-PLAN.md` item 13, and "Still open" in `batch-13.md`.

## Measured on B-AXI-2 (15 details, local server, the gate's own functions)

Each run loads 1440 dark and 390 light.

| Case | Page loads | Not hydrated at the start | Wait | React warnings or errors |
| --- | --- | --- | --- | --- |
| Normal load, with the wait | 6 (three runs) | 0 of 15 | 0 to 1 ms | 0 |
| Scripts held back 1.5 s each, no wait | 2 | 15 of 15 | none | 1 per load, naming `SequenceDiagram` |
| Scripts held back 1.5 s each, with the wait | 2 | 15 of 15 | about 3.4 s | 0 |

The three normal runs would have passed without the change too: the machine was not busy. The held-back rows are the
ones that show the fix.

## Gates (`--only`, base `c3e569b0535c`), each with the committed gate and with the new one

- `AxiMemoryMathVisualizer@143`: PASS with both; output equal line for line (two G14 REVIEW notes, S1).
- `figure@191`: PASS with both; output equal line for line.

An `--only` run prints no G10 line, so G10 itself was not run here: the lead's full-lesson gates will show it.

Unit tests of the file: 95 pass. eslint on the two files: clean. tsc: clean.

## Left

- G15 and G16 can still give false findings on a loaded machine; this job did not touch them.
- A `<details>` that comes from raw HTML in a lesson never gets a React key and would cost 30 s per page and a note. A
  search for `dangerouslySetInnerHTML` in `src` and `content` found no such case in a lesson.
