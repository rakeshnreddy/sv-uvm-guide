## MailboxSemaphoreGame

Commit `731eb87b`. Files: `src/components/visuals/MailboxSemaphoreGame.tsx`, `tests/components/visuals/MailboxSemaphoreGame.test.tsx`.
Base commit for every gate run: `36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6`. No lesson, kit, gate, exceptions, baseline
or other source file was edited.

Parts: none. The component imports `IpcPanel`, `ProcessLanes`, `ProcessTraceView`, `ThreadTable`, `linesFor` and now
also `htmlObject` from `visuals/ForkJoinVisualizer.tsx` (new look since checkpoint 39, not edited here). Kit parts
(`VisualFrame`, `SegmentedControl`, `CodeTrace`, `PredictionPrompt`, `HintLadder`, `OutcomeGroups`,
`PlaybackControls`) keep their own look.

### Proved in

| Lesson | Embed | Props | Gate, last line |
|---|---|---|---|
| `T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc.mdx` | @439 | none | Not run |
| same | @812 | `mode="bench"` | Not run |
| same | @864 | `mode="semaphore" initialProgram="same-time"` | Not run |
| `T2_Intermediate/I-SV-5_Synchronization_and_IPC/mailboxes.mdx` | @151 | `mode="mailbox"` | Not run |
| `T2_Intermediate/I-SV-5_Synchronization_and_IPC/semaphores.mdx` | @164 | `mode="semaphore"` | Not run |
| same | @215 | `mode="debug"` | Not run |
| `T2_Intermediate/I-UVM-2B_TLM_Connections/index.mdx` | @335 | `mode="mailbox"` | Not run |

**No browser job was run for this component: no AFTER capture, no extra-state capture and no gate, and I have not
looked at the restyled component in a browser.** Swap used was over the 10 GB line at every look: 11,022 MB at about
15:24, 10,998 MB at 15:29, then at seven looks five minutes apart from 15:30:35 to 16:00:35 (10,998, 10,974, 11,163,
11,163, 11,163, 11,139 and 11,083 MB); free disk was 12 to 13 GB each time and no browser slot was taken (none was in
use when I looked). The rules say to wait and look again six times at most, then report, so I stopped there. The
restyle is committed with the proof below and its unit tests, but it is unverified by eye and by the gate.

Next step, when swap used is under 10 GB, each through `scripts/browser-slot.sh`, one at a time, from the worktree
root (lesson lines unchanged since the base):

1. AFTER captures, for each of the four lessons (slugs as in `before/`):
   `node scripts/figure-capture.cjs --url http://127.0.0.1:3210 --route <route> --out test-results/design-previews/batch-5/MailboxSemaphoreGame/after/<slug> --only MailboxSemaphoreGame --widths 390,1440 --themes dark,light --states all --max-states 10 --sheet-width 1440 --compare test-results/design-previews/batch-5/MailboxSemaphoreGame/before/<slug>`
