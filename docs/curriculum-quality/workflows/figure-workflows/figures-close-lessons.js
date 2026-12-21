export const meta = {
  name: 'figures-close-lessons',
  description: 'Closing stage of a hand-drawn figures batch: gate faults fixed first (one Opus job), then the lead\'s rulings carried out per lesson file (Opus, two lanes), one budgeted reviewer on the rendered pages, faults fixed and checked, the write-up extended and the branch pushed',
  phases: [
    { title: 'Gate', detail: 'one Opus job on the gate scripts, alone' },
    { title: 'Fix', detail: 'one Opus job per lesson group, two at once' },
    { title: 'Review', detail: 'one budgeted reviewer who drew nothing' },
    { title: 'Faults', detail: 'fixers for faults, then one checker' },
    { title: 'Wrap', detail: 'checks, write-up section, push, stop the server, prune' },
  ],
}

// Token ceiling (owner rule: every unattended workflow has one), measured from the run's start.
const CEILING = args.ceiling || 0
const SPENT_AT_START = budget.spent()
const capped = (prompt, opts) => {
  if (CEILING && opts && opts.label !== 'wrap' && budget.spent() - SPENT_AT_START > CEILING) {
    log(`token ceiling ${CEILING} reached at ${budget.spent() - SPENT_AT_START}: stopping before ${opts.label}`)
    throw new Error('token ceiling reached')
  }
  return agent(prompt, opts)
}

const MAIN = args.root
const WT = args.wt
const B = args.batch
const BRANCH = args.branch
const BASE = args.base
const TOOLS = args.tools
const PORT = args.port || 3210
const STATE = `${TOOLS}/batch-${B}`
const P = 'docs/planning/site-design-refresh-2026-11-10'
const URL = `http://127.0.0.1:${PORT}`
const EVID = `test-results/design-previews/batch-${B}`
const T = 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>'
const JOBS = args.jobs
const GATE = args.gateJob
const DECISIONS = args.decisions
const REVIEW_MODEL = args.reviewModel || 'opus'

const CTX = `You are part of the CLOSING STAGE of "figures batch ${B}" for a course site that teaches SystemVerilog and UVM (Next.js 14, lessons are MDX in content/curriculum). The batch redrew hand-drawn lesson figures (inline SVG and HTML figures inside the lesson MDX) in the new figure look (one idea, one focal part, depth, colour with meaning, both themes; DESIGN.md sections 13 and 14 under ${P}/). Its write-up is ${P}/cloud/batch-${B}.md (one section per lesson, then "Independent review", whose findings are numbered, and "Still open"), with one part write-up per lesson in ${P}/cloud/batch-${B}.parts/. The lead has now reviewed the rendered pages and ruled; this stage carries those rulings out and closes what was left undone.

WHERE YOU WORK
- Git worktree (the ONLY place you may edit): ${WT} (branch ${BRANCH}). cd there first. Base commit for every gate run: ${BASE}. The branch has since merged origin/main (checkpoint 55), so the gate scripts are main's.
- The main checkout ${MAIN} belongs to other jobs: never edit, stage or commit there. Never push to main or curriculum-quality-program. Do not edit TASKS.md, the diagram kit (src/components/visual-system/**), any component under src/, or an existing gate base file. Only the GATE JOB may edit scripts/figure-gates*, scripts/figure-gates.exceptions.json and tests/scripts/figure-gates.test.ts.
- The dev server for the worktree is ${URL} (hot reload). ${STATE}/dev.sh status|start|stop manages it (port ${PORT}, this batch's only server): if status says down, run "${STATE}/dev.sh start" and wait; never start one any other way. Another batch runs its own server on port 3210 and its own worktree: never stop, use or edit either. Never run "next build" or "npm run build" (node_modules is a symlink).
- SCRATCH FILES: the session scratchpad is shared by every job of every batch that runs in this session. Write scratch files only in a folder of your own inside it, named after your batch and your job; never write, edit or run a file at the scratchpad's top level, and read a script you wrote earlier before you run it again (batch 10: one job overwrote another batch's gates.sh, and that batch ran the wrong gates). A timeout goes on the gate command itself, never on the wait for a browser slot.
- MACHINE: 16 GB, shared. EVERY browser job (capture, gate run, Playwright script) goes through scripts/browser-slot.sh (two slots for the whole machine); run ONE at a time and wait for it. Before a browser job check "sysctl -n vm.swapusage", "memory_pressure -Q | tail -1" and "df -g /": wait only if swap used is over 12 GB, memory free is under 20% or free disk is under 5 GB (a high swap number with plenty of free memory is no reason to wait); then wait five minutes and look again, six times at most, then report it. Vitest only with NODE_OPTIONS='--require @prisma/client' and --maxWorkers 1, only the test files you need. Allow a gate run 15 minutes and a page load 300 s; retry a browser timeout once. Never sleep longer than 2 minutes in one command.
- Gate: node scripts/figure-gates.cjs <lesson.mdx> --base ${BASE} --url ${URL} [--only '<id>'] (usage is in the script's header; ids carry line numbers, so grep -n for the line first). Captures: scripts/figure-capture.cjs (header has the usage; the batch's helper scripts are in ${STATE}/).
- git: commit only your own paths (git commit --no-verify -m "<subject>" -m "${T}" -- <paths>). If the index is locked, wait ten seconds and retry. Never stash, reset, checkout, restore or clean. No path under /Users, no secret and no email address in a committed file.

HARD RULES (unchanged from the batch)
- No word, number, <title>, <desc>, caption, aria-* value or role of a figure changes, and no lesson text outside the figures named for your job changes by a single character (prose is compared exactly). Paint, depth, position and layout only. data-fig-* attributes are markers, not words.
- Colour only through the figure tokens and the protected role and state hues (DESIGN.md sections 13 and 14); a hue inside a drawing means a role, a state or the ramp; code, logs and waveforms stay the dark code screen in both themes; no literal colour classes.
- Text holds 11 px at 390; a label keeps 4 px clear of borders, lines and other labels; the phone composition (below 640 px) is its own drawing.
- A gate proves only what it measures: always also LOOK at what you changed (Read the image files; 390 and 1440, both themes).
- Write plainly. Report only what you did and saw. If something failed or you skipped it, say so.

THE LEAD'S RULINGS FOR THIS STAGE (apply them; do not reopen them)
${DECISIONS}`

