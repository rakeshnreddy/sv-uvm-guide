#!/usr/bin/env python3
"""Stands in for a compiled UVM testbench, so the regression runner needs no simulator.

It prints the log of the saturating adder bench from the Systematic Debug lesson, with that
bench's planted bug (a sum of exactly 256 gives 0x00, not 0xff), and it can go wrong in the
other ways a real run does. The same test and seed always print the same log.
"""
import random
import sys
import time

plusargs = dict(arg[1:].split("=", 1) for arg in sys.argv[1:] if arg.startswith("+") and "=" in arg)
test = plusargs["UVM_TESTNAME"]
draw = random.Random(int(plusargs["seed"])).random
counts = {"UVM_INFO": 0, "UVM_WARNING": 0, "UVM_ERROR": 0, "UVM_FATAL": 0}


def report(severity, now, path, ident, message):
    counts[severity] += 1
    print(f"{severity} @ {now}: {path} [{ident}] {message}", flush=True)


def drive(pairs):
    """Compare each pair as the scoreboard does; return the matches and mismatches."""
    bad = 0
    for i, (a, b) in enumerate(pairs):
        expected, actual = min(a + b, 255), 0 if a + b == 256 else min(a + b, 255)
        if actual != expected:
            bad += 1
            report("UVM_ERROR", 25 + 20 * i, "uvm_test_top.env.scb", "MISMATCH",
                   f"sat_add result wrong: exp=0x{expected:02x} act=0x{actual:02x} a=0x{a:02x} b=0x{b:02x}")
    return len(pairs) - bad, bad


if test == "empty_test":  # the job died before the simulator printed anything
    sys.exit(1)
report("UVM_INFO", 0, "reporter", "RNTST", f"Running test {test}...")
if test == "hang_test":  # simulation time has stopped, so no UVM timeout can end the run
    time.sleep(3600)
if test == "crash_test":  # dies in the middle, with no report summary
    sys.exit(139)
if test == "assert_test":  # an assertion that UVM never hears about
    print("[415] %Error: add_if.sv:31: Assertion failed in tb_top.aif: valid is unknown")
if test == "typo_test":  # the plusarg names a component that does not exist
    report("UVM_WARNING", 0, "reporter", "INVLCMDARGS",
           '"+uvm_set_verbosity=uvm_test_top.envv.*,_ALL_,UVM_HIGH,build" never took effect due to either a mismatching component pattern.')

if test == "add_boundary_test":
    pairs = [(127, 128), (128, 128), (128, 129), (255, 1), (1, 255)]
elif test == "idle_test":  # the monitor was never connected, so nothing is compared
    pairs = []
elif test == "add_rand_test":
    pairs = [(int(draw() * 256), int(draw() * 256)) for _ in range(int(plusargs.get("NUM_ITEMS", 200)))]
else:
    pairs = [(1, 2), (3, 4), (200, 100)]
matches, mismatches = drive(pairs)
end = 20 * len(pairs) + 15
report("UVM_INFO", end, "uvm_test_top.env.scb", "SCB_SUMMARY", f"matches={matches} mismatches={mismatches}")
print("--- UVM Report Summary ---\n\n** Report counts by severity")
for severity, n in counts.items():
    print(f"{severity} :{n:5}")
