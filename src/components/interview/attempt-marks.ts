/**
 * The learner's own answer to an interview question: the attributes the server
 * markup (question-html.ts) and the client controller (AttemptController.tsx)
 * share, and the words they show. No React, no DOM globals at import time.
 *
 * The order on the page is the exercise: type an answer (or say it), open the
 * model answer, tick the rubric points the answer covered. The answer and the
 * ticks are saved in this browser only.
 */
import { INTERVIEW_ANSWER_MAX_CHARS } from '@/lib/learner-store/repositories/interview';
import { writeOutcomeMessage, type WriteOutcome } from '@/lib/learner-store/record';

export { INTERVIEW_ANSWER_MAX_CHARS };

/** The block with the text box, the state and the reset button. */
export const ATTEMPT_ATTRIBUTE = 'data-attempt';
/** The text box. */
export const ATTEMPT_TEXT_ATTRIBUTE = 'data-attempt-text';
/** The line that says whether the answer is saved. */
export const ATTEMPT_STATUS_ATTRIBUTE = 'data-attempt-status';
/** The button that clears the answer and the ticks, then offers to undo that. */
export const ATTEMPT_RESET_ATTRIBUTE = 'data-attempt-reset';
/** On a question's details element while an answer to it is saved. */
export const ATTEMPTED_ATTRIBUTE = 'data-attempted';
/** The "Answer saved" state in the collapsed row. */
export const ATTEMPT_MARK_ATTRIBUTE = 'data-attempt-mark';
/** The disclosure around the model answer and the rubric. */
export const MODEL_ANSWER_ATTRIBUTE = 'data-model-answer';
/** A rubric point's checkbox; its value is the point's key (rubric-points.ts). */
export const RUBRIC_POINT_ATTRIBUTE = 'data-rubric-point';
/** "3 of 7 points covered". */
export const RUBRIC_COUNT_ATTRIBUTE = 'data-rubric-count';

export const RESET_LABEL = 'Reset answer';
export const UNDO_RESET_LABEL = 'Undo reset';

/** "3 of 7 points covered"; nothing until a point is ticked. */
export function rubricCountText(ticked: number, total: number): string {
  return ticked > 0 ? `${ticked} of ${total} ${total === 1 ? 'point' : 'points'} covered` : '';
}

/** The line under the text box once the answer is saved. */
export function savedText(textLength: number): string {
  return textLength >= INTERVIEW_ANSWER_MAX_CHARS
    ? `Saved in this browser. This answer is at the limit of ${INTERVIEW_ANSWER_MAX_CHARS.toLocaleString('en-US')} characters.`
    : 'Saved in this browser.';
}

/** Why an answer was not kept as it should be, in plain words; null when it was saved. */
export function attemptProblem(outcome: WriteOutcome): string | null {
  if (outcome === 'too-large') {
    return 'Not saved: there is no room for more answers in this browser. Reset a saved answer you no longer need, and this one is saved.';
  }
  return writeOutcomeMessage(outcome);
}

/** True when the store kept the answer, for good or for this visit. */
export function wasKept(outcome: WriteOutcome): boolean {
  return outcome === 'saved' || outcome === 'memory-only';
}
