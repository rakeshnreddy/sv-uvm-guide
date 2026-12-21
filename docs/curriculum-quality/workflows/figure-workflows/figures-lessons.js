export const meta = {
  name: 'figures-lessons',
  description: 'Hand-drawn lesson figures in the new figure look: one Opus worker per lesson file (two at once), independently reviewed on rendered pages, fixed, checked, written up and pushed on its own branch',
  phases: [
    { title: 'Setup', detail: 'worktree, dev server, gate bases, BEFORE captures' },
    { title: 'Draw', detail: 'one Opus worker per lesson file, two at once' },
    { title: 'Review', detail: 'two budgeted reviewers who drew nothing' },
    { title: 'Fix', detail: 'one fixer per lesson with faults, then one checker' },
    { title: 'Wrap', detail: 'gate record, write-up, push the branch, stop the server, prune evidence' },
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
const FROM = args.from || 'origin/curriculum-quality-program'
const TOOLS = args.tools
const STATE = `${TOOLS}/batch-${B}`
const P = 'docs/planning/site-design-refresh-2026-11-10'
const PORT = args.port || 3210 // a second lane may run on 3211 (two dev servers at most on this machine)
const URL = `http://127.0.0.1:${PORT}`
const EVID = `test-results/design-previews/batch-${B}`
const T = 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>'
const LESSONS = args.lessons // [{ lesson: 'content/curriculum/.../x.mdx', figures: ['figure@785', ...] }]
const REVIEW_MODEL = args.reviewModel || 'opus'
const RULES = args.rules || ''
const slug = (l) => l.lesson.replace(/^content\/curriculum\//, '').replace(/\.mdx$/, '').replace(/\//g, '--')

const CTX = `You are part of "figures batch ${B}" for a course site that teaches SystemVerilog and UVM (Next.js 14, lessons are MDX in content/curriculum). The owner wants every visual to look designed on purpose: one idea, one focal part, depth, colour used with meaning, in both themes. This batch redraws HAND-DRAWN figures (inline <figure>/<svg> in lesson MDX) that still have the old look. The same job was done for 39 figures in "cloud batch 3"; its write-up is the method to follow.

WHERE YOU WORK
- Git worktree (the ONLY place you may edit): ${WT} (branch ${BRANCH}, cut from curriculum-quality-program). cd there first.
- The main checkout ${MAIN} belongs to other jobs: never edit, stage or commit there. Never push to main or curriculum-quality-program. Do not edit TASKS.md, any component under src/, the diagram kit, scripts/figure-gates*, scripts/figure-gates.exceptions.json or an existing baseline file. You edit only the figures named in your order, inside the one lesson file you own.
- A dev server for the worktree runs at ${URL} (hot reload). ${STATE}/dev.sh status|start|stop manages it (this batch has one server, port ${PORT}; another batch may run its own server on another port: never stop or use that one): if it is down, run "${STATE}/dev.sh start" and wait; never start one any other way. Never run "next build" or "npm run build" (node_modules is a symlink).
- SCRATCH FILES: the session scratchpad is shared by every job of every batch that runs in this session. Write scratch files only in a folder of your own inside it, named after your batch and your job; never write, edit or run a file at the scratchpad's top level, and read a script you wrote earlier before you run it again (batch 10: one job overwrote another batch's gates.sh, and that batch ran the wrong gates). A timeout goes on the gate command itself, never on the wait for a browser slot.
- MACHINE: 16 GB, shared with other projects. EVERY browser job (capture, gate run, Playwright script) goes through scripts/browser-slot.sh (read its header; two slots for the whole machine) and you run ONE at a time and wait for it. Before a browser job check "sysctl -n vm.swapusage", "memory_pressure -Q | tail -1" and "df -g /": wait only if swap used is over 12 GB, memory free is under 20% or free disk is under 5 GB; then wait five minutes and look again, six times at most, then report it. tsc is not needed (MDX only); run "npm run generate:curriculum" never. A slow command is not a hung one: allow a gate run 15 minutes and a page load 300 s; retry a browser timeout once.
- git: commit only your own paths (git commit --no-verify -m "<subject>" -m "${T}" -- <paths>). If the index is locked, wait ten seconds and retry. Never stash, reset, checkout, restore or clean. No path under /Users, no secret and no email address in a committed file.

READ BEFORE YOU ACT (in the worktree)
- ${P}/DESIGN.md sections 13 and 14 (figure tokens, the art direction, floors and fallbacks, phones, forbidden).
- ${P}/cloud/batch-3.md: "For the reviewer to decide (whole batch)" and two figure entries as the pattern (title strip, sr-only copies of old visible titles, phone compositions below 640 px, column capped at 500 px, the waiver line "no focal part: <reason>" the gate reads from ${P}/reports/<lesson>.md).
- The header of scripts/figure-gates.cjs and of scripts/figure-capture.cjs.

HARD RULES
- No word of a figure changes: every visible word, title, caption, aria-label and the order they are read in stays (the gate's G2 compares them). Paint, depth, composition and layout inside the figure only.
- The figure's outer height may change only where text under 11 px at 390 px had to become legible; list every such change.
- Colour only through the figure tokens and the protected role and state hues; code and logs stay the dark code screen; no literal colour classes or hex paints added (G7).
- A gate proves only what it measures: always also LOOK at the rendered figure (Read the image files at 390 and 1440 in both themes).
- Write plainly. Report only what you did and saw. If something failed or you skipped it, say so.${RULES ? '\n\nTHE LEAD\'S STANDING RULINGS (apply them; do not reopen them)\n' + RULES : ''}`

const SETUP_SCHEMA = { type: 'object', properties: { base: { type: 'string' }, server: { type: 'string' }, lessons: { type: 'array', items: { type: 'object', properties: { lesson: { type: 'string' }, route: { type: 'string' }, baseFile: { type: 'string' }, figures: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, title: { type: 'string' } }, required: ['id'] } } }, required: ['lesson', 'route', 'figures'] } }, problems: { type: 'array', items: { type: 'string' } } }, required: ['base', 'server', 'lessons', 'problems'] }

