// =============================================================
// Lab: DMA capstone (M8)
// File: work/tb_top.sv  (complete: do not edit)
//
// Your bench reaches the pins through three config_db entries, set for
// uvm_test_top and everything below it: "apb_vif", "axi_vif" and "sys_vif".
// =============================================================
module tb_top;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;
  import dma_bench_pkg::*;

  logic clk = 1'b0;
  always #5 clk = ~clk;              // rising edges at 5, 15, 25 ... ns

  sys_if sys (.clk(clk));
  apb_if apb (.clk(clk), .rst_n(sys.rst_n));
  axi_if axi (.clk(clk), .rst_n(sys.rst_n));

  initial #22 sys.por_n = 1'b1;      // the power-on reset ends between two edges

  dma_dut dut (
    .clk(clk), .rst_n(sys.rst_n),
    .psel(apb.psel), .penable(apb.penable), .pwrite(apb.pwrite),
    .paddr(apb.paddr), .pwdata(apb.pwdata), .prdata(apb.prdata),
    .pready(apb.pready), .pslverr(apb.pslverr),
    .arvalid(axi.arvalid), .arready(axi.arready), .araddr(axi.araddr), .arlen(axi.arlen),
    .rvalid(axi.rvalid), .rready(axi.rready), .rdata(axi.rdata), .rresp(axi.rresp), .rlast(axi.rlast),
    .awvalid(axi.awvalid), .awready(axi.awready), .awaddr(axi.awaddr), .awlen(axi.awlen),
    .wvalid(axi.wvalid), .wready(axi.wready), .wdata(axi.wdata), .wstrb(axi.wstrb), .wlast(axi.wlast),
    .bvalid(axi.bvalid), .bready(axi.bready), .bresp(axi.bresp),
    .irq(sys.irq));

  initial begin
    uvm_config_db #(virtual apb_if)::set(null, "uvm_test_top*", "apb_vif", apb);
    uvm_config_db #(virtual axi_if)::set(null, "uvm_test_top*", "axi_vif", axi);
    uvm_config_db #(virtual sys_if)::set(null, "uvm_test_top*", "sys_vif", sys);
    run_test("dma_smoke_test");      // +UVM_TESTNAME=<name> picks another test
  end
endmodule
