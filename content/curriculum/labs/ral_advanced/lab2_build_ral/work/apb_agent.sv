// =============================================================
// Lab: Build a register model (M7)
// File: work/apb_agent.sv  (complete: do not edit)
//
// The APB interface, the event interface and the APB agent. The agent
// follows the one in B-APB-1, without PSTRB and PPROT, because this DUT
// has neither signal.
// =============================================================
`include "uvm_macros.svh"

interface apb_if (input logic pclk, input logic presetn);
  timeunit 1ns; timeprecision 1ps;

  logic        psel, penable, pwrite, pready, pslverr;
  logic [31:0] paddr, pwdata, prdata;

  clocking drv_cb @(posedge pclk);
    output psel, penable, pwrite, paddr, pwdata;
    input  pready, prdata, pslverr, presetn;
  endclocking

  clocking mon_cb @(posedge pclk);
    input psel, penable, pwrite, paddr, pwdata;
    input pready, prdata, pslverr, presetn;
  endclocking
endinterface

// The hardware side of the DUT: two event inputs.
interface evt_if (input logic pclk);
  timeunit 1ns; timeprecision 1ps;

  logic [1:0] evt = 2'b00;

  clocking cb @(posedge pclk);
    output evt;
  endclocking

  // Hold `mask` on the event inputs for exactly one rising edge of pclk.
  // The task returns one edge later, when INT_STATUS already shows the event.
  task automatic pulse(input logic [1:0] mask);
    @(cb);
    cb.evt <= mask;
    @(cb);              // the DUT samples the event at this edge
    cb.evt <= 2'b00;
    @(cb);
  endtask
endinterface

package apb_agent_pkg;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;

  class apb_item extends uvm_sequence_item;
    `uvm_object_utils(apb_item)
    // Request: filled in by a sequence, or by your adapter.
    bit          write;       // 1 = write, 0 = read
    bit   [31:0] addr;
    bit   [31:0] wdata;
    // Response: filled in by the driver in this same object, and by the
    // monitor in its own copy.
    logic [31:0] rdata;       // 4-state, so an X on PRDATA stays visible
    bit          slverr;      // PSLVERR at the end of the transfer

    function new(string name = "apb_item");
      super.new(name);
    endfunction

    virtual function string convert2string();
      return $sformatf("%s addr='h%0h data='h%0h slverr=%0b",
                       write ? "WR" : "RD", addr, write ? wdata : rdata, slverr);
    endfunction
  endclass

  typedef uvm_sequencer #(apb_item) apb_sequencer;

  class apb_driver extends uvm_driver #(apb_item);
    `uvm_component_utils(apb_driver)
    virtual apb_if vif;       // set by apb_agent

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual task run_phase(uvm_phase phase);
      vif.drv_cb.psel    <= 1'b0;
      vif.drv_cb.penable <= 1'b0;
      vif.drv_cb.pwrite  <= 1'b0;
      vif.drv_cb.paddr   <= '0;
      vif.drv_cb.pwdata  <= '0;
      forever begin
        seq_item_port.get_next_item(req);
        do @(vif.drv_cb); while (vif.drv_cb.presetn !== 1'b1);
        vif.drv_cb.psel    <= 1'b1;           // SETUP
        vif.drv_cb.penable <= 1'b0;
        vif.drv_cb.pwrite  <= req.write;
        vif.drv_cb.paddr   <= req.addr;
        if (req.write) vif.drv_cb.pwdata <= req.wdata;
        @(vif.drv_cb);
        vif.drv_cb.penable <= 1'b1;           // ACCESS
        do @(vif.drv_cb); while (vif.drv_cb.pready !== 1'b1);
        // Completion edge. The response goes into the request item itself;
        // no separate response item is sent.
        if (!req.write) req.rdata = vif.drv_cb.prdata;
        req.slverr = vif.drv_cb.pslverr;
        vif.drv_cb.psel    <= 1'b0;
        vif.drv_cb.penable <= 1'b0;
        // One idle edge before item_done(): the monitor published this
        // transfer one edge ago, so every prediction is in place when the
        // register call that started the transfer returns.
        @(vif.drv_cb);
        seq_item_port.item_done();
      end
    endtask
  endclass

  class apb_monitor extends uvm_monitor;
    `uvm_component_utils(apb_monitor)
    virtual apb_if vif;                       // set by apb_agent
    uvm_analysis_port #(apb_item) ap;         // one new item per completed transfer

    function new(string name, uvm_component parent);
      super.new(name, parent);
      ap = new("ap", this);
    endfunction

    virtual task run_phase(uvm_phase phase);
      apb_item tr;
      forever begin
        @(vif.mon_cb);
        if (vif.mon_cb.presetn === 1'b1 && vif.mon_cb.psel === 1'b1 &&
            vif.mon_cb.penable === 1'b1 && vif.mon_cb.pready === 1'b1) begin
          tr = apb_item::type_id::create("tr");
          tr.write  = vif.mon_cb.pwrite;
          tr.addr   = vif.mon_cb.paddr;
          tr.wdata  = vif.mon_cb.pwdata;
          tr.rdata  = vif.mon_cb.prdata;
          tr.slverr = vif.mon_cb.pslverr;
          `uvm_info("APB_MON", tr.convert2string(), UVM_HIGH)
          ap.write(tr);
        end
      end
    endtask
  endclass

  class apb_agent extends uvm_agent;
    `uvm_component_utils(apb_agent)
    virtual apb_if                vif;
    apb_sequencer                 sqr;
    apb_driver                    drv;
    apb_monitor                   mon;
    uvm_analysis_port #(apb_item) ap;         // the monitor's items

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      if (!uvm_config_db #(virtual apb_if)::get(this, "", "vif", vif))
        `uvm_fatal("NO_VIF", {"no apb_if for ", get_full_name()})
      ap  = new("ap", this);
      sqr = apb_sequencer::type_id::create("sqr", this);
      drv = apb_driver::type_id::create("drv", this);
      mon = apb_monitor::type_id::create("mon", this);
      drv.vif = vif;
      mon.vif = vif;
    endfunction

    virtual function void connect_phase(uvm_phase phase);
      super.connect_phase(phase);
      drv.seq_item_port.connect(sqr.seq_item_export);
      mon.ap.connect(ap);
    endfunction
  endclass
endpackage
