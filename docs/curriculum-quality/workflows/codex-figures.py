#!/usr/bin/env python3
"""Let the OpenAI Codex CLI redraw the hand-drawn figures of Tier 1 lessons, one figure at a time, under management.

Codex runs sandboxed (`codex exec -s workspace-write`): it can edit files only inside the worktree, cannot commit,
cannot start a browser and has no network. This driver does everything Codex cannot:

  * Task = one lesson file. Its figures come from the figure gate's own inventory (scripts/figure-gates/source.cjs):
    hand-drawn drawings only, in page order, skipping any that already use the figure tokens. One Codex call per
    figure, never two at once (one lesson file, one editor). Figures are addressed by their order among the
    lesson's drawings, so a redraw that changes line counts does not lose the ones after it.
  * Before the first figure of a lesson: the BEFORE capture of all its drawings (test-results/design-previews/
    codex/<slug>/before) and, if the gate has none for this base, the gate's base capture (committed on its own).
  * While Codex runs, a browser-request queue: Codex writes <worktree>/.browser-queue/<name>.req holding one line,
    `capture <visual id> [--states all]` or `gate <visual id>`; the driver runs it through scripts/browser-slot.sh
    and writes <name>.log, then <name>.done (the exit code). Nothing else is accepted, the line is split into an
    argument list and never reaches a shell, and the id must be the figure being drawn.
  * After each call: stray files outside the lesson are reverted and reported; then a scope check (only this
    figure changed, it uses the figure tokens, and its JSX holds only literal data), `check-mdx --render`, the gate
    with --only for that figure, and `git diff --stat`. Pass: one commit with an explicit path. Fail: the failing
    output goes back to Codex, at most --max-attempts calls in all; then the lesson is restored to its last commit
    and the figure is marked stuck.

The same guards (stray files, scope, literal-data JSX) run before every browser job Codex asks for, because the
browser jobs and the checks run outside the sandbox and the dev server evaluates the lesson's MDX.

  codex-figures.py --worktree DIR            run every lesson in the task file that is not finished (a rerun resumes)
  codex-figures.py --worktree DIR --list     print what it would do; calls nothing
  codex-figures.py --selftest                request parser and queue tests with a fake runner; no browser, no Codex

State (status.json, summary.md, run.log, transcripts/) lives in the state folder. PAUSE in the state folder holds
the next figure and any new browser job until it is removed; STOP ends the run after the current figure. SIGINT or
SIGTERM stops at once: the lesson is restored to its last commit and the figure stays pending. A quota or usage
limit reported by Codex stops the run the same way. The codex binary is taken from $CODEX_BIN (default `codex`).
"""
import argparse
import datetime as dt
import hashlib
import json
import os
import re
import shutil
import signal
import stat
import subprocess
import sys
import tempfile
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
DEFAULT_REPO = HERE.parents[2]
CODEX = os.environ.get("CODEX_BIN", "codex")
AGY = os.environ.get("AGY_BIN", "agy")
AGY_TEMPLATE = "docs/planning/site-design-refresh-2026-11-10/AGY-FIGURE-TASK-2026-12-15.md"
AGY_LIMIT_RE = re.compile(r"quota|rate limit|resource.?exhausted|credits balance|\b429\b", re.I)
TEMPLATE = "docs/planning/site-design-refresh-2026-11-10/CODEX-TASK-3-2026-12-06.md"
REPORTS = "docs/planning/site-design-refresh-2026-11-10/reports"
ART = "test-results/design-previews/codex"
QUEUE = ".browser-queue"
FIG_DONE = {"done", "stuck"}
NAME_RE = re.compile(r"^[A-Za-z0-9_-]{1,40}$")
ID_RE = re.compile(r"^(?:figure|svg)@[1-9][0-9]{0,5}$")
TOKEN_RE = re.compile(r"^[A-Za-z0-9@_-]{1,40}$")
QUOTA_RE = re.compile(r"usage limit|rate[ _-]?limit|quota|limit reached|insufficient[ _]credits|too many requests|"
                      r"\b429\b|try again (?:at|in)\b", re.I)
# Ignored paths that may change while Codex runs: its outputs, the dev server's cache, the queue.
IGNORED_OK = ("test-results/", ".next/", QUEUE + "/", "node_modules")
NOISE_RE = re.compile(r"^\s*(✓|√|RUN\b|Test Files|Tests\s+\d|Duration|Start at|>\s|\$ )")


class StopRun(Exception):
    """Stops the whole run; the figure in progress is restored and stays pending."""


class RequestError(Exception):
    pass


def now():
    return dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def on_signal(signum, _frame):
    raise StopRun(f"signal {signal.Signals(signum).name}")


def file_id(visual_id):
    """The file-name form figure-capture.cjs gives an id."""
    return re.sub(r"[^A-Za-z0-9@._-]+", "_", visual_id)


def gate_slug(route):
    parts = route.strip("/").split("/")
    if parts and parts[0] == "curriculum":
        parts = parts[1:]
    return "--".join(p for p in parts[1:] if p != "index")


def tail(text, limit=1500):
    lines = [l.rstrip() for l in text.splitlines() if l.strip() and not NOISE_RE.match(l)]
    out = "\n".join(lines)
    return out if len(out) <= limit else "... (cut)\n" + out[-limit:]


# ---------------------------------------------------------------- request parsing (no shell, ever)
def parse_request(text, expected_id):
    """One request line -> {"kind": "capture"|"gate", "id": ..., "states_all": bool}. Raises RequestError."""
    if len(text) > 200:
        raise RequestError("request longer than 200 characters")
    line = text[:-1] if text.endswith("\n") else text
    line = line[:-1] if line.endswith("\r") else line
    if any(c in line for c in "\n\r\x00"):
        raise RequestError("a request is exactly one line")
    tokens = line.split()
    if not tokens:
        raise RequestError("empty request")
    for t in tokens:
        if not TOKEN_RE.match(t):
            raise RequestError(f"refused token {t[:40]!r}: only letters, digits, @, _ and - are accepted")
    kind, rest = tokens[0], tokens[1:]
    if kind == "capture" and len(rest) in (1, 3):
        if len(rest) == 3 and rest[1:] != ["--states", "all"]:
            raise RequestError("the only option is `--states all`")
    elif kind == "gate" and len(rest) == 1:
        pass
    else:
        raise RequestError("accepted forms: `capture <visual id>`, `capture <visual id> --states all`, "
                           "`gate <visual id>`")
    vid = rest[0]
    if not ID_RE.match(vid):
        raise RequestError(f"{vid!r} is not a drawing id (figure@<line> or svg@<line>)")
    if vid != expected_id:
        raise RequestError(f"{vid} is not the figure being drawn; its id is now {expected_id}")
    return {"kind": kind, "id": vid, "states_all": len(rest) == 3}


def read_request(path):
    """The text of a request file: a regular file (not a link), at most 512 bytes, UTF-8."""
    try:
        fd = os.open(path, os.O_RDONLY | os.O_NOFOLLOW | getattr(os, "O_NONBLOCK", 0))
    except OSError as e:
        raise RequestError(f"cannot open the request ({e.strerror}; links are refused)")
    try:
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            raise RequestError("the request is not a regular file")
        data = os.read(fd, 513)
    finally:
        os.close(fd)
    if len(data) > 512:
        raise RequestError("request file larger than 512 bytes")
    try:
        return data.decode("utf-8")
    except UnicodeDecodeError:
        raise RequestError("request is not UTF-8")


def create_new(path):
    """Open a new file for writing, never through a link and never over an existing file."""
    try:
        os.unlink(path)
    except FileNotFoundError:
        pass
    except IsADirectoryError:
        shutil.rmtree(path)
    return os.open(path, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o644)


class BrowserQueue:
    """Serves <root>/.browser-queue/*.req. `runner(argv, fd)` runs one job with output to fd and returns its exit
    code; `guard()` returns None or the reason no browser job may run now; `paused()` holds new jobs."""

    def __init__(self, root, runner, guard, log, paused=lambda: False):
        self.root = Path(root)
        self.dir = self.root / QUEUE
        self.runner, self.guard, self.log, self.paused = runner, guard, log, paused
        self.held_logged = False

    def ensure_dir(self):
        if self.dir.is_symlink() or (self.dir.exists() and not self.dir.is_dir()):
            self.log(f"queue: {self.dir} was replaced by a link or a file; removing it")
            self.dir.unlink()
        self.dir.mkdir(exist_ok=True)
        if self.dir.resolve() != (self.root.resolve() / QUEUE):
            raise RuntimeError("queue folder resolves outside the worktree")

    def pending(self):
        self.ensure_dir()
        reqs = [p for p in self.dir.iterdir() if p.name.endswith(".req")]
        return sorted(reqs, key=lambda p: (p.lstat().st_mtime, p.name))

    def serve(self, ctx):
        """Run every pending request. ctx: expected_id and build(parsed) -> (argv, guidance lines)."""
        served = 0
        for req in self.pending():
            if self.paused():
                if not self.held_logged:
                    self.log("queue: PAUSE file present; holding browser requests")
                    self.held_logged = True
                return served
            self.held_logged = False
            self.handle(req, ctx)
            served += 1
        return served

    def handle(self, req, ctx):
        name = req.name[:-4]
        if not NAME_RE.match(name):
            self.log(f"queue: refused a request with a bad name {name[:60]!r}; removed it")
            self.remove(req)
            return
        try:
            text = read_request(req)
        except RequestError as e:
            text, read_error = "", str(e)
        else:
            read_error = None
        self.remove(req)
        taken = self.dir / f"{name}.taken"
        try:
            fd = create_new(taken)
            os.write(fd, text.encode("utf-8", "replace")[:512])
            os.close(fd)
        except OSError:
            pass
        done = self.dir / f"{name}.done"
        try:
            os.unlink(done)
        except FileNotFoundError:
            pass
        except IsADirectoryError:
            shutil.rmtree(done)
        try:
            log_fd = create_new(self.dir / f"{name}.log")
        except OSError as e:
            self.log(f"queue: {name}: cannot create the log ({e}); request dropped")
            return
        code = 2
        try:
            if read_error:
                raise RequestError(read_error)
            parsed = parse_request(text, ctx["expected_id"])
            reason = self.guard()
            if reason:
                raise RequestError("no browser job can run now: " + reason)
            argv, guidance = ctx["build"](parsed)
            os.write(log_fd, f"[{now()}] running: {' '.join(argv)}\n".encode())
            self.log(f"queue: {name}: {parsed['kind']} {parsed['id']}")
            code = self.runner(argv, log_fd)
            os.write(log_fd, f"\n[{now()}] exit code {code}\n".encode())
            for line in guidance:
                os.write(log_fd, (line + "\n").encode())
        except RequestError as e:
            os.write(log_fd, f"REFUSED: {e}\n".encode())
            self.log(f"queue: {name}: refused: {e}")
        finally:
            os.close(log_fd)
        try:
            fd = create_new(done)
            os.write(fd, f"{code}\n".encode())
            os.close(fd)
        except OSError as e:
            self.log(f"queue: {name}: cannot write .done ({e})")

    @staticmethod
    def remove(p):
        try:
            if p.is_dir() and not p.is_symlink():
                shutil.rmtree(p)
            else:
                p.unlink()
        except FileNotFoundError:
            pass


