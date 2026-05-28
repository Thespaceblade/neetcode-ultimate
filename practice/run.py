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

import helpers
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


def _user_class(module, name, fallback):
    return getattr(module, name, fallback)


def _apply_input_transform(arg, transform, module, transformed_args):
    if transform is None:
        return arg
    if isinstance(transform, str):
        kind = transform
        params = {}
    else:
        kind = transform.get("type")
        params = transform

    if kind == "linked_list":
        node_class = _user_class(module, "ListNode", helpers.ListNode)
        return helpers.list_to_linked(arg, node_class)
    if kind == "linked_list_array":
        node_class = _user_class(module, "ListNode", helpers.ListNode)
        return helpers.lists_to_linked_array(arg, node_class)
    if kind == "linked_list_cycle":
        node_class = _user_class(module, "ListNode", helpers.ListNode)
        return helpers.list_to_linked_cycle(arg["values"], arg["pos"], node_class)
    if kind == "binary_tree":
        node_class = _user_class(module, "TreeNode", helpers.TreeNode)
        return helpers.list_to_tree(arg, node_class)
    if kind == "graph_adj":
        node_class = _user_class(module, "Node", helpers.GraphNode)
        return helpers.adj_to_graph(arg, node_class)
    if kind == "random_list":
        node_class = _user_class(module, "Node", helpers.RandomNode)
        return helpers.list_to_random(arg, node_class)
    if kind == "intervals":
        interval_class = _user_class(module, "Interval", helpers.Interval)
        return helpers.lists_to_intervals(arg, interval_class)
    if kind == "tree_node_by_val":
        tree_arg_index = params["tree_arg"]
        tree_root = transformed_args[tree_arg_index]
        return helpers.find_tree_node_by_val(tree_root, arg)
    raise PracticeError(f"Unknown input transform: {transform!r}")


def _apply_output_transform(result, transform):
    if transform is None:
        return result
    if transform == "linked_list":
        return helpers.linked_to_list(result)
    if transform == "binary_tree":
        return helpers.tree_to_list(result)
    if transform == "graph_adj":
        return helpers.graph_to_adj(result)
    if transform == "random_list":
        return helpers.random_to_list(result)
    if transform == "tree_node_val":
        return None if result is None else result.val
    raise PracticeError(f"Unknown output transform: {transform!r}")


def _check_result(check, raw_args, args, result, expected):
    if check == "prefix_exact":
        if not isinstance(result, int):
            return False, f"returned {result!r}"
        ok = result == len(expected) and args[0][:result] == expected
        return ok, f"returned {result}, prefix {args[0][:result]}"
    if check == "prefix_multiset":
        if not isinstance(result, int):
            return False, f"returned {result!r}"
        ok = result == len(expected) and sorted(args[0][:result]) == sorted(expected)
        return ok, f"returned {result}, prefix {args[0][:result]}"
    if check == "in_place":
        return raw_args[0] == expected, f"mutated {raw_args[0]!r}"
    if check == "linked_list_arg":
        actual = helpers.linked_to_list(args[0])
        return actual == expected, f"mutated {actual!r}"
    if check == "unordered":
        actual = list(result) if result is not None else []
        return sorted(actual) == sorted(expected), f"returned {result!r}"
    if check == "unordered_outer":
        actual = [list(item) for item in (result or [])]
        return sorted(actual) == sorted(expected), f"returned {result!r}"
    if check == "unordered_lists":
        actual = sorted(sorted(item) for item in (result or []))
        wanted = sorted(sorted(item) for item in (expected or []))
        return actual == wanted, f"returned {result!r}"
    if check == "unordered_boards":
        actual = sorted(tuple(board) for board in (result or []))
        wanted = sorted(tuple(board) for board in (expected or []))
        return actual == wanted, f"returned {result!r}"
    if check == "float_close":
        return abs(result - expected) <= 1e-5, f"returned {result!r}"
    if check == "one_of":
        return result in expected, f"returned {result!r}"
    if check == "course_order":
        if expected == []:
            return result == [], f"returned {result!r}"
        num_courses, prerequisites = raw_args
        if not isinstance(result, list) or len(result) != num_courses or sorted(result) != list(range(num_courses)):
            return False, f"returned {result!r}"
        position = {course: i for i, course in enumerate(result)}
        ok = all(position[before] < position[after] for after, before in prerequisites)
        return ok, f"returned {result!r}"
    if check == "alien_dictionary":
        words = raw_args[0]
        if expected == "":
            return result == "", f"returned {result!r}"
        if not isinstance(result, str) or len(set(result)) != len(result):
            return False, f"returned {result!r}"
        order = {char: i for i, char in enumerate(result)}
        chars = set("".join(words))
        if not chars.issubset(order):
            return False, f"returned {result!r}"
        for first, second in zip(words, words[1:]):
            limit = min(len(first), len(second))
            for i in range(limit):
                if first[i] != second[i]:
                    if order[first[i]] > order[second[i]]:
                        return False, f"returned {result!r}"
                    break
            else:
                if len(first) > len(second):
                    return False, f"returned {result!r}"
        return True, f"returned {result!r}"
    return result == expected, f"returned {result!r}"


