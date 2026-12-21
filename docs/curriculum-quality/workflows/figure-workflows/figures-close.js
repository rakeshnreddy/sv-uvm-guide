export const meta = {
  name: 'figures-close',
  description: 'Closing stage of a figures batch: the lead\'s decisions and the open gate failures fixed per component (Opus, two lanes), one budgeted reviewer on the rendered pages, faults fixed and checked, a fresh gate record, the write-up extended and the branch pushed',
  phases: [
    { title: 'Fix', detail: 'one Opus job per component group, two at once' },
    { title: 'Review', detail: 'one budgeted reviewer who drew nothing' },
    { title: 'Faults', detail: 'fixers for faults, then one checker' },
    { title: 'Wrap', detail: 'gate record, write-up section, push, stop the server, prune' },
  ],
}

// Token ceiling (owner rule: every unattended workflow has one). args.ceiling counts output tokens of this turn
// spent by this run (budget.spent() counts the whole turn, so it is measured from the run's start); past it every
// agent call except the wrap throws, so the run stops at the next agent.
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
const STATE = `${TOOLS}/batch-${B}`
const P = 'docs/planning/site-design-refresh-2026-11-10'
const URL = 'http://127.0.0.1:3210'
const EVID = `test-results/design-previews/batch-${B}`
const T = 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>'
const JOBS = args.jobs
const DECISIONS = args.decisions
const REVIEW_MODEL = args.reviewModel || 'opus'

const CTX = `You are part of the CLOSING STAGE of "figures batch ${B}" for a course site that teaches SystemVerilog and UVM (Next.js 14, lessons are MDX in content/curriculum). The batch restyled interactive components in the new figure look (one idea, one focal part, depth, colour with meaning, both themes). Its write-up is ${P}/cloud/batch-${B}.md (read "Gate failures left", "Still open", the "Independent review" table, whose findings are numbered, and any "Lead's decision" section) with one part write-up per component in ${P}/cloud/batch-${B}.parts/. The lead has now ruled on the open questions; this stage carries those rulings out and closes what was left undone.

WHERE YOU WORK
- Git worktree (the ONLY place you may edit source): ${WT} (branch ${BRANCH}). cd there first. Base commit for every gate run: ${BASE}.
- The main checkout ${MAIN} belongs to other jobs: never edit, stage or commit there. Never push to main or curriculum-quality-program. Do not edit TASKS.md, any lesson MDX, the diagram kit (src/components/visual-system/**), scripts/figure-gates*, scripts/figure-gates.exceptions.json or an existing baseline file.
- The dev server for the worktree is ${URL} (hot reload). ${STATE}/dev.sh status|start|stop manages it (port 3210, one server only): if status says down, run "${STATE}/dev.sh start" and wait; never start one any other way. Never run "next build" or "npm run build" (node_modules is a symlink).
- The live site https://sv-uvm-guide.rakesh-n99.workers.dev: ${args.live || 'it serves the base commit ' + BASE.slice(0, 8) + '. To learn whether a gate failure was already there before the batch, run the same gate with --url pointed at the live site.'}
- SCRATCH FILES: the session scratchpad is shared by every job of every batch that runs in this session. Write scratch files only in a folder of your own inside it, named after your batch and your job; never write, edit or run a file at the scratchpad's top level, and read a script you wrote earlier before you run it again (batch 10: one job overwrote another batch's gates.sh, and that batch ran the wrong gates). A timeout goes on the gate command itself, never on the wait for a browser slot.
- MACHINE: 16 GB, shared with other projects. EVERY browser job (capture, gate run, Playwright script) goes through scripts/browser-slot.sh (two slots for the whole machine); run ONE at a time and wait for it. Before a browser job check "sysctl -n vm.swapusage", "memory_pressure -Q | tail -1" (memory free percentage) and "df -g /": wait only if swap used is over 12 GB, memory free is under 20% or free disk is under 5 GB (macOS keeps swap allocated after the pressure has passed, so a high swap number with plenty of free memory is no reason to wait); then wait five minutes and look again, six times at most, then report it. Vitest only with NODE_OPTIONS='--require @prisma/client' and --maxWorkers 1, only the test files you need. tsc once, at the end of your job. Allow a gate run 15 minutes and a page load 300 s; retry a browser timeout once.
- git: commit only your own paths (git commit --no-verify -m "<subject>" -m "${T}" -- <paths>). If the index is locked, wait ten seconds and retry. Never stash, reset, checkout, restore or clean. No path under /Users, no secret and no email address in a committed file.

HARD RULES (unchanged from the batch)
- No word, aria-* value, role, title, test id, form value or behaviour of an interactive changes in ANY state. Paint, depth and layout inside the same box only. (data-fig-* attributes are figure markers for the gate, not words: you may move them.)
- The default state keeps its outer height (within 4 px of the reserved height in src/components/mdx/lazy-mdx-interactives.ts, per variant, at every width).
- Colour only through the figure tokens and the protected role and state hues (DESIGN.md sections 13 and 14); code, logs and traces stay the dark code screen in both themes; no literal colour classes added.
- A gate proves only what it measures: always also LOOK at the rendered states you changed (Read the image files; 390 and 1440, both themes).
- Prove words and behaviour unchanged after your edit the way the batch did (a jsdom comparison of the batch-head file against your new file, or against the base where the batch's own proof script is gone), over the states your edit touches. Scratch scripts are not committed.
- Write plainly. Report only what you did and saw. If something failed or you skipped it, say so.

THE LEAD'S RULINGS FOR THIS STAGE (apply them; do not reopen them)
${DECISIONS}`

