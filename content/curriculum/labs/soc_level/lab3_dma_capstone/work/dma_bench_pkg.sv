// =============================================================
// Lab: DMA capstone (M8)
// File: work/dma_bench_pkg.sv  (yours: the whole bench goes here)
//
// There is no bench to repair. This file only makes the project build, and
// its one test fails until you replace it. You may split your bench over more
// packages: add their files to the command, before this one.
//
// What tb_top expects of you: a package named dma_bench_pkg with a test named
// dma_smoke_test. Everything else is your decision.
// =============================================================
`include "uvm_macros.svh"

package dma_bench_pkg;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;

  class dma_smoke_test extends uvm_test;
    `uvm_component_utils(dma_smoke_test)

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void check_phase(uvm_phase phase);
      super.check_phase(phase);
      `uvm_error("NO_BENCH", "nothing drives or checks the DMA yet: write your bench")
    endfunction
  endclass
endpackage
