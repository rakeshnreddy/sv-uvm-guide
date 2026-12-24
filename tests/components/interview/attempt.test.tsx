import React from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { InterviewQuestion } from '@/app/(learning)/interview-prep/interview-banks';
import { AttemptController, SAVE_DELAY_MS, STALE_TICKS_TEXT } from '@/components/interview/AttemptController';
import { LevelFilter } from '@/components/interview/LevelFilter';
import { INTERVIEW_ANSWER_MAX_CHARS, rubricCountText, savedText } from '@/components/interview/attempt-marks';
import { NOSCRIPT_CSS } from '@/components/interview/level-filter';
import { collapseAll, expandAll } from '@/components/interview/level-filter-dom';
import { questionListHtml } from '@/components/interview/question-html';
import { pointKey } from '@/components/interview/rubric-points';
import {
  __resetRecordsForTests,
  __resetStorageForTests,
  interviewPractisedRecord,
  setInterviewAttempt,
  setQuestionPractised,
} from '@/lib/learner-store';

function question(id: string): InterviewQuestion {
  return {
    id,
    level: 'junior',
    levelLabel: 'Junior',
    category: 'concept',
    categoryLabel: 'Concept',
    prompt: `Question ${id}?`,
    rubric: 'Strong: names `one`; names two; names three. Weak: names none.',
    modelAnswer: `Answer ${id}.`,
    followUps: [],
    commonMistakes: [],
    sources: [],
    lessons: [],
  };
}

const HTML = questionListHtml([question('a-1'), question('a-2')]);

function Page() {
  return (
    <div>
      <LevelFilter levels={[{ value: 'junior', label: 'Junior' }]} />
      <div dangerouslySetInnerHTML={{ __html: HTML }} />
      <AttemptController />
    </div>
  );
}

const row = (id: string) => document.getElementById(`q-${id}`) as HTMLDetailsElement;
const field = (id: string) => row(id).querySelector('textarea') as HTMLTextAreaElement;
const boxes = (id: string) => Array.from(row(id).querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));
const reset = (id: string) => row(id).querySelector('[data-attempt-reset]') as HTMLButtonElement;
const status = (id: string) => row(id).querySelector('[data-attempt-status]')?.textContent;
const model = (id: string) => row(id).querySelector('details[data-model-answer]') as HTMLDetailsElement;
const live = () => document.querySelector('[data-level-status]')?.textContent;
const attempts = () => interviewPractisedRecord.read().attempts ?? {};
const type = (id: string, value: string) => fireEvent.input(field(id), { target: { value } });

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  __resetStorageForTests();
  __resetRecordsForTests();
});

afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
});