# ---------------------------------------------------------------- inventory (the gate's own source module)
INVENTORY_JS = r"""
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const { inspectSource, loadEmbeds } = require(path.resolve("scripts/figure-gates/source.cjs"));
const TOKENS = /(?:stroke|fill|text|bg|border)-fig-|var\(--fig-|\bfig-(?:panel|stage|titlebar)\b/;
const BAD_TAGS = new Set(["script", "iframe", "object", "embed", "foreignObject", "style", "link", "meta", "base"]);
function pure(e) {
  if (!e) return true;
  switch (e.type) {
    case "Literal": return !(e.regex);
    case "TemplateLiteral": return e.expressions.length === 0;
    case "UnaryExpression": return ["-", "+"].includes(e.operator) && e.argument.type === "Literal";
    case "ArrayExpression": return e.elements.every(pure);
    case "ObjectExpression": return e.properties.every((p) => p.type === "Property" && !p.computed && !p.method &&
      p.kind === "init" && ["Identifier", "Literal"].includes(p.key.type) && pure(p.value));
    default: return false;
  }
}
async function unsafe(raw) {
  const [{ unified }, { default: parse }, { default: mdx }] = await Promise.all(
    [import("unified"), import("remark-parse"), import("remark-mdx")]);
  const problems = [];
  let tree;
  try { tree = unified().use(parse).use(mdx).parse(raw); } catch (e) { return ["does not parse: " + e.message]; }
  const walk = (n) => {
    if (n.type === "mdxjsEsm") problems.push("import or export");
    if (/^mdx(?:Flow|Text)Expression$/.test(n.type)) {
      const value = String(n.value).trim();
      if (!n.data?.estree && value && !/^\/\*[\s\S]*\*\/$/.test(value)) problems.push("unparsed expression");
      const body = n.data?.estree?.body || [];
      if (body.length > 1 || (body[0] && !(body[0].type === "ExpressionStatement" && pure(body[0].expression))))
        problems.push("expression {" + String(n.value).slice(0, 60) + "}");
    }
    if (n.name && BAD_TAGS.has(n.name)) problems.push("element <" + n.name + ">");
    for (const a of n.attributes || []) {
      if (a.type === "mdxJsxExpressionAttribute") { problems.push("spread attribute"); continue; }
      if (/^on/i.test(a.name) || a.name === "dangerouslySetInnerHTML" || a.name === "ref")
        problems.push("attribute " + a.name);
      if (a.value && typeof a.value === "object") {
        const body = a.value.data?.estree?.body || [];
        if (!(body.length === 1 && body[0].type === "ExpressionStatement" && pure(body[0].expression)))
          problems.push("attribute " + a.name + "={" + String(a.value.value).slice(0, 60) + "}");
      }
      if (["href", "xlinkHref", "src"].includes(a.name) && typeof a.value === "string" && !a.value.startsWith("#"))
        problems.push("attribute " + a.name + " outside the figure");
    }
    (n.children || []).forEach(walk);
  };
  walk(tree);
  return [...new Set(problems)];
}
(async () => {
  const out = {};
  const loaders = loadEmbeds();
  for (const file of process.argv.slice(1)) {
    const text = fs.readFileSync(file, "utf8");
    const src = await inspectSource(text, loaders);
    const seen = new Map();
    const visuals = [];
    for (const [index, v] of src.visuals.entries()) {
      const tag = v.tag || v.key, n = seen.get(v.key) || 0;
      seen.set(v.key, n + 1);
      const drawing = v.kind === "drawing";
      visuals.push({ index, id: `${tag}@${v.line}`, kind: v.kind, name: v.name, line: v.line,
        end_line: v.line + v.raw.split("\n").length - 1, ordinal: n, key: v.key,
        hash: crypto.createHash("sha1").update(v.raw).digest("hex"),
        tokens: drawing ? TOKENS.test(v.raw) : null, unsafe: drawing ? await unsafe(v.raw) : [] });
    }
    out[file] = { prose: crypto.createHash("sha1").update(src.prose).digest("hex"), visuals };
  }
  process.stdout.write(JSON.stringify(out));
})().catch((e) => { console.error(e.stack || String(e)); process.exit(2); });
"""


def scope_problems(before, after, ordinal):
    """What is wrong with `after` (inventory of the edited lesson) against `before` (its last commit), when only
    drawing number `ordinal` may change."""
    problems = []
    if before["prose"] != after["prose"]:
        problems.append("lesson text outside the visuals changed (prose, code, headings or the order of visuals)")
    kinds = lambda inv: [(v["kind"], v["key"]) for v in inv["visuals"]]
    if kinds(before) != kinds(after):
        problems.append("the list of visuals changed (a visual was added, removed or changed kind)")
        return problems
    target = None
    for b, a in zip(before["visuals"], after["visuals"]):
        if b["kind"] == "drawing" and b["ordinal"] == ordinal:
            target = a
            continue
        if b["hash"] != a["hash"]:
            problems.append(f"{a['id']} ({a['kind']}: {a['name'][:60]}) changed; only the figure being drawn may")
    if target is None:
        problems.append(f"drawing {ordinal + 1} not found")
        return problems
    if not target["tokens"]:
        problems.append(f"{target['id']} does not use the figure tokens (fig-panel, fig-stage, fill-fig-…, "
                        "stroke-fig-…)")
    for p in target["unsafe"]:
        problems.append(f"{target['id']}: {p} (figures hold literal data only)")
    return problems


