# Ranked backlog, 2026-12-24

> Source: a read-only audit on 2026-12-24 by five lens auditors (practice and assessment, learner journey, curriculum
> coverage, discovery and technical health, open records), each finding checked by a second agent, then merged by a
> planner. Nothing was built or run for this plan. Status of each batch is tracked only in `TASKS.md`
> ("Learning Backlog").


Built from practice.md, journey.md, coverage.md, technical.md and records.md after the skeptic's check. Base commit: `4fe22bf15`. Planner's reading of files and code only: nothing was built, run or opened in a browser. Sizes are estimates: S under half a day, M about a day, L more than a day.

Ranks order learner value per unit of work. Inside a batch, work in rank order unless a dependency is named.

## Rules for running batches in parallel

1. **Two waves.** Wave 1: A to I, in parallel. Wave 2: J, after wave 1 is merged, because it touches nearly every page.
2. **Shared files belong to the lead at merge.** Builders do not commit these; they list the line they need in their report: `package.json`, `package-lock.json`, `.github/workflows/quality-gates.yml`, `TASKS.md`, `src/generated/*` (regenerate after each merge).
3. **Learner store.** `backup.ts`, `keys.ts` and `learner-store/index.ts` stay untouched. A extends the quiz record in `assessments.ts`, C the visit record in `lessons.ts`, E the interview record in `interview.ts`, each with optional fields, so old records still load. Put new tests in new files, not in the shared `backup.test.ts` or `repositories.test.ts`. If a new storage key proves necessary, stop and give that change to the lead.
4. **Lesson files have one owner.** A: A-UVM-8 (one explanation). E: F1C and F2E. G: A-UVM-4A, A-UVM-4B, B-APB-1, A-UVM-9, E-SOC-1. H: B-AMBA-F1 and new lesson files. No other batch edits an `.mdx` lesson.
5. **Another session is editing lessons.** Branch `figures/batch-13` (worktree `sv-uvm-guide-fu`) has uncommitted lesson and VisualRecap edits, and figure bases for others, F2E included. Merge it first, or rebase E, G and H onto it.
6. **Frozen lesson.** F1C is one of the six lessons with a released figure baseline. Add prose and code only; run its figure gate after the edit and change no figure.
7. **Machine.** 16 GB of memory, and the load average was near 380 when this was written, shortly after a restart. Run UVM Verilator builds one at a time, Vitest with two workers, and at most one dev server for all rendered-page checks.
8. **Honest claims.** A lab command, log or mutant signature is published only after it was run, with the tool version. Otherwise the page says it was not run or cannot run on a free tool.

## Batches and file ownership

| Batch | Items | Owns |
|---|---|---|
| A-quiz | 1, 2, 9, 15, 17 | `src/components/ui/Quiz.tsx`, `src/components/assessment/Placement*`, `placementQuizData.ts`, `src/server/assessment-question-bank.ts`, `assessments.ts`, `src/lib/learner-stats.ts`, `src/lib/srs/`, `/assessment`, `/dashboard/review`, `/quiz` |
| B-search | 3 | `src/components/search/`, `scripts/generate-search-index.mjs` |
| C-lesson-nav | 4, 6, 16 | `learning-route-state.ts`, `continue-lesson*.ts`, `lessons.ts`, `DashboardPageClient.tsx`, `src/components/curriculum/` (reading and route files), `curriculum/[...slug]/page.tsx` |
| D-practice-hub | 7, 8 | `src/components/practice/`, `practice-links.ts`, `site-links.ts`, new kata generator, new `/practice/setup` page |
| E-interview-t1 | 13, 20 | `content/interview-questions/`, `/interview-prep`, `src/components/interview/`, `interview.ts`, `StepPreview.tsx`, F1C, F2E |
| F-lab-platform | 10, 14, 22 | Existing lab folders (README, `lab.json`), the lab page folder, `lab-manifest.ts`, `lab-graders.ts`, `generate-lab-registry.mjs`, `labsPlatformAudit.spec.ts`, new runner script |
| G-new-labs | 11, 18, 24 | New lab folders, `compile-units.json`, `learning-paths.ts`, `/projects`, five lessons (rule 4) |
| H-new-lessons | 12, 21 | New lesson files, `curriculum.manifest.json`, `content/flashcards/`, `curriculum-spine.md`, B-AMBA-F1 |
| I-delivery | 5 | `public/_headers`, `docs/deploy/cloudflare.md` |
| J-site-wide (wave 2) | 19, 23 | Metadata of non-lesson pages, sitemap test, accessibility spec and the faults it finds |
| owner | 25 | Nothing until the owner decides |

