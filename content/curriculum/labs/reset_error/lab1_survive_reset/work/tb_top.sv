// =============================================================
// Lab: Survive a reset, account for an error
// File: work/tb_top.sv  (complete: do not edit)
// =============================================================
module tb_top;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;
  import mem_test_pkg::*;

  logic clk = 1'b0;
  always #5 clk = ~clk;                 // rising edges at 5, 15, 25 ns ...

  rst_if  rst_if0 (.clk(clk));
  mem_if  mem_if0 (.clk(clk), .rst_n(rst_if0.rst_n));
  mem_dut dut (
    .clk(clk), .rst_n(rst_if0.rst_n),
    .valid(mem_if0.valid), .we(mem_if0.we), .addr(mem_if0.addr),
    .wdata(mem_if0.wdata), .par(mem_if0.par),
    .rdata(mem_if0.rdata), .err(mem_if0.err));

  // Power-on reset: sampled 0 at 5 and 15 ns, and 1 from 25 ns.
  initial begin
    repeat (2) @(posedge clk);
    rst_if0.por_n <= 1'b1;
  end

  initial begin
    uvm_config_db #(virtual mem_if)::set(null, "uvm_test_top.env.agt", "vif", mem_if0);
    uvm_config_db #(virtual rst_if)::set(null, "uvm_test_top", "rst_vif", rst_if0);
    run_test("mem_reset_err_test");
  end
endmodule
