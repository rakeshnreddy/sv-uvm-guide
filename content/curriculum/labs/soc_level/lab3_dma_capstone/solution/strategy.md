# Reference strategy for the DMA capstone

One page, written before the bench. Your plan may differ. What matters is that every rule of the specification has a check, every check has a stimulus that can make it fail, and the numbers were chosen before the first run.

## Scope

- **In scope:** rules R1 to R9 of the specification, on the pins of the single-channel DMA.
- **Out of scope:** performance, low power, clock domain crossing, unaligned transfers, and more than one outstanding burst. The DMA has none of these features.
- **Assumption:** software never programs a range that runs past the top of the address space.

## Agents

| Interface | Agent | Mode | Why |
|---|---|---|---|
| APB port | `apb_agent` | active | No CPU exists here, so the bench plays it |
| AXI memory port | `mem_agent` | active responder | The DMA is the master; the bench plays the memory, with random delays and error responses |
| Reset and irq | none | driven and sampled through `sys_if` | One wire each |

## Checks

| Rule | Check | Where |
|---|---|---|
| R1 registers | Read-back with `mirror()` against an explicit predictor; `PSLVERR` on every access | `reg_vseq`, `dma_sb` |
| R2, R3 start and shadowing | Every burst is compared with a prediction made at START | `dma_sb` |
| R4, R5 bursts | Address, beats and data of every burst; 4 KB rule and VALID stability | `dma_sb`, `axi_monitor` |
| R6 errors | `STATUS`, `INT_STATUS` and `irq` after an injected error | `dma_sb` |
| R7 end and irq | `irq` compared with the prediction in every cycle | `dma_sb` |
| R8 W1C | `INT_STATUS` read back after every clear, and `irq` | `dma_sb` |
| R9 reset | Reset values read back, then a full copy that must be correct. `STATUS` and `INT_STATUS` are volatile in the register model, so the scoreboard compares them | `reset_vseq`, `dma_sb` |
| All | Destination memory after each copy, and all of memory at the end of the run | `dma_sb` |

## Tests

| Test | What only this test does |
|---|---|
| `dma_smoke_test` | Proves that the bench is alive in under a second. It is not a proof of the DMA |
| `dma_reg_test` | Unmapped addresses, read-only writes, reset while idle |
| `dma_rand_test` | Lengths 0, 1, 7, 8, 9, 255; copies across 4 KB boundaries; overlap |
| `dma_reset_test` | Reset in the first burst, and after at least one finished burst; reset while DONE and ERROR bits of finished copies are still set |
| `dma_error_test` | One bad read or write burst per copy, with `irq` on and off |
| `dma_concurrent_test` | Register writes, START and W1C while the DMA is busy |
| `dma_all_test` | All of the above in one run, so one number measures the coverage |

## Coverage goals: 100% of these bins

- **Transfer:** LEN 0, 1, 2 to 7, 8, 9 to 64, 65 to 254, 255; SRC range crosses a 4 KB boundary or not; the same for DST.
- **End:** done, read error, write error, each with `IRQ_EN` 0 and 1.
- **Reset:** a copy cut before 8 words were copied, and after.
- **Busy:** a write to SRC, DST, LEN, a START, and a W1C that clears a set bit, each while BUSY is 1.

The target is 100% because the plan has only bins that a directed line of a sequence can reach. A bin nobody can reach is a question for the plan, not a reason to lower the number.

## Regression and exit criteria

- K = 10 seeds for each random test, chosen before the first run.
- Zero errors over all runs, and `dma_all_test` at the coverage target in every run.
- Each of the five mutants turns the same regression red.
- Order of work when it is red: first failure in simulation time, then the smallest test that shows it.

## Risks

| Risk | Answer |
|---|---|
| The model copies the RTL's mistakes | It is written from the specification; nobody on the bench reads `dma_dut.sv` |
| A reset or an error is planned but never lands | `NOT_EXERCISED` fails the run when a planned reset cut no copy or found no status bits set, or an injected error ended no copy |
| Two monitors publish at the same edge in either order | The scoreboard works at the falling edge: registers first, then bursts, then reset |
