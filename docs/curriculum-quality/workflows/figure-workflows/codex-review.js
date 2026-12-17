export const meta = {
  name: 'codex-figures-review',
  description: 'Independent review of Codex hand-drawn figures from their captures and diffs (Opus, three reviewers, no edits)',
  phases: [{ title: 'Review', detail: 'three budgeted Opus reviewers, one per lesson group' }],
}
const CEILING = args.ceiling || 0
const START = budget.spent()
const WT = args.wt
const P = 'docs/planning/site-design-refresh-2026-11-10'
const SCHEMA = { type: 'object', properties: { findings: { type: 'array', items: { type: 'object', properties: { lesson: { type: 'string' }, figure: { type: 'string' }, severity: { type: 'string', enum: ['fault', 'minor'] }, what: { type: 'string' }, fix: { type: 'string' }, evidence: { type: 'string' } }, required: ['lesson', 'figure', 'severity', 'what', 'fix', 'evidence'] } }, passed: { type: 'array', items: { type: 'string' } }, notCovered: { type: 'string' } }, required: ['findings', 'passed', 'notCovered'] }
const head = `You are an INDEPENDENT REVIEWER of hand-drawn lesson figures that OpenAI Codex redrew in the new figure look, on branch codex/figures-2026-12-16 (worktree ${WT}; base ed12fb19). You drew nothing and you edit nothing: you report. Another process (the Codex driver) is still committing in that worktree: never edit, stage, checkout or reset there; read only (git log, git show, git diff ed12fb19..<commit> -- <file>, Read).
Rules: ${WT}/${P}/DESIGN.md sections 13 and 14 (figure tokens, art direction, one idea and one focal part per figure, both themes, legible at 390 px, code stays the dark code screen) and FIGURES-PLAN.md there. Figure work changes no visible word and no behaviour of a lesson; the figure gate already passed every committed figure (words, contrast, tokens), so do not re-run gates or start browsers.
Evidence per lesson: ${WT}/test-results/design-previews/codex/<lesson slug>/ holds before/ captures and, per figure, after captures and compare sheets at several widths in both themes (list the folder; Read the images, they are PNGs). The driver's notes per figure are in ${args.state}/summary.md (Read only the rows of your lessons).
For each figure: (1) TRUTH: is what the drawing shows correct for SystemVerilog (IEEE 1800-2023) and UVM, and does it match the lesson's surrounding words (read the lesson MDX around the figure)? A wrong arrow, order, timing or label is a fault. (2) ART: one idea, one focal part named by the caption, the rest at rest; both themes; legible at 390 (nothing clipped, labels not touching); no literal colours. A clear break of DESIGN.md is a fault; taste is minor. (3) Compare with the before capture: nothing the old figure taught is lost.
HARD BUDGET: at most 70 tool calls; look at the 390 and the widest capture in both themes per figure, not every width. Return findings with an exact fix a fixer can apply, and the list of figures that pass.`
const groups = args.groups
const out = await parallel(groups.map((g, i) => () => {
  if (CEILING && budget.spent() - START > CEILING) throw new Error('token ceiling reached')
  return agent(`${head}\n\nYOUR LESSONS (content/curriculum/<path>.mdx, with their figures): ${g.join('; ')}`, { label: `review:${i + 1}`, phase: 'Review', model: 'opus', schema: SCHEMA })
}))
return out