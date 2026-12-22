# I-UVM-1D Reporting and Run Control: focal parts of the hand-drawn figures (figures batch 11)

Gate base `83974b99d8ba`. One line per figure that has no single focal part; the gate reads these lines (G14).
Figures with a focal part mark it with `data-fig-focus` and are not listed (the verbosity ruler marks its maximum line).

- Top: one report's path, report object, then its handler, then the one report server, then the summary at the end of the run. Below: four gates in series that a run must pass. 1, the summary is present. 2, UVM_ERROR and UVM_FATAL are both 0. 3, a check count above 0. 4, no simulator-format error lines. Only then PASS. — no focal part: the recap card's rule says a run passes "only if all four hold", so the four gates are equals and no one of them is the point; the report's path above them is context, and the emerald ✓ PASS chip is the outcome, at rest.
