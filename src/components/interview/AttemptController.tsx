'use client';

import { useEffect, useLayoutEffect } from 'react';

import { LEARNER_DATA_CHANGED_EVENT } from '@/lib/learner-store/keys';
import { interviewPractisedRecord, setInterviewAttempt, type InterviewAttempt } from '@/lib/learner-store/repositories/interview';

import {
  ATTEMPTED_ATTRIBUTE,
  ATTEMPT_RESET_ATTRIBUTE,
  ATTEMPT_STATUS_ATTRIBUTE,
  ATTEMPT_TEXT_ATTRIBUTE,
  RESET_LABEL,
  RUBRIC_COUNT_ATTRIBUTE,
  RUBRIC_POINT_ATTRIBUTE,
  UNDO_RESET_LABEL,
  attemptProblem,
  rubricCountText,
  savedText,
  wasKept,
} from './attempt-marks';
import { QUESTION_LEVEL_ATTRIBUTE } from './level-filter';
import { announce, setModelAnswerOpen } from './level-filter-dom';

/** How long typing must pause before the answer is saved. */
export const SAVE_DELAY_MS = 600;

/** useLayoutEffect in the browser (it runs before paint), useEffect on the server, where neither runs. */
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Shown when all that is saved for a question is ticks on rubric points that
 * have since been reworded: nothing of it can be drawn, so the row must not
 * say "Saved", but the learner can still clear it.
 */
export const STALE_TICKS_TEXT = 'The rubric points you ticked here have changed since. Tick them again, or reset to clear the old ticks.';

type AttemptInput = Pick<InterviewAttempt, 'text' | 'points'>;

const ROW_SELECTOR = `details[${QUESTION_LEVEL_ATTRIBUTE}]`;

function rowsById(doc: Document): Map<string, HTMLElement> {
  const rows = Array.from(doc.querySelectorAll<HTMLElement>(ROW_SELECTOR)).filter((row) => row.id.startsWith('q-'));
  return new Map(rows.map((row) => [row.id.slice(2), row]));
}

const fieldOf = (row: Element) => row.querySelector<HTMLTextAreaElement>(`textarea[${ATTEMPT_TEXT_ATTRIBUTE}]`);
const boxesOf = (row: Element) => Array.from(row.querySelectorAll<HTMLInputElement>(`input[${RUBRIC_POINT_ATTRIBUTE}]`));

/** What the row holds now: the text and the ticked points. */
function readRow(row: Element): AttemptInput {
  return {
    text: fieldOf(row)?.value ?? '',
    points: boxesOf(row)
      .filter((box) => box.checked)
      .map((box) => box.getAttribute(RUBRIC_POINT_ATTRIBUTE) ?? ''),
  };
}

const isEmpty = (attempt: AttemptInput) => !attempt.text.trim() && attempt.points.length === 0;

function setStatus(row: Element, text: string): void {
  const status = row.querySelector(`[${ATTEMPT_STATUS_ATTRIBUTE}]`);
  if (status && status.textContent !== text) status.textContent = text;
}

function fillRow(row: Element, attempt: AttemptInput | undefined): void {
  const field = fieldOf(row);
  const text = attempt?.text ?? '';
  if (field && field.value !== text) field.value = text;
  const points = new Set(attempt?.points);
  boxesOf(row).forEach((box) => {
    box.checked = points.has(box.getAttribute(RUBRIC_POINT_ATTRIBUTE) ?? '');
  });
}

/**
 * Wires the learner's own answers on a bank page: it fills each text box and
 * its rubric ticks from this browser, saves them while the learner types and
 * ticks, and resets one answer with a way back. It never touches the
 * practised marks, and it renders nothing.
 */