const SETUP = `${CTX}

YOU ARE THE SETUP JOB. Nothing is drawn yet; you are the only job running.
1. Worktree: if ${WT} does not exist: cd ${MAIN} && git fetch -q origin && git worktree add -b ${BRANCH} ${WT} ${FROM} ; ln -s ${MAIN}/node_modules ${WT}/node_modules ; copy ${MAIN}/.env* files that exist into it. Record the base commit (git -C ${WT} rev-parse HEAD); every gate run uses --base <that commit>.
2. mkdir -p ${STATE} and write ${STATE}/dev.sh (bash; start|stop|status) exactly as ${TOOLS}/batch-6/dev.sh does it, with this batch's worktree, state folder and port ${PORT} (not the port in that file). First make sure nothing else listens on ${PORT} (lsof -i :${PORT}); if another server of this project is there and its batch is finished, stop it with its own dev.sh; if a running batch owns it, stop and report. Start the server and prove one lesson route returns 200.
3. For each lesson below, check each figure id with "node scripts/figure-capture.cjs --list" against the lesson (ids are <tag>@<line> in the current MDX; if a line moved, give the current id and say so). Lessons and figures: ${JSON.stringify(LESSONS)}
4. Gate bases, before any edit: for each lesson run the gate's --capture-base once (see the script header), through scripts/browser-slot.sh, one at a time; if a base file for this base commit exists, skip it. Note the file.
5. BEFORE captures of every listed figure at 390 and 1440, both themes, into ${EVID}/<lesson slug>/before/ (through browser-slot, one at a time).
6. Commit the new base files only (subject "Figures batch ${B}: gate bases before any edit").
Budget: mechanical; about 60 tool calls. Return the base commit, the server state, each lesson with its route, base file and current figure ids (with the figure's title), and every problem you met.`

const DRAW_SCHEMA = { type: 'object', properties: { lesson: { type: 'string' }, figures: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, newId: { type: 'string' }, idea: { type: 'string' }, focal: { type: 'string' }, changed: { type: 'string' }, gate: { type: 'string' }, commit: { type: 'string' } }, required: ['id', 'idea', 'focal', 'changed', 'gate'] } }, heights: { type: 'string' }, decisions: { type: 'array', items: { type: 'string' } }, unresolved: { type: 'array', items: { type: 'string' } } }, required: ['lesson', 'figures', 'heights', 'decisions', 'unresolved'] }

