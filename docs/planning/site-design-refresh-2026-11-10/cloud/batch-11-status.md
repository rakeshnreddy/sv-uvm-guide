# Figures batch 11: status

Branch `figures/batch-11`, base `83974b99d` (checkpoint 56; gate bases in `177d0b1d1`). State after the closing
stage (2026-12-21): 31 hand-drawn figures in 11 lessons redrawn; the lead's rulings R1 to R14 carried out except
R3 for B-AXI-2 `figure@315` (blocked: the base cap breaks the strip at a hyphen). Gate changes with tests
(`c46ec77dc`, `41f99737b`): G2 reads figures whose svgs are all aria-hidden and title strips made from a visible
heading; G6 measures recap-picture text at 1280. F2D `figure@2749` now passes; no exception entry was added.
Closing review: 4 faults, 8 minor. Three faults are closed and checked (B-AXI-1 recap `svg@388` marked wide, the
gate's strip check, randomization-methods `figure@473` phone well). One is still open by a small margin: B-AXI-2
recap `svg@829` draws 10.91 to 10.98 px text at viewports 594 to 597. The minor findings were not worked.
Full lesson gates: no failure is in a figure of this batch (the failures are other lanes' interactives, old-look
figures outside the batch and one kit figure under the new 1280 check); E-PERF-1 and E-INT-1 never finished
(timeouts under load). Pushed; not released. Details in `batch-11.md`, section "Closing stage (2026-12-21)".
