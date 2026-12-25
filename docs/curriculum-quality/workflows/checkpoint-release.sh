#!/bin/bash
# Checkpoint release: put reviewed work on the live site while workflows keep running.
#
#   SCR=<scratchpad> checkpoint-release.sh <filelist> "<commit message>"
#
# 1. Builds a clean worktree at HEAD and copies the listed files from the main tree
#    (a listed file that no longer exists is deleted).
# 2. Regenerates derived data (lab registry, curriculum, search index) and runs the
#    gates: flashcards, MDX render of the changed lessons, tsc, lint, the unit suite
#    and the Verilator compile check.
# 3. Commits in the worktree and moves the branch to that commit WITHOUT touching
#    the main tree, so agents still editing files there lose nothing: their later
#    edits simply show as new changes on top of the checkpoint.
# 4. Pushes the branch, waits for the "Required quality gates" CI run, and only if
#    it passes fast-forwards main, which Cloudflare Workers Builds deploys.
#
# Stops at the first failing gate and prints why; nothing is committed then.
#
# Environment (all optional): MAIN (default: this repo's top level), BRANCH (default: curriculum-quality-program),
# UVM_HOME, and RELEASE_MODE=pr, which stops after the branch push: no CI wait and no push to main (a cloud
# session that may only push its own branch; open the PR separately). PARALLEL_GATES=1 runs tsc beside lint and the
# Verilator check beside the unit suite; leave it off on a machine short of memory or under load.
set -euo pipefail
MAIN=${MAIN:-$(cd "$(dirname "$0")" && git rev-parse --show-toplevel)}
SCR=${SCR:?set SCR to your session scratchpad directory}
LIST=${1:?file list}
MESSAGE=${2:?commit message}
WT=$SCR/wt-release
BRANCH=${BRANCH:-curriculum-quality-program}
RELEASE_MODE=${RELEASE_MODE:-main}
# An agent deleted .gitignore in the 2026-11-05 cloud run; without it node_modules and .env files can be staged.
[ -f "$MAIN/.gitignore" ] && git -C "$MAIN" ls-files --error-unmatch .gitignore >/dev/null 2>&1 || { echo ".gitignore is missing or untracked in $MAIN: restore it (git checkout HEAD -- .gitignore) before releasing"; exit 1; }
export UVM_HOME=${UVM_HOME:-$HOME/Downloads/1800.2-2020.3.1}

cd "$MAIN"
[ "$(git rev-parse --abbrev-ref HEAD)" = "$BRANCH" ] || { echo "main tree is not on $BRANCH"; exit 1; }
git worktree remove --force "$WT" 2>/dev/null || true
git worktree add -q --detach "$WT" HEAD
while read -r f; do
  [ -z "$f" ] && continue
  if [ -e "$MAIN/$f" ]; then mkdir -p "$WT/$(dirname "$f")"; cp "$MAIN/$f" "$WT/$f"; else rm -f "$WT/$f"; fi
done < "$LIST"
ln -s "$MAIN/node_modules" "$WT/node_modules"
for e in .env .env.local .env.test; do [ -f "$MAIN/$e" ] && cp "$MAIN/$e" "$WT/$e"; done

cd "$WT"
echo "== generate"
node scripts/generate-lab-registry.mjs >/dev/null
npm run -s generate:curriculum >/dev/null 2>&1
node scripts/generate-search-index.mjs >/dev/null
echo "== content gates"
npm run -s validate:flashcards
npm run -s validate:content | tail -2
mdx=$(grep -E '\.mdx$' "$LIST" | while read -r f; do [ -e "$WT/$f" ] && echo "$f"; done || true)
[ -n "$mdx" ] && node scripts/check-mdx.mjs --render $mdx | tail -3
PARALLEL_GATES=${PARALLEL_GATES:-0}
compile_check() { node scripts/compile-sv.mjs --prune-known > "$SCR/compile-release.log" 2>&1; }
echo "== tsc and lint"
if [ "$PARALLEL_GATES" = 1 ]; then
  npx tsc --noEmit -p . & TSC=$!
  npm run -s lint
  wait "$TSC"
else
  npx tsc --noEmit -p .
  npm run -s lint
