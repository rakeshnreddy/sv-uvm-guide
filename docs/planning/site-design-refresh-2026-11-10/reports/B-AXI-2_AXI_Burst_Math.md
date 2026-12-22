# B-AXI-2_AXI_Burst_Math: figure notes

Figures batch 11 (gate base 83974b99d). Ideas, focal parts and the waiver lines the figure gate reads.

- The wrap window of a WRAP4 burst of 4-byte transfers from 0x1004: the focal part is the wrap arrow from N = 3 back to N = 4 at the wrap boundary (`data-fig-focus="wrap"`), what the caption says the burst does ("wraps to the wrap boundary when the next address would reach the upper limit").
  Idea: the burst stays inside its 16-byte window; the address that would reach the upper limit 0x1010 becomes the wrap boundary 0x1000.
- Byte lanes of an INCR burst of 4-byte transfers from 0x1003 on a 32-bit bus: the focal part is transfer 1's lane-3 cell (`data-fig-focus="lane3-first"`), the one place the lanes differ ("For an unaligned full-width INCR burst only the first transfer's lanes differ; the later transfers use every lane").
  Idea: the unaligned first transfer uses lane 3 only (WSTRB 4'b1000); every later transfer is aligned and uses all four lanes.
- Three bursts near the 4KB boundary at 0x1000: the focal part is the part of burst 2 past the fence (`data-fig-focus="past-fence"`), the one illegal part ("burst 2 carries four bytes past it"; the lesson: "No legal burst crosses 4KB").
  Idea: bursts 1 and 3 stay left of the 4KB fence, burst 2 carries four bytes past it.
- Splitting a 100-byte write from 0x0FF3 at the 4KB boundary — no focal part: the caption reads the two bursts as equals ("Burst A (amber) stops at the boundary; burst B (cyan) starts on it. Both are legal INCR bursts"); the point is the split itself, carried by the two named colours on either side of the dashed boundary, not by one part.
  Idea: a write that would cross 4KB becomes two legal INCR bursts, A up to the boundary and B from it, each with a partly filled end transfer.
- Recap picture (svg in the VisualRecap "Aligned after the first transfer"): the focal part is transfer 1's lane-3 cell (`data-fig-focus="lane3-first"`), the one transfer that is not aligned, which the card's title and mistake are about.
  Idea: after the unaligned first transfer (lane 3 only, WSTRB 1000) every transfer is aligned and uses all four lanes.
