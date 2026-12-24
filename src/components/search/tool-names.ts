/**
 * Simulators, solvers, waveform viewers and testbench libraries that engineers
 * search for by name: one lowercase word each. No imports, because two readers share it:
 * - scripts/generate-search-index.mjs records which lesson sections mention them;
 * - the search field never "corrects" one to a word that only looks like it
 *   ("modelsim" is not "models").
 * A name may stand here even when no lesson mentions it.
 */
export const TOOL_NAMES: readonly string[] = [
  "cocotb",
  "dsim",
  "gtkwave",
  "icarus",
  "incisive",
  "iverilog",
  "jaspergold",
  "modelsim",
  "ncsim",
  "pyuvm",
  "pyvsc",
  "questa",
  "questasim",
  "riviera",
  "surfer",
  "svunit",
  "symbiyosys",
  "vcs",
  "verdi",
  "verible",
  "verilator",
  "vivado",
  "vsim",
  "xcelium",
  "xrun",
  "xsim",
  "yosys",
  "z3",
];

/** "EDA Playground" is two words, so the index keeps it as one identifier; a search joins typed words the same way. */
export const EDA_PLAYGROUND_TERM = "eda_playground";
