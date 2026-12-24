// =============================================================
// Lab: Survive a reset, account for an error
// File: work/mem_dut.sv  (complete: do not edit until step 6)
//
// The DUT of A-UVM-9: a 16 x 8-bit memory with a one-cycle request bus and a
// parity bit on every request. rdata and err are registered: they are sampled
// one edge after the edge that accepted the request.
//
//   +MUT=1  a write with bad parity raises err, but its data is written anyway
//   +MUT=2  reset clears addresses 0 to 7 only
// =============================================================
module mem_dut (
  input  logic       clk,
  input  logic       rst_n,       // synchronous, active low
  input  logic       valid,
  input  logic       we,
  input  logic [3:0] addr,
  input  logic [7:0] wdata,
  input  logic       par,         // even parity: must equal ^{we, addr, wdata}
  output logic [7:0] rdata,
  output logic       err          // 1: the request accepted last edge had bad parity
);
  timeunit 1ns; timeprecision 1ps;

  int unsigned mut;
  initial if (!$value$plusargs("MUT=%d", mut)) mut = 0;

  logic [7:0] mem [16];
  logic       par_ok;

  assign par_ok = (par == ^{we, addr, wdata});

  always_ff @(posedge clk) begin
    if (!rst_n) begin
      for (int i = 0; i < 16; i++)
        if (mut != 2 || i < 8) mem[i] <= 8'h00;
      rdata <= 8'h00;
      err   <= 1'b0;
    end else begin
      err <= valid && !par_ok;    // a bad request is answered with err ...
      if (valid && we && (par_ok || mut == 1)) mem[addr] <= wdata;  // ... and ignored
      if (valid && !we && par_ok)              rdata <= mem[addr];
    end
  end
endmodule
