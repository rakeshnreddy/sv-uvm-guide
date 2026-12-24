`timescale 1ns/1ps
// Bound into cdc_handshake: the promises that make an unsynchronized word safe to read.
module handshake_checks #(parameter int W = 8) (
  input logic src_clk, src_rst_n, req, ack_src,
  input logic [W-1:0] hold
);
  a_word_stable: assert property (@(posedge src_clk) disable iff (!src_rst_n)
    req && $past(req) |-> $stable(hold))
    else $error("the word changed while req was up");
  a_req_held: assert property (@(posedge src_clk) disable iff (!src_rst_n)
    $fell(req) |-> $past(ack_src))
    else $error("req fell before the acknowledge");
  a_req_after_ack: assert property (@(posedge src_clk) disable iff (!src_rst_n)
    $rose(req) |-> !$past(ack_src))
    else $error("req rose while the last acknowledge was still up");
endmodule

bind cdc_handshake handshake_checks #(.W(W)) u_checks (.*);
