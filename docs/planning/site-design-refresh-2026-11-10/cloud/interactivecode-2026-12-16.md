# InteractiveCode restyle, gated at Checkpoint 48 (2026-12-16)

Branch `figures/interactivecode-2026-12-16`, cut from `origin/curriculum-quality-program` at `ed12fb19`
(Checkpoint 48, the same commit as `origin/main`). Not merged. The lead session reviews and releases it.

## What changed

- `src/components/ui/InteractiveCode.tsx` and `tests/components/InteractiveCodeTheme.test.tsx` were taken from
  `origin/figures/batch-4`: the figure look described in `batch-4.parts/InteractiveCode.md`. That `.md` was already
  identical on this line, so it is not part of this diff.
- Two changes on top of batch 4, both in `InteractiveCode.tsx`:
  1. `stickyScroll: { enabled: false }` in the Monaco options. Sticky-scroll rows covered the step's highlighted
     lines after `revealLineInCenter` (batch 4b R14 / B12). This is a display option. Monaco no longer draws the
     sticky header rows, and the highlighted lines show at the top of the editor. The reviewer found no
     sticky widget and no hidden highlighted lines in any state.
  2. Previous and Next were `variant="outline"`, which is transparent. Next is now `variant="default"`, the one
     filled `bg-primary` action, and Previous is `variant="secondary"`. This follows DESIGN.md section 2 rule 2
     ("One filled accent button per view; every other button is the secondary style"). Both buttons stay `h-10`
     (40 px measured in both themes). The labels, `disabled` logic and handlers are unchanged. This fixes the
     reviewer's one fault.
- No lesson MDX, no diagram kit file and no other component was edited. `Button`, `CodeEditor`, the Monaco
  theme and `globals.css` are untouched.

## Gate base

The seven embeds are in seven lessons (one per lesson: F2D, F4B, I-SV-2B randomization-methods, I-UVM-3B
virtual-sequences, B-AHB-2, E-INT-1, E-PERF-1), not seven in F4B. A base was captured for each lesson at
`ed12fb1925789a24524105cd382ce24e9d9eb744`, with the base component served. The bases are in
`reports/*.ed12fb192578.base.json` and were committed on their own (`d30f92a9`).

Environment notes for whoever reruns this in a cloud sandbox:

- The repository's Playwright expects browser build 1208, and its download host is blocked. The gate ran on the
  preinstalled build 1243 through a `PLAYWRIGHT_BROWSERS_PATH` folder of symlinks.
- Monaco loads `loader.js` from cdn.jsdelivr.net, which is blocked here. Without it every embed falls back to the
  plain editor. A `NODE_OPTIONS=--require` preload, outside the repository, served
  `node_modules/monaco-editor/min/vs`, the same version (0.55.1), to the gate's browser through a Playwright route.
  Monaco rendered in every gate and review load.
- `figure-gates.cjs` sometimes hung for more than 10 minutes. Such runs were stopped and retried once (B-AHB-2
  in the final round).

## Gate result per embed (`--only`, base `ed12fb19`, final file)

| Embed | Final round | Earlier round (same restyle, outline buttons) |
|---|---|---|
| F4B `InteractiveCode@335` | FAIL: G5 (8 texts, min 1.00:1) | FAIL: G5 |
| F2D `InteractiveCode@1146` | FAIL: G2 (1 difference) | FAIL: G2 |
| I-SV-2B `InteractiveCode@313` | FAIL: G2 (2 differences) | **PASS** |
| I-UVM-3B `InteractiveCode@99` | FAIL: G2, G5 (14 texts, min 1.00:1) | FAIL: G2, G5 |
| B-AHB-2 `InteractiveCode@99` | **PASS** | **PASS** |
| E-INT-1 `InteractiveCode@307` | FAIL: G2 (1 difference) | **PASS** |
| E-PERF-1 `InteractiveCode@178` | FAIL: G2, G5 (50 texts at 1.46:1) | FAIL: G2, G5 |

