import React, { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";

const OPTIONS: PredictionOption[] = [
  { id: "a", label: "Option A", correct: true, feedback: "A is right because of the rule." },
  { id: "b", label: "Option B", correct: false, feedback: "B misreads the rule." },
];

/** The feedback block is the live region that replaces the two buttons. */
const feedback = () => document.querySelector<HTMLElement>('[aria-live="polite"]');

describe("PredictionPrompt keyboard focus after a reveal", () => {
  it("moves focus to the feedback when the learner locks in a prediction", () => {
    render(<PredictionPrompt question="Which one?" options={OPTIONS} />);
    fireEvent.click(screen.getByLabelText("Option B"));
    const lock = screen.getByRole("button", { name: "Lock in prediction" });
    lock.focus();
    fireEvent.click(lock);
    expect(screen.queryByRole("button", { name: "Lock in prediction" })).toBeNull();
    expect(feedback()).not.toBeNull();
    expect(document.activeElement).toBe(feedback());
    expect(document.activeElement).not.toBe(document.body);
  });

  it("moves focus to the feedback when the learner reveals without predicting", () => {
    render(<PredictionPrompt question="Which one?" options={OPTIONS} />);
    const reveal = screen.getByRole("button", { name: "Reveal without predicting" });
    reveal.focus();
    fireEvent.click(reveal);
    expect(document.activeElement).toBe(feedback());
  });

  it("does not take focus on first render or when a new scenario resets the prompt", () => {
    function Harness() {
      const [key, setKey] = useState("one");
      return (
        <>
          <button type="button" onClick={() => setKey("two")}>
            Next scenario
          </button>
          <PredictionPrompt question="Which one?" options={OPTIONS} resetKey={key} />
        </>
      );
    }
    render(<Harness />);
    expect(document.activeElement).toBe(document.body);
    const next = screen.getByRole("button", { name: "Next scenario" });
    next.focus();
    fireEvent.click(next);
    expect(document.activeElement).toBe(next);
    expect(screen.getByRole("button", { name: "Reveal without predicting" })).toBeTruthy();
  });

  it("leaves focus where the revealed content put it", () => {
    function Next() {
      const ref = React.useRef<HTMLButtonElement>(null);
      React.useEffect(() => ref.current?.focus(), []);
      return (
        <button type="button" ref={ref}>
          Next step
        </button>
      );
    }
    render(
      <PredictionPrompt question="Which one?" options={OPTIONS}>
        <Next />
      </PredictionPrompt>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Reveal without predicting" }));
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Next step" }));
  });

  it("does not move focus when a revealed prompt is reset", () => {
    function Harness() {
      const [key, setKey] = useState("one");
      return (
        <>
          <button type="button" onClick={() => setKey("two")}>
            Next scenario
          </button>
          <PredictionPrompt question="Which one?" options={OPTIONS} resetKey={key} />
        </>
      );
    }
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Reveal without predicting" }));
    expect(document.activeElement).toBe(feedback());
    const next = screen.getByRole("button", { name: "Next scenario" });
    next.focus();
    fireEvent.click(next);
    expect(document.activeElement).toBe(next);
    expect(feedback()).toBeNull();
  });

  it("keeps the feedback words and the live region unchanged", () => {
    render(<PredictionPrompt question="Which one?" options={OPTIONS} />);
    fireEvent.click(screen.getByLabelText("Option B"));
    fireEvent.click(screen.getByRole("button", { name: "Lock in prediction" }));
    const region = feedback();
    expect(region?.getAttribute("aria-live")).toBe("polite");
    expect(region?.textContent).toContain("Not quite. B misreads the rule.");
    expect(region?.textContent).toContain("Why the answer holds: A is right because of the rule.");
  });
});