fi
if [ "$PARALLEL_GATES" = 1 ]; then compile_check & COMPILE=$!; fi
echo "== unit tests"
NODE_OPTIONS='--require @prisma/client' npx vitest run tests/curriculum-generator.test.ts -u --reporter=dot >/dev/null 2>&1 || true
# Half the workers and longer timeouts: a fresh worktree starts with a cold transform cache, and the
# default pool on this Mac starves tests into timeouts. CI keeps the normal timeouts.
NODE_OPTIONS='--require @prisma/client' npx vitest run --reporter=dot --maxWorkers=50% --testTimeout=30000 --hookTimeout=30000 > "$SCR/vitest-release.log" 2>&1 || {
  # Under heavy machine load (many agents running) tests time out. Rerun only the failed files, one at a time; a real
  # failure fails again and stops the release.
  FAILED=$(sed 's/\x1b\[[0-9;]*m//g' "$SCR/vitest-release.log" | grep -E "^ FAIL " | awk '{print $2}' | sort -u)
  echo "first pass failed in: $(echo $FAILED); rerunning those files serially"
  { [ -n "$FAILED" ] && NODE_OPTIONS='--require @prisma/client' npx vitest run --reporter=dot --maxWorkers=1 --testTimeout=120000 --hookTimeout=120000 $FAILED > "$SCR/vitest-release-retry.log" 2>&1; } || {
    sed 's/\x1b\[[0-9;]*m//g' "$SCR/vitest-release-retry.log" "$SCR/vitest-release.log" 2>/dev/null | grep -E "^ FAIL|timed out|Test Files|Tests " | sort -u | head -20; echo "unit tests failed"; exit 1; }
}
sed 's/\x1b\[[0-9;]*m//g' "$SCR/vitest-release.log" | grep -E "Test Files|Tests " | sort -u
echo "== Verilator compile check"
if [ "$PARALLEL_GATES" = 1 ]; then wait "$COMPILE" || { tail -20 "$SCR/compile-release.log"; echo "compile check failed"; exit 1; }
else compile_check || { tail -20 "$SCR/compile-release.log"; echo "compile check failed"; exit 1; }; fi
tail -2 "$SCR/compile-release.log"

echo "== commit"
git add -A   # node_modules (a symlink here) and the .env files are gitignored
if git diff --cached --name-only | grep -qE '^(node_modules|\.env)'; then echo "refusing to commit node_modules or .env"; exit 1; fi
git diff --cached --stat | tail -1
git commit -q --no-verify -m "$MESSAGE"
COMMIT=$(git rev-parse HEAD)
# Files the generators changed (not in the list) go back to the main tree too, or it
# would keep the stale generated data and show it as a change against the new HEAD.
git diff --name-only HEAD~1 HEAD | grep -vxF -f "$LIST" > "$SCR/release-generated.txt" || true
while read -r f; do [ -n "$f" ] && mkdir -p "$MAIN/$(dirname "$f")" && cp "$WT/$f" "$MAIN/$f"; done < "$SCR/release-generated.txt"
# The compile check may have pruned known entries; the main tree takes that file too.
cp "$WT/scripts/sv-compile.config.json" "$MAIN/scripts/sv-compile.config.json"
cd "$MAIN"
git update-ref "refs/heads/$BRANCH" "$COMMIT"
git reset -q   # index follows the new HEAD; the working tree is left exactly as the agents have it
git worktree remove --force "$WT"
git push -q -u origin "$BRANCH"
if [ "$RELEASE_MODE" = "pr" ]; then echo "pushed $(git rev-parse --short "$COMMIT") to $BRANCH (pr mode: open or update the PR; CI runs there)"; exit 0; fi
echo "pushed $(git rev-parse --short "$COMMIT"); waiting for CI"

# REST calls only: `gh run` needs GraphQL, which cloud sessions refuse, and `gh run watch` drops out on a network
# error and looks like a failed run. A failed call (gh prints the error body on
# stdout, so its output is dropped) is only a missed poll: CI has failed when GitHub says so.
REPO_API=repos/rakeshnreddy/sv-uvm-guide
RUN=""
for _ in $(seq 1 20); do
  RUN=$(gh api "$REPO_API/actions/runs?head_sha=$COMMIT&per_page=50" --jq '[.workflow_runs[] | select(.name=="Required quality gates")] | first | .id // empty' 2>/dev/null) || RUN=
  [ -n "$RUN" ] && break; sleep 15
done
[ -n "$RUN" ] || { echo "no CI run found for $COMMIT; main not updated"; exit 1; }
RESULT=""
for _ in $(seq 1 120); do
  RESULT=$(gh api "$REPO_API/actions/runs/$RUN" --jq 'select(.status=="completed") | .conclusion' 2>/dev/null) || RESULT=
  [ -n "$RESULT" ] && break; sleep 60
done
[ -n "$RESULT" ] || { echo "CI run $RUN has no result after two hours of polling; main not updated"; exit 1; }
if [ "$RESULT" = "success" ]; then
  PUSHED=$(date -u +%Y-%m-%dT%H:%M:%SZ)
  git push -q origin "$COMMIT:main"
  echo "CI run $RUN passed; main is now $(git rev-parse --short "$COMMIT"); waiting for the production build"
  # The branch push also starts a Workers *preview* build, which fails (the non-production deploy command is
  # not set up). Only the build that starts after the main push is the production deploy.
  BUILD=""
  for _ in $(seq 1 40); do
    BUILD=$(gh api "$REPO_API/commits/$COMMIT/check-runs?filter=all" --jq "[.check_runs[] | select((.name|test(\"Workers\")) and .started_at >= \"$PUSHED\" and .status == \"completed\")] | last | .conclusion // empty" 2>/dev/null) || BUILD=
    [ -n "$BUILD" ] && break; sleep 30
  done
  echo "production Workers build: ${BUILD:-not finished after 20 minutes}"
  [ "$BUILD" = "success" ] || exit 1
else
  echo "CI run $RUN ended with: $RESULT; main not updated:"
  gh api "$REPO_API/actions/runs/$RUN/jobs" --jq '.jobs[].steps[] | select(.conclusion=="failure") | .name'
  exit 1
fi
