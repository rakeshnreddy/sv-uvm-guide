// =============================================================
// Lab: Build a register model (M7)
// File: work/apb_reg_block.sv  (complete: do not edit until step 6)
//
// The DUT: four registers behind an APB port. See the README for its
// specification. A write takes one wait state, a read takes none.
//
//   +MUT=1  CTRL.PRIO resets to 0 instead of 'h5
//   +MUT=2  INT_STATUS is plain read-write instead of write-1-to-clear
// =============================================================
module apb_reg_block (
  input  logic        pclk, presetn,
  input  logic        psel, penable, pwrite,
  input  logic [31:0] paddr, pwdata,
  output logic [31:0] prdata,
  output logic        pready, pslverr,
  input  logic [1:0]  evt,        // hardware events, sampled at each rising edge
  output logic        irq
);
  timeunit 1ns; timeprecision 1ps;

  localparam logic [31:0] A_CTRL = 32'h00, A_STATUS = 32'h04,
                          A_INT  = 32'h08, A_COUNT  = 32'h0C;

  int unsigned mut;
  initial if (!$value$plusargs("MUT=%d", mut)) mut = 0;

  logic        en_q, irq_en_q;
  logic [3:0]  prio_q;
  logic [1:0]  int_q;
  logic [7:0]  count_q;
  logic        wait_q;            // 1 in the cycle after a write's first ACCESS edge
  logic        mapped, wr;

  assign mapped  = paddr inside {A_CTRL, A_STATUS, A_INT, A_COUNT};
  assign pready  = !pwrite || wait_q;
  assign pslverr = psel && penable && pready && !mapped;
  assign wr      = psel && penable && pready && pwrite && mapped;
  assign irq     = irq_en_q && (int_q != 2'b00);

  always_comb begin
    prdata = '0;
    if (psel && !pwrite)
      case (paddr)
        A_CTRL:   prdata = {24'h0, prio_q, 2'b00, irq_en_q, en_q};
        A_STATUS: prdata = {24'h0, 4'h2, 3'b000, irq};
        A_INT:    prdata = {30'h0, int_q};
        A_COUNT:  prdata = {24'h0, count_q};
        default:  prdata = '0;
      endcase
  end

  always_ff @(posedge pclk or negedge presetn) begin
    if (!presetn) begin
      en_q     <= 1'b0;
      irq_en_q <= 1'b0;
      prio_q   <= (mut == 1) ? 4'h0 : 4'h5;
      int_q    <= 2'b00;
      count_q  <= 8'h00;
      wait_q   <= 1'b0;
    end else begin
      wait_q <= psel && penable && !pready;

      if (wr && paddr == A_CTRL) begin
        en_q     <= pwdata[0];
        irq_en_q <= pwdata[1];
        prio_q   <= pwdata[7:4];
      end

      // Write 1 to clear. An event in the same cycle wins over the clear.
      if (wr && paddr == A_INT)
        int_q <= ((mut == 2) ? pwdata[1:0] : (int_q & ~pwdata[1:0])) | evt;
      else
        int_q <= int_q | evt;

      // Counts the edges at which at least one event is high while EN is 1.
      if (en_q && (evt != 2'b00)) count_q <= count_q + 8'd1;
    end
  end
endmodule