Every embed passed G6, G7 and G11 to G17 in every run, and G14 passes (2 views, 0 findings).

**Open, not accepted. The lead should decide.** The two remaining gates do not behave the same way from run to run:

- **G2**: the base records only the step indicator's two `aria-live="polite"` entries for each embed. Its
  strings are empty because Monaco's rows are not counted as figure text. G2 changed between runs of the same
  file: I-SV-2B and E-INT-1 passed in round 1 and failed in the final round, and F4B passed once and failed
  twice. The only button change between those rounds is the `variant` class, and G2 ignores classes. The
  reviewer found the words, roles, test ids and `aria-*` values the same as the base in all 42 checks
  (7 embeds × 3 widths × 2 themes). My reading, not proved: Monaco's own `aria-live` alert region is present
  or absent depending on load timing. The gate's JSON does not record which attribute differed, so this is
  still a hypothesis.
- **G5**: every text below the floor is a Monaco code token on the highlighted step lines at the top of the
  editor ("interface", "logic", "class", "# self% total%"). The ratio is the same in both themes. The tokens
  are drawn in rgb(212,212,212) and rgb(108,182,255) on the dark code screen, and they read normally in
  the captures (light and dark at 1280 and 1440 were checked by eye). A 1.00:1 reading on a blue token
  means the "text hidden" shot still had the text, which suggests Monaco re-rendered those rows between the
  gate's DOM read and its screenshots. On F4B the base component passed G5 once. I bisected the restyle on F4B,
  one run each:

  | F4B setup | G5 |
  |---|---|
  | Base panel class with the restyle | fail |
  | Code screen and title strip at base classes | pass |
  | Code screen at base only | pass (G2 failed in that run) |
  | Well as an `outline` instead of a `box-shadow` | fail |

  So the code screen's well is involved, but not cleanly. I put the batch-4 shadow well back, because the
  outline did not help. A reliable answer needs either a gate change (re-read Monaco rows after the hidden-text
  shot, or skip rows whose spans lost `data-gate-text`) or several base runs to measure how often each
  setup fails. Both were outside this job's budget. No G5 exception was written.

## Independent review

One reviewer subagent made no edits and used 25 tool calls. It looked at the rendered embeds at 1280 and
390 px (and at 1440 for default heights), in light and dark. Monaco loaded in all 14 page loads.

| # | Finding | Fix |
|---|---|---|
| 1 | FAULT: Previous and Next were outline buttons with a transparent background, against "one filled action; secondary for the rest" | Fixed: Next is `default` (filled primary) and Previous is `secondary`. Rechecked on F4B at 1280: both are 40 px. Light: Next is rgb(9,102,149) with white text, Previous rgb(240,242,244). Dark: Next is rgb(62,189,239), Previous rgb(29,33,42). Height is 661 before and after Next (unchanged). "Step 2 of 7" after Next. |
| 2 | MINOR: the file-name strip's tier dot takes the light-theme tier colour on the always-dark code screen (about 2.8:1) and has a 6 px glow (same as batch 4b B14) | Left for the lead (B14 decision) |
| 3 | MINOR: about 20 px of empty space above the step heading (the h4 margin; same as B13; not a regression) | Left |
| 4 | PASS: the code screen is rgb(8,10,18) in both themes, and the strip text is rgb(165,171,182) on it | none needed |
| 5 | PASS: only class strings, `data-fig-focus="step"` and the sticky-scroll option changed. Text matched the base in 42 checks. `role="status"`, `aria-live`, the editor label and test ids are present. Next advances the step. | none needed |
| 6 | PASS: step text contrast is about 13:1 (light) and 11:1 (dark) on the cyan tint | none needed |

Heights (px, default → after one Next). The reviewer measured the same values in light and dark. All 1440 and
390 defaults equal the batch-4 base table (0 px deviation).

