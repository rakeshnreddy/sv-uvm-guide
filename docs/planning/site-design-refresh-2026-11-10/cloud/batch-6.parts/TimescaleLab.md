# TimescaleLab in the new figure look (figures batch 6)

Component: `src/components/visuals/TimescaleLab.tsx`. Commits on figures/batch-6: 3c0b36aa (the restyle), 5d5284ba (log focal ring, cursor gaps at the tick labels), 4a78ac87 (ticks covered by a focal mark hidden, bin edges at full strength, log focal ring drawn outside the dark screen). Test file: one selector in `tests/components/TimescaleLab.test.tsx` (the scaled-delay marker is found by its position, `cy="34"`, not by its old literal amber fill); the expectation is unchanged.

## Idea and focal part per embed

| Embed | Lesson words the figure serves | Focal part (`data-fig-focus`) |
| --- | --- | --- |
| F2D @663 read-time, preset f2d-printing-time | watch which lines of the log change | the log, as the code prints it (`log`): a ring and glow drawn 5 px outside the dark code screen |
| F3A @1151 rounding | the delay always lands on a tick of the element's own precision | the wake tick on the ruler (`wake-tick`): solid cyan tick and dot with a soft glow; the scaled delay is a hollow neutral ring |
| F3A @1264 two-modules | each module rounds to its own precision; a finer precision elsewhere does not help a coarse module | the u_slow lane and its wake diamonds (`u-slow-lane`), present in the default state |
| F3A @1666 read-time | the %t column uses the Table 20-3 defaults | the time readings table (`time-readings`), neutral raised glass; the current row in cyan fill |
| F3A @1975 read-time, make it work | %t is the only column that stays comparable | the time readings table (`time-readings`) |
| F3A @2182 which-unit | predict the unit of module b; notice which rule decides | the resolved-units table (`resolved-units`); the b row in cyan fill |
| F3A @2359 global-precision | one file can change it | the comparison table (`comparison`), shown once both predictions are made |
| F3A @2677 cross-scope | follow the value across the package boundary | the crossing value chip (`crossing-value`) in indigo (a multi-bit value), shown after the reveal |

One focal part per embed; the read-time lab chooses between the log and the readings table by preset (F2D is about the log, F3A about the %t column).

## What changed

- Figure stage: `fig-panel` on the lab frame; opaque screens behind the three SVG drawings (TickRuler, AbsoluteAxis, TripleRuler) with the well rim; rulers, ticks and leaders in `stroke-fig-generic`.
- Colour now carries one meaning each. Cyan is the active thing: the wake tick, the u_slow wake diamonds, the current reading row, the $time bin that is hit, the "now" cursor. Indigo is the value that crosses the package boundary. Emerald is right or robust, rose is wrong or a decoy. Neutral glass is everything else.
- Literal colours removed: amber scaled-delay marker (now a hollow neutral ring), emerald wake tick (now cyan), violet u_slow diamonds (now cyan, the focal part), amber "now" cursor (now cyan), emerald $time bin (now cyan fill), amber crossing chip (now indigo), emerald read-time reveal panel (now neutral glass), amber "contributes" and "Fragile" verdicts (now neutral), amber decoy and rejected verdicts (now rose), emerald "unchanged" and amber "changed" cells (now muted and foreground), amber missing-unit cells (now muted). Range and checkbox accents use `accent-primary` in place of `accent-cyan-500`.
- Code and log stay on the dark code screen with no tint.
- Pressed suspects and chosen fixes use `border-primary bg-muted`; buttons keep the site looks and `min-h-10`.
- The TripleRuler cursor has gaps where it crosses the two tick-label bands, so it never strikes through a number; a tick that a focal mark covers (the wake tick, a row tick under the cursor) is hidden instead of drawn underneath.
- Phone legibility: below 640 px the TickRuler and TripleRuler draw at 1.25 times their width (minimum widths 450 and 525 px, inside the existing scrollers) so their 9-unit text reaches 11 px; the AbsoluteAxis keeps its size and sets its text to 11 px below 640 px, with the axis labels and caption moved 1.5 and 2 units to keep clear of each other.
- Tables that became focal parts gained a border; a `-my-px` on each table keeps the height unchanged.

## Proof that words and behaviour did not change

