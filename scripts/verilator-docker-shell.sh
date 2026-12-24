#!/usr/bin/env bash
# Runs one command line in the pinned Verilator container, in the current folder:
# SV_RUN_SHELL for scripts/run-lab-references.mjs and scripts/run-lab-commands.mjs
# on a machine that has Docker but no Verilator, such as the CI runner. The build
# and the simulation both run in the container. The current folder must be inside
# RUNNER_TEMP (set TMPDIR to it) and UVM_HOME too: nothing else is mounted.
set -euo pipefail

: "${RUNNER_TEMP:?RUNNER_TEMP is required}"

compiler_image="${VERILATOR_DOCKER_IMAGE:-verilator/verilator:v5.052}"
# The image compiles through ccache, which needs a folder this user can write.
mkdir -p "${RUNNER_TEMP}/ccache"

exec docker run --rm --init \
  --network none \
  --user "$(id -u):$(id -g)" \
  --volume "${RUNNER_TEMP}:${RUNNER_TEMP}" \
  --workdir "${PWD}" \
  --env "UVM_HOME=${UVM_HOME:-}" \
  --env "CCACHE_DIR=${RUNNER_TEMP}/ccache" \
  --entrypoint bash \
  "${compiler_image}" \
  -c "$1"