const draw = (l, base) => `${CTX}

ANOTHER DRAW JOB works in this worktree at the same time on another lesson file: edit only yours.
YOUR LESSON: ${l.lesson} (route ${l.route}). Base commit for every gate run: ${base}${l.baseFile ? ' (base file ' + l.baseFile + ')' : ''}.
YOUR FIGURES (current ids): ${l.figures.map(f => f.id + (f.title ? ' "' + f.title + '"' : '')).join('; ')}. BEFORE images: ${EVID}/${slug(l)}/before/ .

FOR EACH FIGURE, in the order they appear (the method of cloud batch 3)
1. Read the words around it and its caption: one sentence for the idea, and the focal part the words point at (or "no focal part: <reason>" when the caption reads the parts as equals; then add that waiver line for the figure to ${P}/reports/<lesson report>.md in the form the gate reads, as batch 3 did).
2. Redraw it in the same viewBox with the figure tokens (panel or stage, depth, the focal part at full strength and the rest at rest, role and state hues with their protected meanings, both themes; title strip as batch 3; column capped at 500 px and a phone composition below 640 px where text would fall under 11 px at 390). Keep every word and the reading order.
3. AFTER captures at 390 and 1440, both themes, into ${EVID}/${slug(l)}/after/ ; LOOK at them next to BEFORE and fix what looks wrong (three rounds at most).
4. The gate with --only for the figure (node scripts/figure-gates.cjs ${l.lesson} --base ${base} --url ${URL} --only '<current id>'), from an unmodified run after your last edit. A failure your redraw caused: fix it; one that was there before or is a gate fault: record the gate and the reason.
5. Commit the lesson file (and the report waiver line, if any): subject "Figures batch ${B}: <lesson short name> <id> in the new figure look". Ids below a redrawn figure move: grep -n before each gate run.
Then write ${P}/cloud/batch-${B}.parts/${slug(l)}.md: per figure the old and new id, idea, focal part, what changed, gate result, attempts and commit; heights; decisions a reviewer may overturn; unresolved. Commit it.
Budget: about 50 tool calls per figure. Return your result.`

const FINDINGS = { type: 'object', properties: { findings: { type: 'array', items: { type: 'object', properties: { lesson: { type: 'string' }, severity: { type: 'string', enum: ['fault', 'minor'] }, where: { type: 'string' }, what: { type: 'string' }, evidence: { type: 'string' } }, required: ['lesson', 'severity', 'where', 'what', 'evidence'] } }, covered: { type: 'string' }, notCovered: { type: 'string' } }, required: ['findings', 'covered', 'notCovered'] }

const REVIEW_HEAD = `${CTX}

YOU ARE AN INDEPENDENT REVIEWER. You drew nothing in this batch and you edit nothing: you report. The batch redrew figures in these lessons on branch ${BRANCH} (git log --oneline <base>..HEAD): ${LESSONS.map(l => l.lesson).join(', ')}. The drawers' accounts are in ${P}/cloud/batch-${B}.parts/ ; BEFORE and AFTER images under ${EVID}/<lesson slug>/before|after/ ; the pages are live at ${URL}.
A "fault" is something a learner would notice as wrong or broken, a changed or lost word, a figure that now says something the lesson does not, or a rule of DESIGN.md section 14 plainly broken; everything else worth saying is "minor". Give each finding the lesson, the place (figure id, width, theme), what is wrong, and the evidence (image path, measured value or diff line). No praise. At most 25 findings.`

const REVIEWS = [
  { key: 'art', body: `YOUR LENS: art direction and legibility. For each figure look at AFTER next to BEFORE (390 and 1440, both themes): one idea and one focal part from the lesson's words, the rest at rest; depth and glass as section 14 describes; a hue always means a role, a state or the ramp; nothing forbidden by section 14; text legible at 390 (11 px floor), nothing cut off or overlapping; the figure still says exactly what the caption says. HARD BUDGET: at most 70 images opened and 90 tool calls; you run no browser job.` },
  { key: 'words', body: `YOUR LENS: words, structure and code. Read git diff <base>..HEAD of each lesson file: no visible word, title, caption, aria-label or reading order changed (sr-only copies as batch 3 did are allowed; check they read in the old order); only the listed figures changed; tokens only (no literal colour classes or hex paints added); valid SVG and MDX; the waiver lines in the reports are in the form the gate reads. Then take one fresh capture per lesson of one redrawn figure at 390 light through scripts/browser-slot.sh and check it matches the drawer's AFTER image. HARD BUDGET: at most 6 browser runs and 80 tool calls.` },
]