# ---------------------------------------------------------------- the driver
class Driver:
    def __init__(self, args):
        self.args = args
        self.repo = Path(args.repo).resolve()
        self.wt = Path(args.worktree).resolve()
        self.state_dir = Path(args.state).expanduser().resolve()
        self.status_file = self.state_dir / "status.json"
        self.log_file = self.state_dir / "run.log"
        data = json.loads(Path(args.tasks).read_text())
        self.lessons = data["lessons"] if isinstance(data, dict) else data
        self.state = json.loads(self.status_file.read_text()) if self.status_file.exists() else {}
        self.state.setdefault("lessons", {})
        self.ignored_baseline = set()
        self.git_file = None
        self.figures_this_run = 0
        self.current_notes = []
        self.slot = str(self.repo / "scripts" / "browser-slot.sh")  # the main checkout's copy: Codex cannot edit it

    # ---------- small helpers
    def log(self, msg):
        line = f"[{now()}] {msg}"
        print(line, flush=True)
        if self.state_dir.is_dir():
            with open(self.log_file, "a") as fh:
                fh.write(line + "\n")

    def save(self):
        self.state_dir.mkdir(parents=True, exist_ok=True)
        tmp = self.status_file.with_suffix(".tmp")
        tmp.write_text(json.dumps(self.state, indent=1))
        tmp.replace(self.status_file)
        self.write_summary()

    def sh(self, cmd, cwd=None, timeout=1800, check=False):
        res = subprocess.run(cmd, cwd=cwd or self.wt, capture_output=True, text=True, timeout=timeout,
                             stdin=subprocess.DEVNULL)
        if check and res.returncode != 0:
            raise RuntimeError(f"{' '.join(cmd)} failed: {(res.stdout + res.stderr)[-1500:]}")
        return res.returncode, res.stdout + res.stderr

    def git(self, *a, cwd=None, check=True):
        return self.sh(["git", *a], cwd=cwd or self.wt, check=check)[1]

    def stop_file(self):
        return (self.state_dir / "STOP").exists()

    def paused(self):
        return (self.state_dir / "PAUSE").exists()

    def wait_pause(self):
        if not self.paused():
            return
        self.log("PAUSE file present; waiting")
        while self.paused():
            if self.stop_file():
                raise StopRun("STOP file found while paused")
            time.sleep(15)
        self.log("PAUSE removed; going on")

    def wait_resources(self):
        while True:
            swap_gb = 0.0
            m = re.search(r"used = ([\d.]+)([MG])", self.sh(["sysctl", "-n", "vm.swapusage"], timeout=30)[1])
            if m:
                swap_gb = float(m.group(1)) / (1024 if m.group(2) == "M" else 1)
            free_gb = shutil.disk_usage(self.wt).free / 1024 ** 3
            if swap_gb <= 10 and free_gb >= 3:
                return
            self.log(f"waiting: swap used {swap_gb:.1f} GB, free disk {free_gb:.1f} GB")
            if self.stop_file():
                raise StopRun("STOP file found while waiting for memory or disk")
            time.sleep(60)

    def run_job(self, argv, out_fd, timeout=None):
        """One job outside the sandbox (a browser job or a check), output to out_fd. Killed with its process group
        on timeout or when the run is stopped."""
        timeout = timeout or self.args.job_timeout
        proc = subprocess.Popen(argv, cwd=self.wt, stdin=subprocess.DEVNULL, stdout=out_fd, stderr=subprocess.STDOUT,
                                start_new_session=True)
        try:
            return proc.wait(timeout=timeout)
        except subprocess.TimeoutExpired:
            os.write(out_fd, f"\n(driver: killed after {timeout} s)\n".encode())
            return 124
        finally:
            if proc.poll() is None:
                os.killpg(proc.pid, signal.SIGTERM)
                try:
                    proc.wait(timeout=30)
                except subprocess.TimeoutExpired:
                    os.killpg(proc.pid, signal.SIGKILL)
                    proc.wait()

    def job(self, argv, name, timeout=None):
        """run_job with its output kept in the state folder; returns (code, output)."""
        jdir = self.state_dir / "jobs"
        jdir.mkdir(parents=True, exist_ok=True)
        path = jdir / f"{dt.datetime.now().strftime('%Y%m%d-%H%M%S')}-{name}.log"
        fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o644)
        try:
            code = self.run_job(argv, fd, timeout)
        finally:
            os.close(fd)
        return code, path.read_text(errors="replace")

    # ---------- worktree and guards
    def check_worktree(self):
        if not self.wt.is_dir():
            sys.exit(f"no worktree at {self.wt}; create one first (git worktree add -b <branch> <dir> <base>)")
        if self.wt == self.repo:
            sys.exit("refusing: the worktree path is the main checkout")
        common_wt = Path(self.git("rev-parse", "--path-format=absolute", "--git-common-dir").strip()).resolve()
        common_repo = Path(self.git("rev-parse", "--path-format=absolute", "--git-common-dir", cwd=self.repo).strip()).resolve()
        if common_wt != common_repo:
            sys.exit(f"refusing: {self.wt} is not a worktree of {self.repo}")
        top = Path(self.git("rev-parse", "--show-toplevel").strip()).resolve()
        if top != self.wt:
            sys.exit(f"refusing: git top level is {top}, expected {self.wt}")
        self.branch = self.git("rev-parse", "--abbrev-ref", "HEAD").strip()
        if self.branch == "HEAD":
            sys.exit("refusing: the worktree is on a detached HEAD; check out a branch of its own")

    def setup(self):
        self.check_worktree()
        nm = self.wt / "node_modules"
        if not nm.exists() and not nm.is_symlink():
            nm.symlink_to(self.repo / "node_modules")
            self.log("linked node_modules to the main checkout's")
        exclude = Path(self.git("rev-parse", "--path-format=absolute", "--git-path", "info/exclude").strip())
        lines = exclude.read_text().splitlines() if exclude.exists() else []
        if f"/{QUEUE}/" not in lines:
            exclude.parent.mkdir(parents=True, exist_ok=True)
            exclude.write_text("\n".join(lines + [f"/{QUEUE}/"]) + "\n")
            self.log(f"added /{QUEUE}/ to {exclude.name} (git exclude, not .gitignore)")
        if self.args.base:
            base = self.git("rev-parse", "--verify", self.args.base + "^{commit}").strip()
            if self.state.get("base") and self.state["base"] != base:
                self.log(f"base changed from {self.state['base'][:12]} to {base[:12]} (--base)")
            self.state["base"] = base
        self.state.setdefault("base", self.git("rev-parse", "HEAD").strip())
        self.state["worktree"] = self.wt.name
        self.state["branch"] = self.branch
        lesson_paths = {l["lesson"] for l in self.lessons}
        dirty = self.changed_files()
        others = [f for f in dirty if f not in lesson_paths]
        if others:
            sys.exit(f"refusing: the worktree has changes outside the task's lessons: {others[:10]}")
        for f in dirty:
            self.log(f"{f} was dirty at start (an interrupted figure); restoring it to its last commit")
            self.git("checkout", "-q", "--", f)
        self.git_file = (self.wt / ".git").read_bytes()
        self.ignored_baseline = self.ignored()

    def changed_files(self):
        out = self.git("status", "--porcelain", "-z", "-uall")
        files, parts, i = [], out.split("\0"), 0
        while i < len(parts):
            entry = parts[i]
            i += 1
            if not entry:
                continue
            files.append(entry[3:])
            if "R" in entry[:2] or "C" in entry[:2]:
                i += 1
        return [f for f in files if f != "node_modules"]

    def ignored(self):
        out = self.git("ls-files", "--others", "--ignored", "--exclude-standard", "--directory", "-z")
        return {p for p in out.split("\0") if p and not p.startswith(IGNORED_OK)}

    def strays(self, lesson):
        """Changes outside the lesson file: tracked edits, new files, new ignored files, a moved node_modules or
        .git link. Returns a list of (kind, path)."""
        found = [("changed", f) for f in self.changed_files() if f != lesson]
        found += [("ignored", p) for p in sorted(self.ignored() - self.ignored_baseline)]
        nm = self.wt / "node_modules"
        if not (nm.is_symlink() and nm.resolve() == (self.repo / "node_modules").resolve()):
            found.append(("node_modules", "node_modules"))
        if (self.wt / ".git").is_symlink() or not (self.wt / ".git").is_file() or \
                (self.wt / ".git").read_bytes() != self.git_file:
            found.append(("gitlink", ".git"))
        return found

    def revert_strays(self, found):
        notes = []
        tracked = set(self.git("ls-files", "-z").split("\0"))
        for kind, p in found:
            path = self.wt / p
            if kind == "gitlink":
                if path.is_dir() and not path.is_symlink():
                    shutil.rmtree(path)
                elif path.exists() or path.is_symlink():
                    path.unlink()
                path.write_bytes(self.git_file)
                notes.append(".git link restored")
            elif kind == "node_modules":
                if path.is_dir() and not path.is_symlink():
                    shutil.rmtree(path)
                elif path.exists() or path.is_symlink():
                    path.unlink()
                path.symlink_to(self.repo / "node_modules")
                notes.append("node_modules link restored")
            elif p in tracked:
                self.git("checkout", "-q", "--", p)
                notes.append(f"reverted {p}")
            else:
                if path.is_dir() and not path.is_symlink():
                    shutil.rmtree(path)
                elif path.exists() or path.is_symlink():
                    path.unlink()
                notes.append(f"removed {p}")
        for n in notes:
            self.log("stray: " + n)
        return notes

    def guard(self, L, ordinal):
        """None if a browser job may run now; else the reason (and strays are reverted)."""
        found = self.strays(L["lesson"])
        if found:
            notes = self.revert_strays(found)
            self.current_notes.extend(notes)
            return "files outside the lesson changed (" + "; ".join(notes)[:300] + "); the driver reverted them"
        problems = self.scope(L, ordinal)
        if problems:
            return "; ".join(problems)[:800]
        return None

    # ---------- inventory
    def inventory(self, *files):
        code, out = self.sh(["node", "-e", INVENTORY_JS, *files], cwd=self.wt, timeout=300)
        if code != 0:
            raise RuntimeError("inventory failed: " + out[-1500:])
        return json.loads(out[out.index("{"):])

    def inventory_at(self, rev, lesson):
        """Inventory of the lesson as committed at rev (written to a scratch file inside the worktree's ignored
        test-results so the gate module resolves the same way)."""
        text = self.git("show", f"{rev}:{lesson}")
        scratch = self.wt / "test-results" / ".codex-figures"
        scratch.mkdir(parents=True, exist_ok=True)
        tmp = scratch / f"{hashlib.sha1(text.encode()).hexdigest()[:12]}.mdx"
        tmp.write_text(text)
        rel = str(tmp.relative_to(self.wt))
        try:
            return self.inventory(rel)[rel]
        finally:
            tmp.unlink(missing_ok=True)

    def drawings(self, inv):
        return [v for v in inv["visuals"] if v["kind"] == "drawing"]

    def figure_now(self, L, ordinal, inv=None):
        inv = inv or self.inventory(L["lesson"])[L["lesson"]]
        for v in self.drawings(inv):
            if v["ordinal"] == ordinal:
                return v
        raise RuntimeError(f"{L['id']}: drawing {ordinal + 1} no longer exists")

    def scope(self, L, ordinal):
        before = self.inventory_at("HEAD", L["lesson"])
        after = self.inventory(L["lesson"])[L["lesson"]]
        return scope_problems(before, after, ordinal)

    # ---------- per lesson
    def lesson_state(self, L):
        st = self.state["lessons"].setdefault(L["id"], {"status": "pending"})
        st.setdefault("slug", gate_slug(L["route"]))
        st.setdefault("draw_n", 0)
        return st

    def art(self, L):
        return self.wt / ART / gate_slug(L["route"])

    def before_dir(self, L):
        return self.art(L) / "before"

    def gate_base_file(self, L):
        return self.wt / REPORTS / f"{gate_slug(L['route'])}.{self.state['base'][:12]}.base.json"

    def lesson_at_base(self, L):
        code, base_text = self.sh(["git", "show", f"{self.state['base']}:{L['lesson']}"])
        return code == 0 and base_text == (self.wt / L["lesson"]).read_text()

    def plan_figures(self, L, st):
        if "figures" in st:
            return
        inv = self.inventory(L["lesson"])[L["lesson"]]
        draws = self.drawings(inv)
        st["drawings"] = len(draws)
        st["already_tokens"] = [v["id"] for v in draws if v["tokens"]]
        st["figures"] = [{"ordinal": v["ordinal"], "first_id": v["id"], "name": v["name"], "status": "pending",
                          "attempts": 0} for v in draws if not v["tokens"]]
        self.save()

    def ensure_before(self, L, st):
        idx = self.before_dir(L) / "index.json"
        if idx.exists():
            return
        if not self.lesson_at_base(L):
            st["before"] = "missing: the lesson already differs from the base, so no BEFORE capture was taken"
            self.log(f"{L['id']}: {st['before']}")
            return
        ids = [v["id"] for v in self.drawings(self.inventory(L["lesson"])[L["lesson"]])]
        self.wait_pause()
        self.log(f"{L['id']}: BEFORE capture of {len(ids)} drawings")
        code, out = self.job([self.slot, "node", "scripts/figure-capture.cjs", "--url", self.args.url, "--route",
                              L["route"], "--only", ",".join(ids), "--out", str(self.before_dir(L))],
                             f"before-{st['slug']}")
        st["before"] = "ok" if code == 0 else f"exit {code}: {tail(out, 600)}"
        self.save()
        if code != 0:
            self.log(f"{L['id']}: BEFORE capture exit {code}")

    def ensure_gate_base(self, L, st):
        f = self.gate_base_file(L)
        if f.exists():
            return True
        if not self.lesson_at_base(L):
            st["status"], st["notes"] = "blocked", (f"no gate base capture for {self.state['base'][:12]} and the "
                                                     "lesson already differs from the base; capture it by hand")
            return False
        self.wait_pause()
        self.log(f"{L['id']}: gate base capture at {self.state['base'][:12]}")
        code, out = self.job([self.slot, "node", "scripts/figure-gates.cjs", L["lesson"], "--base", self.state["base"],
                              "--url", self.args.url, "--capture-base"], f"gate-base-{st['slug']}")
        if code != 0 or not f.exists():
            st["status"], st["notes"] = "blocked", f"gate base capture failed (exit {code}): {tail(out, 800)}"
            return False
        rel = str(f.relative_to(self.wt))
        self.git("add", "--", rel)
        self.git("commit", "-q", "--no-verify", "-m", f"Figure gate base capture (Codex lane): {L['id']}", "--", rel)
        st["gate_base_commit"] = self.git("rev-parse", "--short", "HEAD").strip()
        self.ignored_baseline = self.ignored()
        return True

    def before_sheet(self, L, ordinal):
        idx = self.before_dir(L) / "index.json"
        if not idx.exists():
            return None
        data = json.loads(idx.read_text())
        for v in data.get("visuals", {}).values():
            if v.get("ordinal") == f"drawing#{ordinal}":
                return str((self.before_dir(L) / f"sheet--{file_id(v['id'])}.png").relative_to(self.wt))
        return None

    def run_lesson(self, L):
        st = self.lesson_state(L)
        self.plan_figures(L, st)
        if not st["figures"]:
            st["status"] = "no-figures"
            self.log(f"{L['id']}: no hand-drawn figures to redraw ({st['drawings']} drawings, "
                     f"{len(st['already_tokens'])} already use the figure tokens)")
            self.save()
            return
        if all(f["status"] in FIG_DONE for f in st["figures"]):
            st["status"] = "done"
            self.save()
            return
        st["status"] = "running"
        self.save()
        if not self.ensure_gate_base(L, st):
            self.log(f"{L['id']}: blocked: {st['notes']}")
            self.save()
            return
        self.ensure_before(L, st)
        for F in st["figures"]:
            if F["status"] in FIG_DONE:
                continue
            if self.args.max_figures and self.figures_this_run >= self.args.max_figures:
                raise StopRun(f"--max-figures {self.args.max_figures} reached")
            if self.stop_file():
                raise StopRun("STOP file found in the state folder")
            self.wait_pause()
            self.wait_resources()
            self.figures_this_run += 1
            self.run_figure(L, st, F)
        if all(f["status"] in FIG_DONE for f in st["figures"]):
            st["status"] = "done"
        self.save()

    # ---------- per figure
    def run_figure(self, L, st, F):
        k = F["ordinal"]
        F.update({"status": "running", "started": now()})
        F.setdefault("notes", "")
        F.pop("passed", None)
        self.current_notes = []
        failure, previous_final = None, ""
        lesson = self.wt / L["lesson"]
        agy = self.args.runner == "agy"
        # The last text that passed every check, with its gate line: a stop or a failed look never loses it.
        passed = None
        self.save()
        try:
            while F["attempts"] < self.args.max_attempts:
                F["attempts"] += 1
                fig = self.figure_now(L, k)
                F["id"] = fig["id"]
                if agy:
                    if failure and F.get("conv"):
                        prompt = ("The driver's checks failed:\n" + failure[-3000:]
                                  + "\n\nFix what failed; keep what passed. End with your final message.")
                    else:
                        F["conv"] = None
                        prompt = self.prompt(L, F, fig, failure, previous_final)
                    res = self.agy_call(L, F, prompt, "draw" if not failure else "fix")
                    if res["ok"] and not res["quota"] and F.get("conv") and not self.changed_files():
                        # A headless turn ends when a blocked action is tried; continue it once, same conversation.
                        res = self.agy_call(L, F, (
                            "Your turn ended before you edited the figure. Commands, a browser and anything outside "
                            "this folder are not available here: you read and edit files only, and the driver runs "
                            "check-mdx, the gate and the captures after your turn. Do not try a command again. Make "
                            f"the redraw now in {L['lesson']}, then end with your final message."), "continue")
                else:
                    prompt = self.prompt(L, F, fig, failure, previous_final)
                    res = self.codex(L, F, fig, prompt)
                previous_final = res["final"]
                F["codex_final"] = res["final"][-2500:]
                if res["quota"]:
                    raise StopRun(f"{'agy' if agy else 'Codex'} reported a usage limit: " + res["quota"][:300])
                found = self.strays(L["lesson"])
                if found:
                    self.current_notes += self.revert_strays(found)
                if not self.changed_files():
                    if res["ok"]:
                        self.finish(F, "stuck", "The model changed nothing. Its final message: " + res["final"][-800:])
                        return
                    failure = "Your call ended with an error and no change: " + res["error"][-800:]
                    continue
                ok, failure, gate_line = self.verify(L, F, k)
                F["gate"] = gate_line
                if ok:
                    passed = (lesson.read_text(), gate_line)
                # Antigravity cannot run a browser: once the checks pass, the driver captures the figure and asks
                # the same conversation to look at it; an edit made on a look is checked again before the commit.
                while ok and agy and F.get("looks", 0) < self.args.looks:
                    F["looks"] = F.get("looks", 0) + 1
                    if not self.agy_look(L, F, k, gate_line):
                        break
                    ok, failure, gate_line = self.verify(L, F, k)
                    F["gate"] = gate_line
                    if ok:
                        passed = (lesson.read_text(), gate_line)
                        continue
                    # The look's edit failed the checks: keep it as a patch and commit the drawing that passed.
                    self.save_patch(L, F, k, "look-failed")
                    lesson.write_text(passed[0])
                    F["gate"] = passed[1]
                    self.current_notes.append("a look edit failed the checks and was dropped (patch saved); "
                                              "the drawing that passed is committed")
                    ok = True
                    break
                if ok:
                    self.commit(L, F)
                    return
                self.log(f"{L['id']} drawing {k + 1}: attempt {F['attempts']} failed the checks")
            self.git("checkout", "-q", "--", L["lesson"])
            self.finish(F, "stuck", f"failed after {F['attempts']} calls; lesson restored to its last commit. "
                                    f"Last failure: {failure[-1200:] if failure else 'none recorded'}")
        except StopRun:
            found = self.strays(L["lesson"])
            if found:
                self.current_notes += self.revert_strays(found)
            if passed is not None:
                # The drawing passed every check before the stop (a look was running): commit that version.
                if lesson.read_text() != passed[0]:
                    self.save_patch(L, F, k, "unchecked")
                    lesson.write_text(passed[0])
                F["gate"] = passed[1]
                self.current_notes.append("the run stopped during a look; the drawing that passed is committed")
                self.commit(L, F)
                raise
            if self.changed_files():
                self.save_patch(L, F, k, "unchecked")
            self.git("checkout", "-q", "--", L["lesson"])
            F["attempts"] = max(0, F["attempts"] - 1)
            F.update({"status": "pending", "looks": 0, "conv": None, "notes": "interrupted; reruns from the start"})
            self.save()
            raise

    def save_patch(self, L, F, k, why):
        """Keep the lesson's uncommitted edit as a patch in the state folder."""
        patches = self.state_dir / "patches"
        patches.mkdir(parents=True, exist_ok=True)
        fid = re.sub(r"[^A-Za-z0-9@._-]", "_", str(F.get("id", F["first_id"])))
        name = f"{L['id'].replace('/', '--')}--{fid}--{why}-{int(time.time())}.patch"
        (patches / name).write_text(self.git("diff", "--", L["lesson"]))
        self.log(f"{L['id']} drawing {k + 1}: {why} edit saved to patches/{name}")

    def finish(self, F, status, notes):
        extra = ("; strays: " + "; ".join(self.current_notes)) if self.current_notes else ""
        F.update({"status": status, "finished": now(), "notes": (notes + extra)[:3000]})
        self.log(f"figure {F.get('id', F['first_id'])}: {status}")
        self.save()

    def verify(self, L, F, k):
        """(ok, failure text for Codex, the gate's last line). Scope first: nothing else runs MDX that fails it."""
        fails = []
        problems = self.scope(L, k)
        if problems:
            return False, "SCOPE CHECK FAILED (nothing else was run):\n- " + "\n- ".join(problems), ""
        code, out = self.job(["node", "scripts/check-mdx.mjs"] + (["--render"] if self.args.render else [])
                             + [L["lesson"]], f"check-mdx-{F['ordinal'] + 1}", timeout=1200)
        if code != 0:
            return False, "check-mdx FAILED (the gate was not run):\n" + tail(out), ""
        fig = self.figure_now(L, k)
        self.wait_pause()
        code, out = self.job([self.slot, "node", "scripts/figure-gates.cjs", L["lesson"], "--base", self.state["base"],
                              "--url", self.args.url, "--only", fig["id"]], f"gate-{F['ordinal'] + 1}")
        lines = [l for l in out.splitlines() if l.strip()]
        gate_line = next((l for l in reversed(lines) if l.startswith(("PASS", "FAIL"))), lines[-1] if lines else "")
        F["review_lines"] = [l for l in lines if l.startswith(("REVIEW", "KNOWN", "NOTE", "KIT NOTE"))][:20]
        if code != 0:
            fails.append(f"figure gate FAILED (exit {code}) for {fig['id']}:\n" +
                         "\n".join(l for l in lines if l.startswith(("FAIL", "NEW", "REVIEW")) or "Error" in l)[-2000:]
                         + "\n" + gate_line)
        stat_out = self.git("diff", "--stat")
        changed = self.changed_files()
        if changed != [L["lesson"]]:
            fails.append(f"files other than the lesson changed: {changed}")
        F["diff_stat"] = stat_out.strip().splitlines()[-1] if stat_out.strip() else ""
        after = self.figure_now(L, k)
        F["lines"] = f"{after['line']}-{after['end_line']} (was {F.get('first_lines') or '?'})"
        return (not fails), "\n\n".join(fails), gate_line

    def commit(self, L, F):
        self.git("commit", "-q", "--no-verify", "-m", f"WIP figures ({'Antigravity' if self.args.runner == 'agy' else 'Codex'}): {L['id']}, {F['id']}", "--",
                 L["lesson"])
        F["commit"] = self.git("rev-parse", "--short", "HEAD").strip()
        self.finish(F, "done", F.get("notes", ""))

    def prompt(self, L, F, fig, failure, previous_final):
        F.setdefault("first_lines", f"{fig['line']}-{fig['end_line']}")
        sheet = self.before_sheet(L, F["ordinal"])
        if sheet is None:
            sheet = (f"(none: the BEFORE capture is missing; compare with `git show {self.state['base'][:12]}:"
                     f"{L['lesson']}` and request a capture of the current figure first)")
        previous = ""
        if failure:
            previous = ("\nTHIS IS A FIX CALL. Your last attempt is still in the file. The driver's checks failed:\n"
                        + failure[-3000:] + "\n\nYour last final message was:\n" + (previous_final or "(none)")[-1500:]
                        + "\nFix what failed; keep what passed.\n")
        default = AGY_TEMPLATE if self.args.runner == "agy" else TEMPLATE
        text = (self.repo / default).read_text() if not self.args.template else Path(self.args.template).read_text()
        fields = {
            "lesson": L["lesson"], "ordinal": str(F["ordinal"] + 1), "figure_id": fig["id"],
            "figure_name": fig["name"].replace("\n", " ")[:200], "line_start": str(fig["line"]),
            "line_end": str(fig["end_line"]), "attempt": str(F["attempts"]),
            "max_attempts": str(self.args.max_attempts), "before_sheet": sheet,
            "before_dir": str(self.before_dir(L).relative_to(self.wt)), "previous": previous,
        }
        return re.sub(r"\{\{(\w+)\}\}", lambda m: fields.get(m.group(1), m.group(0)), text)

    # ---------- Codex, with the queue served while it runs
    def queue_ctx(self, L, F, fig):
        st = self.lesson_state(L)

        def build(req):
            if req["kind"] == "gate":
                return ([self.slot, "node", "scripts/figure-gates.cjs", L["lesson"], "--base", self.state["base"],
                         "--url", self.args.url, "--only", req["id"]],
                        ["The gate's report for this figure is under " + str(self.art(L).relative_to(self.wt))
                         + " (the .only-<n>.json file). The line starting PASS or FAIL above is its verdict."])
            st["draw_n"] += 1
            self.save()
            out = self.art(L) / "draw" / str(st["draw_n"])
            argv = [self.slot, "node", "scripts/figure-capture.cjs", "--url", self.args.url, "--route", L["route"],
                    "--only", req["id"], "--out", str(out)]
            before = self.before_dir(L)
            if (before / "index.json").exists():
                argv += ["--compare", str(before)]
            if req["states_all"]:
                argv += ["--states", "all"]
            rel, fid = out.relative_to(self.wt), file_id(req["id"])
            return argv, [
                f"Images for {req['id']} are in {rel}/: one PNG per width and theme ({fid}--<width>-<theme>--"
                "<state>.png), the contact sheet sheet--" + fid + ".png"
                + (", the states sheets sheet--" + fid + "--states-<n>.png" if req["states_all"] else "")
                + (", and before | after sheets compare--" + fid + "--dark.png and --light.png"
                   if (before / "index.json").exists() else "")
                + f". {rel}/index.json lists every capture and any errors."]
        return {"expected_id": fig["id"], "build": build}

    def codex(self, L, F, fig, prompt):
        tdir = self.state_dir / "transcripts" / L["id"].replace("/", "--")
        tdir.mkdir(parents=True, exist_ok=True)
        stem = tdir / f"{F['ordinal'] + 1:02d}-a{F['attempts']}"
        Path(f"{stem}.prompt.txt").write_text(prompt)
        last = Path(f"{stem}.last.md")
        cmd = [CODEX, "exec", "-C", str(self.wt), "-s", "workspace-write",
               "-c", f'model_reasoning_effort="{self.args.effort}"', "--json", "-o", str(last)]
        if self.args.model:
            cmd += ["-m", self.args.model]
        cmd.append(prompt)
        queue = BrowserQueue(self.wt, self.run_job, lambda: self.guard(L, F["ordinal"]), self.log, self.paused)
        ctx = self.queue_ctx(L, F, fig)
        queue.ensure_dir()
        self.log(f"{L['id']} drawing {F['ordinal'] + 1} ({fig['id']}): Codex call {F['attempts']} "
                 f"(effort {self.args.effort})")
        start = time.time()
        with open(f"{stem}.events.jsonl", "w") as out, open(f"{stem}.err.txt", "w") as err:
            proc = subprocess.Popen(cmd, cwd=self.wt, stdin=subprocess.DEVNULL, stdout=out, stderr=err,
                                    start_new_session=True)
            timed_out = False
            try:
                while proc.poll() is None:
                    queue.serve(ctx)
                    if time.time() - start > self.args.call_timeout:
                        timed_out = True
                        break
                    time.sleep(self.args.poll)
            finally:
                if proc.poll() is None:
                    os.killpg(proc.pid, signal.SIGTERM)
                    try:
                        proc.wait(timeout=30)
                    except subprocess.TimeoutExpired:
                        os.killpg(proc.pid, signal.SIGKILL)
                        proc.wait()
        res = parse_events(Path(f"{stem}.events.jsonl").read_text(errors="replace"),
                           Path(f"{stem}.err.txt").read_text(errors="replace"),
                           last.read_text(errors="replace") if last.exists() else "")
        res["ok"] = proc.returncode == 0 and not timed_out and not res["error"]
        if timed_out:
            res["error"] = (res["error"] + f" killed after {self.args.call_timeout} s").strip()
        F.setdefault("calls", []).append({"at": now(), "seconds": round(time.time() - start), "exit": proc.returncode,
                                          "thread": res["thread"], "usage": res["usage"], "commands": res["commands"],
                                          "error": res["error"][-300:]})
        self.save()
        return res

    # ---------- Antigravity (headless: edits files, runs no command; the driver captures and gates for it)
    def agy_usage(self):
        """Weekly and five-hour remaining (%) of the agy pool that serves --agy-model; StopRun if unreadable."""
        code, out = self.sh_quiet([AGY, "usage"])
        pool = "claude and gpt" if re.match(r"(claude|gpt)", self.args.agy_model) else "gemini"
        found = {}
        for line in out.splitlines():
            if line.strip().lower().startswith(pool):
                m = re.search(r"(Weekly|Five Hour) Limit Remaining\s+(\d+(?:\.\d+)?)\s*%", line, re.I)
                if m:
                    found["weekly" if m.group(1).lower() == "weekly" else "five_hour"] = float(m.group(2))
        if "weekly" not in found:
            raise StopRun(f"could not read the agy {pool} quota (exit {code}): {out.strip()[-300:]}")
        return found

    def sh_quiet(self, cmd):
        try:
            res = subprocess.run(cmd, cwd=self.wt, capture_output=True, text=True, timeout=120)
            return res.returncode, res.stdout + res.stderr
        except (subprocess.TimeoutExpired, OSError) as e:
            return 1, str(e)

    def agy_call(self, L, F, prompt, tag):
        use = self.agy_usage()
        if use.get("weekly") is not None and use["weekly"] <= self.args.agy_stop:
            raise StopRun(f"agy weekly remaining {use['weekly']}% is at or under the stop line {self.args.agy_stop}%")
        while use.get("five_hour") is not None and use["five_hour"] <= 3:
            if self.stop_file():
                raise StopRun("STOP file found in the state folder")
            self.log(f"agy five-hour remaining is {use['five_hour']}%: waiting 10 minutes for the window")
            time.sleep(600)
            use = self.agy_usage()
            if use["weekly"] <= self.args.agy_stop:
                raise StopRun(f"agy weekly remaining {use['weekly']}% is at or under the stop line {self.args.agy_stop}%")
        tdir = self.state_dir / "transcripts" / L["id"].replace("/", "--")
        tdir.mkdir(parents=True, exist_ok=True)
        n = len(F.get("calls", [])) + 1
        stem = tdir / f"{F['ordinal'] + 1:02d}-c{n}-{tag}"
        Path(f"{stem}.prompt.txt").write_text(prompt)
        cmd = [AGY, "--print", prompt, "--model", self.args.agy_model, "--mode", "accept-edits",
               "--output-format", "json", "--print-timeout", "0"]
        if F.get("conv"):
            cmd += ["--conversation", F["conv"]]
        self.log(f"{L['id']} drawing {F['ordinal'] + 1}: agy {tag} ({self.args.agy_model}; weekly "
                 f"{use.get('weekly', '?')}%, five-hour {use.get('five_hour', '?')}%)")
        start = time.time()
        proc = subprocess.Popen(cmd, cwd=self.wt, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                                stderr=subprocess.PIPE, text=True, start_new_session=True)
        timed_out = False
        out = err = ""
        try:
            out, err = proc.communicate(timeout=self.args.call_timeout)
        except subprocess.TimeoutExpired:
            timed_out = True
        finally:
            # A timeout or a signal (StopRun from the handler) must not leave agy editing the worktree.
            if proc.poll() is None:
                for sig, wait in ((signal.SIGTERM, 20), (signal.SIGKILL, 10)):
                    try:
                        os.killpg(proc.pid, sig)
                    except ProcessLookupError:
                        break
                    try:
                        more_out, more_err = proc.communicate(timeout=wait)
                        out, err = out + (more_out or ""), err + (more_err or "")
                        break
                    except subprocess.TimeoutExpired:
                        continue
        Path(f"{stem}.out.json").write_text(out)
        Path(f"{stem}.err.txt").write_text(err[-8000:])
        try:
            data = json.loads(out, strict=False)
        except json.JSONDecodeError:
            data = None
        if not isinstance(data, dict):
            data = {"status": "BAD_OUTPUT", "response": (err or out)[-2000:]}
        F["conv"] = data.get("conversation_id") or F.get("conv")
        final = data.get("response") if isinstance(data.get("response"), str) else ""
        ok = data.get("status") == "SUCCESS" and not timed_out
        quota = "" if ok else next((l for l in (out + err).splitlines() if AGY_LIMIT_RE.search(l)), "")
        error = "" if ok else ((err or out)[-800:] + (f" killed after {self.args.call_timeout} s" if timed_out else ""))
        F.setdefault("calls", []).append({"at": now(), "tag": tag, "seconds": round(time.time() - start),
                                          "status": data.get("status"), "usage": data.get("usage"),
                                          "conversation": F["conv"], "error": error[-300:]})
        self.save()
        return {"ok": ok, "final": final, "quota": quota.strip()[:300], "error": error}

    def agy_look(self, L, F, k, gate_line):
        """Capture the figure, send the images to the conversation, and say whether the lesson changed."""
        fig = self.figure_now(L, k)
        st = self.lesson_state(L)
        st["draw_n"] = st.get("draw_n", 0) + 1
        self.save()
        out = self.art(L) / "draw" / str(st["draw_n"])
        argv = [self.slot, "node", "scripts/figure-capture.cjs", "--url", self.args.url, "--route", L["route"],
                "--only", fig["id"], "--out", str(out), "--states", "all"]
        if (self.before_dir(L) / "index.json").exists():
            argv += ["--compare", str(self.before_dir(L))]
        self.wait_pause()
        code, cap = self.job(argv, f"look-{F['ordinal'] + 1}-{st['draw_n']}")
        if code != 0:
            self.current_notes.append(f"look capture failed (exit {code}); committed on the checks alone")
            return False
        images = sorted(str(p.relative_to(self.wt)) for p in out.rglob("*.png")
                        if re.search(r"(sheet|compare)--|--(390|1440)-", p.name))
        if not images:
            self.current_notes.append("look capture made no images; committed on the checks alone")
            return False
        before = self.before_sheet(L, F["ordinal"]) or "(no BEFORE sheet)"
        prompt = ("The driver's checks pass on your redraw (gate: " + (gate_line or "no verdict line") + "). It "
                  "captured the figure; open and LOOK at these images (390 and 1440 px, both themes, the contact "
                  "sheet and the before | after sheets):\n- " + "\n- ".join(images[:24])
                  + f"\nBEFORE sheet: {before}\n\nCheck what the template asks: one idea and one focal part from "
                  "the words; text at least 11 px at 390 and never cut off or overlapping; no label touching an "
                  "outline; colour only with meaning; legibility not lower than BEFORE in any image; the drawing "
                  "still true to its caption. If something is wrong, fix it in the lesson file now. If it is right, "
                  "change nothing. End with one line: LOOKED-OK or FIXED: <what>.")
        lesson = self.wt / L["lesson"]
        before_text = lesson.read_text()
        res = self.agy_call(L, F, prompt, f"look{F['looks']}")
        F["codex_final"] = res["final"][-2500:]
        if res["quota"]:
            raise StopRun("agy reported a usage limit: " + res["quota"])
        if not res["ok"]:
            self.current_notes.append("look call failed: " + res["error"][-200:])
        found = self.strays(L["lesson"])
        if found:
            self.current_notes += self.revert_strays(found)
        changed = lesson.read_text() != before_text
        F.setdefault("look_notes", []).append(("changed" if changed else "unchanged") + ": " + res["final"][-300:])
        self.log(f"{L['id']} drawing {F['ordinal'] + 1}: look {F['looks']} -> {'edited' if changed else 'no change'}")
        return changed

    # ---------- summary, list
    def write_summary(self):
        rows = ["| Lesson | Drawing | Id | Status | Calls | Commit | Gate | Notes for the reviewer |",
                "|---|---|---|---|---|---|---|---|"]
        heads = ["| Lesson | Status | Drawings | Already in tokens | To redraw | Done | Stuck | BEFORE |",
                 "|---|---|---|---|---|---|---|---|"]
        for L in self.lessons:
            st = self.state["lessons"].get(L["id"], {})
            figs = st.get("figures", [])
            heads.append(f"| {L['id']} | {st.get('status', 'pending')} | {st.get('drawings', '?')} | "
                         f"{len(st.get('already_tokens', []))} | {len(figs) if 'figures' in st else '?'} | "
                         f"{sum(f['status'] == 'done' for f in figs)} | {sum(f['status'] == 'stuck' for f in figs)} | "
                         f"{(st.get('before') or '')[:80]} |")
            for F in figs:
                notes = " ".join(filter(None, [F.get("notes", ""), "Codex: " + F["codex_final"][-600:]
                                               if F.get("codex_final") else "", " / ".join(F.get("review_lines", []))]))
                notes = notes.replace("|", "/").replace("\n", " ")[:900]
                rows.append(f"| {L['id']} | {F['ordinal'] + 1} | {F.get('id', F['first_id'])} | {F['status']} | "
                            f"{len(F.get('calls', []))} | {F.get('commit', '')} | "
                            f"{(F.get('gate') or '').replace('|', '/')[:120]} | {notes} |")
        head = (f"# Codex figure run\n\nWorktree `{self.wt.name}`, branch `{self.state.get('branch', '?')}`, gate base "
                f"`{(self.state.get('base') or '?')[:12]}`. Updated {now()}. Stopped: {self.state.get('stopped', '')}\n\n")
        self.state_dir.mkdir(parents=True, exist_ok=True)
        (self.state_dir / "summary.md").write_text(head + "\n".join(heads) + "\n\n" + "\n".join(rows) + "\n")

    def list_plan(self):
        root = self.wt if self.wt.is_dir() else self.repo
        where = "worktree" if root == self.wt else "main checkout (no worktree yet)"
        base = self.state.get("base") or self.args.base or "(the worktree HEAD at the first run)"
        print(f"worktree: {self.wt}\nread from: {where}\nstate: {self.state_dir}\nurl: {self.args.url}\n"
              f"gate base: {base}\neffort: {self.args.effort}; at most {self.args.max_attempts} calls a figure\n")
        files = [L["lesson"] for L in self.lessons if not self.args.only_lesson or self.args.only_lesson in L["id"]]
        code, out = self.sh(["node", "-e", INVENTORY_JS, *files], cwd=root, timeout=300)
        if code != 0:
            sys.exit("inventory failed: " + out[-1500:])
        inv = json.loads(out[out.index("{"):])
        total = 0
        for L in self.lessons:
            if L["lesson"] not in inv:
                continue
            st = self.state["lessons"].get(L["id"], {})
            draws = [v for v in inv[L["lesson"]]["visuals"] if v["kind"] == "drawing"]
            todo = [v for v in draws if not v["tokens"]]
            total += len(todo)
            kinds = {}
            for v in inv[L["lesson"]]["visuals"]:
                kinds[v["kind"]] = kinds.get(v["kind"], 0) + 1
            print(f"== {L['id']} [{st.get('status', 'pending')}]: {len(draws)} drawings, "
                  f"{len(draws) - len(todo)} already in tokens, {len(todo)} to redraw; left alone: "
                  + ", ".join(f"{n} {k}" for k, n in sorted(kinds.items()) if k != "drawing"))
            slug = gate_slug(L["route"])
            if not todo:
                continue
            if not (root / ART / slug / "before" / "index.json").exists():
                print(f"   would take the BEFORE capture into {ART}/{slug}/before")
            if self.state.get("base") and not (root / REPORTS / f"{slug}.{self.state['base'][:12]}.base.json").exists():
                print("   would take the gate base capture and commit it")
            done = {f["ordinal"]: f["status"] for f in st.get("figures", [])}
            for v in todo:
                unsafe = f"  UNSAFE: {v['unsafe']}" if v["unsafe"] else ""
                print(f"   {v['ordinal'] + 1:>2}. {v['id']:<12} lines {v['line']}-{v['end_line']}  "
                      f"[{done.get(v['ordinal'], 'pending')}]  {v['name'][:70]}{unsafe}")
        print(f"\n{total} figures to redraw in all; one Codex call each, up to {self.args.max_attempts}.")

    def run(self):
        self.state["stopped"] = ""
        self.state["started"] = now()
        self.save()
        self.log(f"run started: worktree {self.wt.name} on {self.branch}, base {self.state['base'][:12]}, "
                 f"url {self.args.url}, effort {self.args.effort}")
        for L in self.lessons:
            if self.args.only_lesson and self.args.only_lesson not in L["id"]:
                continue
            if self.lesson_state(L).get("status") in ("done", "no-figures"):
                continue
            try:
                self.run_lesson(L)
            except (RuntimeError, OSError, subprocess.SubprocessError, json.JSONDecodeError) as e:
                st = self.lesson_state(L)
                st.update({"status": "error", "notes": f"driver error: {e}"[:1500]})
                self.git("checkout", "-q", "--", L["lesson"], check=False)
                self.log(f"{L['id']}: driver error: {e}")
                self.save()
        self.log("run finished")