| Embed | 1440 default | 1280 | 390 |
|---|---|---|---|
| F4B | 641 | 661→661 | 681→681 |
| F2D | 661 | 661→661 | 701→681 |
| I-SV-2B | 661 | 661→681 | 701→721 |
| I-UVM-3B | 661 | 681→661 | 721→701 |
| B-AHB-2 | 661 | 661→681 | 701→721 |
| E-INT-1 | 681 | 681→661 | 741→701 |
| E-PERF-1 | 681 | 701→681 | 781→761 |

The button change keeps `h-10`, so it cannot change these heights. The F4B recheck at 1280 gave 661 → 661.

## Tests and lint (final file)

- `npx vitest --run --maxWorkers 2 tests/components/InteractiveCodeTheme.test.tsx tests/components/a11y-phase0.test.tsx`:
  2 files, 17 tests passed.
- `npx eslint src/components/ui/InteractiveCode.tsx`: clean.

## Tokens

The plan was about 1.5M tokens. This job came to roughly 3.5M to 4.5M tokens processed, most of it cached
conversation context re-read each turn. The reviewer subagent used about 125k. That is near or past the
"twice the plan" line. The cost went into getting the gate to run in this sandbox (browser and Monaco CDN) and
into the G2/G5 flake bisect. I stopped there instead of running repeated gate runs on the base.

## Local re-gate, 2026-12-21

Branch `figures/interactivecode-2026-12-21`, cut from checkpoint 54 (`626921f0e`, the same as `origin/main`). Not pushed;
the lead reviews and releases it. This run used the local Mac with one dev server (port 3210). Monaco loaded from its CDN, with
no shim. Every gate and capture went through `scripts/browser-slot.sh`, one at a time. Before each job the machine was
checked against the project's limits (swap used 12 GB, memory free 20%, disk free 5 GB). The worst readings were 11.1 GB swap
used and 32% memory free, so no job waited. The first attempt stopped after three bases on a 6 GB swap line from the brief.
The lead then replaced that line with the project rule, and the run resumed.

Embed ids at checkpoint 54: F2D `InteractiveCode@1534` (it was @1146 at checkpoint 48), F4B @335, I-SV-2B @313,
I-UVM-3B @99, B-AHB-2 @99, E-INT-1 @307, E-PERF-1 @178.

### Noise on the unchanged base component (step 3)

Fresh bases were captured at `626921f0e` with the base component served. Then each embed got two `--only` runs, with
nothing changed.

| Embed | Run 1 | Run 2 |
|---|---|---|
| F2D | PASS (G2 pass, G5 pass) | PASS (G2 pass, G5 pass) |
| F4B | PASS | PASS |
| I-SV-2B | PASS | PASS |
| I-UVM-3B | PASS | PASS |
| B-AHB-2 | PASS | PASS |
| E-INT-1 | PASS | PASS |
| E-PERF-1 | PASS | PASS |

That is 14 runs and 0 failures of any gate. G5 does not prove much on the base component. It reported
"0 texts" in every run, because the old look paints no figure region for G5 to sample. So the base component cannot show
G5 noise, and this table does not show any.

### The restyle, gate result per run (step 5)

These runs used the bases above and the gate as it was at checkpoint 54 (before the G2 change below).

| Embed | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| F2D | PASS | | |
| F4B | FAIL G5 (8 texts, min 1.00:1) | FAIL G5 (same) | FAIL G5 (same) |
| I-SV-2B | PASS | | |
| I-UVM-3B | FAIL G5 (14 texts, min 1.00:1) | FAIL G5 (same) | FAIL G5 (same) |
| B-AHB-2 | PASS | | |
| E-INT-1 | PASS | | |
| E-PERF-1 | FAIL G5 (50 texts, min 1.46:1) | FAIL G5 (same) | FAIL G5 (same) |

G2 passed in all 13 runs. G5 did not flip: the three embeds failed in every run, with the same counts, and the other
four passed. The numbers match the cloud run's final round, so the G5 failure is deterministic, not noise.

### Diagnosis

