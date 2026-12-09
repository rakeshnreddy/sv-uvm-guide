## RaceDebugChallenge

Commit `8b5ab9d1`. File: `src/components/visuals/RaceDebugChallenge.tsx`. Base commit for every gate run:
`42ed5f9d484baa03af8888fb2a46a505ab9e8234`. The kit parts it uses (`CodeTrace`, `FidelityBadge`, `ValueChip`) were
not edited. No test was changed.

### Idea and focal part

- F3C `index.mdx` @1062, `<RaceDebugChallenge />` (the only embed). The words before it: "You will meet this race as
  a scoreboard error that only some runs show. Find the culprit line, then choose a fix. The model reruns every
  legal order and grades the fix twice". The words after it: "The culprit is the testbench's `din = 7`" and which
  fixes pass review. The point: trace a scoreboard error that only some orders show to its culprit line, then let
  the model grade the fix.
- Focal part, by state:
  - Before a fix is chosen: the failing run, the `UVM_ERROR [SCB] mismatch` card (`data-fig-focus="symptom"`), the
    error the reader starts from. It is a part in a state (error), so rose.
  - Once a fix is chosen: the model's grade of that fix (`data-fig-focus="verdict"`); the failing run card then drops
    to rest, so only one part is focal at a time.
- The culprit line itself is not lit before the reader picks it: that would give the answer away. The picked line is
  marked by `CodeTrace`'s own active-line band (cyan), as before.

### What changed

- Frame: the standard figure panel (`glass-liquid fig-panel`), with the tier field.
- Run cards: the failing run is a lit rose object at full strength, raised (shadow offset 7), with a 1 px ring and a
  glow; the passing run is an emerald object at rest (40% of its body over an opaque card base, full-strength
  outline, shadow offset 3). They were outlines in literal emerald and rose. Their log line uses
  `text-fig-emerald-text` / `text-fig-rose-text` in place of literal emerald and rose text.
- Suspect code: the dark code screen in both themes, unchanged, set into the panel with an inset shadow.
- Feedback line under the code ("Found it." / "Not this one."): `text-fig-emerald-text` / `text-fig-rose-text` in
  place of the literal classes.
- Fix options: the chosen fix is a lit cyan object (cyan means selected); the others are neutral glass with the lit
  rim. The radio accent is `--fig-cyan` in place of literal cyan.
- Fix grade (focal once a fix is chosen): a lit object at full strength, raised and glowing, emerald when the fix is
  deterministic, matches hardware and passes review, rose otherwise. It was a flat tint, emerald or amber.
- UVM driver code under the clocking-block fix: the dark code screen, unchanged, with an inset shadow.
- No border width, padding, margin, text size or DOM node changed.

### Proof (words and behaviour)

In jsdom, the base file (`git show 42ed5f9d:src/components/visuals/RaceDebugChallenge.tsx` as an untracked scratch
copy beside the component, so its relative imports resolve) and the new file were each driven by the same seeded
walk: 16 walks of 70 clicks over every enabled control on screen (the Assumptions summary, the three suspect
buttons, the hint button, the four fix radios). The two files were rendered one after the other, not together,
because their radios share one `name`. Each step compared, for every element in DOM order, its own text, every
`aria-*` value, role, title, test id, name, type, id, for, tabindex, hidden, open, disabled, href, and input values
and checked state, plus the whole text.

- Coverage: the component has one configuration (no props). 1,120 states compared, 29 distinct. The walks reached
  "Found it." in 531 states, a fix grade in 500 (the clocking-block code in 143, a rejected fix in 236), all three
  hints in 324, and Assumptions open in 544.
- Result: 0 differences, run on the committed file.
- The check catches a change: with "Review: " changed to "Reviewed: " in the new file's snapshots, 500 states
  reported a difference (every state that shows the grade).
- The scripts and the base copy were scratch files, deleted, not in the repository.

### Heights

Captures with `scripts/figure-capture.cjs --states all` at 390 and 1440 in both themes, default plus the seven
operated states the tool finds (32 captures). Every AFTER height equals its BEFORE height (0 px difference) in all
32:

| State (cumulative, as the tool operates them) | 390 before / after | 1440 before / after |
|---|---|---|
| default | 761 / 761 | 623 / 623 |
| Assumptions and limits open | 1113 / 1113 | 799 / 799 |
| suspect `always_ff` line | 1201 / 1201 | 847 / 847 |
| suspect `din = 7;` (found, fixes shown) | 1444 / 1444 | 999 / 999 |
| suspect `seen = q;` | 1181 / 1181 | 847 / 847 |
| Need a hint (1/3) | 1221 / 1221 | 867 / 867 |
| Another hint (2/3) | 1285 / 1285 | 891 / 891 |
| Another hint (3/3) | 1285 / 1285 | 871 / 871 |

