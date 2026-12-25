/**
 * The commands, example files and captured output of /practice/setup.
 *
 * Rules for editing:
 * - An install command comes from the tool's own documentation (SETUP_DOCS).
 *   Where one differs from it, the page says how.
 * - `output` is copied from a real run of the files here with
 *   SETUP_TESTED.verilator. After any change to a file or a command, run it
 *   again and copy the new output. Cut lines are named on the page.
 */

/** What the runs on the page were made with. */
export const SETUP_TESTED = {
  date: '24 December 2026',
  platform: 'macOS on an Apple silicon Mac',
  verilator: '5.052',
  uvmCore: '2020.3.1',
} as const;

/** What the one run with a solver was made with; the rest as in SETUP_TESTED. */
export const SETUP_TESTED_SOLVER = {
  date: '25 December 2026',
  platform: 'Linux on x86-64',
  solver: 'Z3 5.5.0',
} as const;

/** Official pages behind each step. */
export const SETUP_DOCS = {
  homebrew: 'https://docs.brew.sh/Installation',
  brewVerilator: 'https://formulae.brew.sh/formula/verilator',
  brewZ3: 'https://formulae.brew.sh/formula/z3',
  verilatorInstall: 'https://verilator.org/guide/latest/install.html',
  verilatorEnvironment: 'https://verilator.org/guide/latest/environment.html',
  verilatorLanguages: 'https://verilator.org/guide/latest/languages.html',
  verilatorOptions: 'https://verilator.org/guide/latest/exe_verilator.html',
  ubuntuPackages: 'https://packages.ubuntu.com/',
  ubuntuVerilator: 'https://launchpad.net/ubuntu/+source/verilator',
  wsl: 'https://learn.microsoft.com/en-us/windows/wsl/install',
  uvmCore: 'https://github.com/accellera-official/uvm-core/tree/2020.3.1',
  playground: 'https://www.edaplayground.com/',
  playgroundLogin: 'https://eda-playground.readthedocs.io/en/latest/login.html',
  playgroundTutorial: 'https://eda-playground.readthedocs.io/en/latest/tutorial.html',
} as const;

export const INSTALL_MACOS = `brew install verilator z3
verilator --version`;

export const INSTALL_WSL = 'wsl --install';

/** The "Git Quick Install" of the Verilator guide, fixed to the tested release, plus its z3 line.
 * Its zlib line also names zlibc and liblz4. packages.ubuntu.com had neither for 24.04 or 26.04
 * on SETUP_TESTED.date, so they are left out. */
export const INSTALL_LINUX = `sudo apt-get install git help2man perl python3 make autoconf g++ flex bison ccache
sudo apt-get install libgoogle-perftools-dev libjemalloc-dev numactl perl-doc
sudo apt-get install libfl2      # Ubuntu only (ignore if gives error)
sudo apt-get install libfl-dev   # Ubuntu only (ignore if gives error)
sudo apt-get install zlib1g zlib1g-dev liblz4-dev   # Ubuntu only (ignore if gives error)
sudo apt-get install z3          # solver for randomize()

git clone https://github.com/verilator/verilator
cd verilator
git checkout v5.052
unset VERILATOR_ROOT
autoconf
./configure
make -j \`nproc\`
sudo make install
verilator --version`;

export const COUNTER_SV = `module counter (
  input  logic       clk,
  input  logic       rst_n,
  input  logic       en,
  output logic [3:0] count
);
  timeunit 1ns; timeprecision 1ps;

  always_ff @(posedge clk) begin
    if (!rst_n)  count <= '0;
    else if (en) count <= count + 4'd1;
  end
endmodule`;

export const COUNTER_TB_SV = `module tb;
  timeunit 1ns; timeprecision 1ps;

  bit         clk, rst_n, en;  // bit variables start at 0
  logic [3:0] count;

  counter dut (.clk, .rst_n, .en, .count);

  always #5 clk = ~clk;

  initial begin
    repeat (2) @(negedge clk);
    rst_n = 1;
    en    = 1;
    repeat (5) @(negedge clk);
    en    = 0;
    if (count == 4'd5) $display("[%0t] PASS: count = %0d", $time, count);
    else               $error("count = %0d, expected 5", count);
    $finish;
  end
endmodule`;

