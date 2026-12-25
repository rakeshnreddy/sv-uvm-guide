# waveform (H7): ProtocolWaveform and the WaveDrom skin

Files: src/components/mdx/ProtocolWaveform.tsx, src/lib/wavedrom.ts, tests/lib/wavedrom-skin-scope.test.ts,
tests/components/ProtocolWaveform.test.tsx. Embeds: B-AXI-1 @178, @487, @533; B-AHB-1 @138, @169; B-AHB-2 @427.
No edit of the cut-off earlier run was found in these files.

## (a) Labels crossed at the native pitch (G5): done

- Fault: where the two complete AXI transactions keep WaveDrom's own 40 px column, `0x1000` / `0x2000` (48 px) and
  `OKAY` (41 px) are wider than their cell. They ran over the hatching and over the cell's slanted edges, and the
  three `OKAY` of RRESP ran into each other. The 1.22:1 is the text against the edge stroke, not against the hatching.
- It is not only a 390 fault: the same pitch is drawn at 768, 1024 and 1280 (the columns double only at 1440).
- Fix: at that pitch the data values are 11 px (were 14.67) and sit 1 px higher, so they fit inside their cells
  (`0x1000` 36 px, `OKAY` 30 px). A backing was not used: it would have to cover the cell edges, and in RRESP the
  borders between beats. All values of the two figures take the size, so D0 to D2 are smaller too.
- The other four embeds have no such label at any width: their columns are doubled everywhere, or the address spans
  three columns (@178).
- G5's other findings there, marks at 1.00:1, were a measuring artefact: the channel brackets got their colour from an
  `!important` rule that beats the gate's hide rule, so the gate photographed the same picture twice. The brackets
  (and WaveDrom edges) now read `var(--wd-edge,#0041c4)` in their inline style. The painted colour is the same.

## (b) C12, the skin's class rules: done, with one rule set left outside these files

- A selector that names an ancestor (the text rule's `:where(#svgcontent_N)`) does not match inside a `<use>` copy in
  Chrome. Tried first: the hatching became heavy and black wedges showed. So each class rule names a marker on the
  element itself, `.s1:where([data-wavedrom-part])`; the copy keeps the marker. The specificity does not change.
- Probe: a foreign svg with a `text` and a `path` for each of the skin's 27 classes. The page's rules changed 52 of
  the 54 before, 15 after.
- Those 15 are `path.s1` to `path.s16` (without s6). They come from the course's own sheet, src/lib/wavedrom-surface.ts
  (`path.s1.s1{...}`), not from the skin. That file was not in this job. No element outside a waveform on the four
  pages carries one of these classes. The same marker would close it.
- Captures against the live base, both themes: at 1440 all six embeds have 0 pixels differing (channel difference
  over 8). At 390, @169 and @427 have 0; @138 has 0 in light and 3 in dark (the card's corner); the three B-AXI-1
  embeds differ only in the text of (a) and (c).
- /practice/waveform-studio at 390 and 1440, both themes: 14 text nodes, 14.6667px Helvetica 400, svg 440 x 200, no
  page error, 0 pixels differing, before and after. All 8 samples at both widths (one theme): text and fonts the same,
  0 pixels differing. The studio keeps the native pitch and 14.67 px values, so its AXI write and read samples still
  show the crossed labels of (a); the ruling is that it draws as before.
- WebKit (Playwright), B-AXI-1 at 390: the captured write transaction draws correctly. Firefox timed out; not checked.

## (c) C11, names at 390: one fixed, one recorded

- @178: the first view cut 5.4 px off `AWVALID && AWREADY`. When the first scroll to the bracket cuts the longest name
  by 8 px or less, the signal names take 13.5 px (were 14.67) under 640 px. The name is whole; the scroll position
  (16 px), the bracket and edge 3 stay as they were.
- @427 (S17, recorded): the first view starts at scroll 176 of a 600 px drawing in a 338 px screen, so that the
  bracket over columns 3 and 4 shows; the names lie to the left. The base is the same. The names (100 px) and the
  bracket's end (500 px) do not fit one screen without restructuring the scroller. @169 is cut the same way (scroll 96).

## Heights (default state, px)

Reserved = rendered = base: @178 558 / 438, @487 774 / 678, @533 660 / 588, @138 388 / 364, @169 460 / 388,
@427 466 / 394 (390 / 1440).

## Gate per embed (--only, after the last edit)

| Embed | Result | G5 |
| --- | --- | --- |
| B-AXI-1 @178 | 10 of 11 PASS; G14 0.00% (S19) | 0 below floor, texts min 7.79:1, marks min 3.67:1 |
| B-AXI-1 @487 | 10 of 11 PASS; G14 0.00% (S19) | 0 below floor (16 in batch 12), min 7.79:1, 3.67:1 |
| B-AXI-1 @533 | 10 of 11 PASS; G14 0.00% (S19) | 0 below floor (16 in batch 12), min 7.79:1, 3.67:1 |
| B-AHB-1 @138 | 10 of 11 PASS; G14 0.00% (S19) | 0 below floor, min 10.89:1, 3.67:1 |
| B-AHB-1 @169 | 10 of 11 PASS; G14 0.00% (S19) | 0 below floor, min 10.89:1, 3.67:1 |
| B-AHB-2 @427 | 10 of 11 PASS; G14 0.00% (S19) | 0 below floor, min 10.89:1, 3.67:1 |

An earlier round, before the bracket edit and under a load of about 200, also gave G2 differences at @533 and @138;
both pass in this round. The probe found every text string the same as the base. The full-lesson gate will count
src/lib/wavedrom.ts as a changed model (G3), as in batch 12.

## Checks

Unit tests: the four waveform files pass; the AXI and AHB model tests passed before the bracket edit. eslint 0 on the
four files; tsc 0. Looked at: before/after sheets of @178 and @533 (390, both themes), @487 (390 light), @533 (1440
dark), the studio (390 light), and @487 at 768. The rest was compared by pixels only.

## Process

The load stayed at 50 to 250 for most of the job, from other projects. After the six waits the browser jobs ran one
at a time anyway; swap, memory and disk were inside the limits. The BEFORE captures are from the live site (the base's
code): the first set, from the dev server, was cut off by its time limit.
