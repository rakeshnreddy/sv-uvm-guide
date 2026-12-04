// =============================================================
// Lab: Mini UVM FIFO Environment Capstone
// File: passive_testbench.sv (step 5 starter)
//
// The second bench: your fifo_agent and fifo_scoreboard from
// testbench.sv, unchanged, with the agent set to UVM_PASSIVE. An RTL
// block, not the driver, now drives the FIFO. This file includes
// testbench.sv, so compile only this file, and choose tb_passive_top as
// the top module (tb_top, the active bench's top, is compiled too).
// Complete the TODOs; README.md, step 5, lists the expected log
// signatures.
// =============================================================

`include "testbench.sv"

// -------------------------------------------------------------
// RTL stand-in for the block that will drive the FIFO in a larger
// design (complete). After reset it pushes 8'hC0, 8'hC1, 8'hC2 and
// 8'hC3 on four edges in a row, pops them on the next four edges, then
// stays idle. Do not edit.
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
// Passive environment. Reuse fifo_agent and fifo_scoreboard from
// testbench.sv: do not copy or change them.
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
    // TODO: create the agent ("agent") and the scoreboard ("scoreboard")
    // through the factory. No coverage subscriber in this bench.
  endfunction

  virtual function void connect_phase(uvm_phase phase);
    super.connect_phase(phase);
    // TODO: connect agent.ap to scoreboard.observed_export.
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
    // TODO: set "is_active" to UVM_PASSIVE for "env.agent" with
    // uvm_config_db#(uvm_active_passive_enum)::set. This is the only
    // setting that changes from the active bench.
    // TODO: get the virtual interface into vif (tb_passive_top sets it for
    // uvm_test_top); `uvm_fatal("NO_VIF", ...) if it is missing.
    env = fifo_passive_env::type_id::create("env", this);
    uvm_root::get().set_timeout(100us);   // a hang ends with PH_TIMEOUT
  endfunction

  virtual function void end_of_elaboration_phase(uvm_phase phase);
    super.end_of_elaboration_phase(phase);
    // TODO: print the topology with uvm_root::get().print_topology().
    // TODO: `uvm_error("NOT_PASSIVE", ...) if env.agent.driver or
    // env.agent.sequencer is not null.
  endfunction

  virtual task run_phase(uvm_phase phase);
    // TODO: start no sequence: a passive agent has no sequencer. Raise an
    // objection, wait for the first edge at which vif.monitor_cb samples
    // push or pop as 1, then for the first edge at which both are 0, and
    // drop the objection.
  endtask
endclass

// -------------------------------------------------------------
// Top module of the passive bench (complete).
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