jsdom, base 196de72c against the final component: the eight embeds' props, ten seeded walks of up to 120 actions each (clicks, typed text and numbers with blur, selects, ranges); every element with its own text or an aria-*, role, title, test id, name, for, type, value, open, hidden, disabled, tabindex, href, min, max, step or id attribute is compared in document order, with live control state, last focus and the whole text. 9,680 compared states, 0 differences (on 3c0b36aa and again on 4a78ac87; the second run printed its result and vitest then reported a 600 s test timeout, with the machine's load average above 150). The harness found 2,734 differing states out of 9,680 when five revealed-state phrases were altered on the base side. `<defs>` are skipped (new gradient ids) and nesting depth is not compared (the u_slow labels moved into the focal group).

Unit tests: 245 of 245 in `tests/components/TimescaleLab.test.tsx` on the final file; with the lazy-heights and a11y-phase0 tests they passed on 3c0b36aa. eslint clean on both files.

## Heights (CSS px, both themes measured equal)

Default state, before and after, against the reserved height:

| Embed | 390 before | 390 after | 1440 before | 1440 after |
| --- | --- | --- | --- | --- |
| F2D @663 | 1739 | 1739 | 1463 | 1463 |
| F3A @1151 | 1048 | 1048 | 738 | 738 |
| F3A @1264 | 1550 | 1550 | 1050 | 1050 |
| F3A @1666 | 1870 | 1870 | 1365 | 1365 |
| F3A @1975 | 2247 | 2247 | 1757 | 1757 |
| F3A @2182 | 1542 | 1542 | 1093 | 1093 |
| F3A @2359 | 1240 | 1240 | 815 | 815 |
| F3A @2677 | 1507 | 1507 | 1084 | 1084 |

Operated states that grow, all at 390 only and all from the 1.25 times phone drawing of a ruler whose 9-unit text was under 11 px:

- read-time with the TripleRuler, +38 px: @663 after locking in 1920 to 1958 and after revealing every moment 2080 to 2118; @1666 2041 to 2079 and 2001 to 2039; @1975 2379 to 2417 and 2339 to 2377.
- rounding with the TickRuler: the drawing is 126 units high, so it grows by 31.5 px at 390; there is no BEFORE capture of that state to measure against (AFTER: 1785 px after locking in).

Every 1440 state compared (20 of 24 F2D states and 16 of 20 F3A states in common with BEFORE) kept its height.

## Gate results (`--only`, base 196de72c, run on 4a78ac87 unless noted)

The machine's load average stayed between 60 and 170 through the gate runs (other jobs), and many runs ended with "Browser measurement incomplete" (screenshot, scroll or wait timeouts). Every run below is an unmodified `node scripts/figure-gates.cjs <lesson> --base 196de72c --url http://127.0.0.1:3210 --only 'TimescaleLab@<line>'`.