**G5.** The failure is real and repeatable. It is not a Monaco re-render. I probed F4B (1440, dark) with a scratch script
outside the repository. It marked the Monaco spans the way G5 does and watched `.view-lines` with a MutationObserver
across both screenshots. The result was 0 mutations, and all 130 spans kept their marker. In the "text hidden" shot every
code glyph was gone. The failing texts are the first tokens of unindented lines inside the step's highlight
("interface", "class", the `#` comment lines of E-PERF-1, and wrapped continuation rows at 390). The step bar was the
3 px `border-left` of `.monaco-highlighted-line` (`src/app/globals.css`). It sat on the line itself, at the text's left
edge, so it ran under the first glyph of every unindented line. A zoom of the shot shows the "i" of "interface" over the
cyan bar. Grey code text, rgb(212,212,212), against that cyan gives 1.46:1, and the blue keyword colour gives 1.00:1.
These are exactly the two ratios the gate reports. The same bar and CSS are in the base component (the decoration code
and `globals.css` are unchanged). The gate did not see it there only because the old look has no figure region. The
restyle made the component measurable, and that exposed the overlap.

**G2.** In this run G2 never flipped: 0 of 27 runs on either component failed it. The cloud base explains the cloud
flips. That base (at `ed12fb19`) recorded the InteractiveCode embed with only the two step-indicator `aria-live` entries.
That is the editor's loading state. Every local base recorded six entries, because Monaco had mounted: its textarea (`aria-label`,
`aria-roledescription`, `aria-multiline` and so on) and three `aria-hidden` layers. `interactiveWords()` read every
`aria-*` attribute inside the embed, Monaco's own DOM included. So G2 compared whichever editor state each load reached.
A forced test on the unchanged base component (scratch revert, not committed) shows the dependence. I blocked the Monaco
CDN in a scratch probe, which then read `interactiveWords()` from the gate file. The editor fell back to the plain
textarea, the aria list became three entries, and it no longer equalled the base, so G2 would fail. With the CDN only
delayed (6 s per request), the page reached network idle after Monaco mounted, and the list equalled the base.

### Changes made

1. **Gate (its own commit, `2bd106321`).** `interactiveWords()` in `scripts/figure-gates/browser.cjs` now skips nodes inside
   `.monaco-editor`. It still reads the component's own nodes around the editor: the step indicator, the buttons, and the
   plain fallback textarea. The function is exported for a unit test, "G2 reads an InteractiveCode embed the same before
   and after Monaco mounts, and still sees its own aria" in `tests/scripts/figure-gates.test.ts`. The test fails
   without the change and passes with it (42 of 42 tests in that file). Proofs that it does not blind the gates, on
   B-AHB-2 with scratch edits that were not committed:
   - G2: giving the Next button `aria-label="Go to the next step"` made G2 FAIL (4 differences).
   - G5: setting the step text to `text-foreground/20` made G5 FAIL (4 texts, min 1.52:1, all of them the step text).
   After this change the seven bases were recaptured with the base component served (`eef19a208`). The earlier bases at
   the same commit had to be deleted first, because the gate refuses to replace a base that differs. Bases taken before
   this change contain Monaco's aria entries, so they would not compare cleanly with runs of the new gate.
2. **Component (`459f1fbf2`).** The step bar is now drawn with `linesDecorationsClassName: 'monaco-highlighted-line'`,
   in Monaco's line-decoration gutter between the line numbers and the code. The line itself takes only the tint
   (`className: 'monaco-highlighted-line-margin'`). No CSS, word, role, aria value or test id changed. This changes the
   look slightly: the bar sits about 7 px to the left of where it was, beside the line numbers.

### Final round (committed files, gate with the G2 change, recaptured bases)

| Embed | Result |
|---|---|
| F2D | PASS (G5 264 texts, min 6.43:1) |
| F4B | PASS (G5 278 texts, min 6.40:1) |
| I-SV-2B | PASS (G5 212 texts, min 6.43:1) |
| I-UVM-3B | PASS (G5 206 texts, min 6.43:1) |
| B-AHB-2 | PASS (G5 112 texts, min 6.46:1) |
| E-INT-1 | PASS (G5 206 texts, min 6.39:1) |
| E-PERF-1 | PASS (G5 148 texts, min 6.39:1) |

