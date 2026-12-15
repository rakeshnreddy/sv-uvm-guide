#!/usr/bin/env python3
"""Run backlog tasks with Google's Antigravity CLI (agy) on a branch of its own, for Claude to review later.

Every task has a profile (set in the task file):

  full   Gemini 4 Neon high plans (plan mode, read-only), Gemini 4 Carbon high edits (accept-edits: it can edit
         files but not run commands), the driver runs the checks and sends failures back (up to --fix-rounds),
         Neon high reviews the diff once, and only a blocking problem gets one more fix. For code and scripts.
  lean   no planning call: Carbon high reads, decides and edits in one call from a short brief; the driver's
         checks; at most --lean-fix-rounds fix rounds; one Neon medium review on the diff; only a blocking
         problem gets one more fix.
  judge  for reading judgements (added 2026-12-06 for the kit focal parts): like lean, but the editing model is
         --judge-executor (default claude-opus-5-5-high, from Antigravity's separate Claude pool) and the reviewer
         --judge-reviewer (default gemini-4-neon-high), so a different model family reviews. The executor also
         returns one line per kit figure (`figures`: title, line, focus or "none named", the words that justify
         it); the check kind `figure-report` proves those lines against the lesson, the reviewer judges each one,
         and the lines go into the commit message for Claude's review.

Optional task fields (2026-12-06; tasks without them behave as before): `requires`, a list of repository paths that
must exist on the branch before the task starts (otherwise the task is skipped and stays pending for a later run).
Check kinds added on 2026-12-06: `focus-only`, `figure-guard`, `figure-report`; a `vitest` check may set
`max_workers` (default 2).

Tasks that share a `batch` id run as one lean unit: one Carbon call edits every lesson of the batch, so the
repository context is paid for once. The driver then checks each lesson alone (only that lesson's file and its
known-issues entries applied on top of the branch), sends back only the failing lessons, reverts a lesson that
still fails and marks it failed, and commits one commit per lesson. A lesson's commit holds exactly its own file
and the removal of its own known-issues entries, so an agent cannot hide a finding by adding an entry.

Safety in every profile: the checks are run by this driver, files outside a task's allowed paths are never
committed, everything happens in one worktree on one branch, and nothing is pushed anywhere but that branch.
Nothing here touches the main checkout except `git fetch` and `git worktree add`.

  agy-backlog.py                 run every task that is not done yet (a rerun resumes)
  agy-backlog.py --limit 3       stop after three units (a batch is one unit)
  agy-backlog.py --only ID,ID    run only these task ids
  agy-backlog.py --retry ID      clear a finished task's status so it runs again
  agy-backlog.py --smoke         plumbing test: one planning call, one tiny edit call, one check, then reset
  agy-backlog.py --print-briefs  print the briefs and exit (no agy call)
  agy-backlog.py --list          print every task, the agy calls and the check commands it would run, and exit
                                 (no agy call, no worktree or state folder is created)
  agy-backlog.py --tasks FILE --branch NAME --worktree DIR --state-dir DIR
                                 a second run with its own task list, branch, worktree and state (see
                                 agy-backlog-2026-12-06.md for the launch command of the 2026-12-06 list)

The agy binary is taken from $AGY_BIN (default `agy`), so a stub can stand in for tests.

Stop: create the file STOP in the state folder (checked before every agy call and every unit), or send SIGINT or
SIGTERM. The unit in progress is reset and stays pending, so a rerun starts it again. The run also stops when the
Gemini weekly remaining reaches --weekly-stop, and does not start a unit unless the weekly remaining is above
--weekly-stop by that unit's margin (--margin-full, --margin-lean, --margin-batch), so quota is not spent on a unit
that would be cut off half done.
"""
import argparse
import datetime as dt
import fnmatch
import json
import os
import re
import shutil
import signal
import subprocess
import tempfile
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
DEFAULT_REPO = HERE.parents[2]
AGY = os.environ.get("AGY_BIN", "agy")
CODEX = os.environ.get("CODEX_BIN", "codex")
CODEX_CO_AUTHOR = "Co-Authored-By: OpenAI Codex <noreply@openai.com>"
CODEX_LIMIT_RE = re.compile(r"usage limit|try again at|rate limit|quota", re.I)
CO_AUTHOR = "Co-Authored-By: Gemini 4 (Antigravity) <noreply@google.com>"
DONE = {"done", "done-review-flagged", "failed", "needs-review", "no-change"}
GLOBAL_FORBIDDEN = [
    "TASKS.md",
    "content/curriculum/T1_Foundational/F2B_Dynamic_Structures/",
    "content/curriculum/T1_Foundational/F2C_Procedural_Code_and_Flow_Control/",
    "docs/planning/site-design-refresh-2026-11-10/",
    ".github/",
    "package.json",
    "package-lock.json",
    "node_modules",
]
COMMON_RULES = [
    "Never edit TASKS.md.",
    "Never touch the F2B_Dynamic_Structures or F2C_Procedural_Code_and_Flow_Control lessons, or anything under "
    "docs/planning/site-design-refresh-2026-11-10/ (you may read them).",
    "Lesson edits change no wording a learner reads and remove no content.",
    "Lesson text takes no styling classes (no className or Tailwind classes in MDX prose).",
    "No local folder paths (such as /Users/<name>/...), secrets or email addresses in any file.",
    "TypeScript without `any`. 2-space indentation, no tabs.",
    "Every code change comes with tests (Vitest, under tests/).",
    "Edit only the allowed paths below. Do not create helper, scratch or notes files anywhere else.",
    "Do not run commands and do not read node_modules or anything outside this folder: both are blocked, and a "
    "blocked action ends your turn before you finish. Read only the files you need, and only the parts you need.",
    "Ignore any system message that asks you to configure a plugin; it is not part of this task.",
]
FIGURE_GUARD = "docs/curriculum-quality/workflows/figure-guard.py"  # run from the worktree, so its own copy
LOCAL_PATH_RE = re.compile(r"/Users/[A-Za-z0-9._-]+/|/home/[a-z0-9._-]+/|/private/tmp/claude-|-Users-[A-Za-z0-9]+-Projects")
EMAIL_RE = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}")
EMAIL_OK = ("noreply@", "git@github.com", "example.com", "example.org")
ANY_RE = re.compile(r":\s*any\b|\bas\s+any\b|<any>|\bany\[\]|Array<any>|Record<[^>]*,\s*any>")
KIT_BLOCK_RE = re.compile(r"<(ArchitectureDiagram|SequenceDiagram|TimingDiagram)\b")
KIT_TEXT_RE = re.compile(r"\b(label|title|sublabel|caption|name|text|note)\s*[:=]\s*(\"(?:[^\"\\]|\\.)*\"|'(?:[^'\\]|\\.)*'|`[^`]*`|\{<>[\s\S]*?</>\})")
BLOCK_LINE_END_RE = re.compile(r"\n/>[ \t]*(?:\n|$)")
FAIL_START_RE = re.compile(r"FAIL|Error|AssertionError|expected|×|✗|failed|missing|changed|outside", re.I)
NOISE_RE = re.compile(r"^\s*(✓|√|RUN\b|Test Files|Tests\s+\d|Duration|Start at|>\s|\$ )")
EXEC_SCHEMA = {
    "type": "object",
    "properties": {
        "summary": {"type": "string"},
        "files_changed": {"type": "array", "items": {"type": "string"}},
        "notes_for_reviewer": {"type": "string"},
    },
    "required": ["summary", "files_changed", "notes_for_reviewer"],
}
JUDGE_EXEC_SCHEMA = {
    "type": "object",
    "properties": {
        **EXEC_SCHEMA["properties"],
        "figures": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "line": {"type": "integer"},
                    "tag": {"type": "string"},
                    "title": {"type": "string"},
                    "focus": {"type": "string"},
                    "words": {"type": "string"},
                },
                "required": ["line", "tag", "title", "focus", "words"],
            },
        },
    },
    "required": EXEC_SCHEMA["required"] + ["figures"],
}
FOCUS_NONE = ("none named", "n/a")
KIT_TITLE_RE = re.compile(r"""(?<![\w-])title=(?:"([^"]*)"|\{\s*["'`]([^"'`]*)["'`]\s*\})""")
KIT_FOCUS_RE = re.compile(r"""(?<![\w-])focus="([^"]*)\"""")
FOCUS_LINE_RE = re.compile(r"""^[ \t]*focus="[A-Za-z_][\w.-]*"[ \t]*$""")
FOCUS_INLINE_RE = re.compile(r"""[ \t]+focus="([A-Za-z_][\w.-]*)"(?=[\s/>])""")
BATCH_EXEC_SCHEMA = {
    "type": "object",
    "properties": {
        "lessons": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "task": {"type": "string"},
                    "summary": {"type": "string"},
                    "notes_for_reviewer": {"type": "string"},
                },
                "required": ["task", "summary", "notes_for_reviewer"],
            },
        },
    },
    "required": ["lessons"],
}
REVIEW_SCHEMA = {
    "type": "object",
    "properties": {
        "verdict": {"type": "string", "enum": ["ok", "problems"]},
        "problems": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "task": {"type": "string"},
                    "problem": {"type": "string"},
                    "blocking": {"type": "boolean"},
                },
                "required": ["task", "problem", "blocking"],
            },
        },
        "notes_for_reviewer": {"type": "string"},
    },
    "required": ["verdict", "problems", "notes_for_reviewer"],
}


class StopRun(Exception):
    """Stops the whole run cleanly; the unit in progress is reset and stays pending."""


def now():
    return dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def on_signal(signum, _frame):
    raise StopRun(f"signal {signal.Signals(signum).name}")


def load_tasks(path):
    """The task file is a list of tasks, or {"batches": {id: {...}}, "tasks": [...]}."""
    data = json.loads(Path(path).read_text())
    if isinstance(data, list):
        return data, {}
    return data["tasks"], data.get("batches", {})


def compact(out, limit=1200, focus=None):
    """The useful part of a check's output: noise lines dropped, starting at the first failure line. With focus (a
    lesson path), a sweep's lines about other lessons are dropped when lines about the focus exist."""
    lines = [l.rstrip() for l in out.splitlines() if l.strip() and not NOISE_RE.match(l)]
    if focus and any(focus in l for l in lines):
        keep, i = [], 0
        while i < len(lines):
            if focus in lines[i]:
                keep.append(lines[i])
            elif not keep or not lines[i].lstrip().startswith("key:") or focus not in keep[-1]:
                if not re.search(r"content/curriculum/\S+\.mdx", lines[i]):
                    keep.append(lines[i])
            i += 1
        lines = keep
    for i, l in enumerate(lines):
        if FAIL_START_RE.search(l):
            lines = lines[max(0, i - 2):]
            break
    text = "\n".join(lines)
    return text if len(text) <= limit else text[:limit] + "\n... (cut)"


