# Lab: Build a register model

This lab belongs to module A-UVM-4B. Do it after [A-UVM-4A: RAL Fundamentals](/curriculum/T3_Advanced/A-UVM-4A_RAL_Fundamentals/index) and [A-UVM-4B: Advanced RAL Techniques](/curriculum/T3_Advanced/A-UVM-4B_Advanced_RAL_Techniques/index). It is milestone M7 of the course: a register-integrated environment with an explicit predictor, which is proven to fail when the design or the prediction is broken.

The [RAL mirror bug lab](/practice/lab/ral-mirror-bug) gives you a finished bench to debug. Here the design, the APB agent and the tests are supplied, and you write everything between them: the register classes, the adapter, the predictor connection and two register sequences. The bench is finished when `m7_test` runs clean **and** three mutants fail.

## What you will practise

- Turning a register table into `uvm_reg` classes: access policy, reset value and the volatile setting of every field.
- An adapter whose `reg2bus()` and `bus2reg()` match a real driver, with `PSLVERR` reported as `UVM_NOT_OK`.
- Explicit prediction: a `uvm_reg_predictor` fed by the bus monitor, with auto prediction off.
- `uvm_reg_hw_reset_seq`, what it proves and what it does not.
- A write-1-to-clear (W1C) test that can tell a W1C bit from a plain read-write bit.

## Files

| File | What it is |
|---|---|
| `work/apb_reg_block.sv` | The DUT, with two mutants selected by `+MUT=1` and `+MUT=2`. Complete. |
| `work/apb_agent.sv` | The APB interface, the event interface and the APB agent. Complete. |
| `work/reg_model_pkg.sv` | **You write this** (steps 2 and 7): the register classes and the block. |
| `work/reg_env_pkg.sv` | **You write this** (steps 3, 4, 5 and 7): the adapter, the environment's connections and two sequences. |
| `work/m7_support.svh` | The base class of your sequences, and `access_log`, which reports what the bus never saw. Complete. |
| `work/m7_tests.svh` | The three tests, with the third mutant. Complete. |
| `work/tb_top.sv` | Clock, reset, interfaces and DUT. Complete. |
| `solution/` | One reference solution for the two files you write. Open it only after you finish. |

The two packages in `solution/` have the same names as yours, so compile one pair or the other, never both.

## The DUT: `apb_reg_block`

Four 32-bit registers behind an APB port that has `PREADY` and `PSLVERR` but no `PSTRB` and no `PPROT`. A write takes one wait state and a read takes none.

| Offset | Register | Field | Bits | Access | Reset | Behaviour |
|---|---|---|---|---|---|---|
| `'h00` | `CTRL` | `EN` | [0] | read-write | 0 | Lets `EVT_COUNT` count |
| | | `IRQ_EN` | [1] | read-write | 0 | Lets the `irq` output rise |
| | | `PRIO` | [7:4] | read-write | `'h5` | Stored only |
| `'h04` | `STATUS` | `IRQ` | [0] | read-only | 0 | The level of the `irq` output: 1 while `IRQ_EN` is 1 and any `INT_STATUS` bit is 1 |
| | | `VER` | [7:4] | read-only | `'h2` | A constant |
| `'h08` | `INT_STATUS` | `EVT0` | [0] | write 1 to clear | 0 | Hardware sets it at an edge where event input 0 is 1 |
| | | `EVT1` | [1] | write 1 to clear | 0 | The same, for event input 1 |
| `'h0C` | `EVT_COUNT` | `COUNT` | [7:0] | read-only | 0 | Hardware adds 1 at each edge where any event input is 1 and `EN` is 1 |

- All other bits read as 0 and ignore writes.
- Writing 0 to an `INT_STATUS` bit has no effect. If an event and a clear arrive at the same edge, the event wins.
- An access to any other address ends with `PSLVERR` = 1 and changes nothing.

The event inputs are the hardware side of the block. In a sequence, `evt_vif.pulse(2'b11)` holds both at 1 for exactly one clock edge.

## Step 1: Run the starter