2. The states the capture tool does not reach (its ten states never press a sandbox call, a suspect or a fix, and the
   bench's trace opens only after two answers): the semaphore sandbox with B and C blocked and after A's `put(1)`; the
   mailbox sandbox full with the producer blocked; the debug tab with a wrong suspect, a rejected fix and the accepted
   fix; the bench trace at a moment where `drv_done` is triggered. 390 and 1440, both themes. Measure each state's
   height with and without the two added log margins (`mx-1`, `mx-1.5`), the only layout classes this restyle adds.
   (I wrote such a script as a scratch file; it was never run, and it is not committed.)
3. `node scripts/figure-gates.cjs <lesson.mdx> --base 36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6 --url http://127.0.0.1:3210 --only 'MailboxSemaphoreGame@<line>'`
   for each of the seven embeds (gate bases for all four lessons are in `reports/`, from `80d0c357`). Expect G14 to
   need the reading the `IpcSmellClinic` note gives: the first drawing the gate can isolate here is the shared
   `ProcessLanes` SVG (unchanged), and the component's own parts are HTML.

### Idea and focal part

No embed has a caption. From the lesson's words before and after each embed and the frame's own title and summary:

- **ipc @439 (no props: semaphore lab) and semaphores @164 (`mode="semaphore"`).** The words: "Predict when C gets
  the key, then step through the run" (ipc), "Predict the queue, then drive it yourself" and "A blocked `get()`
  resumes by itself as soon as `put()` returns enough keys … Arrival order is preserved" (semaphores); the lab's own
  notice: "Watch the wait queue under the code". The idea: a blocked `get()` wakes by itself, oldest waiter first,
  when keys come back. Focal part: the semaphore's bucket and FIFO wait queue. In the scripted run the queue is drawn
  by the shared `IpcPanel` (not this file); in the sandbox it is this file's bucket box, declared
  `data-fig-focus="semaphore-queue"`.
- **mailboxes @151 and I-UVM-2B @335 (`mode="mailbox"`).** The words: "at what time does the producer print `sent
  2`?", "consumer 1, the first to wait, receives the message" (mailboxes); "a `uvm_tlm_fifo` stores its items in a
  `mailbox` created with its size … try two `put()` calls before any `get()` in the sandbox" (I-UVM-2B). The idea: a
  bounded mailbox makes `put()` wait while it is full (back-pressure), and waiters are served oldest first. Focal part:
  the mailbox and its slots, declared `data-fig-focus="mailbox-slots"`.
- **semaphores @215 (`mode="debug"`).** The words: "the test should send four packets, but only the first completes.
  Predict which line loses the key before you click, then choose a fix … checks three things". The frame title: "The
  test that stops after one packet". The idea: a key taken and not put back on an early return hangs every later
  `get()`, quietly. Focal part: the symptom, the failing run (`data-fig-focus="symptom"`), lit in rose (error) until a
  fix is graded; then the verdict of that fix carries the lit state (emerald pass, rose rejected) and the symptom stays
  rose at rest. The culprit line is not marked before the reader picks it (it is the answer).
- **ipc @812 (`mode="bench"`).** The words: "Watch the `gen2drv` slot, the `bus` key queue and the `drv_done`
  trigger, and notice that when every process is blocked the run simply ends". Three equal parts, so no focal part is
  declared; a part in a state is lit: the `drv_done` event card is a cyan object (active) in the time step it is
  triggered. The slot and the key queue are drawn by the shared `IpcPanel`.
- **ipc @864 (`mode="semaphore" initialProgram="same-time"`).** The words: "Predict who gets the key first, then
  compare the outcomes across every order of the ready processes". Focal part: the outcome groups, drawn by the kit's
  `OutcomeGroups` (not this file). This file's own parts on that embed (the step note, the log, the sandbox) follow the
  rules above.

### What changed

- **Panel.** Both frames (`VisualFrame`, kit) get `fig-panel`: the lab sits on the tier field with the panel's sheen.
- **Sandbox shared object (focal).** The semaphore's bucket box and the mailbox box were a hairline (`border-border/70`)
  on the page. Now neutral glass (the quiet gradient, lit rim) raised to shadow offset 7, with the `fig-generic`
  outline plus a 1.5 px ring in the secondary neutral (a box shadow, so the box keeps its size) and a soft neutral glow,
  as `IpcSmellClinic`'s focal evidence card. Neutral, because a semaphore or a mailbox has no protected role.
- **Keys.** Were literal `amber-500` chips. Now the same neutral glass chips with the `fig-generic` outline that the
  shared `IpcPanel` draws for the same keys in the scripted run above the sandbox. "empty" was literal rose; it is
  `text-fig-rose-text`, as `IpcPanel`'s "none".
- **Messages.** A filled slot was literal `indigo-400/70` on `indigo-500/15`. Now an indigo object (a multi-bit value):
  `border-fig-indigo`, the indigo body gradient and the lit rim. An empty slot stays dashed, on `fig-generic`.
- **Process cards.** At rest (running): neutral glass on the hairline with the rim and the offset-3 shadow. Blocked:
  was a literal amber tint; now an amber object at full strength (`border-fig-amber`, the amber body gradient, offset 7)
  with its status line in `text-fig-amber-text`. Amber, because the lab's own notice says a blocked process's lane
  "turn[s] amber", and the lanes of the scripted run above (the shared `ProcessLanes`) draw it so.
- **Call log.** Stays the dark code screen in both themes, now recessed (an inset shadow). Its three tone colours
  (`text-amber-200`, `text-emerald-200`, `text-rose-200`) are unchanged lines: see Unresolved.
- **Debug symptom (focal).** Was literal `rose-500/40` on `rose-500/[0.06]`. Now a rose object (error) at full strength:
  `border-fig-rose`, the rose body gradient, a 1 px inner ring that doubles the outline, offset 7 and a soft rose glow
  until a fix is graded. Its prose and the "Step through the failing run" button are the primary colour at 80% (they
  were the secondary colour), as the kit does for text on a lit part. Its one log line now sits on a small dark code
  screen: the `ol` takes `bg-code-surface` and a 4 px box-shadow spread of the same colour as its padding, and `mx-1`
  so the spread stays inside the card; the box keeps its height (see Heights).
- **Debug feedback, checks and verdict.** "Found it" / "Not this one" and the three checks were literal emerald and
  rose text; they are `text-fig-emerald-text` and `text-fig-rose-text`. The fix verdict was literal emerald (pass) or
  amber ("Code review:", rejected); it is an emerald object (pass) or a rose object (rejected), lit, with the text in the
  primary colour. The fix run's log was muted mono text on the page; it is now a dark code screen like every other log
  (`bg-code-surface`, a 6 px shadow spread as padding, `mx-1.5`).
- **Fix choices.** The picked fix was literal `cyan-500` on `cyan-500/10`; it is a lit cyan object (active), raised. The
  others are neutral glass at rest. The radio accent was literal `cyan-500`; it is `--fig-cyan`.
- **Bench.** The step note and an event at rest were `bg-card` on the hairline; they are neutral glass with the rim. An
  event triggered in the shown time step is a lit cyan object (active), raised, with its two lines in the primary
  colour at 80%. The "Scheduler choice" badge was `bg-warning-subtle text-warning`; it is the amber choice chip the
  shared narration uses (`bg-fig-amber-fill text-fig-amber-text`, its outline drawn as an inset ring so it keeps its
  size). The run output stays the dark code screen, now recessed.
- **Not changed.** The lab picker, the program pickers, the moment buttons (their `aria-pressed` accent is tested), the
  "Advanced" checkbox row, the action buttons, every kit part and every shared `ForkJoinVisualizer` part.
- Literal colour classes: 14 left (49 in the base by the same pattern; see Unresolved), all on unchanged lines on the
  dark code screen (the call log's three tones and the suspect buttons). 31 lines now use figure tokens; the base had 0.

### Proof (words and behaviour)

In jsdom (a scratch vitest file and untracked copies under `tests/`, deleted before the commit): the base component
(`git show 36a3a3fe:src/components/visuals/MailboxSemaphoreGame.tsx`) and the new one rendered side by side, each in
its own `<form>` so the two trees' `key-leak-fix` radio groups stay apart. At every step it compared, in document order,
every element: tag, own text, every `aria-*` value, `role`, `title`, `data-testid`, `id`, `name`, `for`, `type`,
`value`, `open`, `hidden`, `disabled`, `tabindex`, `min`, `max`, `step`, `href`, `checked` (React's generated ids
normalised in order of first appearance), the live `value` and `checked` of each input; then the whole text. Before
each action it checked that both sides offer the same list of enabled controls (buttons, inputs, selects, summaries),
by tag, type, `aria-label` and text.

- Seeded walks: for each of the seven embed configurations, 12 walks of 150 actions over whatever controls are on
  screen (clicks, radios, checkboxes, the step scrubber at a random value), with the playback timer advanced 1.5 s on
  about one action in eight. **12,684 compared states, 0 differences.**
- What the walks reached (states whose text contains the marker): a blocked process ("blocked in") 8,398, a waiter
  woken by the model 1,487, the culprit found 450, a rejected fix ("Code review:") 164, the accepted fix ("All checks
  pass") 63, the bench or same-time step note ("What: ") 964, an outcome group's "Step through this run" 556, an event
  triggered in the shown time step 21.
- Check of the check: with "running · holds" changed to "running · hold" and "Found it. " to "Found it! " in a copy of
  the base, the same walks reported 5,246 differing states.
- The proof ran on the final file. The new attributes `data-fig-focus` are not compared (they carry no words).

### Heights

Reserved heights in `lazy-mdx-interactives.ts` (1440 / 390): semaphore (no props, `mode="semaphore"`) 1496 / 2162,
mailbox 1490 / 2110, debug 1072 / 1268, bench 1649 / 2281, same-time 1480 / 2243.

BEFORE, from the capture tool's `index.json` (default state, 390 dark and light / 1440 dark and light): @439 2162 /
1496, @812 2281 / 1649, @864 2243 / 1480, @151 2110 / 1490, @164 2162 / 1496, @215 1268 / 1072, @335 2110 / 1490.
Every one equals its reserved height (0 px).

AFTER: **not measured** (no browser job ran). What the code says, not a measurement: every class this restyle adds is
paint (colour, gradient, box shadow, ring, inset ring) except two side margins on the two debug logs (`mx-1` on the
symptom's one-line log, `mx-1.5` on the fix run's log). The symptom log appears in the debug default state; its one
line ("10 ns · driver: send 1 done", 27 characters) cannot wrap in 8 px less width. The fix-run log appears only after a
fix is chosen; its longest line ("12 ns · checker: COLLISION: 2 senders on the bus", 48 characters) wraps once at 390
before and, by character count, still once after; this is the one place a height could move and must be measured.
No text size changed, so no operated state was made taller on purpose.

### Gate result per embed

None: the gate was not run on any embed (see "Proved in"). No gate failure is recorded, because none was taken.

### Decisions a reviewer may overturn

- The sandbox's focal part is the shared object (bucket and queue, mailbox and slots), neutral glass raised and
  ringed; a reviewer may prefer the blocked process, or the queue line alone.
- Keys are neutral glass, to match the shared `IpcPanel` in the same lab, where the base and the lesson's own drawing
  had them amber.
- A blocked process is an amber object, not neutral: it follows the lab's own notice and the lanes. `ForkJoinVisualizer`
  keeps blocked neutral in its thread table, so the two differ.
- A rejected fix's verdict is rose (error) where it was amber, as in batch 4 (`RaceDebugChallenge`).
- The debug focal part moves from the symptom to the verdict once a fix is graded.
- The two debug logs became dark code screens; their padding is a box-shadow spread, so the layout is the base's
  except a 4 px (symptom) and 6 px (fix run) side margin.

### Unresolved

- **Nothing was looked at in a browser and no gate ran** (swap over 10 GB throughout; see "Proved in"). The look
  described above is what the code draws, not what I saw. A reviewer should treat this component as not yet verified.
- The call log's three tone colours (`text-amber-200`, `text-emerald-200`, `text-rose-200`) and the suspect buttons
  on the debug code screen (literal cyan, emerald and rose, and a `cyan-300` focus ring) keep their literal classes,
  on unchanged lines: they sit on the dark code screen in both themes, and the figure tokens follow the page theme, so
  their light values would be too dark there. The same was left in batch 4 (`RaceDebugChallenge`, `RaceConditionDebugger`).
- The literal-colour count, by the pattern `(text|bg|border|ring|accent)-<hue>-<shade>`: 49 in the base file (the task
  notes 50), 14 now, all of them the two items above.
- The two debug logs take their screen padding from a box-shadow spread of `--code-surface`, so the layout does not
  move; in forced colours the shadow is dropped and the log shows without its screen.
- The capture tool's ten states do not reach the sandboxes' calls, the debug fixes or the bench trace; there is no
  BEFORE capture of those states.
- The scripted runs' wait queue, mailbox slot and lanes, and the same-time outcome groups (the focal part of @864),
  are drawn by `ForkJoinVisualizer` parts and the kit's `OutcomeGroups`, not by this file.

### Closing stage (2026-12-10)

Component commit `7b27442d` (`MailboxSemaphoreGame.tsx` and its test). Base for every gate run: `36a3a3fe`. No lesson,
kit, gate, exceptions or baseline file was edited. Machine at each browser job: swap used 8.3 to 9.9 GB, memory free
46 to 67%, disk free 16 to 18 GB; every job went through `scripts/browser-slot.sh`, one at a time.

**1. Captures, and what I looked at.**

- The batch's `before/` folders for this component hold only `index.json` (the images were pruned), so I took BEFORE
  again from the live site, which serves the base: the capture tool, default state, 390 and 1440, both themes, into
  `test-results/design-previews/batch-5/MailboxSemaphoreGame/before-live/<slug>/` (28 captures, 0 errors).
- AFTER, the capture tool on the worktree, all seven embeds, 390 and 1440, both themes, `--states all --max-states 10`,
  with `--compare` against `before-live/`: `close/<slug>/`, 308 captures, 0 errors. These were taken after the first
  R6 edit and before the second (item 4); the second changes only a sandbox card in a blocked state, which the capture
  tool never reaches, so every state in `close/<slug>/` is drawn as the committed file draws it.
- The states the capture tool never reaches, with a scratch Playwright script (not committed), on the live site and on
  the worktree, 390 and 1440, both themes: @439 sandbox with B and C blocked, then after A's `put(1)`; @151 consumer 1
  blocked on the empty mailbox, then the mailbox full with the producer blocked in `put(4)`; @215 default, failing run
  opened, a wrong suspect, the culprit found, the rejected fix (`Move bus.put(1) right after bus.get(1)`), the
  accepted fix; @812 the bench trace at 30 ns, where `drv_done` is triggered (reached through "Reveal without
  predicting" twice). AFTER (final file) in `close/extra/` (44 images, `measure.json`), BEFORE in `extra-before-live/`,
  before | after sheets (dark row above light) in `close/extra/sheets/`. The first BEFORE run of the @439 and @215
  states did not hide the site's sticky header, so it covers part of those BEFORE images; the AFTER images hide it.
- Opened and looked at: the compare sheets of @439 (dark and light), @812 (light), @215 (dark) and @151 (light); the
  extra-state sheets of @439 B and C blocked (1440, then 390 after the fix), @151 mailbox full (390, then 1440 after the
  fix), @215 rejected fix (1440) and accepted fix (390), @812 `drv_done` triggered (1440). One states sheet of the
  capture tool (@864, sheet 3) is too small at its scale to judge anything; I judged nothing from those sheets.
- I applied R6 before the first capture, so I never saw the batch head's full-strength blocked cards on the page.

**2. R6 applied.** The declared focal part keeps the one strong treatment (bucket and queue, or the mailbox box:
neutral glass, offset 7, a 1.5 px ring and a soft glow). A blocked process card was an amber object at full strength,
raised to offset 7; it now rests like every other part: 40% of the amber body, the lit rim at offset 3, and its 1 px
`border-fig-amber` edge, with the existing amber status words. A queued message was the indigo body at full strength;
it is 40% of the indigo body with its full `fig-indigo` outline and the rim. In @215, once a fix is graded,
`data-fig-focus` leaves the symptom (the attribute is removed) and the verdict takes `data-fig-focus="fix-verdict"`,
so the declaration sits on the part that carries the glow; there is one `data-fig-focus` in the debug lab in every
state (unit test).

**3. Heights** (the scratch script's bounding boxes; base from the live site, after from the worktree, 390 and 1440,
both themes, every pair equal):

- Default, capture tool, every embed on its reserve, 0 px off: @439 and @164 2162 / 1496 (390 / 1440), @151 and @335
  2110 / 1490, @215 1268 / 1072, @812 2281 / 1649, @864 2243 / 1480.
- V18, the two logs that gained `mx-1` and `mx-1.5`: the symptom log is 16 px tall at 390 and 1440, base and now, in
  all six debug states; the fix-run log is 86 px (rejected fix) and 52 px (accepted fix) at 390, 70 and 52 px at 1440,
  base and now. The margins move no height.
- Whole embed in the extra states, base = now: @439 B and C blocked 2280 / 1566, after `put(1)` 2322 / 1638; @151
  consumer blocked 2110 / 1490, full 2256 / 1668; @215 trace 2862 / 2281, wrong suspect 1324 / 1108, found 1586 / 1229,
  rejected 2521 / 2008, accepted 2559 / 2062; @812 at `drv_done` 5762 / 4049.

**4. Fixed after looking.**

- With R6's first edit a blocked card kept a 1 px inner amber ring that doubled its edge to 2 px. In the B-and-C-blocked
  state (1440 dark) the two 2 px amber edges stood out as much as the focal bucket's ring. I removed the inner ring:
  the 1 px amber edge, the 40% amber body and the words carry "blocked", and the bucket leads (seen at 390, both
  themes).
- After a fix is graded the symptom was still a full-strength raised rose object beside the lit verdict. It now rests
  as rose at 40% (1 px outline, the rim, offset 3). Seen at 1440 (rejected) and 390 (accepted), both themes: the verdict
  leads, the symptom reads as the rose part it was.
- Looked at and left: the picked fix stays a raised cyan object (a choice made, small, beside the lit verdict); the
  bench's triggered `drv_done` card stays lit cyan (the bench declares no focal part, and it is the one lit part at that
  moment); queued messages at 40% read in light as a pale body inside the indigo outline.

**Proof of words and behaviour.** In jsdom, the batch-head file (as it stood at `f3a8943f`) against the committed one,
side by side, each in its own `<form>`; for the six prop sets of the seven embeds (@151 and @335 share
`mode="mailbox"`), 8 seeded walks of 120 actions each over every enabled control, the playback timer advanced 1.5 s on about one action in
eight. Compared at each step: every element's tag, own text, `aria-*`, `role`, `title`, `data-testid`, `id`, `name`,
`for`, `type`, `value`, `open`, `hidden`, `disabled`, `tabindex`, `min`, `max`, `step`, `href`, `checked` (React ids
normalised), live input value and checked state, the whole text, and the list of enabled controls before each action.
**5,808 compared states, 0 differences.** Reached: a blocked process 4,017, the culprit found 151, a rejected fix 44,
the accepted fix 21, a triggered event 8. Check of the check: a copy of the batch head with "running · holds" and
"Code review: " altered gave 1,856 differing states. Classes and `data-fig-*` are not compared. The scratch files were
deleted before the commit.

**Checks.** Unit tests 23 of 23 (one new: a queued message rests at 40% while the slots stay focal; two extended: a
blocked card has no glow, no offset 7 and no inner ring; the verdict carries `data-fig-focus` and the glow, the symptom
neither). eslint on both files: clean. `npx tsc --noEmit -p .`: exit 0, no output.

**Gate, one unmodified run per embed after the last edit** (19:23 to 19:26,
`node scripts/figure-gates.cjs <lesson.mdx> --base 36a3a3fe1cc987b7f3037f3baf9ca9339e9f7ae6 --url http://127.0.0.1:3210 --only 'MailboxSemaphoreGame@<line>'`):

| Embed | Last line | Notes |
|---|---|---|
| ipc @439 | `FAIL — 1 of 11 gates failed` | G14 first drawing pixels 0.00% changed (R1). G5 100 texts min 6.07:1, 80 marks min 3.21:1 |
| ipc @812 | `PASS — every required gate passed` | two G14 REVIEW notes, no drawing isolated (R2). G5 measured no text or mark |
| ipc @864 | `FAIL — 1 of 11 gates failed` | G14 (R1). G5 144 texts min 6.01:1, 64 marks min 3.31:1 |
| mailboxes @151 | `FAIL — 1 of 11 gates failed` | G14 (R1). G5 104 texts min 6.01:1, 96 marks min 3.23:1 |
| semaphores @164 | `FAIL — 1 of 11 gates failed` | G14 (R1). G5 100 texts min 6.07:1, 80 marks min 3.20:1 |
| semaphores @215 | `PASS — every required gate passed` | two G14 REVIEW notes (R2). G5 40 texts min 8.17:1, 12 marks min 4.78:1; G17 0 findings |
| I-UVM-2B @335 | `FAIL — 1 of 11 gates failed` | G14 (R1). G5 104 texts min 6.01:1, 96 marks min 3.24:1 |

Every G14 failure is "first drawing pixels 0.00% changed". This file draws no SVG of its own (no `<svg` in it), and
`ForkJoinVisualizer.tsx` and the kit are unchanged since the base, so the first drawing the gate isolates is a shared
part unchanged since the base, as R1 accepts (the batch record names it `ProcessLanes`; I did not identify it in the
gate's crops myself). The results equal the wrap job's record for all seven embeds.

**Still open** (not this stage): V12 and V14 (keyboard focus on the sandbox calls, the 16 px "Step through the failing
run" target) predate the batch; the call log's three literal tones and the suspect buttons' literal colours on the dark
code screen stay (V28, a code-screen token set).
