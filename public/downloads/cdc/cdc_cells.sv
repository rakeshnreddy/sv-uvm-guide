`timescale 1ns/1ps
// The wires between two clock domains: only routing. A bench can set max_skew_ps;
// each bit then keeps its own delay between 0 and that value, as real routes do.
module cdc_wire #(parameter int W = 1) (input logic [W-1:0] a, output logic [W-1:0] y);
`ifdef SYNTHESIS
  assign y = a;
`else
  int max_skew_ps = 0;
  for (genvar i = 0; i < W; i++) begin : g_bit
    int share = $urandom_range(100);           // percent of the largest skew
    always @(a[i]) y[i] <= #(max_skew_ps * share / 100 * 1ps) a[i];
  end
`endif
endmodule

// Two flops on the receiving clock. For a Gray-coded value or a single bit only.
module sync2 #(parameter int W = 1) (
  input  logic clk, rst_n,
  input  logic [W-1:0] d,
  output logic [W-1:0] q
);
  logic [W-1:0] d_routed, meta;
  cdc_wire #(W) u_wire (.a(d), .y(d_routed));
  always_ff @(posedge clk or negedge rst_n)
    if (!rst_n) {q, meta} <= '0;
    else        {q, meta} <= {meta, d_routed};
endmodule

// Reset asserts at once, and is released two clock edges later, in step with clk.
module reset_sync (input logic clk, arst_n, output logic rst_n);
  logic meta;
  always_ff @(posedge clk or negedge arst_n)
    if (!arst_n) {rst_n, meta} <= '0;
    else         {rst_n, meta} <= {meta, 1'b1};
endmodule
