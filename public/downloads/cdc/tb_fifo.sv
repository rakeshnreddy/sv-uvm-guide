`timescale 1ns/1ps
module tb_fifo;
  localparam int WORDS = 2000;
  logic wclk = 0, rclk = 0, por_n = 0, block_rst_n = 1, wrst_n, rrst_n;
  logic w_en = 0, r_en = 0, full, empty;
  logic [7:0] wdata = 0, rdata;
  int   wper_ps = 10_000, rper_ps = 3_100, skew_pct = 0, one_sided = 0;
  int   sent = 0, matched = 0, bad = 0, saw_full = 0, saw_empty = 0;
  byte unsigned expected[$];

  initial begin
    void'($value$plusargs("wper_ps=%d", wper_ps));
    void'($value$plusargs("rper_ps=%d", rper_ps));
    void'($value$plusargs("skew_pct=%d", skew_pct));
    void'($value$plusargs("one_sided_reset=%d", one_sided));
    // Skew inside a pointer, as a percentage of the clock period that launches it.
    dut.u_w2r.u_wire.max_skew_ps = wper_ps * skew_pct / 100;
    dut.u_r2w.u_wire.max_skew_ps = rper_ps * skew_pct / 100;
  end
  always #(wper_ps * 0.5ps) wclk = ~wclk;
  always #(rper_ps * 0.5ps) rclk = ~rclk;

  // One reset request reaches both sides. With +one_sided_reset=1 a later
  // request reaches the write side only.
  reset_sync u_wrst (.clk(wclk), .arst_n(por_n && block_rst_n), .rst_n(wrst_n));
  reset_sync u_rrst (.clk(rclk), .arst_n(por_n && (block_rst_n || one_sided != 0)), .rst_n(rrst_n));

  async_fifo dut (.*);

  function automatic void check(bit ok, string what);
    if (ok) return;
    bad++;
    if (bad <= 3) $display("[%0t] MISMATCH %s", $realtime, what);
  endfunction

  // Drive on the falling edges, away from the sampling edges.
  always @(negedge wclk) begin
    w_en  <= sent < WORDS && $urandom_range(3) != 0;
    wdata <= 8'($urandom);
  end
  always @(negedge rclk) r_en <= (sent / 200) % 2 == 0 || $urandom_range(7) == 0;  // fast, then slow

  always @(posedge wclk) if (wrst_n) begin
    if (full) saw_full++;
    if (w_en && !full) begin expected.push_back(wdata); sent++; end
  end
  always @(posedge rclk) if (rrst_n) begin
    if (empty) saw_empty++;
    if (r_en && !empty) begin
      if (expected.size() == 0) check(0, $sformatf("read 0x%02h, but nothing was written", rdata));
      else begin
        automatic byte unsigned exp = expected.pop_front();
        check(rdata === exp, $sformatf("read 0x%02h, expected 0x%02h", rdata, exp));
        matched += int'(rdata === exp);
      end
    end
  end

  initial begin
    $timeformat(-9, 1, " ns");
    #100ns por_n = 1;
    if ($test$plusargs("mid_reset")) begin     // a block reset in the middle of the traffic
      wait (sent == 500);
      @(negedge wclk) block_rst_n = 0;
      expected.delete();                       // the words in flight are dropped on purpose
      #100ns block_rst_n = 1;
    end
    fork
      wait (sent == WORDS && expected.size() == 0);
      #1ms;                                    // a corrupted pointer can also stop the traffic
    join_any
    #200ns;
    check(sent == WORDS && expected.size() == 0, "the traffic stopped, or words are missing");
    $display("sent=%0d matched=%0d mismatches=%0d full_cycles=%0d empty_cycles=%0d",
             sent, matched, bad, saw_full, saw_empty);
    if (bad != 0 || saw_full == 0 || saw_empty == 0) $fatal(1, "FAIL");
    $display("PASS");
    $finish;
  end
endmodule
