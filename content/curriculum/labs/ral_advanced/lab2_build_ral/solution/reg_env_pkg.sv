// =============================================================
// Lab: Build a register model (M7)
// File: solution/reg_env_pkg.sv  (reference solution)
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
      supports_byte_enable = 0;  // this APB port has no PSTRB
      provides_responses   = 0;  // the driver fills in the request item
    endfunction

    virtual function uvm_sequence_item reg2bus(const ref uvm_reg_bus_op rw);
      apb_item it = apb_item::type_id::create("it");
      it.write = (rw.kind == UVM_WRITE);
      it.addr  = rw.addr;
      it.wdata = rw.data;
      return it;
    endfunction

    virtual function void bus2reg(uvm_sequence_item bus_item,
                                  ref uvm_reg_bus_op rw);
      apb_item it;
      if (!$cast(it, bus_item)) begin
        `uvm_fatal("NOT_APB", "bus2reg: the item is not an apb_item")
        return;
      end
      rw.kind = it.write ? UVM_WRITE : UVM_READ;
      rw.addr = it.addr;
      rw.data = it.write ? it.wdata : it.rdata;
      if (it.slverr)
        rw.status = UVM_NOT_OK;
      else if (!it.write && $isunknown(it.rdata))
        rw.status = UVM_HAS_X;
      else
        rw.status = UVM_IS_OK;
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
      adapter   = apb_reg_adapter::type_id::create("adapter");
      predictor = uvm_reg_predictor #(apb_item)::type_id::create("predictor", this);
      // Step 7: keep every built-in register sequence away from HOLE.
      uvm_resource_db #(bit)::set({"REG::", regs.HOLE.get_full_name()},
                                  "NO_REG_TESTS", 1, this);
    endfunction

    virtual function void connect_phase(uvm_phase phase);
      super.connect_phase(phase);
      agt.ap.connect(seen.analysis_export);
      regs.default_map.set_sequencer(agt.sqr, adapter);
      regs.default_map.set_auto_predict(0);  // explicit prediction only
      predictor.map     = regs.default_map;
      predictor.adapter = adapter;
      agt.ap.connect(predictor.bus_in);
    endfunction
  endclass

  // Step 4: a CTRL write that the mirror must follow, then set() and update().
  class ctrl_seq extends m7_base_seq;
    `uvm_object_utils(ctrl_seq)

    function new(string name = "ctrl_seq");
      super.new(name);
    endfunction

    virtual task body();
      uvm_status_e status;
      regs.CTRL.write(status, 'hA3);          // not the reset value 'h50
      check_ok(status, "CTRL.write");
      regs.CTRL.mirror(status, UVM_CHECK);    // read, and compare with the mirror
      check_ok(status, "CTRL.mirror");
      show("after write 'hA3", regs.CTRL);

      regs.CTRL.PRIO.set('h7);                // desired value only: no bus access
      show("after PRIO.set('h7)", regs.CTRL);
      regs.CTRL.update(status);               // desired != mirrored: one write
      check_ok(status, "CTRL.update");
      show("after update()", regs.CTRL);
      regs.CTRL.mirror(status, UVM_CHECK);
      check_ok(status, "CTRL.mirror");
    endtask
  endclass

  // Step 5: raise the events, write 0, write 1, and check every step.
  class w1c_seq extends m7_base_seq;
    `uvm_object_utils(w1c_seq)

    function new(string name = "w1c_seq");
      super.new(name);
    endfunction

    virtual task body();
      uvm_status_e   status;
      uvm_reg_data_t value;

      evt_vif.pulse(2'b11);
      regs.INT_STATUS.read(status, value);        // the read brings the mirror up to date
      check_ok(status, "INT_STATUS.read");
      check_value("INT_STATUS after both events", value, 'h3);

      regs.INT_STATUS.write(status, 'h0);         // writing 0 has no effect
      check_ok(status, "INT_STATUS.write 0");
      regs.INT_STATUS.mirror(status, UVM_CHECK);
      check_ok(status, "INT_STATUS.mirror");

      regs.INT_STATUS.write(status, 'h1);         // clears EVT0 and leaves EVT1
      check_ok(status, "INT_STATUS.write 1");
      regs.INT_STATUS.mirror(status, UVM_CHECK);
      check_ok(status, "INT_STATUS.mirror");

      // The volatile registers: compare the value read with the specification.
      regs.EVT_COUNT.read(status, value);
      check_ok(status, "EVT_COUNT.read");
      check_value("EVT_COUNT after one event cycle", value, 'h1);
      regs.STATUS.read(status, value);
      check_ok(status, "STATUS.read");
      check_value("STATUS while EVT1 is pending", value, 'h21);
    endtask
  endclass

  `include "m7_tests.svh"
endpackage