## Items

### 1. Placement quiz: spread the answers and add AMBA (A-quiz, M)
Sources: journey-1, practice-10.
- The right answer is option 1 in all 14 questions, so always picking the first gives 100% and Tier 4. No question covers AMBA, though Tier 4 can be recommended.
- Reorder the options first and ship that on its own: option ids are kept, so saved attempts stay valid.
- Then add 3 or 4 sourced AMBA questions as a fourth area, connect it to the AMBA track (`placementArea` is null today), and bump the assessment and scoring versions.
- Done when: no position holds over 40% of answers; always choosing one position never reaches Tier 3; the scoring tests cover the new area; an old saved attempt still loads and is labelled as an earlier version.

### 2. Shuffle lesson quiz options (A-quiz, S)
Source: practice-6.
- Correct positions are 210/413/321/214 over 1,158 questions and never change on retry.
- Shuffle after mount and on every retry. Server and first client render must match.
- First reword the A-UVM-8 explanation at `index.mdx` line 1830 that names an option by position. Search explanations for other positional wording.
- Done when tests show that order changes on retry, that scoring and per-option feedback follow the option, and that hydration gives no warning.
- Not included: about 293 questions where the right option is much longer than the rest (see Next).

### 3. Search that finds what engineers type (B-search, M)
Sources: records-search-recall, journey-4.
- `get_next_item`, `item_done`, `timescale`, `4KB boundary crossing`, `null pointer` and `scoreboard mismatch` all return nothing.
- Index identifiers from code per section, the knowledge hub's key terms and resource names. Add a small synonym list, any-word ranking when all-words finds nothing, then an edit-distance fallback.
- Set a size budget for the index (192 KB today, loaded on demand).
- Done when a fixed list of about 40 queries each return a named lesson in the top 3, including the zero-result queries in journey.md and records.md, and queries that work today do not get worse.

### 4. Route position after a peek ahead (C-lesson-nav, S)
Source: journey-3.
- `nextOnRoute` uses each module's latest opened lesson and ignores `completedLessons`, so opening the last lesson makes the route look finished.
- Use lessons marked done, else the first unopened lesson. Keep the documented rule that reviewing an earlier lesson does not move the learner back.
- `tests/lib/learning-paths.test.ts` near line 342 pins today's behaviour and must change with a stated reason.
- Done when unit tests cover peek ahead, review of an earlier lesson, all done, and an empty record.

### 5. Cache hashed assets (I-delivery, S)
Source: technical-immutable-static-assets.
- `/_next/static` files answer `max-age=0, must-revalidate`; a lesson references 38 scripts.
- Add `public/_headers` with a one-year immutable rule for `/_next/static/*` only.
- Done when a test finds the rule and, after deploy, curl shows the header on one script and one font while HTML is unchanged.

### 6. Honest reading time (C-lesson-nav, S)
Source: journey-2.
- Raw MDX words are divided by 180, so F1A shows 131 min against about 62 for its rendered text.
- Count prose from the parsed MDX, without component props, code and quiz data. Show core time (Quick Take and Mental Model) apart from full time, and a total per route.
- Done when a fixture lesson gives an exact count and F1A stays under an agreed upper bound.

### 7. Kata index on the Practice hub (D-practice-hub, M)
Source: practice-1.
- 140 katas in 105 lessons are missing from `/practice`. (Site search does index their headings.)
- Generate title, lesson, tier, anchor and a stable id at build time; add a Katas section grouped by tier.
- Done when a test finds every kata heading in the list and every anchor in its lesson.

