// =============================================================
// Lab: Build a register model (M7)
// File: work/m7_tests.svh  (complete: do not edit)
//
// `include`d at the end of reg_env_pkg.
//   m7_test             the built-in reset sequence, then ctrl_seq, then w1c_seq
//   m7_no_predict_test  mutant 3: the same run with a predictor that predicts nothing
//   m7_decode_test      step 7: a register at an address the DUT does not decode
// =============================================================
class m7_test extends uvm_test;
  `uvm_component_utils(m7_test)
  m7_env         env;
  virtual evt_if evt_vif;

  function new(string name, uvm_component parent);
    super.new(name, parent);
  endfunction

  virtual function void build_phase(uvm_phase phase);
    super.build_phase(phase);
    if (!uvm_config_db #(virtual evt_if)::get(this, "", "evt_vif", evt_vif))
      `uvm_fatal("NO_VIF", "no evt_if for the test")
    env = m7_env::type_id::create("env", this);
    uvm_top.set_timeout(100us);
  endfunction

  // Names what is missing from the model, so that an unfinished model stops
  // here and not at a null handle.
  function int unsigned missing(uvm_reg rg, string name);
    uvm_reg_field fields[$];
    if (rg == null) begin
      `uvm_error("NO_MODEL", {"m7_reg_block has no ", name, " register"})
      return 1;
    end
    rg.get_fields(fields);
    if (fields.size() == 0) begin
      `uvm_error("NO_MODEL", {name, " has no fields"})
      return 1;
    end
    if (env.regs.default_map == null || !rg.is_in_map(env.regs.default_map)) begin
      `uvm_error("NO_MODEL", {name, " is not in default_map"})
      return 1;
    end
    return 0;
  endfunction

  virtual function int unsigned model_gaps();
    return missing(env.regs.CTRL, "CTRL") + missing(env.regs.STATUS, "STATUS")
         + missing(env.regs.INT_STATUS, "INT_STATUS") + missing(env.regs.EVT_COUNT, "EVT_COUNT");
  endfunction

  virtual function void end_of_elaboration_phase(uvm_phase phase);
    super.end_of_elaboration_phase(phase);
    if (model_gaps() != 0)
      `uvm_fatal("NO_MODEL", "the register model is not complete")
    else if (!env.regs.is_locked())
      `uvm_fatal("NO_MODEL", "the register model is not locked")
    else if (env.regs.default_map.get_sequencer() == null || env.regs.default_map.get_adapter() == null)
      `uvm_fatal("NO_SEQUENCER", "default_map has no sequencer or no adapter")
  endfunction

  task run_seq(m7_base_seq seq);
    `uvm_info("TEST", {"Running ", seq.get_type_name()}, UVM_LOW)
    seq.regs    = env.regs;
    seq.evt_vif = evt_vif;
    seq.start(null);          // the map supplies the sequencer for each bus item
  endtask

  virtual task run_phase(uvm_phase phase);
    uvm_reg_hw_reset_seq rst;
    ctrl_seq             c;
    w1c_seq              w;
    phase.raise_objection(this);
    rst = uvm_reg_hw_reset_seq::type_id::create("rst");
    rst.model = env.regs;
    `uvm_info("TEST", "Running uvm_reg_hw_reset_seq", UVM_LOW)
    rst.start(null);
    c = ctrl_seq::type_id::create("c");
    run_seq(c);
    w = w1c_seq::type_id::create("w");
    run_seq(w);
    phase.drop_objection(this);
  endtask

  virtual function void report_phase(uvm_phase phase);
    uvm_report_server srv = uvm_report_server::get_server();
    int errors = srv.get_severity_count(UVM_ERROR) + srv.get_severity_count(UVM_FATAL);
    super.report_phase(phase);
    if (errors == 0) `uvm_info("RESULT", "TEST PASSED", UVM_NONE)
    else             `uvm_info("RESULT", $sformatf("TEST FAILED: %0d errors", errors), UVM_NONE)
  endfunction
endclass

// Mutant 3. This predictor takes every item from the monitor and predicts
// nothing, which is what a missing connect() to bus_in gives.
class deaf_predictor extends uvm_reg_predictor #(apb_item);
  `uvm_component_utils(deaf_predictor)

  function new(string name, uvm_component parent);
    super.new(name, parent);
  endfunction

  virtual function void write(apb_item tr);
  endfunction
endclass

class m7_no_predict_test extends m7_test;
  `uvm_component_utils(m7_no_predict_test)

  function new(string name, uvm_component parent);
    super.new(name, parent);
  endfunction

  virtual function void build_phase(uvm_phase phase);
    uvm_reg_predictor #(apb_item)::type_id::set_type_override(deaf_predictor::get_type());
    super.build_phase(phase);
  endfunction
endclass

// Step 7. HOLE is in the model, but the DUT answers its address with PSLVERR.
class m7_decode_test extends m7_test;
  `uvm_component_utils(m7_decode_test)

  function new(string name, uvm_component parent);
    super.new(name, parent);
  endfunction

  virtual function int unsigned model_gaps();
    return super.model_gaps() + missing(env.regs.HOLE, "HOLE");
  endfunction

  function void expect_not_ok(uvm_status_e status, string what);
    if (status == UVM_NOT_OK)
      `uvm_info("DECODE", {what, " returned UVM_NOT_OK, as expected"}, UVM_LOW)
    else
      `uvm_error("DECODE", $sformatf("%s returned %s, expected UVM_NOT_OK", what, status.name()))
  endfunction

  virtual task run_phase(uvm_phase phase);
    uvm_status_e   status;
    uvm_reg_data_t value;
    phase.raise_objection(this);
    env.seen.require_all = 0;
    env.regs.HOLE.write(status, 'h1234);
    expect_not_ok(status, "HOLE.write");
    env.regs.HOLE.read(status, value);
    expect_not_ok(status, "HOLE.read");
    phase.drop_objection(this);
  endtask
endclass
