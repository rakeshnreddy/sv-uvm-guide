# B-AMBA-2_Protocol_Intuition_and_Memory_Hooks: figure notes

Figures batch 11 (gate base 83974b99d). Ideas, focal parts and the waiver lines the figure gate reads.

- The two-stage bridge: one AHB pipeline cycle — no focal part: the point is the overlap itself, two stages busy in the same cycle; the caption reads the gate and the bay as equals ("B's address phase (the gate) overlaps A's data phase (the bay)") and moves both trucks together on the next edge, so no one part is the point.
  Idea: in one AHB cycle the next transfer's address phase (the gate) runs while the current transfer's data phase (the bay) runs; on the next edge both move up one stage.
- Who drives VALID and READY on the five AXI channels: the focal part is the BREADY arrow (`data-fig-focus="bready"`), the answer to the lesson's "Predict first" question just above the figure ("On the write response channel B, who drives BREADY?").
  Idea: VALID and the payload travel from source to destination, READY travels back; on B and R the slave is the source, so the master drives BREADY and RREADY.
- figure@1225 — no focal part: the caption reads the four cards as equals ("The four hooks of this lesson on one page ... Each card gives the real rule with its clause, then the limit of the picture"), so no one card is the point.
  Idea (the four hooks, no title): each hook stated with its real rule and where the picture breaks. Figures batch 11: a glass panel with no title strip (the figure has no title); the four cards are neutral glass objects at rest on its stage, two by two from 640 px, stacked in the same order on a phone. HTML picture (base figure@1119).