### 8. Set up a simulator (D-practice-hub, M)
Sources: journey-5, practice-7.
- No page has install steps. F2E has VCS, Questa and Xcelium commands and a short EDA Playground route; `/resources` only describes the tools.
- Add `/practice/setup`: Verilator 5 on macOS, Linux and WSL; uvm-core; the solver `randomize()` needs; a first run with its real output; the EDA Playground route and the UVM versions it offers (`/resources` lists 1.1d, 1.2 and 1800.2-2017); what still needs a commercial tool.
- Check each step against the tool's official documentation. Mark platforms that were not tried.
- D adds the hub link. F links it from the run card, G from `/projects`, E from F1C and F2E. Agree the URL before starting.
- Done when a link test passes and the first run was captured on this Mac. After item 3 lands, "verilator" must find the page.

### 9. Missed quiz questions come back (A-quiz, L)
Sources: practice-2, journey-10.
- A quiz result keeps only counts, and the review queue holds flashcards only.
- Generate quiz JSON per module from the MDX. Store missed question ids in the quiz record. Add a "Questions you missed" lane to `/dashboard/review` that clears after later correct answers.
- Quiz ids are hashes of question text: drop entries whose question changed. Respect the record size limit.
- Done when tests cover record, merge, size cap, an edited question and the lane, and the generated count equals the count in the MDX.

### 10. Free-tool command for every lab, and no false run claims (F-lab-platform, L)
Sources: records-run-commands, journey-6, records-false-run-text.
- First, half a day: rewrite three passages. `ahb_checker` README line 95 claims an in-browser run; `uvm_callbacks` line 30 and `axi_scoreboard` line 16 name a runner learners are not offered.
- Only 8 of 31 READMEs have `verilator --binary`.
- Then generate each lab's command from `compile-units.json` (read only; G owns it), run it, and show it in the run card with a link to item 8.
- `ahb-checker-lab` and `coverage-advanced-1` are recorded as blocked. Formal, PSS and the strategy document need a named tool or a plain "no free tool runs this".
- Done when the lab audit requires a tested command or a stated reason for every available lab and fails on wording that claims an in-browser run.

### 11. Milestone M7: build a register model (G-new-labs, M)
Sources: coverage-01, records-project-duts (M7 part), coverage-03 (M7 part).
- M7 points at `ral-mirror-bug`, which repairs one supplied file.
- New lab `ral-build-1`: supplied APB register block (RW, RO, W1C, volatile counter) and APB agent. The learner writes register classes, adapter and predictor, then runs `uvm_reg_hw_reset_seq` and a W1C test. Three mutants.
- Reuse the register bench in A-UVM-4A and the design in B-APB-1. Offer the DUT and mutants as the optional pack for the M7 project.
- Done when the solution runs clean, each mutant gives its error, the strict lab audit passes and M7 names this lab. Link it from A-UVM-4A, A-UVM-4B and B-APB-1.

### 12. Build a regression (H-new-lessons, M)
Source: coverage-06.
- Regression is prose only, yet M8 requires one command that runs every test over several seeds.
- New sub-lesson of E-DBG-1 with a short standard-library Python runner: test list, seeds, parallel jobs, pass or fail from the log, buckets, rerun command, exit code for CI. Supplied fake logs let a learner run it without a simulator.
- Needs manifest entry, flashcards, quiz, figure in the current look and spine note.
- Done when a unit test covers good, failing, empty and hung logs, and the printed output in the lesson was captured from the script.

### 13. T1 practice gaps and interview coverage (E-interview-t1, M)
Sources: practice-5, practice-12, journey-9, records-interview-gaps.
- F1C is the only T1 module without a kata. F1A, F1C (1 each), F1B and F2E (2 each) are under the spec's three questions. I-UVM-3C, E-RISCV-1 and E-AI-1 have none.
- Add the F1C keyword-clash kata (draft in practice.md, not yet compiled), nine T1 questions in `systemverilog.json`, and two questions for each of the three empty modules. Create no new bank file.
- The page notice says the banks are being reviewed, while commit 3f53f5a88 says all six passed. Confirm in the review records, then replace it with a reviewed date, and keep the advice to follow the lesson if they disagree.
- Done when a new coverage test passes: each T1 folder has a kata and at least 3 questions, every module at least 1. The kata solution compiles in `npm run test:sv`, and the F1C figure gate shows no new finding.

