/**
 * Runs the free-tool commands that the lab pages print, and checks what they
 * print against content/curriculum/labs/run-commands.json.
 *
 *   node scripts/run-lab-commands.mjs                 every lab, one build at a time
 *   node scripts/run-lab-commands.mjs fifo-1 dma-1    these labs only
 *   options: --unit starter   only this compile unit
 *            --logs <dir>     keep every build and run log here
 *            --commands <file>  read a draft instead of run-commands.json
 *
 * Each lab runs in a copy of the workspace a learner downloads: the files its
 * lab.json lists and nothing else. Needs verilator on the PATH, and UVM_HOME
 * pointing at uvm-core for the UVM labs (see /practice/setup). A lab whose
 * entry names a solver in testedWith also needs z3 on the PATH.
 * Run it again after any change to a lab's files, compile unit or run entry,
 * and copy the new lines into run-commands.json.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";

import { buildLabCommands } from "../src/lib/lab-run-command.mjs";

const labsRoot = path.join(process.cwd(), "content", "curriculum", "labs");
const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));

/** Every lab.json with its folder. */
export function readLabs(root = labsRoot) {
  return fs.readdirSync(root, { recursive: true })
    .filter((file) => path.basename(file) === "lab.json")
    .sort()
    .map((file) => ({ folder: path.dirname(file).split(path.sep).join("/"), manifest: readJson(path.join(root, file)) }));
}

/** The lines of `expected` that `log` does not hold, looked for in order; runs of spaces count as one. */
export function missingLines(log, expected) {
  const lines = log.split(/\r?\n/).map((line) => line.replace(/\s+/g, " ").trim());
  let from = 0;
  return expected.filter((wanted) => {
    const text = wanted.replace(/\s+/g, " ").trim();
    const at = lines.findIndex((line, index) => index >= from && line.includes(text));
    if (at < 0) return true;
    from = at + 1;
    return false;
  });
}

/**
 * Runs one command line in `cwd`. SV_RUN_SHELL is the full path of a program that takes the
 * command line instead of bash, for a machine that has Verilator only in a
 * container (scripts/verilator-docker-shell.sh in CI).
 */
export function shell(command, cwd, timeout) {
  const started = Date.now();
  const [program, ...before] = process.env.SV_RUN_SHELL ? [process.env.SV_RUN_SHELL] : ["bash", "-c"];
  const result = spawnSync(program, [...before, command], { cwd, timeout, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
  return {
    status: result.status,
    output: `${result.stdout ?? ""}${result.stderr ?? ""}${result.error ? `\n${result.error.message}\n` : ""}`,
    seconds: Math.round((Date.now() - started) / 1000),
  };
}

/** Copies the files a learner downloads, those that lab.json lists, to `workspace`. */
export function copyWorkspace(folder, manifest, workspace, root = labsRoot) {
  for (const asset of manifest.assets) {
    const target = path.join(workspace, asset.path);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(path.join(root, folder, asset.path), target);
  }
}

function main() {
  const args = process.argv.slice(2);
  const option = (name) => {
    const at = args.indexOf(name);
    return at < 0 ? null : args.splice(at, 2)[1];
  };
  const onlyUnit = option("--unit");
  const logs = option("--logs");
  const commandsFile = option("--commands") ?? path.join(labsRoot, "run-commands.json");
  if (logs) fs.mkdirSync(logs, { recursive: true });

  const units = readJson(path.join(labsRoot, "compile-units.json")).labs;
  const commands = readJson(commandsFile).labs;
  const failures = [];

  for (const { folder, manifest } of readLabs()) {
    const entry = commands[manifest.id];
    if (!entry?.runs || (args.length > 0 && !args.includes(manifest.id))) continue;

    const base = fs.mkdtempSync(path.join(os.tmpdir(), "lab-run-"));
    const workspace = path.join(base, `${manifest.id}-v${manifest.version}`);
    copyWorkspace(folder, manifest, workspace);

    for (const run of entry.runs) {
      if (onlyUnit && run.unit !== onlyUnit) continue;
      const name = `${manifest.id}#${run.unit}`;
      const unit = (units[folder] ?? []).find((candidate) => candidate.name === run.unit);
      if (!unit) {
        failures.push(`${name}: no such compile unit`);
        continue;
      }
      const command = buildLabCommands(unit, { ...entry, ...run });
      fs.rmSync(path.join(workspace, "obj_dir"), { recursive: true, force: true });
      const built = shell(command.build, workspace, 45 * 60_000);
      const ran = built.status === 0 ? shell(command.run, workspace, 10 * 60_000) : null;
      if (logs) {
        fs.writeFileSync(path.join(logs, `${name}.build.log`), `$ ${command.build}\n${built.output}`);
        if (ran) fs.writeFileSync(path.join(logs, `${name}.run.log`), `$ ${command.run}\n${ran.output}\nexit status ${ran.status}\n`);
      }
      const missing = ran ? missingLines(ran.output, run.output ?? []) : [];
      const verdict = !ran ? `build failed (exit ${built.status})`
        : ran.status !== (run.exit ?? 0) ? `run ended with exit status ${ran.status}, expected ${run.exit ?? 0}`
          : missing.length ? `run did not print: ${missing.join(" | ")}` : null;
      if (verdict) failures.push(`${name}: ${verdict}`);
      console.log(`${verdict ? "FAIL" : "ok  "} ${name} build ${built.seconds}s run ${ran?.seconds ?? "-"}s${verdict ? ` ${verdict}` : ""}`);
    }
    fs.rmSync(base, { recursive: true, force: true });
  }

  if (failures.length) {
    console.error(`\n${failures.length} lab runs do not match run-commands.json:\n${failures.map((failure) => `  ${failure}`).join("\n")}`);
    process.exit(1);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) main();
