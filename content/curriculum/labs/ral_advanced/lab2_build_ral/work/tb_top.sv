// =============================================================
// Lab: Build a register model (M7)
// File: work/tb_top.sv  (complete: do not edit)
// =============================================================
module tb_top;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;
  import reg_env_pkg::*;

  logic pclk    = 1'b0;
  logic presetn = 1'b0;
  logic irq;

  always #5 pclk = ~pclk;       // rising edges at 5, 15, 25 ... ns
  initial #22 presetn = 1'b1;   // released between two edges

  apb_if apb (.pclk(pclk), .presetn(presetn));
  evt_if hw  (.pclk(pclk));

  apb_reg_block dut (
    .pclk(pclk), .presetn(presetn),
    .psel(apb.psel), .penable(apb.penable), .pwrite(apb.pwrite),
    .paddr(apb.paddr), .pwdata(apb.pwdata), .prdata(apb.prdata),
    .pready(apb.pready), .pslverr(apb.pslverr),
    .evt(hw.evt), .irq(irq));

  initial begin
    uvm_config_db #(virtual apb_if)::set(null, "uvm_test_top.env.agt", "vif", apb);
    uvm_config_db #(virtual evt_if)::set(null, "uvm_test_top", "evt_vif", hw);
    run_test("m7_test");
  end
endmodule
