// =============================================================
// Lab: Build a register model (M7)
// File: work/reg_env_pkg.sv  (starter: you write this in steps 3, 4, 5 and 7)
//
// work/m7_support.svh holds the base sequence and the access log;
// work/m7_tests.svh holds the tests. Both are complete.
// =============================================================
`include "uvm_macros.svh"

package reg_env_pkg;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;
  import apb_agent_pkg::*;
  import reg_model_pkg::*;
  `include "m7_support.svh"

  class apb_reg_adapter extends uvm_reg_adapter;
    `uvm_object_utils(apb_reg_adapter)

    function new(string name = "apb_reg_adapter");
      super.new(name);
      // TODO step 3: set supports_byte_enable and provides_responses to match
      // this APB port and apb_driver.
    endfunction

    virtual function uvm_sequence_item reg2bus(const ref uvm_reg_bus_op rw);
      apb_item it = apb_item::type_id::create("it");
      // TODO step 3: fill in the request from rw.
      return it;
    endfunction

    virtual function void bus2reg(uvm_sequence_item bus_item,
                                  ref uvm_reg_bus_op rw);
      // TODO step 3: cast bus_item to apb_item, then fill in rw.kind, rw.addr,
      // rw.data and rw.status. PSLVERR must become UVM_NOT_OK.
      rw.status = UVM_NOT_OK;
    endfunction
  endclass

  class m7_env extends uvm_env;
    `uvm_component_utils(m7_env)
    apb_agent                     agt;
    m7_reg_block                  regs;
    apb_reg_adapter               adapter;
    uvm_reg_predictor #(apb_item) predictor;
    access_log                    seen;

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      agt  = apb_agent::type_id::create("agt", this);
      seen = access_log::type_id::create("seen", this);
      regs = m7_reg_block::type_id::create("regs");
      regs.configure(null, "");
      regs.build();
      // TODO step 3: create the adapter with the factory.
      // TODO step 4: create the predictor with the factory.
      // TODO step 7: keep every built-in register sequence away from HOLE.
    endfunction

    virtual function void connect_phase(uvm_phase phase);
      super.connect_phase(phase);
      agt.ap.connect(seen.analysis_export);
      // TODO step 3: give default_map the agent's sequencer and the adapter,
      // and leave auto prediction off.
      // TODO step 4: give the predictor its map and its adapter, and connect
      // it to the agent's analysis port.
    endfunction
  endclass

  // Step 4: a CTRL write that the mirror must follow, then set() and update().
  class ctrl_seq extends m7_base_seq;
    `uvm_object_utils(ctrl_seq)

    function new(string name = "ctrl_seq");
      super.new(name);
    endfunction

    virtual task body();
      // TODO step 4
    endtask
  endclass

  // Step 5: raise the events, write 0, write 1, and check every step.
  class w1c_seq extends m7_base_seq;
    `uvm_object_utils(w1c_seq)

    function new(string name = "w1c_seq");
      super.new(name);
    endfunction

    virtual task body();
      // TODO step 5
    endtask
  endclass

  `include "m7_tests.svh"
endpackage