### 14. Check a pasted simulator log (F-lab-platform, L)
Source: records-lab-log-check.
- 144 of 157 lab steps are self-attested; only 4 of 30 labs have a check, and it reads source text.
- Add a browser-side step type with must-match, must-not-match and per-mutant patterns in `lab.json`. Label it a log check, not proof.
- Start with `fifo-1`, `arbiter-1`, `dma-1`, `multi-agent-vseq` and `axi-scoreboard-lab`, using logs captured in item 10.
- Done when good, bad, truncated and wrong-lab logs each give the right message in tests.

### 15. Mastery by module and objective (A-quiz, M; after 9)
Source: practice-4.
- 1,151 of 1,158 questions carry an objective number that is never saved. Weak lessons are already named; weak objectives are not.
- Save correct and total per objective, and show module rows on `/assessment`.
- Done when seeded records name the weak objective and older records load without it.

### 16. Resume inside a long lesson (C-lesson-nav, S)
Source: journey-8.
- Continue opens the top of lessons of 11,000 words and more.
- Save the active heading id per lesson; offer "Resume at <section>" on the lesson and in Continue. Do not scroll without a click.
- Done when tests cover the round trip and a heading that no longer exists.

### 17. Mixed checkpoint per tier (A-quiz, M; after 9)
Source: practice-3.
- No test mixes modules except the 14-question placement quiz.
- Add `/quiz/checkpoint/[tier]`: about 20 questions across the tier, score by module, links to weak lessons. Link it from `/assessment`.
- Done when tests show a wide draw, right scoring and browser-only results.

### 18. Reset and error injection lab (G-new-labs, M)
Sources: coverage-02 (first step), practice-11, records-labs-apb-reset.
- A-UVM-9 owns no lab, though M8 depends on it. The lesson already has a runnable bench, a planted DUT bug and a two-mutant kata: package and extend those.
- Task: make a supplied bench survive a mid-transfer reset and account for an injected error.
- Done when the solution runs clean, both mutants give an error, and the strict lab audit passes.
- A separate APB lab is dropped: item 11 uses APB, and B-APB-1 has a full kata.

### 19. Canonical and share data for 37 pages (J-site-wide, M)
Source: technical-canonical-og-non-lesson.
- 37 of 67 non-lesson pages have no canonical; those sampled share as the home page.
- One `pageMetadata({ title, description, path })` helper, used on every public page.
- Done when a test finds, for every sitemap page, a canonical and `og:url` equal to its path.

### 20. Attempt an interview answer (E-interview-t1, M)
Sources: records-interview-attempt, journey-11.
- Answers can only be revealed. Add: type an answer, reveal, tick the rubric points covered, save in the browser, reset.
- Keep attempts inside the existing interview record with a size cap (100,000 characters today).
- In the same change, render code spans in the home page preview, which prints raw backticks.
- Done when tests cover save, reload, merge, cap and reset, and the preview has no backtick.

### 21. Clock and reset domain crossing lesson (H-new-lessons, M)
Source: coverage-04.
- `multi-clocking` has a runnable two-flop pulse synchronizer and B-AMBA-F1 explains Gray pointers. Missing: async FIFO code, a pointer bug to find, and worked reset crossing.
- New T4 lesson that links to those two and does not repeat them: handshake, Gray-pointer FIFO, reconvergence, RDC, what simulation cannot show, assertions. Runnable bench with a planted binary-pointer bug.
- Simulation shows a binary pointer failing only if the bench models per-bit skew; say so and model it.
- Done when the bench compiles, passes clean and fails on the mutant, with captured logs. Link from B-AMBA-F1.