const JOB_SCHEMA = { type: 'object', properties: { key: { type: 'string' }, commits: { type: 'array', items: { type: 'string' } }, items: { type: 'array', items: { type: 'object', properties: { item: { type: 'string' }, outcome: { type: 'string', enum: ['done', 'not needed', 'blocked'] }, how: { type: 'string' } }, required: ['item', 'outcome', 'how'] } }, gates: { type: 'array', items: { type: 'object', properties: { lesson: { type: 'string' }, run: { type: 'string' }, result: { type: 'string' } }, required: ['lesson', 'run', 'result'] } }, looked: { type: 'string' }, unresolved: { type: 'array', items: { type: 'string' } } }, required: ['key', 'commits', 'items', 'gates', 'looked', 'unresolved'] }

phase('Gate')
let gate = null
if (GATE) {
  gate = await capped(`${CTX}

YOU ARE THE GATE JOB, and you work alone: no other job runs until you return. You may edit scripts/figure-gates.cjs, scripts/figure-gates/*.cjs, scripts/figure-gates.exceptions.json and tests/scripts/figure-gates.test.ts, and nothing else. A gate change must never let through what the gate is there to catch: every change gets a unit test that shows the old false failure now passes AND a test that shows a real fault of the same kind still fails.
${GATE.brief}
Then: NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1 tests/scripts/figure-gates.test.ts ; eslint on the scripts you changed; start the server and run the gate with --only for each figure named in your brief plus the control figures it names, one at a time. Commit the gate change ("Figure gates: <what>") and, separately, the exceptions. Add a section "Gate changes (closing stage)" to ${P}/cloud/batch-${B}.md, before "## For the release" (what each change does, its tests, the before and after gate line per figure) and commit it. Leave the server running.
Budget: about ${GATE.budget || 140} tool calls. Return one entry per item of your brief and one gate line per figure you ran.`, { label: 'close:gate', phase: 'Gate', model: 'opus', schema: JOB_SCHEMA })
  log(`gate job: ${gate ? gate.items.filter(i => i.outcome === 'done').length + '/' + gate.items.length + ' items done' : 'NO RESULT'}`)
}

const job = (j) => `${CTX}

ANOTHER CLOSING JOB works in this worktree at the same time on other lesson files: edit only the files named for your job. The gate job before you reported (JSON): ${JSON.stringify(gate ? { items: gate.items, gates: gate.gates, unresolved: gate.unresolved } : 'no gate job ran')}.

YOUR JOB (${j.key}): ${j.files.join(', ')}.
${j.brief}

Then, for every figure you changed: a fresh capture at 390 and 1440 in both themes into ${EVID}/<lesson slug>/close/ (one contact sheet per figure) and LOOK at it beside the batch's sheet in ${EVID}/<lesson slug>/after/ ; the gate with --only from an unmodified run after your last edit. Then, for EVERY lesson file of your job (edited or not), ONE full lesson gate run (no --only) after your last edit: record the line per gate, and for each failure say whether it is in a figure of this batch, in another lane's visual (an interactive or kit figure this batch did not touch: record and leave), or covered by a ruling. Prove the prose untouched: git diff ${BASE}..HEAD -- <file> must show changes only inside the batch's figures (say how you checked). Commit each lesson with subject "Figures batch ${B}: <lesson> closing fixes", and add a "Closing stage" section to its part write-up in ${P}/cloud/batch-${B}.parts/ (what you did per item, the gate lines, what you looked at) in its own commit.
Budget: about ${j.budget || 90} tool calls. Return one entry per item of your brief and one gate entry per run.`

