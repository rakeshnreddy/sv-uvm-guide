import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

function checkFocus(nodes: string) {
  fs.mkdirSync("test-results", { recursive: true });
  const dir = fs.mkdtempSync("test-results/check-mdx-");
  const file = path.join(dir, "focus.mdx");
  try {
    fs.writeFileSync(file, [
      "---",
      "title: Test",
      "description: Test focus",
      "---",
      "## Quick Take",
      "",
      `<ArchitectureDiagram title="Trace" caption="Trace" focus="drv" nodes={[${nodes}]} />`,
      "",
      "## Build Your Mental Model",
      "## Make It Work",
      "## Push Further",
      "## Practice & Reinforce",
      "## References & Next Topics",
    ].join("\n"));
    return spawnSync(process.execPath, ["scripts/check-mdx.mjs", file], { encoding: "utf8" });
  } finally {
    fs.rmSync(file, { force: true });
    fs.rmdirSync(dir);
  }
}

describe("check-mdx ArchitectureDiagram focus", () => {
  it("ignores states on other nodes, in nested objects and in labels", () => {
    const result = checkFocus(`{ id: "other", state: "ok" },
      { id: "drv", label: "state: 'error'", metadata: { state: "active" } }`);
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("0 error(s), 0 warning(s)");
  });

  it("warns once for a focal node's own state without failing the lesson", () => {
    const result = checkFocus(`{ "state": 'active', id: "drv" }, { id: "other", state: "ok" }`);
    expect(result.status).toBe(0);
    expect(result.stdout).toContain(
      'warn   <ArchitectureDiagram> focus="drv" names a node in a state ("active") at body line 3; the kit draws the state, not the focal part',
    );
    expect(result.stdout).toContain("0 error(s), 1 warning(s)");
  });

  it("keeps a container focus an error even when the container has a state", () => {
    const result = checkFocus('{ id: "drv", container: true, state: "error" }');
    expect(result.status).toBe(1);
    expect(result.stdout).toContain(
      'ERROR  <ArchitectureDiagram> focus="drv" names a container at body line 3; the focal part is a single part',
    );
    expect(result.stdout).toContain("1 error(s), 0 warning(s)");
  });
});
