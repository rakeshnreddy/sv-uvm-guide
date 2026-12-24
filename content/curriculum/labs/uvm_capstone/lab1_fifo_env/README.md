# Lab: Mini UVM FIFO Environment Capstone

## Scenario

You are handed a small packet FIFO DUT and asked to build its first complete UVM environment. The lab is small enough to finish in one sitting, and it has every part a block-level environment needs: a sequence item, sequences, a sequencer, a driver, a monitor, an active agent, an analysis-FIFO scoreboard with end-of-test accounting, a coverage subscriber, an environment, and a test that swaps the stimulus through a factory override. In the last step you reuse the same agent, passive, in a second bench where an RTL block drives the FIFO.

The DUT has an optional injected bug. When `INJECT_FIFO_BUG` is defined, popping `8'hA5` while another word is queued returns the next word instead of the front one. A complete environment catches this from the log alone, without a waveform.

This lab is the hands-on part of the lesson "Your First Complete UVM Testbench" (`/curriculum/T2_Intermediate/I-UVM-3C_First_Complete_Testbench/index`). That lesson builds the same architecture for a different DUT, file by file, and teaches the four bring-up failures you are likely to meet here. Do it first.

## Objectives

1. Complete the sequences and the active FIFO agent: `fifo_base_seq` and `fifo_capstone_seq`, `fifo_driver`, `fifo_monitor` and `fifo_agent`. The transaction (`fifo_txn`), the sequencer type and the interface are already complete.
2. Feed the monitor's stream, promoted to the agent's `ap`, into the scoreboard's `observed_export` and the coverage subscriber, then write the reference-queue checks, the `check_phase` accounting and the `SCB_SUMMARY` line.
3. Use a factory override so that the test creates `fifo_base_seq` but runs `fifo_capstone_seq`, and end the test with an objection and a drain time, not a fixed delay.
4. Prove the scoreboard catches the injected FIFO ordering bug, and that the fixed DUT gives a clean run with full coverage.
5. Reuse the same agent class, unchanged, as a passive agent in a second bench: only its monitor is built, and the scoreboard still checks every pop that the RTL makes.

## Files

- `testbench.sv`: the starter, with TODOs. This is the file you edit and run for steps 1 to 4.
- `passive_testbench.sv`: the step 5 starter, with TODOs: the second bench. It includes `testbench.sv`, so it uses your agent and scoreboard exactly as they are.
- `lab.json`: the lab metadata and steps.
- The reference solutions, `solution.sv` and `passive_solution.sv`, are unlocked separately on the lab page. Compare with them only after your own runs give the expected signatures.

## Before you start: the monitor's clocking block

The interface is complete, and its `monitor_cb` comments matter. Sample everything that decides whether a push or pop is accepted (`push`, `pop`, `din`, `full`, `empty`, `level`) with the default `#1step` skew: those are the values the DUT's flip-flops used at the edge. Sample `dout` with `#0`: the DUT registers it at the same edge as the pop, and `#0` samples after that edge's nonblocking updates (IEEE 1800-2023 §14.4, §14.13). An earlier version of this lab sampled everything with `#0`, so the monitor read `full` and `empty` *after* each push or pop and misclassified the transfers that filled or emptied the FIFO.

| Signal in `monitor_cb` | Skew | Why |
|---|---|---|
| `push`, `pop`, `din` | `#1step` | The request the DUT's flip-flops capture at this edge. |
| `full`, `empty`, `level` | `#1step` | They decide whether this edge's push or pop is accepted, so the monitor needs their value *before* the edge. With `#0` it sees the state after the transfer. |
| `dout` | `#0` | The DUT registers the popped word at the same edge as the pop. With `#1step` the monitor would see the previous word. |

Picture it for one pop, at an edge where the FIFO holds a single word, `A5`, and the last word popped before it was `3C`:

