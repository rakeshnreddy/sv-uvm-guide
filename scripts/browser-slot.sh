#!/bin/bash
# Run one browser job (a capture, a figure-gate run, a Playwright spec) in one of the machine-wide slots.
#
#   scripts/browser-slot.sh <command> [args...]
#
# The Mac that hosts this project has 16 GB of memory, so at most two browser jobs may run at a time, whoever
# starts them (Claude agents, Codex, a driver script). Every lane starts its browser jobs through this wrapper.
# It waits for a free slot (up to BROWSER_SLOT_WAIT seconds, default 3600), runs the command, and frees the slot
# when the command ends. A slot whose owner has died is taken over.
# Environment: BROWSER_SLOTS (default 2), BROWSER_SLOT_DIR (default /tmp/sv-uvm-guide-browser-slots).
set -u
N=${BROWSER_SLOTS:-2}
DIR=${BROWSER_SLOT_DIR:-/tmp/sv-uvm-guide-browser-slots}
WAIT=${BROWSER_SLOT_WAIT:-3600}
[ $# -gt 0 ] || { echo "usage: $0 <command> [args...]" >&2; exit 2; }
mkdir -p "$DIR"
slot=""
start=$(date +%s)
while [ -z "$slot" ]; do
  for i in $(seq 1 "$N"); do
    d="$DIR/slot-$i"
    if mkdir "$d" 2>/dev/null; then slot="$d"; break; fi
    owner=$(cat "$d/pid" 2>/dev/null || true)
    if [ -n "$owner" ] && ! kill -0 "$owner" 2>/dev/null; then rm -rf "$d"; fi
  done
  [ -n "$slot" ] && break
  if [ $(( $(date +%s) - start )) -ge "$WAIT" ]; then echo "browser-slot: no free slot after ${WAIT}s" >&2; exit 75; fi
  sleep 5
done
echo $$ > "$slot/pid"
echo "$*" | cut -c1-300 > "$slot/cmd"
trap 'rm -rf "$slot"' EXIT
trap 'exit 130' INT TERM
"$@"