class Driver:
    def __init__(self, args):
        self.args = args
        self.repo = Path(args.repo).resolve()
        self.wt = Path(args.worktree).resolve()
        self.state_dir = Path(args.state_dir).expanduser().resolve()
        self.status_file = self.state_dir / "status.json"
        self.tasks, self.batches = load_tasks(args.tasks)
        self.state = json.loads(self.status_file.read_text()) if self.status_file.exists() else {"tasks": {}}
        self.state.setdefault("tasks", {})
        self.state.setdefault("batches", {})
        self.log_file = None
        self.cur_report = None  # the executor's latest structured report, read by the figure-report check
        self.codex_first = {}  # --cli codex: the first prompt of each task, repeated to follow-up calls
        if self.wt == self.repo:
            sys.exit("refusing: the worktree path is the main checkout")

    # ---------- small helpers ----------
    def log(self, msg):
        line = f"[{now()}] {msg}"
        print(line, flush=True)
        if self.log_file:
            with open(self.log_file, "a") as fh:
                fh.write(line + "\n")

    def save(self):
        self.state_dir.mkdir(parents=True, exist_ok=True)
        tmp = self.status_file.with_suffix(".tmp")
        tmp.write_text(json.dumps(self.state, indent=1))
        tmp.replace(self.status_file)
        self.write_summary()

    def sh(self, cmd, cwd=None, env=None, timeout=1800, check=False):
        cwd = cwd or self.wt
        res = subprocess.run(cmd, cwd=cwd, env={**os.environ, **(env or {})}, capture_output=True, text=True,
                             timeout=timeout)
        if check and res.returncode != 0:
            raise RuntimeError(f"{' '.join(cmd)} failed: {(res.stdout + res.stderr)[-1500:]}")
        return res.returncode, res.stdout + res.stderr

    def git(self, *a, cwd=None, check=True):
        return self.sh(["git", *a], cwd=cwd or self.wt, check=check)[1]

    def stop_requested(self):
        if (self.state_dir / "STOP").exists():
            raise StopRun("STOP file found in the state folder")

    def profile(self, task):
        return "lean" if task.get("batch") else task.get("profile") or "full"

    # ---------- worktree ----------
    def setup_worktree(self):
        base_remote, _, base_branch = self.args.base.partition("/")
        self.git("fetch", "-q", base_remote, base_branch, cwd=self.repo)
        if not self.wt.exists():
            code, _ = self.sh(["git", "rev-parse", "--verify", "-q", f"refs/heads/{self.args.branch}"], cwd=self.repo)
            if code == 0:
                self.git("worktree", "add", "-q", str(self.wt), self.args.branch, cwd=self.repo)
            else:
                self.git("worktree", "add", "-q", "-b", self.args.branch, str(self.wt), self.args.base, cwd=self.repo)
            self.log(f"created worktree {self.wt} on {self.args.branch}")
        common_wt = Path(self.git("rev-parse", "--path-format=absolute", "--git-common-dir").strip()).resolve()
        common_repo = Path(self.git("rev-parse", "--path-format=absolute", "--git-common-dir", cwd=self.repo).strip()).resolve()
        if common_wt != common_repo:
            sys.exit(f"refusing: {self.wt} is not a worktree of {self.repo}")
        self.assert_branch()
        nm = self.wt / "node_modules"
        if not nm.exists() and not nm.is_symlink():
            nm.symlink_to(self.repo / "node_modules")
            self.log("linked node_modules to the main checkout's")
        if self.changed_files():
            self.log("worktree was dirty at start (an interrupted task); resetting it")
            self.reset_worktree()

    def assert_branch(self):
        head = self.git("rev-parse", "--abbrev-ref", "HEAD").strip()
        if head != self.args.branch:
            raise SystemExit(f"refusing: worktree is on {head}, expected {self.args.branch}")
        top = Path(self.git("rev-parse", "--show-toplevel").strip()).resolve()
        if top != self.wt:
            raise SystemExit(f"refusing: git top level is {top}, expected {self.wt}")

    def reset_worktree(self):
        self.assert_branch()
        self.git("reset", "-q")
        self.git("checkout", "-q", "--", ".")
        self.git("clean", "-fdq")

    def changed_files(self):
        out = self.git("status", "--porcelain", "-z", "-uall")
        files, parts, i = [], out.split("\0"), 0
        while i < len(parts):
            entry = parts[i]
            i += 1
            if not entry:
                continue
            status, path = entry[:2], entry[3:]
            files.append(path)
            if "R" in status or "C" in status:
                i += 1  # the original path follows a rename or copy
        return [f for f in files if f != "node_modules"]

    def read_wt(self, rel):
        p = self.wt / rel
        return p.read_text() if p.is_file() else None

    def write_wt(self, rel, text):
        p = self.wt / rel
        if text is None:
            if p.is_file():
                p.unlink()
            return
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)

    # ---------- scope ----------
    @staticmethod
    def matches(path, patterns):
        for p in patterns:
            if p.endswith("/") and path.startswith(p):
                return True
            if any(ch in p for ch in "*?[") and fnmatch.fnmatch(path, p):
                return True
            if path == p:
                return True
        return False

    def in_scope(self, task, path):
        forbidden = list(dict.fromkeys(GLOBAL_FORBIDDEN + task.get("forbidden", [])))
        return self.matches(path, task["allowed"]) and not self.matches(path, forbidden)

    def added_lines(self, files):
        """(file, text) for every line added since HEAD, including the whole of new files."""
        lines = []
        tracked = set(self.git("ls-files", "--", *files).splitlines()) if files else set()
        for f in files:
            p = self.wt / f
            if f not in tracked:
                if p.is_file():
                    try:
                        lines += [(f, l) for l in p.read_text().splitlines()]
                    except UnicodeDecodeError:
                        pass
                continue
            diff = self.git("diff", "HEAD", "--unified=0", "--", f)
            lines += [(f, l[1:]) for l in diff.splitlines() if l.startswith("+") and not l.startswith("+++")]
        return lines

    def full_diff(self, files, limit=60000, against="HEAD"):
        tracked = set(self.git("ls-files", "--", *files).splitlines()) if files else set()
        text = self.git("diff", against, "--", *tracked) if tracked else ""
        for f in files:
            if f in tracked:
                continue
            p = self.wt / f
            body = p.read_text(errors="replace") if p.is_file() else "(deleted or not a file)"
            text += f"\n--- /dev/null\n+++ b/{f} (new file)\n" + "\n".join("+" + l for l in body.splitlines())
        return text if len(text) <= limit else text[:limit] + f"\n... (diff cut at {limit} characters)"

    # ---------- usage and machine load ----------
    def read_usage(self):
        code, out = self.sh([AGY, "usage"], cwd=self.wt, timeout=120)
        usage = {}
        for line in out.splitlines():
            parts = [p.strip() for p in line.split("\t")]
            if len(parts) >= 4 and parts[0] == "Gemini Models" and parts[2].endswith("%"):
                key = "weekly" if "Weekly" in parts[1] else "five_hour" if "Five Hour" in parts[1] else None
                if key:
                    usage[key] = {"remaining": float(parts[2].rstrip("%")), "reset": parts[3]}
        return usage if {"weekly", "five_hour"} <= usage.keys() else None

    def gate_usage(self, margin=0.0):
        """Blocks through a five-hour reset; raises StopRun at the weekly line. Returns the usage read."""
        failures = 0
        if self.args.cli == "codex":  # Codex has no usage command; a limit shows up as a failed call (see agy())
            self.stop_requested()
            return {"weekly": {"remaining": 100.0, "reset": ""}, "five_hour": {"remaining": 100.0, "reset": ""}}
        while True:
            self.stop_requested()
            usage = self.read_usage()
            if usage is None:
                failures += 1
                if failures >= 3:
                    raise StopRun("could not read `agy usage` three times")
                time.sleep(30)
                continue
            self.state["last_usage"] = {**usage, "read_at": now()}
            weekly, five = usage["weekly"]["remaining"], usage["five_hour"]["remaining"]
            if weekly <= self.args.weekly_stop:
                raise StopRun(f"Gemini weekly remaining {weekly}% is at or below {self.args.weekly_stop}%")
            if five <= self.args.five_hour_floor:
                reset = dt.datetime.strptime(usage["five_hour"]["reset"], "%Y-%m-%dT%H:%M:%SZ").replace(
                    tzinfo=dt.timezone.utc) + dt.timedelta(minutes=2)
                self.log(f"five-hour remaining {five}%: sleeping until {reset.isoformat()}")
                self.save()
                while dt.datetime.now(dt.timezone.utc) < reset:
                    self.stop_requested()
                    time.sleep(60)
                continue
            return usage

    def wait_resources(self):
        while True:
            self.stop_requested()
            swap_gb = 0.0
            m = re.search(r"used = ([\d.]+)([MG])", self.sh(["sysctl", "-n", "vm.swapusage"], timeout=30)[1])
            if m:
                swap_gb = float(m.group(1)) / (1024 if m.group(2) == "M" else 1)
            free_gb = shutil.disk_usage(self.wt).free / 1024 ** 3
            if swap_gb <= 10 and free_gb >= 5:
                return
            self.log(f"waiting: swap used {swap_gb:.1f} GB, free disk {free_gb:.1f} GB")
            time.sleep(60)

    # ---------- agy ----------
    def agy(self, unit_id, tag, prompt, model, mode, conversation=None, schema=None, record=None, _resumed=False):
        """One agy call. A turn that ends without its answer (a blocked action, or an empty reply) is continued once
        in the same conversation instead of being retried from scratch."""
        usage = self.gate_usage()
        record = record if record is not None else self.state["tasks"][unit_id]
        tdir = self.state_dir / "transcripts" / unit_id
        tdir.mkdir(parents=True, exist_ok=True)
        n = len(list(tdir.glob("*.out.json"))) + 1
        stem = tdir / f"{n:02d}-{tag}"
        Path(f"{stem}.prompt.txt").write_text(prompt)
        schema_path = None
        if schema:
            schema_path = Path(f"{stem}.schema.json")
            schema_path.write_text(json.dumps(schema))
        codex = self.args.cli == "codex"
        if codex:
            # Codex calls are single turns. A follow-up (a fix round, a resume) gets the first prompt of the task
            # again as context; the edits of the earlier turn are still in the worktree.
            first = self.codex_first.get(unit_id)
            if conversation and first:
                prompt = ("EARLIER IN THIS TASK you were given this:\n" + first[:40000] + "\n\nYour edits from that "
                          "turn are still in the working tree (git diff shows them).\n\nNOW:\n" + prompt)
                Path(f"{stem}.prompt.txt").write_text(prompt)
            elif not conversation:
                self.codex_first[unit_id] = prompt
            cmd = codex_command(prompt, model, mode, self.wt, f"{stem}.last.txt", self.args.codex_effort)
        else:
            cmd = agy_command(prompt, model, mode, conversation, schema_path)
        self.log(f"{unit_id}: agy {tag} ({model}, {mode}{', continuing' if conversation else ''}; "
                 f"weekly {usage['weekly']['remaining']}%, five-hour {usage['five_hour']['remaining']}%)")
        start = time.time()
        proc = subprocess.Popen(cmd, cwd=self.wt, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                                stderr=subprocess.PIPE, text=True, start_new_session=True)
        try:
            out, err = proc.communicate(timeout=self.args.call_timeout)
        except subprocess.TimeoutExpired:
            os.killpg(proc.pid, signal.SIGTERM)
            out, err = proc.communicate()
            err += f"\n(driver: killed after {self.args.call_timeout} s)"
        finally:
            if proc.poll() is None:
                os.killpg(proc.pid, signal.SIGTERM)
                proc.wait()
        Path(f"{stem}.out.json").write_text(out)
        Path(f"{stem}.err.txt").write_text(err[-8000:])
        if codex:
            last = Path(f"{stem}.last.txt")
            answer = last.read_text() if last.exists() else ""
            if not answer.strip() and CODEX_LIMIT_RE.search((out + err)[-6000:]):
                line = next((l for l in reversed((out + err).splitlines()) if CODEX_LIMIT_RE.search(l)), "")
                raise StopRun("Codex stopped at a usage limit: " + line.strip()[:300])
            data = {"status": "SUCCESS" if proc.returncode == 0 and answer.strip() else "FAILED",
                    "response": answer or (err or out)[-2000:], "conversation_id": "codex"}
        else:
            try:
                data = json.loads(out, strict=False)
            except json.JSONDecodeError:
                data = {"status": "BAD_OUTPUT", "response": (err or out)[-2000:]}
        conv = data.get("conversation_id") or conversation
        if conv and not codex:
            brain = Path.home() / ".gemini" / "antigravity-cli" / "brain" / conv
            transcript = brain / ".system_generated" / "logs" / "transcript.jsonl"
            if transcript.exists():
                shutil.copyfile(transcript, f"{stem}.transcript.jsonl")
            for md in brain.glob("*.md"):  # plan mode may write its plan as an artifact
                shutil.copyfile(md, f"{stem}.{md.name}")
        response = data.get("response") or ""
        structured = data.get("structured_output") or (
            trailing_json(response, schema["required"]) if schema else None)
        denied = [d.get("action") for d in data.get("denied_actions") or []]
        result = {"tag": tag, "model": model, "status": data.get("status"), "conversation": conv,
                  "seconds": round(time.time() - start), "usage": data.get("usage"), "denied": denied,
                  "weekly_before": usage["weekly"]["remaining"], "five_hour_before": usage["five_hour"]["remaining"],
                  "response": response, "structured": structured}
        record.setdefault("calls", []).append(
            {k: result[k] for k in ("tag", "model", "status", "conversation", "seconds", "usage", "denied",
                                    "weekly_before", "five_hour_before")})
        self.save()
        toks = (data.get("usage") or {}).get("input_tokens")
        self.log(f"{unit_id}: agy {tag} -> {result['status']} in {result['seconds']} s"
                 + (f", {toks} input tokens" if toks else "") + (f", denied {denied}" if denied else ""))
        incomplete = (schema and not structured) or (not schema and len(response.strip()) < 200)
        if result["status"] == "SUCCESS" and incomplete and conv and not _resumed:
            why = (f"it tried {', '.join(sorted(set(denied)))}, which is blocked here" if denied
                   else "it returned no answer")
            ask = ("Your last turn ended before you finished: " + why + ". Commands and anything outside this folder "
                   "(including node_modules) are not available; do not try them again. Carry on from where you "
                   "stopped and finish your role.")
            if schema:
                ask += " End with the JSON answer the schema asks for."
            return self.agy(unit_id, tag + "-resume", ask, model, mode, conversation=conv, schema=schema,
                            record=record, _resumed=True)
        if result["status"] != "SUCCESS" and "stream was interrupted" not in (out + err):
            self.gate_usage()  # a quota stop shows up here
        return result

    def plan_artifacts(self, conv):
        if not conv:
            return ""
        brain = Path.home() / ".gemini" / "antigravity-cli" / "brain" / conv
        return "\n\n".join(f"[{md.name}]\n{md.read_text(errors='replace')}" for md in sorted(brain.glob("*.md")))

    # ---------- briefs ----------
    def brief(self, task):
        rules = "\n".join(f"- {r}" for r in COMMON_RULES)
        forbidden = list(dict.fromkeys(GLOBAL_FORBIDDEN + task.get("forbidden", [])))
        checks = "\n".join(f"- {self.describe_check(c)}" for c in task["checks"])
        return (
            f"You are working in a git worktree of a Next.js 14 site that teaches SystemVerilog and UVM. "
            f"Task {task['id']} ({row_text(task)}).\n\n"
            f"WHAT TO DO\n{task['what']}\n\n"
            f"READ FIRST\n" + "\n".join(f"- {p}" for p in task.get("read_first", [])) + "\n\n"
            f"ALLOWED PATHS (edit or create only these; a trailing / means the folder)\n"
            + "\n".join(f"- {p}" for p in task["allowed"]) + "\n\n"
            f"FORBIDDEN PATHS (never edit)\n" + "\n".join(f"- {p}" for p in forbidden) + "\n\n"
            f"DONE MEANS\n" + "\n".join(f"- {d}" for d in task["done_means"]) + "\n\n"
            f"REPOSITORY RULES\n{rules}\n\n"
            f"CHECKS THE DRIVER RUNS AFTER YOU FINISH (you cannot run commands yourself)\n"
            f"- hygiene: changed files inside the allowed paths; no local paths, emails, `any` or tabs in added lines\n"
            f"{checks}\n"
        )

    def hints(self, spec):
        """'file:line' pointers for the batch brief, so the agent reads the right part of a long file."""
        out = []
        for h in spec.get("hints", []):
            text = self.read_wt(h["file"]) or ""
            for i, line in enumerate(text.splitlines(), 1):
                if re.search(h["pattern"], line):
                    out.append(f"- {h['file']} line {i}: {h['what']}")
                    break
        return out

    def batch_brief(self, bid, members, entries):
        spec = self.batches[bid]
        rules = "\n".join(f"- {r}" for r in COMMON_RULES)
        lessons = []
        for m in members:
            own = ", ".join(self.own_files(m, spec))
            lessons.append(f"[{m['id']}] {own}\n" + "\n".join(f"    - {e}" for e in entries[m["id"]]))
        checks = "\n".join(f"- {self.describe_check(c)}" for c in members[0]["checks"])
        hints = self.hints(spec)
        return (
            f"You are working in a git worktree of a Next.js 14 site that teaches SystemVerilog and UVM. "
            f"Batch {bid}: {len(members)} lessons, {row_text(members[0])}.\n\n"
            f"WHAT TO DO\n{spec['what']}\n\n"
            f"LESSONS AND THE KNOWN-ISSUES ENTRIES TO CLEAR\n" + "\n\n".join(lessons) + "\n\n"
            f"READ FIRST (only the parts you need)\n" + "\n".join(f"- {p}" for p in spec.get("read_first", []))
            + ("\n" + "\n".join(hints) if hints else "") + "\n\n"
            f"ALLOWED PATHS: the lesson files above and {spec['shared_list']} (only to delete the entries listed "
            f"above). Edit nothing else. Adding entries to that list is not allowed: the driver drops any entry you "
            f"add, so a finding can only be cleared by fixing its diagram.\n\n"
            f"DONE MEANS (for every lesson)\n" + "\n".join(f"- {d}" for d in spec["done_means"]) + "\n\n"
            f"REPOSITORY RULES\n{rules}\n\n"
            f"CHECKS THE DRIVER RUNS FOR EACH LESSON ON ITS OWN (you cannot run commands yourself)\n"
            f"- hygiene: changed files inside the allowed paths; no local paths, emails or tabs in added lines\n"
            f"{checks}\n"
            "A lesson that still fails after the fix rounds is reverted on its own, so finish the lessons you can "
            "even if one is hard.\n"
        )

    @staticmethod
    def describe_check(c):
        kind = c["kind"]
        if kind == "vitest":
            return (f"NODE_OPTIONS='--require @prisma/client' npx vitest --run --maxWorkers {c.get('max_workers', 2)} "
                    + " ".join(c["paths"]))
        if kind == "tsc":
            return "npx tsc --noEmit -p ."
        if kind == "eslint":
            return "npx eslint " + (" ".join(c["paths"]) if isinstance(c["paths"], list) else "<changed .ts/.tsx/.js files>")
        if kind == "generate":
            return "npm run generate:curriculum (any file it changes outside the allowed paths fails the task)"
        if kind == "check-mdx":
            return "node scripts/check-mdx.mjs --render " + " ".join(c["files"])
        if kind == "unchanged-range":
            return f"{c['file']}: text before '{c['end']}' must be unchanged"
        if kind == "prose-unchanged":
            return f"{c['file']}: text outside diagram-kit blocks unchanged, and no label/title/caption string changed"
        if kind == "known-issues-cleared":
            return f"tests/lib/diagram-kit-known-issues.json has no label-on-border entry for {c['file']}"
        if kind == "figure-guard":
            return (f"python3 {FIGURE_GUARD} --strict --base <the task's base commit> " + " ".join(c["files"])
                    + " (only roles and focus may differ from the base)")
        if kind == "focus-only":
            return (f"{c['file']}: the only change from the base is added focus=\"<node id>\" attributes; every focus "
                    "the base had is kept")
        if kind == "figure-report":
            return (f"{c['file']}: your `figures` list has one line per kit figure (matched by title), each focus you "
                    "set is in that line, and its words appear verbatim in the lesson")
        if kind == "command":
            return (" ".join(c["argv"]) + (f" (expects: {'; '.join(c['expect'])})" if c.get("expect") else "")
                    + (f" (must not print: {'; '.join(c['reject'])})" if c.get("reject") else ""))
        files = c.get("files")
        return f"{kind} " + (" ".join(files) if isinstance(files, list) else "<changed files>")

    # ---------- checks ----------
    def node_check(self, f):
        """Syntax check of one script. A workflow script (it opens with `export const meta` and uses await and
        return at the top level) is not a plain module: check its body inside an async function instead."""
        text = (self.wt / f).read_text(errors="replace")
        if not re.match(r"\s*export const meta\b", text):
            return self.sh(["node", "--check", f])
        body = re.sub(r"^\s*export const meta\b", "const meta", text, count=1)
        with tempfile.NamedTemporaryFile("w", suffix=".cjs", delete=False) as tmp:
            tmp.write("(async () => {" + body + "\n})\n")
        try:
            code, out = self.sh(["node", "--check", tmp.name])
        finally:
            os.unlink(tmp.name)
        return code, out.replace(os.path.realpath(tmp.name), f).replace(tmp.name, f)

    def files_arg(self, value, exts):
        if isinstance(value, list):
            return value
        return [f for f in self.changed_files() if f.endswith(exts) and (self.wt / f).is_file()]

    def run_checks(self, task, base):
        results = [self.check_hygiene(task)]
        for c in task["checks"]:
            self.wait_resources()
            try:
                ok, out = self.run_check(c, task, base)
            except subprocess.TimeoutExpired:
                ok, out = False, "check timed out after 30 minutes"
            results.append((self.describe_check(c), ok, out))
            self.log(f"{task['id']}: check {c['kind']} -> {'pass' if ok else 'FAIL'}")
        return results

    def check_hygiene(self, task):
        changed = self.changed_files()
        problems = [f"{f} is outside the allowed paths; revert it" for f in changed if not self.in_scope(task, f)]
        for f, line in self.added_lines(changed):
            if LOCAL_PATH_RE.search(line):
                problems.append(f"{f}: local folder path in added line: {line.strip()[:160]}")
            for m in EMAIL_RE.finditer(line):
                if not m.group(0).startswith(EMAIL_OK) and not m.group(0).endswith(EMAIL_OK):
                    problems.append(f"{f}: email address in added line: {line.strip()[:160]}")
            if f.endswith((".ts", ".tsx")) and ANY_RE.search(line.split("//")[0]):
                problems.append(f"{f}: `any` in added line: {line.strip()[:160]}")
            if line.startswith("\t") and f.endswith((".ts", ".tsx", ".js", ".mjs", ".cjs", ".json", ".mdx", ".md")):
                problems.append(f"{f}: tab indentation in added line: {line.strip()[:160]}")
        self.log(f"{task['id']}: check hygiene -> {'pass' if not problems else 'FAIL'}")
        return ("hygiene", not problems, "\n".join(problems[:60]))

    def run_check(self, c, task, base):
        kind = c["kind"]
        if kind == "command":
            # A fixed argument list from the task file (never from the model), run without a shell in the
            # worktree. It passes when it exits 0 (unless any_exit) and its output matches every `expect`
            # pattern and no `reject` pattern. Browser jobs go through scripts/browser-slot.sh in the argv.
            code, out = self.sh(list(c["argv"]), env=c.get("env"), timeout=c.get("timeout", 1800))
            missing = [rx for rx in c.get("expect", []) if not re.search(rx, out, re.M)]
            found = [rx for rx in c.get("reject", []) if re.search(rx, out, re.M)]
            ok = (code == 0 or c.get("any_exit", False)) and not missing and not found
            notes = ([f"exit {code}"] if code and not c.get("any_exit") else []) + \
                [f"expected output not found: {rx}" for rx in missing] + [f"output must not match: {rx}" for rx in found]
            return ok, ("\n".join(notes) + "\n" if notes else "") + out
        if kind == "vitest":
            absent = [p for p in c["paths"] if not (self.wt / p).exists()]
            if absent:  # vitest quietly skips a missing path, so a test the task must add would never fail
                return False, "test files missing: " + ", ".join(absent)
            code, out = self.sh(["npx", "vitest", "--run", "--maxWorkers", str(c.get("max_workers", 2)), *c["paths"]],
                                env={"NODE_OPTIONS": "--require @prisma/client", **c.get("env", {})})
            return code == 0, out
        if kind == "tsc":
            code, out = self.sh(["npx", "tsc", "--noEmit", "-p", "."])
            return code == 0, out
        if kind == "eslint":
            files = self.files_arg(c["paths"], (".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"))
            if not files:
                return True, "no files to lint"
            code, out = self.sh(["npx", "eslint", *files])
            return code == 0, out
        if kind == "generate":
            before = set(self.changed_files())
            code, out = self.sh(["npm", "run", "generate:curriculum"])
            drift = [f for f in set(self.changed_files()) - before if not self.in_scope(task, f)]
            if drift:
                out += ("\nGeneration changed files outside the allowed paths: " + ", ".join(sorted(drift)) +
                        ". For a lesson task this means learner-visible text or headings changed; undo that change.")
            return code == 0 and not drift, out
        if kind == "check-mdx":
            code, out = self.sh(["node", "scripts/check-mdx.mjs", "--render", *c["files"]])
            m = re.search(r"Checked \d+ file\(s\): (\d+) error\(s\)", out)
            return code == 0 and bool(m) and m.group(1) == "0", out
        if kind == "node-check":
            fails = []
            for f in self.files_arg(c["files"], (".js", ".cjs", ".mjs")):
                code, out = self.node_check(f)
                if code:
                    fails.append(out)
            return not fails, "\n".join(fails) or "ok"
        if kind == "bash-n":
            fails = []
            for f in self.files_arg(c["files"], (".sh",)):
                code, out = self.sh(["bash", "-n", f])
                if code:
                    fails.append(f"{f}: {out}")
            return not fails, "\n".join(fails) or "ok"
        if kind == "py-parse":
            fails = []
            for f in self.files_arg(c["files"], (".py",)):
                try:
                    compile((self.wt / f).read_text(), f, "exec")
                except SyntaxError as e:
                    fails.append(f"{f}: {e}")
            return not fails, "\n".join(fails) or "ok"
        if kind == "json-valid":
            fails = []
            for f in self.files_arg(c["files"], (".json",)):
                try:
                    json.loads((self.wt / f).read_text())
                except (ValueError, OSError) as e:
                    fails.append(f"{f}: {e}")
            return not fails, "\n".join(fails) or "ok"
        if kind == "no-local-paths":
            hits = []
            for f in c["files"]:
                p = self.wt / f
                if p.is_file():
                    for i, line in enumerate(p.read_text(errors="replace").splitlines(), 1):
                        if LOCAL_PATH_RE.search(line):
                            hits.append(f"{f}:{i}: {line.strip()[:200]}")
            return not hits, "\n".join(hits[:80]) or "ok"
        if kind == "unchanged-range":
            before = self.git("show", f"{base}:{c['file']}")
            after = (self.wt / c["file"]).read_text()
            cut = lambda t: t.split(c["end"])[0] if c.get("end") else t
            if c["end"] not in after:
                return False, f"heading '{c['end']}' is missing from {c['file']}"
            same = cut(before) == cut(after)
            return same, "ok" if same else f"the text of {c['file']} before '{c['end']}' changed; restore it exactly"
        if kind == "prose-unchanged":
            before = self.git("show", f"{base}:{c['file']}")
            after = (self.wt / c["file"]).read_text()
            b_prose, b_text = split_kit_blocks(before)
            a_prose, a_text = split_kit_blocks(after)
            msgs = []
            if b_prose != a_prose:
                msgs.append("text outside the diagram blocks changed; restore it exactly")
            if sorted(b_text) != sorted(a_text):
                lost = sorted(set(b_text) - set(a_text))[:20]
                new = sorted(set(a_text) - set(b_text))[:20]
                msgs.append(f"diagram text changed. Removed: {lost}. Added: {new}")
            return not msgs, "\n".join(msgs) or "ok"
        if kind == "known-issues-cleared":
            issues = json.loads((self.wt / "tests/lib/diagram-kit-known-issues.json").read_text())["issues"]
            left = [i for i in issues if i.startswith(c["file"] + " | label-on-border")]
            return not left, "entries still listed:\n" + "\n".join(left) if left else "ok"
        if kind == "doc-refs":
            missing = []
            for f in c["files"]:
                p = self.wt / f
                if not p.is_file():
                    missing.append(f"{f} does not exist")
                    continue
                code, old = self.sh(["git", "show", f"{base}:{f}"])
                already = set(self.missing_refs(p, old)) if code == 0 else set()  # only new broken refs fail
                missing += [m for m in self.missing_refs(p, p.read_text()) if m not in already]
            return not missing, "\n".join(missing[:60]) or "ok"
        if kind == "figure-guard":
            code, out = self.sh([sys.executable, FIGURE_GUARD, "--strict", "--base", base, *c["files"]])
            return code == 0, out
        if kind == "focus-only":
            before = self.git_show(base, c["file"])
            after = self.read_wt(c["file"])
            if before is None or after is None:
                return False, f"{c['file']} is missing at the base or in the worktree"
            return focus_only_change(before, after)
        if kind == "figure-report":
            return figure_report_problems(self.git_show(base, c["file"]) or "", self.read_wt(c["file"]) or "",
                                          (self.cur_report or {}).get("figures"))
        return False, f"unknown check kind {kind}"

    def missing_refs(self, p, text):
        """Relative links and backticked repository paths in a doc that do not exist."""
        rel = p.relative_to(self.wt)
        missing = []
        for target in re.findall(r"\]\(([^)\s]+)\)", text):
            if re.match(r"[a-z]+:|#|/", target):
                continue
            if not (p.parent / target.split("#")[0]).exists():
                missing.append(f"{rel}: link target {target} does not exist")
        for token in re.findall(r"`([^`\s]+)`", text):
            if not re.fullmatch(r"\.?[A-Za-z0-9_.@()-]+(/[A-Za-z0-9_.@()-]+)+/?", token):
                continue
            if token.startswith(("@", "http")):
                continue
            if not (self.wt / token).exists() and not (p.parent / token).exists():
                missing.append(f"{rel}: path `{token}` does not exist")
        return missing

    @staticmethod
    def failure_text(results, limit=3500, focus=None):
        parts = [f"CHECK FAILED: {name}\n{compact(out, focus=focus)}" for name, ok, out in results if not ok]
        text = "\n\n".join(parts)
        return text if len(text) <= limit else text[:limit] + "\n... (cut)"

    # ---------- one task (full or lean) ----------
    def run_task(self, task):
        tid = task["id"]
        profile = self.profile(task)
        self.log_file = self.state_dir / "logs" / f"{tid}.log"
        self.log_file.parent.mkdir(parents=True, exist_ok=True)
        st = self.state["tasks"].setdefault(tid, {})
        st.update({"status": "in_progress", "profile": profile, "started": now(), "calls": [], "checks": {},
                   "review": "", "notes": "", "commit": ""})
        self.save()
        self.reset_worktree()
        base = self.git("rev-parse", "HEAD").strip()
        st["base"] = base
        brief = self.brief(task)
        executor, schema, fix_ask = self.args.executor, EXEC_SCHEMA, FIX_ASK

        if profile == "full":
            plan = self.agy(tid, "plan", brief + PLAN_ASK, self.args.planner, "plan")
            plan_text = plan["response"].strip() + "\n\n" + self.plan_artifacts(plan["conversation"])
            if plan["status"] != "SUCCESS" or not plan_text.strip():
                plan_text = "(the planner returned no plan; plan the work yourself)"
            execute = self.agy(tid, "execute", brief + "\nPLAN FROM THE PLANNER (check it against the files as you go)\n"
                               + plan_text[:30000] + EXEC_ASK, self.args.executor, "accept-edits", schema=EXEC_SCHEMA)
            fix_rounds, reviewer = self.args.fix_rounds, self.args.reviewer
        elif profile == "judge":
            executor, schema, fix_ask = self.args.judge_executor, JUDGE_EXEC_SCHEMA, JUDGE_FIX_ASK
            execute = self.agy(tid, "execute", brief + JUDGE_ASK, executor, "accept-edits", schema=schema)
            fix_rounds, reviewer = self.args.judge_fix_rounds, self.args.judge_reviewer
        else:
            execute = self.agy(tid, "execute", brief + LEAN_ASK, self.args.executor, "accept-edits",
                               schema=EXEC_SCHEMA)
            fix_rounds, reviewer = self.args.lean_fix_rounds, self.args.lean_reviewer
        conv = execute["conversation"]
        # judge: a lesson where no figure names a focal part is a valid outcome with no edit, so a call that
        # returned its report is not a failure even when nothing changed
        if execute["status"] != "SUCCESS" and not self.changed_files() and not (profile == "judge"
                                                                                  and execute["structured"]):
            return self.finish(task, "failed", f"executor call ended {execute['status']}: {execute['response'][:400]}")
        exec_report = execute["structured"] or {}

        self.cur_report = exec_report
        results = self.run_checks(task, base)
        rounds = 0
        while not all(ok for _, ok, _ in results) and rounds < fix_rounds:
            rounds += 1
            fix = self.agy(tid, f"fix{rounds}", f"Fix round {rounds} of {fix_rounds}. The driver's checks failed. "
                           "Fix the cause inside the allowed paths only.\n\n" + self.failure_text(results) + fix_ask,
                           executor, "accept-edits", conversation=conv, schema=schema)
            exec_report = fix["structured"] or exec_report
            self.cur_report = exec_report
            results = self.run_checks(task, base)
        st["checks"] = {name: ("pass" if ok else "fail") for name, ok, _ in results}
        if not all(ok for _, ok, _ in results):
            return self.finish(task, "failed", "checks still failing after fix rounds:\n" + self.failure_text(results, 1500))
        changed = self.changed_files()
        figure_lines = figure_report_text(exec_report.get("figures")) if profile == "judge" else ""
        if figure_lines:
            st["figures"] = exec_report.get("figures")
        if not changed:
            return self.finish(task, "no-change", ((exec_report.get("notes_for_reviewer") or "")[:1500]
                                                   + (("\nFigures:\n" + figure_lines) if figure_lines else "")))

        if profile == "judge":
            review_prompt = REVIEW_ASK_JUDGE.format(brief=brief, figures=figure_lines, diff=self.full_diff(changed))
        else:
            review_prompt = REVIEW_ASK_ONE.format(brief=brief, diff=self.full_diff(changed))
        verdict = self.review(tid, review_prompt, reviewer, st, [tid])
        blocking = [p for p in verdict["problems"] if p["blocking"]]
        others = [p for p in verdict["problems"] if not p["blocking"]]
        status = "done"
        if verdict["verdict"] == "none":
            st["review"] = "no verdict"
            status = "done-review-flagged"
        elif blocking:
            fix = self.agy(tid, "review-fix", "A reviewer read your diff and found these blocking problems. Fix each "
                           "one inside the allowed paths, or say in notes_for_reviewer why it is wrong.\n- "
                           + "\n- ".join(p["problem"] for p in blocking) + fix_ask, executor,
                           "accept-edits", conversation=conv, schema=schema)
            exec_report = fix["structured"] or exec_report
            self.cur_report = exec_report
            results = self.run_checks(task, base)
            st["checks"] = {name: ("pass" if ok else "fail") for name, ok, _ in results}
            if not all(ok for _, ok, _ in results):
                return self.finish(task, "failed", "checks failed after the review fix:\n" + self.failure_text(results, 1500))
            changed = self.changed_files()
            if profile == "judge":
                figure_lines = figure_report_text(exec_report.get("figures")) or figure_lines
                if not changed:  # the fix took every focus back out
                    return self.finish(task, "no-change", "the review fix removed every focus. Review: "
                                       + "; ".join(p["problem"] for p in blocking)[:1200])
            st["review"] = "blocking problems -> fixed (not re-reviewed)"
            status = "done-review-flagged"
        else:
            st["review"] = "ok" if not others else "ok with remarks"
        review_notes = "; ".join(("BLOCKING: " if p["blocking"] else "") + p["problem"] for p in verdict["problems"])
        review_notes = (review_notes + " " + verdict.get("notes_for_reviewer", "")).strip()[:1500]
        notes = ((exec_report.get("notes_for_reviewer") or "") + (" | Review: " + review_notes if review_notes else "")).strip(" |")
        return self.commit(task, changed, exec_report, status, notes,
                           extra=("Figures (executor's report; check each against the lesson):\n" + figure_lines)
                           if figure_lines else "")

    def review(self, unit_id, prompt, model, record, task_ids):
        """A strict JSON verdict. No verdict after one continuation gives verdict 'none' (no fix call is spent)."""
        res = self.agy(unit_id, "review", prompt, model, "plan", schema=REVIEW_SCHEMA, record=record)
        v = res["structured"] or {}
        if v.get("verdict") not in ("ok", "problems"):
            return {"verdict": "none", "problems": [], "notes_for_reviewer": "the review returned no verdict"}
        problems = []
        for p in v.get("problems") or []:
            if isinstance(p, str):
                p = {"task": task_ids[0] if len(task_ids) == 1 else "", "problem": p, "blocking": True}
            if not isinstance(p, dict) or not p.get("problem"):
                continue
            task = p.get("task") or (task_ids[0] if len(task_ids) == 1 else "")
            problems.append({"task": task, "problem": str(p["problem"])[:800], "blocking": bool(p.get("blocking"))})
        return {"verdict": v["verdict"], "problems": problems, "notes_for_reviewer": str(v.get("notes_for_reviewer", ""))}

    def commit_message(self, task, summary, how, extra="", co_author=CO_AUTHOR):
        tid = task["id"]
        st = self.state["tasks"][tid]
        body = (f"{summary.strip()[:1500]}\n\n" if summary.strip() else "") + (
            f"{row_text(task)[0].upper() + row_text(task)[1:]} ({tid}). {how}, checked by the agy-backlog driver "
            f"({', '.join(['hygiene'] + [c['kind'] for c in task['checks']])}), Neon review: {st['review']}. "
            "Not yet reviewed by Claude.")
        if extra:
            body += "\n\n" + extra.strip()
        return f"{tid}: {task['commit_subject']}\n\n{body}\n\n{co_author}\n"

    def commit(self, task, changed, exec_report, status, notes, extra=""):
        tid = task["id"]
        outside = [f for f in changed if not self.in_scope(task, f)]
        if outside:
            patch = self.save_patch(tid)
            return self.finish(task, "needs-review", f"files outside the allowed paths changed: {outside}; "
                               f"diff saved to {patch}, nothing committed")
        self.assert_branch()
        self.git("add", "-A", "--", *changed)
        staged = [f for f in self.git("diff", "--cached", "--name-only", "-z").split("\0") if f]
        stray = [f for f in staged if not self.in_scope(task, f)]
        if stray:
            self.git("reset", "-q")
            patch = self.save_patch(tid)
            return self.finish(task, "needs-review", f"staged files outside the allowed paths: {stray}; diff in {patch}")
        how = ("Planned by Gemini 4 Neon, written by Gemini 4 Carbon" if self.profile(task) == "full"
               else "Written by Gemini 4 Carbon (lean profile: no separate planning call)")
        co_author = CO_AUTHOR
        if self.profile(task) == "judge":
            how = (f"Written by {self.args.judge_executor} through Antigravity (judge profile), reviewed by "
                   f"{self.args.judge_reviewer}")
            co_author = co_author_for(self.args.judge_executor)
        if self.args.cli == "codex":
            how = (f"Written by OpenAI Codex ({self.args.judge_executor if self.profile(task) == 'judge' else self.args.executor}, "
                   f"effort {self.args.codex_effort}) under the backlog driver ({self.profile(task)} profile), reviewed by a "
                   "second, read-only Codex call")
            co_author = CODEX_CO_AUTHOR
        self.git("commit", "-q", "--no-verify", "-m", self.commit_message(task, exec_report.get("summary") or "", how,
                                                                          extra, co_author))
        self.state["tasks"][tid]["commit"] = self.git("rev-parse", "--short", "HEAD").strip()
        notes += self.push()
        return self.finish(task, status, notes)

    def push(self):
        code, out = self.sh(["git", "push", "-q", "-u", "origin", f"HEAD:refs/heads/{self.args.branch}"])
        return f" | push failed: {out[-300:]}" if code else ""

    def save_patch(self, tid):
        self.git("add", "-A", "--", ".")
        patch = self.state_dir / "patches" / f"{tid}.patch"
        patch.parent.mkdir(parents=True, exist_ok=True)
        patch.write_text(self.git("diff", "--cached", "--binary"))
        self.git("reset", "-q")
        return patch

    def finish(self, task, status, notes, reset=True):
        tid = task["id"]
        st = self.state["tasks"][tid]
        st.update({"status": status, "finished": now(), "notes": notes})
        if reset and status not in ("done", "done-review-flagged"):
            self.reset_worktree()
        self.save()
        self.log(f"{tid}: {status}. {notes[:300]}")
        return status

    # ---------- a batch of lessons (lean) ----------
    def own_files(self, task, spec):
        return [p for p in task["allowed"] if p != spec["shared_list"]]

    def list_entries(self, text):
        return json.loads(text)["issues"] if text else []

    def write_list(self, entries):
        """Writes the shared known-issues list as HEAD's file with exactly `entries` as its issues."""
        spec_path = self.cur_spec["shared_list"]
        obj = json.loads(self.git("show", f"HEAD:{spec_path}"))
        obj["issues"] = entries
        self.write_wt(spec_path, json.dumps(obj, indent=2, ensure_ascii=False) + "\n")

    def snapshot(self, members, spec, entries):
        """Per lesson: (own file texts, entries the agent removed). Entries the agent added are ignored."""
        agent = set(self.list_entries(self.read_wt(spec["shared_list"])))
        return {m["id"]: (tuple(self.read_wt(f) for f in self.own_files(m, spec)),
                          tuple(e for e in entries[m["id"]] if e not in agent)) for m in members}

    def apply(self, members, spec, snap):
        """Worktree = HEAD plus, for each given lesson, its own files and the removal of its own entries."""
        self.reset_worktree()
        removed = set()
        for m in members:
            texts, gone = snap[m["id"]]
            for f, t in zip(self.own_files(m, spec), texts):
                self.write_wt(f, t)
            removed |= set(gone)
        head_entries = self.list_entries(self.git("show", f"HEAD:{spec['shared_list']}"))
        if removed:
            self.write_list([e for e in head_entries if e not in removed])

    def verify(self, m, spec, snap, base):
        self.apply([m], spec, snap)
        results = self.run_checks(m, base)
        self.reset_worktree()
        return results

    def run_batch(self, bid, members):
        spec = self.batches[bid]
        self.cur_spec = spec
        self.log_file = self.state_dir / "logs" / f"{bid}.log"
        self.log_file.parent.mkdir(parents=True, exist_ok=True)
        bst = self.state["batches"].setdefault(bid, {})
        bst.update({"status": "in_progress", "started": now(), "members": [m["id"] for m in members], "calls": []})
        for m in members:
            self.state["tasks"][m["id"]] = {"status": "in_progress", "profile": "lean", "batch": bid, "started": now(),
                                            "calls": [], "checks": {}, "review": "", "notes": "", "commit": ""}
        self.save()
        self.reset_worktree()
        base = self.git("rev-parse", "HEAD").strip()
        bst["base"] = base
        head_entries = self.list_entries(self.read_wt(spec["shared_list"]))
        entries = {}
        for m in members:
            files = self.own_files(m, spec)
            entries[m["id"]] = [e for e in head_entries if any(e.startswith(f + " | " + spec["entry_code"]) for f in files)]
        brief = self.batch_brief(bid, members, entries)
        bst["weekly_start"] = (self.state.get("last_usage") or {}).get("weekly", {}).get("remaining")

        execute = self.agy(bid, "execute", brief + BATCH_EXEC_ASK, self.args.executor, "accept-edits",
                           schema=BATCH_EXEC_SCHEMA, record=bst)
        conv = execute["conversation"]
        reports = {r.get("task"): r for r in (execute["structured"] or {}).get("lessons", []) if isinstance(r, dict)}
        snap = self.snapshot(members, spec, entries)
        stray = [f for f in self.changed_files() if not any(self.in_scope(m, f) for m in members)]
        if stray:
            bst["stray"] = stray
            self.log(f"{bid}: files outside every lesson's allowed paths were changed and will be dropped: {stray}")

        verified = {}  # id -> (snapshot entry, ok, results)

        def unchanged(m):
            texts, gone = snap[m["id"]]
            return not gone and all(t == self.git_show(base, f) for f, t in zip(self.own_files(m, spec), texts))

        def check_changed():
            for m in members:
                if m["id"] in verified and verified[m["id"]][0] == snap[m["id"]]:
                    continue  # the same state was checked before; the checks are deterministic
                if unchanged(m):
                    verified[m["id"]] = (snap[m["id"]], False, [("changed", False, "the lesson was not changed")])
                    continue
                results = self.verify(m, spec, snap, base)
                verified[m["id"]] = (snap[m["id"]], all(ok for _, ok, _ in results), results)
                self.state["tasks"][m["id"]]["checks"] = {n: ("pass" if ok else "fail") for n, ok, _ in results}
                self.save()

        if execute["status"] != "SUCCESS" and all(unchanged(m) for m in members):
            for m in members:
                self.finish(m, "failed", f"batch executor call ended {execute['status']}: {execute['response'][:300]}",
                            reset=False)
            self.reset_worktree()
            bst.update({"status": "finished", "finished": now()})
            self.save()
            return
        check_changed()
        rounds = 0
        while rounds < self.args.lean_fix_rounds:
            failing = [m for m in members if not verified[m["id"]][1] and not unchanged(m)]
            untouched = [m for m in members if unchanged(m)]
            if not failing and not untouched:
                break
            rounds += 1
            self.apply(members, spec, snap)  # the agent continues from its own combined state
            parts = [f"[{m['id']}]\n" + self.failure_text(verified[m["id"]][2], 2000, focus=self.own_files(m, spec)[0])
                     for m in failing]
            parts += [f"[{m['id']}] not changed yet; it still has its known-issues entries" for m in untouched]
            fix = self.agy(bid, f"fix{rounds}", f"Fix round {rounds} of {self.args.lean_fix_rounds}. The driver checked "
                           "each lesson alone. These lessons need work; leave the passing ones as they are.\n\n"
                           + "\n\n".join(parts) + BATCH_FIX_ASK, self.args.executor, "accept-edits",
                           conversation=conv, schema=BATCH_EXEC_SCHEMA, record=bst)
            reports.update({r.get("task"): r for r in (fix["structured"] or {}).get("lessons", []) if isinstance(r, dict)})
            snap = self.snapshot(members, spec, entries)
            check_changed()

        passed = [m for m in members if verified[m["id"]][1] and not unchanged(m)]
        for m in members:
            if m in passed:
                continue
            if unchanged(m):
                self.finish(m, "failed", "the batch call left this lesson unchanged"
                            + (": " + reports[m["id"]].get("notes_for_reviewer", "") if m["id"] in reports else ""),
                            reset=False)
            else:
                self.finish(m, "failed", "reverted; checks still failing after fix rounds:\n"
                            + self.failure_text(verified[m["id"]][2], 1500), reset=False)
        if not passed:
            self.reset_worktree()
            bst.update({"status": "finished", "finished": now()})
            self.save()
            return

        # one review of every passing lesson together
        self.apply(passed, spec, snap)
        diff = self.full_diff(self.changed_files(), against=base)
        verdict = self.review(bid, REVIEW_ASK_BATCH.format(brief=brief, ids=", ".join(m["id"] for m in passed),
                                                            diff=diff), self.args.lean_reviewer, bst,
                              [m["id"] for m in passed])
        blocking = {}
        for p in verdict["problems"]:
            if p["blocking"]:
                blocking.setdefault(p["task"] if p["task"] in {m["id"] for m in passed} else "", []).append(p["problem"])
        if blocking:
            fix = self.agy(bid, "review-fix", "A reviewer read the diff of the passing lessons and found these blocking "
                           "problems. Fix each one, or say in notes_for_reviewer why it is wrong. Lessons not named "
                           "here passed; leave them. Lessons that failed the checks were reverted; leave them too.\n\n"
                           + "\n".join(f"[{k or 'batch'}] {p}" for k, v in blocking.items() for p in v) + BATCH_FIX_ASK,
                           self.args.executor, "accept-edits", conversation=conv, schema=BATCH_EXEC_SCHEMA, record=bst)
            reports.update({r.get("task"): r for r in (fix["structured"] or {}).get("lessons", []) if isinstance(r, dict)})
            snap = self.snapshot(passed, spec, entries)  # failed lessons stay reverted
            check_changed_subset = [m for m in passed if verified[m["id"]][0] != snap[m["id"]]]
            for m in check_changed_subset:
                results = self.verify(m, spec, snap, base)
                verified[m["id"]] = (snap[m["id"]], all(ok for _, ok, _ in results), results)
                self.state["tasks"][m["id"]]["checks"] = {n: ("pass" if ok else "fail") for n, ok, _ in results}
            for m in [m for m in passed if not verified[m["id"]][1] or unchanged(m)]:
                passed.remove(m)
                self.finish(m, "failed", "reverted; checks failed after the review fix:\n"
                            + self.failure_text(verified[m["id"]][2], 1500), reset=False)

        # one commit per passing lesson, each exactly the state that passed its checks
        self.reset_worktree()
        how = f"Written by Gemini 4 Carbon in batch {bid} (lean profile, one call for {len(members)} lessons)"
        for m in passed:
            tid = m["id"]
            st = self.state["tasks"][tid]
            mine = [p["problem"] for p in verdict["problems"] if p["task"] == tid]
            if verdict["verdict"] == "none":
                st["review"], status = "no verdict", "done-review-flagged"
            elif blocking.get(tid) or blocking.get(""):
                st["review"], status = "blocking problems -> fixed (not re-reviewed)", "done-review-flagged"
            else:
                st["review"], status = ("ok" if not mine else "ok with remarks"), "done"
            self.apply([m], spec, snap)
            changed = self.changed_files()
            if any(not self.in_scope(m, f) for f in changed):  # cannot happen: apply writes only in-scope files
                self.finish(m, "needs-review", f"unexpected files changed: {changed}")
                continue
            self.git("add", "-A", "--", *changed)
            rep = reports.get(tid, {})
            self.git("commit", "-q", "--no-verify", "-m", self.commit_message(m, rep.get("summary") or "", how))
            st["commit"] = self.git("rev-parse", "--short", "HEAD").strip()
            notes = (rep.get("notes_for_reviewer") or "")
            rnotes = "; ".join(mine + blocking.get("", []))
            if rnotes or verdict["verdict"] == "none":
                notes += " | Review: " + (rnotes or verdict["notes_for_reviewer"])
            self.finish(m, status, notes.strip(" |")[:1500])
        push_note = self.push()
        if push_note:
            bst["push"] = push_note
        u = self.read_usage()
        bst.update({"status": "finished", "finished": now(),
                    "weekly_end": (u or {}).get("weekly", {}).get("remaining")})
        if u:
            self.state["last_usage"] = {**u, "read_at": now()}
        self.save()
        self.log(f"{bid}: finished; committed {len(passed)} of {len(members)} lessons")

    def git_show(self, rev, path):
        code, out = self.sh(["git", "show", f"{rev}:{path}"])
        return out if code == 0 else None

    # ---------- summary ----------
    def write_summary(self):
        rows = ["| Task | Profile | Status | Commit | Checks | Review | Notes for the reviewer |",
                "|---|---|---|---|---|---|---|"]
        for t in self.tasks:
            st = self.state["tasks"].get(t["id"], {})
            checks = ", ".join(f"{k.split(' ')[0]}:{v}" for k, v in st.get("checks", {}).items())
            notes = (st.get("notes") or "").replace("|", "/").replace("\n", " ")[:400]
            prof = (t.get("batch") or "") or self.profile(t)
            rows.append(f"| {t['id']} | {prof} | {st.get('status', 'pending')} | {st.get('commit', '')} | {checks} | "
                        f"{st.get('review', '')} | {notes} |")
        u = self.state.get("last_usage", {})
        head = (f"# agy backlog run\n\nBranch `{self.args.branch}` in `{self.wt.name}`. Updated {now()}. "
                f"Gemini weekly remaining {u.get('weekly', {}).get('remaining', '?')}%, five-hour "
                f"{u.get('five_hour', {}).get('remaining', '?')}%. Stopped: {self.state.get('stopped', '')}\n\n")
        (self.state_dir / "summary.md").write_text(head + "\n".join(rows) + "\n")

    # ---------- entry points ----------
    def units(self, only):
        """Tasks in file order; the members of a batch become one unit at the place of its first member."""
        seen, units = set(), []
        for t in self.tasks:
            if only and t["id"] not in only:
                continue
            if self.state["tasks"].get(t["id"], {}).get("status") in DONE:
                continue
            bid = t.get("batch")
            if bid:
                if bid in seen:
                    continue
                seen.add(bid)
                members = [m for m in self.tasks if m.get("batch") == bid and (not only or m["id"] in only)
                           and self.state["tasks"].get(m["id"], {}).get("status") not in DONE]
                units.append(("batch", bid, members))
            else:
                units.append((self.profile(t), t["id"], [t]))
        return units

    def run(self):
        done_this_run, skipped, waiting = 0, [], []
        only = set(filter(None, (self.args.only or "").split(",")))
        self.state["stopped"] = ""
        self.save()
        margins = {"full": self.args.margin_full, "lean": self.args.margin_lean, "batch": self.args.margin_batch,
                   "judge": self.args.margin_judge}
        for kind, uid, members in self.units(only):
            if self.args.limit and done_this_run >= self.args.limit:
                break
            self.stop_requested()
            absent = [p for m in members for p in m.get("requires", []) if not (self.wt / p).exists()]
            if absent:
                waiting.append(uid)
                self.log(f"{uid}: skipped; not on the branch yet: {', '.join(absent)} (stays pending)")
                continue
            usage = self.gate_usage()
            weekly = usage["weekly"]["remaining"]
            if weekly - margins[kind] < self.args.weekly_stop:
                skipped.append(uid)
                self.log(f"{uid}: skipped; weekly remaining {weekly}% leaves less than its {margins[kind]}-point "
                         f"margin above the {self.args.weekly_stop}% line")
                continue
            try:
                if kind == "batch":
                    self.run_batch(uid, members)
                else:
                    self.run_task(members[0])
                if kind == "judge":
                    self.judge_breaker(members[0])
            except StopRun:
                for m in members:
                    st = self.state["tasks"].get(m["id"], {})
                    if st.get("status") not in DONE:
                        st.update({"status": "pending", "notes": "interrupted; reruns from the start"})
                if kind == "batch":
                    self.state["batches"].get(uid, {})["status"] = "interrupted"
                self.reset_worktree()
                self.save()
                raise
            except (RuntimeError, OSError, subprocess.SubprocessError, json.JSONDecodeError) as e:
                for m in members:
                    if self.state["tasks"].get(m["id"], {}).get("status") not in DONE:
                        self.finish(m, "failed", f"driver error: {e}"[:1500])
            done_this_run += 1
        if skipped:
            self.state["stopped"] = f"{now()}: not enough weekly quota above the line for {', '.join(skipped)}"
        self.log(f"run finished: {done_this_run} unit(s) processed" + (f", {len(skipped)} skipped" if skipped else "")
                 + (f", {len(waiting)} waiting for files not on the branch ({', '.join(waiting)})" if waiting else ""))

    def judge_breaker(self, task):
        """The judge executor runs on a separate pool that `agy usage` gating does not watch. Two judge tasks in a
        row whose executor call failed outright stop the run (both go back to pending), so an empty pool does not
        mark the rest of the list failed."""
        st = self.state["tasks"].get(task["id"], {})
        if st.get("status") == "failed" and st.get("notes", "").startswith("executor call ended"):
            self.judge_failures = getattr(self, "judge_failures", []) + [task["id"]]
        else:
            self.judge_failures = []
        if len(self.judge_failures) >= 2:
            for tid in self.judge_failures:
                self.state["tasks"][tid].update({"status": "pending", "notes": "executor call failed; reruns"})
            self.save()
            raise StopRun(f"the judge executor {self.args.judge_executor} failed on {', '.join(self.judge_failures)} "
                          "in a row (its pool may be empty)")

    def print_briefs(self):
        for kind, uid, members in self.units(set()):
            print("=" * 100)
            if kind == "batch":
                self.cur_spec = self.batches[uid]
                spec = self.batches[uid]
                head = self.list_entries(self.read_wt(spec["shared_list"]))
                entries = {m["id"]: [e for e in head if any(e.startswith(f + " | " + spec["entry_code"])
                                                            for f in self.own_files(m, spec))] for m in members}
                print(f"[{kind}] {uid}\n" + self.batch_brief(uid, members, entries) + BATCH_EXEC_ASK)
            elif kind == "judge":
                print(f"[{kind}] {uid}\n" + self.brief(members[0]) + JUDGE_ASK)
            else:
                print(f"[{kind}] {uid}\n" + self.brief(members[0]) + (LEAN_ASK if kind == "lean" else PLAN_ASK))

    def list_units(self):
        """Every task (done ones included, with their status), the agy calls and the check commands, without calling
        agy or touching the worktree or the state folder. <...> marks a value known only at run time."""
        a = self.args
        roles = {
            "full": [("plan", a.planner, "plan", PLAN_ASK, None), ("execute", a.executor, "accept-edits", EXEC_ASK,
                                                                     "exec"),
                     ("fix (up to %d, same conversation)" % a.fix_rounds, a.executor, "accept-edits", FIX_ASK, "exec"),
                     ("review", a.reviewer, "plan", "", "review")],
            "lean": [("execute", a.executor, "accept-edits", LEAN_ASK, "exec"),
                     ("fix (up to %d, same conversation)" % a.lean_fix_rounds, a.executor, "accept-edits", FIX_ASK,
                      "exec"), ("review", a.lean_reviewer, "plan", "", "review")],
            "batch": [("execute (one call for the batch)", a.executor, "accept-edits", BATCH_EXEC_ASK, "batch"),
                      ("fix (up to %d, same conversation)" % a.lean_fix_rounds, a.executor, "accept-edits",
                       BATCH_FIX_ASK, "batch"), ("review (one for the batch)", a.lean_reviewer, "plan", "", "review")],
            "judge": [("execute", a.judge_executor, "accept-edits", JUDGE_ASK, "judge"),
                      ("fix (up to %d, same conversation)" % a.judge_fix_rounds, a.judge_executor, "accept-edits",
                       JUDGE_FIX_ASK, "judge"), ("review", a.judge_reviewer, "plan", "", "review")],
        }
        margins = {"full": a.margin_full, "lean": a.margin_lean, "batch": a.margin_batch, "judge": a.margin_judge}
        print(f"tasks {a.tasks}\nbranch {a.branch} from {a.base}, worktree {self.wt}, state {self.state_dir}\n"
              f"weekly stop {a.weekly_stop}%")
        seen = set()
        counts = {}
        for t in self.tasks:
            bid = t.get("batch")
            if bid and bid in seen:
                continue
            kind = "batch" if bid else self.profile(t)
            members = [m for m in self.tasks if m.get("batch") == bid] if bid else [t]
            seen.add(bid)
            counts[kind] = counts.get(kind, 0) + len(members)
            uid = bid or t["id"]
            print("=" * 100)
            print(f"[{kind}] {uid}: margin {margins[kind]} weekly points above the line")
            for m in members:
                status = self.state["tasks"].get(m["id"], {}).get("status", "pending")
                print(f"  task {m['id']} ({status}): {m['commit_subject']}")
                if m.get("requires"):
                    print(f"    requires on the branch: {', '.join(m['requires'])}")
                print(f"    allowed: {', '.join(m['allowed'])}")
            for tag, model, mode, ask, schema in roles[kind]:
                conv = "<conversation>" if tag.startswith("fix") else None
                what = f"brief + {len(ask)} characters of role text" if ask else "review text, brief and diff"
                cmd = agy_command(f"<{tag.split(' ')[0]} prompt: {what}>",
                                  model, mode, conv, f"<{schema} schema>" if schema else None)
                print(f"  agy {tag}: " + " ".join(cmd))
            print("  checks (per task" + (", each lesson alone" if kind == "batch" else "") + "):")
            print("    hygiene (driver: allowed paths; no local paths, emails, `any` or tabs in added lines)")
            for c in members[0]["checks"]:
                print("    " + self.describe_check(c).replace("<the task's base commit>", "<base commit>"))
        print("=" * 100)
        print("tasks by profile: " + ", ".join(f"{k} {v}" for k, v in counts.items()) + f"; {len(self.tasks)} in all")

    def smoke(self):
        task = next(t for t in self.tasks if self.state["tasks"].get(t["id"], {}).get("status") not in DONE)
        sid = "SMOKE-" + task["id"]
        self.log_file = self.state_dir / "logs" / f"{sid}.log"
        self.log_file.parent.mkdir(parents=True, exist_ok=True)
        self.state["tasks"][sid] = {"status": "smoke", "started": now()}
        self.reset_worktree()
        base = self.git("rev-parse", "HEAD").strip()
        before = self.read_usage()
        plan = self.agy(sid, "plan", self.brief(task) + PLAN_ASK, self.args.planner, "plan")
        edit = self.agy(sid, "edit", "Create a file named agy-smoke.txt in the current folder containing exactly the "
                        "line: smoke ok. Edit nothing else." + EXEC_ASK, self.args.executor, "accept-edits",
                        schema=EXEC_SCHEMA)
        changed = self.changed_files()
        hygiene = self.check_hygiene(task)
        self.wait_resources()
        first = task["checks"][0]
        ok, out = self.run_check(first, task, base)
        after = self.read_usage()
        self.reset_worktree()
        report = {
            "task": task["id"], "usage_before": before, "usage_after": after,
            "plan_status": plan["status"], "plan_chars": len(plan["response"]), "plan_head": plan["response"][:600],
            "edit_status": edit["status"], "edit_report": edit["structured"], "changed_files": changed,
            "hygiene_flags_out_of_scope": not hygiene[1], "first_check": self.describe_check(first),
            "first_check_ok": ok, "first_check_tail": out[-600:], "worktree_clean_after_reset": not self.changed_files(),
        }
        self.state["tasks"].pop(sid, None)
        self.state["smoke"] = {**report, "at": now()}
        self.state["last_usage"] = {**(after or {}), "read_at": now()}
        self.save()
        print(json.dumps(report, indent=1))


