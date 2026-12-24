// =============================================================
// Lab: DMA capstone (M8)
// File: solution/dma_bench_pkg.sv  (reference solution, part 3 of 3)
//
// Scoreboard, coverage, environment, virtual sequences and tests.
//
//   dma_smoke_test       one short copy with an interrupt
//   dma_reg_test         reset values, read-back, unmapped addresses
//   dma_rand_test        directed corners, then random copies
//   dma_reset_test       reset at random points of a copy, and with status bits set
//   dma_error_test       error responses on reads and writes
//   dma_concurrent_test  register writes while a copy runs
//   dma_all_test         all of them in one run, with the coverage gate
// =============================================================
`include "uvm_macros.svh"

package dma_bench_pkg;
  timeunit 1ns; timeprecision 1ps;
  import uvm_pkg::*;
  import dma_agents_pkg::*;
  import dma_reg_pkg::*;

  typedef enum {END_DONE, END_RD_ERR, END_WR_ERR, END_RESET} end_e;
  typedef enum {BUSY_SRC, BUSY_DST, BUSY_LEN, BUSY_START, BUSY_W1C} busy_wr_e;

  // -------------------------------------------------------------- coverage
  // Every goal of the plan is one bin. Verilator 5.052 supports no cross
  // bins, so a crossed goal is a coverpoint over a combined value.
  class dma_cov extends uvm_component;
    `uvm_component_utils(dma_cov)
    int unsigned len, words_before_reset;
    end_e        how;
    bit          src_4k, dst_4k, irq_en;
    busy_wr_e    busy_wr;

    covergroup cg_xfer;
      option.per_instance = 1;
      cp_len: coverpoint len {
        bins zero = {0}; bins one = {1}; bins short_ = {[2:7]}; bins full_burst = {8};
        bins several = {[9:64]}; bins long_ = {[65:254]}; bins max = {255};
      }
      cp_src_4k: coverpoint src_4k { bins inside_page = {0}; bins crosses = {1}; }
      cp_dst_4k: coverpoint dst_4k { bins inside_page = {0}; bins crosses = {1}; }
    endgroup

    covergroup cg_end;
      option.per_instance = 1;
      // how the transfer ended, crossed with IRQ_EN
      cp_end_irq: coverpoint {how == END_WR_ERR, how == END_RD_ERR, irq_en} {
        bins done_quiet = {3'b000}; bins done_irq = {3'b001};
        bins rd_err_quiet = {3'b010}; bins rd_err_irq = {3'b011};
        bins wr_err_quiet = {3'b100}; bins wr_err_irq = {3'b101};
      }
    endgroup

    covergroup cg_reset;
      option.per_instance = 1;
      cp_words: coverpoint words_before_reset {
        bins first_burst = {[0:7]}; bins later = {[8:255]};
      }
    endgroup

    covergroup cg_busy;
      option.per_instance = 1;
      cp_reg: coverpoint busy_wr {
        bins src = {BUSY_SRC}; bins dst = {BUSY_DST}; bins len = {BUSY_LEN};
        bins start = {BUSY_START}; bins w1c = {BUSY_W1C};
      }
    endgroup

    function new(string name, uvm_component parent);
      super.new(name, parent);
      cg_xfer  = new();
      cg_end   = new();
      cg_reset = new();
      cg_busy  = new();
    endfunction

    function real total();
      return (cg_xfer.get_inst_coverage() + cg_end.get_inst_coverage() +
              cg_reset.get_inst_coverage() + cg_busy.get_inst_coverage()) / 4.0;
    endfunction

    virtual function void report_phase(uvm_phase phase);
      super.report_phase(phase);
      `uvm_info("COV", $sformatf("transfer=%0.1f end=%0.1f reset=%0.1f busy=%0.1f total=%0.1f",
                                 cg_xfer.get_inst_coverage(), cg_end.get_inst_coverage(),
                                 cg_reset.get_inst_coverage(), cg_busy.get_inst_coverage(),
                                 total()), UVM_LOW)
    endfunction
  endclass

  // ------------------------------------------------------------ scoreboard
  // The monitors publish at the rising edge. The scoreboard handles what they
  // published at the falling edge after it: the register access first, then the
  // bursts, then a reset. That is the DUT's own order (a register access sees
  // the state from before the edge), and it does not depend on the order in
  // which the simulator ran the two monitors.
  class dma_sb extends uvm_scoreboard;
    `uvm_component_utils(dma_sb)
    uvm_tlm_analysis_fifo #(apb_item)  apb_fifo;
    uvm_tlm_analysis_fifo #(axi_burst) axi_fifo;
    dma_reg_block  regs;          // its predictor supplies SRC, DST, LEN, IRQ_EN
    mem_responder  mem;           // the real contents, for the comparison
    dma_cov        cov;
    virtual sys_if vif;

    typedef struct {
      bit [29:0] src, dst;
      bit [31:0] data [$];
    } chunk_t;

    // The model.
    bit [31:0] ref_mem [bit [29:0]];
    chunk_t    todo [$];          // the bursts this transfer still owes
    bit        writing;           // the read half of todo[0] is done
    bit        busy, done, error, int_done, int_error;
    bit [29:0] dst_base;
    int unsigned len, copied;

    int unsigned n_match, n_mismatch, n_ended, n_cut, n_errors;
    bit          irq_wrong;

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      apb_fifo = new("apb_fifo", this);
      axi_fifo = new("axi_fifo", this);
      if (!uvm_config_db #(virtual sys_if)::get(this, "", "sys_vif", vif))
        `uvm_fatal("NO_VIF", "no sys_vif")
    endfunction

    virtual task run_phase(uvm_phase phase);
      apb_item  a;
      axi_burst b;
      forever begin
        @(negedge vif.clk);
        while (apb_fifo.try_get(a)) check_apb(a);
        while (axi_fifo.try_get(b)) check_burst(b);
        if (!vif.rst_n) model_reset();
        check_irq();
      end
    endtask

    function bit [31:0] ref_word(bit [29:0] wa);
      return ref_mem.exists(wa) ? ref_mem[wa] : init_word(wa);
    endfunction

    function void check_eq(string id, string what, logic [31:0] got, logic [31:0] want);
      if (got === want) n_match++;
      else begin
        n_mismatch++;
        `uvm_error(id, $sformatf("%s: got 'h%8h, expected 'h%8h", what, got, want))
      end
    endfunction

    // SRC, DST, LEN and CTRL reads are checked with mirror() in the sequences.
    function void check_apb(apb_item t);
      bit mapped = t.addr <= 'h14 && t.addr[1:0] == 0;
      if (t.slverr == mapped) `uvm_error("SCB_SLVERR", $sformatf("%s, expected slverr=%0b", t.convert2string(), !mapped))
      if (!mapped) return;
      if (!t.write) begin
        if (t.addr == 'h10) check_eq("SCB_STATUS", "STATUS", t.rdata, {29'h0, error, done, busy});
        if (t.addr == 'h14) check_eq("SCB_INT", "INT_STATUS", t.rdata, {30'h0, int_error, int_done});
        return;
      end
      if (busy) sample_busy_write(t);
      case (t.addr)
        'h0C: if (t.wdata[0] && !busy) predict_copy();
        'h14: begin
          if (t.wdata[0]) int_done  = 0;
          if (t.wdata[1]) int_error = 0;
        end
        default: ;
      endcase
    endfunction

    function void sample_busy_write(apb_item t);
      case (t.addr)
        'h00: cov.busy_wr = BUSY_SRC;
        'h04: cov.busy_wr = BUSY_DST;
        'h08: cov.busy_wr = BUSY_LEN;
        'h0C: if (t.wdata[0]) cov.busy_wr = BUSY_START; else return;
        'h14: if (|(t.wdata[1:0] & {int_error, int_done})) cov.busy_wr = BUSY_W1C; else return;
        default: return;
      endcase
      cov.cg_busy.sample();
    endfunction

    // Predict the whole transfer, burst by burst, from the specification.
    function void predict_copy();
      bit [29:0]   s = regs.SRC.WADDR.get_mirrored_value();
      bit [29:0]   d = regs.DST.WADDR.get_mirrored_value();
      bit [31:0]   written [bit [29:0]];      // what this transfer will have written so far
      int unsigned left;
      len        = regs.LEN.WORDS.get_mirrored_value();
      left       = len;
      dst_base   = d;
      copied     = 0;
      writing    = 0;
      {done, error} = '0;
      busy       = 1;
      cov.len    = len;
      cov.src_4k = len > 0 && (s >> 10) != ((s + len - 1) >> 10);
      cov.dst_4k = len > 0 && (d >> 10) != ((d + len - 1) >> 10);
      cov.cg_xfer.sample();
      while (left > 0) begin
        chunk_t      c;
        int unsigned n = left < 8 ? left : 8;
        if (1024 - s[9:0] < n) n = 1024 - s[9:0];
        if (1024 - d[9:0] < n) n = 1024 - d[9:0];
        c.src = s;
        c.dst = d;
        for (int unsigned i = 0; i < n; i++)
          c.data.push_back(written.exists(s + i) ? written[s + i] : ref_word(s + i));
        for (int unsigned i = 0; i < n; i++) written[d + i] = c.data[i];
        todo.push_back(c);
        s    += n;
        d    += n;
        left -= n;
      end
      if (len == 0) end_copy(END_DONE);
    endfunction

    function void check_burst(axi_burst b);
      bit [29:0] want;
      if (todo.size() == 0) begin
        n_mismatch++;
        `uvm_error("SCB_EXTRA", $sformatf("%s burst at 'h%8h, but no copy needs one",
                                          b.write ? "write" : "read", b.addr))
        return;
      end
      if (b.write != writing) begin
        n_mismatch++;
        `uvm_error("SCB_ORDER", $sformatf("%s burst at 'h%8h out of turn", b.write ? "write" : "read", b.addr))
        return;
      end
      want = b.write ? todo[0].dst : todo[0].src;
      check_eq("SCB_ADDR", b.write ? "write address" : "read address", b.addr, {want, 2'b00});
      check_eq("SCB_BEATS", b.write ? "write beats" : "read beats", b.data.size(), todo[0].data.size());
      // Read data comes from our own memory: a difference is a bench bug, or
      // the result of a wrong address that was reported already.
      if (b.write) foreach (b.data[i])
        if (i < todo[0].data.size())
          check_eq("SCB_DATA", $sformatf("word written to 'h%8h", b.addr + 4 * i), b.data[i], todo[0].data[i]);

      if (b.bad) begin
        end_copy(b.write ? END_WR_ERR : END_RD_ERR);
      end else if (!b.write) begin
        writing = 1;
      end else begin
        foreach (todo[0].data[i]) ref_mem[todo[0].dst + 30'(i)] = todo[0].data[i];
        copied += todo[0].data.size();
        writing = 0;
        void'(todo.pop_front());
        if (todo.size() == 0) end_copy(END_DONE);
      end
    endfunction

    // The transfer is over: update the status bits and compare the memory.
    function void end_copy(end_e how);
      busy = 0;
      n_ended++;
      if (how == END_DONE) {done, int_done} = '1;
      else begin
        {error, int_error} = '1;
        n_errors++;
      end
      cov.how    = how;
      cov.irq_en = regs.CTRL.IRQ_EN.get_mirrored_value();
      cov.cg_end.sample();
      todo.delete();
      writing = 0;
      for (int unsigned i = 0; i < len; i++)
        check_eq("SCB_MEM", $sformatf("memory at 'h%8h after the copy", {dst_base + 30'(i), 2'b00}),
               mem.peek(dst_base + 30'(i)), ref_word(dst_base + 30'(i)));
    endfunction

    // Called at every falling edge inside a reset; only the first one finds
    // anything to forget. The register model is reset by the sequence.
    function void model_reset();
      if (busy) begin
        n_cut++;
        cov.words_before_reset = copied;
        cov.cg_reset.sample();
        `uvm_info("SCB_RESET", $sformatf("reset cut a copy of %0d words after %0d", len, copied), UVM_MEDIUM)
      end
      {busy, done, error, int_done, int_error, writing} = '0;
      todo.delete();
    endfunction

    // The pin must equal the prediction in every cycle. One report per episode.
    function void check_irq();
      bit want = (int_done || int_error) && regs.CTRL.IRQ_EN.get_mirrored_value() != 0;
      if (vif.irq === want) irq_wrong = 0;
      else begin
        if (!irq_wrong) begin
          n_mismatch++;
          `uvm_error("SCB_IRQ", $sformatf("irq=%b, expected %b", vif.irq, want))
        end
        irq_wrong = 1;
      end
    endfunction

    virtual function void check_phase(uvm_phase phase);
      super.check_phase(phase);
      if (busy) `uvm_error("SCB_OPEN", $sformatf("the run ended with a copy open: %0d of %0d words", copied, len))
      // Nothing outside the copied ranges may have changed.
      foreach (mem.mem[wa])
        if (mem.mem[wa] !== ref_word(wa))
          check_eq("SCB_STRAY", $sformatf("memory at 'h%8h at the end", {wa, 2'b00}), mem.mem[wa], ref_word(wa));
      `uvm_info("SCB_SUMMARY", $sformatf("matches=%0d mismatches=%0d transfers=%0d errors=%0d cut=%0d",
                                         n_match, n_mismatch, n_ended, n_errors, n_cut), UVM_LOW)
    endfunction
  endclass

  // ----------------------------------------------------------- environment
  class dma_env extends uvm_env;
    `uvm_component_utils(dma_env)
    apb_agent                     apb;
    mem_agent                     mem;
    dma_reg_block                 regs;
    apb_reg_adapter               adapter;
    uvm_reg_predictor #(apb_item) predictor;
    dma_cov                       cov;
    dma_sb                        sb;
    virtual sys_if                vif;

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      if (!uvm_config_db #(virtual sys_if)::get(this, "", "sys_vif", vif))
        `uvm_fatal("NO_VIF", "no sys_vif")
      apb = apb_agent::type_id::create("apb", this);
      mem = mem_agent::type_id::create("mem", this);
      cov = dma_cov::type_id::create("cov", this);
      sb  = dma_sb::type_id::create("sb", this);
      regs = dma_reg_block::type_id::create("regs");
      regs.configure(null, "");
      regs.build();
      adapter   = apb_reg_adapter::type_id::create("adapter");
      predictor = uvm_reg_predictor #(apb_item)::type_id::create("predictor", this);
    endfunction

    virtual function void connect_phase(uvm_phase phase);
      super.connect_phase(phase);
      regs.default_map.set_sequencer(apb.sqr, adapter);
      regs.default_map.set_auto_predict(0);
      predictor.map     = regs.default_map;
      predictor.adapter = adapter;
      apb.mon.ap.connect(predictor.bus_in);
      apb.mon.ap.connect(sb.apb_fifo.analysis_export);
      mem.mon.ap.connect(sb.axi_fifo.analysis_export);
      sb.regs = regs;
      sb.mem  = mem.rsp;
      sb.cov  = cov;
    endfunction
  endclass

  // ----------------------------------------------------- virtual sequences
  // They run on no sequencer: they reach the registers through the model and
  // the memory agent through its knobs.
  class dma_vseq extends uvm_sequence #(uvm_sequence_item);
    `uvm_object_utils(dma_vseq)
    dma_env env;

    function new(string name = "dma_vseq");
      super.new(name);
    endfunction

    task clocks(int unsigned n);
      repeat (n) @(env.vif.cb);
    endtask

    task wr(uvm_reg rg, uvm_reg_data_t value);
      uvm_status_e st;
      rg.write(st, value);
      if (st != UVM_IS_OK) `uvm_error("REG_WRITE", {rg.get_name(), " write failed"})
    endtask

    // Read SRC, DST, LEN or CTRL and compare with the predicted value.
    task check_reg(uvm_reg rg);
      uvm_status_e st;
      rg.mirror(st, UVM_CHECK);
      if (st != UVM_IS_OK) `uvm_error("REG_READ", {rg.get_name(), " read failed"})
    endtask

    // Byte addresses in, one copy started.
    task start_copy(bit [31:0] src, bit [31:0] dst, int unsigned len, bit irq_en = 1);
      wr(env.regs.SRC, src);
      wr(env.regs.DST, dst);
      wr(env.regs.LEN, len);
      wr(env.regs.CTRL, {irq_en, 1'b1});
    endtask

    // Poll STATUS until BUSY is 0. The scoreboard checks every value read.
    task wait_end();
      uvm_status_e   st;
      uvm_reg_data_t v;
      repeat (2000) begin
        env.regs.STATUS.read(st, v);
        if (st == UVM_IS_OK && !v[0]) return;
        clocks($urandom_range(10));
      end
      `uvm_error("XFER_TIMEOUT", "STATUS.BUSY never fell")
    endtask

    // Read the interrupt bits, clear them, and read them again.
    task ack();
      uvm_status_e   st;
      uvm_reg_data_t v;
      env.regs.INT_STATUS.read(st, v);
      wr(env.regs.INT_STATUS, v);
      env.regs.INT_STATUS.read(st, v);
    endtask

    task one_copy(bit [31:0] src, bit [31:0] dst, int unsigned len, bit irq_en = 1);
      start_copy(src, dst, len, irq_en);
      wait_end();
      ack();
    endtask

    // Half of the addresses lie just below a 4 KB boundary. SRC and DST come
    // from two regions, 64 KB each, so copies do not overlap by accident.
    function bit [31:0] rand_addr(bit [31:0] region);
      bit [31:0] a = region + ($urandom_range(15) << 12);
      if ($urandom_range(1)) return a + 32'hFFC - 4 * $urandom_range(20);
      return a + 4 * $urandom_range(1023);
    endfunction

    function int unsigned rand_len();
      randcase
        3: return $urandom_range(16, 1);
        3: return $urandom_range(64, 9);
        1: return $urandom_range(255, 65);
      endcase
    endfunction

    task rand_copy(bit irq_en = 1);
      env.mem.rsp.slow = $urandom_range(3) * 25;     // 0, 25, 50 or 75 percent
      start_copy(rand_addr(32'h1000_0000), rand_addr(32'h2000_0000), rand_len(), irq_en);
    endtask

    // Assert reset after this edge, for three edges.
    task pulse_reset();
      env.vif.cb.test_n <= 1'b0;
      clocks(3);
      env.vif.cb.test_n <= 1'b1;
      clocks(2);
    endtask

    // Every register must hold its reset value, and the irq must be low (the
    // scoreboard checks that in every cycle). The built-in sequence skips
    // STATUS and INT_STATUS, because all their fields are volatile: read them
    // here, and the scoreboard compares both values.
    task check_reset_values();
      uvm_status_e         st;
      uvm_reg_data_t       v;
      uvm_reg_hw_reset_seq s = uvm_reg_hw_reset_seq::type_id::create("s");
      s.model = env.regs;       // the sequence calls regs.reset() first
      s.start(null);
      env.regs.STATUS.read(st, v);
      env.regs.INT_STATUS.read(st, v);
    endtask
  endclass

  class smoke_vseq extends dma_vseq;
    `uvm_object_utils(smoke_vseq)
    function new(string name = "smoke_vseq");
      super.new(name);
    endfunction

    virtual task body();
      one_copy(32'h1000_0100, 32'h2000_0200, 4);
    endtask
  endclass

  class reg_vseq extends dma_vseq;
    `uvm_object_utils(reg_vseq)
    function new(string name = "reg_vseq");
      super.new(name);
    endfunction

    virtual task body();
      uvm_reg rw [$] = '{env.regs.SRC, env.regs.DST, env.regs.LEN};
      pulse_reset();                               // a reset while the DMA is idle
      check_reset_values();
      foreach (rw[i]) begin
        foreach (rw[j]) wr(rw[j], $urandom());     // unequal values, so a mixed-up decode shows
        foreach (rw[j]) check_reg(rw[j]);
      end
      wr(env.regs.CTRL, 32'hFFFF_FFFE);            // IRQ_EN without START
      check_reg(env.regs.CTRL);
      wr(env.regs.STATUS, 32'hFFFF_FFFF);          // read-only: no effect
      unmapped(32'h018);
      unmapped(32'h002);
      unmapped(32'hFFC);
      foreach (rw[j]) check_reg(rw[j]);            // the refused writes changed nothing
      check_reg(env.regs.CTRL);
      begin
        uvm_status_e   st;
        uvm_reg_data_t v;
        env.regs.STATUS.read(st, v);
      end
    endtask

    // One write and one read outside the register model, on the APB sequencer.
    task unmapped(bit [31:0] addr);
      for (int w = 1; w >= 0; w--) begin
        apb_item it = apb_item::type_id::create("it");
        start_item(it, -1, env.apb.sqr);
        it.write = w[0];
        it.addr  = addr;
        it.wdata = 32'hFFFF_FFFF;
        finish_item(it);
      end
    endtask
  endclass

  class rand_vseq extends dma_vseq;
    `uvm_object_utils(rand_vseq)
    int unsigned n = 25;
    function new(string name = "rand_vseq");
      super.new(name);
    endfunction

    virtual task body();
      int unsigned corner [$] = '{0, 1, 7, 8, 9, 16, 17, 100, 255};
      foreach (corner[i]) one_copy(32'h1000_0400, 32'h2000_0800 + 32'h800 * i, corner[i], i[0]);
      one_copy(32'h1000_0FF4, 32'h2000_5000, 12);      // only SRC crosses 4 KB
      one_copy(32'h1000_0000, 32'h2000_6FE8, 12);      // only DST crosses
      one_copy(32'h1000_1FFC, 32'h2000_7FF0, 30);      // both, at different words
      one_copy(32'h1000_0000, 32'h1000_0010, 40);      // DST overlaps SRC
      repeat (n) begin
        rand_copy($urandom_range(1));
        wait_end();
        ack();
      end
    endtask
  endclass

  class reset_vseq extends dma_vseq;
    `uvm_object_utils(reset_vseq)
    int unsigned n = 12;
    function new(string name = "reset_vseq");
      super.new(name);
    endfunction

    virtual task body();
      for (int unsigned i = 0; i < n; i++) begin
        int unsigned cut_before = env.sb.n_cut;
        // Alternate: inside the first burst, and after at least one full burst.
        int unsigned want = i[0] ? $urandom_range(40, 8) : 0;
        env.mem.rsp.slow = $urandom_range(3) * 25;
        start_copy(rand_addr(32'h1000_0000), rand_addr(32'h2000_0000), $urandom_range(120, 80));
        while (env.sb.copied < want) clocks(1);
        clocks($urandom_range(8));
        fork
          pulse_reset();
          status_during_reset();
        join
        if (env.sb.n_cut == cut_before) `uvm_error("NOT_EXERCISED", "this reset cut no copy")
        check_reset_values();
        one_copy(rand_addr(32'h1000_0000), rand_addr(32'h2000_0000), $urandom_range(20, 1));
      end
      reset_with_bits_set(0);
      reset_with_bits_set(1);
    endtask

    // Reset while the DMA is idle and nobody has cleared the bits of the last
    // two copies, one good and one bad. DONE and ERROR are never both set in
    // STATUS, so this runs once for each order. The bad copy ends with a read
    // error.
    task reset_with_bits_set(bit bad_last);
      for (int i = 0; i < 2; i++) begin
        if (i[0] == bad_last) env.mem.rsp.bad_read_burst = 0;
        start_copy(rand_addr(32'h1000_0000), rand_addr(32'h2000_0000), $urandom_range(20, 1));
        wait_end();
      end
      if (!env.sb.int_done || !env.sb.int_error || env.sb.error != bad_last)
        `uvm_error("NOT_EXERCISED", "the status bits were not set before this reset")
      pulse_reset();
      check_reset_values();
      one_copy(rand_addr(32'h1000_0000), rand_addr(32'h2000_0000), $urandom_range(20, 1));
    endtask

    // A register access meets the reset. It may be aborted, so its status is
    // not checked; it must return, or the driver has lost an item.
    task status_during_reset();
      uvm_status_e   st;
      uvm_reg_data_t v;
      repeat (2) env.regs.STATUS.read(st, v);
    endtask
  endclass

  class error_vseq extends dma_vseq;
    `uvm_object_utils(error_vseq)
    int unsigned n = 16;
    function new(string name = "error_vseq");
      super.new(name);
    endfunction

    virtual task body();
      for (int unsigned i = 0; i < n; i++) begin
        int unsigned errors_before = env.sb.n_errors;
        env.mem.rsp.slow     = $urandom_range(3) * 25;
        env.mem.rsp.bad_resp = i[2] ? 2'b11 : 2'b10;
        // A copy of 40 words or more has at least five bursts each way.
        if (i[0]) env.mem.rsp.bad_write_burst = $urandom_range(4);
        else      env.mem.rsp.bad_read_burst  = $urandom_range(4);
        start_copy(rand_addr(32'h1000_0000), rand_addr(32'h2000_0000), $urandom_range(80, 40), i[1]);
        wait_end();
        if (env.sb.n_errors != errors_before + 1) `uvm_error("NOT_EXERCISED", "the injected error ended no copy")
        ack();
        one_copy(rand_addr(32'h1000_0000), rand_addr(32'h2000_0000), $urandom_range(20, 1));   // it recovers
      end
    endtask
  endclass

  class concurrent_vseq extends dma_vseq;
    `uvm_object_utils(concurrent_vseq)
    int unsigned n = 10;
    function new(string name = "concurrent_vseq");
      super.new(name);
    endfunction

    // Each copy is set up while the copy before it runs, and the interrupt of
    // that earlier copy is cleared while the new one runs.
    virtual task body();
      one_copy(32'h1000_0000, 32'h2000_0000, 0);
      rand_copy();
      wait_end();                                  // leaves INT_STATUS.DONE set
      repeat (n) begin
        env.mem.rsp.slow = 50;
        start_copy(rand_addr(32'h1000_0000), rand_addr(32'h2000_0000), $urandom_range(255, 120));
        ack();                                     // W1C while BUSY
        wr(env.regs.SRC, rand_addr(32'h1000_0000));
        wr(env.regs.DST, rand_addr(32'h2000_0000));
        wr(env.regs.LEN, $urandom_range(30, 1));
        wr(env.regs.CTRL, 'h3);                    // START while BUSY: ignored
        check_reg(env.regs.SRC);
        check_reg(env.regs.DST);
        check_reg(env.regs.LEN);
        wait_end();
        wr(env.regs.CTRL, 'h3);                    // now it starts, with the new values
        wait_end();
      end
      ack();
    endtask
  endclass

  // ----------------------------------------------------------------- tests
  class dma_base_test extends uvm_test;
    `uvm_component_utils(dma_base_test)
    dma_env env;

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      env = dma_env::type_id::create("env", this);
      uvm_top.set_timeout(20ms);
    endfunction

    virtual task run_phase(uvm_phase phase);
      phase.raise_objection(this);
      main();
      repeat (5) @(env.vif.cb);
      phase.drop_objection(this);
    endtask

    virtual task main();
    endtask

    task run(dma_vseq s);
      s.env = env;
      s.start(null);
    endtask

    virtual function void report_phase(uvm_phase phase);
      uvm_report_server rs = uvm_report_server::get_server();
      int unsigned n = rs.get_severity_count(UVM_ERROR) + rs.get_severity_count(UVM_FATAL);
      super.report_phase(phase);
      `uvm_info("RESULT", n == 0 ? "TEST PASSED" : $sformatf("TEST FAILED: %0d errors", n), UVM_NONE)
    endfunction
  endclass

  `define DMA_TEST(NAME, VSEQ) \
  class NAME extends dma_base_test; \
    `uvm_component_utils(NAME) \
    function new(string name, uvm_component parent); \
      super.new(name, parent); \
    endfunction \
    virtual task main(); \
      VSEQ s = VSEQ::type_id::create("s"); \
      run(s); \
    endtask \
  endclass

  `DMA_TEST(dma_smoke_test, smoke_vseq)
  `DMA_TEST(dma_reg_test, reg_vseq)
  `DMA_TEST(dma_rand_test, rand_vseq)
  `DMA_TEST(dma_reset_test, reset_vseq)
  `DMA_TEST(dma_error_test, error_vseq)
  `DMA_TEST(dma_concurrent_test, concurrent_vseq)

  class dma_all_test extends dma_base_test;
    `uvm_component_utils(dma_all_test)
    localparam real COV_TARGET = 100.0;      // from the plan

    function new(string name, uvm_component parent);
      super.new(name, parent);
    endfunction

    virtual task main();
      smoke_vseq      a = smoke_vseq::type_id::create("a");
      reg_vseq        b = reg_vseq::type_id::create("b");
      rand_vseq       c = rand_vseq::type_id::create("c");
      reset_vseq      d = reset_vseq::type_id::create("d");
      error_vseq      e = error_vseq::type_id::create("e");
      concurrent_vseq f = concurrent_vseq::type_id::create("f");
      run(a);
      run(b);
      run(c);
      run(d);
      run(e);
      run(f);
    endtask

    virtual function void check_phase(uvm_phase phase);
      super.check_phase(phase);
      if (env.cov.total() < COV_TARGET)
        `uvm_error("COV_TARGET", $sformatf("coverage %0.1f is below the plan's %0.1f", env.cov.total(), COV_TARGET))
    endfunction
  endclass
endpackage
