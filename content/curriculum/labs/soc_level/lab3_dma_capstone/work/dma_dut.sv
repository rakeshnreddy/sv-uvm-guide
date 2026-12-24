// =============================================================
// Lab: DMA capstone (M8)
// File: work/dma_dut.sv  (complete: do not edit)
//
// STOP. Write your bench from the specification in the README, not from this
// file. The five mutants are in here, selected with +MUT=1 to +MUT=5, and
// reading them first takes away the only honest test of your bench.
// Open this file when your regression has caught all five, or when you debug
// a failure that you have already traced to the DUT's pins.
// =============================================================
module dma_dut (
  input  logic        clk,
  input  logic        rst_n,      // active low, asserted asynchronously
  // APB configuration port
  input  logic        psel, penable, pwrite,
  input  logic [11:0] paddr,
  input  logic [31:0] pwdata,
  output logic [31:0] prdata,
  output logic        pready, pslverr,
  // AXI memory port, read channels
  output logic        arvalid,
  input  logic        arready,
  output logic [31:0] araddr,
  output logic  [7:0] arlen,
  input  logic        rvalid,
  output logic        rready,
  input  logic [31:0] rdata,
  input  logic  [1:0] rresp,
  input  logic        rlast,
  // AXI memory port, write channels
  output logic        awvalid,
  input  logic        awready,
  output logic [31:0] awaddr,
  output logic  [7:0] awlen,
  output logic        wvalid,
  input  logic        wready,
  output logic [31:0] wdata,
  output logic  [3:0] wstrb,
  output logic        wlast,
  input  logic        bvalid,
  output logic        bready,
  input  logic  [1:0] bresp,
  output logic        irq
);
  timeunit 1ns; timeprecision 1ps;

  int unsigned mut;
  initial if (!$value$plusargs("MUT=%d", mut)) mut = 0;

  localparam logic [11:0] A_SRC = 12'h00, A_DST = 12'h04, A_LEN = 12'h08,
                          A_CTRL = 12'h0C, A_STATUS = 12'h10, A_INT = 12'h14;

  typedef enum logic [1:0] {S_IDLE, S_READ, S_WRITE, S_RESP} state_e;
  state_e state;

  // Registers. Addresses are kept as word addresses, bits [31:2].
  logic [31:2] src_q, dst_q;
  logic  [7:0] len_q;
  logic        irq_en, done_q, error_q, int_done, int_error;

  // The running transfer: copies taken at START, so the registers stay free.
  logic [31:2] s_base, d_base;
  logic  [7:0] pos = 8'd0;        // words already copied
  logic  [7:0] left;              // words still to copy
  logic        ar_done, aw_done, w_done, rd_bad;
  logic  [2:0] beat;
  logic [31:0] data_q [8];

  // ---------------------------------------------------------------- registers
  logic apb_end, addr_ok, wr, start, clr_done, clr_error;

  assign pready    = 1'b1;
  assign apb_end   = psel && penable;
  assign addr_ok   = (paddr <= A_INT) && (paddr[1:0] == 2'b00);
  assign pslverr   = apb_end && !addr_ok;
  assign wr        = apb_end && pwrite && addr_ok;
  assign start     = wr && paddr == A_CTRL && pwdata[0] && state == S_IDLE;
  assign clr_done  = wr && paddr == A_INT && pwdata[0] && !(mut == 3 && state != S_IDLE);
  assign clr_error = wr && paddr == A_INT && pwdata[1] && !(mut == 3 && state != S_IDLE);
  assign irq       = irq_en && (int_done || int_error);

  always_comb begin
    prdata = 32'h0;
    if (psel && !pwrite)
      case (paddr)
        A_SRC:    prdata = {src_q, 2'b00};
        A_DST:    prdata = {dst_q, 2'b00};
        A_LEN:    prdata = {24'h0, len_q};
        A_CTRL:   prdata = {30'h0, irq_en, 1'b0};
        A_STATUS: prdata = {29'h0, error_q, done_q, state != S_IDLE};
        A_INT:    prdata = {30'h0, int_error, int_done};
        default:  prdata = 32'h0;
      endcase
  end

  // ------------------------------------------------------------ burst shaping
  logic [31:2] s_addr, d_sum, d_addr;
  logic [10:0] s_room, d_room;    // words up to the next 4 KB boundary
  logic  [3:0] n;                 // beats in this burst, 1 to 8

  assign s_addr = s_base + 30'(pos);
  assign d_sum  = d_base + 30'(pos);
  assign d_addr = (mut == 5) ? {d_base[31:12], d_sum[11:2]} : d_sum;
  assign s_room = 11'd1024 - {1'b0, s_addr[11:2]};
  assign d_room = 11'd1024 - {1'b0, d_addr[11:2]};

  always_comb begin
    n = 4'd8;
    if (left < 8'd8)          n = left[3:0];
    if (s_room < 11'(n))      n = s_room[3:0];
    if (d_room < 11'(n))      n = d_room[3:0];
  end

  assign arvalid = state == S_READ && !ar_done;
  assign araddr  = {s_addr, 2'b00};
  assign arlen   = 8'(n) - 8'd1;
  assign rready  = state == S_READ && ar_done;
  // AWVALID and WVALID rise together: a master may not wait for one READY
  // before it raises the other VALID.
  assign awvalid = state == S_WRITE && !aw_done;
  assign awaddr  = {d_addr, 2'b00};
  assign awlen   = 8'(n) - 8'd1;
  assign wvalid  = state == S_WRITE && !w_done;
  assign wdata   = data_q[beat];
  assign wstrb   = 4'hF;
  assign wlast   = wvalid && 4'(beat) == n - 4'd1;
  assign bready  = state == S_RESP;

  // ----------------------------------------------------------------- control
  always_ff @(posedge clk or negedge rst_n) begin
    if (!rst_n) begin
      state <= S_IDLE;
      {src_q, dst_q, len_q, irq_en} <= '0;
      {done_q, error_q, int_done, int_error} <= '0;
      {s_base, d_base, left, beat} <= '0;
      {ar_done, aw_done, w_done, rd_bad} <= '0;
      if (mut != 4) pos <= '0;
    end else begin
      if (wr)
        case (paddr)
          A_SRC:   src_q  <= pwdata[31:2];
          A_DST:   dst_q  <= pwdata[31:2];
          A_LEN:   len_q  <= pwdata[7:0];
          A_CTRL:  irq_en <= pwdata[1];
          default: ;
        endcase
      // Clear first: when hardware sets a bit at the same edge, the set wins.
      if (clr_done)  int_done  <= 1'b0;
      if (clr_error) int_error <= 1'b0;

      case (state)
        S_IDLE: if (start) begin
          s_base  <= src_q;
          d_base  <= dst_q;
          left    <= (mut == 1 && len_q > 8'd8) ? len_q - 8'd1 : len_q;
          done_q  <= 1'b0;
          error_q <= 1'b0;
          if (len_q == 8'd0) finish(1'b0, 1'b0);
          else               state <= S_READ;
        end

        S_READ: begin
          if (arvalid && arready) ar_done <= 1'b1;
          if (rvalid && rready) begin
            data_q[beat] <= rdata;
            beat         <= beat + 3'd1;
            if (rresp != 2'b00) rd_bad <= 1'b1;
            if (rlast) begin
              beat    <= '0;
              ar_done <= 1'b0;
              rd_bad  <= 1'b0;
              if (rd_bad || rresp != 2'b00) finish(1'b1, 1'b0);
              else                          state <= S_WRITE;
            end
          end
        end

        S_WRITE: begin
          if (awvalid && awready) aw_done <= 1'b1;
          if (wvalid && wready) begin
            beat <= beat + 3'd1;
            if (wlast) w_done <= 1'b1;
          end
          if ((aw_done || awready) && (w_done || (wready && wlast))) begin
            state   <= S_RESP;
            beat    <= '0;
            aw_done <= 1'b0;
            w_done  <= 1'b0;
          end
        end

        S_RESP: if (bvalid) begin
          if (bresp != 2'b00)      finish(1'b1, 1'b1);
          else if (left == 8'(n))  finish(1'b0, 1'b0);
          else begin
            state <= S_READ;
            pos   <= pos + 8'(n);
            left  <= left - 8'(n);
          end
        end
      endcase
    end
  end

  // The end of a transfer: one edge updates STATUS and INT_STATUS together.
  task automatic finish(input logic bad, input logic on_write);
    state <= S_IDLE;
    pos   <= '0;
    if (bad) error_q <= 1'b1;
    else     done_q  <= 1'b1;
    if (!bad)                         int_done  <= 1'b1;
    else if (!(mut == 2 && on_write)) int_error <= 1'b1;
  endtask
endmodule