| Embed | Result on the final code | Failing gates and what they name |
| --- | --- | --- |
| F2D @663 | FAIL, incomplete (two tries) | G11 to G16 incomplete (screenshot timeouts); G5 texts min 1.95:1, 2 below floor (parts of the TripleRuler "now" label), 4 unmeasured, marks min 4.23:1; G6 no phone samples (incomplete); G17 default focal part has no measurable outline (11 views). On 5d5284ba a complete run failed only G5 and G17 (the log ring measured 2.81:1 inside the dark screen in light); G12 passed there after the cursor gaps. |
| F3A @1151 | FAIL, incomplete (two tries, wait timeouts) | On 5d5284ba a complete run failed only G5: 8 marks at 1.00:1, the generic ticks under the cyan wake tick, which 4a78ac87 hides. |
| F3A @1264 | not complete | one run ended incomplete, the next was stopped when the work stopped; an earlier run was cut by the dev server reloading after an edit. |
| F3A @1666 | FAIL, incomplete | G11 to G16 incomplete (scroll timeouts); G5 texts min 1.95:1, marks min 1.00:1, 50 below floor, 50 unmeasured; G17 revealed focal part has no measurable outline (1 view). A retry was queued and not run. |
| F3A @1975 | FAIL, 1 of 11 | G5: 41 marks at 2.75:1 (the TripleRuler precision minor ticks, `stroke-fig-generic` at opacity 0.6), 6 lines at 1.00:1 (not identified), the "now" label text at 1.95:1 dark and 2.45:1 light; 54 unmeasured at 390 (inside the drawing's scroller). G14 and G17 pass. |
| F3A @2182 | FAIL, 1 of 11 | G5: 0 below floor, 14 unmeasured at 390 ("1 (all files)" and "Compilation unit", table cells past the scroller's visible width). REVIEW G14 "No drawing isolated" at 1440, both themes (standing ruling S1). |
| F3A @2359 | PASS | REVIEW G14 "No drawing isolated" at 1440, both themes (S1). |
| F3A @2677 | not complete | one run ended incomplete; its retry ran beside the @663 run for a few minutes after a chain hand-off and was stopped; a later retry was not run. |

Type check: `npx tsc --noEmit -p .` on the final tree exited 0 with no errors (an earlier run on 3c0b36aa also had none).

## Decisions a reviewer may overturn

1. The read-time lab names its focal part by preset: the log for F2D @663, the readings table for F3A @1666 and @1975.
2. The log's focal ring is drawn 5 px outside the dark code screen (absolute, no layout change) so the outline is measured against the page, not the screen.
3. Cyan replaces emerald for the wake tick and the hit $time bin, and replaces violet for the u_slow diamonds: they are the active marks, and the lesson's own figure draws the wake tick in cyan.
4. The scaled (unrounded) delay is a hollow neutral ring, not amber: it is a position, not a testbench part.
5. "Contributes" and "Fragile" verdicts are neutral glass; only the culprit or robust fix is emerald and only the decoy or rejected fix is rose.
6. Rulers draw at 1.25 times below 640 px, so operated read-time and rounding states grow at 390 (listed above); the alternative was larger SVG font units, which would change the drawing at 1440 too.
7. The TripleRuler cursor is drawn with gaps at the tick-label bands rather than moved behind the labels.

## Unresolved

1. Gate runs on the final commit are incomplete for @663, @1151, @1264, @1666 and @2677 because of machine load; they need a run on a quieter machine.
2. TripleRuler precision minor ticks are at 2.75:1 (G5 floor 3): `stroke-fig-generic` with `strokeOpacity="0.6"`; full strength would pass but makes minor and major ticks alike. Not changed.
3. The TripleRuler "now" label measures 1.95:1 (dark) and 2.45:1 (light) on its later parts ("units → $time", the number); the cause is not established. At 1440 the drawing in the read-time reveal panel is wider than its column and its right side, label included, sits behind the scroller (seen at 32 ns on @1975); whether BEFORE did the same was not checked.
4. Six 1.00:1 lines remain on @1975 (not identified; likely the precision minor ticks under the cursor).
5. G17: the F2D log ring outside the screen was not measured in an incomplete run; the readings table on @1666 had no measurable outline in one view. Both need a complete run before a ruling.
6. G5 unmeasured cells behind the which-unit table's scroller at 390, the same kind as batch 5's ruling on text behind the base's scrollers.
7. AFTER captures: the round-1 set (commit 3c0b36aa) holds 24 F2D captures and 77 F3A captures in the predict-reveal states at 390 and 1440, both themes (11 F3A captures timed out; part of the 1440 light pass was stopped to free the browser slot). There is no capped walk and no capture of the final commit in `after/`; after round 1 the cursor gaps, hidden covered ticks, full bin edges and the log ring position changed.
8. Kit parts keep their own look (S8): PredictionPrompt, CodeTrace, SegmentedControl, ReorderList, HintLadder. No kit request filed.

## Review fixes

Commit 238f134d, on the four faults of the independent review. Words, aria values, roles, test ids and behaviour are unchanged (unit tests below); all new layout is below 640 px except the table frames.

1. **F3A @1975, TripleRuler cut at 390 (fixed).** Below 640 px the ruler is back at the base's 420 px (one unit per pixel at 390, as BEFORE), and its text is set to 11 px there (the rule the AbsoluteAxis already used), in place of the 1.25 times drawing. The "now" label goes to the side of the cursor that keeps it inside the part of the drawing its scroller shows (the scroller's width is measured; at 640 px and up the base rule is unchanged). Below 640 px the label sits 2 units lower (it crossed the screen's top edge at 11 px) and the top row's name 6 units lower, so the two keep clear. Measured at 390 on the reveal: drawing 420 in a 298 px scroller, text 11 px, the cursor at 26 ns, the hit bin and the whole label in view; the 30 and 40 labels and bins 3 and 4 behind the edge, as in BEFORE. Moment 1 (1.3 ns), whose label BEFORE and round 1 both cut at the edge, now shows it whole.
2. **F3A @1151, TickRuler cut at 390 (fixed).** Back at 360 px below 640 with 11 px text. At 390: the wake tick at 202 to 218 px of a 298 px view, the 2.9 ns tick and the whole caption in view; only the 3 ns tick label sits behind the edge, as in BEFORE.
3. **F3A @1264, AbsoluteAxis off its screen at 390 (fixed).** Below 640 px the axis is composed for the width it has: its viewBox is as wide as its scroller (300 to 360 units) at one unit per pixel, so its 11 px text stays 11 px. Which wake labels show is still decided on the 360-unit drawing, so no label comes or goes with the width. The u_slow name sits 2 units higher below 640 px (its descenders met the wake labels). At 390: 306 units in a 306 px scroller, nothing scrolls or is cut, both lane ends, the axis to 30 and both u_slow wake labels in view. Height 154 px as before. BEFORE also cut the right 54 units at 390 (its '3 times' axis ran to 50, the 50 label behind the edge).
4. **Tables scroll 1 px up and down (fixed).** The `-my-px` on the three tables is gone. The scroller carries the payback as `!-mb-0.5` (`tableFrame`); it has to be important because a parent's `space-y` sets margin-bottom to 0 on every child after the first, which a first try without it showed (+2 px). Measured in every captured state of every embed at 390 and 1440, both themes: scrollHeight equals clientHeight on every table scroller.

Heights: every predict-reveal state with a BEFORE capture (F2D @663, F3A @1666 and @1975, 390 and 1440, both themes, 58 states) now has BEFORE's height exactly, so the +38 px and +31.5 px growth of round 1 is gone. The default heights of the other five embeds match the table above at 390 and 1440.

Checks: 245 tests in `tests/components/TimescaleLab.test.tsx` and the a11y-phase0 test pass (259), `tests/components/lazy-mdx-heights.test.ts` passes (28), eslint is clean. AFTER captures of the final code: `test-results/design-previews/batch-6/TimescaleLab/after-fix/` (F3A 112 and F2D 24 captures, 0 errors; each capture records every scroller's sizes, clipped text and overlapping text boxes in `index.json`). I looked at the 390 captures of the four faulted states in both themes.

Gate lines (base 196de72c, `--only`, on 238f134d; every run complete, none incomplete; `npx tsc --noEmit -p .` exits 0):

- F2D @663: FAIL 1 of 11, G5 636 texts (min 1.95:1), 224 marks (min 1.00:1), 12 below floor, 28 unmeasured.
- F3A @1151: FAIL 1 of 11, G5 80 texts (min 6.07:1), 48 marks (min 1.00:1), 2 below floor.
- F3A @1264: FAIL 3 of 11. G5 76 texts (min 5.33:1), 92 marks (min 2.25:1), 18 below floor. G12 6 findings "u_slow / line (label intersects a painted mark)", only at 768, 1280 and 1440, where the drawing is round 1's unchanged (the fix is below 640 px). G17 32 findings: the u_slow lane line (`stroke-fig-generic`, 2.24 to 2.91:1) and the wake diamonds (2.48 to 2.61:1) as the focal outline, with the same values at 390 as at 768 to 1440. Round 1 never completed a gate run on this embed, so these three are first seen here; none comes from these fixes. Not chased: they are outside the four faults.
- F3A @1666: FAIL 1 of 11, G5 256 texts (min 1.95:1), 216 marks (min 1.00:1), 53 below floor, 32 unmeasured.
- F3A @1975: FAIL 1 of 11, G5 268 texts (min 1.95:1), 204 marks (min 1.00:1), 53 below floor, 32 unmeasured (round 1: the same kinds, Unresolved 2 to 4).
- F3A @2182: FAIL 1 of 11, G5 0 below floor, 14 unmeasured (cells behind the table's scroller at 390, Unresolved 6); REVIEW G14 "No drawing isolated" at 1440, both themes (S1).
- F3A @2359: PASS; REVIEW G14 "No drawing isolated" at 1440, both themes (S1).
- F3A @2677: PASS; REVIEW G14 "No drawing isolated" at 1440, both themes (S1).

Not fixed:

- F2D @663 at 390: at 10 ns of a 12-unit span the TripleRuler's cursor sits at 331 units, behind the edge of a 298 px view, and the label, kept at the cursor, is cut. BEFORE draws the same. Composing the ruler to its scroller's width like the AbsoluteAxis would show it, but crowds the tick labels of long spans (labels up to five digits every 24 units); not done.
- No scroll cue on the ruler scrollers: a hint line would add words. BEFORE had none either.
- At 1440 the top row's name and the "now" label still nearly touch when the label runs over the name (as in BEFORE; the gate's text boxes overlap by about 9 px).
