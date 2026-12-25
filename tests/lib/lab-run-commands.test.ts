import { describe, expect, it } from "vitest";

import { getLabById } from "@/lib/lab-registry";
import { buildLabCommands } from "@/lib/lab-run-command.mjs";
import { getLabRunInfo, type LabRunInfo } from "@/lib/lab-run-commands";
import { missingLines } from "../../scripts/run-lab-commands.mjs";

function tested(labId: string): Extract<LabRunInfo, { kind: "tested" }> {
  const info = getLabRunInfo(getLabById(labId)!);
  if (info?.kind !== "tested") throw new Error(`${labId} has no tested command`);
  return info;
}

describe("buildLabCommands", () => {
  it("builds a plain SystemVerilog command", () => {
    expect(buildLabCommands({ name: "starter", files: ["a.sv", "tb.sv"] }, { top: "tb", uvm: false })).toEqual({
      build: "verilator --binary -j 4 -Wno-fatal \\\n  a.sv tb.sv --top-module tb",
      run: "./obj_dir/Vtb",
    });
  });

  it("adds the UVM library before the lab's files, and the unit's defines, folders and arguments", () => {
    expect(buildLabCommands(
      { name: "starter", files: ["tb.sv"], defines: ["BUG=1"], includeDirs: ["work"] },
      { top: "tb", uvm: true, flags: ["--trace"], args: ["+X=1"] },
    )).toEqual({
      build: [
        "verilator --binary -j 4 -Wno-fatal -Wno-lint -Wno-style --timescale 1ns/1ps +define+UVM_NO_DPI --trace +define+BUG=1 -Iwork \\",
        "  -I$UVM_HOME/src $UVM_HOME/src/uvm_pkg.sv \\",
        "  tb.sv --top-module tb",
      ].join("\n"),
      run: "./obj_dir/Vtb +X=1",
    });
  });
});

describe("getLabRunInfo", () => {
  it("takes the files from the lab's compile unit", () => {
    const { starter, solution } = tested("common-1");
    expect(starter.build).toContain("work/pkt_pkg.sv work/pkt_decoder.sv work/tb_top.sv --top-module tb_top");
    expect(solution?.build).toContain("solution/pkt_pkg.sv work/pkt_decoder.sv solution/tb_top.sv");
  });

  it("gives a reason, and no command, for a lab that has no tested one", () => {
    for (const labId of ["ahb-checker-lab", "coverage-advanced-1", "formal-harness", "pss-portable-intent", "soc-strategy-capstone"]) {
      expect(getLabRunInfo(getLabById(labId)!), labId).toMatchObject({ kind: "none" });
    }
  });

  it("names the solver and machine of a lab that was run apart from the others", () => {
    const { testedWith } = tested("randomization-advanced-1");
    expect(testedWith).toMatchObject({ solver: "Z3 5.5.0", platform: "Linux on x86-64", verilator: "5.052" });
    expect(tested("common-1").testedWith.solver).toBeUndefined();
  });

  it("returns null for a lab nobody wrote an entry for", () => {
    expect(getLabRunInfo({ id: "no-such-lab", assetLocation: "content/curriculum/labs/none" })).toBeNull();
  });
});

describe("missingLines", () => {
  const log = "UVM_INFO a.sv(3) @ 10: [CHK] PASS\nUVM_ERROR :    0\n";

  it("finds the expected lines in order, inside longer lines, whatever the spacing", () => {
    expect(missingLines(log, ["[CHK] PASS", "UVM_ERROR : 0"])).toEqual([]);
  });

  it("reports a line that is absent or out of order", () => {
    expect(missingLines(log, ["UVM_ERROR : 1"])).toEqual(["UVM_ERROR : 1"]);
    expect(missingLines(log, ["UVM_ERROR : 0", "[CHK] PASS"])).toEqual(["[CHK] PASS"]);
  });
});
