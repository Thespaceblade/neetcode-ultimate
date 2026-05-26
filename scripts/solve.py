#!/usr/bin/env python3
"""Run local practice tests for a problem and, on all-green, commit and push only the solution file(s).

LeetCode's old "Sync to GitHub" feature, replicated locally on top of the existing
practice/run.py and practice/run_java.py test runners.

Usage:
    python3 scripts/solve.py <slug-or-path> [--lang python|java|both]
                             [--no-push] [--message "..."]

Examples:
    python3 scripts/solve.py two-sum
    python3 scripts/solve.py practice/leetcode/two-sum.py
    python3 scripts/solve.py contains-duplicate --lang java
    python3 scripts/solve.py two-sum --no-push --message "solve: two-sum (alt approach)"

Exit codes:
    0 = committed + pushed (or already up to date, nothing to do)
    1 = one or more tests failed; nothing committed
    2 = git error (e.g. push rejected, no remote configured)
"""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path


REPO_ROOT = Path(__file__).resolve().parent.parent
PY_SOLUTIONS = REPO_ROOT / "practice" / "leetcode"
JAVA_SOLUTIONS = REPO_ROOT / "practice" / "java"
PY_RUNNER = REPO_ROOT / "practice" / "run.py"
JAVA_RUNNER = REPO_ROOT / "practice" / "run_java.py"


class SolveError(Exception):
    pass


def normalize_slug(raw: str) -> tuple[str, str | None]:
    """Accept either a bare slug or a path and return (slug, lang_hint).

    lang_hint is "python", "java", or None when only a slug was supplied.
    """
    candidate = Path(raw)
    if candidate.suffix == ".py":
        return candidate.stem, "python"
    if candidate.suffix == ".java":
        return candidate.stem, "java"
    return raw.strip().strip("/"), None


def detect_languages(slug: str, lang_flag: str, lang_hint: str | None) -> list[str]:
    """Decide which language runners to execute for this slug."""
    if lang_flag != "auto":
        if lang_flag == "both":
            return ["python", "java"]
        return [lang_flag]

    if lang_hint:
        return [lang_hint]

    found: list[str] = []
    if (PY_SOLUTIONS / f"{slug}.py").exists():
        found.append("python")
    if (JAVA_SOLUTIONS / f"{slug}.java").exists():
        found.append("java")

    if not found:
        raise SolveError(
            f"No solution file found for '{slug}'. Looked for:\n"
            f"  {PY_SOLUTIONS / (slug + '.py')}\n"
            f"  {JAVA_SOLUTIONS / (slug + '.java')}"
        )
    return found


def solution_path(slug: str, lang: str) -> Path:
    if lang == "python":
        return PY_SOLUTIONS / f"{slug}.py"
    if lang == "java":
        return JAVA_SOLUTIONS / f"{slug}.java"
    raise SolveError(f"Unknown language: {lang}")


def run_tests(slug: str, lang: str) -> bool:
    """Stream the runner output live and return True on all-pass (exit code 0)."""
    runner = PY_RUNNER if lang == "python" else JAVA_RUNNER
    print(f"\n=== running {lang} tests: {slug} ===")
    result = subprocess.run(
        [sys.executable, str(runner), slug],
        cwd=REPO_ROOT,
    )
    return result.returncode == 0


def git(*args: str, capture: bool = False, check: bool = True) -> subprocess.CompletedProcess:
    return subprocess.run(
        ["git", *args],
        cwd=REPO_ROOT,
        capture_output=capture,
        text=True,
        check=check,
    )


def staged_has_changes(paths: list[Path]) -> bool:
    """True iff any of `paths` have staged changes relative to HEAD."""
    rel = [str(p.relative_to(REPO_ROOT)) for p in paths]
    result = git("diff", "--cached", "--name-only", "--", *rel, capture=True, check=False)
    return bool(result.stdout.strip())


def has_upstream() -> bool:
    result = git(
        "rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}",
        capture=True,
        check=False,
    )
    return result.returncode == 0


def has_any_remote() -> bool:
    result = git("remote", capture=True, check=False)
    return bool(result.stdout.strip())


def current_branch() -> str:
    result = git("rev-parse", "--abbrev-ref", "HEAD", capture=True)
    return result.stdout.strip()


def commit_and_push(
    slug: str,
    langs: list[str],
    paths: list[Path],
    message: str | None,
    push: bool,
) -> int:
    rel_paths = [str(p.relative_to(REPO_ROOT)) for p in paths]
    git("add", "--", *rel_paths)

    if not staged_has_changes(paths):
        print(f"\nNo changes to commit for {slug}; solution already matches HEAD.")
        return 0

    final_message = message or f"solve: {slug} ({', '.join(langs)})"
    git("commit", "-m", final_message)
    print(f"\nCommitted: {final_message}")

    if not push:
        print("Skipping push (--no-push).")
        return 0

    if not has_any_remote():
        print(
            "\nNo git remote configured yet.\n"
            "One-time setup:\n"
            "  git remote add origin git@github.com:<you>/neetcode-dsa-beginners.git\n"
            f"  git push -u origin {current_branch()}"
        )
        return 0

    if not has_upstream():
        branch = current_branch()
        print(f"\nNo upstream for {branch}; pushing with -u origin {branch}...")
        result = git("push", "-u", "origin", branch, check=False)
    else:
        print("\nPushing to remote...")
        result = git("push", check=False)

    if result.returncode != 0:
        print("git push failed.", file=sys.stderr)
        return 2

    print("Pushed.")
    return 0


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        prog="solve",
        description="Run local tests for a problem and auto-commit + push the solution on green.",
    )
    parser.add_argument("slug", help="Problem slug (e.g. two-sum) or path to a solution file.")
    parser.add_argument(
        "--lang",
        choices=["python", "java", "both", "auto"],
        default="auto",
        help="Which language(s) to test. Default: auto-detect from existing files.",
    )
    parser.add_argument(
        "--no-push",
        action="store_true",
        help="Run tests and commit on green, but skip the git push.",
    )
    parser.add_argument(
        "--message",
        "-m",
        help="Override the commit message (default: 'solve: <slug> (<langs>)').",
    )
    return parser.parse_args(argv)


def main(argv: list[str]) -> int:
    args = parse_args(argv)

    try:
        slug, lang_hint = normalize_slug(args.slug)
        langs = detect_languages(slug, args.lang, lang_hint)
    except SolveError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1

    paths: list[Path] = []
    for lang in langs:
        path = solution_path(slug, lang)
        if not path.exists():
            print(f"error: missing solution file: {path}", file=sys.stderr)
            return 1
        paths.append(path)

    all_passed = True
    for lang in langs:
        if not run_tests(slug, lang):
            all_passed = False

    if not all_passed:
        print(f"\nTests failed for {slug}; not committing.")
        return 1

    print(f"\nAll {', '.join(langs)} tests passed for {slug}.")
    return commit_and_push(slug, langs, paths, args.message, push=not args.no_push)


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