def parse_events(events, stderr, last):
    """The thread id, token use, commands, final message, error and quota text of one `codex exec --json` run."""
    res = {"thread": None, "usage": None, "commands": 0, "final": last.strip(), "error": "", "quota": ""}
    messages, errors = [], []
    for line in events.splitlines():
        try:
            ev = json.loads(line)
        except ValueError:
            continue
        t = ev.get("type", "")
        if t == "thread.started":
            res["thread"] = ev.get("thread_id")
        elif t == "turn.completed":
            res["usage"] = ev.get("usage")
        elif t == "item.completed":
            item = ev.get("item") or {}
            if item.get("type") == "agent_message":
                messages.append(item.get("text") or "")
            elif item.get("type") == "command_execution":
                res["commands"] += 1
        elif t in ("turn.failed", "error"):
            err = ev.get("error") if isinstance(ev.get("error"), dict) else {}
            errors.append(str(err.get("message") or ev.get("message") or line)[:1000])
    if not res["final"] and messages:
        res["final"] = messages[-1].strip()
    res["error"] = " | ".join(errors)
    for text in errors + [l for l in stderr.splitlines() if re.search(r"error|limit|quota", l, re.I)]:
        if QUOTA_RE.search(text):
            res["quota"] = text
            break
    return res


# ---------------------------------------------------------------- self-test (no browser, no Codex)
def selftest_agy_stops(scratch, check):
    """The agy runner's stop and look paths: a drawing that passed is never lost; unchecked edits become patches."""
    def make(script, n):
        d = Path(scratch) / f"agy-stops-{n}"
        shutil.rmtree(d, ignore_errors=True)
        wt, st = d / "wt", d / "st"
        wt.mkdir(parents=True); st.mkdir()
        g = lambda *a: subprocess.run(["git", *a], cwd=wt, check=True, capture_output=True)
        g("init", "-q"); g("config", "user.email", "t@t"); g("config", "user.name", "t")
        (wt / "l.mdx").write_text("BASE\n"); g("add", "."); g("commit", "-qm", "base")
        D = object.__new__(Driver)
        D.wt, D.state_dir, D.state, D.current_notes = wt, st, {"lessons": {}}, []
        D.args = argparse.Namespace(runner="agy", max_attempts=3, looks=2, agy_stop=50)
        D.log, D.save = (lambda m: None), (lambda: None)
        D.strays = lambda lesson: []
        D.figure_now = lambda L, k: {"id": "svg@1"}
        D.prompt = lambda *a: "p"
        q = list(script)

        def step(kind):
            act = q.pop(0)
            assert act[0] == kind, (act, kind)
            return act

        def agy_call(L, F, prompt, tag):
            act = step("call")
            if act[1] == "stop":
                raise StopRun("quota")
            (wt / "l.mdx").write_text(act[1])
            F["conv"] = "c"
            return {"ok": True, "final": "f", "quota": "", "error": ""}

        def verify(L, F, k):
            ok = step("verify")[1]
            return ok, "" if ok else "fail", f"gate {ok}"

        def agy_look(L, F, k, gate_line):
            act = step("look")
            if act[1] == "stop":
                if len(act) > 2:
                    (wt / "l.mdx").write_text(act[2])
                raise StopRun("quota in look")
            if act[1]:
                (wt / "l.mdx").write_text(act[1])
                return True
            return False

        D.agy_call, D.verify, D.agy_look = agy_call, verify, agy_look
        return D, wt, st

    cases = [
        ("look no change", [("call", "A\n"), ("verify", True), ("look", False)], "A\n", "done", False),
        ("look edit passes", [("call", "A\n"), ("verify", True), ("look", "B\n"), ("verify", True), ("look", False)],
         "B\n", "done", False),
        ("look edit fails: the passed drawing is committed",
         [("call", "A\n"), ("verify", True), ("look", "B\n"), ("verify", False)], "A\n", "done", True),
        ("stop in a look: the passed drawing is committed", [("call", "A\n"), ("verify", True), ("look", "stop")],
         "A\n", "done", False),
        ("stop in a look after its edit: passed drawing committed, edit kept as a patch",
         [("call", "A\n"), ("verify", True), ("look", "stop", "B\n")], "A\n", "done", True),
        ("stop in the second look", [("call", "A\n"), ("verify", True), ("look", "B\n"), ("verify", True),
                                     ("look", "stop", "C\n")], "B\n", "done", True),
        ("stop before anything passed: lesson restored, edit kept as a patch",
         [("call", "A\n"), ("verify", False), ("call", "stop")], "BASE\n", "pending", True),
        ("stop at the first call: lesson restored", [("call", "stop")], "BASE\n", "pending", False),
    ]
    for n, (name, script, text, status, patch) in enumerate(cases):
        D, wt, st = make(script, n)
        F = {"ordinal": 0, "attempts": 0, "first_id": "svg@1"}
        try:
            D.run_figure({"id": "les", "lesson": "l.mdx"}, {}, F)
        except StopRun:
            pass
        head = subprocess.run(["git", "show", "HEAD:l.mdx"], cwd=wt, capture_output=True, text=True).stdout
        patches = list((st / "patches").glob("*.patch")) if (st / "patches").exists() else []
        got = (head, (wt / "l.mdx").read_text(), F["status"], bool(patches))
        check("agy stops: " + name, got == (text, text, status, patch), got)


