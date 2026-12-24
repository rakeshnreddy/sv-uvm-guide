// =============================================================
// Lab: DMA capstone (M8)
// File: work/dma_ifs.sv  (complete; you may add assertions)
//
// Three interfaces: the APB port, the AXI memory port, and reset plus irq.
// Every clocking block samples with #1step, the values the DUT's flip-flops
// use at the same edge, and drives just after the edge.
// =============================================================
interface apb_if (input logic clk, input logic rst_n);
  timeunit 1ns; timeprecision 1ps;

  logic        psel, penable, pwrite, pready, pslverr;
  logic [11:0] paddr;
  logic [31:0] pwdata, prdata;

  clocking drv_cb @(posedge clk);
    default input #1step output #0;
    output psel, penable, pwrite, paddr, pwdata;
    input  pready, prdata, pslverr, rst_n;
  endclocking

  clocking mon_cb @(posedge clk);
    default input #1step;
    input psel, penable, pwrite, paddr, pwdata, pready, prdata, pslverr, rst_n;
  endclocking
endinterface

// The AXI4 signals this DMA needs. Signals it would drive to a constant are
// left out: AxSIZE (4 bytes), AxBURST (INCR), and the ID, lock, cache,
// protection, QoS and region signals.
interface axi_if (input logic clk, input logic rst_n);
  timeunit 1ns; timeprecision 1ps;

  logic        arvalid, arready;
  logic [31:0] araddr;
  logic  [7:0] arlen;
  logic        rvalid, rready, rlast;
  logic [31:0] rdata;
  logic  [1:0] rresp;
  logic        awvalid, awready;
  logic [31:0] awaddr;
  logic  [7:0] awlen;
  logic        wvalid, wready, wlast;
  logic [31:0] wdata;
  logic  [3:0] wstrb;
  logic        bvalid, bready;
  logic  [1:0] bresp;

  // For the memory side, the slave your bench plays.
  clocking mem_cb @(posedge clk);
    default input #1step output #0;
    input  arvalid, araddr, arlen, rready, rst_n;
    input  awvalid, awaddr, awlen, wvalid, wdata, wstrb, wlast, bready;
    output arready, rvalid, rdata, rresp, rlast, awready, wready, bvalid, bresp;
  endclocking

  clocking mon_cb @(posedge clk);
    default input #1step;
    input arvalid, arready, araddr, arlen, rvalid, rready, rdata, rresp, rlast;
    input awvalid, awready, awaddr, awlen, wvalid, wready, wdata, wstrb, wlast;
    input bvalid, bready, bresp, rst_n;
  endclocking
endinterface

// Reset has two sources: tb_top drives the power-on reset, and your bench
// drives test_n through cb. Either one resets the DUT.
interface sys_if (input logic clk);
  timeunit 1ns; timeprecision 1ps;

  logic por_n  = 1'b0;
  logic test_n = 1'b1;
  wire  rst_n  = por_n && test_n;
  logic irq;

  clocking cb @(posedge clk);
    default input #1step output #0;
    output test_n;
    input  irq, rst_n;
  endclocking
endinterface