Build the starter with the command in [Running the lab](#running-the-lab) and run it. It must fail. Captured from Verilator 5.052 (file names and line numbers are trimmed in every log on this page):

```text
UVM_INFO @ 0: reporter [RNTST] Running test m7_test...
UVM_ERROR ... @ 0: uvm_test_top [NO_MODEL] m7_reg_block has no CTRL register
UVM_ERROR ... @ 0: uvm_test_top [NO_MODEL] m7_reg_block has no STATUS register
UVM_ERROR ... @ 0: uvm_test_top [NO_MODEL] m7_reg_block has no INT_STATUS register
UVM_ERROR ... @ 0: uvm_test_top [NO_MODEL] m7_reg_block has no EVT_COUNT register
UVM_FATAL ... @ 0: uvm_test_top [NO_MODEL] the register model is not complete
UVM_ERROR :    4
UVM_FATAL :    1
```

Every `UVM_ERROR` names something your model does not have yet. The test checks this before it starts, so that an unfinished model stops with a message and not at a null handle.

## Step 2: The register classes and the block

In `work/reg_model_pkg.sv`:

1. In each register's `build()`, create every field with the factory and call `configure()` with the size, position, access policy, volatile setting and reset value from the table.
2. In `m7_reg_block::build()`, create each register, call its `configure(this)` and then its `build()`; create `default_map` with base 0, 4 bytes, little endian; add the four registers at their offsets; and call `lock_model()` last.

Leave `HOLE` alone until step 7.

The hard question is the volatile argument. Decide it for each field before you open the answer: which fields can change with no bus access, and which of those do you still want `mirror(status, UVM_CHECK)` to compare?

<details>
<summary>Answer: volatile for IRQ and COUNT, not for EVT0 and EVT1</summary>

`STATUS.IRQ` and `EVT_COUNT.COUNT` follow the hardware, so the model cannot know their value at any moment: volatile. In uvm-core 2020.3.1, `configure()` turns the compare of a volatile field off, so `mirror(status, UVM_CHECK)` never reports it.

Hardware sets `EVT0` and `EVT1` too, but only on an event that the test itself causes. The test can read the register after the event, which brings the mirror up to date, and from then on the mirror must be right. Make them volatile and the model stops comparing them, which is exactly the check that finds mutant 2 in step 6.

`VER` is read-only but constant, so it is not volatile and it is always compared.

</details>

Rerun. With a complete model the run gets further and stops at the next thing you have not written:

```text
UVM_FATAL ... @ 0: uvm_test_top [NO_SEQUENCER] default_map has no sequencer or no adapter
```

## Step 3: The adapter, and the reset sequence

In `work/reg_env_pkg.sv`:

1. **`apb_reg_adapter::new`.** Set `supports_byte_enable` and `provides_responses`. Read `apb_driver` in `work/apb_agent.sv` first: does the port have byte strobes, and does the driver send a separate response item?
2. **`reg2bus()`.** Copy the kind, address and data of `rw` into the `apb_item`.
3. **`bus2reg()`.** Cast the item, then fill in `rw.kind`, `rw.addr`, `rw.data` (write data for a write, read data for a read) and `rw.status`. `slverr` must become `UVM_NOT_OK`; read data with an X should become `UVM_HAS_X`.
4. **`m7_env`.** Create the adapter in `build_phase`. In `connect_phase`, call `set_sequencer()` on `regs.default_map` with the agent's sequencer and your adapter, and leave auto prediction off (`set_auto_predict(0)`).

`m7_test` starts `uvm_reg_hw_reset_seq` first. It sets the model to its reset values and calls `mirror(status, UVM_CHECK)` on each register that has something to compare. Your log should now show it at work, followed by six errors from `access_log`:

```text
UVM_INFO ... @ 0: reporter@@rst [uvm_reg_hw_reset_seq] Verifying reset value of register regs.CTRL in map "regs.default_map"...
UVM_INFO ... @ 55000: reporter@@rst [uvm_reg_hw_reset_seq] Verifying reset value of register regs.STATUS in map "regs.default_map"...
UVM_WARNING ... @ 55000: reporter [UVM/FLD/GET_MIRRORED_VAL/VOL] Mirrored value returned for volatile field "regs.STATUS.IRQ" may not reflect the actual current value.
UVM_INFO ... @ 95000: reporter@@rst [uvm_reg_hw_reset_seq] Verifying reset value of register regs.INT_STATUS in map "regs.default_map"...
UVM_INFO ... @ 135000: uvm_test_top.env.seen [SEEN] 3 APB transfers
UVM_ERROR ... @ 135000: uvm_test_top.env.seen [NOT_EXERCISED] the bus never saw a CTRL write of a value other than its reset value
...
UVM_INFO ... @ 135000: uvm_test_top [RESULT] TEST FAILED: 6 errors
```

Two questions before you go on:

- The model has four registers. Why does the sequence verify only three?
- There is no predictor yet. Why does the reset check pass?

<details>
<summary>Answers</summary>

**Three registers.** The only field of `EVT_COUNT` is volatile, so nothing in it is compared and the sequence skips the register. The built-in sequence says nothing about the reset value of a counter. Step 5 covers it: after one event the count must be exactly 1.

**No predictor.** The sequence calls `model.reset()`, which sets the mirror to the reset values without any bus access. The DUT holds the same values, so every comparison matches. Nothing has written a register yet, so nobody has needed a prediction. A clean reset sequence is no evidence that prediction works.

The warning is about `STATUS`: `mirror()` with `UVM_CHECK` reads the mirrored value of the whole register, and one of its fields is volatile. `VER` is still compared. The warning is expected in every run of this lab.

</details>

## Step 4: See a stale mirror, then connect the predictor

**First the sequence, without a predictor.** Write `ctrl_seq::body()`:

1. Write `CTRL` with `'hA3`, a value that differs from the reset value `'h50` in every field.
2. Call `mirror(status, UVM_CHECK)` on `CTRL`.
3. Print the two values the model holds with `show("after write 'hA3", regs.CTRL)`.
4. Call `regs.CTRL.PRIO.set('h7)` and `show()` again.
5. Call `regs.CTRL.update(status)`, `show()` again, and finish with a second `mirror(status, UVM_CHECK)`.

Pass the status of every register call to `check_ok()`. Run it before you write the predictor:

```text
UVM_ERROR ... @ 225000: reporter [RegModel] Register "regs.CTRL" value read from DUT (0x00000000000000a3) does not match mirrored value (0x0000000000000050) (valid bit mask = 0x00000000000000f3)
UVM_INFO ... @ 225000: reporter [RegModel] Field EN (regs.CTRL[0:0]) mismatch read=1'h1 mirrored=1'h0
UVM_INFO ... @ 225000: reporter [RegModel] Field IRQ_EN (regs.CTRL[1:1]) mismatch read=1'h1 mirrored=1'h0
UVM_INFO ... @ 225000: reporter [RegModel] Field PRIO (regs.CTRL[7:4]) mismatch read=4'ha mirrored=4'h5
UVM_INFO ... @ 225000: reporter@@c [VALUES] CTRL after write 'hA3: desired='ha3 mirrored='h50
```

The DUT did what it was told. The model is wrong, because nobody told it. Writing `'h50`, the reset value, would have hidden this: the stale mirror and the DUT would have agreed by accident.

**Now the predictor.** Create `predictor` with the factory in `build_phase`. In `connect_phase`, set `predictor.map` to `regs.default_map` and `predictor.adapter` to your adapter, and connect `agt.ap` to `predictor.bus_in`. Rerun:

```text
UVM_INFO ... @ 225000: reporter@@c [VALUES] CTRL after write 'hA3: desired='ha3 mirrored='ha3
UVM_INFO ... @ 225000: reporter@@c [VALUES] CTRL after PRIO.set('h7): desired='h73 mirrored='ha3
UVM_INFO ... @ 275000: reporter@@c [VALUES] CTRL after update(): desired='h73 mirrored='h73
```

Four `NOT_EXERCISED` errors are left, all about `INT_STATUS`.

Write two or three sentences that explain desired value and mirrored value, using the three lines from **your** log. Then compare.

<details>
<summary>One possible explanation</summary>

The mirrored value is what the model believes the DUT holds. The desired value is what the test wants it to hold. `write()` moves both. `set()` moves only the desired value and sends nothing: at 225 ns the two values differ and no transfer has happened. `update()` sees the difference, sends one write, and the predictor moves the mirror when the monitor reports that write, so at 275 ns they are equal again.

</details>

## Step 5: The W1C test

Write `w1c_seq::body()`. `ctrl_seq` left `EN` and `IRQ_EN` at 1.

1. Raise both events with `evt_vif.pulse(2'b11)`.
2. **Read** `INT_STATUS` and compare the value with `'h3` using `check_value()`. Do not start with `mirror(status, UVM_CHECK)`: hardware set the bits, no bus transfer told the model, and the check would fail on a correct DUT.
3. Write `'h0`, then `mirror(status, UVM_CHECK)`: both bits must still be set.
4. Write `'h1`, then `mirror(status, UVM_CHECK)`: `EVT0` must be cleared and `EVT1` must not.
5. Read `EVT_COUNT` and `STATUS` and compare each with the value the specification gives. Work the two values out before you write them.

The complete run:

```text
UVM_INFO @ 0: reporter [RNTST] Running test m7_test...
UVM_INFO ... @ 0: uvm_test_top [TEST] Running uvm_reg_hw_reset_seq
UVM_INFO ... @ 135000: uvm_test_top [TEST] Running ctrl_seq
UVM_INFO ... @ 225000: reporter@@c [VALUES] CTRL after write 'hA3: desired='ha3 mirrored='ha3
UVM_INFO ... @ 225000: reporter@@c [VALUES] CTRL after PRIO.set('h7): desired='h73 mirrored='ha3
UVM_INFO ... @ 275000: reporter@@c [VALUES] CTRL after update(): desired='h73 mirrored='h73
UVM_INFO ... @ 315000: uvm_test_top [TEST] Running w1c_seq
UVM_INFO ... @ 645000: uvm_test_top.env.seen [SEEN] 14 APB transfers
UVM_INFO ... @ 645000: uvm_test_top [RESULT] TEST PASSED
UVM_WARNING :    3
UVM_ERROR :    0
UVM_FATAL :    0
```

Times are in ps. If your sequences make a different number of accesses, your end time and transfer count differ; the last four lines must not, except that each extra `mirror(status, UVM_CHECK)` on a register with a volatile field adds one warning.

<details>
<summary>The values for EVT_COUNT and STATUS</summary>

`EVT_COUNT` is `'h1`: both events were high at the same single edge, and the counter counts edges, not events. It also shows that the counter started from 0. `STATUS` is `'h21`: `VER` is `'h2`, and `IRQ` is 1 because `IRQ_EN` is 1 and `EVT1` is still pending.

</details>

## Step 6: Prove that the bench can fail

A check you have never seen fail is no evidence. Predict which check catches each mutant, at which register, then run it. No rebuild is needed.

| Mutant | Command | What is broken |
|---|---|---|
| 1 | `./obj_dir/Vtb_top +MUT=1` | `CTRL.PRIO` resets to 0 |
| 2 | `./obj_dir/Vtb_top +MUT=2` | `INT_STATUS` is plain read-write |
| 3 | `./obj_dir/Vtb_top +UVM_TESTNAME=m7_no_predict_test` | The predictor predicts nothing, as if `bus_in` were not connected |

<details>
<summary>The captured signatures</summary>

**Mutant 1: one error, from the reset sequence.** `ctrl_seq` cannot see it, because it writes `CTRL` before it checks.

```text
UVM_ERROR ... @ 55000: reporter [RegModel] Register "regs.CTRL" value read from DUT (0x0000000000000000) does not match mirrored value (0x0000000000000050) (valid bit mask = 0x00000000000000f3)
UVM_INFO ... @ 55000: reporter [RegModel] Field PRIO (regs.CTRL[7:4]) mismatch read=4'h0 mirrored=4'h5
UVM_INFO ... @ 645000: uvm_test_top [RESULT] TEST FAILED: 1 errors
```

**Mutant 2: two errors, from `w1c_seq`.** Writing 0 cleared both bits, then writing 1 set one.

```text
UVM_ERROR ... @ 475000: reporter [RegModel] Register "regs.INT_STATUS" value read from DUT (0x0000000000000000) does not match mirrored value (0x0000000000000003) (valid bit mask = 0x0000000000000003)
UVM_ERROR ... @ 565000: reporter [RegModel] Register "regs.INT_STATUS" value read from DUT (0x0000000000000001) does not match mirrored value (0x0000000000000000) (valid bit mask = 0x0000000000000003)
UVM_INFO ... @ 645000: uvm_test_top [RESULT] TEST FAILED: 2 errors
```

The second mirrored value is 0 and not 2, because the read at 475 ns told the model that the register held 0.

**Mutant 3: four errors, from both sequences.** The reset sequence passes, as it did in step 3.

```text
UVM_ERROR ... @ 225000: reporter [RegModel] Register "regs.CTRL" value read from DUT (0x00000000000000a3) does not match mirrored value (0x0000000000000050) (valid bit mask = 0x00000000000000f3)
UVM_ERROR ... @ 315000: reporter [RegModel] Register "regs.CTRL" value read from DUT (0x0000000000000073) does not match mirrored value (0x0000000000000050) (valid bit mask = 0x00000000000000f3)
UVM_ERROR ... @ 475000: reporter [RegModel] Register "regs.INT_STATUS" value read from DUT (0x0000000000000003) does not match mirrored value (0x0000000000000000) (valid bit mask = 0x0000000000000003)
UVM_ERROR ... @ 565000: reporter [RegModel] Register "regs.INT_STATUS" value read from DUT (0x0000000000000002) does not match mirrored value (0x0000000000000000) (valid bit mask = 0x0000000000000003)
UVM_INFO ... @ 645000: uvm_test_top [RESULT] TEST FAILED: 4 errors
```

</details>

If a mutant passes, your bench has a gap. Mutant 3 passes, for example, when the environment builds the predictor with `new()` instead of the factory (the mutant is a factory override), or when auto prediction is on.

**Then plant one of your own.** In `work/apb_reg_block.sv`, make a write of 1 to either `INT_STATUS` bit clear both bits. Predict, rebuild and run. Undo it afterwards.

<details>
<summary>What the reference solution reports for that bug</summary>

```text
UVM_ERROR ... @ 565000: reporter [RegModel] Register "regs.INT_STATUS" value read from DUT (0x0000000000000000) does not match mirrored value (0x0000000000000002) (valid bit mask = 0x0000000000000003)
UVM_INFO ... @ 565000: reporter [RegModel] Field EVT1 (regs.INT_STATUS[1:1]) mismatch read=1'h0 mirrored=1'h1
UVM_ERROR ... @ 645000: reporter@@w [VALUE] STATUS while EVT1 is pending: read 'h20, expected 'h21
UVM_INFO ... @ 645000: uvm_test_top [RESULT] TEST FAILED: 2 errors
```

A test that raised only one event, or cleared both bits with one write, would miss it.

</details>

## Step 7: An address the DUT does not decode

The DUT answers an unmapped address with `PSLVERR`. Your adapter must turn that into `UVM_NOT_OK`.

1. Finish `hole_reg`, create `HOLE` in the block and add it to the map at `'h10`.
2. Rebuild and run `m7_test` again. It is no longer clean:

```text
UVM_ERROR ... @ 175000: reporter@@rst [uvm_reg_hw_reset_seq] Status was UVM_NOT_OK when reading reset value of register "regs.HOLE" through map "regs.default_map".
UVM_INFO ... @ 685000: uvm_test_top [RESULT] TEST FAILED: 1 errors
```

3. The built-in sequence is right to complain, so keep it away from `HOLE`: in `m7_env::build_phase`, after `regs.build()`, set the bit resource `NO_REG_TESTS` for the scope `{"REG::", regs.HOLE.get_full_name()}`. `m7_test` is clean again.
4. Run the test that reaches `HOLE` on purpose:

```text
UVM_WARNING ... @ 55000: reporter [PREDICT_NOK] status UVM_NOT_OK; skip prediction.
UVM_INFO ... @ 65000: uvm_test_top [DECODE] HOLE.write returned UVM_NOT_OK, as expected
UVM_WARNING ... @ 95000: reporter [PREDICT_NOK] status UVM_NOT_OK; skip prediction.
UVM_INFO ... @ 105000: uvm_test_top [DECODE] HOLE.read returned UVM_NOT_OK, as expected
UVM_INFO ... @ 105000: uvm_test_top [RESULT] TEST PASSED
```

The `PREDICT_NOK` warnings come from the predictor: it does not move the mirror for a transfer that failed.

## Running the lab

You need a simulator that runs UVM and uvm-core 2020.3.1. The [simulator setup page](/practice/setup) shows how to get both for free.

**Free tool: Verilator.** Set `UVM_HOME` to your uvm-core folder and run from the lab folder:

```bash
verilator --binary -j 4 -Wno-fatal -Wno-lint -Wno-style --timescale 1ns/1ps +define+UVM_NO_DPI -Iwork \
  -I$UVM_HOME/src $UVM_HOME/src/uvm_pkg.sv \
  work/apb_reg_block.sv work/apb_agent.sv work/reg_model_pkg.sv work/reg_env_pkg.sv work/tb_top.sv --top-module tb_top
./obj_dir/Vtb_top
```

The same program runs a mutant or another test:

```bash
./obj_dir/Vtb_top +MUT=1
./obj_dir/Vtb_top +UVM_TESTNAME=m7_decode_test
```

For the reference solution, replace `work/reg_model_pkg.sv` and `work/reg_env_pkg.sv` with the files of the same name in `solution/`. With a commercial simulator, compile the same files in the same order with its UVM switch, with `work/` on the include path; the plusargs are the same.

- **Build time.** Compiling uvm-core takes minutes, not seconds. The mutants and the test are chosen at run time, so rebuild only after you edit a file.
- **The other two warnings.** `UVM_NO_DPI` builds uvm-core without its C code, and the library warns about it twice (`NO_DPI_USED` and `NO_VISIT_CHECK`). With the volatile-field warning from step 3 that makes the three warnings of a clean run. Without DPI there is no backdoor access, and this lab uses none.
- **No X.** Verilator has two-state signals, so the `UVM_HAS_X` branch of your adapter never runs there. Keep it for four-state simulators.

## When something goes wrong

| Symptom | Look at |
|---|---|
| `UVM_NOT_OK` on every access | `bus2reg()`: the starter sets that status until you replace the line |
| Every read returns 0, starting with the reset check of `CTRL` | `bus2reg()` copies `wdata` for reads too, and `reg2bus()` left 0 there |
| Every access reaches `CTRL` | `reg2bus()` does not set `addr` |
| The run hangs until the 100 us timeout | `provides_responses` is 1, but this driver sends no response item |
| `[REG/WRITE/NULL] write: adapter handle is null` | `predictor.adapter` is not set |
| `CTRL` is right, and `INT_STATUS` fails after the write of 0 and again after the write of 1, on the correct DUT | The access policy: with `"RW"` instead of `"W1C"`, the model predicts that the register stores what was written |
| `NOT_EXERCISED` | The named access never reached the bus: a sequence is empty, or an access is missing or out of order |

## Completion checklist

- [ ] Every field has the size, position, policy, reset value and volatile setting of the table, and I can defend the volatile choice for `EVT0` and `EVT1`.
- [ ] The adapter reports `PSLVERR` as `UVM_NOT_OK`, and every register call's status is checked.
- [ ] Auto prediction is off, and the predictor is created with the factory and connected to the agent's analysis port.
- [ ] `m7_test` ends with `TEST PASSED`, `UVM_ERROR : 0` and `UVM_FATAL : 0`.
- [ ] I have seen mutants 1, 2 and 3 fail, and my own bug.
- [ ] `m7_decode_test` passes, and `m7_test` is still clean with `HOLE` in the model.
- [ ] I have explained desired value and mirrored value with lines from my own log.

Ready for more? The [M7 project](/projects#project-m7) lists stretch goals for the same block: backdoor access, a bit-bash run with exclusions and register coverage.

## References

- IEEE 1800.2-2020: §18.5.3.2 `uvm_reg_field::configure`; §18.2.3.6 `set_sequencer`; §18.2.5.2 `set_auto_predict`; §18.4.4.14 `mirror`; §19.2.1 `uvm_reg_adapter`; §19.3 `uvm_reg_predictor`; Annex E.1 `uvm_reg_hw_reset_seq` and the `NO_REG_TESTS` resource.
- uvm-core 2020.3.1: `src/reg/uvm_reg_field.svh` (a volatile field is not compared), `src/reg/sequences/uvm_reg_hw_reset_seq.svh` (which registers are skipped) and `src/reg/uvm_reg.svh` (`PREDICT_NOK`).
- Arm IHI 0024C, *AMBA APB Protocol Specification*: §3.4 error response.
- Lessons: [A-UVM-4B: Explicit vs. Implicit Prediction](/curriculum/T3_Advanced/A-UVM-4B_Advanced_RAL_Techniques/explicit-vs-implicit), [A-UVM-4B: Built-in RAL Sequences](/curriculum/T3_Advanced/A-UVM-4B_Advanced_RAL_Techniques/built-in-ral-sequences), [B-APB-1: APB Protocol and Verification](/curriculum/T3_Advanced/B-APB-1_APB_Protocol_and_Verification/index).
