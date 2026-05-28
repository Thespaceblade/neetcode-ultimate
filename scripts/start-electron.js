#!/usr/bin/env node
const { spawn } = require("node:child_process");

delete process.env.ELECTRON_RUN_AS_NODE;

const electron = require("electron");
const child = spawn(electron, ["."], {
  stdio: "inherit",
  env: process.env,
  shell: process.platform === "win32",
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
