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
