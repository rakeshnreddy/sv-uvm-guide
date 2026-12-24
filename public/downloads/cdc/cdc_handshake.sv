`timescale 1ns/1ps
// Four-phase handshake: req up, ack up, req down, ack down. One word at a time.
module cdc_handshake #(parameter int W = 8) (
  input  logic         src_clk, src_rst_n, src_valid,
  input  logic [W-1:0] src_data,
  output logic         src_ready,
  input  logic         dst_clk, dst_rst_n,
  output logic         dst_valid,
  output logic [W-1:0] dst_data
);
  logic req, req_dst, ack, ack_src;
  logic [W-1:0] hold, hold_dst;

  assign src_ready = !req && !ack_src;         // the whole previous handshake is over
  always_ff @(posedge src_clk or negedge src_rst_n)
    if (!src_rst_n) {req, hold} <= '0;
    else if (src_valid && src_ready) {req, hold} <= {1'b1, src_data};
    else if (ack_src) req <= 1'b0;             // hold stays stable while req is up

  sync2 u_req (.clk(dst_clk), .rst_n(dst_rst_n), .d(req), .q(req_dst));
  sync2 u_ack (.clk(src_clk), .rst_n(src_rst_n), .d(ack), .q(ack_src));
  cdc_wire #(W) u_data (.a(hold), .y(hold_dst));  // no synchronizer: stable when it is read

  always_ff @(posedge dst_clk or negedge dst_rst_n)
    if (!dst_rst_n) {ack, dst_valid, dst_data} <= '0;
    else begin
      ack       <= req_dst;
      dst_valid <= req_dst && !ack;            // one tick per word
      if (req_dst && !ack) dst_data <= hold_dst;
    end
endmodule
