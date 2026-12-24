// =============================================================
// Lab: Build a register model (M7)
// File: work/reg_model_pkg.sv  (starter: you write this in steps 2 and 7)
//
// The class shells, the field handles and the register handles are
// declared. Keep their names: the test and the sequences use them.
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
      // TODO step 2: create and configure the three fields. The arguments of
      // uvm_reg_field::configure() are: parent, size, lsb position, access,
      // volatile, reset value, has_reset, is_rand, individually_accessible.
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
      // TODO step 2: create and configure the two fields. Which one can the
      // hardware change with no bus access?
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
      // TODO step 2: create and configure the two fields.
    endfunction
  endclass

  class evt_count_reg extends uvm_reg;
    `uvm_object_utils(evt_count_reg)
    uvm_reg_field COUNT;

    function new(string name = "evt_count_reg");
      super.new(name, 32, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      // TODO step 2: create and configure the field.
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
      // TODO step 7: one 32-bit read-write field, reset value 0.
    endfunction
  endclass

  class m7_reg_block extends uvm_reg_block;
    `uvm_object_utils(m7_reg_block)
    rand ctrl_reg  CTRL;
    status_reg     STATUS;
    int_status_reg INT_STATUS;
    evt_count_reg  EVT_COUNT;
    rand hole_reg  HOLE;        // step 7: leave it null until then

    function new(string name = "m7_reg_block");
      super.new(name, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      // TODO step 2: create, configure and build each register; create
      // default_map (base 0, 4 bytes wide, little endian); add each register
      // at its offset; lock the model.
      // TODO step 7: add HOLE at offset 'h10.
    endfunction
  endclass
endpackage