const FIX_SCHEMA = { type: 'object', properties: { lesson: { type: 'string' }, results: { type: 'array', items: { type: 'object', properties: { finding: { type: 'string' }, outcome: { type: 'string', enum: ['fixed', 'not a fault', 'blocked'] }, how: { type: 'string' } }, required: ['finding', 'outcome', 'how'] } }, commit: { type: 'string' }, gates: { type: 'string' } }, required: ['lesson', 'results', 'commit', 'gates'] }
const CHECK_SCHEMA = { type: 'object', properties: { verdicts: { type: 'array', items: { type: 'object', properties: { lesson: { type: 'string' }, finding: { type: 'string' }, verdict: { type: 'string', enum: ['closed', 'still open', 'new fault'] }, evidence: { type: 'string' } }, required: ['lesson', 'finding', 'verdict', 'evidence'] } } }, required: ['verdicts'] }
const WRAP_SCHEMA = { type: 'object', properties: { head: { type: 'string' }, pushed: { type: 'boolean' }, gateSummary: { type: 'string' }, open: { type: 'array', items: { type: 'string' } }, problems: { type: 'array', items: { type: 'string' } } }, required: ['head', 'pushed', 'gateSummary', 'open', 'problems'] }

phase('Setup')
const setup = await capped(SETUP, { label: 'setup', phase: 'Setup', model: 'opus', schema: SETUP_SCHEMA })
if (!setup || !setup.lessons || !setup.lessons.length) return { stopped: 'setup returned no lessons', setup }
const base = setup.base
log(`setup: base ${base.slice(0, 9)}, server ${setup.server}, ${setup.lessons.length} lessons, ${setup.lessons.reduce((n, l) => n + l.figures.length, 0)} figures, ${setup.problems.length} problems`)

phase('Draw')
const queue = [...setup.lessons]
const drawn = []
const lane = async () => {
  while (queue.length) {
    const l = queue.shift()
    const r = await capped(draw(l, base), { label: `draw:${slug(l)}`, phase: 'Draw', model: 'opus', schema: DRAW_SCHEMA })
    drawn.push({ lesson: l, result: r })
    log(`draw ${slug(l)}: ${r ? r.figures.filter(f => /pass/i.test(f.gate)).length + '/' + r.figures.length + ' figures pass' : 'NO RESULT'}`)
  }
}
await parallel([lane, lane])

phase('Review')
const reviews = await parallel(REVIEWS.map(r => () => capped(`${REVIEW_HEAD}\nBase commit: ${base}.\n\n${r.body}`, { label: `review:${r.key}`, phase: 'Review', model: REVIEW_MODEL, schema: FINDINGS })))
const all = reviews.filter(Boolean).flatMap((r, i) => r.findings.map(f => ({ ...f, lens: REVIEWS[i].key })))
const faults = all.filter(f => f.severity === 'fault')
log(`review: ${all.length} findings, ${faults.length} faults`)

