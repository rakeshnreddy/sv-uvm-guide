// =============================================================
// Lab: DMA capstone (M8)
// File: solution/dma_agents_pkg.sv  (reference solution, part 1 of 3)
//
// The two agents: an APB agent that drives the registers, and a memory agent
// that answers the DMA. Both survive a reset at any clock edge.
// =============================================================
`include "uvm_macros.svh"

package dma_agents_pkg;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;

  // ------------------------------------------------------------- APB agent
  class apb_item extends uvm_sequence_item;
    `uvm_object_utils(apb_item)
    bit          write;
    bit   [31:0] addr;
    bit   [31:0] wdata;
    logic [31:0] rdata;
    bit          slverr;
    bit          aborted;      // reset cut the transfer: it has no response

    function new(string name = "apb_item");
      super.new(name);
    endfunction

    virtual function string convert2string();
      return $sformatf("%s 'h%2h data='h%8h slverr=%0b", write ? "WR" : "RD",
                       addr, write ? wdata : rdata, slverr);
    endfunction
  endclass

  typedef uvm_sequencer #(apb_item) apb_sequencer;

  class apb_driver extends uvm_driver #(apb_item);
    `uvm_component_utils(apb_driver)
    virtual apb_if vif;

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual task run_phase(uvm_phase phase);
      idle();
      vif.drv_cb.pwrite <= 1'b0;
      vif.drv_cb.paddr  <= '0;
      vif.drv_cb.pwdata <= '0;
      forever begin
        seq_item_port.get_next_item(req);
        req.aborted = 0;
        do @(vif.drv_cb); while (vif.drv_cb.rst_n !== 1'b1);  // hold it until reset ends
        drive(req);
        idle();
        @(vif.drv_cb);         // the monitor has published this transfer by now
        seq_item_port.item_done();
      end
    endtask

    task drive(apb_item it);
      vif.drv_cb.psel   <= 1'b1;                          // SETUP
      vif.drv_cb.pwrite <= it.write;
      vif.drv_cb.paddr  <= it.addr[11:0];
      vif.drv_cb.pwdata <= it.wdata;
      @(vif.drv_cb);
      vif.drv_cb.penable <= 1'b1;                         // ACCESS
      do begin
        if (vif.drv_cb.rst_n !== 1'b1) begin
          it.aborted = 1;
          return;
        end
        @(vif.drv_cb);
      end while (vif.drv_cb.rst_n !== 1'b1 || vif.drv_cb.pready !== 1'b1);
      it.rdata  = vif.drv_cb.prdata;
      it.slverr = vif.drv_cb.pslverr;
    endtask

    task idle();
      vif.drv_cb.psel    <= 1'b0;
      vif.drv_cb.penable <= 1'b0;
    endtask
  endclass

  class apb_monitor extends uvm_monitor;
    `uvm_component_utils(apb_monitor)
    virtual apb_if vif;
    uvm_analysis_port #(apb_item) ap;     // completed transfers only

    function new(string name, uvm_component parent);
      super.new(name, parent);
      ap = new("ap", this);
    endfunction

    virtual task run_phase(uvm_phase phase);
      forever begin
        @(vif.mon_cb);
        if (vif.mon_cb.rst_n === 1'b1 && vif.mon_cb.psel === 1'b1 &&
            vif.mon_cb.penable === 1'b1 && vif.mon_cb.pready === 1'b1) begin
          apb_item t = apb_item::type_id::create("t");
          t.write  = vif.mon_cb.pwrite;
          t.addr   = 32'(vif.mon_cb.paddr);
          t.wdata  = vif.mon_cb.pwdata;
          t.rdata  = vif.mon_cb.prdata;
          t.slverr = vif.mon_cb.pslverr;
          ap.write(t);
        end
      end
    endtask
  endclass

  class apb_agent extends uvm_agent;
    `uvm_component_utils(apb_agent)
    virtual apb_if vif;
    apb_sequencer  sqr;
    apb_driver     drv;
    apb_monitor    mon;

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      if (!uvm_config_db #(virtual apb_if)::get(this, "", "apb_vif", vif))
        `uvm_fatal("NO_VIF", "no apb_vif")
      mon = apb_monitor::type_id::create("mon", this);
      mon.vif = vif;
      if (get_is_active() == UVM_ACTIVE) begin
        sqr = apb_sequencer::type_id::create("sqr", this);
        drv = apb_driver::type_id::create("drv", this);
        drv.vif = vif;
      end
    endfunction

    virtual function void connect_phase(uvm_phase phase);
      super.connect_phase(phase);
      if (get_is_active() == UVM_ACTIVE) drv.seq_item_port.connect(sqr.seq_item_export);
    endfunction
  endclass

  // ---------------------------------------------------------- memory agent
  // The value of a word nobody has written: different for every address, so a
  // read from a wrong address always shows as wrong data.
  function automatic bit [31:0] init_word(bit [29:0] word_addr);
    return {2'b01, word_addr} * 32'h9E37_79B1;
  endfunction

  // One completed burst, as the monitor saw it.
  class axi_burst extends uvm_object;
    `uvm_object_utils(axi_burst)
    bit          write;
    bit   [31:0] addr;
    logic [31:0] data [$];
    bit          bad;          // at least one response was not OKAY

    function new(string name = "axi_burst");
      super.new(name);
    endfunction
  endclass

  // Plays the memory. It is reactive, so it needs no sequencer: the tests set
  // its knobs and read its contents.
  class mem_responder extends uvm_component;
    `uvm_component_utils(mem_responder)
    virtual axi_if vif;

    // Knobs.
    int unsigned slow = 30;            // chance in percent to wait a cycle, per channel
    int          bad_read_burst  = -1; // answer the n-th read burst from now with an error
    int          bad_write_burst = -1; // the same for a write burst; -1 = never
    bit    [1:0] bad_resp = 2'b10;     // SLVERR, or 2'b11 for DECERR

    bit [31:0] mem [bit [29:0]];       // only the words that were written

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    function bit [31:0] peek(bit [29:0] word_addr);
      return mem.exists(word_addr) ? mem[word_addr] : init_word(word_addr);
    endfunction

    function bit go();
      return $urandom_range(99) >= slow;
    endfunction

    // Counts a knob down. Returns 1 for the burst that must fail.
    function bit take(ref int countdown);
      if (countdown < 0) return 0;
      countdown--;
      return countdown < 0;
    endfunction

    virtual task run_phase(uvm_phase phase);
      // What this driver has on the pins now. The DUT sees it at the next edge.
      bit arready, rvalid, awready, wready, bvalid;
      bit r_busy, r_bad, aw_seen, w_seen, w_bad;
      bit [29:0] r_addr, w_addr;
      int unsigned r_left, r_bad_beat;
      bit [31:0] w_data [$];

      forever begin
        @(vif.mem_cb);
        if (vif.mem_cb.rst_n !== 1'b1) begin
          // Drop everything at the first edge inside the reset. An unanswered
          // write burst is lost: it never reaches mem.
          {arready, rvalid, awready, wready, bvalid} = '0;
          {r_busy, aw_seen, w_seen} = '0;
          w_data.delete();
        end else begin
          // Read address, then one beat at a time.
          if (arready && vif.mem_cb.arvalid) begin
            r_busy     = 1;
            r_addr     = vif.mem_cb.araddr[31:2];
            r_left     = vif.mem_cb.arlen + 1;
            r_bad      = take(bad_read_burst);
            r_bad_beat = $urandom_range(r_left, 1);     // one bad beat is enough
          end
          if (rvalid && vif.mem_cb.rready) begin
            rvalid = 0;
            r_addr++;
            r_left--;
            if (r_left == 0) r_busy = 0;
          end
          arready = !r_busy && go();
          if (r_busy && !rvalid && go()) begin
            rvalid = 1;
            vif.mem_cb.rdata <= peek(r_addr);
            vif.mem_cb.rresp <= (r_bad && r_left == r_bad_beat) ? bad_resp : 2'b00;
            vif.mem_cb.rlast <= r_left == 1;
          end

          // Write address and data arrive in either order.
          if (awready && vif.mem_cb.awvalid) begin
            aw_seen = 1;
            w_addr  = vif.mem_cb.awaddr[31:2];
            w_bad   = take(bad_write_burst);
          end
          if (wready && vif.mem_cb.wvalid) begin
            w_data.push_back(vif.mem_cb.wdata);
            if (vif.mem_cb.wlast) w_seen = 1;
          end
          if (bvalid && vif.mem_cb.bready) begin
            // Commit when the response is accepted, the edge at which the
            // monitor publishes the burst. A failed burst writes nothing.
            if (!w_bad) foreach (w_data[i]) mem[w_addr + 30'(i)] = w_data[i];
            {bvalid, aw_seen, w_seen} = '0;
            w_data.delete();
          end
          awready = !aw_seen && go();
          wready  = !w_seen && go();
          if (aw_seen && w_seen && !bvalid && go()) begin
            bvalid = 1;
            vif.mem_cb.bresp <= w_bad ? bad_resp : 2'b00;
          end
        end
        vif.mem_cb.arready <= arready;
        vif.mem_cb.rvalid  <= rvalid;
        vif.mem_cb.awready <= awready;
        vif.mem_cb.wready  <= wready;
        vif.mem_cb.bvalid  <= bvalid;
      end
    endtask
  endclass

  // Collects bursts and checks the protocol rules the specification names.
  class axi_monitor extends uvm_monitor;
    `uvm_component_utils(axi_monitor)
    virtual axi_if vif;
    uvm_analysis_port #(axi_burst) ap;    // completed bursts only

    function new(string name, uvm_component parent);
      super.new(name, parent);
      ap = new("ap", this);
    endfunction

    function void check_shape(string ch, bit [31:0] addr, bit [7:0] len);
      if (addr[1:0] != 0 || len > 7 || 32'(addr[11:0]) + 4 * (32'(len) + 1) > 4096)
        `uvm_error("AXI_SHAPE", $sformatf("%s 'h%8h, %0d beats: unaligned, longer than 8 or across 4 KB",
                                          ch, addr, len + 1))
    endfunction

    // VALID must stay high, with the same payload, until READY.
    function void check_hold(string ch, bit waiting, bit valid, bit same);
      if (waiting && !(valid && same))
        `uvm_error("AXI_HOLD", {ch, " dropped or changed before its handshake"})
    endfunction

    virtual task run_phase(uvm_phase phase);
      axi_burst rd, wr;
      logic [31:0] w_data [$];
      bit w_last, ar_wait, aw_wait, w_wait;
      int unsigned rd_beats, wr_beats;
      logic [39:0] ar_pay, aw_pay;
      logic [36:0] w_pay;

      forever begin
        @(vif.mon_cb);
        if (vif.mon_cb.rst_n !== 1'b1) begin
          if (vif.mon_cb.arvalid || vif.mon_cb.awvalid || vif.mon_cb.wvalid)
            `uvm_error("AXI_RESET", "the DMA drives a VALID high during reset")
          rd = null;
          wr = null;
          w_data.delete();
          {w_last, ar_wait, aw_wait, w_wait} = '0;
          continue;
        end

        check_hold("AR", ar_wait, vif.mon_cb.arvalid, ar_pay === {vif.mon_cb.araddr, vif.mon_cb.arlen});
        check_hold("AW", aw_wait, vif.mon_cb.awvalid, aw_pay === {vif.mon_cb.awaddr, vif.mon_cb.awlen});
        check_hold("W", w_wait, vif.mon_cb.wvalid,
                   w_pay === {vif.mon_cb.wdata, vif.mon_cb.wstrb, vif.mon_cb.wlast});
        ar_wait = vif.mon_cb.arvalid && !vif.mon_cb.arready;
        aw_wait = vif.mon_cb.awvalid && !vif.mon_cb.awready;
        w_wait  = vif.mon_cb.wvalid && !vif.mon_cb.wready;
        ar_pay  = {vif.mon_cb.araddr, vif.mon_cb.arlen};
        aw_pay  = {vif.mon_cb.awaddr, vif.mon_cb.awlen};
        w_pay   = {vif.mon_cb.wdata, vif.mon_cb.wstrb, vif.mon_cb.wlast};

        if (vif.mon_cb.arvalid && vif.mon_cb.arready) begin
          check_shape("AR", vif.mon_cb.araddr, vif.mon_cb.arlen);
          rd       = axi_burst::type_id::create("rd");
          rd.addr  = vif.mon_cb.araddr;
          rd_beats = vif.mon_cb.arlen + 1;
        end
        if (rd != null && vif.mon_cb.rvalid && vif.mon_cb.rready) begin
          rd.data.push_back(vif.mon_cb.rdata);
          if (vif.mon_cb.rresp != 2'b00) rd.bad = 1;
          if (rd.data.size() == rd_beats) begin
            ap.write(rd);
            rd = null;
          end
        end

        if (vif.mon_cb.awvalid && vif.mon_cb.awready) begin
          check_shape("AW", vif.mon_cb.awaddr, vif.mon_cb.awlen);
          wr       = axi_burst::type_id::create("wr");
          wr.write = 1;
          wr.addr  = vif.mon_cb.awaddr;
          wr_beats = vif.mon_cb.awlen + 1;
        end
        if (vif.mon_cb.wvalid && vif.mon_cb.wready) begin
          w_data.push_back(vif.mon_cb.wdata);
          if (vif.mon_cb.wstrb !== 4'hF)
            `uvm_error("AXI_WSTRB", "a word is written with a byte strobe low")
          w_last = vif.mon_cb.wlast;
        end
        if (vif.mon_cb.bvalid && vif.mon_cb.bready) begin
          if (wr == null || !w_last || w_data.size() != wr_beats) begin
            `uvm_error("AXI_WLAST", "the W beats do not match AWLEN and WLAST")
          end else begin
            wr.data = w_data;
            wr.bad  = vif.mon_cb.bresp != 2'b00;
            ap.write(wr);
          end
          wr = null;
          w_last = 0;
          w_data.delete();
        end
      end
    endtask
  endclass

  class mem_agent extends uvm_agent;
    `uvm_component_utils(mem_agent)
    virtual axi_if vif;
    mem_responder  rsp;
    axi_monitor    mon;

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      if (!uvm_config_db #(virtual axi_if)::get(this, "", "axi_vif", vif))
        `uvm_fatal("NO_VIF", "no axi_vif")
      mon = axi_monitor::type_id::create("mon", this);
      mon.vif = vif;
      if (get_is_active() == UVM_ACTIVE) begin
        rsp = mem_responder::type_id::create("rsp", this);
        rsp.vif = vif;
      end
    endfunction
  endclass
endpackage
