// =============================================================
// Lab: Build a register model (M7)
// File: work/m7_support.svh  (complete: do not edit)
//
// `include`d at the top of reg_env_pkg: the base class of your two
// sequences, and a log of what the APB monitor saw.
// =============================================================

// Your sequences extend this class. The test sets regs and evt_vif.
class m7_base_seq extends uvm_sequence #(uvm_sequence_item);
  `uvm_object_utils(m7_base_seq)
  m7_reg_block   regs;
  virtual evt_if evt_vif;    // evt_vif.pulse(2'b11) raises both events for one edge

  function new(string name = "m7_base_seq");
    super.new(name);
  endfunction

  // A register call never stops the test when it fails: check its status.
  function void check_ok(uvm_status_e status, string what);
    if (status != UVM_IS_OK)
      `uvm_error("STATUS", $sformatf("%s returned %s", what, status.name()))
  endfunction

  // Compare a value that was read with the value the specification gives.
  function void check_value(string what, uvm_reg_data_t got, uvm_reg_data_t expected);
    if (got !== expected)
      `uvm_error("VALUE", $sformatf("%s: read 'h%0h, expected 'h%0h", what, got, expected))
  endfunction

  // Print the two values the model holds for a register.
  function void show(string what, uvm_reg rg);
    `uvm_info("VALUES", $sformatf("%s %s: desired='h%0h mirrored='h%0h",
                                  rg.get_name(), what, rg.get(), rg.get_mirrored_value()),
              UVM_LOW)
  endfunction
endclass

// Records what reached the bus, so that a run which skips a check fails
// instead of passing. It checks the stimulus, not the register values.
class access_log extends uvm_subscriber #(apb_item);
  `uvm_component_utils(access_log)
  bit require_all = 1;       // m7_decode_test clears it
  bit ctrl_changed, ctrl_read_back, int_seen_set, int_wrote_0, int_wrote_1, int_read_last;
  int unsigned transfers;

  function new(string name, uvm_component parent);
    super.new(name, parent);
  endfunction

  virtual function void write(apb_item t);
    transfers++;
    case (t.addr)
      32'h00: if (t.write) ctrl_changed = ctrl_changed || (t.wdata != 32'h50);
              else if (ctrl_changed) ctrl_read_back = 1;
      32'h08: if (t.write) begin
                if (t.wdata[1:0] == 2'b00) int_wrote_0 = int_wrote_0 || int_seen_set;
                else begin
                  int_wrote_1   = int_wrote_1 || int_seen_set;
                  int_read_last = 0;
                end
              end else begin
                if (t.rdata[1:0] != 2'b00) int_seen_set = 1;
                if (int_wrote_1) int_read_last = 1;
              end
      default: ;
    endcase
  endfunction

  function void need(bit happened, string what);
    if (!happened) `uvm_error("NOT_EXERCISED", {"the bus never saw ", what})
  endfunction

  virtual function void check_phase(uvm_phase phase);
    super.check_phase(phase);
    `uvm_info("SEEN", $sformatf("%0d APB transfers", transfers), UVM_LOW)
    if (!require_all) return;
    need(ctrl_changed,   "a CTRL write of a value other than its reset value");
    need(ctrl_read_back, "a CTRL read after that write");
    need(int_seen_set,   "an INT_STATUS read with a bit set");
    need(int_wrote_0,    "a write of 0 to INT_STATUS after that read");
    need(int_wrote_1,    "a write of 1 to an INT_STATUS bit after that read");
    need(int_read_last,  "an INT_STATUS read after the clearing write");
  endfunction
endclass
