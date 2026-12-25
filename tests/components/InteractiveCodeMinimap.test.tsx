import React from "react";
import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const seen = vi.hoisted(() => ({ options: undefined as { minimap?: { enabled?: boolean }; wordWrap?: string } | undefined }));

// Capture the options InteractiveCode hands the editor; Monaco itself is not needed here.
vi.mock("@/components/ui/CodeEditor", () => ({
  CodeEditor: ({ options }: { options?: typeof seen.options }) => {
    seen.options = options;
    return <pre data-testid="editor" />;
  },
}));

import { InteractiveCode, MINIMAP_MIN_WIDTH } from "@/components/ui/InteractiveCode";

describe("InteractiveCode minimap", () => {
  let width = 0;
  let resize: (() => void) | undefined;
  const disconnect = vi.fn();

  beforeEach(() => {
    vi.spyOn(Element.prototype, "clientWidth", "get").mockImplementation(() => width);
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          resize = callback;
        }
        observe() {}
        unobserve() {}
        disconnect = disconnect;
      },
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    disconnect.mockClear();
    seen.options = undefined;
    resize = undefined;
  });

  const renderAt = (px: number) => {
    width = px;
    return render(<InteractiveCode code="module a; endmodule" fileName="a.sv" />);
  };

  it.each([
    [322, false],
    [MINIMAP_MIN_WIDTH - 1, false],
    [MINIMAP_MIN_WIDTH, true],
    [764, true],
  ])("in a %i px editor the minimap is on: %s", (px, enabled) => {
    renderAt(px);
    expect(seen.options?.minimap).toEqual({ enabled });
    expect(seen.options?.wordWrap).toBe("on");
  });

  it("follows the editor's width, and stops watching on unmount", () => {
    const { unmount } = renderAt(764);
    const resizeTo = (px: number) => {
      width = px;
      act(() => resize?.());
    };
    resizeTo(322);
    expect(seen.options?.minimap).toEqual({ enabled: false });
    resizeTo(764);
    expect(seen.options?.minimap).toEqual({ enabled: true });
    unmount();
    expect(disconnect).toHaveBeenCalled();
  });

  it("keeps the minimap where no width can be measured", () => {
    vi.stubGlobal("ResizeObserver", undefined);
    renderAt(0);
    expect(seen.options?.minimap).toEqual({ enabled: true });
  });
});