const JOB_SCHEMA = { type: 'object', properties: { key: { type: 'string' }, commits: { type: 'array', items: { type: 'string' } }, items: { type: 'array', items: { type: 'object', properties: { item: { type: 'string' }, outcome: { type: 'string', enum: ['done', 'not needed', 'blocked'] }, how: { type: 'string' } }, required: ['item', 'outcome', 'how'] } }, gates: { type: 'array', items: { type: 'object', properties: { embed: { type: 'string' }, lesson: { type: 'string' }, result: { type: 'string' } }, required: ['embed', 'lesson', 'result'] } }, heights: { type: 'string' }, looked: { type: 'string' }, unresolved: { type: 'array', items: { type: 'string' } } }, required: ['key', 'commits', 'items', 'gates', 'heights', 'looked', 'unresolved'] }

const job = (j) => `${CTX}

ANOTHER CLOSING JOB works in this worktree at the same time on other components: edit only the files named for your job and their unit tests. tsc, eslint and the dev server see the other job's half-finished edits: judge only errors in your own files.

YOUR JOB (${j.key}): ${j.components.join(', ')}.
${j.brief}

Then, for every component of your job: its unit tests; eslint on your files; AFTER captures of the states you changed (and of every embed if the component has none taken after its last edit) into ${EVID}/<Component>/close/ at 390 and 1440, both themes, and LOOK at them; the default height of every embed at 390 and 1440 against its reserved height; then the figure gate with --only for EVERY embed of the component (node scripts/figure-gates.cjs <lesson.mdx> --base ${BASE} --url ${URL} --only '<id>'), each from an unmodified run after your last edit (grep -n for the line first: ids carry line numbers). A failure the lead has ruled on (above) is recorded, not chased. npx tsc --noEmit -p . once at the end. Commit each component with subject "Figures batch ${B}: <Component> closing fixes", and add a "Closing stage" section to ${P}/cloud/batch-${B}.parts/<Component>.md (what you did per item, the heights, the gate line per embed, what you looked at) in its own commit.
Budget: about ${j.budget || 90} tool calls. Return one entry per item of your brief.`