PLAN_ASK = ("\nYOUR ROLE: planner. Read the files you need; do not edit anything. Reply with a numbered, concrete plan: "
            "every file to change, the exact edits, the tests to add, and the risks. Your reply text is handed to an "
            "executor model that has not seen the files, so put the whole plan in the reply itself.\n")
EXEC_ASK = ("\nYOUR ROLE: executor. Make the edits with your file tools. You have no shell: do not try to run "
            "commands; the driver runs the checks when you finish and sends you any failures. When you are done, "
            "return summary (what you changed, imperative, two to five sentences), files_changed, and "
            "notes_for_reviewer (anything a reviewer must check, any decision you made, anything left undone).\n")
LEAN_ASK = ("\nYOUR ROLE: planner and executor in one. Read only what you need, decide the change, then make the edits "
            "with your file tools; do not write out a separate plan. You have no shell: the driver runs the checks "
            "when you finish and sends you any failures. When you are done, return summary (what you changed, "
            "imperative, two to five sentences), files_changed, and notes_for_reviewer (anything a reviewer must "
            "check, any decision you made, anything left undone).\n")
FIX_ASK = "\nReturn the same JSON as before (summary, files_changed, notes_for_reviewer).\n"
BATCH_EXEC_ASK = ("\nYOUR ROLE: planner and executor in one. Read the kit source once, then fix the lessons one after "
                  "another with your file tools; do not write out a separate plan. You have no shell: the driver "
                  "checks each lesson on its own when you finish and sends back only the failures. Return lessons: "
                  "one item per lesson with task (its id in brackets above), summary (what you changed, imperative, "
                  "one to three sentences) and notes_for_reviewer (decisions, anything left undone).\n")
