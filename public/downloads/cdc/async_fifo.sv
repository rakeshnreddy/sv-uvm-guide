`timescale 1ns/1ps
module async_fifo #(parameter int W = 8, parameter int A = 3) (  // 2**A words
  input  logic         wclk, wrst_n, w_en,
  input  logic [W-1:0] wdata,
  output logic         full,
  input  logic         rclk, rrst_n, r_en,
  output logic [W-1:0] rdata,
  output logic         empty
);
  typedef logic [A:0] ptr_t;                   // one bit more than the address
  logic [W-1:0] mem [2**A];
  ptr_t wptr, wptr_x, wptr_r;                  // own copy, crossing copy, copy seen by the reader
  ptr_t rptr, rptr_x, rptr_w;
  ptr_t wptr_next, rptr_next, level_w, level_r;

  function automatic ptr_t encode(ptr_t bin);
`ifdef BUG_BINARY_PTR
    return bin;                                // planted bug: several bits change at once
`else
    return bin ^ (bin >> 1);                   // Gray code: one bit changes per step
`endif
  endfunction

  function automatic ptr_t decode(ptr_t code);
`ifdef BUG_BINARY_PTR
    return code;
`else
    for (int i = 0; i <= A; i++) decode[i] = ^(code >> i);
`endif
  endfunction

  // Write domain
  assign level_w   = wptr - decode(rptr_w);
  assign full      = level_w == ptr_t'(2**A);
  assign wptr_next = wptr + ptr_t'(w_en && !full);
  always_ff @(posedge wclk or negedge wrst_n)
    if (!wrst_n) {wptr, wptr_x} <= '0;
    else         {wptr, wptr_x} <= {wptr_next, encode(wptr_next)};  // the crossing copy is a flop output
  always_ff @(posedge wclk) if (w_en && !full) mem[wptr[A-1:0]] <= wdata;

  // Read domain
  assign level_r   = decode(wptr_r) - rptr;
  assign empty     = level_r == '0;
  assign rptr_next = rptr + ptr_t'(r_en && !empty);
  assign rdata     = mem[rptr[A-1:0]];
  always_ff @(posedge rclk or negedge rrst_n)
    if (!rrst_n) {rptr, rptr_x} <= '0;
    else         {rptr, rptr_x} <= {rptr_next, encode(rptr_next)};

  // Only the pointers cross
  sync2 #(A+1) u_w2r (.clk(rclk), .rst_n(rrst_n), .d(wptr_x), .q(wptr_r));
  sync2 #(A+1) u_r2w (.clk(wclk), .rst_n(wrst_n), .d(rptr_x), .q(rptr_w));
endmodule
