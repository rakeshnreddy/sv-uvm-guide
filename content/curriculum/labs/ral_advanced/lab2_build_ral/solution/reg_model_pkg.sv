// =============================================================
// Lab: Build a register model (M7)
// File: solution/reg_model_pkg.sv  (reference solution)
// =============================================================
`include "uvm_macros.svh"

package reg_model_pkg;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;

  class ctrl_reg extends uvm_reg;
    `uvm_object_utils(ctrl_reg)
    rand uvm_reg_field EN;
    rand uvm_reg_field IRQ_EN;
    rand uvm_reg_field PRIO;

    function new(string name = "ctrl_reg");
      super.new(name, 32, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      EN     = uvm_reg_field::type_id::create("EN");
      IRQ_EN = uvm_reg_field::type_id::create("IRQ_EN");
      PRIO   = uvm_reg_field::type_id::create("PRIO");
      // parent, size, lsb, access, volatile, reset, has_reset, is_rand, individually_accessible
      EN.configure    (this, 1, 0, "RW", 0, 1'b0, 1, 1, 0);
      IRQ_EN.configure(this, 1, 1, "RW", 0, 1'b0, 1, 1, 0);
      PRIO.configure  (this, 4, 4, "RW", 0, 4'h5, 1, 1, 0);
    endfunction
  endclass

  class status_reg extends uvm_reg;
    `uvm_object_utils(status_reg)
    uvm_reg_field IRQ;
    uvm_reg_field VER;

    function new(string name = "status_reg");
      super.new(name, 32, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      IRQ = uvm_reg_field::type_id::create("IRQ");
      VER = uvm_reg_field::type_id::create("VER");
      IRQ.configure(this, 1, 0, "RO", 1, 1'b0, 1, 0, 0);  // follows the irq output
      VER.configure(this, 4, 4, "RO", 0, 4'h2, 1, 0, 0);  // a constant: always checked
    endfunction
  endclass

  class int_status_reg extends uvm_reg;
    `uvm_object_utils(int_status_reg)
    uvm_reg_field EVT0;
    uvm_reg_field EVT1;

    function new(string name = "int_status_reg");
      super.new(name, 32, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      EVT0 = uvm_reg_field::type_id::create("EVT0");
      EVT1 = uvm_reg_field::type_id::create("EVT1");
      // Not volatile: hardware sets these bits only on an event the test
      // causes, so the test reads the register before it checks it.
      EVT0.configure(this, 1, 0, "W1C", 0, 1'b0, 1, 0, 0);
      EVT1.configure(this, 1, 1, "W1C", 0, 1'b0, 1, 0, 0);
    endfunction
  endclass

  class evt_count_reg extends uvm_reg;
    `uvm_object_utils(evt_count_reg)
    uvm_reg_field COUNT;

    function new(string name = "evt_count_reg");
      super.new(name, 32, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      COUNT = uvm_reg_field::type_id::create("COUNT");
      COUNT.configure(this, 8, 0, "RO", 1, 8'h00, 1, 0, 0);
    endfunction
  endclass

  // Step 7: a register the DUT does not decode.
  class hole_reg extends uvm_reg;
    `uvm_object_utils(hole_reg)
    rand uvm_reg_field VAL;

    function new(string name = "hole_reg");
      super.new(name, 32, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      VAL = uvm_reg_field::type_id::create("VAL");
      VAL.configure(this, 32, 0, "RW", 0, 32'h0, 1, 1, 0);
    endfunction
  endclass

  class m7_reg_block extends uvm_reg_block;
    `uvm_object_utils(m7_reg_block)
    rand ctrl_reg  CTRL;
    status_reg     STATUS;
    int_status_reg INT_STATUS;
    evt_count_reg  EVT_COUNT;
    rand hole_reg  HOLE;        // step 7

    function new(string name = "m7_reg_block");
      super.new(name, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      CTRL = ctrl_reg::type_id::create("CTRL");
      CTRL.configure(this);
      CTRL.build();
      STATUS = status_reg::type_id::create("STATUS");
      STATUS.configure(this);
      STATUS.build();
      INT_STATUS = int_status_reg::type_id::create("INT_STATUS");
      INT_STATUS.configure(this);
      INT_STATUS.build();
      EVT_COUNT = evt_count_reg::type_id::create("EVT_COUNT");
      EVT_COUNT.configure(this);
      EVT_COUNT.build();
      HOLE = hole_reg::type_id::create("HOLE");
      HOLE.configure(this);
      HOLE.build();

      default_map = create_map("default_map", 'h0, 4, UVM_LITTLE_ENDIAN);
      default_map.add_reg(CTRL,       'h00, "RW");
      default_map.add_reg(STATUS,     'h04, "RW");  // its RO fields make it read-only
      default_map.add_reg(INT_STATUS, 'h08, "RW");
      default_map.add_reg(EVT_COUNT,  'h0C, "RW");
      default_map.add_reg(HOLE,       'h10, "RW");
      lock_model();
    endfunction
  endclass
endpackage