### 22. Run lab solutions and mutants in CI (F-lab-platform, L; after 10)
Source: records-run-references.
- CI only lints SystemVerilog, so a solution that stops working is not noticed.
- `scripts/run-lab-references.mjs` builds and runs each supported solution and mutant and compares log signatures in a data file. Start with the 8 labs that already publish a command.
- Keep UVM builds within the CI time budget: a separate job or nightly run if needed.
- Done when a deliberately broken solution and a neutralised mutant each fail the script, and every lab left out has a reason.

### 23. Automated accessibility check (J-site-wide, M)
Sources: technical-automated-a11y-check, technical-fsm-nested-button.
- No axe rule runs anywhere. Add `@axe-core/playwright` and one spec over about 10 page types in light and dark, failing on serious and critical results.
- Fix the known nested control in `StateMachineDesigner.tsx` and what the first run finds. Accepted exceptions are listed by rule and page.
- Done when the spec passes in CI and fails on a planted nested button.

### 24. Milestone M8: code capstone (G-new-labs, L; after 18)
Sources: coverage-02 (second step), records-project-duts (M8 part).
- M8's only editable file is a strategy document.
- DMA subsystem: DUT, interfaces and five selectable mutants supplied, no bench starter, acceptance as in the M8 brief, mutant key behind a spoiler. Keep the strategy lab as its planning step.
- Done when the reference solution passes three clean seeds and catches all five mutants, and M8 names the lab.

### 25. Licensed standards PDFs in the public repository (owner, S)
Source: technical-lrm-pdfs-public.
- `system_verilog_lrm.pdf` and `uvm_lrm.pdf` download without sign-in and carry "Authorized licensed use" footers. Full copies also sit in old commits.
- No agent may delete them, rewrite history, force-push or change repository visibility before the owner decides. Do not name the licensee in any tracked file.
- After the decision: carry it out, point docs to the official IEEE pages, and confirm with anonymous requests.

## Next, not in the 25

| Work | Source | Why it waits |
|---|---|---|
| Capture lesson logs now traced by hand (about 47 lessons) | records-lesson-logs | Logs are labelled honestly; reuse item 22's runner; touches many lessons |
| Even out about 293 quiz questions by option length | practice-6 | Large content pass; the shuffle removes the position clue first |
| First lab for constraints and covergroups | coverage-05 | Lessons already have write-from-spec katas |
| M6 project pack (reordering AXI read slave), then M0 to M5 | coverage-03, journey-7 | Writing the DUT is the stated design of the projects |
| AXI4-Stream and AXI4-Lite bench lesson | coverage-10 | Good next lesson after item 21 |
| SDF, timing checks and X triage section | coverage-07, records-gls | One Expert section is enough |
| Formal property planning; block-level verification plan | coverage-09, coverage-08 | Better as additions to existing lessons |
| Kata done marks | practice-8 | Needs item 7's stable ids and a new storage key |
| Error pages outside lessons | technical-error-boundaries | Safety net; no crash observed; S, good filler |
| Structured data, sitemap dates | technical-structured-data-lastmod | Indirect learner benefit |
| Lesson HTML size check | technical-lesson-html-budget | Check is S to M; reduction is L |
| README and contributor links; Dockerfile; unused packages | technical-readme-front-door, technical-docker-build, technical-dead-deps-stale-files | No learner effect |

## Questions for the owner

1. PDFs (item 25): make the repository private, or remove the files and rewrite history? Privacy is the quicker containment; check that the Cloudflare build keeps access.
2. May `TASKS.md` row 2 close once item 13 is merged?
3. Will you register the site in Google Search Console and Bing Webmaster Tools? Both are free and need your account. (technical-search-console)
4. Should the site cover functional safety and security, or mixed-signal modelling, as electives? Suggested: not now. (coverage-11, coverage-12)
5. May agents delete the six unused assessment components, `test_output.txt` and the stale `SESSION_HANDOFF.txt`? The hidden community pages stay, as already recorded. (journey-12, technical-dead-deps-stale-files)
