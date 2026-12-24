/**
 * The classes for the bank pages' question lists. The rows and their rich
 * text are HTML strings with no classes of their own (see rich-text-html.ts
 * for why); these scope classes, set once on the element around the list,
 * style them through descendant selectors. Written out in full: Tailwind finds
 * classes by reading the source text. Joined, not merged with cn: every
 * class has its own selector, so none may be dropped as a duplicate.
 */
/** Styles the rich text (rich-text-html.ts) inside the element that carries it. */
export const RICH_TEXT_SCOPE_CLASS = [
  // Running text holds the measure (PROSE_MEASURE_CLASS); code and tables use the full column.
  '[&_[data-rich]>p]:max-w-[30em] [&_[data-rich]>ul]:max-w-[30em] [&_[data-rich]>ol]:max-w-[30em]',
  '[&_[data-rich]]:[overflow-wrap:anywhere] [&_[data-rich]>*+*]:mt-3',
  '[&_[data-rich]_ul]:list-disc [&_[data-rich]_ol]:list-decimal [&_[data-rich]_ul]:pl-5 [&_[data-rich]_ol]:pl-5',
  '[&_[data-rich]_li]:pl-1 [&_[data-rich]_li+li]:mt-1.5 [&_[data-rich]_li::marker]:text-muted-foreground',
  '[&_[data-rich]_strong]:font-semibold',
  // Inline code: the raised surface, mono, no ligatures.
  '[&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5',
  '[&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.88em] [&_:not(pre)>code]:text-foreground [&_code]:[font-variant-ligatures:none]',
  // Code blocks: the code surface, dark in both modes; long lines scroll inside the block.
  '[&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-code-border [&_pre]:bg-code-surface',
  '[&_pre]:px-4 [&_pre]:py-3 [&_pre]:font-mono [&_pre]:text-code [&_pre]:text-code-foreground',
  // Scrolling regions (code, tables) are focusable: the shared focus ring.
  '[&_[data-scroll]:focus-visible]:outline-none [&_[data-scroll]:focus-visible]:ring-2 [&_[data-scroll]:focus-visible]:ring-primary',
  '[&_[data-scroll]:focus-visible]:ring-offset-2 [&_[data-scroll]:focus-visible]:ring-offset-background',
  // Tables.
  '[&_[data-table]]:overflow-x-auto [&_[data-table]]:rounded-lg [&_[data-table]]:border [&_[data-table]]:border-border',
  '[&_table]:w-full [&_table]:min-w-[34rem] [&_table]:border-collapse [&_table]:text-left [&_table]:text-ui [&_table]:[overflow-wrap:normal]',
  '[&_table_code]:whitespace-nowrap [&_thead]:bg-muted [&_th]:border-b [&_th]:border-border [&_th]:px-3 [&_th]:py-2 [&_th]:font-semibold',
  '[&_tbody_tr]:border-b [&_tbody_tr]:border-border [&_tbody_tr:last-child]:border-b-0 [&_td]:px-3 [&_td]:py-2 [&_td]:align-top',
].join(' ');