def selftest(scratch):
    failures = []

    def check(name, cond, detail=""):
        print(("ok   " if cond else "FAIL ") + name + (f"  ({detail})" if detail and not cond else ""))
        if not cond:
            failures.append(name)

    exp = "figure@17"
    good = {
        "capture figure@17": {"kind": "capture", "id": exp, "states_all": False},
        "capture figure@17\n": {"kind": "capture", "id": exp, "states_all": False},
        "  capture   figure@17  --states all \r\n": {"kind": "capture", "id": exp, "states_all": True},
        "gate figure@17": {"kind": "gate", "id": exp, "states_all": False},
    }
    for line, want in good.items():
        try:
            got = parse_request(line, exp)
        except RequestError as e:
            got = str(e)
        check(f"accepts {line!r}", got == want, got)
    hostile = [
        "capture figure@17; rm -rf ~", "capture figure@17 && touch /tmp/x", "capture $(whoami)", "capture `id`",
        "gate figure@17 | sh", "capture figure@17 --out /etc", "capture figure@17 --states all --out x",
        "capture figure@17 --states default", "capture figure@17 extra", "gate figure@17 --states all",
        "gate ../../etc/passwd", "capture /etc/figure@17", "capture figure@17\ngate figure@17",
        "capture figure@17\x00", "capture figure@18", "capture svg@17", "capture ArchitectureDiagram@175",
        "capture TimeSlotTraceVisualizer@108", "capture figure@017", "run figure@17", "node -e 1", "", "   ",
        "capture " + "a" * 300, "capture figure@17 >out", "capture figure@17 2>&1", "capture 'figure@17'",
        "capture figure@17 --compare /", "capture --only=figure@17", "gate", "capture",
    ]
    for line in hostile:
        try:
            got = parse_request(line, exp)
            check(f"refuses {line[:50]!r}", False, f"accepted as {got}")
        except RequestError:
            check(f"refuses {line[:50]!r}", True)

    # The queue loop, with a fake runner and a fake worktree.
    root = Path(tempfile.mkdtemp(prefix="codex-queue-", dir=scratch))
    outside = Path(tempfile.mkdtemp(prefix="outside-", dir=scratch))
    secret = outside / "secret.txt"
    secret.write_text("untouched\n")
    calls, logs = [], []

    def runner(argv, fd):
        calls.append(argv)
        os.write(fd, b"fake job output\nPASS - every required gate passed\n")
        return 0

    guard_reason = {"value": None}
    queue = BrowserQueue(root, runner, lambda: guard_reason["value"], logs.append)
    queue.ensure_dir()
    q = root / QUEUE

    def build(req):
        return (["SLOT", "node", "scripts/figure-" + ("gates.cjs" if req["kind"] == "gate" else "capture.cjs"),
                 "--only", req["id"]] + (["--states", "all"] if req["states_all"] else []), ["see draw/1"])

    ctx = {"expected_id": exp, "build": build}
    (q / "cap1.req").write_text("capture figure@17 --states all\n")
    (q / "gate1.req").write_text("gate figure@17\n")
    (q / "evil1.req").write_text("capture figure@17; touch " + str(outside / "pwned") + "\n")
    (q / "link1.req").symlink_to(secret)
    (q / "pre1.log").symlink_to(secret)  # planted before the request: must not be written through
    (q / "pre1.req").write_text("gate figure@17\n")
    (q / "bad name.req").write_text("gate figure@17\n")
    (q / "dir1.req").mkdir()
    served = queue.serve(ctx)
    check("serves every request file", served == 7, served)
    check("runs exactly the three valid requests", len(calls) == 3 and all(isinstance(a, list) for a in calls),
          calls)
    check("argument lists, never a shell string", calls[0] == ["SLOT", "node", "scripts/figure-capture.cjs", "--only",
                                                                exp, "--states", "all"], calls[:1])
    check("valid request -> .done 0", (q / "cap1.done").read_text().strip() == "0")
    check("log tells where the images are", "see draw/1" in (q / "cap1.log").read_text())
    check("hostile request -> .done 2 and REFUSED", (q / "evil1.done").read_text().strip() == "2"
          and "REFUSED" in (q / "evil1.log").read_text())
    check("nothing created outside", not (outside / "pwned").exists())
    check("symlinked request refused", (q / "link1.done").read_text().strip() == "2"
          and "links are refused" in (q / "link1.log").read_text())
    check("planted log link not followed", secret.read_text() == "untouched\n" and not (q / "pre1.log").is_symlink()
          and (q / "pre1.done").read_text().strip() == "0")
    check("bad name dropped, no files for it", not (q / "bad name.req").exists() and not (q / "bad name.done").exists())
    check("directory request refused", (q / "dir1.done").read_text().strip() == "2")
    check("requests are consumed", not list(q.glob("*.req")))
    guard_reason["value"] = "files outside the lesson changed"
    (q / "cap2.req").write_text("capture figure@17\n")
    queue.serve(ctx)
    check("guard refusal blocks the job", len(calls) == 3 and "no browser job" in (q / "cap2.log").read_text())
    guard_reason["value"] = None
    paused = {"value": True}
    queue.paused = lambda: paused["value"]
    (q / "cap3.req").write_text("capture figure@17\n")
    queue.serve(ctx)
    check("PAUSE holds a request", (q / "cap3.req").exists() and not (q / "cap3.done").exists())
    paused["value"] = False
    queue.serve(ctx)
    check("released after PAUSE", (q / "cap3.done").read_text().strip() == "0")
    shutil.rmtree(q)
    q.symlink_to(outside)
    queue.ensure_dir()
    check("a queue folder replaced by a link is reset", q.is_dir() and not q.is_symlink()
          and secret.read_text() == "untouched\n")

    # Scope check on inventories.
    vis = lambda h2, tok=True, unsafe=(): {"prose": "p", "visuals": [
        {"kind": "drawing", "key": "drawing", "ordinal": 0, "id": "figure@17", "name": "a", "hash": "1",
         "tokens": False, "unsafe": []},
        {"kind": "kit", "key": "architecture", "ordinal": 0, "id": "ArchitectureDiagram@40", "name": "k", "hash": "2",
         "tokens": None, "unsafe": []},
        {"kind": "drawing", "key": "drawing", "ordinal": 1, "id": "svg@60", "name": "b", "hash": h2, "tokens": tok,
         "unsafe": list(unsafe)}]}
    base = vis("3", tok=False)
    check("scope: only the target changed passes", scope_problems(base, vis("9"), 1) == [])
    check("scope: target without tokens fails", scope_problems(base, vis("9", tok=False), 1) != [])
    check("scope: an expression in the figure fails", scope_problems(base, vis("9", unsafe=["expression {x}"]), 1) != [])
    other = vis("9")
    other["visuals"][1]["hash"] = "changed"
    check("scope: a kit figure changed fails", any("ArchitectureDiagram" in p for p in scope_problems(base, other, 1)))
    prose = vis("9")
    prose["prose"] = "q"
    check("scope: prose changed fails", scope_problems(base, prose, 1) != [])

    # Codex event parsing.
    ev = "\n".join([json.dumps({"type": "thread.started", "thread_id": "t1"}),
                    json.dumps({"type": "item.completed", "item": {"type": "command_execution"}}),
                    json.dumps({"type": "item.completed", "item": {"type": "agent_message", "text": "done"}}),
                    json.dumps({"type": "turn.completed", "usage": {"input_tokens": 5}})])
    r = parse_events(ev, "", "")
    check("events: final message and thread", r["final"] == "done" and r["thread"] == "t1" and r["commands"] == 1)
    r = parse_events(json.dumps({"type": "turn.failed", "error": {"message": "You've hit your usage limit. Try "
                                                                        "again at 5pm."}}), "", "")
    check("events: usage limit is a quota stop", bool(r["quota"]))
    r = parse_events(json.dumps({"type": "error", "message": "stream disconnected"}), "", "")
    check("events: other errors are not a quota stop", r["error"] and not r["quota"])
    # One Codex call through the driver's loop, with a fake codex binary and a fake runner.
    global CODEX
    fake = Path(tempfile.mkdtemp(prefix="fake-codex-", dir=scratch)) / "codex"
    fake.write_text(FAKE_CODEX)
    fake.chmod(0o755)
    wt = Path(tempfile.mkdtemp(prefix="fake-wt-", dir=scratch))
    saved_codex, CODEX = CODEX, str(fake)
    try:
        for mode in ("ok", "quota"):
            os.environ["FAKE_CODEX_MODE"] = mode
            args = argparse.Namespace(repo=str(DEFAULT_REPO), worktree=str(wt), state=str(wt.parent / (wt.name + "-st")),
                                      tasks=str(HERE / "codex-figures-tasks-2026-12-06.json"), effort="high",
                                      model=None, call_timeout=60, poll=0.2, url="http://127.0.0.1:1",
                                      max_attempts=3, job_timeout=60)
            d = Driver(args)
            d.state["base"] = "0" * 40
            jobs = []

            def fake_job(argv, fd, timeout=None):
                jobs.append(argv)
                os.write(fd, b"PASS - fake\n")
                return 0
            d.run_job, d.guard = fake_job, (lambda L, k: None)
            L = d.lessons[0]
            F = {"ordinal": 0, "first_id": exp, "attempts": 1}
            res = d.codex(L, F, {"id": exp, "name": "x", "line": 17, "end_line": 20}, "prompt")
            if mode == "ok":
                check("fake Codex: its capture request was served", len(jobs) == 1 and "figure-capture.cjs" in jobs[0][2]
                      and jobs[0][jobs[0].index("--only") + 1] == exp, jobs)
                check("fake Codex: capture goes to draw/1 under the lesson's art folder",
                      jobs and jobs[0][jobs[0].index("--out") + 1].endswith(ART + "/F4C_Clocking_Blocks/draw/1"))
                check("fake Codex: final message read from -o", res["final"] == "saw exit 0" and res["ok"], res)
                check("fake Codex: closed stdin, effort and sandbox flags", "STDIN-CLOSED FLAGS-OK" in
                      (Path(args.state) / "transcripts" / "F4C_Clocking_Blocks--index" / "01-a1.err.txt").read_text())
            else:
                check("fake Codex: a usage limit is reported as quota", bool(res["quota"]) and not res["ok"], res)
    finally:
        CODEX = saved_codex
        os.environ.pop("FAKE_CODEX_MODE", None)
    selftest_agy_stops(scratch, check)
    print(f"\n{'all passed' if not failures else str(len(failures)) + ' FAILED'}")
    return 1 if failures else 0


