#!/usr/bin/env python3
"""Generate browser metadata and missing stubs for NeetCode 150 support."""

from __future__ import annotations

import json
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "practice"))

from neetcode150_specs import NEETCODE150_TESTS, starter_templates


NEETCODE_DATA = ROOT / "data" / "neetcode150.js"
OUT_JS = ROOT / "data" / "neetcode150_specs.js"
PY_DIR = ROOT / "practice" / "leetcode"
JAVA_DIR = ROOT / "practice" / "java"


TOPIC_TARGETS = {
    "Arrays & Hashing": "Track membership, counts, or signatures with hash-based structures so each item is processed a small number of times.",
    "Two Pointers": "Keep two indices moving toward a valid answer while preserving the ordering constraint.",
    "Sliding Window": "Maintain a valid window and update the answer as the left and right boundaries move.",
    "Stack": "Use a stack to preserve pending values whose answer depends on a future value or closing token.",
    "Binary Search": "Exploit sorted order or a monotonic condition to cut the search space in half.",
    "Linked List": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases.",
    "Trees": "Use recursion or level-order traversal to combine local node work with child results.",
    "Tries": "Store strings by shared prefixes so searches branch by character instead of scanning every word.",
    "Heap / Priority Queue": "Use a heap when the next smallest, largest, or most urgent item must be selected repeatedly.",
    "Backtracking": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one.",
    "Graphs": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints.",
    "Advanced Graphs": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant.",
    "1-D Dynamic Programming": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing.",
    "2-D Dynamic Programming": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order.",
    "Greedy": "Choose the locally optimal step that preserves the possibility of a global optimum.",
    "Intervals": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order.",
    "Math & Geometry": "Use the numeric or matrix structure directly instead of simulating unnecessary states.",
    "Bit Manipulation": "Use bit operations to inspect, toggle, combine, or count binary representations efficiently.",
}


def load_neetcode():
    text = NEETCODE_DATA.read_text(encoding="utf8")
    return json.loads(text[text.index("{") :].rstrip(";\n"))


def format_value(value):
    return json.dumps(value, separators=(",", ":")).replace("null", "None")


def format_args(args):
    if isinstance(args, list):
        return ", ".join(format_value(arg) for arg in args)
    return format_value(args)


def example_rows(config):
    rows = []
    for case in config.get("cases", [])[:2]:
        if config["kind"] == "class_ops":
            input_text = f"ops = {format_value(case['ops'])}, args = {format_value(case['args'])}"
            output_text = format_value(case["expected"])
        elif config["kind"] == "encode_decode":
            input_text = f"strs = {format_args(case['args'])}"
            output_text = "decodes back to the original list"
        elif config["kind"] == "codec":
            input_text = f"root = {format_args(case['args'])}"
            output_text = format_value(case["expected"])
        else:
            input_text = format_args(case["args"])
            output_text = format_value(case["expected"])
        rows.append({"input": input_text, "output": output_text})
    return rows or [{"input": "Use the starter signature.", "output": "Return the requested result."}]


def details_for_problem(problem, topic):
    slug = problem["slug"]
    title = problem["title"]
    config = NEETCODE150_TESTS[slug]
    topic_title = topic["title"]
    target = TOPIC_TARGETS.get(topic_title, "Choose the data structure suggested by the topic and keep the implementation focused on the required output.")
    return {
        "title": title,
        "difficulty": problem["difficulty"],
        "topics": [topic_title],
        "prompt": f"Implement {title}. Match the starter signature and return the value required by the local examples.",
        "examples": example_rows(config),
        "constraints": [
            "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
            "The bundled tests include public-style examples plus edge cases for the local runner.",
        ],
        "target": target,
        "solutionTitle": f"{topic_title} approach",
        "explanation": f"{target} Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
        "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
        "hints": [
            "First write the direct version and name the repeated work.",
            f"Use the {topic_title} pattern to avoid that repeated work.",
            "Check the smallest edge case before handling the main example.",
        ],
        "caseLabel": "input =",
        "sampleCase": format_args(config.get("cases", [{"args": []}])[0]["args"]),
    }


def build_details(neetcode):
    details = {}
    for topic in neetcode["topics"]:
        for problem in topic["problems"]:
            if problem["slug"] in NEETCODE150_TESTS:
                details[problem["slug"]] = details_for_problem(problem, topic)
    return details


def write_js(neetcode):
    slugs = [problem["slug"] for topic in neetcode["topics"] for problem in topic["problems"]]
    payload = {
        "details": build_details(neetcode),
        "starterTemplates": starter_templates(slugs),
    }
    OUT_JS.write_text(
        "window.NEETCODE_150_SPECS = "
        + json.dumps(payload, indent=2, sort_keys=True)
        + ";\n",
        encoding="utf8",
    )


def write_missing_stubs(neetcode):
    slugs = [problem["slug"] for topic in neetcode["topics"] for problem in topic["problems"]]
    starters = starter_templates(slugs)
    PY_DIR.mkdir(parents=True, exist_ok=True)
    JAVA_DIR.mkdir(parents=True, exist_ok=True)

    for slug in slugs:
        py_path = PY_DIR / f"{slug}.py"
        if not py_path.exists():
            py_path.write_text(starters["python"][slug], encoding="utf8")

        java_path = JAVA_DIR / f"{slug}.java"
        java_contents = java_file_contents(starters["java"][slug])
        existing_java = java_path.read_text(encoding="utf8") if java_path.exists() else ""
        java_is_default_placeholder = 'UnsupportedOperationException("Not implemented")' in existing_java
        java_is_broken_same_tree = (
            slug == "same-tree"
            and java_path.exists()
            and (
                "public boolean \n" in existing_java
                or existing_java.startswith("import java.util.*;")
            )
        )
        if not java_path.exists() or java_is_default_placeholder or java_is_broken_same_tree:
            java_path.write_text(java_contents, encoding="utf8")


def java_file_contents(starter: str) -> str:
    needs_util_import = any(
        token in starter
        for token in (
            "List<",
            "ArrayList",
            "Map<",
            "Set<",
            "Queue<",
            "Deque<",
            "PriorityQueue",
            "Collections",
            "Arrays",
        )
    )
    return ("import java.util.*;\n\n" if needs_util_import else "") + starter


def main() -> int:
    neetcode = load_neetcode()
    write_js(neetcode)
    write_missing_stubs(neetcode)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
