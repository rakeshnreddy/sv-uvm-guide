`timescale 1ns/1ps
// A one-hot mode crosses twice: bit by bit through sync2, and as a word through the handshake.
module tb_mode;
  localparam int CHANGES = 500;
  logic src_clk = 0, dst_clk = 0, arst_n = 0, src_rst_n, dst_rst_n;
  logic src_valid = 0, src_ready, dst_valid;
  logic [3:0] src_mode = 4'b0001, mode, bitwise_mode, dst_mode;
  logic [3:0] expected[$];
  int   dst_ps = 3_700, skew_pct = 0, sent = 0, received = 0, wrong = 0, illegal = 0;

  always #5ns    src_clk = ~src_clk;
  always #(dst_ps * 0.5ps) dst_clk = ~dst_clk;
  reset_sync u_srst (.clk(src_clk), .arst_n, .rst_n(src_rst_n));
  reset_sync u_drst (.clk(dst_clk), .arst_n, .rst_n(dst_rst_n));

  // The mode register of the source block; it changes when a word is accepted.
  always_ff @(posedge src_clk or negedge src_rst_n)
    if (!src_rst_n) mode <= 4'b0001;
    else if (src_valid && src_ready) mode <= src_mode;
  sync2 #(4) u_bits (.clk(dst_clk), .rst_n(dst_rst_n), .d(mode), .q(bitwise_mode));
  cdc_handshake #(4) u_hs (.src_clk, .src_rst_n, .src_valid, .src_ready, .src_data(src_mode),
                           .dst_clk, .dst_rst_n, .dst_valid, .dst_data(dst_mode));

  initial begin
    void'($value$plusargs("dst_ps=%d", dst_ps));
    void'($value$plusargs("skew_pct=%d", skew_pct));
    // Bitwise: a share of one src_clk period. Handshake: a share of two dst_clk periods,
    // because the word is read on the third dst_clk edge after req rises.
    u_bits.u_wire.max_skew_ps = 10_000 * skew_pct / 100;
    u_hs.u_data.max_skew_ps   = 2 * dst_ps * skew_pct / 100;
    #50ns arst_n = 1;
  end

  always @(negedge src_clk) begin              // drive between the sampling edges
    src_valid <= src_rst_n && sent < CHANGES;
    if (src_ready) src_mode <= 4'b0001 << $urandom_range(3);
  end
  always @(posedge src_clk) if (src_valid && src_ready) begin
    expected.push_back(src_mode);
    sent++;
  end
  always @(posedge dst_clk) begin
    if (bitwise_mode != 0 && !$onehot(bitwise_mode)) illegal++;
    if (received > 0 && bitwise_mode == 0) illegal++;
    if (dst_valid) begin
      received++;
      if (expected.size() == 0 || dst_mode !== expected.pop_front()) wrong++;
    end
  end

  initial begin
    $timeformat(-9, 1, " ns");
    wait (sent == CHANGES);
    #(20 * dst_ps * 1ps);
    $display("bit by bit: %0d dst_clk ticks with a mode that is not one-hot", illegal);
    $display("handshake:  %0d sent, %0d received, %0d wrong", sent, received, wrong);
    if (received != sent || wrong != 0) $fatal(1, "FAIL: the handshake lost or changed a word");
    $finish;
  end
endmodule