const FINDINGS = { type: 'object', properties: { findings: { type: 'array', items: { type: 'object', properties: { component: { type: 'string' }, severity: { type: 'string', enum: ['fault', 'minor'] }, where: { type: 'string' }, what: { type: 'string' }, evidence: { type: 'string' } }, required: ['component', 'severity', 'where', 'what', 'evidence'] } }, covered: { type: 'string' }, notCovered: { type: 'string' } }, required: ['findings', 'covered', 'notCovered'] }
const FIX_SCHEMA = { type: 'object', properties: { component: { type: 'string' }, results: { type: 'array', items: { type: 'object', properties: { finding: { type: 'string' }, outcome: { type: 'string', enum: ['fixed', 'not a fault', 'blocked'] }, how: { type: 'string' } }, required: ['finding', 'outcome', 'how'] } }, commit: { type: 'string' }, gates: { type: 'string' } }, required: ['component', 'results', 'commit', 'gates'] }
const CHECK_SCHEMA = { type: 'object', properties: { verdicts: { type: 'array', items: { type: 'object', properties: { component: { type: 'string' }, finding: { type: 'string' }, verdict: { type: 'string', enum: ['closed', 'still open', 'new fault'] }, evidence: { type: 'string' } }, required: ['component', 'finding', 'verdict', 'evidence'] } }, note: { type: 'string' } }, required: ['verdicts'] }
const WRAP_SCHEMA = { type: 'object', properties: { head: { type: 'string' }, pushed: { type: 'boolean' }, gateSummary: { type: 'string' }, perEmbed: { type: 'array', items: { type: 'object', properties: { embed: { type: 'string' }, result: { type: 'string' } }, required: ['embed', 'result'] } }, releaseFiles: { type: 'number' }, open: { type: 'array', items: { type: 'string' } }, problems: { type: 'array', items: { type: 'string' } } }, required: ['head', 'pushed', 'gateSummary', 'perEmbed', 'open', 'problems'] }

phase('Fix')
const q = [...JOBS]
const done = []
const lane = async () => {
  while (q.length) {
    const j = q.shift()
    const r = await capped(job(j), { label: `close:${j.key}`, phase: 'Fix', model: 'opus', schema: JOB_SCHEMA })
    done.push({ job: j, result: r })
    log(`close ${j.key}: ${r ? r.gates.filter(g => /pass/i.test(g.result)).length + '/' + r.gates.length + ' embeds pass; ' + r.items.filter(i => i.outcome !== 'done').length + ' items not done' : 'NO RESULT'}`)
  }
}
await parallel([lane, lane])

phase('Review')
const comps = JOBS.flatMap(j => j.components)
const review = await capped(`${CTX}

YOU ARE THE INDEPENDENT REVIEWER of this closing stage. You drew nothing and you edit nothing: you report. The closing jobs' accounts (JSON): ${JSON.stringify(done.map(d => d.result))}.
Look first at the components that nobody had looked at after the batch's edit (${args.unseen.join(', ')}): their new captures are in ${EVID}/<Component>/close/ . Then at the states the other jobs changed. Your lens is art direction and correctness on the rendered page: one idea and one focal part taken from the lesson's words with the rest at rest, depth and glass as DESIGN.md section 14 describes, a hue always means a role, a state or the ramp, code and logs stay the dark code screen, text legible at 390 (11 px floor), nothing cut off or overlapping, the lead's rulings carried out as written. Also read git diff for the closing commits (git log --oneline to find them) for any changed word, aria-* value, role, title, test id or behaviour.
A "fault" is something a learner would notice as wrong or broken, a changed word or behaviour, a ruling not carried out, or a rule of section 14 plainly broken; everything else worth saying is "minor". Give each finding the component, the place (lesson, embed, state, width, theme), what is wrong and the evidence (image path, measured value or diff line). No praise. At most 15 findings.
HARD BUDGET: at most 50 images opened, 4 browser runs (through scripts/browser-slot.sh; only where an image is missing) and 70 tool calls in all.`, { label: 'review', phase: 'Review', model: REVIEW_MODEL, schema: FINDINGS })
const findings = review ? review.findings : []
const faults = findings.filter(f => f.severity === 'fault')
log(`review: ${findings.length} findings, ${faults.length} faults`)

