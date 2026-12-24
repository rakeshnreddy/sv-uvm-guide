/**
 * Builds the Verilator commands of a lab from its compile unit
 * (content/curriculum/labs/compile-units.json) and its run entry
 * (content/curriculum/labs/run-commands.json).
 *
 * Plain JavaScript because two callers share it: the lab page, and
 * scripts/run-lab-commands.mjs, which runs exactly the text the page prints.
 */

/**
 * @typedef {{ name: string, files: string[], defines?: string[], includeDirs?: string[], uvm?: boolean }} CompileUnit
 * @typedef {{ top: string, uvm: boolean, flags?: string[], args?: string[] }} RunSettings
 */

/** The switches of the UVM command on /practice/setup. */
const UVM_SWITCHES = "-Wno-fatal -Wno-lint -Wno-style --timescale 1ns/1ps +define+UVM_NO_DPI";

/**
 * The two commands of one run, typed in the unzipped workspace folder.
 *
 * @param {CompileUnit} unit
 * @param {RunSettings} settings
 * @returns {{ build: string, run: string }}
 */
export function buildLabCommands(unit, settings) {
  const switches = [
    ...(settings.flags ?? []),
    ...(unit.defines ?? []).map((define) => `+define+${define}`),
    ...(unit.includeDirs ?? []).map((directory) => `-I${directory}`),
  ];
  const lines = [
    ["verilator --binary -j 4", settings.uvm ? UVM_SWITCHES : "-Wno-fatal", ...switches].join(" "),
    ...(settings.uvm ? ["-I$UVM_HOME/src $UVM_HOME/src/uvm_pkg.sv"] : []),
    `${unit.files.join(" ")} --top-module ${settings.top}`,
  ];
  return {
    build: lines.join(" \\\n  "),
    run: [`./obj_dir/V${settings.top}`, ...(settings.args ?? [])].join(" "),
  };
}
