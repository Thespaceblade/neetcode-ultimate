#!/usr/bin/env python3
"""Generate a compact NeetCode 150 data file from a cloned README."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "neetcode150.js"

DIFFICULTY = {
    "contains-duplicate": "Easy",
    "valid-anagram": "Easy",
    "two-sum": "Easy",
    "group-anagrams": "Medium",
    "top-k-frequent-elements": "Medium",
    "product-of-array-except-self": "Medium",
    "valid-sudoku": "Medium",
    "encode-and-decode-strings": "Medium",
    "longest-consecutive-sequence": "Medium",
    "valid-palindrome": "Easy",
    "two-sum-ii-input-array-is-sorted": "Medium",
    "3sum": "Medium",
    "container-with-most-water": "Medium",
    "trapping-rain-water": "Hard",
    "valid-parentheses": "Easy",
    "min-stack": "Medium",
    "binary-search": "Easy",
    "search-a-2d-matrix": "Medium",
    "reverse-linked-list": "Easy",
    "merge-two-sorted-lists": "Easy",
    "kth-largest-element-in-an-array": "Medium",
    "last-stone-weight": "Easy",
    "climbing-stairs": "Easy",
    "house-robber": "Medium",
    "number-of-islands": "Medium",
    "clone-graph": "Medium",
    "course-schedule": "Medium",
    "meeting-rooms": "Easy",
    "number-of-1-bits": "Easy",
    "counting-bits": "Easy",
}

TOPIC_POSITIONS = {
    "Arrays & Hashing": [420, 72],
    "Two Pointers": [230, 190],
    "Two Pointer": [230, 190],
    "Stack": [610, 190],
    "Binary Search": [230, 318],
    "Sliding Window": [420, 318],
    "Linked List": [610, 318],
    "Tree": [420, 456],
    "Trees": [420, 456],
    "Tries": [230, 590],
    "Heap / Priority Queue": [330, 726],
    "Backtracking": [610, 590],
    "Graphs": [520, 726],
    "1-D Dynamic Programming": [780, 726],
    "Intervals": [220, 862],
    "Greedy": [420, 862],
    "Advanced Graphs": [610, 862],
    "2-D Dynamic Programming": [840, 862],
    "Bit Manipulation": [1040, 862],
    "Math & Geometry": [840, 1010],
}

TOPIC_ALIASES = {
    "Two Pointer": "Two Pointers",
    "LinkedList": "Linked List",
    "Lined List": "Linked List",
    "Tree": "Trees",
    "Heap or PriorityQueue": "Heap / Priority Queue",
    "Heap / PriorityQueue": "Heap / Priority Queue",
    "Trie": "Tries",
}

TOPIC_LABELS = {
    "1-D Dynamic Programming": "1-D DP",
    "2-D Dynamic Programming": "2-D DP",
}

EDGES = [
    ["Arrays & Hashing", "Two Pointers"],
    ["Arrays & Hashing", "Stack"],
    ["Two Pointers", "Binary Search"],
    ["Two Pointers", "Sliding Window"],
    ["Two Pointers", "Linked List"],
    ["Binary Search", "Trees"],
    ["Sliding Window", "Trees"],
    ["Linked List", "Trees"],
    ["Trees", "Tries"],
    ["Trees", "Backtracking"],
    ["Tries", "Heap / Priority Queue"],
    ["Backtracking", "Graphs"],
    ["Backtracking", "1-D Dynamic Programming"],
    ["Heap / Priority Queue", "Intervals"],
    ["Heap / Priority Queue", "Greedy"],
    ["Heap / Priority Queue", "Advanced Graphs"],
    ["Graphs", "2-D Dynamic Programming"],
    ["2-D Dynamic Programming", "Math & Geometry"],
    ["1-D Dynamic Programming", "Bit Manipulation"],
]


def slugify(title: str) -> str:
    text = title.lower().replace("&", "and")
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")


def canonical_topic(title: str) -> str:
    return TOPIC_ALIASES.get(title, title)


def parse_readme(path: Path) -> list[dict]:
    topics: list[dict] = []
    current: dict | None = None

    for raw_line in path.read_text(encoding="utf8").splitlines():
        heading = re.match(r"^##\s+\d+\.\s+(.+?)(?:\s+\[Resources\].*)?$", raw_line)
        if heading:
            title = canonical_topic(heading.group(1).strip())
            if title == "Misc-DSA (Not from Neetcode)":
                current = None
                continue
            current = {
                "title": title,
                "label": TOPIC_LABELS.get(title, title),
                "position": TOPIC_POSITIONS.get(title, [420, 72 + 120 * len(topics)]),
                "problems": [],
            }
            topics.append(current)
            continue

        if current is None:
            continue

        item = re.match(r"^\d+\.\s+(.+?)(?:\s+\[Solution\].*)?$", raw_line.strip())
        if not item:
            continue

        title = re.sub(r"\s+", " ", item.group(1)).strip()
        if not title or title.startswith("["):
            continue

        slug = slugify(title)
        current["problems"].append({
            "title": title,
            "slug": slug,
            "difficulty": DIFFICULTY.get(slug, "Medium"),
            "url": f"https://leetcode.com/problems/{slug}/",
        })

    return topics


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print("Usage: scripts/import_neetcode150.py /path/to/NeetCode-150/README.md")
        return 2

    readme = Path(argv[1]).expanduser().resolve()
    topics = parse_readme(readme)
    payload = {
        "title": "NeetCode 150",
        "counts": {"easy": 28, "medium": 101, "hard": 21},
        "edges": EDGES,
        "topics": topics,
    }

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(
        "window.NEETCODE_150 = "
        + json.dumps(payload, indent=2)
        + ";\n",
        encoding="utf8",
    )
    print(f"Wrote {OUT} with {sum(len(topic['problems']) for topic in topics)} problems")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