phase('Faults')
const fixes = []
const byComp = [...new Set(faults.map(f => f.component))]
const fq = [...byComp]
const fixLane = async () => {
  while (fq.length) {
    const c = fq.shift()
    const list = faults.filter(f => f.component === c)
    const r = await capped(`${CTX}

YOU ARE THE FIXER for ${c}. The closing stage's reviewer found the faults below. Another fixer may work in this worktree on another component: edit only ${c}'s file(s) and tests.
Faults (JSON): ${JSON.stringify(list)}
For each: look at the evidence, reproduce it, fix it within the HARD RULES and the lead's rulings (if the reviewer is wrong, say "not a fault" with your evidence; if it needs a file you may not edit, say "blocked"). Then its unit tests, eslint, a fresh capture of the states you touched (look at them), and the gate with --only for every embed of ${c} (base ${BASE}). Commit "Figures batch ${B}: ${c} closing review fixes"; add a short "Closing review fixes" note to its part write-up and commit it.
Budget: about 60 tool calls. Return one result per fault, the commit and the gate lines.`, { label: `fix:${c}`, phase: 'Faults', model: 'opus', schema: FIX_SCHEMA })
    fixes.push(r || { component: c, results: [], commit: '', gates: 'NO RESULT' })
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

YOU ARE THE WRAP JOB; every other job has ended. Inputs (JSON). Closing jobs: ${JSON.stringify(done.map(d => d.result || { key: d.job.key, commits: [], items: [], gates: [], unresolved: ['the job returned nothing'] }))}. Review findings: ${JSON.stringify(findings)}. Fix results: ${JSON.stringify(fixes)}. Check verdicts: ${JSON.stringify(check)}.
1. Run the gate once more, unmodified, with --only for EVERY embed of the batch (the list is in ${P}/cloud/batch-${B}.md, "Gate record"; grep -n each id first, ids carry line numbers), base ${BASE}, through scripts/browser-slot.sh, one at a time. This is the record. Return one line per embed.
2. Add a section "## Closing stage (${args.date})" to ${P}/cloud/batch-${B}.md, before "## For the release": the lead's rulings (as given above, verbatim), what each closing job did per item, the new gate record per embed (and for each failure: which ruling covers it, or that none does), the reviewer's findings with severity and how each fault was closed and the checker's verdict, and what is still open. Update the "For the release" file list (git diff --name-only ${BASE}..HEAD) and rewrite ${P}/cloud/batch-${B}-status.md to the state after this stage.
3. npx tsc --noEmit -p . ; eslint on every changed .ts/.tsx; the touched unit test files and tests/components/a11y-phase0.test.tsx, which scans every source file (NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1 <files>).
4. Do NOT regenerate the figure tracker files. Commit the docs ("Figures batch ${B}: closing stage write-up"). Push: git push origin ${BRANCH} . Never push anything else.
5. ${STATE}/dev.sh stop. Prune the evidence: keep the contact sheets under ${EVID}/<Component>/close/ and delete the other images under ${EVID} (du -sh before and after).
Return the branch head, whether the push worked, a one-line gate summary, the per-embed lines, the number of release files, what is still open, and any problem.`, { label: 'wrap', phase: 'Wrap', model: 'opus', schema: WRAP_SCHEMA })

return {
  jobs: done.map(d => ({ key: d.job.key, result: d.result })),
  review: { findings: findings.length, faults: faults.length, list: findings.map(f => `${f.severity} ${f.component}: ${f.what}`), notCovered: review ? review.notCovered : 'NO RESULT' },
  fixes: fixes.map(f => ({ component: f.component, results: f.results })),
  check: check ? check.verdicts : [],
  wrap,
}
