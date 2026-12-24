// =============================================================
// Lab: Survive a reset, account for an error
// File: work/mem_base_pkg.sv  (complete: do not edit)
//
// The transaction, the reset event and the supplied sequences.
// =============================================================
`include "uvm_macros.svh"

package mem_base_pkg;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;

  // What the monitor publishes on its reset port.
  typedef enum bit {MEM_RST_ASSERTED, MEM_RST_RELEASED} mem_rst_e;

  class mem_item extends uvm_sequence_item;
    `uvm_object_utils(mem_item)

    bit         we;
    bit   [3:0] addr;
    bit   [7:0] wdata;
    bit         par;              // the parity bit on the bus
    logic [7:0] rdata;            // response, filled in by the monitor
    logic       err;              // response, filled in by the monitor

    function new(string name = "mem_item");
      super.new(name);
    endfunction

    // The parity a correct requester sends: even parity over the request.
    function bit good_par();
      return ^{we, addr, wdata};
    endfunction

    // The request alone, for messages about a transfer with no response.
    function string request();
      if (we) return $sformatf("WRITE addr=%h", addr);
      return $sformatf("READ addr=%h", addr);
    endfunction

    virtual function string convert2string();
      if (we) return $sformatf("%s wdata=%h", request(), wdata);
      return $sformatf("%s rdata=%h", request(), rdata);
    endfunction
  endclass

  typedef uvm_sequencer #(mem_item) mem_sqr;

  // Write every address with its own pattern, then read every one back.
  class mem_wr_rd_seq extends uvm_sequence #(mem_item);
    `uvm_object_utils(mem_wr_rd_seq)

    function new(string name = "mem_wr_rd_seq");
      super.new(name);
    endfunction

    virtual task body();
      for (int a = 0; a < 16; a++) send(1'b1, 4'(a), {4'(a), ~4'(a)});  // 0f, 1e ... f0
      for (int a = 0; a < 16; a++) send(1'b0, 4'(a), 8'h00);
    endtask

    // One request; bad_par = 1 sends it with wrong parity on purpose.
    task send(bit we, bit [3:0] addr, bit [7:0] wdata, bit bad_par = 1'b0);
      mem_item it = mem_item::type_id::create("it");
      start_item(it);
      it.we    = we;
      it.addr  = addr;
      it.wdata = wdata;
      it.par   = it.good_par() ^ bad_par;
      finish_item(it);
    endtask
  endclass

  // Exactly two injected errors, and between them a read that shows whether
  // the rejected write changed anything.
  class mem_par_err_seq extends mem_wr_rd_seq;
    `uvm_object_utils(mem_par_err_seq)

    localparam int unsigned N_INJECT = 2;

    function new(string name = "mem_par_err_seq");
      super.new(name);
    endfunction

    virtual task body();
      send(1'b1, 4'h2, 8'ha5, 1'b1);   // bad parity: the DUT must drop this write
      send(1'b0, 4'h2, 8'h00);         // so address 2 still holds its reset value
      send(1'b0, 4'h3, 8'h00, 1'b1);   // bad parity on a read
    endtask
  endclass
endpackage
