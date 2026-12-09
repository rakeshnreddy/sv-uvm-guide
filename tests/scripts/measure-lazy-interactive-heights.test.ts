import { spawnSync } from "node:child_process";
import path from "node:path";
import { describe, expect, it } from "vitest";

const script = path.resolve(__dirname, "../../scripts/measure-lazy-interactive-heights.cjs");

describe("measure-lazy-interactive-heights --lessons", () => {
  it("exits 2 before any browser run when a lesson path has no file, naming it and the expected form", () => {
    const run = spawnSync(process.execPath, [
      script,
      "--lessons",
      "F2A_Core_Data_Types/index,T1_Foundational/F1A_The_Cost_of_Bugs/index",
      "--base",
      "http://127.0.0.1:9",
    ], { encoding: "utf8", timeout: 30000 });
    expect(run.status).toBe(2);
    expect(run.stdout).not.toMatch(/measuring/);
    expect(run.stderr).toContain("--lessons F2A_Core_Data_Types/index");
    expect(run.stderr).not.toContain("--lessons T1_Foundational/F1A_The_Cost_of_Bugs/index");
    expect(run.stderr).toMatch(/expected form: .*T1_Foundational\/F2A_Core_Data_Types\/index/);
  });
});
