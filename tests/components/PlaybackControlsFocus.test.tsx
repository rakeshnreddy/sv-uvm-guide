import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PlaybackControls } from "@/components/visual-system/PlaybackControls";
import { usePlayback } from "@/components/visual-system/usePlayback";

function Harness({ stepCount = 3, withOutside = false }: { stepCount?: number; withOutside?: boolean }) {
  const playback = usePlayback(stepCount);
  return (
    <>
      {withOutside ? <button type="button">Outside control</button> : null}
      <PlaybackControls playback={playback} stepCount={stepCount} />
    </>
  );
}

const playbackGroup = () => screen.getByRole("group", { name: "Step playback controls" });
const resetBtn = () => screen.getByRole("button", { name: "Reset to the initial state" });
const prevBtn = () => screen.getByRole("button", { name: "Previous step" });
const playBtn = () => screen.getByRole("button", { name: /^(Play|Pause)$/ });
const nextBtn = () => screen.getByRole("button", { name: "Next step" });

const scrubber = () => screen.getByRole("slider", { name: "Step scrubber" });

// Focus goes to the scrubber, where a repeated Enter does nothing and the value says where playback stands.
function expectScrubberFocused() {
  const active = document.activeElement;
  expect(active).toBe(scrubber());
  expect(playbackGroup().contains(active)).toBe(true);
}

describe("PlaybackControls keyboard focus when a button becomes disabled", () => {
  it("does not take focus on first render", () => {
    render(<Harness />);
    expect(document.activeElement).toBe(document.body);
  });

  it("moves focus from Next to the scrubber on the last step", () => {
    render(<Harness />);
    const next = nextBtn();
    next.focus();
    fireEvent.click(next);
    expect(next).not.toBeDisabled();
    expect(document.activeElement).toBe(next);

    fireEvent.click(next);
    expect(next).toBeDisabled();
    expectScrubberFocused();
  });

  it("moves focus from Previous to the scrubber on the first step", () => {
    render(<Harness />);
    fireEvent.click(nextBtn());
    fireEvent.click(nextBtn());
    const prev = prevBtn();
    prev.focus();
    fireEvent.click(prev);
    expect(prev).not.toBeDisabled();
    expect(document.activeElement).toBe(prev);

    fireEvent.click(prev);
    expect(prev).toBeDisabled();
    expectScrubberFocused();
  });

  it("moves focus from Reset to Next after a reset", () => {
    render(<Harness />);
    fireEvent.click(nextBtn());
    const reset = resetBtn();
    reset.focus();
    fireEvent.click(reset);
    expect(reset).toBeDisabled();
    expect(document.activeElement).toBe(nextBtn());
  });

  it("moves focus from Play when an autoplay run ends and leaves focus alone on intermediate ticks", () => {
    vi.useFakeTimers();
    try {
      render(<Harness />);
      const play = playBtn();
      play.focus();
      fireEvent.click(play);
      expect(document.activeElement).toBe(play);

      act(() => {
        vi.advanceTimersByTime(1400);
      });
      expect(play).not.toBeDisabled();
      expect(document.activeElement).toBe(play);

      act(() => {
        vi.advanceTimersByTime(1400);
      });
      expect(play).toBeDisabled();
      expectScrubberFocused();
    } finally {
      vi.useRealTimers();
    }
  });

  it("moves focus when ArrowRight, ArrowLeft or Home disables the focused button", () => {
    render(<Harness />);
    const next = nextBtn();
    next.focus();
    fireEvent.keyDown(next, { key: "ArrowRight" });
    expect(document.activeElement).toBe(next);
    fireEvent.keyDown(next, { key: "ArrowRight" });
    expect(next).toBeDisabled();
    expectScrubberFocused();

    const prev = prevBtn();
    prev.focus();
    fireEvent.keyDown(prev, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(prev);
    fireEvent.keyDown(prev, { key: "Home" });
    expect(prev).toBeDisabled();
    expectScrubberFocused();
  });

  it("does not move focus on a step change when focus is not on a control of the group", () => {
    render(<Harness withOutside />);
    const outside = screen.getByRole("button", { name: "Outside control" });
    outside.focus();
    fireEvent.click(nextBtn());
    fireEvent.click(nextBtn());
    expect(nextBtn()).toBeDisabled();
    expect(document.activeElement).toBe(outside);
  });

  it("does not move focus on autoplay ticks or run end after focus leaves the playback buttons", () => {
    vi.useFakeTimers();
    try {
      render(<Harness withOutside />);
      const play = playBtn();
      const outside = screen.getByRole("button", { name: "Outside control" });
      play.focus();
      fireEvent.click(play);
      outside.focus();

      act(() => {
        vi.advanceTimersByTime(1400);
      });
      expect(document.activeElement).toBe(outside);

      act(() => {
        vi.advanceTimersByTime(1400);
      });
      expect(play).toBeDisabled();
      expect(document.activeElement).toBe(outside);
    } finally {
      vi.useRealTimers();
    }
  });
});
