#!/usr/bin/env python3
"""Watch practice solution files and run solve.py on save.

This is the "feels like LeetCode submit" mode: leave it running in a side terminal,
save a file, it runs the tests, and on green it commits + pushes only that file.

Uses stdlib mtime polling so there are no extra dependencies (watchdog/fswatch are
not installed in this environment). Polls every ~1s and debounces 750ms after a
change to let editor save-in-flight settle.

Usage:
    python3 scripts/watch.py
    python3 scripts/watch.py --no-push           # test + commit but skip push
    python3 scripts/watch.py --interval 0.5      # poll every 0.5s instead of 1s
    python3 scripts/watch.py --debounce 1.5      # wait 1.5s after a change

Ctrl-C to stop.
"""

from __future__ import annotations

import argparse
import subprocess
import sys
import time
from pathlib import Path


REPO_ROOT = Path(__file__).resolve().parent.parent
SOLVE_SCRIPT = REPO_ROOT / "scripts" / "solve.py"
WATCH_DIRS = {
    "python": REPO_ROOT / "practice" / "leetcode",
    "java": REPO_ROOT / "practice" / "java",
}
SUFFIXES = {".py": "python", ".java": "java"}
IGNORE_NAMES = {"_index.md", "__init__.py"}


def snapshot() -> dict[Path, float]:
    """Return {path: mtime} for every solution file we care about."""
    state: dict[Path, float] = {}
    for directory in WATCH_DIRS.values():
        if not directory.exists():
            continue
        for path in directory.iterdir():
            if path.is_dir():
                continue
            if path.name.startswith("."):
                continue
            if path.name in IGNORE_NAMES:
                continue
            if path.suffix not in SUFFIXES:
                continue
            try:
                state[path] = path.stat().st_mtime
            except FileNotFoundError:
                continue
    return state


def slug_for(path: Path) -> str:
    return path.stem


def run_solve(slug: str, no_push: bool) -> int:
    cmd = [sys.executable, str(SOLVE_SCRIPT), slug]
    if no_push:
        cmd.append("--no-push")
    result = subprocess.run(cmd, cwd=REPO_ROOT)
    return result.returncode


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        prog="watch",
        description="Watch practice solution files and auto-run solve.py on save.",
    )
    parser.add_argument(
        "--interval",
        type=float,
        default=1.0,
        help="Polling interval in seconds (default: 1.0).",
    )
    parser.add_argument(
        "--debounce",
        type=float,
        default=0.75,
        help="Seconds to wait after a change before running tests (default: 0.75).",
    )
    parser.add_argument(
        "--no-push",
        action="store_true",
        help="Forward --no-push to solve.py (commit on green but skip the git push).",
    )
    return parser.parse_args(argv)


def main(argv: list[str]) -> int:
    args = parse_args(argv)

    print("[watch] watching:")
    for lang, directory in WATCH_DIRS.items():
        marker = "" if directory.exists() else " (missing)"
        print(f"  {lang:7}  {directory.relative_to(REPO_ROOT)}{marker}")
    print(f"[watch] poll {args.interval}s, debounce {args.debounce}s. Ctrl-C to stop.\n")

    last_state = snapshot()
    pending: dict[Path, float] = {}

    try:
        while True:
            time.sleep(args.interval)
            current = snapshot()

            for path, mtime in current.items():
                if last_state.get(path) != mtime:
                    pending[path] = time.monotonic()
            last_state = current

            now = time.monotonic()
            ready = [p for p, ts in pending.items() if now - ts >= args.debounce]
            for path in ready:
                pending.pop(path, None)
                slug = slug_for(path)
                rel = path.relative_to(REPO_ROOT)
                print(f"\n[watch] {rel} changed -> solve {slug}")
                run_solve(slug, no_push=args.no_push)
                print(f"[watch] done with {slug}; still watching...\n")
    except KeyboardInterrupt:
        print("\n[watch] stopped.")
        return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
