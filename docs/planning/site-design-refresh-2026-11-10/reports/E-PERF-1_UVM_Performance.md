# E-PERF-1_UVM_Performance: figure notes

Figures batch 11 (gate base 83974b99d). Ideas, focal parts and the waiver lines the figure gate reads.

- Three clocks of one regression job (figure@59): the focal part is the "simulate" part of the wall-clock bar (`data-fig-focus="simulate"`), the one part the caption names as the simulator's CPU time ("only the "simulate" part is the simulator's CPU time, the part a performance fix reduces").
  Idea: a job's wall-clock time splits into four parts, each shrunk by a different change; only "simulate" is CPU time that a performance fix reduces, and simulated time does not move.
- Five runs before the change, one after (figure@132, inside the "Check your prediction" answer): the focal part is the open "after" dot (`data-fig-focus="after-run"`), the run the caption places "inside the spread" and the question is about ("Is the 4% gain real?").
  Idea: the one run after the change falls inside the spread of the five runs before it, so the gain may be noise.
- Who owns the CPU time: baseline attribution (figure@255): the focal part is the Testbench (TB) bar (`data-fig-focus="testbench"` on its outline), the owner the lesson names ("This bench is testbench-bound") and the caption makes the cause of the library time ("most "UVM library" time is caused by three lines of TB code").
  Idea: the testbench owns most of the CPU time and causes most of the library time; the DUT is 3%.