BATCH_FIX_ASK = "\nReturn the same JSON as before (lessons: task, summary, notes_for_reviewer) for the lessons you touched.\n"
REVIEW_RULES = ("You may read files in the worktree only if the diff lacks context you need; do not edit anything. Do "
                "not run any command (commands are blocked here, and a blocked action ends your turn with no verdict): "
                "the driver has already run every check listed in the brief and they all passed. Answer verdict 'ok' "
                "with an empty problems list, or verdict 'problems' with one item per concrete problem: task (the task "
                "id), problem (what is wrong and how to fix it), and blocking (true only if the change is wrong, breaks "
                "a repository rule or does not do what the brief asks; false for style or optional improvements). Put "
                "anything a human reviewer should look at in notes_for_reviewer.")
REVIEW_ASK_ONE = ("You are a strict code reviewer. Below are a task brief and the diff an executor produced for it. "
                  "Check that the diff does what the brief asks, stays inside the allowed paths, keeps every repository "
                  "rule (no learner-visible wording change in lessons, no removed content, tests for code changes, no "
                  "`any`, no local paths or emails), and is correct. " + REVIEW_RULES +
                  "\n\nBRIEF\n{brief}\n\nDIFF\n{diff}\n")
REVIEW_ASK_BATCH = ("You are a strict reviewer. Below are a batch brief and the diff for the lessons that passed the "
                    "driver's checks ({ids}). Check, lesson by lesson, that only diagram layout data changed (no label, "
                    "title, caption or prose change, no removed node or edge), that the layout still reads sensibly "
                    "(flow direction, grouping inside containers), and that exactly that lesson's known-issues entries "
                    "were removed. " + REVIEW_RULES + "\n\nBRIEF\n{brief}\n\nDIFF\n{diff}\n")