One run each, and every gate passed (G2, G5, G6, G7, G11 to G17). Other checks:

- `npx vitest --run --maxWorkers 2 tests/components/InteractiveCodeTheme.test.tsx tests/components/a11y-phase0.test.tsx`:
  17 of 17 passed after the component fix. The first cold run on the restyle reported 1 failure in 70 s; its detail
  was not kept. The three runs after it passed 17 of 17.
- `npx eslint` on the changed files: clean.
- `npx tsc --noEmit -p .`: no errors.

### What the captures show (step 7)

I captured F4B, F2D and E-PERF-1 at 390 and 1440, light and dark, in the default state and after one Next. I looked at
the contact sheets and the state sheets.

- No sticky-scroll rows in any capture.
- The highlighted lines are visible after Next: F4B lines 9 and 10, F2D lines 15 to 17, E-PERF-1 line 5.
- Next is the one filled button (cyan in dark, deep blue in light). Previous has the secondary look.
- Code tokens read normally on the dark screen in both themes, and the column-1 glyphs no longer touch the bar.
- At 390 nothing is clipped. The minimap still takes about 40 px at 390; this was already so before the restyle.

Minor observations, none of them caused by this branch:

- In the default state, `revealLineInCenter` leaves the step's first line at the editor's top edge, not in the
  middle. F4B opens at line 2, so its line 1 comment is out of view until Next. F2D opens at line 13.
- With the bar in the gutter, the tinted gap between the bar and the code is visible as a slightly lighter strip on the
  highlighted rows.

### Open for the lead

- Whether to keep the bar in the gutter (`459f1fbf2`), or to rule another way: the old place with an indent, or an
  exception.
- The gate change hides Monaco's own textarea label from G2. A change to the editor's `ariaLabel` prop would show in
  G2 only when Monaco fails to load, because the plain textarea still carries the label. Also, a run where Monaco falls
  back to the plain textarea, compared against a base where it mounted, still fails G2 (3 entries against 2). I left
  that as it is, because a fallback editor is a real difference in what the learner gets.
- The batch-4 reviewer's minors still stand: the tier dot on the dark strip (B14), and about 20 px of space above the
  step heading (B13).

## Lead's rulings, 2026-12-21 (released as checkpoint 55)

I read the diff of the component and the gate, and looked at the F4B captures (1440, both themes, default and
after Next) and the two probe images of the step bar.

- **L1. The step bar stays in Monaco's line-decoration gutter.** On the line it ran under the first glyph of every
  unindented line (1.00:1 to 1.46:1). In the gutter the bar is clear of the code and the tint still marks the lines.
  Accepted as the fix; no G5 exception is needed.
- **L2. G2 leaves out Monaco's own DOM.** Accepted. The gate read nodes that exist only after Monaco mounts, so
  its result depended on load timing (the cloud flips). The component's own nodes are still read, and the two
  proofs (a changed aria-label on Next, a real contrast fault on the step text) both still fail their gates. Known
  cost: a change to the editor's `ariaLabel` shows in G2 only in the plain fallback; the component's unit test
  covers the label.
- **L3. A run in the plain fallback against a base with Monaco mounted still fails G2.** Left as it is: the
  fallback is a real difference for the learner.
- **L4. Not blocking, for the shadow pass:** the step counter's shadow uses `hsl(var(--fig-obj-shadow)/0.35)`,
  the same invalid double alpha as in nine other files, so the counter draws without its inset shadow and ring.
  It reads well as it is. Also still open: the tier dot on the dark strip (B14), the space above the step heading
  (B13), and step 1 starting with line 1 scrolled out of view on F4B.
- **Bases.** A base captured with the old gate holds Monaco's nodes. Lessons with a Monaco editor need a fresh
  base before their next gated change; the seven lessons here have one at `626921f0eb5c`.
