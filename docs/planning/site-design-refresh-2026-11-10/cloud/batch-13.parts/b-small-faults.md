# small-faults: three small faults

Files: src/components/visuals/StreamPackLab.tsx, src/components/visuals/LogicStateDiagram.tsx (`BitEditor`),
src/lib/wavedrom-surface.ts, and a test for each.

## (1) StreamPackLab, code on the dark code screen (S5): done

- The code block that is on screen before and after the reveal was `bg-card`: white in light, card grey in dark. It is
  now the `bg-code-surface text-code-foreground` screen of the lesson's other labs, in both themes, with the thin
  inset shadow other code screens have.
- The last line, the statement to predict, was an indigo gradient plate. S5 allows no gradient on code, and the light
  theme's indigo is too dark an outline there (about 2.8:1, worked out from the tokens). The line now has a flat 10%
  tint and an outline in the screen's own light grey. This changes the dark theme too.
- Where the reveal hands the focus to the bit strip (@1277), the statement's outline rests at the screen's muted grey.
- Measured in both themes: screen rgb(8,10,18), text rgb(234,236,241), outline rgb(234,236,241), at rest
  rgb(165,171,182).
- A first version used `border-code-foreground`. The gate failed it (G17 on @796 and @861: no measurable outline; G14
  on @861: no depth), because it reads only `border-fig-*` outlines and inset shadows. The outline is now
  `border-fig-generic` with its grey set to the code screen's, as ScoreboardMatchingVisualizer does. The painted
  colour is the same.

## (2) BitEditor label: done

- `whitespace-nowrap shrink-0` on the 24 px label. "sel" is a little wider and runs into the 6 px gap; about 5 px stay
  clear before the first bit. The other names (a, b, e) fit as before.
- Before/after captures at 390 and 1440, both themes: @123 differs only inside the label's box (about 980 pixels at
  scale 2); the bits did not move. F2C @95 and F2A index @225 and @1812 have 0 pixels differing.
- F2A index has no base in the list, so its two embeds were compared by captures only, not gated. The captures are of
  the default state: the "sel" editor behind the control tab of those two embeds was not opened.

## (3) wavedrom-surface.ts, the lane rules scoped: done

- Each `path.sN.sN` rule now ends in `:where([data-wavedrom-part])`, the marker src/lib/wavedrom.ts already puts on a
  waveform's own parts. The specificity does not change.
- Probe with a foreign svg holding `path.s1` to `path.s16`: the page restyled 15 of the 16 before, 0 after.
- /practice/waveform-studio and B-AXI-1 @178, at 390 and 1440, both themes, before and after: 14 text and 789 path
  nodes, svg 440 x 200, the same computed stroke, fill and width for one path of each of the 16 classes, no page error.
- Pixels: 0 differing in six of the eight pairs. The studio at 1440 differs only in row 0 of the crop, its top edge
  (613 dark, 609 light). The first "after" picture there had the site's sticky header over it; it was taken again with
  the header hidden, and the "before" was not. I take the row to be that difference; I did not test it.
- New test: the 16 lane selectors match every lane shape of a drawn waveform and no path of another svg.

## Default heights (px, 390 / 1440)

| Embed | Reserved | Rendered |
| --- | --- | --- |
| StreamPackLab @796 | 1444 / 1098 | 1444 / 1098 |
| StreamPackLab @861 | 1452 / 1058 | 1452 / 1058 |
| StreamPackLab @1277 | 1380 / 1030 | 1378 / 1030 |
| LogicStateDiagram F2C @95 | 1294 / 922 | 1294 / 922 |
| LogicStateDiagram F2C @123 | 1413 / 1029 | 1413 / 1030 |
| LogicStateDiagram F2A @225 | 1469 / 953 | 1470 / 954 |
| LogicStateDiagram F2A @1812 | 1494 / 1049 | 1495 / 1049 |

The LogicStateDiagram figures are the captures' height at scale 2, halved. Their size is the same before and after.

## Gate per embed (--only, after the last edit)

| Embed | Result | G5 |
| --- | --- | --- |
| F2A operators @796 | PASS (0 baseline, 0 new) | 84 texts, min 6.52:1; 24 marks, min 5.10:1 |
| F2A operators @861 | PASS (0 baseline, 0 new) | 36 texts, min 6.51:1; 8 marks, min 6.60:1 |
| F2A operators @1277 | PASS (0 baseline, 0 new) | 104 texts, min 5.34:1; 36 marks, min 5.10:1 |
| F2C flow-control @95 | PASS | 56 texts, min 6.35:1; 24 marks, min 6.03:1 |
| F2C flow-control @123 | PASS | 56 texts, min 6.35:1; 24 marks, min 6.01:1 |
| B-AXI-1 @178 | PASS | 56 texts, min 7.79:1; 28 marks, min 3.67:1 |
| B-AXI-1 @487 | PASS | 108 texts, min 7.79:1; 46 marks, min 3.67:1 |
| B-AXI-1 @533 | PASS | 106 texts, min 7.79:1; 40 marks, min 3.67:1 |
| B-AHB-1 @138, @169; B-AHB-2 @427 | PASS | 0 below floor |

## Checks

Unit tests: 87 pass in seven files. eslint 0 on the six changed files; tsc 0.
Looked at: all three StreamPackLab embeds before and after at 390, both themes, and after at 1440, both
themes; the revealed state of @1277 at both widths and themes, and of @861 before the last change of classes; the
label of @123 at both widths and themes; the studio and @178 after, at both widths and themes. The four
LogicStateDiagram embeds as whole figures were compared by pixels, not looked at.

## Left

- The StreamPackLab "before" run at scale 2 hit its time limit: @796 is there in dark at 1440, but there is no usable
  "before" at 1440 for the light theme or for @861 and @1277.
- One capture run overlapped the gate runs (two browser jobs at once, inside the two slots).
- XCheckLab and DecisionLab have their own `BitEditor`; their labels have no fixed width in the source, so
  this fault does not apply. They were not opened.
