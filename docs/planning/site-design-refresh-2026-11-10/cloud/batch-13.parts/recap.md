# Batch 13, job recap (H1)

An earlier run left edits in all five files. They were read, checked and kept; one change was added to the
immediate-vs-concurrent picture (below). Everything here was measured in this run.

## What changed

- **`VISUAL_RECAP_GRID_CLASS`**: base minimum 280 px to 318 px; the wide minimum stays 360 px. The doc comment says why.
  The unit test in `tests/components/VisualFrameLabels.test.tsx` holds the new value. No other unit test or e2e spec
  names the old one. `DESIGN.md` states only the wide minimum (360), so it was not edited.
- **closure-workflow**: viewBox `4 0 323 178` (was `0 0 330 178`); one font size of 13.1 units for every text (the four
  rows were 0.95em of 12).
- **immediate-vs-concurrent**: font 13.15 units (was 12.65); the line between "checks" and "reports" moved from 250 to
  247.5 with its texts. Added in this run: header baselines 17.5 to 16.75 and the two-line cells spread by one unit,
  because "reports" was 1.4 px from the header outline (now 2.0) and "simple" 0.7 px from "(e)" (now 1.6).
- **advanced-constraints**: viewBox `2 0 296 286` (was `0 0 300 286`); font 12 units (was 11.85).
- A source comparison with x, y, d, viewBox, fontSize and style removed shows no other difference in the three lessons.

## Smallest text (rendered px)

| Picture | 1280 before | 1280 after | 687 after (narrowest cell measured, 318.5) | 640 before | 640 after (one column) | 390 after | 1440 after |
|---|---|---|---|---|---|---|---|
| closure-workflow | 10.64 | 11.32 | 11.29 | 9.73 | 11.60 | 11.60 | 11.60 |
| immediate-vs-concurrent | 10.89 | 11.32 | 11.30 | 10.06 | 11.40 | 11.40 | 11.40 |
| advanced-constraints | 11.02 | 11.31 | 11.29 | 10.07 | 12.00 | 12.00 | 12.00 |

"Before" is the live site. Sweep (`recap-text-sweep.cjs`, after the last edit): 5 lessons, 9 cards, 0 under 11 px at 1280,
in the narrowest two-column cell and in the worst view. Controls: the five F2D cards 11.10 to 11.55 px, I-UVM-1B 11.5 px.
All nine pictures are hand-drawn, so the controls say nothing about kit-drawn cards.

The pictures are not interactives and have no reserved height. At 1280 closure-workflow is 3.3 px taller and
advanced-constraints 3.6 px; immediate-vs-concurrent did not change.

## Gates (`--only`, base 4fe22bf15d47, after the last edit)

| Embed | Result |
|---|---|
| closure-workflow `svg@523` | 10 of 11 pass; G14 pixel floor, light 4.98% (floor 5.5%): S19 |
| immediate-vs-concurrent `svg@896` | 10 of 11 pass; G14 pixel floor, dark 2.37%, light 1.22%: S19 |
| advanced-constraints `svg@1055` | 10 of 11 pass; G14 pixel floor, dark 5.21%, light 4.86%: S19 |

`VisualFrameLabels.test.tsx` 5 of 5; eslint clean on the two TypeScript files; tsc clean.

## Looked at

The three pictures at 1280 (two columns), 640 (one column), 390 and 1440, in both themes. The brief names 700 for one column, but
at 700 the card still has two columns; it is one column from 594 to about 686, so 640 was used.

## Machine

The load average was over 60 for most of this job (other projects). After six waits the browser jobs were run anyway, one at
a time, with swap, memory and disk inside the limits. One capture was started too early at a load of about 250 and stopped.

## Left

Nothing for the three pictures. Kit-drawn cards that still fall under 11 px were not measured here.
