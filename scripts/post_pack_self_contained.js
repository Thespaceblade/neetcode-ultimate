#!/usr/bin/env node
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const appDir = process.argv[2];
if (!appDir) {
  console.error("Usage: node scripts/post_pack_self_contained.js <packaged-app-dir>");
  process.exit(1);
}

const resolved = path.resolve(appDir);
const sourceDir = path.join(resolved, "source");
if (!fs.existsSync(sourceDir)) {
  console.error(`Expected source/ inside packaged app: ${sourceDir}`);
  process.exit(1);
}

const python = process.env.DSA_PYTHON || (process.platform === "win32" ? "python" : "python3");

function run(script, ...args) {
  const scriptPath = path.join(resolved, script);
  const result = spawnSync(python, [scriptPath, ...args], {
    cwd: resolved,
    stdio: "inherit",
  });
  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

run("scripts/link_assets_from_source.py", "source");
run("scripts/create_study_files.py");