The defaults equal the reserved heights in `lazy-mdx-interactives.ts` (mobile 761, desktop 623). The capture tool
never chooses a fix, so I took extra Playwright captures after the edit (`after-extra/`, Assumptions closed, `din = 7`
suspected, then each fix): `din <= 7` 1224 (390) / 915 (1440), clocking block 1436 / 1147, `#0` in the DUT 1264 / 935,
`#0` in the driver 1244 / 935, the same in both themes. There is no BEFORE capture of these four states; no box
changed padding, border width or text, so I expect the same heights, but that is not measured. No operated state was
made taller.

### What I looked at

The default contact sheet (390 and 1440, both themes), the three states sheets at 1440 and the compare sheets, and
two of the 16 extra captures at full size: clocking-block fix at 1440 light, `#0` in the DUT at 390 dark. The failing run reads
as the lit part in both themes, the passing run as emerald at rest; the code screens stay dark; the chosen fix reads
cyan; the grade reads emerald (accepted) or rose (rejected) and the failing run steps back to rest once a grade shows.
In light mode the unchosen fix cards are the neutral glass grey.

### Gate (unmodified `--only` run after the last edit, base `42ed5f9d`)

| Embed | Last line |
|---|---|
| F3C @1062 `RaceDebugChallenge@1062` | PASS — every required gate passed |

G5: 24 texts (min 5.92:1), 8 marks (min 4.26:1). G6: 0 phone text samples under 11 px. G7: 0 new literal paints;
a note lists 7 existing palette classes on untouched lines (the suspect buttons' amber, slate and cyan classes on the
code screen). Two REVIEW lines from G14 ("No drawing isolated in the default state or after the first reveal", 1440
dark and light): the component has no drawing, only cards and a code screen; nothing to change. The gate's revealed
state is the first operated state, so it does not measure the fix grade.

### Checks

- Unit tests: `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts`, 47 of 47
  pass.
- `eslint --max-warnings 0` is clean on the component.
- `npx tsc --noEmit -p .` printed no errors for the whole tree at that moment (I did not capture its exit code).

### Decisions a reviewer may overturn

- The focal part moves: the failing run before a fix is chosen, the fix grade after. A reviewer may prefer the
  failing run to stay lit throughout.
- A rejected fix's grade is rose (error), where it was amber. Amber means Z and testbench.
- The two run cards keep the panel's surface with a state hue instead of becoming the dark code screen, though they
  hold log lines. They were never dark screens, and on a dark screen in light mode the figure text tokens would be
  their light-mode (dark) values, so the log hues would need literal colours.
- The culprit line is not marked before the reader picks it (it is the answer).

### Unresolved

- The suspect buttons on the code screen keep their literal classes (amber when suspected, slate otherwise, cyan
  focus ring): unchanged lines, which G7 counts as existing palette. Amber there means "suspected", not testbench;
  moving it to cyan would need a literal colour, since the figure tokens follow the page theme and the screen is dark
  in both.
- No BEFORE capture exists for the four fix-grade states; their heights after are listed above, not compared.
- While writing the extra-capture script I ran it once outside `scripts/browser-slot.sh` (one headless browser,
  about a minute, swap at 5.9 GB); every other browser job went through the slot wrapper.
- Captures are not committed (`test-results/design-previews/batch-4/RaceDebugChallenge/{before,after,after-extra}`).

### Review fixes

Commit `f8d0cd01`. One fault from review, fixed.

- **Run cards held log lines off the code screen (fault, art).** The two run cards ("UVM_INFO [SCB] match: q=3",
  "UVM_ERROR [SCB] mismatch: …") were light tinted cards with emerald and rose mono text in light mode. They are now
  the dark code screen in both themes (`bg-code-surface`, `text-code-foreground`, the "Run order" label in
  `text-code-muted`). The run's state moved from the text to the frame: an emerald or rose outline and a 3 px rule in
  the same hue beside the log line. The failing run, while focal (before a fix is chosen), keeps the ring, the deeper
  shadow (offset 7) and the rose glow; at rest it has the outline and the offset-3 shadow. The log text is no longer
  hued: the figure text hues follow the page theme, and their light values are too dark on the screen. This
  overturns the decision listed above ("The two run cards keep the panel's surface …").
- No word, aria value, role, test id or behaviour changed; no padding, border width or text size changed (the rule
  sits in the card's own padding with a matching negative margin).
- Checks: `tests/components/scheduler-visuals.test.tsx` and `tests/components/lazy-mdx-heights.test.ts` 47 of 47;
  eslint clean on the component; `npx tsc --noEmit -p .` exit 0.
- Captures (`after-fix/`, `--states all`, 390 and 1440, both themes, 32 captures): every height equals the earlier
  AFTER capture (default 761 at 390, 623 at 1440). Extra Playwright captures of the `#0` in the DUT fix
  (`after-fix-extra/`): 1264 (390) and 935 (1440) in both themes, the same as before the fix. I looked at the
  default contact sheet, the light compare sheet, a full-size crop at 390 light and the fix state at 1440 light.
- Gate, `--only RaceDebugChallenge@1062`, base `42ed5f9d`: PASS, every required gate passed (G5 24 texts min
  8.57:1, 16 marks min 3.81:1). Two REVIEW lines from G14 as before (no drawing to isolate).