JUDGE_ASK = ("\nYOUR ROLE: reader and editor in one. This is a reading judgement, not a layout or wording task. Read the "
             "lesson, figure by figure, then make the edits with your file tools; do not write out a separate plan. "
             "You have no shell: the driver runs the checks when you finish and sends you any failures. A lesson "
             "where no figure names its focal part is a correct result with no edit; never add a focus to have "
             "something to show. When you are done, write in your final message ONE LINE PER KIT FIGURE of the "
             "lesson (every <ArchitectureDiagram>, <SequenceDiagram> and <TimingDiagram>, in file order): the "
             "figure's line number and title, the focus you set (or \"none named\", or \"n/a\" for a sequence or "
             "timing diagram, which take no focus, or the focus it already had), and the exact words of the caption, "
             "<desc> or introducing sentence that name that part as the point of the figure (for \"none named\", a "
             "few words on why: a flow, several equal parts, a part named only as an example). Then return the JSON: "
             "summary (what you changed, imperative, one to three sentences), files_changed, notes_for_reviewer, and "
             "figures, the same lines as items (line, tag, title exactly as in the file, focus, words). The words of "
             "a focus you set must be copied verbatim from the lesson: the driver checks that they are in it.\n")
JUDGE_FIX_ASK = ("\nReturn the same JSON as before (summary, files_changed, notes_for_reviewer, figures with one item "
                 "per kit figure).\n")