/** Styles the question rows (question-html.ts) inside the element that carries it. */
export const QUESTION_LIST_CLASS = [
  RICH_TEXT_SCOPE_CLASS,
  // The list: rows divided by hairlines. Each row draws the line under it, so a row hidden by "Hide practised" takes its line along.
  '[&_[data-question-rows]]:border-t [&_[data-question-rows]]:border-border [&_[data-question-rows]>li]:border-b [&_[data-question-rows]>li]:border-border',
  // The row: a 44 px or taller target with the raised surface on hover and the focus ring.
  '[&_summary]:flex [&_summary]:min-h-11 [&_summary]:cursor-pointer [&_summary]:list-none [&_summary]:items-start [&_summary]:gap-3',
  '[&_summary]:rounded-lg [&_summary]:px-3 [&_summary]:py-3.5 [&_summary::-webkit-details-marker]:hidden',
  '[&_summary]:transition-colors [&_summary]:duration-150 [&_summary]:ease-bench motion-reduce:[&_summary]:transition-none [&_summary:hover]:bg-muted',
  '[&_summary:focus-visible]:outline-none [&_summary:focus-visible]:ring-2 [&_summary:focus-visible]:ring-inset [&_summary:focus-visible]:ring-ring',
  '[&_[data-chevron]]:mt-1 [&_[data-chevron]]:size-4 [&_[data-chevron]]:shrink-0 [&_[data-chevron]]:text-muted-foreground',
  '[&_[data-chevron]]:transition-transform [&_[data-chevron]]:duration-150 motion-reduce:[&_[data-chevron]]:transition-none [&_details[open]>summary_[data-chevron]]:rotate-90',
  '[&_[data-prompt]]:block [&_[data-prompt]]:text-h4 [&_[data-prompt]]:font-medium [&_[data-prompt]]:text-foreground [&_[data-prompt]]:[overflow-wrap:anywhere]',
  '[&_[data-kind]]:mt-1 [&_[data-kind]]:block [&_[data-kind]]:text-label [&_[data-kind]]:text-muted-foreground',
  // The open answer: body text, indented under the prompt from 640 px.
  '[&_[data-answer]]:space-y-6 [&_[data-answer]]:px-3 [&_[data-answer]]:pb-8 [&_[data-answer]]:pt-2 [&_[data-answer]]:text-body [&_[data-answer]]:text-foreground sm:[&_[data-answer]]:pl-10',
  '[&_[data-part]>h3]:text-ui [&_[data-part]>h3]:font-semibold [&_[data-part]>h3]:text-foreground [&_[data-part]>h3+*]:mt-2',
  // "Learn it in": signal tag and lesson title as one link.
  '[&_[data-lessons]]:text-ui [&_[data-lessons]>h3]:font-semibold [&_[data-lessons]_ul]:mt-1 [&_[data-lessons]_ul]:flex [&_[data-lessons]_ul]:flex-wrap [&_[data-lessons]_ul]:gap-x-4 [&_[data-lessons]_ul]:gap-y-1',
  '[&_[data-lesson-link]]:inline-flex [&_[data-lesson-link]]:max-w-full [&_[data-lesson-link]]:items-baseline [&_[data-lesson-link]]:gap-2 [&_[data-lesson-link]]:rounded-sm [&_[data-lesson-link]]:py-1',
  '[&_[data-lesson-link]]:font-medium [&_[data-lesson-link]]:text-primary [&_[data-lesson-link]]:underline-offset-4 [&_[data-lesson-link]:hover]:underline',
  '[&_[data-lesson-link]:focus-visible]:outline-none [&_[data-lesson-link]:focus-visible]:ring-2 [&_[data-lesson-link]:focus-visible]:ring-ring',
  '[&_[data-sources]]:text-ui [&_[data-sources]]:text-muted-foreground [&_[data-sources]>h3]:font-medium [&_[data-sources]>h3+*]:mt-1.5',
  // The learner's answer: a hint, the field (Textarea's look: DESIGN.md field tokens) and a foot with the state and the reset button.
  '[&_[data-hint]]:text-ui [&_[data-hint]]:text-muted-foreground',
  '[&_[data-attempt-text]]:mt-3 [&_[data-attempt-text]]:block [&_[data-attempt-text]]:max-h-[24rem] [&_[data-attempt-text]]:min-h-32 [&_[data-attempt-text]]:w-full [&_[data-attempt-text]]:resize-y [&_[data-attempt-text]]:[field-sizing:content]',
  '[&_[data-attempt-text]]:rounded-lg [&_[data-attempt-text]]:border [&_[data-attempt-text]]:border-input [&_[data-attempt-text]]:bg-background [&_[data-attempt-text]]:px-3 [&_[data-attempt-text]]:py-2 [&_[data-attempt-text]]:text-base [&_[data-attempt-text]]:text-foreground',
  '[&_[data-attempt-text]:focus-visible]:outline-none [&_[data-attempt-text]:focus-visible]:ring-2 [&_[data-attempt-text]:focus-visible]:ring-ring [&_[data-attempt-text]:focus-visible]:ring-offset-2 [&_[data-attempt-text]:focus-visible]:ring-offset-background',
  // One height with or without the button, so nothing below moves when an answer is first saved.
  '[&_[data-attempt-foot]]:mt-2 [&_[data-attempt-foot]]:flex [&_[data-attempt-foot]]:min-h-10 [&_[data-attempt-foot]]:flex-wrap [&_[data-attempt-foot]]:items-center [&_[data-attempt-foot]]:justify-between [&_[data-attempt-foot]]:gap-x-4 [&_[data-attempt-foot]]:gap-y-2',
  '[&_[data-attempt-status]]:min-w-0 [&_[data-attempt-status]]:text-ui [&_[data-attempt-status]]:text-muted-foreground',
  '[&_[data-attempt-reset]]:inline-flex [&_[data-attempt-reset]]:min-h-10 [&_[data-attempt-reset]]:items-center [&_[data-attempt-reset]]:rounded-lg [&_[data-attempt-reset]]:border [&_[data-attempt-reset]]:border-border [&_[data-attempt-reset]]:bg-muted [&_[data-attempt-reset]]:px-3 [&_[data-attempt-reset]]:text-ui [&_[data-attempt-reset]]:font-medium [&_[data-attempt-reset]]:text-foreground',
  '[&_[data-attempt-reset]]:transition-colors [&_[data-attempt-reset]]:duration-150 [&_[data-attempt-reset]]:ease-bench motion-reduce:[&_[data-attempt-reset]]:transition-none [&_[data-attempt-reset]:hover]:bg-card [&_[data-attempt-reset][hidden]]:hidden',
  '[&_[data-attempt-reset]:focus-visible]:outline-none [&_[data-attempt-reset]:focus-visible]:ring-2 [&_[data-attempt-reset]:focus-visible]:ring-ring [&_[data-attempt-reset]:focus-visible]:ring-offset-2 [&_[data-attempt-reset]:focus-visible]:ring-offset-background',
  '[&_[data-attempt-mark]]:hidden [&_details[data-attempted]_[data-attempt-mark]]:inline',
  // The model answer: a disclosure of its own, its row drawn as a bordered control.
  '[&_[data-model-answer]>summary]:border [&_[data-model-answer]>summary]:border-border [&_[data-model-answer]>summary]:py-2.5 [&_[data-model-answer]>summary]:text-ui [&_[data-model-answer]>summary]:font-medium',
  '[&_[data-model-parts]]:space-y-6 [&_[data-model-parts]]:pt-6',
  // The rubric points: one label per row, the box beside the first line.
  '[&_[data-part]>h4]:mt-3 [&_[data-part]>h4]:text-ui [&_[data-part]>h4]:font-medium [&_[data-part]>h4]:text-muted-foreground',
  '[&_[data-points]]:mt-1 [&_[data-points]]:max-w-[32em] [&_[data-points]]:[overflow-wrap:anywhere] [&_[data-points]+[data-rich]]:mt-3 [&_[data-rich]+[data-rich]]:mt-3',
  '[&_[data-points]_label]:flex [&_[data-points]_label]:cursor-pointer [&_[data-points]_label]:items-start [&_[data-points]_label]:gap-3 [&_[data-points]_label]:py-1.5 [&_[data-points]_label>span]:min-w-0',
  '[&_[data-rubric-point]]:mt-1 [&_[data-rubric-point]]:size-4 [&_[data-rubric-point]]:shrink-0 [&_[data-rubric-point]]:cursor-pointer [&_[data-rubric-point]]:accent-primary',
  '[&_[data-rubric-point]:focus-visible]:outline-none [&_[data-rubric-point]:focus-visible]:ring-2 [&_[data-rubric-point]:focus-visible]:ring-ring [&_[data-rubric-point]:focus-visible]:ring-offset-2 [&_[data-rubric-point]:focus-visible]:ring-offset-background',
  // The row's "Practised" state (shown by practisedCss): a check in the done colour and the word in primary text.
  '[&_[data-practised-mark]]:font-medium [&_[data-practised-mark]]:text-foreground',
  '[&_[data-practised-mark]_[data-check]]:mr-1 [&_[data-practised-mark]_[data-check]]:inline-block [&_[data-practised-mark]_[data-check]]:size-3.5 [&_[data-practised-mark]_[data-check]]:align-[-0.125em] [&_[data-practised-mark]_[data-check]]:text-success',
  // The toggle: the secondary button; pressed, it shows the check and says "Practised".
  '[&_[data-practised-tools]]:border-t [&_[data-practised-tools]]:border-border [&_[data-practised-tools]]:pt-6',
  // One width in both states (the longer label's, "Mark as practised"), so the button never shrinks under the pointer.
  '[&_[data-practised-toggle]]:inline-flex [&_[data-practised-toggle]]:min-h-10 [&_[data-practised-toggle]]:min-w-[9rem] [&_[data-practised-toggle]]:items-center [&_[data-practised-toggle]]:justify-center [&_[data-practised-toggle]]:gap-2 [&_[data-practised-toggle]]:rounded-lg',
  '[&_[data-practised-toggle]]:border [&_[data-practised-toggle]]:border-border [&_[data-practised-toggle]]:bg-muted [&_[data-practised-toggle]]:px-3 [&_[data-practised-toggle]]:text-ui [&_[data-practised-toggle]]:font-medium [&_[data-practised-toggle]]:text-foreground',
  '[&_[data-practised-toggle]]:transition-colors [&_[data-practised-toggle]]:duration-150 [&_[data-practised-toggle]]:ease-bench motion-reduce:[&_[data-practised-toggle]]:transition-none [&_[data-practised-toggle]:hover]:bg-card',
  '[&_[data-practised-toggle]:focus-visible]:outline-none [&_[data-practised-toggle]:focus-visible]:ring-2 [&_[data-practised-toggle]:focus-visible]:ring-ring [&_[data-practised-toggle]:focus-visible]:ring-offset-2 [&_[data-practised-toggle]:focus-visible]:ring-offset-background',
  '[&_[data-practised-toggle]_[data-check]]:hidden [&_[data-practised-toggle]_[data-check]]:size-4 [&_[data-practised-toggle]_[data-check]]:shrink-0 [&_[data-practised-toggle]_[data-check]]:text-success',
  '[&_[data-practised-toggle][aria-pressed=true]_[data-check]]:block',
].join(' ');