const FINDINGS = { type: 'object', properties: { findings: { type: 'array', items: { type: 'object', properties: { lesson: { type: 'string' }, severity: { type: 'string', enum: ['fault', 'minor'] }, where: { type: 'string' }, what: { type: 'string' }, evidence: { type: 'string' } }, required: ['lesson', 'severity', 'where', 'what', 'evidence'] } }, covered: { type: 'string' }, notCovered: { type: 'string' } }, required: ['findings', 'covered', 'notCovered'] }
const FIX_SCHEMA = { type: 'object', properties: { lesson: { type: 'string' }, results: { type: 'array', items: { type: 'object', properties: { finding: { type: 'string' }, outcome: { type: 'string', enum: ['fixed', 'not a fault', 'blocked'] }, how: { type: 'string' } }, required: ['finding', 'outcome', 'how'] } }, commit: { type: 'string' }, gates: { type: 'string' } }, required: ['lesson', 'results', 'commit', 'gates'] }
const CHECK_SCHEMA = { type: 'object', properties: { verdicts: { type: 'array', items: { type: 'object', properties: { lesson: { type: 'string' }, finding: { type: 'string' }, verdict: { type: 'string', enum: ['closed', 'still open', 'new fault'] }, evidence: { type: 'string' } }, required: ['lesson', 'finding', 'verdict', 'evidence'] } }, note: { type: 'string' } }, required: ['verdicts'] }
const WRAP_SCHEMA = { type: 'object', properties: { head: { type: 'string' }, pushed: { type: 'boolean' }, gateSummary: { type: 'string' }, perLesson: { type: 'array', items: { type: 'object', properties: { lesson: { type: 'string' }, result: { type: 'string' } }, required: ['lesson', 'result'] } }, releaseFiles: { type: 'array', items: { type: 'string' } }, open: { type: 'array', items: { type: 'string' } }, problems: { type: 'array', items: { type: 'string' } } }, required: ['head', 'pushed', 'gateSummary', 'perLesson', 'releaseFiles', 'open', 'problems'] }

phase('Fix')
const q = [...JOBS]
const done = []
const lane = async () => {
  while (q.length) {
    const j = q.shift()
    const r = await capped(job(j), { label: `close:${j.key}`, phase: 'Fix', model: 'opus', schema: JOB_SCHEMA })
    done.push({ job: j, result: r })
    log(`close ${j.key}: ${r ? r.items.filter(i => i.outcome !== 'done').length + ' items not done; ' + r.gates.length + ' gate runs' : 'NO RESULT'}`)
  }
}
await parallel([lane, lane])

phase('Review')
const review = await capped(`${CTX}

YOU ARE THE INDEPENDENT REVIEWER of this closing stage. You drew nothing and you edit nothing: you report. The gate job's account (JSON): ${JSON.stringify(gate)}. The lesson jobs' accounts (JSON): ${JSON.stringify(done.map(d => d.result))}.
1. The gate changes: read their diff (git log --oneline to find the commits) and the new tests. Does any change let through a changed word, a changed aria value, low-contrast text or an unmarked focal part that the gate caught before? Is each new exception entry true (the joined words unchanged)?
2. The figures the closing jobs changed: their new sheets are in ${EVID}/<lesson slug>/close/ . Your lens is art direction and correctness on the rendered page: one idea and one focal part with the rest at rest, a hue always means a role, a state or the ramp, text legible at 390 (11 px floor), nothing cut off, overlapping or touching (4 px), the lead's rulings carried out as written. Also read git diff for the closing commits on the lesson files for any changed word, aria-* value, role or prose character.
A "fault" is something a learner would notice as wrong or broken, a changed word, a ruling not carried out, a gate weakened, or a rule of section 14 plainly broken; everything else worth saying is "minor". Give each finding the lesson, the place (figure, width, theme), what is wrong and the evidence (image path, measured value or diff line). No praise. At most 15 findings.
HARD BUDGET: at most 40 images opened, 4 browser runs (through scripts/browser-slot.sh; only where an image is missing) and 70 tool calls in all.`, { label: 'review', phase: 'Review', model: REVIEW_MODEL, schema: FINDINGS })
const findings = review ? review.findings : []
const faults = findings.filter(f => f.severity === 'fault')
log(`review: ${findings.length} findings, ${faults.length} faults`)

