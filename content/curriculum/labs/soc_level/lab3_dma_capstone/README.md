# Lab: DMA capstone, build the whole bench

This lab belongs to module E-SOC-1. It is the code capstone of milestone M8. Do it after [E-SOC-1: SoC-Level Verification Strategies](/curriculum/T4_Expert/E-SOC-1_SoC-Level_Verification_Strategies/index) and the [strategy review lab](/practice/lab/soc-strategy-capstone), which practises the planning method you use in step 1. The [M8 project](/projects#project-m8) is the same work with your own DUT.

You get a specification, a DMA, its interfaces and five broken versions of the DMA. You do **not** get a bench, a file list or class names. You plan the verification, build the bench, prove it on the correct DMA, and then find out whether it catches bugs that somebody else planted. Plan on 40 to 60 hours over several weeks if you have not built a register model and a reset-aware bench before. Reuse your code from the earlier labs wherever it fits.

## What you will practise

- Turning a specification into a plan: rules, checks, tests, coverage and exit criteria.
- Two agents: one that drives registers, one that plays a memory with delays and error responses.
- A register model with an explicit predictor, and a scoreboard that predicts bursts, status bits, an interrupt and memory contents.
- Reset in the middle of a transfer, injected errors, and register traffic while the DUT works.
- A regression with one command, and closure that you can defend with numbers.

## Files

| File | What it is |
|---|---|
| `work/dma_bench_pkg.sv` | **Yours.** It holds one test that fails with `NO_BENCH`. Add more packages if you like. |
| `work/dma_ifs.sv` | `apb_if`, `axi_if` and `sys_if` (reset and `irq`). Complete; you may add assertions. |
| `work/tb_top.sv` | Clock, power-on reset, the DUT, and the three `uvm_config_db` entries `apb_vif`, `axi_vif` and `sys_vif`. Complete. |
| `work/dma_dut.sv` | The DMA and its mutants, `+MUT=1` to `+MUT=5`. **Do not read it.** |
| `solution/` | A reference strategy, bench and test list. Open it in step 8. |

Reading `dma_dut.sv` shows you the bugs, and a bench written against known bugs proves nothing about the next one. Work from the specification below, as you would with a design from another team.

## Specification: single-channel DMA

The DMA copies LEN words of 32 bits from SRC to DST. Everything happens on the rising edge of `clk`, except that `rst_n` (active low) also takes effect at once when it falls. The APB port is the configuration port; the AXI port is an AXI4 master with only the signals listed in `axi_if`.

| Offset | Name | Access | Meaning |
|---|---|---|---|
| `0x00` | SRC | RW | Source byte address. Bits [1:0] are ignored and read as 0 |
| `0x04` | DST | RW | Destination byte address. Bits [1:0] are ignored and read as 0 |
| `0x08` | LEN | RW | Bits [7:0]: words to copy, 0 to 255. Other bits read as 0 |
| `0x0C` | CTRL | RW | Bit 0 START: write 1 to start, reads as 0. Bit 1 IRQ_EN: read-write |
| `0x10` | STATUS | RO | Bit 0 BUSY, bit 1 DONE, bit 2 ERROR. Writes have no effect |
| `0x14` | INT_STATUS | W1C | Bit 0 DONE, bit 1 ERROR |

- **R1, APB.** `PREADY` is always 1. An access completes at the edge where `PSEL` and `PENABLE` are 1, and a read returns the state from before that edge. An access to any other address, or to an address that is not a multiple of 4, ends with `PSLVERR` = 1 and changes nothing.
- **R2, start.** Writing 1 to START while BUSY is 0 starts a copy with the current SRC, DST and LEN. At that edge BUSY becomes 1, and STATUS.DONE and STATUS.ERROR become 0. INT_STATUS does not change.
- **R3, registers during a copy.** SRC, DST, LEN and IRQ_EN can be written while BUSY is 1. The running copy keeps the SRC, DST and LEN it started with; the new values are used by the next START. A START written while BUSY is 1 is ignored.
- **R4, LEN = 0.** The copy ends at the edge that starts it: no memory access, BUSY is never seen as 1, and DONE is set as in R7.
- **R5, bursts.** The DMA repeats: read one burst, then write the same words as one burst, until LEN words are copied. A burst has as many beats as possible: at most 8, not more than the words that are left, and neither the read nor the write burst crosses a 4 KB address boundary. The next burst starts only after the write response. All bursts are incrementing, with 4 bytes per beat and all write strobes high.
- **R6, errors.** A response other than OKAY ends the copy with an error. After a bad read response, the DMA accepts the remaining beats of that read burst and writes none of them. After a bad write response, it stops. Words that earlier bursts wrote stay written.
- **R7, end of a copy.** At the edge of the last response beat, BUSY becomes 0, and either DONE or ERROR is set, in STATUS and in INT_STATUS. `irq` is 1 whenever IRQ_EN is 1 and at least one INT_STATUS bit is 1.
- **R8, W1C.** Writing 1 to an INT_STATUS bit clears it; writing 0 leaves it. This works at any time, also during a copy. If hardware sets a bit at the same edge, the bit ends up set.
- **R9, reset.** Reset clears every register and forgets the running copy. While `rst_n` is 0, `ARVALID`, `AWVALID`, `WVALID` and `irq` are 0. After reset the DMA behaves as after power-on. The memory side must be reset with it: neither side finishes a burst that reset cut.

`sys_if.cb.test_n` is your reset: drive it to 0 and back to 1 through the clocking block. The power-on reset is separate and ends at 22 ns.

## Acceptance

Your bench is finished when all of this is true, on the numbers you wrote down in step 1:

1. **Clean:** no error in any test over your K seeds, K at least 3.
2. **Coverage:** at or above your target.
3. **Mutants:** the same regression is red for each of `+MUT=1` to `+MUT=5`.
4. **No luck:** three new seeds on the correct DMA are clean too.

Item 1 comes first for a reason. A bench that also fails on the correct DMA "catches" every mutant and proves nothing.

## Step 1: Write the strategy

One page, before any code. Answer at least:

- Which agents do you need, and what does each one play?
- For every rule R1 to R9: which check fails if the DMA breaks it, and which test makes that check do some work?
- Which coverage bins show that the interesting cases happened? What is the target?
- How many seeds is K, and what ends the project?

<details>
<summary>Check your plan with four questions</summary>

- Would a plain copy test notice a DMA that breaks R3 or R8? If not, which test does?
- Reset has more than one interesting moment. Which ones does your plan name?
- When an error is injected, how do you know that it reached the DMA?
- Which of your checks could stay silent because it never ran?

</details>

## Step 2: Build the empty project

Build and run the files as they are, with the command in [Running the lab](#running-the-lab). Captured from Verilator 5.052 (file names and line numbers are trimmed in every log on this page, and times are in ps):

```text
UVM_ERROR ... @ 0: uvm_test_top [NO_BENCH] nothing drives or checks the DMA yet: write your bench
UVM_ERROR :    1
UVM_FATAL :    0
```

## Step 3: Two agents and one copy

- **APB agent.** Your M7 agent is a good start. It must also survive a reset during an access: give the item back, marked as aborted.
- **Memory agent.** It answers the DMA, so it reacts instead of starting traffic. Give it knobs for delays and for an error on a chosen burst. Accept the write address before, after or together with the data: AXI lets the slave choose.
- **Memory contents.** Let every address that nobody wrote return its own value, for example a function of the address. If all of memory starts at zero, a copy from the wrong address looks correct.

End the step with one copy of four words that you followed on the bus and in memory.

## Step 4: Register model and scoreboard

- Register model, adapter and explicit predictor, as in [ral-build-1](/practice/lab/ral-build-1). Decide which fields are volatile, and who checks those.
- Scoreboard: at START, predict the whole copy from R2 to R5. Compare each burst, then the destination memory when the copy ends. Predict STATUS, INT_STATUS and `irq` too.
- Print this line at the end of every run. The regression script of step 6 reads it, and fails a run that compared nothing:

```text
[SCB_SUMMARY] matches=<n> mismatches=<n>
```

<details>
<summary>Hint: an APB access and the last AXI response at the same edge</summary>

A read of STATUS that completes at the edge that ends the copy returns the old value (R1), and a W1C at that edge loses against the set (R8). Your two monitors publish at the same edge in an order you do not control. If the scoreboard acts inside `write()`, its answer depends on that order, and one seed in many fails on a correct DMA. Queue what the monitors publish, and handle it a moment later in a fixed order: the register access first, then the burst, then a reset.

</details>

## Step 5: Reset, errors and concurrent traffic

Three tests, each with a check that its scenario really happened:

| Test | Must include | Must end with |
|---|---|---|
| Reset | Reset at different points of a copy, with a register access in flight | Reset values read back, then a correct copy |
| Errors | A bad read burst and a bad write burst, first or later in the copy, with `irq` on and off | STATUS, INT_STATUS and `irq` correct, then a correct copy |
| Concurrent | SRC, DST, LEN, START and a W1C, all while BUSY is 1 | The running copy unchanged, the next one with the new values |

## Step 6: One command, K seeds, measured coverage

Use `regress.py` from [Build a Regression](/curriculum/T4_Expert/E-DBG-1_Advanced_UVM_Debug_Methodologies/build-a-regression) ([download](/downloads/regression/regress.py)), or your own script. Write a test list, then:

```bash
python3 regress.py my_tests.txt --sim "./obj_dir/Vtb_top +UVM_TESTNAME={test} +verilator+seed+{seed}"
echo $?
```

Every run must pass, and the exit code must be 0. For coverage, Verilator 5.052 samples covergroups and answers `get_inst_coverage()`, with two limits. It counts a plain `cross`, but it ignores `intersect` in the bins of a cross, with a `COVERIGN` warning: use a coverpoint over a combined value to pick the combinations you want. And the number it returns is bins hit divided by all bins, not the average over coverpoints that IEEE 1800-2023 §19.11 defines, so another simulator can print a different number for the same run. The two agree at 100%. Print the number in the log, or make one test run everything and compare the number with your target.

The reference bench, with K = 10:

```text
53 runs, 2 at a time, base seed 1, build unknown
pass  dma_smoke_test  seed 1
pass  dma_reg_test  seed 1
...
pass  dma_all_test  seed 10

53 passed, 0 failed, 0 buckets
```

and the coverage line of its `dma_all_test`, seed 1:

```text
UVM_INFO ... [COV] transfer=100.0 end=100.0 reset=100.0 busy=100.0 total=100.0
```

## Step 7: Five mutants

Freeze your bench. Then run the same list on each mutant:

```bash
for m in 1 2 3 4 5; do
  python3 regress.py my_tests.txt --logs logs/mut$m \
    --sim "./obj_dir/Vtb_top +UVM_TESTNAME={test} +verilator+seed+{seed} +MUT=$m" > mut$m.txt
  echo "mutant $m: exit code $?"
done
```

Exit code 1 means that the regression is red, so the mutant is caught. Exit code 0 means that it survived. (Exit code 2 means that the regression did not start.) The reference bench gives 1 five times:

```text
mutant 1: exit code 1
mutant 2: exit code 1
mutant 3: exit code 1
mutant 4: exit code 1
mutant 5: exit code 1
```

For every mutant that you catch, write down which rule it breaks before you open the key. For one that survives, use the hints, one at a time. If you change the bench, run the clean regression again first.

<details>
<summary>Hints: what must happen before each mutant can show</summary>

- **Mutant 1** needs a copy of more than one burst.
- **Mutant 2** needs an injected error.
- **Mutant 3** needs register traffic during a copy.
- **Mutant 4** needs a reset, and a copy after it.
- **Mutant 5** needs a particular destination address.

</details>

<details>
<summary>Mutant key: open it when your regression has run on all five</summary>

| Mutant | What is broken | Rule | When it shows |
|---|---|---|---|
| 1 | The last word is not copied | R5 | LEN greater than 8 |
| 2 | INT_STATUS.ERROR is not set, so `irq` stays 0; STATUS.ERROR is right | R7 | The error comes from a **write** response |
| 3 | A W1C write is ignored | R8 | BUSY is 1 at the write |
| 4 | Reset does not clear the count of words already copied, so the next copy starts at a wrong offset | R9 | Reset arrives after at least one burst pair has finished |
| 5 | The upper bits of the write address do not advance, so the burst wraps to the start of the same 4 KB page | R5 | The destination crosses a 4 KB boundary |

Which test of the reference bench catches which mutant (10 seeds for each test in this table, and every seed gives the same answer):

| Test | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| `dma_rand_test` | caught | - | - | - | caught |
| `dma_reset_test` | caught | - | - | caught | caught |
| `dma_error_test` | caught | caught | - | - | caught |
| `dma_concurrent_test` | caught | - | caught | - | caught |

`dma_smoke_test` and `dma_reg_test` pass on all five. Mutants 2, 3 and 4 are each caught by one scenario only, in its own test and again in `dma_all_test`, which runs them all. Leave that scenario out of both, and the regression stays green with the bug in it.

The first error of `dma_all_test`, seed 1, on each mutant:

```text
1: UVM_ERROR ... @ 4480000: uvm_test_top.env.sb [SCB_STATUS] STATUS: got 'h00000002, expected 'h00000001
2: UVM_ERROR ... @ 105550000: uvm_test_top.env.sb [SCB_INT] INT_STATUS: got 'h00000000, expected 'h00000002
3: UVM_ERROR ... @ 140930000: uvm_test_top.env.sb [SCB_IRQ] irq=1, expected 0
4: UVM_ERROR ... @ 80390000: uvm_test_top.env.sb [SCB_ADDR] read address: got 'h1000d04c, expected 'h1000cfc8
5: UVM_ERROR ... @ 20270000: uvm_test_top.env.sb [SCB_ADDR] write address: got 'h20006000, expected 'h20007000
```

On mutant 1, `dma_all_test` does not end after its errors. It waits until the UVM timeout at 20 ms and stops with a `PH_TIMEOUT` fatal, without a `[RESULT]` line. That run took about 200 seconds here, built without C++ optimization.

</details>

## Step 8: Compare and defend

Now open `solution/`. Start with `strategy.md`, then `dma_bench_pkg.sv`. Write down:

- one check that you have and the reference lacks, and one it has and you lack;
- one bug in this DMA that **both** benches would miss, and the check that would find it;
- your answer to a reviewer who asks why your K and your coverage target are enough.

<details>
<summary>Three gaps in the reference bench, to start you off</summary>

- It never writes a register at the edge that ends a copy on purpose. Random timing may hit that edge, and no coverage bin says whether it did.
- It asserts reset for three clock cycles, always just after a rising edge. A shorter reset, or one between two edges, is not tried.
- Each error test injects one bad burst per copy, and never has a reset and an error in the same copy.

</details>

## Running the lab

You need a simulator that runs UVM and uvm-core 2020.3.1. The [simulator setup page](/practice/setup) shows how to get both for free.

**Free tool: Verilator.** Set `UVM_HOME` to your uvm-core folder and run from the lab folder:

```bash
verilator --binary -j 4 -Wno-fatal -Wno-lint -Wno-style --timescale 1ns/1ps +define+UVM_NO_DPI \
  -I$UVM_HOME/src $UVM_HOME/src/uvm_pkg.sv \
  work/dma_dut.sv work/dma_ifs.sv work/dma_bench_pkg.sv work/tb_top.sv --top-module tb_top
./obj_dir/Vtb_top
```

The reference solution has three packages. Replace `work/dma_bench_pkg.sv` with `solution/dma_agents_pkg.sv solution/dma_reg_pkg.sv solution/dma_bench_pkg.sv`, in that order; its test list is `solution/m8_regression.txt`. With a commercial simulator, compile the same files in the same order with its UVM switch, and use its own seed switch. The lab was run on Verilator only.

- **Build time.** Compiling uvm-core takes minutes, not seconds. The mutant, the test and the seed are chosen at run time, so rebuild only after you edit a file.
- **Two warnings are expected.** `UVM_NO_DPI` builds uvm-core without its C code, and the library warns about it twice (`NO_DPI_USED` and `NO_VISIT_CHECK`).
- **No solver needed by the reference.** Its stimulus uses `$urandom_range()` and `randcase`. If you use `randomize()` with constraints, Verilator needs the solver from the setup page.
- **No X.** Verilator has two-state signals, so a check that looks for X cannot fail there.

## When something goes wrong

| Symptom | Look at |
|---|---|
| The first copy never ends | Your memory agent: no `RLAST` on the last read beat, or no write response after the last write beat |
| A copy is right on some seeds and wrong on others, on the correct DMA | A race between two monitors: see the hint in step 4 |
| `mirror()` fails after a reset | Nobody called `reset()` on the register model |
| The run hangs after a reset | The driver kept an item: every `get_next_item()` needs its `item_done()`, also when reset wins |
| Every mutant fails in every test | Your bench probably fails on the correct DMA too. Run it without `+MUT` |
| `NO CHECKS` from `regress.py` | The `[SCB_SUMMARY]` line is missing, or `matches` is 0 |
| Verilator 5.052 stops with `Internal Error` at a line that calls a task of yours | The task has the name of a `uvm_object` method: `copy` and `record` both do this. Rename it |

## Completion checklist

- [ ] My strategy was written before the bench, with K, the coverage target and the exit criteria in it.
- [ ] Every rule R1 to R9 has a check, and I have seen each check do some work.
- [ ] My reset, error and concurrent tests fail when their scenario does not happen.
- [ ] One command runs every test over K seeds, and its exit code is 0 on the correct DMA.
- [ ] Coverage is at or above my target.
- [ ] The same command gives exit code 1 for each of the five mutants, and I named the broken rule of each before I opened the key.
- [ ] Three new seeds are clean.
- [ ] I can name a bug that my bench would miss.

## References

- Arm IHI 0024C, *AMBA APB Protocol Specification*: §3.4 error response.
- Arm IHI 0022E, *AMBA AXI and ACE Protocol Specification*: §A3.1.2 reset, §A3.2.1 handshake process, §A3.3.1 dependencies between channel handshake signals, §A3.4.1 address structure (bursts and the 4 KB boundary), §A3.4.4 read and write response structure.
- IEEE 1800.2-2020: §18.5.4.6 field access policies, §19.2.1 `uvm_reg_adapter`, §19.3 `uvm_reg_predictor`, Annex E.1 `uvm_reg_hw_reset_seq`.
- IEEE 1800-2023: §14.13 input sampling, §14.16 synchronous drives, §19.4 covergroups in classes, §19.11 coverage computation.
- Lessons: [A-UVM-9](/curriculum/T3_Advanced/A-UVM-9_Reset_and_Error_Injection/index) for reset and errors, [A-UVM-6](/curriculum/T3_Advanced/A-UVM-6_Scoreboards_and_Reference_Models/index) for scoreboards, [A-UVM-8](/curriculum/T3_Advanced/A-UVM-8_Multi_Agent_Topologies/index) for several agents in one environment.