phase('Fix')
const hit = (l, f) => f.lesson === l.lesson || l.lesson.includes(f.lesson) || slug(l).includes(f.lesson.replace(/\//g, '--'))
const fq = setup.lessons.filter(l => faults.some(f => hit(l, f)))
const fixes = []
const fixLane = async () => {
  while (fq.length) {
    const l = fq.shift()
    const r = await capped(`${CTX}

YOU ARE THE FIXER for ${l.lesson}. Another worker redrew its figures; independent reviewers found the faults below. Another fixer may work on another lesson: edit only this lesson file (and its report's waiver lines).
Faults (JSON): ${JSON.stringify(faults.filter(f => hit(l, f)))}
For each: look at the evidence, reproduce it, fix it within the HARD RULES (if the reviewer is wrong, say "not a fault" with your evidence; if it needs a file you may not edit, say "blocked"). Then a fresh AFTER capture of the figures you touched (look at them) and the gate with --only for each (base ${base}). Commit: "Figures batch ${B}: ${slug(l)} review fixes". Add a short "Review fixes" section to ${P}/cloud/batch-${B}.parts/${slug(l)}.md and commit it.
Budget: about 60 tool calls. Return one result per fault, the commit and the gate lines.`, { label: `fix:${slug(l)}`, phase: 'Fix', model: 'opus', schema: FIX_SCHEMA })
    fixes.push(r || { lesson: l.lesson, results: [], commit: '', gates: 'NO RESULT' })
  }
}
await parallel([fixLane, fixLane])
let check = null
if (faults.length) {
  check = await capped(`${REVIEW_HEAD}\nBase commit: ${base}.\n\nYOUR JOB: check that each fault below is closed, and nothing else. Faults (JSON): ${JSON.stringify(faults)}\nFixers' accounts (JSON): ${JSON.stringify(fixes)}\nFor each fault look at the place it names after the fix (a fresh capture through scripts/browser-slot.sh where it is visual; the diff where it is words or code) and say closed, still open, or new fault. HARD BUDGET: at most 8 tool calls per fault and 10 browser runs in all.`, { label: 'check', phase: 'Fix', model: REVIEW_MODEL, schema: CHECK_SCHEMA })
  log(`check: ${check ? check.verdicts.filter(v => v.verdict === 'closed').length + '/' + check.verdicts.length + ' closed' : 'NO RESULT'}`)
}

phase('Wrap')
const wrap = await capped(`${CTX}

YOU ARE THE WRAP JOB; every other job has ended. Inputs (JSON). Setup problems: ${JSON.stringify(setup.problems)}. Draw results: ${JSON.stringify(drawn.map(d => d.result || { lesson: d.lesson.lesson, figures: [], unresolved: ['the draw job returned nothing'] }))}. Review findings: ${JSON.stringify(all)}. Fixes: ${JSON.stringify(fixes)}. Check: ${JSON.stringify(check)}.
1. Run the gate once more, unmodified, with --only for every redrawn figure (base ${base}; current ids; through scripts/browser-slot.sh, one at a time): this is the record.
2. Write ${P}/cloud/batch-${B}.md in the shape of ${P}/cloud/batch-3.md: branch and base; Result (figures redrawn per lesson, the gate's last line per figure from step 1); for the reviewer to decide; one section per lesson built from ${P}/cloud/batch-${B}.parts/<slug>.md (keep those files); "Independent review": every finding numbered, with its outcome (fixed and checked closed, still open, minor not worked); "Still open"; and "For the release": the files changed from the base (git diff --name-only ${base}..HEAD). Write ${P}/cloud/batch-${B}-status.md (one short status block).
3. Do NOT regenerate the figure tracker files. Commit the docs (subject "Figures batch ${B}: write-up and status"). Push the branch: git push -u origin ${BRANCH} . Never push anything else.
4. ${STATE}/dev.sh stop. Prune the evidence: keep the contact sheets under ${EVID}/<slug>/after/ and delete the other images under ${EVID} (du -sh before and after).
Return the branch head, whether the push worked, a one-line gate summary (figures passing of total, and the failing ones), what is still open, and any problem.`, { label: 'wrap', phase: 'Wrap', model: 'opus', schema: WRAP_SCHEMA })

return {
  base,
  setupProblems: setup.problems,
  drawn: drawn.map(d => ({ lesson: d.lesson.lesson, figures: d.result ? d.result.figures : [], unresolved: d.result ? d.result.unresolved : ['no result'], decisions: d.result ? d.result.decisions : [] })),
  review: { findings: all.length, faults: faults.length, list: all.map(f => `${f.severity} ${f.lesson} ${f.where}: ${f.what}`).slice(0, 40), notCovered: reviews.filter(Boolean).map(r => r.notCovered) },
  fixes: fixes.map(f => ({ lesson: f.lesson, results: f.results })),
  check: check ? check.verdicts.filter(v => v.verdict !== 'closed') : [],
  wrap,
}