phase('Faults')
const fixes = []
const fq = [...new Set(faults.map(f => f.lesson))]
const fixLane = async () => {
  while (fq.length) {
    const c = fq.shift()
    const list = faults.filter(f => f.lesson === c)
    const r = await capped(`${CTX}

YOU ARE THE FIXER for ${c}. The closing stage's reviewer found the faults below. Another fixer may work in this worktree on another lesson: edit only the file(s) these faults name (a gate fault: the gate scripts and their test, which you may edit for this purpose only).
Faults (JSON): ${JSON.stringify(list)}
For each: look at the evidence, reproduce it, fix it within the HARD RULES and the lead's rulings (if the reviewer is wrong, say "not a fault" with your evidence; if it needs a file you may not edit, say "blocked"). Then a fresh capture of what you touched (look at it), the gate with --only for each figure you touched (base ${BASE}), and for a gate fault the gate's unit tests. Commit "Figures batch ${B}: ${c} closing review fixes"; add a short "Closing review fixes" note to the part write-up and commit it.
Budget: about 60 tool calls. Return one result per fault, the commit and the gate lines.`, { label: `fix:${c}`, phase: 'Faults', model: 'opus', schema: FIX_SCHEMA })
    fixes.push(r || { lesson: c, results: [], commit: '', gates: 'NO RESULT' })
  }
}
await parallel([fixLane, fixLane])
let check = null
if (faults.length) {
  check = await capped(`${CTX}

YOUR JOB: check that each fault below is closed, and nothing else. Faults (JSON): ${JSON.stringify(faults)}. The fixers' accounts (JSON): ${JSON.stringify(fixes)}.
For each fault look at the place it names after the fix (a fresh capture through scripts/browser-slot.sh where it is visual; the diff where it is code) and say closed, still open, or new fault. HARD BUDGET: at most 8 tool calls per fault and 8 browser runs in all.`, { label: 'check', phase: 'Faults', model: REVIEW_MODEL, schema: CHECK_SCHEMA })
  log(`check: ${check ? check.verdicts.filter(v => v.verdict === 'closed').length + '/' + check.verdicts.length + ' closed' : 'NO RESULT'}`)
}

phase('Wrap')
const wrap = await capped(`${CTX}

YOU ARE THE WRAP JOB; every other job has ended. Inputs (JSON). Gate job: ${JSON.stringify(gate)}. Lesson jobs: ${JSON.stringify(done.map(d => d.result || { key: d.job.key, commits: [], items: [], gates: [], unresolved: ['the job returned nothing'] }))}. Review findings: ${JSON.stringify(findings)}. Fix results: ${JSON.stringify(fixes)}. Check verdicts: ${JSON.stringify(check)}.
1. For each lesson file whose figures changed after its job's full gate run (a review fix), run the full lesson gate once more, unmodified, through scripts/browser-slot.sh, one at a time. Otherwise use the jobs' full-gate lines: do not run a gate again for nothing.
2. Add a section "## Closing stage (${args.date})" to ${P}/cloud/batch-${B}.md, before "## For the release": the lead's rulings (as given above, verbatim), what each job did per item, the full-gate record per lesson (and for each failure: this batch's figure, another lane's visual, or the ruling that covers it), the reviewer's findings with severity, how each fault was closed and the checker's verdict, and what is still open. Rewrite the "For the release" file list from git diff --name-only ${BASE}..HEAD, leaving out files that came in with the merge of origin/main (git diff --name-only ${BASE}..origin/main lists those), and rewrite ${P}/cloud/batch-${B}-status.md to the state after this stage.
3. npx tsc --noEmit -p . ; node scripts/validate-curriculum.cjs or the repo's content check if it exists (npm run | grep -i valid); NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1 tests/scripts/figure-gates.test.ts and any unit test that reads the lesson files you can find by grepping tests/ for the changed lesson slugs.
4. Do NOT regenerate the figure tracker files. Commit the docs ("Figures batch ${B}: closing stage write-up"). Push: git push --no-verify origin ${BRANCH} . Never push anything else.
5. ${STATE}/dev.sh stop. Delete the scratch gate copy under ${STATE}/gate-scratch if it exists. Prune the evidence: keep the contact sheets under ${EVID}/<lesson slug>/after/ and /close/ and delete the other images under ${EVID} (du -sh before and after).
Return the branch head, whether the push worked, a one-line gate summary, one line per lesson, the release file list, what is still open, and any problem.`, { label: 'wrap', phase: 'Wrap', model: 'opus', schema: WRAP_SCHEMA })

return {
  gate,
  jobs: done.map(d => ({ key: d.job.key, result: d.result })),
  review: { findings: findings.length, faults: faults.length, list: findings.map(f => `${f.severity} ${f.lesson}: ${f.where}: ${f.what}`), notCovered: review ? review.notCovered : 'NO RESULT' },
  fixes: fixes.map(f => ({ lesson: f.lesson, results: f.results })),
  check: check ? check.verdicts : [],
  wrap,
}