FAKE_CODEX = r"""#!/usr/bin/env python3
import json, os, sys, time
a = sys.argv[1:]
wt, last = a[a.index("-C") + 1], a[a.index("-o") + 1]
ok = a[0] == "exec" and "-s" in a and a[a.index("-s") + 1] == "workspace-write" and "--json" in a \
    and 'model_reasoning_effort="high"' in a
stdin_closed = sys.stdin.read() == ""
sys.stderr.write(("STDIN-CLOSED" if stdin_closed else "STDIN-OPEN") + (" FLAGS-OK" if ok else " FLAGS-BAD") + "\n")
print(json.dumps({"type": "thread.started", "thread_id": "fake"}), flush=True)
if os.environ.get("FAKE_CODEX_MODE") == "quota":
    print(json.dumps({"type": "turn.failed", "error": {"message": "You've hit your usage limit."}}))
    sys.exit(1)
q = os.path.join(wt, ".browser-queue")
with open(os.path.join(q, "cap1.req"), "w") as f:
    f.write("capture figure@17\n")
for _ in range(200):
    if os.path.exists(os.path.join(q, "cap1.done")):
        break
    time.sleep(0.1)
code = open(os.path.join(q, "cap1.done")).read().strip()
open(last, "w").write("saw exit " + code)
print(json.dumps({"type": "item.completed", "item": {"type": "agent_message", "text": "saw exit " + code}}))
print(json.dumps({"type": "turn.completed", "usage": {"input_tokens": 1}}))
"""


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--repo", default=str(DEFAULT_REPO), help="main checkout (default: derived from this file)")
    p.add_argument("--worktree", help="the Codex lane's worktree (default: <repo>-codex beside the main checkout); must exist")
    p.add_argument("--url", default="http://127.0.0.1:3210", help="dev server that serves the worktree")
    p.add_argument("--base", help="commit the gate compares with (default: the worktree HEAD at the first run, kept "
                                  "in status.json)")
    p.add_argument("--tasks", default=str(HERE / "codex-figures-tasks-2026-12-06.json"))
    p.add_argument("--state", help="state folder (default: ~/.claude/projects/<repo path with / as ->/tools/"
                                   "codex-figures)")
    p.add_argument("--template", help=f"prompt template (default: {TEMPLATE} in the main checkout)")
    p.add_argument("--only-lesson", help="run only lessons whose id contains this text, e.g. F4C")
    p.add_argument("--max-figures", type=int, default=0, help="stop after this many figures (0: no limit)")
    p.add_argument("--max-attempts", type=int, default=3, help="Codex calls per figure, fix calls included")
    p.add_argument("--effort", default="high", choices=["low", "medium", "high", "xhigh"],
                   help="Codex reasoning effort (default high)")
    p.add_argument("--model", help="Codex model (default: Codex's configured model)")
    p.add_argument("--runner", default="codex", choices=["codex", "agy"],
                   help="codex: Codex with the browser queue; agy: Antigravity headless, the driver captures for it")
    p.add_argument("--agy-model", default="claude-opus-5-5-high", help="agy model for --runner agy")
    p.add_argument("--agy-stop", type=int, default=50,
                   help="stop when the agy pool of --agy-model has this weekly % remaining or less")
    p.add_argument("--looks", type=int, default=2, help="agy look rounds per figure after the checks pass")
    p.add_argument("--call-timeout", type=int, default=5400, help="seconds before one Codex call is killed")
    p.add_argument("--job-timeout", type=int, default=2400, help="seconds before one browser job is killed")
    p.add_argument("--poll", type=float, default=2.0, help="seconds between queue scans")
    p.add_argument("--no-render", dest="render", action="store_false", help="check-mdx without --render")
    p.add_argument("--list", action="store_true", help="print what the run would do; call nothing")
    p.add_argument("--selftest", action="store_true", help="parser and queue tests; no browser, no Codex")
    p.add_argument("--retry", help="comma-separated figure ids or lesson:n whose status is cleared before the run")
    args = p.parse_args()
    if args.selftest:
        sys.exit(selftest(os.environ.get("TMPDIR") or tempfile.gettempdir()))
    repo = Path(args.repo).resolve()
    args.worktree = args.worktree or str(repo.parent / f"{repo.name}-codex")
    args.state = args.state or str(Path.home() / ".claude" / "projects" / str(repo).replace("/", "-")
                                   / "tools" / "codex-figures")
    driver = Driver(args)
    if args.list:
        driver.list_plan()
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
        for item in filter(None, (args.retry or "").split(",")):
            for lid, st in driver.state["lessons"].items():
                for F in st.get("figures", []):
                    if item in (F.get("id"), F["first_id"], f"{lid.split('/')[0]}:{F['ordinal'] + 1}"):
                        F.update({"status": "pending", "attempts": 0, "looks": 0, "conv": None, "notes": "retry requested"})
                        st["status"] = "pending"
        driver.setup()
        driver.run()
    except StopRun as e:
        driver.state["stopped"] = f"{now()}: {e}"
        driver.log(f"run stopped: {e}")
    finally:
        lock.unlink(missing_ok=True)
        driver.save()


if __name__ == "__main__":
    main()
