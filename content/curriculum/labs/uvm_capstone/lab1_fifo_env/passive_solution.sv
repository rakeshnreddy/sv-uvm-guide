// =============================================================
// Lab: Mini UVM FIFO Environment Capstone
// File: passive_solution.sv (step 5 reference solution)
//
// The second bench: the agent and scoreboard of solution.sv, unchanged,
// with the agent set to UVM_PASSIVE. An RTL block, not the driver, now
// drives the FIFO. This file includes solution.sv, so compile only this
// file, and choose tb_passive_top as the top module (tb_top, the active
// bench's top, is compiled too).
//
// Expected signatures (hand trace against IEEE 1800-2023 clocking
// semantics; confirm on your simulator):
//   topology: uvm_test_top.env.agent holds ap and monitor only, with no
//             sequencer and no driver
//   SCB_SUMMARY matches=4 mismatches=0 pending=0, no NOT_PASSIVE,
//   UVM_ERROR : 0, UVM_FATAL : 0; the run ends at 125 ns
// =============================================================

`include "solution.sv"

// -------------------------------------------------------------
// RTL stand-in for the block that will drive the FIFO in a larger
// design. After reset it pushes 8'hC0, 8'hC1, 8'hC2 and 8'hC3 on four
// edges in a row, pops them on the next four edges, then stays idle.
// -------------------------------------------------------------
module fifo_traffic_gen (
  input  logic       clk,
  input  logic       rst_n,
  output logic       push,
  output logic       pop,
  output logic [7:0] din
);
  logic [3:0] step;                     // 0-3 push, 4-7 pop, 8 idle

  always_ff @(posedge clk or negedge rst_n) begin
    if (!rst_n)            step <= '0;
    else if (step != 4'd8) step <= step + 4'd1;
  end

  assign push = rst_n && (step < 4'd4);
  assign pop  = rst_n && (step >= 4'd4) && (step < 4'd8);
  assign din  = {4'hC, step};
endmodule

// -------------------------------------------------------------
// Passive environment: the same agent class and the same scoreboard
// class as tb_top's bench. No coverage subscriber: this traffic is not
// the capstone's coverage plan, so COV_LOW would fail the run.
// -------------------------------------------------------------
class fifo_passive_env extends uvm_env;
  `uvm_component_utils(fifo_passive_env)

  fifo_agent agent;
  fifo_scoreboard scoreboard;

  function new(string name, uvm_component parent);
    super.new(name, parent);
  endfunction

  virtual function void build_phase(uvm_phase phase);
    super.build_phase(phase);
    agent = fifo_agent::type_id::create("agent", this);
    scoreboard = fifo_scoreboard::type_id::create("scoreboard", this);
  endfunction

  virtual function void connect_phase(uvm_phase phase);
    super.connect_phase(phase);
    agent.ap.connect(scoreboard.observed_export);
  endfunction
endclass

// -------------------------------------------------------------
// Passive test.
// -------------------------------------------------------------
class fifo_passive_test extends uvm_test;
  `uvm_component_utils(fifo_passive_test)

  fifo_passive_env env;
  virtual fifo_if vif;

  function new(string name, uvm_component parent);
    super.new(name, parent);
  endfunction

  virtual function void build_phase(uvm_phase phase);
    super.build_phase(phase);
    // The only setting that changes: the agent is passive. The scope is
    // {this, ".", "env.agent"}, so it must name the agent this test builds
    // (IEEE 1800.2-2020 C.4.2.2.1).
    uvm_config_db#(uvm_active_passive_enum)::set(this, "env.agent", "is_active", UVM_PASSIVE);
    if (!uvm_config_db#(virtual fifo_if)::get(this, "", "vif", vif))
      `uvm_fatal("NO_VIF", "fifo_if not configured for the test: set it in tb_passive_top")
    env = fifo_passive_env::type_id::create("env", this);
    uvm_root::get().set_timeout(100us);   // a hang ends with PH_TIMEOUT
  endfunction

  // Print the tree, then make the rule a check: a passive agent has no
  // driver and no sequencer.
  virtual function void end_of_elaboration_phase(uvm_phase phase);
    super.end_of_elaboration_phase(phase);
    uvm_root::get().print_topology();
    if (env.agent.driver != null || env.agent.sequencer != null)
      `uvm_error("NOT_PASSIVE", "the passive agent built a driver or a sequencer")
  endfunction

  // No sequence to start: there is no sequencer, and the RTL is the
  // stimulus. Object from the first request until the bus is idle again.
  // The last pop is published at its own edge, one edge before the drop.
  virtual task run_phase(uvm_phase phase);
    phase.raise_objection(this, "watching the RTL traffic");
    @(vif.monitor_cb iff (vif.monitor_cb.push || vif.monitor_cb.pop));
    @(vif.monitor_cb iff !(vif.monitor_cb.push || vif.monitor_cb.pop));
    phase.drop_objection(this, "RTL traffic over");
  endtask
endclass

// -------------------------------------------------------------
// Top module of the passive bench.
// -------------------------------------------------------------
module tb_passive_top;
  logic clk;
  logic rst_n;

  fifo_if fifo_vif(clk, rst_n);

  // The RTL stand-in drives push, pop and din (nets in fifo_if) in place
  // of the driver. Nothing in this bench drives through driver_cb.
  fifo_traffic_gen gen (
    .clk(clk),
    .rst_n(rst_n),
    .push(fifo_vif.push),
    .pop(fifo_vif.pop),
    .din(fifo_vif.din)
  );

  packet_fifo dut (
    .clk(clk),
    .rst_n(rst_n),
    .push(fifo_vif.push),
    .pop(fifo_vif.pop),
    .din(fifo_vif.din),
    .dout(fifo_vif.dout),
    .full(fifo_vif.full),
    .empty(fifo_vif.empty),
    .level(fifo_vif.level)
  );

  initial begin
    clk = 1'b0;
    forever #5 clk = ~clk;
  end

  initial begin
    rst_n = 1'b0;
    repeat (4) @(posedge clk);
    rst_n <= 1'b1;                      // nonblocking: no race with the flops
  end

  initial begin
    // The agent's monitor gets the interface exactly as in tb_top. The test
    // gets it too, to see when the RTL traffic is over.
    uvm_config_db#(virtual fifo_if)::set(null, "uvm_test_top.env.agent.*", "vif", fifo_vif);
    uvm_config_db#(virtual fifo_if)::set(null, "uvm_test_top", "vif", fifo_vif);
    run_test("fifo_passive_test");
  end
endmodule
