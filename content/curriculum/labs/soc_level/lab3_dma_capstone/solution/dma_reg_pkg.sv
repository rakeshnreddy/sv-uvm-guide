// =============================================================
// Lab: DMA capstone (M8)
// File: solution/dma_reg_pkg.sv  (reference solution, part 2 of 3)
//
// The register model and its APB adapter, built the way M7 builds them.
// =============================================================
`include "uvm_macros.svh"

package dma_reg_pkg;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;
  import dma_agents_pkg::*;

  // SRC and DST: a word address in bits [31:2].
  class addr_reg extends uvm_reg;
    `uvm_object_utils(addr_reg)
    rand uvm_reg_field WADDR;

    function new(string name = "addr_reg");
      super.new(name, 32, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      WADDR = uvm_reg_field::type_id::create("WADDR");
      // parent, size, lsb, access, volatile, reset, has_reset, is_rand, individually_accessible
      WADDR.configure(this, 30, 2, "RW", 0, 30'h0, 1, 1, 0);
    endfunction
  endclass

  class len_reg extends uvm_reg;
    `uvm_object_utils(len_reg)
    rand uvm_reg_field WORDS;

    function new(string name = "len_reg");
      super.new(name, 32, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      WORDS = uvm_reg_field::type_id::create("WORDS");
      WORDS.configure(this, 8, 0, "RW", 0, 8'h0, 1, 1, 0);
    endfunction
  endclass

  class ctrl_reg extends uvm_reg;
    `uvm_object_utils(ctrl_reg)
    uvm_reg_field START, IRQ_EN;

    function new(string name = "ctrl_reg");
      super.new(name, 32, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      START  = uvm_reg_field::type_id::create("START");
      IRQ_EN = uvm_reg_field::type_id::create("IRQ_EN");
      START.configure (this, 1, 0, "WO", 0, 1'b0, 1, 0, 0);  // a command, never stored
      IRQ_EN.configure(this, 1, 1, "RW", 0, 1'b0, 1, 0, 0);
    endfunction
  endclass

  // STATUS and INT_STATUS change when a transfer ends, which the register
  // model cannot know. They are volatile here, and the scoreboard predicts them.
  class status_reg extends uvm_reg;
    `uvm_object_utils(status_reg)
    uvm_reg_field BUSY, DONE, ERROR;

    function new(string name = "status_reg");
      super.new(name, 32, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      BUSY  = uvm_reg_field::type_id::create("BUSY");
      DONE  = uvm_reg_field::type_id::create("DONE");
      ERROR = uvm_reg_field::type_id::create("ERROR");
      BUSY.configure (this, 1, 0, "RO", 1, 1'b0, 1, 0, 0);
      DONE.configure (this, 1, 1, "RO", 1, 1'b0, 1, 0, 0);
      ERROR.configure(this, 1, 2, "RO", 1, 1'b0, 1, 0, 0);
    endfunction
  endclass

  class int_status_reg extends uvm_reg;
    `uvm_object_utils(int_status_reg)
    uvm_reg_field DONE, ERROR;

    function new(string name = "int_status_reg");
      super.new(name, 32, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      DONE  = uvm_reg_field::type_id::create("DONE");
      ERROR = uvm_reg_field::type_id::create("ERROR");
      DONE.configure (this, 1, 0, "W1C", 1, 1'b0, 1, 0, 0);
      ERROR.configure(this, 1, 1, "W1C", 1, 1'b0, 1, 0, 0);
    endfunction
  endclass

  class dma_reg_block extends uvm_reg_block;
    `uvm_object_utils(dma_reg_block)
    rand addr_reg  SRC, DST;
    rand len_reg   LEN;
    ctrl_reg       CTRL;
    status_reg     STATUS;
    int_status_reg INT_STATUS;

    function new(string name = "dma_reg_block");
      super.new(name, UVM_NO_COVERAGE);
    endfunction

    virtual function void build();
      SRC        = addr_reg::type_id::create("SRC");
      DST        = addr_reg::type_id::create("DST");
      LEN        = len_reg::type_id::create("LEN");
      CTRL       = ctrl_reg::type_id::create("CTRL");
      STATUS     = status_reg::type_id::create("STATUS");
      INT_STATUS = int_status_reg::type_id::create("INT_STATUS");
      default_map = create_map("default_map", 'h0, 4, UVM_LITTLE_ENDIAN);
      SRC.configure(this);
      SRC.build();
      default_map.add_reg(SRC, 'h00, "RW");
      DST.configure(this);
      DST.build();
      default_map.add_reg(DST, 'h04, "RW");
      LEN.configure(this);
      LEN.build();
      default_map.add_reg(LEN, 'h08, "RW");
      CTRL.configure(this);
      CTRL.build();
      default_map.add_reg(CTRL, 'h0C, "RW");
      STATUS.configure(this);
      STATUS.build();
      default_map.add_reg(STATUS, 'h10, "RW");
      INT_STATUS.configure(this);
      INT_STATUS.build();
      default_map.add_reg(INT_STATUS, 'h14, "RW");
      lock_model();
    endfunction
  endclass

  class apb_reg_adapter extends uvm_reg_adapter;
    `uvm_object_utils(apb_reg_adapter)

    function new(string name = "apb_reg_adapter");
      super.new(name);
      supports_byte_enable = 0;
      provides_responses   = 0;
    endfunction

    virtual function uvm_sequence_item reg2bus(const ref uvm_reg_bus_op rw);
      apb_item it = apb_item::type_id::create("it");
      it.write = rw.kind == UVM_WRITE;
      it.addr  = rw.addr;
      it.wdata = rw.data;
      return it;
    endfunction

    virtual function void bus2reg(uvm_sequence_item bus_item, ref uvm_reg_bus_op rw);
      apb_item it;
      if (!$cast(it, bus_item)) `uvm_fatal("NOT_APB", "bus2reg: the item is not an apb_item")
      rw.kind   = it.write ? UVM_WRITE : UVM_READ;
      rw.addr   = it.addr;
      rw.data   = it.write ? it.wdata : it.rdata;
      rw.status = (it.slverr || it.aborted) ? UVM_NOT_OK : UVM_IS_OK;
    endfunction
  endclass
endpackage