REVIEW_ASK_JUDGE = ("You are a strict reviewer of a reading judgement, from a different model family than the editor. "
                    "Below are a task brief, the editor's report (one line per kit figure: the focus it set or "
                    "\"none named\", and the words it gives as the reason) and the diff. Open the lesson file and "
                    "check EVERY line of the report against the lesson text around that figure (its caption, its "
                    "<desc>, the sentence that introduces it). A focus is right only when those words name that one "
                    "part as the point of the figure. It is wrong (blocking: true, name the figure and say to remove "
                    "the focus) when the part is a hub or a sink the words do not name, one of several equal parts, a "
                    "step in a flow the figure is about, or a part the words mention only as an example, or when the "
                    "quoted words are not about that figure. A figure the editor marked \"none named\" whose words "
                    "clearly name one part is a missed focus: report it with blocking: false and the words. Check also "
                    "that the focus id is the node the words name (not a neighbour with a similar label). "
                    + REVIEW_RULES + "\n\nBRIEF\n{brief}\n\nEDITOR'S FIGURE LINES\n{figures}\n\nDIFF\n{diff}\n")


def co_author_for(model):
    """The commit trailer for the model that wrote a change: claude-opus-5-5-high gives Claude Opus 5.5."""
    m = re.match(r"claude-(opus|sonnet|haiku)-(\d+)-(\d+)", model)
    if m:
        return f"Co-Authored-By: Claude {m.group(1).title()} {m.group(2)}.{m.group(3)} (Antigravity) <noreply@anthropic.com>"
    return CO_AUTHOR


