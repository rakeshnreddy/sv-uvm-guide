# Cloud batch 2: status

Lesson: "Procedural Code and Flow Control" (the F2C index page). Plan and results:
`docs/planning/site-design-refresh-2026-11-10/reports/F2C_Procedural_Code_and_Flow_Control.md`.

- Branch: `figures/f2c-index-draw`, cut from `figures/f2c-index` at `f233a78a` (the integration branch plus the plan).
- Base commit for every gate run: `f233a78af1bb070923b69e646a94f66696a4cb00`.
- State: complete. All five jobs are drawn, looked at by the lead at 390 and 1440 in both themes, proven and
  pushed on the branch; the results are in the plan report ("Results"). Nothing is stuck. Two findings of the
  full lesson gate are left for a reviewer (below).
- Per-visual gates: 26 of 26 `--only` runs end in `PASS — every required gate passed` (20 visuals drawn, 6
  kit-drawn and not redesigned).
- Full lesson gate, once on the final code: `FAIL — 2 of 17 gates failed`; the other 15 pass.
  - G1 (look survey): `1 old — EventRegionGame @358`. The game's opening view is one paragraph and "Start
    Challenge" in the new panel; it holds no drawing, by the plan's contract, so the survey reads it as old. The
    started view is the redraw. Reviewer decision 20 of the report.
  - G10 (page errors): 4 of 8 theme and width pairs log one React hydration warning each, about a `<details>`
    that the gate opens before the page's lazy interactives have hydrated. It is there with the base versions of
    the changed files as well, and not when the details are opened after hydration; no pair overflows. The fix
    is in the kit or the gate, which this batch may not edit. Kit request 9 and reviewer decision 21.
  - An earlier full run also read the three `TimingControlExplorer` embeds as old; fixed in `8badc431`.
- `node scripts/check-mdx.mjs --render` on the lesson: 0 errors, 0 warnings, render pass 2 of 2.
- Heights: on this page all 19 lazy interactives render at their reserved height at the three widths, except the
  stepper on a phone (+2 px; the limit is 4). On the 15 other routes that embed a changed component, every
  instance of a changed component renders at its reserved height and no height differs from before any edit.
- Other lessons: no `--only` gate that passed before any edit fails now, in 28 embeds; the released Why
  SystemVerilog embed gates at `PASS (0 baseline, 0 new)`. What still fails there failed before and is outside
  this plan's files (listed in the report).
- Tests: 217 of 217 unit tests in eleven files; no test file and no test expectation changed. `npx eslint` clean
  on the six changed component files. `npx tsc --noEmit -p .` exit 0.
- Not edited: the diagram kit, the gate scripts, any exceptions or released-baseline file, `TASKS.md`, the MDX of
  any other lesson. `.gitignore` is intact. Nothing was pushed to `main` or `curriculum-quality-program`, and no
  pull request was opened. Captures and gate logs are not committed.
- Before any edit (setup): gate bases for this lesson and the 15 other lessons that embed one of its components;
  BEFORE captures of all 26 visuals (every state, 390, 768, 1280 and 1440, both themes: 1,616 captures) and of
  the planned components in five other lessons; `--only` gate runs of the 28 embeds in other lessons (so a
  failure that was there before is not blamed on the redraw); heights of this route and of the 15 other routes.
  The plan's three focal declarations are committed (`7bf13022`).
- Browser note: the project's Playwright (1.58.2) asks for Chromium revision 1208; the cloud machine has revision
  1243 (Chromium 158) pre-installed and no download is allowed, so 1208 is an alias of 1243 there. Captures and
  gate measurements in this batch come from that browser.
- Screenshot note: on that browser a screenshot of an element taller than the 1000 px viewport took about 21 s,
  which made the gate's base capture time out. Every browser job of this batch therefore runs with a preload
  (outside the repository; no script was edited) that grows the viewport to fit the element for the duration of
  the screenshot and restores it afterwards. Measurements outside a screenshot run at the scripts' own viewport.

- Restart note: the cloud machine was restarted three times during setup (files survive, processes do not). The
  wrappers used by every job start the dev server again when it is not running.
- Gate note: on that browser a page sometimes stops receiving animation frames, and the gate (which waits on
  `requestAnimationFrame` in `scripts/figure-gates/browser.cjs`, `scrollLesson` and `settle`) then waits for ever
  with an idle browser; about one run in six did. Running the dark and the light pass one after the other did
  not cure it. The wrapper stops a run whose browser makes no call for 120 s and starts it again; no result is
  taken from a stopped run. No gate script was edited.

| Job | State |
|---|---|
| `process-views` | done: visuals 1, 2, 4, 8, 10, 22, 11, 12, 13, 21 and 24 pass their `--only` gates (11 of 11 each); in the 24 embeds of other lessons no gate that passed before any edit fails now, and the released Why SystemVerilog embed gates at `PASS (0 baseline, 0 new)`; heights unchanged; unit tests in the five files that draw the lanes pass, none changed. Two lead fixes: a lane bar casts no shadow, and the mark after a bar that ends at the run's last time is no longer cut by the drawing's edge. Commits `ad9380fe`, `42486a00`, `1e9bca73` |
| `timing-control-explorer` | done: visuals 7, 23 and 25 pass their `--only` gates (11 of 11 each); the F3A embed passes before and after and is pixel-identical; heights unchanged; 21 of 21 unit tests, none changed. Two lead fixes: the faint rules through the intra timeline's labels are gone, and the frame is the embed's outer element (the full gate's look survey). Commits `d1c91762`, `33449d70`, `8badc431` |
| `fsm-edge-stepper` | done: visual 19 passes its `--only` gate (11 of 11); the Flow Control embed fails the same three gates as before any edit, with the same counts; heights within 2 px; 16 of 16 unit tests, none changed. Commits `cb29c836`, `13c4d1a9` |
| `event-region-game` | done: visual 9 passes its `--only` gate (the plan's expected review note on G14, no drawing isolated); the two F3B embeds pass before and after; opening-view heights unchanged; 26 of 26 unit tests, none changed. Commit `b044296f` |
| `lesson-figures-1` | done: figures 3, 6, 16 and 17 redrawn, each passes its `--only` gate (11 of 11); the lesson passes `check-mdx --render`. Commits `0c9f82a6`, `374f2576`, `5082e988`, `6ca80dbc`, `c05496b3` |
