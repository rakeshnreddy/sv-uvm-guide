// =============================================================
// Lab: Survive a reset, account for an error
// File: work/mem_test_pkg.sv  (complete: do not edit)
//
//   mem_reset_err_test  traffic, a reset in the middle of it, two injected
//                       errors, then a full pass. This is the test to pass.
//   mem_broad_test      step 7: the same run with a catcher that is too broad
//
//   +RST_EDGE=n         drive the reset at the n-th clock edge (default 24)
// =============================================================
`include "uvm_macros.svh"

package mem_test_pkg;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;
  import mem_base_pkg::*;
  import mem_bench_pkg::*;

  class mem_agent extends uvm_agent;
    `uvm_component_utils(mem_agent)
    virtual mem_if vif;
    mem_sqr        sqr;
    mem_drv        drv;
    mem_mon        mon;

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      if (!uvm_config_db #(virtual mem_if)::get(this, "", "vif", vif))
        `uvm_fatal("NO_VIF", {"no mem_if for ", get_full_name()})
      sqr = mem_sqr::type_id::create("sqr", this);
      drv = mem_drv::type_id::create("drv", this);
      mon = mem_mon::type_id::create("mon", this);
      drv.vif = vif;
      mon.vif = vif;
    endfunction

    virtual function void connect_phase(uvm_phase phase);
      super.connect_phase(phase);
      drv.seq_item_port.connect(sqr.seq_item_export);
    endfunction
  endclass

  // A second pair of eyes on the pins. It applies the reset rule of the
  // specification by itself, so the test can compare your components with it.
  class bus_log extends uvm_subscriber #(mem_item);
    `uvm_component_utils(bus_log)
    virtual mem_if vif;
    int unsigned n_completed;    // transfers the pins completed
    int unsigned n_published;    // transfers your monitor published
    int unsigned n_resets;       // resets after the power-on reset
    int unsigned n_refused;      // requests on the bus at a reset's first edge
    int unsigned n_aborted;      // accepted requests whose response edge saw reset

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void write(mem_item t);
      n_published++;
    endfunction

    virtual task run_phase(uvm_phase phase);
      bit in_reset = 1, accepted = 0;
      forever begin
        @(vif.mon_cb);
        if (vif.mon_cb.rst_n !== 1'b1) begin
          if (!in_reset) begin
            n_resets++;
            if (accepted) n_aborted++;
            if (vif.mon_cb.valid === 1'b1) n_refused++;
          end else if (vif.mon_cb.valid === 1'b1) begin
            `uvm_error("BUS_IN_RESET", "a request is on the bus while reset is on: the DUT ignores it")
          end
          in_reset = 1;
          accepted = 0;
        end else begin
          in_reset = 0;
          if (accepted) n_completed++;
          accepted = (vif.mon_cb.valid === 1'b1);
        end
      end
    endtask
  endclass

  class mem_env extends uvm_env;
    `uvm_component_utils(mem_env)
    mem_agent agt;
    mem_sb    sb;
    bus_log   pins;

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      agt  = mem_agent::type_id::create("agt", this);
      sb   = mem_sb::type_id::create("sb", this);
      pins = bus_log::type_id::create("pins", this);
    endfunction

    virtual function void connect_phase(uvm_phase phase);
      super.connect_phase(phase);
      agt.mon.ap.connect(sb.item_export);
      agt.mon.rst_ap.connect(sb.rst_imp);
      agt.mon.ap.connect(pins.analysis_export);
      pins.vif = agt.vif;
    endfunction
  endclass

  // Runs on no sequencer: start(null). The test sets sqr and rst_vif.
  class mem_reset_err_vseq extends uvm_sequence #(uvm_sequence_item);
    `uvm_object_utils(mem_reset_err_vseq)
    mem_sqr        sqr;
    virtual rst_if rst_vif;
    int unsigned   rst_edge = 24;

    function new(string name = "mem_reset_err_vseq");
      super.new(name);
    endfunction

    virtual task body();
      mem_wr_rd_seq   traffic = mem_wr_rd_seq::type_id::create("traffic");
      mem_par_err_seq errs    = mem_par_err_seq::type_id::create("errs");
      after_reset_seq after   = after_reset_seq::type_id::create("after");
      mem_wr_rd_seq   again   = mem_wr_rd_seq::type_id::create("again");

      // 1. Traffic, cut by a reset in the middle of a transfer.
      fork
        traffic.start(sqr, this);
      join_none
      repeat (rst_edge) @(rst_vif.cb);
      rst_vif.cb.test_n <= 1'b0;         // rst_n is sampled 0 from the next edge
      repeat (2) @(rst_vif.cb);          // the driver gives its item back at the first
      traffic.kill();                    // the old scenario ends here

      // 2. New sequence objects. They start while reset is still on: holding
      //    the first item until the release is the driver's job.
      fork
        begin
          @(rst_vif.cb);
          rst_vif.cb.test_n <= 1'b1;     // three edges in reset
        end
      join_none
      errs.start(sqr, this);             // two injected errors
      after.start(sqr, this);            // yours, step 6
      again.start(sqr, this);            // a full write and read pass
    endtask
  endclass

  class mem_reset_err_test extends uvm_test;
    `uvm_component_utils(mem_reset_err_test)
    mem_env         env;
    virtual rst_if  rst_vif;
    mem_err_catcher catcher;

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      if (!uvm_config_db #(virtual rst_if)::get(this, "", "rst_vif", rst_vif))
        `uvm_fatal("NO_VIF", "no rst_if for the test")
      env = mem_env::type_id::create("env", this);
      uvm_root::get().set_timeout(100us);
    endfunction

    // The catcher goes on the one reporter that may raise the expected error.
    virtual function void start_of_simulation_phase(uvm_phase phase);
      super.start_of_simulation_phase(phase);
      catcher = mem_err_catcher::type_id::create("catcher");
      catcher.expected = mem_par_err_seq::N_INJECT;
      uvm_report_cb::add(env.agt.mon, catcher);
    endfunction

    virtual task run_phase(uvm_phase phase);
      mem_reset_err_vseq vseq = mem_reset_err_vseq::type_id::create("vseq");
      vseq.sqr     = env.agt.sqr;
      vseq.rst_vif = rst_vif;
      void'($value$plusargs("RST_EDGE=%d", vseq.rst_edge));
      phase.raise_objection(this);       // spans the reset
      vseq.start(null);
      repeat (2) @(rst_vif.cb);          // the last response reaches the scoreboard
      phase.drop_objection(this);
    endtask

    function void same(string id, string what, int unsigned got, int unsigned pins);
      if (got != pins)
        `uvm_error(id, $sformatf("%s: %0d, but the pins showed %0d", what, got, pins))
    endfunction

    virtual function void check_phase(uvm_phase phase);
      int unsigned planned = mem_par_err_seq::N_INJECT;
      string counts;
      super.check_phase(phase);
      `uvm_info("PINS", $sformatf("resets=%0d refused=%0d aborted=%0d completed=%0d",
                                  env.pins.n_resets, env.pins.n_refused,
                                  env.pins.n_aborted, env.pins.n_completed), UVM_LOW)
      if (env.pins.n_refused == 0 || env.pins.n_aborted == 0)
        `uvm_error("NOT_EXERCISED", "the reset did not hit a transfer: choose another +RST_EDGE")
      same("DRV_COUNT", "items the driver released", env.agt.drv.n_released, env.pins.n_refused);
      same("MON_COUNT", "transfers the monitor published", env.pins.n_published, env.pins.n_completed);
      same("RST_COUNT", "resets the scoreboard saw", env.sb.n_resets, env.pins.n_resets);
      // Expected errors are accounted for, not tolerated: four counts, kept in
      // four places, must agree.
      counts = $sformatf("injected=%0d demoted=%0d predicted=%0d flagged=%0d", planned,
                         catcher.n_demoted, env.sb.n_err_expected, env.sb.n_err_seen);
      if (catcher.n_demoted != planned || env.sb.n_err_expected != planned ||
          env.sb.n_err_seen != planned)
        `uvm_error("ERR_ACCOUNT", counts)
      else
        `uvm_info("ERR_ACCOUNT", counts, UVM_LOW)
    endfunction

    virtual function void report_phase(uvm_phase phase);
      uvm_report_server srv = uvm_report_server::get_server();
      int errors = srv.get_severity_count(UVM_ERROR) + srv.get_severity_count(UVM_FATAL);
      super.report_phase(phase);
      if (errors == 0) `uvm_info("RESULT", "TEST PASSED", UVM_NONE)
      else             `uvm_info("RESULT", $sformatf("TEST FAILED: %0d errors", errors), UVM_NONE)
    endfunction
  endclass

  // Step 7: "the errors are expected, so demote them all".
  class broad_catcher extends mem_err_catcher;
    `uvm_object_utils(broad_catcher)

    function new(string name = "broad_catcher");
      super.new(name);
    endfunction

    virtual function action_e catch();
      if (get_severity() != UVM_ERROR) return THROW;
      n_demoted++;
      set_severity(UVM_INFO);
      return THROW;
    endfunction
  endclass

  class mem_broad_test extends mem_reset_err_test;
    `uvm_component_utils(mem_broad_test)

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void start_of_simulation_phase(uvm_phase phase);
      broad_catcher broad = broad_catcher::type_id::create("broad");
      catcher = broad;
      uvm_report_cb::add(null, catcher);   // every reporter
    endfunction
  endclass
endpackage