| At the pop edge | `#1step` sees (before the edge) | `#0` sees (after the edge's nonblocking updates) | The monitor uses |
|---|---|---|---|
| `pop` | 1 | 1 | either: the driver's next drive lands later, in the Re-NBA region |
| `empty` | 0: the pop is accepted | 1: the pop looks refused | `#1step` |
| `level` | 1 | 0 | `#1step` |
| `dout` | `3C`, the previous word | `A5`, the word this pop returns | `#0` |

The same rule is taught, with a FIFO `full` flag as the example, in the expert item on monitor sampling skew in the lesson "Component Roles and the Testbench Hierarchy" (`/curriculum/T2_Intermediate/I-UVM-2A_Component_Roles/index`). The lesson "Your First Complete UVM Testbench" uses `#1step` for every input because its memory's read data arrives one edge later.

## Run instructions

Simulator switches vary by vendor. You need:

1. uvm-core 2020.3.1 (IEEE 1800.2-2020): your simulator's built-in UVM library, or `src/uvm_pkg.sv` with `src` on the include path (plus `src/dpi/uvm_dpi.cc`, or define `UVM_NO_DPI`).
2. A default time unit and precision of 1 ns / 1 ps for files that declare none, such as `uvm_pkg`. The lab file declares `timeunit 1ns; timeprecision 1ps;`, and IEEE 1800-2023 §3.14.2.3 makes it an error for some design elements to have a time unit and others not. It also makes the test's `10ns` drain time and `100us` timeout mean what they say.

```bash
# Bug-exposure run: must report exactly one scoreboard mismatch.
<simulator_uvm_command> +define+INJECT_FIFO_BUG testbench.sv

# Clean run: must report zero mismatches and coverage closure.
<simulator_uvm_command> testbench.sv

# Step 5, the passive bench: compile only this file (it includes
# testbench.sv) and choose tb_passive_top as the top module.
<simulator_uvm_command> passive_testbench.sv
```

The top module is `tb_top`; the test is `fifo_capstone_test` (it is also the `run_test()` default, so `+UVM_TESTNAME=fifo_capstone_test` is optional).

For step 5 the top module is `tb_passive_top` and the test is `fifo_passive_test`. Because `passive_testbench.sv` includes `testbench.sv`, `tb_top` is compiled too: name `tb_passive_top` as the top with your simulator's top-module option, or both benches elaborate and run at once. The file includes `testbench.sv` instead of being compiled next to it because the classes are declared outside a package, in the compilation unit, and whether two files on one command line share one compilation unit is up to the tool (IEEE 1800-2023 §3.12.1).

**Free tool: Verilator.** These commands build and run the files as downloaded. They were run with Verilator 5.052 and uvm-core 2020.3.1. Set `UVM_HOME` to the uvm-core folder first ([set up Verilator and UVM](/practice/setup#uvm)); the build takes a few minutes.

```bash
verilator --binary -j 4 -Wno-fatal -Wno-lint -Wno-style --timescale 1ns/1ps +define+UVM_NO_DPI \
  -I$UVM_HOME/src $UVM_HOME/src/uvm_pkg.sv \
  testbench.sv --top-module tb_top
./obj_dir/Vtb_top
```

Verilator 5.052 ignores the ignore_bins of a cross, so it counts two impossible cells and reports 85.71% where the standard gives 100%. Expect one COV_LOW error from a correct solution. The starter runs clean because it checks nothing yet.

## Expected log signatures

These come from a hand trace of the reference solution against IEEE 1800-2023 clocking semantics. Runs of all three on Verilator 5.052 printed the same scoreboard lines. The one difference is the coverage described above: Verilator reports 85.71%, and the extra `COV_LOW` error makes `UVM_ERROR` 1 in the clean run and 2 in the bug run. File, line and time fields vary by tool.

Clean run (no define):

```text
UVM_INFO ... [TEST] Created sequence type: fifo_capstone_seq
UVM_INFO ... [COV_SUMMARY] FIFO capstone coverage = 100.00%
UVM_INFO ... [SCB_SUMMARY] SCB_SUMMARY matches=7 mismatches=0 pending=0
UVM_ERROR :    0
UVM_FATAL :    0
```

Bug run (`+define+INJECT_FIFO_BUG`):

```text
UVM_ERROR ... [SCB_MISMATCH] expected 0xa5 observed 0x5a txn=op=FIFO_READ ...
UVM_INFO ... [SCB_SUMMARY] SCB_SUMMARY matches=6 mismatches=1 pending=0
UVM_ERROR :    1
UVM_FATAL :    0
```

Exactly one mismatch: the pop of `A5` returns `5A`, the bug advances the read pointer by one only, so the next pop returns `5A` again, which is what the model expects. No `MISSED_BUG` error appears.

With the sequence in this lab, the 14 operations are executed at 65 ns, 85 ns, and so on every 20 ns until 325 ns (each operation takes one edge to drive and one edge to execute), and the 10 ns drain ends the run at 335 ns.

Passive run (step 5, `passive_testbench.sv`, top `tb_passive_top`). The topology is abridged here: the real listing is a table, and it also shows the scoreboard's ports and FIFO.

```text
UVM_INFO ... [UVMTOP] UVM testbench topology:
  uvm_test_top          fifo_passive_test
    env                 fifo_passive_env
      agent             fifo_agent
        ap              uvm_analysis_port
        monitor         fifo_monitor
          ap            uvm_analysis_port
      scoreboard        fifo_scoreboard
        ...
UVM_INFO ... [SCB_SUMMARY] SCB_SUMMARY matches=4 mismatches=0 pending=0
UVM_ERROR :    0
UVM_FATAL :    0
```

The agent has its monitor and its `ap`, and no `sequencer` or `driver`; no `NOT_PASSIVE` error appears. Reset ends at 35 ns, so the generator's four pushes (`C0` to `C3`) are accepted at 45, 55, 65 and 75 ns and its four pops at 85, 95, 105 and 115 ns, each pop matched. The test drops its objection at 125 ns, the first edge at which `monitor_cb` samples an idle bus, and the run ends there.

## Acceptance criteria

- The agent is active and contains a sequencer, driver and monitor; the monitor's port is promoted to the agent's `ap`, and the env connects only to `agent.ap` and `scoreboard.observed_export`.
- The driver consumes items through `seq_item_port`, drives only through `driver_cb`, and calls `item_done()` once per item.
- The monitor samples only through `monitor_cb` and publishes a new `fifo_txn` per requested operation.
- The scoreboard checks through its analysis FIFO, reports `SCB_PENDING` for leftovers and `SCB_NO_TRAFFIC` for a run that checked nothing, and prints one `SCB_SUMMARY` line. It never needs to know how many operations the sequence sends.
- The test creates `fifo_base_seq` through the factory and the log shows `fifo_capstone_seq`.
- The bug run and the clean run give the signatures above.
- In the passive bench, the agent is the same `fifo_agent` class, set to `UVM_PASSIVE` through `uvm_config_db` on the path of the agent the test builds. The topology shows its monitor and no sequencer or driver, the test starts no sequence, and the run gives the passive signature above.

## Debug prompts

Try each one before you open the answer.

1. If the scoreboard reports zero matches and zero mismatches, which connection is most likely missing?

   <details>
   <summary>Answer</summary>

   `agent.ap.connect(scoreboard.observed_export)` in the env, or `monitor.ap.connect(ap)` in the agent. An analysis port may legally have no connection, so nothing reports it at build time; your `SCB_NO_TRAFFIC` check is what turns it into a failure. If coverage still reaches 100%, the monitor ran and only the scoreboard's path is broken.

   </details>

2. Why should the monitor publish observed transactions instead of the driver publishing intended ones?

   <details>
   <summary>Answer</summary>

   The driver knows what it asked for, not what the DUT did. A push into a full FIFO is requested but not accepted; only the pins show that. A checker fed by the driver would expect data the DUT rightly dropped.

   </details>

3. What changes if the agent is configured as `UVM_PASSIVE`?

   <details>
   <summary>Answer</summary>

   The agent builds only the monitor: no sequencer, no driver, so `get_is_active()` guards both the build and the connect. In the active bench nothing would drive the FIFO and the test's `start()` would have no sequencer to run on. A passive agent is for a bus that something else drives: step 5 builds one, and the lesson's second bench shows another.

   </details>

4. Where does the factory override prove it worked: the build log, the sequence type, or the scoreboard result?

   <details>
   <summary>Answer</summary>

   The sequence type: the test prints `seq.get_type_name()`, which must read `fifo_capstone_seq`. The scoreboard result only proves that whatever ran was checked; `fifo_base_seq` would also pass, with one match.

   </details>

5. Which coverage bin tells you the environment exercised a read from a full FIFO?

   <details>
   <summary>Answer</summary>

   The `op_x_depth` cross bin of `op_cp.read` with `depth_cp.full`. It can only be hit if `depth_before` is the pre-edge `level`, which is why `level` is sampled with `#1step`.

   </details>

6. Your run ends with `PH_TIMEOUT` and no `SCB_SUMMARY`. What do you look for first?

   <details>
   <summary>Answer</summary>

   A sequence that never finishes, so the objection is never dropped. The classic cause is a driver loop without `item_done()`: the log then also shows `Get_next_item called twice without item_done or get in between` from the sequencer on every loop. A fatal skips `check_phase` and `report_phase`, which is why the summary line is missing.

   </details>

7. In the passive run, the topology still shows a `driver` under `agent`. What do you check, in order?

   <details>
   <summary>Answer</summary>

   First, that the setting reaches the agent: the scope of `uvm_config_db::set` is the context's full name, a dot and the path you give (IEEE 1800.2-2020 C.4.2.2.1), so from the test `"env.agent"` must name the env and agent instances the test builds. A setting that names no component is simply never read, and a default run does not report it. Second, that the agent's `build_phase` calls `super.build_phase(phase)` before it calls `get_is_active()`: in the reference implementation, `uvm_agent`'s `build_phase` is where the setting is read, and without it `get_is_active()` returns `UVM_ACTIVE` (§13.4.2.2). Third, that the driver and the sequencer are created only inside `if (get_is_active() == UVM_ACTIVE)`.

   </details>

## Step 5: Reuse the agent passively

Steps 1 to 4 exercise only the active agent. Milestone M2 ("Reusable UVM agent, active and passive") asks for one agent class reused active in one environment and passive in a second, changed only through its configuration. This step is that second bench, and it is the lab's graded step. The worked model is the lesson's second bench in [I-UVM-3C](/curriculum/T2_Intermediate/I-UVM-3C_First_Complete_Testbench/index), "Reusing the agent passively (the M2 seed)".

`passive_testbench.sv` includes `testbench.sv`, so it uses your `fifo_agent`, `fifo_monitor` and `fifo_scoreboard` exactly as they are: do not copy or change them. Two parts are complete. `fifo_traffic_gen` is a small RTL block, a stand-in for the logic that would drive the FIFO in a larger design: after reset it pushes `C0`, `C1`, `C2` and `C3` on four edges in a row, then pops them on the next four. `tb_passive_top` is the second top module: the generator drives `push`, `pop` and `din`, nothing drives through `driver_cb`, and the interface is set for the agent and for the test. You fill in:

1. `fifo_passive_env`: create the agent and the scoreboard through the factory, named `agent` and `scoreboard`, and connect `agent.ap` to `scoreboard.observed_export`. Leave out the coverage subscriber: this traffic is not the capstone's coverage plan, and `COV_LOW` would fail the run.
2. `fifo_passive_test`, `build_phase`: set `is_active` to `UVM_PASSIVE` for `env.agent` with `uvm_config_db#(uvm_active_passive_enum)::set`, and get the interface into `vif`. The `is_active` setting is the only one that changes from the active bench.
3. `fifo_passive_test`, `end_of_elaboration_phase`: print the topology with `uvm_root::get().print_topology()`, and report a `NOT_PASSIVE` error if `env.agent.driver` or `env.agent.sequencer` is not null.
4. `fifo_passive_test`, `run_phase`: start no sequence, because a passive agent has no sequencer. Raise an objection, wait for the first edge at which `monitor_cb` samples `push` or `pop` as 1, then for the first edge at which both are 0, and drop the objection.

Then run it (see "Run instructions"). Check that the topology has no `sequencer` or `driver`, and that the scoreboard reports `matches=4`.

**Why `push`, `pop` and `din` are nets.** In this bench the generator drives them through ports, while `driver_cb` still lists them as outputs. A variable can be written by one port or by procedural code, not by both (IEEE 1800-2023 §6.5), and a clocking block drive is procedural. A net can have several drivers, and a clocking block output to a net is a driver that stays at `z` until something drives the clockvar (§14.16). So `fifo_if` declares the three as `wire`. If your copy of `fifo_if` still declares them as `logic`, change them to `wire`.

**What the check reads.** The step's check reads the structure of `testbench.sv` and `passive_testbench.sv`, with comments ignored; it does not compile or simulate anything, so your simulator run is still the real test. It fails when your agent would build a driver or a sequencer in passive mode: a driver or sequencer created outside `if (get_is_active() == UVM_ACTIVE)`, no `super.build_phase(phase)` before `get_is_active()`, or a `seq_item_port` connection outside the guard. It also fails when the monitor or the `monitor.ap` connection exists only in active mode, when `push`, `pop` or `din` is a variable, and when the passive bench copies the agent, sets `UVM_PASSIVE` on a path that is not the agent it builds, starts a sequence, drives through `driver_cb`, prints no topology or raises no objection.

## References

- IEEE 1800.2-2020: §13.4 `uvm_agent` (§13.4.2.2 `get_is_active`), §13.5 monitor, §13.6 scoreboard, §13.7 driver, §13.9 subscriber; §12.2.8.3 `uvm_tlm_analysis_fifo` (§12.2.8.2.3 `used`, §12.2.8.2.4 `is_empty`); §10.5.1 objections (§10.5.1.3.7 `set_drain_time`); §8.2.4.2.5 `set_type_override`; Annex C.4.2 `uvm_config_db` (§C.4.2.2.1 `set` and its scope); Annex F.2.1.7 `uvm_active_passive_enum`; Annex F.7.3.3 `set_timeout`; Annex F.7.4.2 `print_topology`.
- IEEE 1800-2023: §3.12.1 compilation units; §3.14.2.3 time-unit precedence; §6.5 nets and variables; §9.4.2.3 conditional event controls (`iff`); §14.4 input and output skews, §14.13 input sampling, §14.16 synchronous drives; §19.5 coverpoints (default bins do not count toward coverage), §19.11 coverage computation.