export const COUNTER_RUN = `verilator --binary -j 0 -Wall --top-module tb counter.sv tb.sv
./obj_dir/Vtb`;

/** From `./obj_dir/Vtb`; the three lines of run statistics after it are cut. */
export const COUNTER_OUTPUT = `[70000] PASS: count = 5
- tb.sv:19: Verilog $finish`;

/** The same bench after `4'd1` in counter.sv became `4'd2`. */
export const COUNTER_BUG_OUTPUT = `[70000] %Error: tb.sv:18: Assertion failed in tb: count = 10, expected 5
%Error: tb.sv:18: Verilog $stop
Aborting...`;

export const RAND_TB_SV = `module rand_tb;
  class packet;
    rand bit [7:0] len;
    constraint short_c { len inside {[1:16]}; }
  endclass

  initial begin
    packet p;
    p = new();
    if (p.randomize() == 1) $display("PASS: len = %0d is legal", p.len);
    else                    $error("randomize() failed");
    $finish;
  end
endmodule`;

export const RAND_RUN = `verilator --binary -j 0 rand_tb.sv
./obj_dir/Vrand_tb`;

/** Made with SETUP_TESTED_SOLVER; the simulation report after $finish is cut. */
export const RAND_OUTPUT = `PASS: len = 16 is legal
- rand_tb.sv:12: Verilog $finish`;

/** From a machine with no z3; the end of the run ($stop) is cut. */
export const RAND_NO_SOLVER_OUTPUT = `VlRProcess::open: execvp(z3): No such file or directory
%Warning: Subprocess command \`z3 --in' failed: exit status 127
%Warning: Unable to communicate with SAT solver, please check its installation or specify a different one in VERILATOR_SOLVER environment variable.
 ... Tried: $ z3 --in

[0] %Error: rand_tb.sv:11: Assertion failed in rand_tb.unnamedblk1: randomize() failed`;

export const UVM_GET = `git clone --depth 1 --branch 2020.3.1 https://github.com/accellera-official/uvm-core.git
export UVM_HOME="$PWD/uvm-core"`;

export const HELLO_UVM_SV = `module hello_uvm;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;
  \`include "uvm_macros.svh"

  class hello_test extends uvm_test;
    \`uvm_component_utils(hello_test)

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    task run_phase(uvm_phase phase);
      phase.raise_objection(this);
      #10;
      \`uvm_info("HELLO", "UVM is running", UVM_LOW)
      phase.drop_objection(this);
    endtask
  endclass

  initial run_test("hello_test");
endmodule`;

export const UVM_RUN = `verilator --binary -j 4 -Wno-fatal -Wno-lint -Wno-style \\
  --timescale 1ns/1ps +define+UVM_NO_DPI -I$UVM_HOME/src \\
  $UVM_HOME/src/uvm_pkg.sv hello_uvm.sv --top-module hello_uvm
./obj_dir/Vhello_uvm`;

/** The lines to look for in the UVM run; the release notes, library notices and id counts are cut. */
export const UVM_OUTPUT = `UVM_INFO @ 0: reporter [RNTST] Running test hello_test...
UVM_INFO hello_uvm.sv(16) @ 10000: uvm_test_top [HELLO] UVM is running
** Report counts by severity
UVM_INFO :    4
UVM_WARNING :    2
UVM_ERROR :    0
UVM_FATAL :    0`;

/** The "UVM / OVM" menu of the EDA Playground page on SETUP_TESTED.date. */
export const PLAYGROUND_UVM_VERSIONS = ['UVM 1.1d', 'UVM 1.2', 'UVM IEEE 1800.2-2017'] as const;
export const PLAYGROUND_VERILATOR = 'v5.044';
