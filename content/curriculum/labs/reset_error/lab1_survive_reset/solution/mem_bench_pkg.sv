// =============================================================
// Lab: Survive a reset, account for an error
// File: solution/mem_bench_pkg.sv  (reference solution)
// =============================================================
`include "uvm_macros.svh"

package mem_bench_pkg;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;
  import mem_base_pkg::*;

  // Declares uvm_analysis_imp_rst, whose write() calls write_rst() on its owner.
  `uvm_analysis_imp_decl(_rst)

  // Step 2: the driver.
  class mem_drv extends uvm_driver #(mem_item);
    `uvm_component_utils(mem_drv)

    virtual mem_if vif;                  // set by mem_agent
    int unsigned   n_released;           // items given back because of a reset

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual task run_phase(uvm_phase phase);
      vif.drv_cb.valid <= 1'b0;
      wait_reset_released();             // the power-on reset
      forever begin
        seq_item_port.get_next_item(req);
        // An item that arrived during reset is held, not lost: it was never driven.
        if (vif.drv_cb.rst_n !== 1'b1) wait_reset_released();
        vif.drv_cb.valid <= 1'b1;
        vif.drv_cb.we    <= req.we;
        vif.drv_cb.addr  <= req.addr;
        vif.drv_cb.wdata <= req.wdata;
        vif.drv_cb.par   <= req.par;
        @(vif.drv_cb);                   // the accept edge
        vif.drv_cb.valid <= 1'b0;        // overridden if another item follows
        if (vif.drv_cb.rst_n !== 1'b1) begin  // reset won: not accepted
          release_item("reset at its accept edge");
          wait_reset_released();         // ask for no new item until then
        end else begin
          seq_item_port.item_done();
        end
      end
    endtask

    // Wait for the first edge at which drv_cb samples rst_n as 1.
    task wait_reset_released();
      do @(vif.drv_cb); while (vif.drv_cb.rst_n !== 1'b1);
    endtask

    // Give the item back, count it in n_released and say so in the log.
    function void release_item(string why);
      n_released++;
      `uvm_info("DRV_RESET", $sformatf("released %s: %s", req.request(), why), UVM_LOW)
      seq_item_port.item_done();
    endfunction
  endclass

  // Step 3: the monitor.
  class mem_mon extends uvm_monitor;
    `uvm_component_utils(mem_mon)

    virtual mem_if vif;                      // set by mem_agent
    uvm_analysis_port #(mem_item)  ap;       // one new item per completed transfer
    uvm_analysis_port #(mem_rst_e) rst_ap;   // reset asserted, reset released
    mem_item pending;                        // accepted last edge; response not yet seen

    function new(string name, uvm_component parent);
      super.new(name, parent);
      ap     = new("ap", this);
      rst_ap = new("rst_ap", this);
    endfunction

    virtual task run_phase(uvm_phase phase);
      bit in_reset = 1;                      // the power-on reset is on at time 0
      forever begin
        @(vif.mon_cb);
        if (vif.mon_cb.rst_n !== 1'b1) begin
          if (!in_reset) begin               // the first edge of a new reset
            in_reset = 1;
            if (pending != null)
              `uvm_info("MON_RESET", {"reset asserted: discarded ", pending.request(),
                                      " (no response yet)"}, UVM_LOW)
            else
              `uvm_info("MON_RESET", "reset asserted", UVM_LOW)
            rst_ap.write(MEM_RST_ASSERTED);  // subscribers flush in this call
          end
          pending = null;                    // a partial transfer is not a transfer
          continue;
        end
        if (in_reset) begin
          in_reset = 0;
          rst_ap.write(MEM_RST_RELEASED);
        end
        // The request accepted at the previous edge has its response now.
        if (pending != null) begin
          pending.rdata = vif.mon_cb.rdata;
          pending.err   = vif.mon_cb.err;
          ap.write(pending);
          pending = null;
        end
        if (vif.mon_cb.valid === 1'b1) begin
          mem_item t = mem_item::type_id::create("t");
          t.we    = vif.mon_cb.we;
          t.addr  = vif.mon_cb.addr;
          t.wdata = vif.mon_cb.wdata;
          t.par   = vif.mon_cb.par;
          // Protocol check: every request carries even parity. Leave it on.
          if (t.par != t.good_par())
            `uvm_error("MEM_PARITY", $sformatf("bad parity on %s: par=%b, expected %b",
                                               t.request(), t.par, t.good_par()))
          pending = t;
        end
      end
    endtask

    // A request still waiting for its response means the run ended an edge early.
    virtual function void check_phase(uvm_phase phase);
      super.check_phase(phase);
      if (pending != null)
        `uvm_error("MON_INFLIGHT", {pending.request(), " never got its response"})
    endfunction
  endclass

  // Step 4: the scoreboard.
  class mem_sb extends uvm_scoreboard;
    `uvm_component_utils(mem_sb)

    uvm_analysis_export  #(mem_item)          item_export;  // completed transfers
    uvm_analysis_imp_rst #(mem_rst_e, mem_sb) rst_imp;      // reset events
    uvm_tlm_analysis_fifo #(mem_item)         item_fifo;

    bit [7:0]    model [16];             // what each address holds, per the specification
    int unsigned n_match, n_mismatch;
    int unsigned n_resets;               // resets seen
    int unsigned n_err_expected;         // requests with bad parity
    int unsigned n_err_seen;             // responses with err = 1

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      item_export = new("item_export", this);
      rst_imp     = new("rst_imp", this);
      item_fifo   = new("item_fifo", this);
    endfunction

    virtual function void connect_phase(uvm_phase phase);
      super.connect_phase(phase);
      item_export.connect(item_fifo.analysis_export);
    endfunction

    virtual task run_phase(uvm_phase phase);
      mem_item t;
      forever begin
        item_fifo.get(t);
        check_item(t);
      end
    endtask

    // Called by the monitor, through rst_ap, inside the edge that saw the reset.
    virtual function void write_rst(mem_rst_e e);
      mem_item t;
      if (e != MEM_RST_ASSERTED) return;
      while (item_fifo.try_get(t)) check_item(t);  // completed before reset: still real
      foreach (model[i]) model[i] = 8'h00;         // then forget what reset destroyed
      n_resets++;
      `uvm_info("SCB_RESET", "reset: model cleared to 00", UVM_LOW)
    endfunction

    function void check_item(mem_item t);
      bit exp_err = (t.par != t.good_par());       // bad parity must be rejected
      if (exp_err) n_err_expected++;
      if (t.err === 1'b1) n_err_seen++;
      if (t.err !== exp_err) begin
        n_mismatch++;
        `uvm_error("SCB_ERR_RSP", $sformatf("%s par=%b: err=%b, expected err=%b",
                                            t.convert2string(), t.par, t.err, exp_err))
      end
      if (exp_err) return;                         // a rejected request changes nothing
      if (t.we) begin
        model[t.addr] = t.wdata;
      end else if (t.rdata !== model[t.addr]) begin
        n_mismatch++;
        `uvm_error("SCB_MISMATCH", $sformatf("%s, expected rdata=%h",
                                             t.convert2string(), model[t.addr]))
      end else begin
        n_match++;
      end
    endfunction

    virtual function void check_phase(uvm_phase phase);
      super.check_phase(phase);
      `uvm_info("SCB_SUMMARY", $sformatf("matches=%0d mismatches=%0d resets=%0d",
                                         n_match, n_mismatch, n_resets), UVM_LOW)
    endfunction
  endclass

  // Step 5: the catcher. The test adds it to the monitor and to nothing else.
  class mem_err_catcher extends uvm_report_catcher;
    `uvm_object_utils(mem_err_catcher)

    int unsigned expected;               // how many errors the test injects
    int unsigned n_demoted;              // how many reports this catcher demoted

    function new(string name = "mem_err_catcher");
      super.new(name);
    endfunction

    virtual function action_e catch();
      if (get_severity() != UVM_ERROR || get_id() != "MEM_PARITY")
        return THROW;                    // not ours: pass it on untouched
      if (n_demoted >= expected)
        return THROW;                    // more than the test injected: a real failure
      n_demoted++;
      set_severity(UVM_INFO);            // printed, but not counted as an error
      set_message($sformatf("[expected %0d of %0d] %s", n_demoted, expected, get_message()));
      return THROW;
    endfunction
  endclass

  // Step 6: what the DUT must look like after a reset. The virtual sequence
  // starts it after the injected errors and before the next write pass.
  class after_reset_seq extends mem_wr_rd_seq;
    `uvm_object_utils(after_reset_seq)

    function new(string name = "after_reset_seq");
      super.new(name);
    endfunction

    virtual task body();
      for (int a = 0; a < 16; a++) send(1'b0, 4'(a), 8'h00);
    endtask
  endclass
endpackage
