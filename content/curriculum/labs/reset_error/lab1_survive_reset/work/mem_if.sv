// =============================================================
// Lab: Survive a reset, account for an error
// File: work/mem_if.sv  (complete: do not edit)
// =============================================================
interface mem_if (input logic clk, input logic rst_n);
  timeunit 1ns; timeprecision 1ps;

  logic       valid, we, par;
  logic [3:0] addr;
  logic [7:0] wdata;
  logic [7:0] rdata;              // driven by the DUT
  logic       err;                // driven by the DUT

  // Inputs are sampled with #1step: the value the DUT's flip-flops use at the
  // same edge. Drives land just after the edge.
  clocking drv_cb @(posedge clk);
    default input #1step output #0;
    output valid, we, addr, wdata, par;
    input  rst_n;
  endclocking

  clocking mon_cb @(posedge clk);
    default input #1step;
    input valid, we, addr, wdata, par, rdata, err, rst_n;
  endclocking
endinterface

// The reset has two sources: the power-on reset, driven by tb_top, and the
// reset the virtual sequence asks for through cb. Either one resets the DUT.
interface rst_if (input logic clk);
  timeunit 1ns; timeprecision 1ps;

  logic por_n  = 1'b0;            // power-on reset, active low
  logic test_n = 1'b1;            // mid-test reset, active low
  wire  rst_n  = por_n && test_n;

  clocking cb @(posedge clk);
    default output #0;
    output test_n;
  endclocking
endinterface