def run_solution_method(slug: str, config: dict) -> tuple[int, int]:
    module = load_module(slug)
    if not hasattr(module, "Solution"):
        raise PracticeError(f"{slug}.py must define class Solution")

    solution = module.Solution()
    method_names = config.get("methods") or [config["method"]]
    method_name = next((name for name in method_names if hasattr(solution, name)), None)
    if method_name is None:
        raise PracticeError(f"class Solution must define one of: {', '.join(method_names)}")

    method = getattr(solution, method_name)
    input_transforms = config.get("input_transforms")
    output_transform = config.get("output_transform")
    check = config.get("check", "equals")

    passed = 0
    cases = config["cases"]
    for index, case in enumerate(cases, start=1):
        raw_args = copy.deepcopy(case["args"])
        expected = copy.deepcopy(case["expected"])
        try:
            if input_transforms:
                transformed_args: list = []
                for i, arg in enumerate(raw_args):
                    transform = input_transforms[i] if i < len(input_transforms) else None
                    transformed_args.append(_apply_input_transform(arg, transform, module, transformed_args))
                args = transformed_args
            else:
                args = raw_args
            result = method(*args)
            if output_transform:
                result = _apply_output_transform(result, output_transform)
        except Exception as exc:
            print(f"ERROR {slug} case {index}: {type(exc).__name__}: {exc}")
            continue

        ok, detail = _check_result(check, raw_args, args, result, expected)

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


def run_encode_decode(slug: str, config: dict) -> tuple[int, int]:
    module = load_module(slug)
    if not hasattr(module, "Solution"):
        raise PracticeError(f"{slug}.py must define class Solution")

    solution = module.Solution()
    if not hasattr(solution, "encode") or not hasattr(solution, "decode"):
        raise PracticeError(f"{slug}.py Solution must define encode and decode methods")

    passed = 0
    cases = config["cases"]
    for index, case in enumerate(cases, start=1):
        strs = copy.deepcopy(case["args"][0])
        try:
            encoded = solution.encode(copy.deepcopy(strs))
            decoded = solution.decode(encoded)
        except Exception as exc:
            print(f"ERROR {slug} case {index}: {type(exc).__name__}: {exc}")
            continue

        if decoded == strs:
            passed += 1
            print(f"PASS {slug} case {index}")
        else:
            print(f"FAIL {slug} case {index}")
            print(f"  args:     {strs!r}")
            print(f"  encoded:  {encoded!r}")
            print(f"  decoded:  {decoded!r}")

    return passed, len(cases)


def run_codec(slug: str, config: dict) -> tuple[int, int]:
    module = load_module(slug)
    class_name = config.get("class_name", "Codec")
    if not hasattr(module, class_name):
        raise PracticeError(f"{slug}.py must define class {class_name}")

    node_class = _user_class(module, "TreeNode", helpers.TreeNode)
    codec = getattr(module, class_name)()
    passed = 0
    cases = config["cases"]
    for index, case in enumerate(cases, start=1):
        root = helpers.list_to_tree(copy.deepcopy(case["args"][0]), node_class)
        expected = copy.deepcopy(case["expected"])
        try:
            data = codec.serialize(root)
            result = codec.deserialize(data)
            actual = helpers.tree_to_list(result)
        except Exception as exc:
            print(f"ERROR {slug} case {index}: {type(exc).__name__}: {exc}")
            continue

        if actual == expected:
            passed += 1
            print(f"PASS {slug} case {index}")
        else:
            print(f"FAIL {slug} case {index}")
            print(f"  args:     {case['args']!r}")
            print(f"  expected: {expected!r}")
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
    if config["kind"] == "encode_decode":
        return run_encode_decode(slug, config)
    if config["kind"] == "codec":
        return run_codec(slug, config)
    raise PracticeError(f"Unknown test kind for {slug}: {config['kind']}")


def main(argv: list[str]) -> int:
    if len(argv) not in (2, 3):
        print("Usage: python3 practice/run.py <problem-slug|all> [run|submit]")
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
