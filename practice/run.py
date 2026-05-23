#!/usr/bin/env python3
"""Run local practice tests for LeetCode-style solution files."""

from __future__ import annotations

import copy
import importlib.util
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parent
SOLUTIONS = ROOT / "leetcode"
sys.path.insert(0, str(ROOT))

from test_cases import TESTS


class PracticeError(Exception):
    pass


def load_module(slug: str):
    path = SOLUTIONS / f"{slug}.py"
    if not path.exists():
        raise PracticeError(f"No solution file found: {path}")

    spec = importlib.util.spec_from_file_location(slug.replace("-", "_"), path)
    if spec is None or spec.loader is None:
        raise PracticeError(f"Could not load solution file: {path}")

    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def run_solution_method(slug: str, config: dict) -> tuple[int, int]:
    module = load_module(slug)
    if not hasattr(module, "Solution"):
        raise PracticeError(f"{slug}.py must define class Solution")

    solution = module.Solution()
    method_name = config["method"]
    if not hasattr(solution, method_name):
        raise PracticeError(f"class Solution must define {method_name}()")

    method = getattr(solution, method_name)
    passed = 0
    cases = config["cases"]
    for index, case in enumerate(cases, start=1):
        args = copy.deepcopy(case["args"])
        expected = copy.deepcopy(case["expected"])
        try:
            result = method(*args)
        except Exception as exc:
            print(f"ERROR {slug} case {index}: {type(exc).__name__}: {exc}")
            continue
        check = config.get("check", "equals")

        if check == "prefix_exact":
            ok = result == len(expected) and args[0][:result] == expected
            detail = f"returned {result}, prefix {args[0][:result]}"
        elif check == "prefix_multiset":
            ok = result == len(expected) and sorted(args[0][:result]) == sorted(expected)
            detail = f"returned {result}, prefix {args[0][:result]}"
        else:
            ok = result == expected
            detail = f"returned {result!r}"

        if ok:
            passed += 1
            print(f"PASS {slug} case {index}")
        else:
            print(f"FAIL {slug} case {index}")
            print(f"  args:     {case['args']!r}")
            print(f"  expected: {expected!r}")
            print(f"  actual:   {detail}")

    return passed, len(cases)


def run_class_ops(slug: str, config: dict) -> tuple[int, int]:
    module = load_module(slug)
    class_name = config["class_name"]
    if not hasattr(module, class_name):
        raise PracticeError(f"{slug}.py must define class {class_name}")

    cls = getattr(module, class_name)
    passed = 0
    cases = config["cases"]
    for index, case in enumerate(cases, start=1):
        instance = None
        actual = []
        try:
            for op, args in zip(case["ops"], case["args"]):
                if op == class_name:
                    instance = cls(*args)
                    actual.append(None)
                else:
                    if instance is None:
                        raise PracticeError(f"{class_name} was not initialized before operation {op}")
                    actual.append(getattr(instance, op)(*args))
        except Exception as exc:
            print(f"ERROR {slug} case {index}: {type(exc).__name__}: {exc}")
            continue

        if actual == case["expected"]:
            passed += 1
            print(f"PASS {slug} case {index}")
        else:
            print(f"FAIL {slug} case {index}")
            print(f"  ops:      {case['ops']!r}")
            print(f"  args:     {case['args']!r}")
            print(f"  expected: {case['expected']!r}")
            print(f"  actual:   {actual!r}")

    return passed, len(cases)


def run_problem(slug: str) -> tuple[int, int]:
    if slug not in TESTS:
        available = ", ".join(sorted(TESTS))
        raise PracticeError(f"No local tests for {slug}. Available tests: {available}")

    config = TESTS[slug]
    if config["kind"] == "solution_method":
        return run_solution_method(slug, config)
    if config["kind"] == "class_ops":
        return run_class_ops(slug, config)
    raise PracticeError(f"Unknown test kind for {slug}: {config['kind']}")


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print("Usage: python3 practice/run.py <problem-slug|all>")
        print("Example: python3 practice/run.py remove-element")
        return 2

    slugs = sorted(TESTS) if argv[1] == "all" else [argv[1]]
    total_passed = 0
    total_cases = 0
    failures = 0

    for slug in slugs:
        try:
            passed, cases = run_problem(slug)
            total_passed += passed
            total_cases += cases
            if passed != cases:
                failures += 1
        except Exception as exc:
            failures += 1
            print(f"ERROR {slug}: {exc}")

    print(f"\n{total_passed}/{total_cases} cases passed")
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