def row_text(task):
    """Where a task comes from: its TASKS.md row, or the review queue when it has none."""
    row = task.get("backlog_row")
    return f"backlog row #{row} in TASKS.md" if row else "from the review queue, no TASKS.md row"


def agy_command(prompt, model, mode, conversation=None, schema_path=None):
    """The agy command line for one call (the driver runs it; --list prints it)."""
    cmd = [AGY, "--print", prompt, "--model", model, "--mode", mode, "--output-format", "json", "--print-timeout", "0"]
    if conversation:
        cmd += ["--conversation", conversation]
    if schema_path:
        cmd += ["--json-schema", str(schema_path)]
    return cmd


def codex_command(prompt, model, mode, worktree, last_path, effort):
    """One `codex exec` call. Edit modes may write inside the worktree only; every other mode is read-only."""
    sandbox = "workspace-write" if mode == "accept-edits" else "read-only"
    cmd = [CODEX, "exec", "-s", sandbox, "-C", str(worktree), "--color", "never", "-o", str(last_path)]
    if model:
        cmd += ["-m", model]
    if effort:
        cmd += ["-c", f'model_reasoning_effort="{effort}"']
    return cmd + [prompt]


def strip_focus(text):
    """(text with every focus="<id>" attribute removed, [(line index in the stripped text, id)]). A focus written on
    a line of its own drops that line; one written inline is cut out of its line."""
    kept, found = [], []
    for line in text.split("\n"):
        if FOCUS_LINE_RE.match(line):
            found.append((len(kept), KIT_FOCUS_RE.search(line).group(1)))
            continue
        for m in FOCUS_INLINE_RE.finditer(line):
            found.append((len(kept), m.group(1)))
        kept.append(FOCUS_INLINE_RE.sub("", line))
    return "\n".join(kept), found