describe('the attempt markup', () => {
  it('puts the answer box before a model answer that is closed until it is opened', () => {
    render(<Page />);
    row('a-1').open = true;
    expect(model('a-1').open).toBe(false);
    expect(within(row('a-1')).getByLabelText('Your answer')).toBe(field('a-1'));
    expect(field('a-1').compareDocumentPosition(model('a-1')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(field('a-1')).toHaveAccessibleDescription(/saved in this browser only/);
    expect(field('a-1').maxLength).toBe(INTERVIEW_ANSWER_MAX_CHARS);
    expect(model('a-1').textContent).toContain('Answer a-1.');
    expect(boxes('a-1').map((box) => box.closest('label')?.textContent)).toEqual(['Names one', 'Names two', 'Names three']);
    expect(model('a-1').textContent).toContain('Weak: names none.');
  });

  it('hides what needs scripts when they are off, and leaves the points readable', () => {
    render(<Page />);
    const hidden = NOSCRIPT_CSS.slice(0, NOSCRIPT_CSS.indexOf('{'));
    expect(field('a-1').closest(hidden)).not.toBeNull();
    expect(boxes('a-1')[0].matches(hidden)).toBe(true);
    expect(boxes('a-1')[0].closest('li')?.matches(hidden)).toBe(false);
  });

  it('opens and closes the model answers with "Expand all" and "Collapse all"', () => {
    render(<Page />);
    expandAll(document);
    expect(model('a-2').open).toBe(true);
    collapseAll(document);
    expect(model('a-2').open).toBe(false);
  });

  it('words the count and the saved state', () => {
    expect(rubricCountText(0, 3)).toBe('');
    expect(rubricCountText(2, 3)).toBe('2 of 3 points covered');
    expect(savedText(10)).toBe('Saved in this browser.');
    expect(savedText(INTERVIEW_ANSWER_MAX_CHARS)).toContain('limit of 4,000 characters');
  });
});

describe('saving an attempt', () => {
  it('saves the text after a pause and the ticks at once, and shows both after a reload', () => {
    const first = render(<Page />);
    type('a-1', 'My answer');
    expect(status('a-1')).toBe('Saving…');
    expect(attempts()).toEqual({});
    act(() => void vi.advanceTimersByTime(SAVE_DELAY_MS));
    expect(attempts()['a-1'].text).toBe('My answer');
    expect(status('a-1')).toBe('Saved in this browser.');
    fireEvent.click(boxes('a-1')[1]);
    expect(attempts()['a-1'].points).toEqual([pointKey('Names two')]);
    first.unmount();

    __resetRecordsForTests();
    render(<Page />);
    expect(field('a-1').value).toBe('My answer');
    expect(boxes('a-1').map((box) => box.checked)).toEqual([false, true, false]);
    expect(row('a-1').querySelector('[data-rubric-count]')?.textContent).toBe('1 of 3 points covered');
    expect(row('a-1')).toHaveAttribute('data-attempted');
    expect(row('a-2')).not.toHaveAttribute('data-attempted');
    expect(field('a-2').value).toBe('');
  });

  it('saves unsaved text when the learner leaves the page', () => {
    const { unmount } = render(<Page />);
    type('a-1', 'Half an ans');
    unmount();
    expect(attempts()['a-1'].text).toBe('Half an ans');

    render(<Page />);
    type('a-1', 'Half an answer');
    fireEvent(window, new Event('pagehide'));
    expect(attempts()['a-1'].text).toBe('Half an answer');
  });

  it('does not touch the text being typed when something else is saved', () => {
    render(<Page />);
    type('a-1', 'Typing');
    act(() => void setQuestionPractised('a-2', { bank: 'uvm', level: 'junior' }));
    expect(field('a-1').value).toBe('Typing');
    act(() => void setInterviewAttempt('a-2', { text: 'From another tab', points: [] }));
    expect(field('a-2').value).toBe('From another tab');
    expect(field('a-1').value).toBe('Typing');
  });

  it('keeps text typed before the scripts ran, but never over a saved answer', () => {
    setInterviewAttempt('a-2', { text: 'Saved before', points: [] });
    const host = document.createElement('div');
    host.innerHTML = HTML;
    document.body.append(host);
    field('a-1').value = 'Early';
    field('a-2').value = 'E';
    const { unmount } = render(<AttemptController />);
    expect(attempts()['a-1'].text).toBe('Early');
    expect(field('a-2').value).toBe('Saved before');
    unmount();
    host.remove();
  });

  it('says so when there is no room, keeps the text on the page, and saves it once another answer is reset', () => {
    for (let index = 0; setInterviewAttempt(`x-${index}`, { text: 'x'.repeat(4000), points: [] }) === 'saved'; index += 1);
    for (let index = 0; setInterviewAttempt(`y-${index}`, { text: 'y'.repeat(100), points: [] }) === 'saved'; index += 1);
    setInterviewAttempt('x-0', null);
    setInterviewAttempt('a-2', { text: 'z'.repeat(4000), points: [] });
    render(<Page />);
    type('a-1', 'w'.repeat(500));
    act(() => void vi.advanceTimersByTime(SAVE_DELAY_MS));
    expect(status('a-1')).toMatch(/^Not saved: there is no room/);
    expect(live()).toMatch(/^Not saved/);
    expect(field('a-1').value).toHaveLength(500);
    expect(attempts()['a-1']).toBeUndefined();
    fireEvent.click(reset('a-2'));
    expect(attempts()['a-1'].text).toHaveLength(500);
    expect(status('a-1')).toBe('Saved in this browser.');
  });
});

describe('resetting an attempt', () => {
  it('clears the answer and the ticks, closes the model answer and can be undone', () => {
    setQuestionPractised('a-1', { bank: 'uvm', level: 'junior' });
    setInterviewAttempt('a-1', { text: 'Mine', points: [pointKey('Names two')] });
    render(<Page />);
    model('a-1').open = true;
    expect(reset('a-1')).toHaveTextContent('Reset answer');
    fireEvent.click(reset('a-1'));
    expect(attempts()).toEqual({});
    expect(interviewPractisedRecord.read().questions).toHaveProperty('a-1');
    expect(field('a-1').value).toBe('');
    expect(boxes('a-1').some((box) => box.checked)).toBe(false);
    expect(model('a-1').open).toBe(false);
    expect(live()).toMatch(/cleared/);

    expect(reset('a-1')).toHaveTextContent('Undo reset');
    fireEvent.click(reset('a-1'), { detail: 2 });
    expect(attempts()).toEqual({});
    fireEvent.click(reset('a-1'));
    expect(attempts()['a-1']).toMatchObject({ text: 'Mine', points: [pointKey('Names two')] });
    expect(field('a-1').value).toBe('Mine');
    expect(boxes('a-1')[1].checked).toBe(true);
  });

  it('never hides the reset button on the way to "Undo reset", so the keyboard focus stays on it', () => {
    setInterviewAttempt('a-1', { text: 'Mine', points: [] });
    render(<Page />);
    const button = reset('a-1');
    // jsdom keeps the focus on a hidden element and a browser does not, so watch the property itself.
    const hidden = vi.spyOn(button, 'hidden', 'set');
    button.focus();
    fireEvent.click(button);
    expect(button).toHaveTextContent('Undo reset');
    fireEvent.click(button);
    expect(button).toHaveTextContent('Reset answer');
    expect(hidden).toHaveBeenCalled();
    expect(hidden).not.toHaveBeenCalledWith(true);
    expect(button).toHaveFocus();
  });

  it('offers the button only when there is something to reset, and drops the undo once a new answer starts', () => {
    render(<Page />);
    expect(reset('a-1').hidden).toBe(true);
    type('a-1', 'One');
    expect(reset('a-1').hidden).toBe(false);
    fireEvent.click(reset('a-1'));
    type('a-1', 'Two');
    expect(reset('a-1')).toHaveTextContent('Reset answer');
    type('a-1', '');
    expect(reset('a-1').hidden).toBe(true);
    expect(screen.queryByText('Undo reset')).toBeNull();
  });

  it('offers the reset, and does not say the answer is saved, when every saved tick is on a reworded point', () => {
    setInterviewAttempt('a-1', { text: '', points: [pointKey('Names the old one')] });
    render(<Page />);
    expect(boxes('a-1').some((box) => box.checked)).toBe(false);
    expect(row('a-1')).not.toHaveAttribute('data-attempted');
    expect(status('a-1')).toBe(STALE_TICKS_TEXT);
    expect(reset('a-1').hidden).toBe(false);
    expect(reset('a-1')).toHaveTextContent('Reset answer');

    reset('a-1').focus();
    fireEvent.click(reset('a-1'));
    expect(attempts()).toEqual({});
    expect(status('a-1')).toBe('Old ticks cleared.');
    // The old ticks cannot be drawn again, so there is no undo.
    expect(reset('a-1').hidden).toBe(true);
    expect(field('a-1')).toHaveFocus();
    expect(live()).not.toMatch(/undo/);
  });

  it('replaces the old ticks when the learner ticks a current point, and keeps an answer saved beside them', () => {
    const stale = pointKey('Names the old one');
    setInterviewAttempt('a-1', { text: '', points: [stale] });
    setInterviewAttempt('a-2', { text: 'Mine', points: [stale] });
    render(<Page />);
    expect(status('a-2')).toBe('Saved in this browser.');
    expect(row('a-2')).toHaveAttribute('data-attempted');
    fireEvent.click(boxes('a-1')[0]);
    expect(attempts()['a-1'].points).toEqual([boxes('a-1')[0].getAttribute('data-rubric-point')]);
    expect(status('a-1')).toBe('Saved in this browser.');
    expect(row('a-1')).toHaveAttribute('data-attempted');
  });
});
