# B-AXI-1_AXI_Channel_Architecture: figure notes

Figures batch 11 (gate base 83974b99d). Ideas, focal parts and the waiver lines the figure gate reads.

- svg@388 (recap picture of "The handshake and its three dependencies"): the focal part is the "then BVALID may rise" plate (`data-fig-focus="bvalid-after-both"`), where the AW and WLAST arrows meet; the card's mistake line says a slave that answers on WLAST alone breaks AXI4.
  Idea: only three things wait across channels: BVALID waits for both the AW and the WLAST handshakes, RVALID for the AR handshake, and nothing joins AW and W.
- figure@1321 — no focal part: a recall card ("The whole lesson on one card"); the caption reads the five channels and the handshake and dependency rules as equals ("the five channels with their directions, and the handshake and dependency rules").
  Idea: five one-way channels between master and slave (AW, W and AR out, B and R back), and the rules of the handshake and the three dependencies under them.
