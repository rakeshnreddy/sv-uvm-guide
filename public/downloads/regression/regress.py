#!/usr/bin/env python3
"""Run every test in a list over several seeds, judge each log and group the failures.

Exit code: 0 = every run passed, 1 = at least one run is red, 2 = the regression did not start,
128 + n = signal n stopped it (130 for Ctrl-C).
"""
import argparse
import os
import re
import shlex
import shutil
import signal
import subprocess
import sys
import threading
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from contextlib import suppress
from pathlib import Path

# severity, optional file(line), time, reporter path, [ID], message
UVM_FAIL = re.compile(r"^(UVM_ERROR|UVM_FATAL) (?:\S+\(\d+\) )?@ ?(\d+)[^:]*: (\S+) \[(.+?)\] (.*)$")
# Errors the simulator prints itself. Tool-dependent: add the patterns of your simulator.
SIM_FAIL = re.compile(r"^(?:\[\d+\] )?(%(?:Error|Fatal)|\*\* (?:Error|Fatal)|(?:Error|Fatal)[-:]|\w+: \*[EF],)")
SUMMARY = "--- UVM Report Summary ---"
COUNT = re.compile(r"^UVM_(?:ERROR|FATAL) :\s+(\d+)", re.M)
CHECKS = re.compile(r"\[SCB_SUMMARY\] matches=(\d+) mismatches=(\d+)")
NO_TIME = float("inf")  # sorts after every failure that has a simulation time
RUNNING = set()  # the simulations in flight
START = threading.Lock()  # held while one starts, so that stop() cannot miss it


def normalize(text):
    text = re.sub(r"\b0x[0-9a-fA-F_]+|'h[0-9a-fA-F_]+", "{H}", text)
    return re.sub(r"\b\d+\b", "{N}", text)


def judge(text, hung, exit_code):
    """Return None for a pass, else (signature, simulation time of the first failure)."""
    text = re.sub(r"^# ", "", text, flags=re.M)  # some simulators start every line with "# "
    for line in text.splitlines():
        m = UVM_FAIL.match(line)
        if m:
            severity, time, path, ident, message = m.groups()
            ident = "{PATH}" if ident == path else ident
            path = re.sub(r"\[\d+\]", "[N]", path)  # agt[3] and agt[0] are the same bug
            return f"{severity} [{ident}] {path}: {normalize(message)}", int(time)
        if SIM_FAIL.match(line):
            return normalize(re.sub(r"^\[\d+\] ", "", line)), NO_TIME
    if hung:
        return "HUNG: killed at the time limit, no error before it", NO_TIME
    if not text.strip():
        return "EMPTY LOG: the simulator printed nothing", NO_TIME
    if SUMMARY not in text:
        return "NO SUMMARY: the run stopped before the UVM report summary", NO_TIME
    if any(int(n) for n in COUNT.findall(text)):
        return "COUNTED ERRORS: the summary counts errors that no log line shows", NO_TIME
    checks = [(int(good), int(bad)) for good, bad in CHECKS.findall(text)]  # one per scoreboard
    if any(bad for _, bad in checks):
        return "COUNTED MISMATCHES: a scoreboard counts mismatches that no error line shows", NO_TIME
    if not checks or any(good == 0 for good, _ in checks):
        return "NO CHECKS: a scoreboard compared nothing, or none reported", NO_TIME
    if exit_code != 0:
        return f"EXIT CODE {exit_code}: the log looks clean, the simulator does not", NO_TIME
    return None


def kill_group(process):
    with suppress(OSError):  # it may end just before the kill
        os.killpg(process.pid, signal.SIGKILL)


def stop(signum, _frame):
    """Ctrl-C or a cancelled job: end the simulations too, then leave."""
    START.acquire()  # never released: no new run may start
    for process in list(RUNNING):
        kill_group(process)
    os._exit(128 + signum)


def run_one(run, build, time_limit):
    """Run one simulation into its log file, then judge that log."""
    command = run["command"]
    with open(run["log"], "w") as log:
        log.write(f"regress: build={build} command={shlex.join(command)}\n")
        log.flush()
        # Its own process group, so a wrapper script's children can be killed with it.
        with START:
            process = subprocess.Popen(command, stdin=subprocess.DEVNULL, stdout=log,
                                       stderr=subprocess.STDOUT, start_new_session=True)
            RUNNING.add(process)
        try:
            exit_code, hung = process.wait(timeout=time_limit), False
        except subprocess.TimeoutExpired:
            kill_group(process)
            exit_code, hung = process.wait(), True
        RUNNING.discard(process)
    text = Path(run["log"]).read_text(errors="replace").split("\n", 1)[1]  # skip our header line
    return judge(text, hung, exit_code)


def read_tests(path):
    """One test per line: name, number of seeds, extra plusargs. '#' starts a comment."""
    for line in Path(path).read_text().splitlines():
        fields = line.split("#")[0].split()
        if fields:
            yield fields[0], int(fields[1]), fields[2:]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("tests", help="the test list")
    parser.add_argument("--sim", required=True, help="command for one run, with {test} and {seed}")
    parser.add_argument("--base-seed", type=int, default=1, help="a test with n seeds gets base .. base+n-1")
    parser.add_argument("--jobs", type=int, default=2, help="simulations in flight at once")
    parser.add_argument("--time-limit", type=float, default=600, help="wall-clock seconds for one run")
    parser.add_argument("--build", default="unknown", help="revision, compile options, simulator version")
    parser.add_argument("--logs", default="logs", help="folder for the log files")
    args = parser.parse_args()

    runs = []
    try:
        for test, seeds, extra in read_tests(args.tests):
            for seed in range(args.base_seed, args.base_seed + seeds):
                command = [word.format(test=test, seed=seed) for word in shlex.split(args.sim)] + extra
                log = Path(args.logs, f"{len(runs) + 1:03}_{test}_{seed}.log")
                runs.append({"test": test, "seed": seed, "command": command, "log": log})
    except (OSError, ValueError, IndexError, KeyError) as error:
        parser.error(f"cannot read the test list or --sim: {error!r}")
    if not runs:
        parser.error(f"{args.tests} asks for no runs")  # an empty regression must never be green
    if not shutil.which(runs[0]["command"][0]):
        parser.error(f"cannot start {runs[0]['command'][0]}")
    Path(args.logs).mkdir(parents=True, exist_ok=True)

    print(f"{len(runs)} runs, {args.jobs} at a time, base seed {args.base_seed}, build {args.build}", flush=True)
    signal.signal(signal.SIGINT, stop)
    signal.signal(signal.SIGTERM, stop)
    buckets = defaultdict(list)
    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        verdicts = pool.map(lambda run: run_one(run, args.build, args.time_limit), runs)
        for run, verdict in zip(runs, verdicts):  # in list order, whichever run ends first
            print(f"{'FAIL' if verdict else 'pass'}  {run['test']}  seed {run['seed']}", flush=True)
            if verdict:
                signature, time = verdict
                buckets[signature].append((time, run))

    for signature, failed in sorted(buckets.items(), key=lambda item: (-len(item[1]), item[0])):
        _, first = min(failed, key=lambda item: item[0])  # fails earliest: cheapest to rerun
        print(f"\n{len(failed)} x {signature}")
        print(f"    log:   {first['log']}")
        print(f"    rerun: {shlex.join(first['command'])}")

    red = sum(len(failed) for failed in buckets.values())
    print(f"\n{len(runs) - red} passed, {red} failed, {len(buckets)} buckets")
    return 1 if red else 0


if __name__ == "__main__":
    sys.exit(main())
