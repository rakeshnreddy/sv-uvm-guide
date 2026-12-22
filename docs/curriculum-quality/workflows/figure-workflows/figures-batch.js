export const meta = {
  name: 'figures-batch',
  description: 'One figures batch: shared old-look parts restyled first, then old-look interactives (Opus workers, two at once), independently reviewed on rendered pages, fixed, checked, written up and pushed on its own branch',
  phases: [
    { title: 'Setup', detail: 'worktree, dev server, imports and shared parts, gate bases, BEFORE captures, work orders' },
    { title: 'Parts', detail: 'shared parts first, then any extra jobs' },
    { title: 'Draw', detail: 'one Opus worker per component, two at once' },
    { title: 'Review', detail: 'three budgeted reviewers (Opus unless args.reviewModel) who drew nothing' },
    { title: 'Fix', detail: 'one fixer per component or part with faults, then one checker' },
    { title: 'Wrap', detail: 'write-up, push the branch, stop the server, prune evidence' },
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
const URL = 'http://127.0.0.1:3210'
const EVID = `test-results/design-previews/batch-${B}`
const T = 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>'
const COMPONENTS = args.components
const SKIP_DRAW = args.skipDraw || []
// args.defer: components left for a later run. Setup and parts prompts do not change, so a resume keeps them cached;
// the drawing queue, the reviews, the fixes and the wrap leave the deferred components out.
const DEFER = args.defer || []
const PARTS_HINT = args.partsHint || ''
const SETUP_EXTRA = args.setupExtra || ''
const EXTRA = args.extra || []
const PART_LANES = args.partLanes || 1
const REVIEW_MODEL = args.reviewModel || 'opus'
const RULES = args.rules || ''

const CTX = `You are part of "figures batch ${B}" for a course site that teaches SystemVerilog and UVM (Next.js 14, lessons are MDX in content/curriculum). The owner wants every visual to look designed on purpose: one idea, one focal part, depth, colour used with meaning, in both themes. This batch restyles interactive components that still have the old look; the same job was done for nine components in "cloud batch 1" and its write-up is the method to follow.

WHERE YOU WORK
- Git worktree (the ONLY place you may edit source): ${WT} (branch ${BRANCH}, cut from curriculum-quality-program). cd there first.
- The main checkout ${MAIN} belongs to other jobs: never edit, stage or commit there. Never push to main or curriculum-quality-program. Do not edit TASKS.md, any lesson MDX, the diagram kit (src/components/visual-system/**), scripts/figure-gates*, scripts/figure-gates.exceptions.json or an existing baseline file.
- A dev server for the worktree runs at ${URL} (hot reload). ${STATE}/dev.sh status|start|stop manages it (one server only, port 3210): if it is down, run "${STATE}/dev.sh start" and wait; never start one any other way. Never run "next build" or "npm run build" (node_modules is a symlink).
- SCRATCH FILES: the session scratchpad is shared by every job of every batch that runs in this session. Write scratch files only in a folder of your own inside it, named after your batch and your job; never write, edit or run a file at the scratchpad's top level, and read a script you wrote earlier before you run it again (batch 10: one job overwrote another batch's gates.sh, and that batch ran the wrong gates). A timeout goes on the gate command itself, never on the wait for a browser slot.
- MACHINE: 16 GB, shared with other projects. EVERY browser job (capture, gate run, Playwright script) goes through scripts/browser-slot.sh (read its header; two slots for the whole machine) and you run ONE at a time and wait for it; close the browser when it ends. Before a browser job check "sysctl -n vm.swapusage", "memory_pressure -Q | tail -1" (memory free percentage) and "df -g /": wait only if swap used is over 12 GB, memory free is under 20% or free disk is under 5 GB (macOS keeps swap allocated after the pressure has passed, so a high swap number with plenty of free memory is no reason to wait); then wait five minutes and look again, six times at most, then report it. Vitest only with NODE_OPTIONS='--require @prisma/client' and --maxWorkers 1, only the test files you need. tsc once, at the end of your job. A slow command is not a hung one: allow a gate run 15 minutes and a page load 300 s; retry a browser timeout once.
- git: commit only your own paths (git commit --no-verify -m "<subject>" -m "${T}" -- <paths>). If the index is locked, wait ten seconds and retry. Never stash, reset, checkout, restore or clean. No path under /Users, no secret and no email address in a committed file.

READ BEFORE YOU ACT (in the worktree)
- ${P}/DESIGN.md sections 13 and 14 (figure tokens, the art direction, floors and fallbacks, phones, forbidden).
- ${P}/cloud/batch-1.md: "Rules applied to all nine", "Decisions a reviewer may want to overturn", and one component section as the pattern. ${P}/cloud/batch-1-status.md for the per-component steps.
- The header of scripts/figure-gates.cjs and of scripts/figure-capture.cjs.

HARD RULES
- No word, aria-* value, role, title, test id, form value or behaviour of an interactive changes in ANY state. This is paint, depth and layout-within-the-same-box work only.
- The default state keeps its outer height (within 4 px of the reserved height in src/components/mdx/lazy-mdx-interactives.ts at every width). An operated state may grow only where text under 11 px had to become legible; list every such change.
- Colour only through the figure tokens and the protected role and state hues; code, logs and traces stay the dark code screen in both themes; no literal colour classes added.
- A gate proves only what it measures: always also LOOK at the rendered visual (Read the image files: contact sheets first, full size where something looks off; at the least 390 and 1440 in both themes).
- Write plainly. Report only what you did and saw. If something failed or you skipped it, say so.${RULES ? '\n\nTHE LEAD\'S STANDING RULINGS FROM EARLIER BATCHES (apply them; do not reopen them)\n' + RULES : ''}`

const ORDER = { type: 'object', properties: { component: { type: 'string' }, file: { type: 'string' }, tests: { type: 'array', items: { type: 'string' } }, embeds: { type: 'array', items: { type: 'object', properties: { lesson: { type: 'string' }, route: { type: 'string' }, id: { type: 'string' }, base: { type: 'string' } }, required: ['lesson', 'route', 'id'] } }, note: { type: 'string' } }, required: ['component', 'file', 'tests', 'embeds'] }
const SETUP_SCHEMA = { type: 'object', properties: { base: { type: 'string' }, server: { type: 'string' }, orders: { type: 'array', items: ORDER }, problems: { type: 'array', items: { type: 'string' } }, parts: { type: 'array', items: { type: 'object', properties: { file: { type: 'string' }, usedBy: { type: 'array', items: { type: 'string' } }, otherUsers: { type: 'array', items: { type: 'object', properties: { component: { type: 'string' }, embeds: { type: 'array', items: { type: 'object', properties: { lesson: { type: 'string' }, route: { type: 'string' }, id: { type: 'string' } }, required: ['lesson', 'id'] } } }, required: ['component', 'embeds'] } }, note: { type: 'string' } }, required: ['file', 'usedBy', 'otherUsers'] } } }, required: ['base', 'server', 'orders', 'problems', 'parts'] }

const SETUP = `${CTX}

YOU ARE THE SETUP JOB. Nothing is drawn yet; you prepare the ground and you are the only job running.
1. Worktree: if ${WT} does not exist: cd ${MAIN} && git fetch -q origin && git worktree add -b ${BRANCH} ${WT} ${FROM} ; ln -s ${MAIN}/node_modules ${WT}/node_modules ; copy ${MAIN}/.env* files that exist into it. Record the base commit (git -C ${WT} rev-parse HEAD); every gate run of the batch uses --base <that commit>.
2. mkdir -p ${STATE} and write ${STATE}/dev.sh (bash; start|stop|status): start takes a lock with mkdir ${STATE}/dev.lock (if the lock exists and the server answers, do nothing), runs "cd ${WT} && nohup node node_modules/next/dist/bin/next dev -p 3210 > ${STATE}/dev.log 2>&1 &" with the PATH of this shell exported, stores the pid, and waits until curl on ${URL}/curriculum answers (up to 5 minutes); stop kills that pid and its children and removes the lock; status prints up or down. First make sure nothing else listens on 3210 (lsof -i :3210); if another server of this project is there, stop it. Start the server and prove one lesson route returns 200.
3. Work orders. For each of these components: ${COMPONENTS.join(', ')}: from ${P}/figure-tracker.json (visuals with that "component") list every embed: the lesson file, its route (/curriculum/<tier>/<module>/<page>), and the visual id the gate's --only takes (the tracker "id", for example TimeSlotTraceVisualizer@216); the component's source file (tracker "componentFile") and its unit test files (find them under tests/ and __tests__). Then list every file under src/components that each component imports, two levels deep (leave out the diagram kit src/components/visual-system/** and the shared ui primitives). For each imported file say whether it is still in the old look (it paints with literal Tailwind colour classes or hex values instead of the figure tokens of DESIGN.md section 13). Every old-look imported file that draws part of a figure is a PART: return it in "parts" (ordered so a part comes after any part it imports) with the batch components that import it (usedBy) and every OTHER component in the repository that imports it, each with its embeds from the tracker (otherUsers), so their gates can be run.${PARTS_HINT}
4. Gate bases, before any edit: for every lesson that embeds one of the components or an other user of a part, run the gate's --capture-base once (see the script header for the exact form; through scripts/browser-slot.sh, one at a time). Note the base file each run writes under ${P}/reports/. If a lesson already has a base file for this base commit, skip it.
5. BEFORE captures: with scripts/figure-capture.cjs (read its header; --list shows the visuals and states), capture every embed of the components in every state the tool pins, at 390 and 1440, both themes, into ${EVID}/<Component>/before/ . Through browser-slot, one at a time. An element taller than the viewport may come back tiled: note it, do not retry more than once.
6. Commit the new base files only (subject "Figures batch ${B}: gate bases before any edit").
${SETUP_EXTRA}\nBudget: this is mechanical; do not read component sources beyond what the steps need. Return the base commit, the server state, one work order per component (with the base file of each embed's lesson in "base"), and every problem you met.`

const DRAW_SCHEMA = { type: 'object', properties: { component: { type: 'string' }, commit: { type: 'string' }, gates: { type: 'array', items: { type: 'object', properties: { embed: { type: 'string' }, lesson: { type: 'string' }, result: { type: 'string' }, failing: { type: 'string' } }, required: ['embed', 'lesson', 'result'] } }, proof: { type: 'string' }, heights: { type: 'string' }, decisions: { type: 'array', items: { type: 'string' } }, unresolved: { type: 'array', items: { type: 'string' } }, checks: { type: 'string' } }, required: ['component', 'commit', 'gates', 'proof', 'heights', 'decisions', 'unresolved', 'checks'] }

const draw = (o, base) => `${CTX}

OTHER DRAW JOBS WORK IN THIS SAME WORKTREE RIGHT NOW, each on its own component. Edit only your component's file(s) and its tests; if you find you must change another source file, do not: say so in your result. tsc, eslint and the dev server see other jobs' half-finished edits: judge only errors in your own files; if a page fails to render because of someone else's file, wait a minute and try again.

YOUR COMPONENT: ${o.component} (${o.file}). Unit tests: ${(o.tests || []).join(', ') || 'none found: look again'}. Base commit for every gate run: ${base}.
Its embeds (lesson, route, gate id; line numbers may have moved: grep -n before each gate run):
${o.embeds.map(e => `- ${e.lesson} | ${e.route} | ${e.id}`).join('\n')}
${o.note ? 'Setup note: ' + o.note : ''}
BEFORE captures are in ${EVID}/${o.component}/before/ .

STEPS (the method of cloud batch 1)
1. Look at the BEFORE images. Read each lesson's words around each embed: say in one sentence what the visual is for and which part carries the point (the focal part), from the words, never guessed.
2. Restyle the component with the figure tokens: stage, depth, the focal part at full strength and the rest at rest, role and state hues with their protected meanings, both themes, legible at 390 px. Keep the DOM order, every word, every aria-* value, role, title, test id and all behaviour.
3. Prove the words and behaviour are unchanged the way batch 1 did: in jsdom, render the base file (git show ${base}:<file> into a scratch copy outside the repository's tracked files) and the new file side by side and compare every aria-* value, role, title, test id, form value and all text over a scripted or seeded walk through its states, for every embed configuration. Say how many states or steps, and the number of differences (it must be 0). The scripts are scratch files: do not commit them.
4. AFTER captures of every embed into ${EVID}/${o.component}/after/ (same states, 390 and 1440, both themes) and LOOK at them next to BEFORE. Fix what looks wrong and capture again (three rounds at most).
5. Its unit tests; eslint on your files; then the figure gate with --only for EVERY embed (node scripts/figure-gates.cjs <lesson.mdx> --base ${base} --url ${URL} --only '<id>'), each from an unmodified run taken after your last edit. If a gate fails for a reason your restyle caused, fix it; if it fails for a reason that was there before or is a gate fault, do not bend the component to it: record the gate, the embed and the reason.
6. npx tsc --noEmit -p . once (judge only your files). Commit your component and test files: subject "Figures batch ${B}: ${o.component} in the new figure look".
7. Write ${P}/cloud/batch-${B}.parts/${o.component}.md (create the folder): the idea and focal part per embed, what changed in the look, the proof line, Heights (default and operated states, per width, before and after), gate result per embed, decisions a reviewer may overturn, Unresolved. Commit it with its own subject.
Budget: about 120 tool calls. Return your result.`

const FINDINGS = { type: 'object', properties: { findings: { type: 'array', items: { type: 'object', properties: { component: { type: 'string' }, severity: { type: 'string', enum: ['fault', 'minor'] }, where: { type: 'string' }, what: { type: 'string' }, evidence: { type: 'string' } }, required: ['component', 'severity', 'where', 'what', 'evidence'] } }, covered: { type: 'string' }, notCovered: { type: 'string' } }, required: ['findings', 'covered', 'notCovered'] }

const REVIEW_HEAD = `${CTX}

YOU ARE AN INDEPENDENT REVIEWER. You drew nothing in this batch and you edit nothing: you report. The batch restyled these components on branch ${BRANCH} (git log --oneline <base>..HEAD): ${COMPONENTS.filter(c => !DEFER.includes(c)).join(', ')}. The drawers' own accounts are in ${P}/cloud/batch-${B}.parts/ ; BEFORE and AFTER images are in ${EVID}/<Component>/before|after/ ; the pages are live at ${URL}.
A "fault" is something a learner would notice as wrong or broken, a changed word or behaviour, or a rule of DESIGN.md section 14 plainly broken; everything else worth saying is "minor". Give each finding the component, the place (lesson, embed, state, width, theme), what is wrong, and the evidence (image path, measured value, or diff line). No praise, no restating of what is fine. At most 25 findings; if you have more, keep the faults and the worst minors.`

const REVIEWS = [
  { key: 'art', body: `YOUR LENS: art direction. For each component look at its AFTER images next to BEFORE (contact sheets first; full size only where something looks off; 390 and 1440, both themes): one idea and one focal part taken from the lesson's words, the rest at rest; depth and glass as section 14 describes; a hue always means a role, a state or the ramp; code and logs stay the dark code screen; nothing forbidden by section 14 (blur inside a figure, hue-to-hue gradients, glow on a part that is not focal or in a state, tier colour on structure); text legible at 390 (11 px floor), nothing cut off or overlapping. HARD BUDGET: at most 60 images opened and 80 tool calls in all; you run no browser job.` },
  { key: 'robust', body: `YOUR LENS: behaviour and robustness on the rendered pages, with Playwright scripts run through scripts/browser-slot.sh, one at a time (scratch scripts outside tracked files). For each component, on one embed (two for a component embedded in more than three lessons): operate every control with the keyboard (focus visible, order sensible, no trap), compare what a click or key does with the base behaviour described by the component's unit tests, prefers-reduced-motion (no motion that carries meaning is lost, nothing keeps animating), 390 px width (no horizontal page scroll, controls reachable, touch targets at least 24 px), both themes (text contrast 4.5:1 and strokes 3:1 on what you sample), and that the outer height in the default state matches the reserved height within 4 px. HARD BUDGET: at most 14 browser runs and 90 tool calls in all.` },
  { key: 'code', body: `YOUR LENS: the code. Read git diff <base>..HEAD for each component file and its tests: no visible word, aria-* value, role, title, test id or behaviour changed (check the drawer's proof line against the diff: is the walk real and does it cover the states the diff touches?); colour only through figure tokens and the protected hues, no literal colour classes added (the gate's G7 lists them); no "any"; no test weakened or expectation changed without a reason given; nothing edited outside the component and its tests; client/server boundaries and effects sound (no layout thrash, no observer that flips while a capture resizes the page: an earlier batch had that fault). Run the touched unit test files once and eslint on the changed files. HARD BUDGET: no browser job; at most 80 tool calls.` },
]

const FIX_SCHEMA = { type: 'object', properties: { component: { type: 'string' }, results: { type: 'array', items: { type: 'object', properties: { finding: { type: 'string' }, outcome: { type: 'string', enum: ['fixed', 'not a fault', 'blocked'] }, how: { type: 'string' } }, required: ['finding', 'outcome', 'how'] } }, commit: { type: 'string' }, gates: { type: 'string' } }, required: ['component', 'results', 'commit', 'gates'] }

const fix = (o, list, base) => `${CTX}

YOU ARE THE FIXER for ${o.component} (${o.file}). Another worker restyled it; independent reviewers found the faults below. Other fixers work in this worktree on other components: edit only this component's file(s) and tests.
Faults to close (JSON): ${JSON.stringify(list)}
For each: look at the evidence, reproduce it, fix it within the HARD RULES (if the reviewer is wrong, say "not a fault" with your evidence; if it needs a file you may not edit, say "blocked"). Then: its unit tests, eslint, a fresh AFTER capture of the states you touched (look at them), and the gate with --only for every embed of the component (base ${base}; embeds: ${o.embeds.map(e => e.lesson + ' ' + e.id).join('; ')}). Commit: "Figures batch ${B}: ${o.component} review fixes". Add a short "Review fixes" section to ${P}/cloud/batch-${B}.parts/${o.component}.md and commit it.
Budget: about 80 tool calls. Return one result per fault, the commit and the gate lines.`

const CHECK_SCHEMA = { type: 'object', properties: { verdicts: { type: 'array', items: { type: 'object', properties: { component: { type: 'string' }, finding: { type: 'string' }, verdict: { type: 'string', enum: ['closed', 'still open', 'new fault'] }, evidence: { type: 'string' } }, required: ['component', 'finding', 'verdict', 'evidence'] } }, note: { type: 'string' } }, required: ['verdicts'] }

const WRAP_SCHEMA = { type: 'object', properties: { head: { type: 'string' }, pushed: { type: 'boolean' }, gateSummary: { type: 'string' }, releaseFiles: { type: 'number' }, tracker: { type: 'string' }, open: { type: 'array', items: { type: 'string' } }, problems: { type: 'array', items: { type: 'string' } } }, required: ['head', 'pushed', 'gateSummary', 'open', 'problems'] }

phase('Setup')
const setup = await capped(SETUP, { label: 'setup', phase: 'Setup', model: 'opus', schema: SETUP_SCHEMA })
if (!setup || !setup.orders || !setup.orders.length) return { stopped: 'setup returned no work orders', setup }
log(`setup: base ${setup.base.slice(0, 9)}, server ${setup.server}, ${setup.orders.length} orders, ${setup.problems.length} problems`)
const base = setup.base
const orders = setup.orders
const parts = setup.parts || []
log(`setup: ${parts.length} shared parts: ${parts.map(p => p.file).join(', ') || 'none'}`)

phase('Parts')
const drawList = orders.filter(o => !SKIP_DRAW.includes(o.component)).map(o => o.component)
const partName = (p) => p.file.split('/').pop().replace(/\.tsx?$/, '')
const partEmbeds = (p) => [...orders.filter(o => p.usedBy.includes(o.component)).flatMap(o => o.embeds.map(e => ({ ...e, component: o.component }))), ...p.otherUsers.flatMap(u => u.embeds.map(e => ({ ...e, component: u.component })))]
const PART_SCHEMA = { type: 'object', properties: { file: { type: 'string' }, commit: { type: 'string' }, gates: { type: 'array', items: { type: 'object', properties: { embed: { type: 'string' }, lesson: { type: 'string' }, result: { type: 'string' }, failing: { type: 'string' } }, required: ['embed', 'lesson', 'result'] } }, proof: { type: 'string' }, userEdits: { type: 'array', items: { type: 'string' } }, decisions: { type: 'array', items: { type: 'string' } }, unresolved: { type: 'array', items: { type: 'string' } } }, required: ['file', 'commit', 'gates', 'proof', 'unresolved'] }
const partJob = (p) => `${CTX}

${PART_LANES > 1 ? 'ANOTHER PART JOB works in this worktree at the same time on another file: edit only your part and the user components named below. ' : ''}YOU ARE THE PART JOB for ${p.file}, a shared drawing inside other components. Batch components that import it: ${p.usedBy.join(', ') || 'none'}. Other components that import it: ${p.otherUsers.map(u => u.component).join(', ') || 'none'}. ${p.note ? 'Setup note: ' + p.note : ''}
Base commit for every gate run: ${base}.
STEPS
1. Read the lessons' words around one embed of each user: say what the part draws and which of its pieces carries the point.
2. Restyle the part with the figure tokens (stage, depth, focal piece, role and state hues, both themes, legible at 390 px). Keep its props API, DOM order, every word, aria-* value, role, title, test id and behaviour. You may make a small change in a user component where it meets the part (spacing, a wrapper class), only in: ${p.usedBy.filter(c => !drawList.includes(c)).concat(p.otherUsers.map(u => u.component)).join(', ') || 'none'}; list each such edit.
3. Prove words and behaviour unchanged in jsdom for every user component (base ${base} source next to the new one, a scripted walk through its states): states covered and number of differences (must be 0). Scratch scripts are not committed.
4. BEFORE images (from ${EVID}/<Component>/before/ where setup made them; otherwise capture the live site, which still serves the base look) and AFTER captures of one embed per user at 390 and 1440, both themes, into ${EVID}/parts/${partName(p)}/ ; LOOK at them side by side and fix what looks wrong (three rounds at most).
5. Unit tests of the part and its users; eslint on changed files; then the gate with --only, from unmodified runs after your last edit, for these embeds: ${JSON.stringify(partEmbeds(p).filter(e => !drawList.includes(e.component)).map(e => e.lesson + ' ' + e.id))} (embeds of ${drawList.join(', ') || 'no component'} are gated later by their drawers). A failure your restyle caused: fix it; one that was there before or is a gate fault: record it with the reason.
6. npx tsc --noEmit -p . once. Commit: "Figures batch ${B}: shared ${partName(p)} in the new figure look". Write ${P}/cloud/batch-${B}.parts/${partName(p)}.md (what it draws, what changed, the proof line, user edits, gate result per embed, decisions, unresolved) and commit it.
Budget: about 140 tool calls. Return your result.`
const pq = [...parts]
const partResults = []
const partLane = async () => {
  while (pq.length) {
    const p = pq.shift()
    const r = await capped(partJob(p), { label: `part:${partName(p)}`, phase: 'Parts', model: 'opus', schema: PART_SCHEMA })
    partResults.push(r || { file: p.file, commit: '', gates: [], proof: '', unresolved: ['the part job returned nothing'] })
    log(`part ${partName(p)}: ${r ? r.gates.filter(g => /pass/i.test(g.result)).length + '/' + r.gates.length + ' embeds pass' : 'NO RESULT'}`)
  }
}
await parallel(Array.from({ length: Math.min(PART_LANES, Math.max(parts.length, 1)) }, () => partLane))
const EXTRA_SCHEMA = { type: 'object', properties: { summary: { type: 'string' }, findings: { type: 'array', items: { type: 'string' } }, proposals: { type: 'array', items: { type: 'string' } }, commit: { type: 'string' } }, required: ['summary', 'findings', 'proposals'] }
const extraResults = []
for (const x of EXTRA) {
  const r = await capped(`${CTX}\n\nBase commit for every gate run: ${base}.\n\n${x.prompt}`, { label: x.label, phase: 'Parts', model: 'opus', schema: EXTRA_SCHEMA })
  extraResults.push({ label: x.label, result: r })
  log(`extra ${x.label}: ${r ? r.summary.slice(0, 160) : 'NO RESULT'}`)
}

phase('Draw')
if (DEFER.length) log(`deferred to a later run: ${DEFER.join(', ')}`)
const queue = orders.filter(o => drawList.includes(o.component) && !DEFER.includes(o.component))
const drawn = []
const lane = async () => {
  while (queue.length) {
    const o = queue.shift()
    const r = await capped(draw(o, base), { label: `draw:${o.component}`, phase: 'Draw', model: 'opus', schema: DRAW_SCHEMA })
    drawn.push({ order: o, result: r })
    log(`draw ${o.component}: ${r ? r.gates.filter(g => /pass/i.test(g.result)).length + '/' + r.gates.length + ' embeds pass, commit ' + (r.commit || '').slice(0, 9) : 'NO RESULT'}`)
  }
}
await parallel([lane, lane])

phase('Review')
const reviews = await parallel(REVIEWS.map(r => () => capped(`${REVIEW_HEAD}\nShared parts restyled in this batch (judge them through their users' embeds; a fault in one names the part file as its component): ${parts.map(p => p.file).join(', ') || 'none'}. Their write-ups are in ${P}/cloud/batch-${B}.parts/ and their images under ${EVID}/parts/.\nBase commit: ${base}.\n\n${r.body}`, { label: `review:${r.key}`, phase: 'Review', model: REVIEW_MODEL, schema: FINDINGS })))
const all = reviews.filter(Boolean).flatMap((r, i) => r.findings.map(f => ({ ...f, lens: REVIEWS[i].key })))
const faults = all.filter(f => f.severity === 'fault')
log(`review: ${all.length} findings, ${faults.length} faults`)

phase('Fix')
const targets = [...orders.filter(o => !DEFER.includes(o.component)), ...parts.map(p => ({ component: partName(p), file: p.file, embeds: partEmbeds(p) }))]
const hit = (o, f) => f.component === o.component || f.component === o.file || (o.file && f.component.endsWith(o.file.split('/').pop()))
const withFaults = targets.filter(o => faults.some(f => hit(o, f)))
const fq = [...withFaults]
const fixes = []
const fixLane = async () => {
  while (fq.length) {
    const o = fq.shift()
    const r = await capped(fix(o, faults.filter(f => hit(o, f)), base), { label: `fix:${o.component}`, phase: 'Fix', model: 'opus', schema: FIX_SCHEMA })
    fixes.push(r || { component: o.component, results: [], commit: '', gates: 'NO RESULT' })
  }
}
await parallel([fixLane, fixLane])
let check = null
if (faults.length) {
  check = await capped(`${REVIEW_HEAD}\nBase commit: ${base}.\n\nYOUR JOB: check that each fault below is closed, and nothing else. The faults (JSON): ${JSON.stringify(faults)}\nThe fixers' accounts (JSON): ${JSON.stringify(fixes)}\nFor each fault look at the place it names after the fix (a fresh capture through scripts/browser-slot.sh where it is visual; the diff where it is code) and say closed, still open, or new fault (the fix broke something next to it). HARD BUDGET: at most 8 tool calls per fault and 12 browser runs in all.`, { label: 'check', phase: 'Fix', model: REVIEW_MODEL, schema: CHECK_SCHEMA })
  log(`check: ${check ? check.verdicts.filter(v => v.verdict === 'closed').length + '/' + check.verdicts.length + ' closed' : 'NO RESULT'}`)
}

phase('Wrap')
const wrap = await capped(`${CTX}

YOU ARE THE WRAP JOB; every other job has ended. Inputs (JSON). Setup problems: ${JSON.stringify(setup.problems)}. Part results: ${JSON.stringify(partResults)}. Extra jobs: ${JSON.stringify(extraResults)}. Draw results: ${JSON.stringify(drawn.map(d => d.result || { component: d.order.component, commit: '', gates: [], unresolved: ['the draw job returned nothing'] }))}. Review findings: ${JSON.stringify(all)}. Fix results: ${JSON.stringify(fixes)}. Check verdicts: ${JSON.stringify(check)}.
1. Run the gate once more, unmodified, with --only for every embed of every component (base ${base}; through scripts/browser-slot.sh, one at a time): this is the record. Orders (JSON): ${JSON.stringify(orders.filter(o => !DEFER.includes(o.component)).map(o => ({ component: o.component, embeds: o.embeds })))}. Deferred to a later run, not restyled here (say so in the write-up): ${DEFER.join(', ') || 'none'}. Also every embed of the other users of the shared parts: ${JSON.stringify(parts.flatMap(p => p.otherUsers))}.
2. Write ${P}/cloud/batch-${B}.md in the shape of ${P}/cloud/batch-1.md: branch and base; Result (what is restyled, embeds and lessons, the gate's last line per embed from step 1, tsc, eslint, unit tests); rules applied to all; decisions a reviewer may want to overturn; one section per component built from ${P}/cloud/batch-${B}.parts/<Component>.md (keep those files); "Independent review": every finding with its lens and severity, and for each fault how it was closed and the checker's verdict; "Gate failures left" with, for each, whether the restyle caused it and a proposed ruling for the lead; "Still open"; and "For the release": the list of changed files (git diff --name-only ${base}..HEAD) and a proposed checkpoint message. Also write ${P}/cloud/batch-${B}-status.md (one line per component: commit, gates, review, open items).
3. npx tsc --noEmit -p . ; eslint on every changed .ts/.tsx; the touched unit test files and tests/components/a11y-phase0.test.tsx, which scans every source file (NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers 1 <files>).
4. Do NOT regenerate the figure tracker files (the lead does that at the release). Commit the docs (subject "Figures batch ${B}: write-up and status"). Push the branch: git push -u origin ${BRANCH} . Never push anything else.
5. ${STATE}/dev.sh stop. Prune the evidence: keep ${EVID}/<Component>/after/ contact sheets and delete the other images under ${EVID} (du -sh before and after).
Return the branch head, whether the push worked, a one-line gate summary (embeds passing of total, and the failing ones), the number of release files, what is still open, and any problem.`, { label: 'wrap', phase: 'Wrap', model: 'opus', schema: WRAP_SCHEMA })

return {
  base,
  setupProblems: setup.problems,
  parts: partResults,
  extra: extraResults,
  drawn: drawn.map(d => ({ component: d.order.component, commit: d.result ? d.result.commit : '', gates: d.result ? d.result.gates : [], unresolved: d.result ? d.result.unresolved : ['no result'], decisions: d.result ? d.result.decisions : [] })),
  review: { findings: all.length, faults: faults.length, minors: all.filter(f => f.severity === 'minor').map(f => `${f.component}: ${f.what}`).slice(0, 40), notCovered: reviews.filter(Boolean).map(r => r.notCovered) },
  fixes: fixes.map(f => ({ component: f.component, results: f.results })),
  check: check ? check.verdicts.filter(v => v.verdict !== 'closed') : [],
  wrap,
}