export function AttemptController() {
  useBeforePaint(() => {
    const doc = document;
    /** Rows whose text or ticks are not saved yet: a repaint leaves them alone. The row is kept, so a save still works once it has left the page. */
    const unsaved = new Map<string, HTMLElement>();
    /** Answers reset during this visit, for "Undo reset". */
    const undo = new Map<string, AttemptInput>();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const attemptOf = (id: string) => interviewPractisedRecord.read().attempts?.[id];

    /** The parts that follow from the row's content: the count, the reset button and the "Answer saved" mark. */
    const refreshRow = (id: string, row: HTMLElement) => {
      const current = readRow(row);
      const stored = attemptOf(id) !== undefined;
      const count = row.querySelector(`[${RUBRIC_COUNT_ATTRIBUTE}]`);
      if (count) count.textContent = rubricCountText(current.points.length, boxesOf(row).length);
      const reset = row.querySelector<HTMLButtonElement>(`[${ATTEMPT_RESET_ATTRIBUTE}]`);
      if (reset) {
        const undoing = isEmpty(current) && !stored && undo.has(id);
        // An empty row can still have something saved: ticks on points that were reworded.
        reset.hidden = isEmpty(current) && !stored && !undoing;
        reset.textContent = undoing ? UNDO_RESET_LABEL : RESET_LABEL;
      }
      row.toggleAttribute(ATTEMPTED_ATTRIBUTE, stored && !isEmpty(current));
    };

    const repaint = () => {
      const attempts = interviewPractisedRecord.read().attempts ?? {};
      rowsById(doc).forEach((row, id) => {
        if (unsaved.has(id)) return;
        const attempt = attempts[id];
        fillRow(row, attempt);
        if (!attempt) setStatus(row, '');
        else setStatus(row, isEmpty(readRow(row)) ? STALE_TICKS_TEXT : savedText(attempt.text.length));
        refreshRow(id, row);
      });
    };

    const save = (id: string, row: HTMLElement) => {
      const current = readRow(row);
      // Out of the map first: the write tells this controller's own subscription, which then repaints the row as saved.
      unsaved.delete(id);
      const outcome = setInterviewAttempt(id, current);
      const problem = attemptProblem(outcome);
      if (!wasKept(outcome)) unsaved.set(id, row);
      setStatus(row, problem ?? (isEmpty(current) ? '' : savedText(current.text.length)));
      if (problem) announce(doc, problem);
      refreshRow(id, row);
    };

    const saveAll = () => {
      clearTimeout(timer);
      [...unsaved].forEach(([id, row]) => save(id, row));
    };

    const rowOf = (target: EventTarget | null): [string, HTMLElement] | null => {
      const row = target instanceof Element ? target.closest<HTMLElement>(ROW_SELECTOR) : null;
      return row?.id.startsWith('q-') ? [row.id.slice(2), row] : null;
    };

    const onInput = (event: Event) => {
      if (!(event.target instanceof HTMLTextAreaElement) || !event.target.hasAttribute(ATTEMPT_TEXT_ATTRIBUTE)) return;
      const found = rowOf(event.target);
      if (!found) return;
      const [id, row] = found;
      undo.delete(id);
      unsaved.set(id, row);
      setStatus(row, 'Saving…');
      refreshRow(id, row);
      clearTimeout(timer);
      timer = setTimeout(saveAll, SAVE_DELAY_MS);
    };

    /** A tick is saved at once, and so is the text when the learner leaves the box. */
    const onChange = (event: Event) => {
      const target = event.target;
      const isPoint = target instanceof HTMLInputElement && target.hasAttribute(RUBRIC_POINT_ATTRIBUTE);
      const isText = target instanceof HTMLTextAreaElement && target.hasAttribute(ATTEMPT_TEXT_ATTRIBUTE);
      const found = isPoint || isText ? rowOf(target) : null;
      if (!found) return;
      if (isPoint) undo.delete(found[0]);
      save(...found);
    };

    const onClick = (event: MouseEvent) => {
      const button = event.target instanceof Element ? event.target.closest(`[${ATTEMPT_RESET_ATTRIBUTE}]`) : null;
      const found = button ? rowOf(button) : null;
      // The second click of a double click must not undo the reset the first one made.
      if (!found || event.detail > 1) return;
      const [id, row] = found;
      const kept = undo.get(id);
      const current = readRow(row);
      if (kept && isEmpty(current) && !attemptOf(id)) {
        undo.delete(id);
        fillRow(row, kept);
        save(id, row);
        if (!unsaved.has(id)) announce(doc, 'Your answer is back.');
        return;
      }
      // Old ticks that match no point cannot be put back, so there is no undo to offer for them.
      const canUndo = !isEmpty(current);
      const hadFocus = doc.activeElement === button;
      // Before the write: the write repaints the row at once, and without the undo that repaint would hide the
      // button for a moment, which takes the keyboard focus away from it.
      if (canUndo) undo.set(id, current);
      else undo.delete(id);
      const outcome = setInterviewAttempt(id, null);
      if (!wasKept(outcome)) {
        undo.delete(id);
        const problem = attemptProblem(outcome) ?? 'The answer could not be reset.';
        setStatus(row, problem);
        announce(doc, problem);
        return;
      }
      unsaved.delete(id);
      fillRow(row, undefined);
      setModelAnswerOpen(row, false);
      setStatus(row, canUndo ? 'Answer and ticks cleared.' : 'Old ticks cleared.');
      refreshRow(id, row);
      // With no undo the button goes, so the focus it had moves to the answer box.
      if (hadFocus && !canUndo) fieldOf(row)?.focus();
      announce(doc, canUndo ? 'Answer and ticks cleared. You can undo this until you leave the page.' : 'Old ticks cleared.');
      // The room this freed may let an answer that did not fit be saved.
      saveAll();
    };

    const onHide = () => {
      if (doc.visibilityState === 'hidden') saveAll();
    };

    // Text typed before this ran is kept, unless an answer is already saved for that question.
    rowsById(doc).forEach((row, id) => {
      if (!isEmpty(readRow(row)) && !attemptOf(id)) unsaved.set(id, row);
    });
    repaint();
    saveAll();

    const unsubscribe = interviewPractisedRecord.subscribe(repaint);
    doc.addEventListener('input', onInput);
    doc.addEventListener('change', onChange);
    doc.addEventListener('click', onClick);
    doc.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', saveAll);
    window.addEventListener(LEARNER_DATA_CHANGED_EVENT, repaint);
    return () => {
      unsubscribe();
      saveAll();
      doc.removeEventListener('input', onInput);
      doc.removeEventListener('change', onChange);
      doc.removeEventListener('click', onClick);
      doc.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', saveAll);
      window.removeEventListener(LEARNER_DATA_CHANGED_EVENT, repaint);
    };
  }, []);

  return null;
}

export default AttemptController;
