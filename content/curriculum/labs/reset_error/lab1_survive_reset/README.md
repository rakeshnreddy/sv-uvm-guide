# Lab: Survive a reset, account for an error

This lab belongs to module A-UVM-9. Do it after [A-UVM-9: Reset Handling and Error Injection](/curriculum/T3_Advanced/A-UVM-9_Reset_and_Error_Injection/index). It is also practice for two acceptance items of the [M8 project](/projects#project-m8): reset in the middle of a transfer, and injected errors.

You get a UVM bench that works as long as nothing goes wrong. The supplied test does two things to it: it asserts reset in the middle of the traffic, and it sends two requests with bad parity on purpose. The DUT handles both correctly, and the bench reports 12 errors. You repair the bench. It is finished when the test passes on the correct DUT **and** fails on two broken ones.

## What you will practise

- A driver that gives its item back when reset wins, and holds an item that arrives while reset is on.
- A monitor that discards a transfer reset has cut off, and publishes the reset to its subscribers.
- A scoreboard that forgets what reset destroyed and predicts error responses.
- A report catcher that demotes the planned errors and nothing else, with four counts that must agree.
- Finding a gap in a passing bench with a DUT mutant.

## Files

| File | What it is |
|---|---|
| `work/mem_bench_pkg.sv` | **You change this** (steps 2 to 6): the driver, the monitor, the scoreboard, the catcher and one sequence. |
| `work/mem_dut.sv` | The DUT, with two mutants selected by `+MUT=1` and `+MUT=2`. Complete. |
| `work/mem_if.sv` | The request bus and the reset interface. Complete. |
| `work/mem_base_pkg.sv` | The transaction and the supplied sequences. Complete. |
| `work/mem_test_pkg.sv` | The agent, the environment, the virtual sequence and the two tests. Complete. |
| `work/tb_top.sv` | Clock, power-on reset, interfaces and DUT. Complete. |
| `solution/mem_bench_pkg.sv` | A reference solution for the file you change. Open it only after you finish. |

The two `mem_bench_pkg.sv` files declare the same package, so compile one or the other, never both.

## The DUT and the scenario

The DUT is the lesson's 16 x 8-bit memory. One request takes one clock edge, and its response is sampled one edge later.

| Signal or rule | Meaning |
|---|---|
| `valid`, `we`, `addr`, `wdata` | A request, accepted at a rising edge where `valid` is 1 and `rst_n` is 1 |
| `par` | Even parity: a correct requester drives `par` equal to `^{we, addr, wdata}` on every request |
| `rdata`, `err` | The response, one edge after the accept. `err` = 1 means that the request had bad parity and was **ignored**: no write, and `rdata` means nothing |
| `rst_n` | Synchronous, active low. At an edge where it is 0 the DUT accepts nothing, and every address and `rdata` become `00` |
| Reset and responses | If `rst_n` is 0 at the response edge, the transfer is **aborted**: it has no valid response |

`mem_reset_err_test` runs this scenario:

1. `traffic` writes all 16 addresses and starts to read them back.
2. After the 24th rising edge (235 ns) the virtual sequence asserts reset. `rst_n` is sampled 0 at 245, 255 and 265 ns.
3. At 255 ns it kills `traffic` and starts new sequences: `errs` (two requests with bad parity and a read between them), your `after_reset_seq`, which is empty until step 6, and a full write and read pass.

The component `env.pins` (`bus_log`) watches the same pins on its own and applies the reset rule by itself. At the end, the test compares your components with it.

## Step 1: Run the starter

Build and run it with the command in [Running the lab](#running-the-lab). It must fail. Captured from Verilator 5.052 (times are in ps; file names and line numbers are trimmed in every log on this page):

```text
UVM_ERROR ... @ 255000: uvm_test_top.env.pins [BUS_IN_RESET] a request is on the bus while reset is on: the DUT ignores it
UVM_ERROR ... @ 255000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=5 rdata=00, expected rdata=5a
UVM_ERROR ... @ 265000: uvm_test_top.env.agt.mon [MEM_PARITY] bad parity on WRITE addr=2: par=1, expected 0
UVM_ERROR ... @ 265000: uvm_test_top.env.pins [BUS_IN_RESET] a request is on the bus while reset is on: the DUT ignores it
UVM_ERROR ... @ 265000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=6 rdata=00, expected rdata=69
UVM_ERROR ... @ 285000: uvm_test_top.env.agt.mon [MEM_PARITY] bad parity on READ addr=3: par=1, expected 0
UVM_ERROR ... @ 285000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=2 rdata=00, expected rdata=a5
UVM_ERROR ... @ 295000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=3 rdata=00, expected rdata=3c
UVM_INFO ... @ 625000: uvm_test_top [PINS] resets=1 refused=1 aborted=1 completed=54
UVM_ERROR ... @ 625000: uvm_test_top [DRV_COUNT] items the driver released: 0, but the pins showed 1
UVM_ERROR ... @ 625000: uvm_test_top [MON_COUNT] transfers the monitor published: 58, but the pins showed 54
UVM_ERROR ... @ 625000: uvm_test_top [RST_COUNT] resets the scoreboard saw: 0, but the pins showed 1
UVM_ERROR ... @ 625000: uvm_test_top [ERR_ACCOUNT] injected=2 demoted=0 predicted=0 flagged=0
UVM_INFO ... @ 625000: uvm_test_top [RESULT] TEST FAILED: 12 errors
```

Not one of these is a DUT bug. Before you change anything, write down which component causes each line. Two questions to help:

- The first injected write (address 2, `a5`) is on the bus at 265 ns. Does the DUT ever see it?
- The monitor published four transfers too many. Which four?

<details>
<summary>Answers</summary>

**The injected write is lost.** The driver drives it while reset is on, the DUT ignores it, and the driver calls `item_done()` as if it had been accepted. The test then has one injected error fewer than it planned. That is the driver's fault, and `BUS_IN_RESET` points at it.

**The four extra transfers** are the read of 4 (accepted at 235 ns, aborted by the reset), the read of 5 (on the bus at the first reset edge, never accepted), and the read of 6 and the injected write (both driven during reset). The read of 4 causes no mismatch, because its old data `4b` was still on the bus at 245 ns. Only the count shows it.

The other causes: the scoreboard still expects the values from before the reset, it believes a rejected write, and it compares the data of a rejected read. Nobody has told the report server that two `MEM_PARITY` errors are planned.

</details>

## Step 2: The driver

In `mem_drv` (`work/mem_bench_pkg.sv`):

1. **After the accept edge**, look at the sampled reset, `vif.drv_cb.rst_n`. If it is 0, the DUT did not accept the request: call `release_item()` and then `wait_reset_released()`. Otherwise call `item_done()` as before.
2. **`release_item()`** counts the item in `n_released`, prints a `DRV_RESET` message and calls `item_done()`. Without `item_done()` the sequencer believes that the driver still holds the item.
3. **After `get_next_item()`**, wait for the release if reset is on. This item was never on the bus, so hold it and drive it afterwards.

Rerun. Both `BUS_IN_RESET` errors, `DRV_COUNT` and one mismatch are gone, and eight errors are left:

```text
UVM_INFO ... @ 245000: uvm_test_top.env.agt.drv [DRV_RESET] released READ addr=5: reset at its accept edge
UVM_ERROR ... @ 255000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=5 rdata=00, expected rdata=5a
UVM_ERROR ... @ 285000: uvm_test_top.env.agt.mon [MEM_PARITY] bad parity on WRITE addr=2: par=1, expected 0
...
UVM_ERROR ... @ 645000: uvm_test_top [MON_COUNT] transfers the monitor published: 57, but the pins showed 55
...
UVM_INFO ... @ 645000: uvm_test_top [RESULT] TEST FAILED: 8 errors
```

The virtual sequence kills `traffic` at 255 ns, one edge after the driver released its item, and starts `errs` in the same step, while reset is still on. Why does the driver not take the first item of `errs` until 275 ns?

<details>
<summary>Answer</summary>

After the release it waits for the end of the reset before it calls `get_next_item()` again. The sequence simply waits for the driver, so nothing is lost and no sequence has to know about reset.

The wait in point 3 matters when the driver is already blocked in `get_next_item()` as the reset arrives, because the bus is idle. The new sequence's first item then reaches the driver during the reset. The lesson's driver gives such an item back. That does no harm in the lesson's scenario, where the reset always meets a busy bus. Here the first injected error would be lost. You can test it in step 5.

</details>

## Step 3: The monitor

In `mem_mon::run_phase()`, add the reset branch at the top of the loop, right after `@(vif.mon_cb)`:

1. If `rst_n` is sampled 0: at the **first** such edge print a `MON_RESET` message and write `MEM_RST_ASSERTED` to `rst_ap`. At every such edge, set `pending` to null and go to the next edge with `continue`.
2. At the first edge after the reset, write `MEM_RST_RELEASED`.

`in_reset` starts at 1, so the power-on reset is not published as a mid-test reset. Rerun:

```text
UVM_INFO ... @ 245000: uvm_test_top.env.agt.mon [MON_RESET] reset asserted: discarded READ addr=4 (no response yet)
UVM_INFO ... @ 245000: uvm_test_top.env.agt.drv [DRV_RESET] released READ addr=5: reset at its accept edge
UVM_ERROR ... @ 285000: uvm_test_top.env.agt.mon [MEM_PARITY] bad parity on WRITE addr=2: par=1, expected 0
UVM_ERROR ... @ 305000: uvm_test_top.env.agt.mon [MEM_PARITY] bad parity on READ addr=3: par=1, expected 0
UVM_ERROR ... @ 305000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=2 rdata=00, expected rdata=a5
UVM_ERROR ... @ 315000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=3 rdata=00, expected rdata=3c
UVM_ERROR ... @ 645000: uvm_test_top [RST_COUNT] resets the scoreboard saw: 0, but the pins showed 1
UVM_ERROR ... @ 645000: uvm_test_top [ERR_ACCOUNT] injected=2 demoted=0 predicted=0 flagged=0
UVM_INFO ... @ 645000: uvm_test_top [RESULT] TEST FAILED: 6 errors
```

The monitor and the driver act at the same edge, so their two messages may come in the other order on your simulator.

## Step 4: The scoreboard

Two different things are wrong in `mem_sb`, one for each half of the lab.

**Reset, in `write_rst()`.** On `MEM_RST_ASSERTED`:

1. Check the transfers that still wait in `item_fifo`, with `try_get()`. They completed before the reset, so they are real results.
2. Set every entry of `model` to the value the **specification** gives after reset, `00`.
3. Count the reset in `n_resets`.

**Errors, in `check_item()`.** Before the existing checks:

1. Predict the response from the request alone: `err` must be 1 exactly when `t.par` differs from `t.good_par()`.
2. Count the predictions in `n_err_expected` and the responses with `err` = 1 in `n_err_seen`.
3. Report `SCB_ERR_RSP` when the DUT's `err` differs from the prediction.
4. Return without touching the model when the prediction is "rejected".

Rerun. Every mismatch is gone:

```text
UVM_INFO ... @ 245000: uvm_test_top.env.sb [SCB_RESET] reset: model cleared to 00
...
UVM_ERROR ... @ 285000: uvm_test_top.env.agt.mon [MEM_PARITY] bad parity on WRITE addr=2: par=1, expected 0
UVM_ERROR ... @ 305000: uvm_test_top.env.agt.mon [MEM_PARITY] bad parity on READ addr=3: par=1, expected 0
UVM_INFO ... @ 645000: uvm_test_top.env.sb [SCB_SUMMARY] matches=21 mismatches=0 resets=1
UVM_ERROR ... @ 645000: uvm_test_top [ERR_ACCOUNT] injected=2 demoted=0 predicted=2 flagged=2
UVM_INFO ... @ 645000: uvm_test_top [RESULT] TEST FAILED: 3 errors
```

## Step 5: The catcher

The two `MEM_PARITY` reports are correct: the monitor saw bad parity. They are also planned. Do not switch the check off. Write `mem_err_catcher::catch()` so that it demotes a report to `UVM_INFO` only when all three are true:

- its severity is `UVM_ERROR`;
- its ID is `MEM_PARITY`;
- fewer than `expected` reports were demoted before it.

Count each demotion in `n_demoted`, and return `THROW` in every case, so that the report stays in the log. The test adds the catcher to `env.agt.mon` only, and sets `expected` to 2. With step 5 done the run is clean:

```text
UVM_INFO ... @ 285000: uvm_test_top.env.agt.mon [MEM_PARITY] [expected 1 of 2] bad parity on WRITE addr=2: par=1, expected 0
UVM_INFO ... @ 305000: uvm_test_top.env.agt.mon [MEM_PARITY] [expected 2 of 2] bad parity on READ addr=3: par=1, expected 0
UVM_INFO ... @ 645000: uvm_test_top.env.sb [SCB_SUMMARY] matches=21 mismatches=0 resets=1
UVM_INFO ... @ 645000: uvm_test_top [PINS] resets=1 refused=1 aborted=1 completed=55
UVM_INFO ... @ 645000: uvm_test_top [ERR_ACCOUNT] injected=2 demoted=2 predicted=2 flagged=2
UVM_INFO ... @ 645000: uvm_test_top [RESULT] TEST PASSED
Number of demoted UVM_ERROR reports  :    2
UVM_ERROR :    0
UVM_FATAL :    0
```

**Move the reset.** One reset position is one sample. `+RST_EDGE=n` asserts reset after the n-th edge. Any value from 4 to 34 cuts a transfer, and all of them must pass:

```bash
for n in $(seq 4 34); do ./obj_dir/Vtb_top +RST_EDGE=$n | grep 'RESULT\] TEST'; done
```

Then run `+RST_EDGE=40`, where the bus is idle when the reset arrives. The run must end with exactly one error, `NOT_EXERCISED`, which says that this reset did not cut a transfer. If you also see `ERR_ACCOUNT` with `demoted=1 predicted=1 flagged=1`, your driver gave back an item that it should have held (step 2, point 3).

## Step 6: Two DUT mutants

A bench you have never seen fail proves nothing. Predict the result of each run first. No rebuild is needed.

| Mutant | Command | What is broken |
|---|---|---|
| 1 | `./obj_dir/Vtb_top +MUT=1` | A write with bad parity raises `err`, but its data is written anyway |
| 2 | `./obj_dir/Vtb_top +MUT=2` | Reset clears addresses 0 to 7 only |

<details>
<summary>What the bench reports at this point</summary>

**Mutant 1 fails**, as it should. The error accounting is still perfect; the read of address 2 after the rejected write finds the bug.

```text
UVM_ERROR ... @ 305000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=2 rdata=a5, expected rdata=00
UVM_INFO ... @ 645000: uvm_test_top [ERR_ACCOUNT] injected=2 demoted=2 predicted=2 flagged=2
UVM_INFO ... @ 645000: uvm_test_top [RESULT] TEST FAILED: 1 errors
```

**Mutant 2 passes.** Your scoreboard is right about the reset: its model holds `00` at address 8, and the DUT holds `87`. But nothing reads address 8 before the last pass writes it again, so the two are never compared. The stimulus has the gap, not the checker.

```text
UVM_INFO ... @ 645000: uvm_test_top [RESULT] TEST PASSED
```

</details>

Write `after_reset_seq::body()` to close the gap. `send(we, addr, wdata)` sends one request. Then rebuild and run all three again. The correct DUT must pass and both mutants must fail.

<details>
<summary>The captured signatures with the reference solution</summary>

`after_reset_seq` reads all 16 addresses before anything writes them. The correct DUT:

```text
UVM_INFO ... @ 805000: uvm_test_top.env.sb [SCB_SUMMARY] matches=37 mismatches=0 resets=1
UVM_INFO ... @ 805000: uvm_test_top [ERR_ACCOUNT] injected=2 demoted=2 predicted=2 flagged=2
UVM_INFO ... @ 805000: uvm_test_top [RESULT] TEST PASSED
```

Mutant 1, now found twice:

```text
UVM_ERROR ... @ 305000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=2 rdata=a5, expected rdata=00
UVM_ERROR ... @ 345000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=2 rdata=a5, expected rdata=00
UVM_INFO ... @ 805000: uvm_test_top [RESULT] TEST FAILED: 2 errors
```

Mutant 2, one error for each address that reset did not clear:

```text
UVM_ERROR ... @ 405000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=8 rdata=87, expected rdata=00
UVM_ERROR ... @ 415000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=9 rdata=96, expected rdata=00
...
UVM_ERROR ... @ 475000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=f rdata=f0, expected rdata=00
UVM_INFO ... @ 805000: uvm_test_top [RESULT] TEST FAILED: 8 errors
```

</details>

**Then plant one of your own.** In `work/mem_dut.sv`, make the DUT raise `err` for bad writes only: `err <= valid && we && !par_ok;`. Predict which check reports it, rebuild and run. Undo it afterwards.

<details>
<summary>What the reference solution reports for that bug</summary>

```text
UVM_ERROR ... @ 315000: uvm_test_top.env.sb [SCB_ERR_RSP] READ addr=3 rdata=00 par=1: err=0, expected err=1
UVM_ERROR ... @ 805000: uvm_test_top [ERR_ACCOUNT] injected=2 demoted=2 predicted=2 flagged=1
UVM_INFO ... @ 805000: uvm_test_top [RESULT] TEST FAILED: 2 errors
```

`flagged` is the only count that comes from the DUT, so it is the only one that moves.

</details>

## Step 7: See a broad catcher hide a bug

`mem_broad_test` runs the same scenario with a catcher that somebody wrote in a hurry: it demotes every `UVM_ERROR`, and it is added to every reporter. On the correct DUT it passes, which is why nobody noticed. Now run it on the broken one:

```bash
./obj_dir/Vtb_top +UVM_TESTNAME=mem_broad_test +MUT=1
```

```text
UVM_INFO ... @ 285000: uvm_test_top.env.agt.mon [MEM_PARITY] bad parity on WRITE addr=2: par=1, expected 0
UVM_INFO ... @ 305000: uvm_test_top.env.agt.mon [MEM_PARITY] bad parity on READ addr=3: par=1, expected 0
UVM_INFO ... @ 305000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=2 rdata=a5, expected rdata=00
UVM_INFO ... @ 345000: uvm_test_top.env.sb [SCB_MISMATCH] READ addr=2 rdata=a5, expected rdata=00
UVM_INFO ... @ 805000: uvm_test_top [ERR_ACCOUNT] injected=2 demoted=4 predicted=2 flagged=2
UVM_INFO ... @ 805000: uvm_test_top [RESULT] TEST PASSED
Number of demoted UVM_ERROR reports  :    5
UVM_ERROR :    0
```

Two questions:

- `ERR_ACCOUNT` compared 4 with 2 and reported an error. Why did the run still pass?
- Which line of this log could a regression script check, so that such a run fails?

<details>
<summary>Answers</summary>

**The catcher demoted that error too.** `ERR_ACCOUNT` was raised as a `UVM_ERROR`, and the catcher sits on every reporter. That is the fifth demotion: two `MEM_PARITY`, two `SCB_MISMATCH` and one `ERR_ACCOUNT`. A check that runs inside the simulation is no protection against a catcher that can silence it.

**The catcher summary.** `Number of demoted UVM_ERROR reports` must be 2, the number of planned injections. The script reads it from the log, outside the catcher's reach. The second protection is the mutant itself: a regression that also runs `+MUT=1`, and requires that run to fail, finds the broad catcher.

</details>

## Running the lab

You need a simulator that runs UVM and uvm-core 2020.3.1. The [simulator setup page](/practice/setup) shows how to get both for free.

**Free tool: Verilator.** Set `UVM_HOME` to your uvm-core folder and run from the lab folder:

```bash
verilator --binary -j 4 -Wno-fatal -Wno-lint -Wno-style --timescale 1ns/1ps +define+UVM_NO_DPI \
  -I$UVM_HOME/src $UVM_HOME/src/uvm_pkg.sv \
  work/mem_dut.sv work/mem_if.sv work/mem_base_pkg.sv work/mem_bench_pkg.sv work/mem_test_pkg.sv work/tb_top.sv --top-module tb_top
./obj_dir/Vtb_top
```

For the reference solution, replace `work/mem_bench_pkg.sv` with `solution/mem_bench_pkg.sv`. With a commercial simulator, compile the same files in the same order with its UVM switch; the plusargs are the same. The lab was run on Verilator only.

- **Build time.** Compiling uvm-core takes minutes, not seconds. The mutants, the reset position and the test are chosen at run time, so rebuild only after you edit a file.
- **Two warnings are expected.** `UVM_NO_DPI` builds uvm-core without its C code, and the library warns about it twice (`NO_DPI_USED` and `NO_VISIT_CHECK`).
- **Two reset variables.** `rst_if` keeps the power-on reset and the test's reset apart and combines them into `rst_n`. The lesson uses one variable for both. In Verilator 5.052 a drive through the clocking block does not reach a variable that a module also assigns.

## When something goes wrong

| Symptom | Look at |
|---|---|
| `Get_next_item called twice without item_done` | The driver goes back to `get_next_item()` without `item_done()`: `release_item()` must call it |
| `Item_done() called with no outstanding requests` | The driver calls `item_done()` twice for one item: once in `release_item()` and once after it |
| `BUS_IN_RESET` | The driver drives while reset is on: it does not wait after the release, or after `get_next_item()` |
| `MON_COUNT` one too high | The monitor stops capturing during reset, but still publishes the request from the edge before |
| `RST_COUNT` 0 instead of 1 | The monitor never writes to `rst_ap`, or `write_rst()` does not count |
| `RST_COUNT` more than 1 | The monitor publishes the reset at every reset edge, not only at the first |
| `SCB_MISMATCH` right after the reset with an old value | `write_rst()` does not clear the model |
| `MEM_PARITY` is still an error, or `demoted=0` | `catch()` compares the wrong ID or severity, or never calls `set_severity()` |
| `NOT_EXERCISED` | `+RST_EDGE` puts the reset outside the traffic: use 4 to 34 |

## Completion checklist

- [ ] The driver gives back a request that reset refused, with `item_done()`, and loses no item that arrives during reset.
- [ ] The monitor publishes no transfer that reset aborted, and publishes each reset once.
- [ ] The scoreboard checks completed transfers before it clears its model, and predicts `err` from the request alone.
- [ ] The catcher tests severity, ID and count, and the two demoted reports are still in the log.
- [ ] The test ends with `TEST PASSED` for every `+RST_EDGE` from 4 to 34, and `ERR_ACCOUNT` shows four equal counts.
- [ ] Mutants 1 and 2 both end with `TEST FAILED`, and I can say why mutant 2 passed before step 6.
- [ ] I have seen my own planted bug fail.
- [ ] I can explain why `mem_broad_test` passes on a broken DUT, and name two protections against it.

## References

- IEEE 1800.2-2020: §6.6 `uvm_report_catcher` (§6.6.3.2 `get_severity`, §6.6.3.5 `get_id`, §6.6.4.1 `set_severity`, §6.6.5 `catch`); §14.2.5.11 `kill`; Annex B.5.22 `` `uvm_analysis_imp_decl ``.
- IEEE 1800-2023: §14.13 input sampling; §14.16 synchronous drives.
- uvm-core 2020.3.1: `src/seq/uvm_sequencer.svh` (the two `item_done()` errors in the table) and `src/base/uvm_report_catcher.svh` (the catcher summary).
- Lessons: [A-UVM-9](/curriculum/T3_Advanced/A-UVM-9_Reset_and_Error_Injection/index) for every technique in this lab, and [A-UVM-6](/curriculum/T3_Advanced/A-UVM-6_Scoreboards_and_Reference_Models/index) for scoreboards.