def focus_only_change(before, after):
    """(ok, message): the file differs from the base only by added focus attributes, and keeps every focus the base
    had at the same place. Which tag a focus sits on, and whether it names a single part of that figure, is the
    figure guard's check."""
    b_text, b_focus = strip_focus(before)
    a_text, a_focus = strip_focus(after)
    msgs = []
    if b_text != a_text:
        bl, al = b_text.split("\n"), a_text.split("\n")
        first = next((i for i in range(min(len(bl), len(al))) if bl[i] != al[i]), min(len(bl), len(al)))
        msgs.append(f"something other than a focus attribute changed (first difference near line {first + 1} of the "
                    f"file without focus lines): base {bl[first][:160] if first < len(bl) else '(end)'!r}, now "
                    f"{al[first][:160] if first < len(al) else '(end)'!r}. Restore it exactly.")
    lost = [f for f in b_focus if f not in a_focus]
    if lost:
        msgs.append("a focus the base had was removed or changed: " + ", ".join(f'focus="{v}"' for _, v in lost))
    added = [f for f in a_focus if f not in b_focus]
    return not msgs, "\n".join(msgs) or f"ok ({len(added)} focus attribute(s) added)"


def kit_figures(text):
    """[(line, tag, title, focus or None)] for every diagram-kit block in a lesson."""
    out = []
    for m in KIT_BLOCK_RE.finditer(text):
        block = text[m.start():block_end(text, m.end(), m.group(1))]
        t = KIT_TITLE_RE.search(block)
        f = KIT_FOCUS_RE.search(block)
        out.append((text.count("\n", 0, m.start()) + 1, m.group(1), (t.group(1) or t.group(2)) if t else "",
                    f.group(1) if f else None))
    return out


def norm_words(s):
    """Text as a reader sees it, for a verbatim comparison: inline tags with no attributes (<code>, </em>, <br />),
    braces, backticks, markdown emphasis and quotes removed, whitespace collapsed, lower case."""
    s = re.sub(r"</?[a-z][a-z0-9]*\s*/?>", " ", s)
    s = re.sub(r"[{}`*_\"'\u201c\u201d\u2018\u2019]", "", s)
    return re.sub(r"\s+", " ", s).strip().lower()


def figure_report_problems(before, after, figures):
    """(ok, message): the executor's `figures` list covers every kit figure of the lesson (matched by title), agrees
    with the focus each figure now has, and quotes, for each focus it set, words that are in the lesson."""
    if not isinstance(figures, list):
        return False, "no `figures` list in your JSON answer; give one item per kit figure (line, tag, title, focus, words)"
    now = kit_figures(after)
    had = {(tag, title): focus for _, tag, title, focus in kit_figures(before)}
    lesson = norm_words(after)
    msgs, unused = [], [f for f in figures if isinstance(f, dict)]
    for line, tag, title, focus in now:
        item = next((f for f in unused if norm_words(str(f.get("title", ""))) == norm_words(title)), None)
        if item is None:
            msgs.append(f'no line in `figures` for the {tag} at line {line}, title "{title}"')
            continue
        unused.remove(item)
        said = str(item.get("focus", "")).strip()
        named = said.lower() not in FOCUS_NONE and said != ""
        if focus and not named:
            msgs.append(f'"{title}" has focus="{focus}" in the file, but its line says "{said}"')
        elif named and focus != said:
            msgs.append(f'"{title}": its line says focus "{said}", but the file has '
                        + (f'focus="{focus}"' if focus else "no focus"))
        elif focus and focus != had.get((tag, title)):
            words = norm_words(str(item.get("words", "")))
            if len(words) < 3 or words not in lesson:
                msgs.append(f'"{title}": the words given for focus="{focus}" are not in the lesson verbatim: '
                            f'{str(item.get("words", ""))[:200]!r}. Quote the caption, desc or introducing sentence exactly.')
    for f in unused:
        msgs.append(f"a line in `figures` matches no kit figure of the lesson: {json.dumps(f)[:200]}")
    return not msgs, "\n".join(msgs) or f"ok ({len(now)} figure line(s))"


def figure_report_text(figures):
    """The executor's figure lines, one per figure, for the reviewer and the commit message."""
    if not isinstance(figures, list):
        return ""
    rows = []
    for f in figures:
        if isinstance(f, dict):
            rows.append(f'- line {f.get("line", "?")} {f.get("tag", "")} "{f.get("title", "")}": '
                        f'focus {f.get("focus", "")}: "{str(f.get("words", "")).strip()}"')
    return "\n".join(rows)


def trailing_json(text, required):
    """The last JSON object in a reply, for when agy puts the structured answer in the response text."""
    for start in [m.start() for m in re.finditer(r"\{", text)][::-1][:400]:
        try:
            obj, _ = json.JSONDecoder(strict=False).raw_decode(text[start:])
        except ValueError:
            continue
        if isinstance(obj, dict) and all(k in obj for k in required):
            return obj
    return None


def split_kit_blocks(text):
    """(text with diagram-kit blocks removed, list of label-like strings inside the blocks)."""
    prose, strings, i = [], [], 0
    for m in KIT_BLOCK_RE.finditer(text):
        if m.start() < i:
            continue
        prose.append(text[i:m.start()])
        end = block_end(text, m.end(), m.group(1))
        strings += [s for _, s in KIT_TEXT_RE.findall(text[m.start():end])]
        i = end
    prose.append(text[i:])
    return "\u0000".join(prose), strings


def block_end(text, pos, name):
    """End of a JSX element starting before pos. The scan can be fooled by a quote or backtick in JSX text (a
    caption fragment such as {<>...<code>`include</code>...</>}), which would swallow the rest of the lesson and
    hide prose edits after it, so the end is capped at the first line that is only '/>' (how the kit blocks end)."""
    end = scan_block_end(text, pos, name)
    line_end = BLOCK_LINE_END_RE.search(text, pos)
    return min(end, line_end.start() + 3) if line_end else end


def scan_block_end(text, pos, name):
    """A self-closing '/>' at brace depth 0, or its closing tag."""
    depth, quote = 0, None
    while pos < len(text):
        ch = text[pos]
        if quote:
            if ch == "\\":
                pos += 1
            elif ch == quote:
                quote = None
        elif ch in "\"'`":
            quote = ch
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
        elif depth == 0 and text.startswith("/>", pos):
            return pos + 2
        elif depth == 0 and ch == ">":
            close = text.find(f"</{name}>", pos)
            return close + len(name) + 3 if close >= 0 else pos + 1  # a bare mention of the tag, not a block
        pos += 1
    return len(text)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--repo", default=str(DEFAULT_REPO), help="main checkout (default: derived from this file)")
    parser.add_argument("--worktree", help="default: <repo>-agy next to the main checkout")
    parser.add_argument("--branch", default="antigravity/backlog-2026-12-04")
    parser.add_argument("--base", default="origin/curriculum-quality-program", help="remote/branch the branch is cut from")
    parser.add_argument("--tasks", default=str(HERE / "agy-backlog-tasks-2026-12-04.json"))
    parser.add_argument("--state-dir", help="default: ~/.claude/projects/<repo path with / as ->/tools/agy-backlog")
    parser.add_argument("--planner", default="gemini-4-neon-high")
    parser.add_argument("--executor", default="gemini-4-carbon-high")
    parser.add_argument("--reviewer", default="gemini-4-neon-high", help="reviewer for the full profile")
    parser.add_argument("--lean-reviewer", default="gemini-4-neon-medium", help="reviewer for lean tasks and batches")
    parser.add_argument("--weekly-stop", type=float, default=50, help="stop when Gemini weekly remaining is at or below this %%")
    parser.add_argument("--five-hour-floor", type=float, default=5, help="sleep to the reset when five-hour remaining is at or below this %%")
    parser.add_argument("--fix-rounds", type=int, default=3, help="fix rounds for the full profile")
    parser.add_argument("--lean-fix-rounds", type=int, default=2, help="fix rounds for lean tasks and batches")
    parser.add_argument("--margin-full", type=float, default=8, help="weekly points above the line needed to start a full task")
    parser.add_argument("--margin-lean", type=float, default=3, help="the same for a lean task")
    parser.add_argument("--margin-batch", type=float, default=5, help="the same for a batch")
    parser.add_argument("--call-timeout", type=int, default=5400, help="seconds before one agy call is killed")
    parser.add_argument("--limit", type=int, default=0)
    parser.add_argument("--cli", choices=["agy", "codex"], default="agy",
                        help="which CLI does the model calls: agy (Antigravity) or codex (OpenAI Codex, sandboxed)")
    parser.add_argument("--codex-effort", default="high", help="reasoning effort for --cli codex")
    parser.add_argument("--only")
    parser.add_argument("--check-task", help="run one task's checks on the worktree's uncommitted change and exit: no model "
                                             "call, no commit (for work done by an agent outside this driver)")
    parser.add_argument("--report-file", help="with --check-task: a JSON file with the executor's report, for example "
                                              '{"figures": [...]} for a judge task')
    parser.add_argument("--retry", help="comma-separated task ids whose status is cleared before the run")
    parser.add_argument("--smoke", action="store_true")
    parser.add_argument("--print-briefs", action="store_true")
    parser.add_argument("--list", action="store_true", help="print the tasks, agy calls and checks, and exit (no agy call)")
    parser.add_argument("--judge-executor", default="claude-opus-5-5-high",
                        help="editing model for the judge profile (Antigravity's Claude pool)")
    parser.add_argument("--judge-reviewer", default="gemini-4-neon-high", help="reviewer for the judge profile")
    parser.add_argument("--judge-fix-rounds", type=int, default=2, help="fix rounds for the judge profile")
    parser.add_argument("--margin-judge", type=float, default=3,
                        help="weekly Gemini points above the line needed to start a judge task (only its review is Gemini)")
    args = parser.parse_args()
    repo = Path(args.repo).resolve()
    args.worktree = args.worktree or str(repo.parent / f"{repo.name}-agy")
    args.state_dir = args.state_dir or str(Path.home() / ".claude" / "projects" / str(repo).replace("/", "-")
                                           / "tools" / "agy-backlog")
    driver = Driver(args)
    if args.check_task:
        task = next((t for t in driver.tasks if t["id"] == args.check_task), None)
        if task is None:
            sys.exit(f"no task {args.check_task} in {args.tasks}")
        driver.cur_report = json.loads(Path(args.report_file).read_text()) if args.report_file else None
        results = driver.run_checks(task, driver.git("rev-parse", "HEAD").strip())
        for name, ok, out in results:
            print(("PASS " if ok else "FAIL ") + name)
            if not ok:
                print(out[-3000:])
        sys.exit(0 if all(ok for _, ok, _ in results) else 1)
    if args.list:
        driver.list_units()
        return
    if args.print_briefs:
        driver.print_briefs()
        return
    driver.state_dir.mkdir(parents=True, exist_ok=True)
    lock = driver.state_dir / "run.lock"
    if lock.exists():
        try:
            os.kill(int(lock.read_text().strip()), 0)
            sys.exit(f"another run is active (pid {lock.read_text().strip()}); remove {lock} if it is not")
        except (ProcessLookupError, ValueError):
            pass
    lock.write_text(str(os.getpid()))
    signal.signal(signal.SIGTERM, on_signal)
    signal.signal(signal.SIGINT, on_signal)
    try:
        for tid in filter(None, (args.retry or "").split(",")):
            driver.state["tasks"].pop(tid, None)
        driver.setup_worktree()
        if args.smoke:
            driver.smoke()
        else:
            driver.run()
    except StopRun as e:
        driver.state["stopped"] = f"{now()}: {e}"
        driver.save()
        driver.log(f"run stopped: {e}")
    finally:
        lock.unlink(missing_ok=True)
        driver.save()


if __name__ == "__main__":
    main()
