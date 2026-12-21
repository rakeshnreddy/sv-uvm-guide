# Figures batch 10: status

Branch `figures/batch-10`, base `626921f0e` (merged with `origin/main` at checkpoint 55). State after the closing
stage (wrap job, 2026-12-21): 46 hand-drawn figures in 11 lessons redrawn, the lead's rulings L1 to L8 carried out.
All 46 figures pass their `--only` gate; the ten gate failures of the batch were closed by gate changes and three
reviewer G2 exceptions (ruling L5). Closing review: 11 findings, 2 faults (G2 on HTML pictures; I-SV-3A
`figure@3035` bars drawn as tint), both fixed (`82ff66036`, `143fb0850`) and checked closed; 9 minor, open.
Full lesson gates: E-PSS-1 and I-UVM-2C pass; F2E, F3B, F3C, I-SV-3A and polymorphism fail only on other lanes'
visuals or an MDX parse error that predates the batch; I-SV-2A fails G1 on the batch's `figure@2143` (strip removed
by ruling L7, needs a G1 exception) besides other lanes; I-SV-4A fails G1 on the batch's recap `svg@392` (gate reads
tspan words apart); E-SOC-1 and I-SV-9 have no completed full run. tsc, content validation and the gate tests (59)
pass. 46 release files. Pushed; not released. Details in `batch-10.md`, section "Closing stage (2026-12-21)".
