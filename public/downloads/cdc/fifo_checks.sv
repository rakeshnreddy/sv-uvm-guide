`timescale 1ns/1ps
// Bound into async_fifo: the rules that the pointer crossing depends on.
module fifo_checks #(parameter int A = 3) (
  input logic wclk, wrst_n, rclk, rrst_n, full, empty,
  input logic [A:0] wptr_x, rptr_x, level_w, level_r
);
  // At most one bit of a crossing pointer changes per step.
  a_wptr_one_bit: assert property (@(posedge wclk) disable iff (!wrst_n)
    $countones(wptr_x ^ $past(wptr_x)) <= 1)
    else $error("wptr_x changed %0d bits: %b to %b", $countones($sampled(wptr_x) ^ $past(wptr_x)), $past(wptr_x), $sampled(wptr_x));
  a_rptr_one_bit: assert property (@(posedge rclk) disable iff (!rrst_n)
    $countones(rptr_x ^ $past(rptr_x)) <= 1)
    else $error("rptr_x changed %0d bits", $countones($sampled(rptr_x) ^ $past(rptr_x)));
  // Neither side may ever see more words than the memory holds.
  a_level_w: assert property (@(posedge wclk) disable iff (!wrst_n) level_w <= (A+1)'(2**A));
  a_level_r: assert property (@(posedge rclk) disable iff (!rrst_n) level_r <= (A+1)'(2**A))
    else $error("the read side sees %0d words in a FIFO of %0d", $sampled(level_r), 2**A);
  c_full:  cover property (@(posedge wclk) disable iff (!wrst_n) full);
  c_wrap:  cover property (@(posedge wclk) disable iff (!wrst_n) wptr_x == '0 && $past(wptr_x) != '0);
endmodule

bind async_fifo fifo_checks #(.A(A)) u_checks (.*);
