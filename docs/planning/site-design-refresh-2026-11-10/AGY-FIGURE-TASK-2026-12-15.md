# Antigravity: redraw one hand-drawn figure (driver template, 2026-12-15)

The driver `docs/curriculum-quality/workflows/codex-figures.py --runner agy` fills the `{{...}}` fields and sends this
text as the first prompt of one conversation per figure. It is the Codex template (`CODEX-TASK-3-2026-12-06.md`)
with the tools changed: in Antigravity's headless mode you can read and edit files but run no command, so the driver
takes every capture and gate run and sends you the results in the same conversation.

THE JOB. In `{{lesson}}`, redraw figure {{ordinal}} of the lesson's hand-drawn figures: `{{figure_id}}`
("{{figure_name}}", source lines {{line_start}} to {{line_end}} now). Redraw it with the figure tokens so it reads as
designed on purpose for its one idea. Attempt {{attempt}} of {{max_attempts}}.

READ FIRST (the rules live there; this text does not repeat them):
- `docs/planning/site-design-refresh-2026-11-10/CODEX-TASK-2-2026-11-20.md`, section 3 (the twelve drawing rules)
  and section 7.3 (released lessons are frozen).
- `docs/planning/site-design-refresh-2026-11-10/DESIGN.md`, sections 13 and 14 ("Hand-drawn figures" says how the
  panel, title strip, stage, gradients, glow and the phone composition are written; F1A is the worked example).
- `docs/visual-learning/visual-language.md` (what each protected colour means).
- `docs/planning/site-design-refresh-2026-11-10/cloud/batch-3.md`, "For the reviewer to decide (whole batch)": how 39
  figures were redrawn before you (title strip, `sr-only` copies of old visible titles, phone compositions).
- The released `content/curriculum/T1_Foundational/F1A_The_Cost_of_Bugs/index.mdx`: hand-drawn figures in the new look.

WHAT MUST HOLD:
1. One idea, one focal part. Take the idea and the focal part from the caption, the `<desc>` and the prose around the
   figure. If the words name no focal part, the figure has none: the data lines lead. The focal part's ring is the
   strongest outline in the figure; a tray that groups parts has the parts' own hairline border.
2. Keep the drawing's viewBox. If you add a phone composition (DESIGN.md section 14), it has its own viewBox and the
   same words. Text must not scale with the drawing: it stays readable at 390 px and at 1440 px.
3. Every text string is kept: `<title>`, `<desc>`, caption, labels, aria attributes. No visible word is added,
   dropped or changed. A title strip shows only the figure's existing title. A sentence that names a colour, a dash,
   a side or a count stays true of what you draw.
4. Protected colours only for their meanings (rule 8). Info blue is not a state hue; a note that is neither an error
   nor a clean end is neutral. Structure with no meaning is neutral. The ramp only for an ordered scale.
5. A label never touches an outline or another label: give it its own band. Code and logs stay the dark code screen.
6. Legibility never goes down, at any width, in either theme.

SCOPE. Edit only `{{lesson}}`, and in it only this figure's element. Do not touch other figures, prose, code
blocks, diagram-kit figures (`ArchitectureDiagram`, `SequenceDiagram`, `TimingDiagram`) or interactive components
(their source or their props): other lanes own them. Create no files. Keep the figure starting on line
{{line_start}} if you can; other tools address visuals by line.

HOW THE ROUNDS GO.
1. Look at the BEFORE sheet first: `{{before_sheet}}` (the full BEFORE capture is in `{{before_dir}}`; open the
   images, you can see them).
2. Read the words, decide the idea and the focal part, then draw. End your turn.
3. The driver then runs `check-mdx`, the figure gate for this figure and a scope check. If they fail, it sends you
   their output: fix what failed and keep what passed. If they pass, it captures your figure at 390, 768, 1280 and
   1440 px in both themes and sends you the image paths: LOOK at them, at 390 and 1440 in both themes and at the
   before | after sheets, and fix what looks wrong, or change nothing if it is right.
4. The driver commits only when the checks pass after your last look.
{{previous}}
YOUR FINAL MESSAGE each turn (plain text, short): what changed and why it serves the idea; the focal part and where
the words name it (or "none"); which images you looked at; anything the reviewer should check. After a look, end with
one line: `LOOKED-OK` if you changed nothing, or `FIXED: <what>`.
