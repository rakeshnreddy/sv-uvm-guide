#!/usr/bin/env python3
"""Build Workflow `args` for the next 6a and components runs from the saved data, so a new session
does not repeat the 112 lesson audits or the backlog phase.

  python3 docs/curriculum-quality/workflows/make-workflow-args.py 6a F1C_Why_SystemVerilog F2D_Reusable_Code_and_Parallelism
      -> args for visual-enrichment.js: { modules, extraContext } with each lesson's saved audit plan,
         the components on main that the backlog planned for these lessons, and what not to embed.
  python3 docs/curriculum-quality/workflows/make-workflow-args.py components 8
      -> args for visual-components.js: { backlog, skip, buildCap }, the next 8 unbuilt components.

Prints the JSON to stdout; pass it verbatim as the Workflow tool's `args`. Both forms also carry root, sources and uvm,
the local folders the Workflow scripts take from their args. Update data/progress.json after
each release (built components, enriched lessons).
"""
import json
import os
import subprocess
import sys
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data"
# The local folders a Workflow script needs (it cannot compute them itself): the checkout this script is in, the
# primary sources and the uvm-core library. Every args object this script prints carries them.
ROOT = str(Path(__file__).resolve().parents[3])


def claude_project():
    """<home>/.claude/projects/ followed by the main checkout's path with every / replaced by -. git names the main
    checkout, so a linked worktree of the repository gives the same folder."""
    common = subprocess.run(["git", "rev-parse", "--path-format=absolute", "--git-common-dir"], cwd=Path(__file__).resolve().parent,
                            capture_output=True, text=True, check=True).stdout.strip()
    return Path.home() / ".claude/projects" / str(Path(common).parent).replace("/", "-")


SOURCES = str(claude_project() / "sources")
# The uvm-core 2020.3.1 library: UVM_HOME when set (checkpoint-release.sh uses the same variable), else <home>/Downloads.
UVM = os.environ.get("UVM_HOME") or str(Path.home() / "Downloads/1800.2-2020.3.1")
BACKLOG = json.loads((DATA / "components-backlog-2026-10-28.json").read_text())
PLANS = json.loads((DATA / "lesson-plans-2026-10-28.json").read_text())["lessons"]
PROGRESS = json.loads((DATA / "progress.json").read_text())
BUILT = set(PROGRESS["componentsBuilt"])


def enrichment_args(modules):
    names = {c["id"]: c["name"] for c in BACKLOG["components"]}
    notes = [
        "LEAD NOTES (from docs/curriculum-quality/data, saved 2026-10-28):",
        "- Components on main that the backlog planned for these lessons (embed them where they fit; verify every "
        "preset or deck exists in the component source before embedding):",
    ]
    for c in BACKLOG["components"]:
        if c["id"] not in BUILT:
            continue
        uses = [u for u in c.get("lessons", []) if any(m in u for m in modules)]
        for u in uses:
            notes.append(f"  - {c['name']}: {u}")
    new_unbuilt = sorted({names[c["id"]] for c in BACKLOG["components"]
                          if c["id"] not in BUILT and c.get("kind") == "new"})
    ext_unbuilt = sorted({names[c["id"]] for c in BACKLOG["components"]
                          if c["id"] not in BUILT and c.get("kind") != "new"})
    notes.append("- NOT on main, do not embed (planned but unbuilt): " + ", ".join(new_unbuilt) + ".")
    notes.append("- These EXIST on main but their planned extensions are not built: " + ", ".join(ext_unbuilt)
                 + ". Embed them only with props and presets that exist in their source today.")
    notes.append("- If you embed a ScenarioSorter deck, do not edit any test; the lead updates the embed pin in "
                 "tests/lib/scenario-sorter-decks.test.ts before release.")
    notes.append("- Earlier read-only audit of each lesson (verify each idea, keep only what teaches; line numbers "
                 "may have shifted):")
    for p in PLANS:
        if not any(f"/{m}/" in p["file"] for m in modules):
            continue
        if p["file"] in PROGRESS["lessonsEnriched"]:
            notes.append(f"  {p['file']}: ALREADY ENRICHED, do not re-run 6a on it.")
            continue
        notes.append(f"  {p['file']}:")
        notes.append("    TEXT-HEAVY: " + json.dumps(p.get("textHeavy"), ensure_ascii=False)[:3000])
        notes.append("    STATIC VISUALS: " + json.dumps(p.get("staticVisuals"), ensure_ascii=False)[:5000])
    skip = [f for f in PROGRESS["lessonsEnriched"] if any(f"/{m}/" in f for m in modules)]
    return {"root": ROOT, "sources": SOURCES, "modules": modules, "skipFiles": skip, "extraContext": "\n".join(notes)}


def components_args(cap):
    held = set(PROGRESS.get("componentsHeldOnBackup", {}).get("ids", []))  # built, awaiting the finish pass
    # time-slot-trace-presets builds on the scheduler model, so it waits until that component is released.
    blocked = {"time-slot-trace-presets"} if "scheduler-model-v2" not in BUILT else set()
    todo = [c for c in BACKLOG["components"] if c["id"] not in BUILT | held | blocked][:cap]
    return {"root": ROOT, "sources": SOURCES, "uvm": UVM, "backlog": {"components": todo, "deferred": []},
            "skip": sorted(BUILT | held), "buildCap": cap}


if __name__ == "__main__":
    if len(sys.argv) < 3 or sys.argv[1] not in ("6a", "components"):
        sys.exit(__doc__)
    if sys.argv[1] == "6a":
        print(json.dumps(enrichment_args(sys.argv[2:]), ensure_ascii=False))
    else:
        print(json.dumps(components_args(int(sys.argv[2])), ensure_ascii=False))
