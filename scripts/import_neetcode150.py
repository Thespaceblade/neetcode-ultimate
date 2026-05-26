#!/usr/bin/env python3
"""Generate a compact NeetCode 150 data file from a cloned README."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "neetcode150.js"

# Authoritative difficulty map for all 150 NeetCode problems.
# Totals: 28 Easy, 101 Medium, 21 Hard. The parser used to default unknown
# slugs to "Medium", which silently corrupted ~120 entries (Trees easies,
# all the Hard problems, etc.). This map covers every slug emitted by the
# import so future regenerations stay correct.
DIFFICULTY = {
    # Arrays & Hashing
    "contains-duplicate": "Easy",
    "valid-anagram": "Easy",
    "two-sum": "Easy",
    "group-anagrams": "Medium",
    "top-k-frequent-elements": "Medium",
    "product-of-array-except-self": "Medium",
    "valid-sudoku": "Medium",
    "encode-and-decode-strings": "Medium",
    "longest-consecutive-sequence": "Medium",
    # Two Pointers
    "valid-palindrome": "Easy",
    "two-sum-ii-input-array-is-sorted": "Medium",
    "3sum": "Medium",
    "container-with-most-water": "Medium",
    "trapping-rain-water": "Hard",
    # Sliding Window
    "best-time-to-buy-and-sell-stock": "Easy",
    "longest-substring-without-repeating-characters": "Medium",
    "longest-repeating-character-replacement": "Medium",
    "permutation-in-string": "Medium",
    "minimum-window-substring": "Hard",
    "sliding-window-maximum": "Hard",
    # Stack
    "valid-parentheses": "Easy",
    "min-stack": "Medium",
    "evaluate-reverse-polish-notation": "Medium",
    "generate-parentheses": "Medium",
    "daily-temperatures": "Medium",
    "car-fleet": "Medium",
    "largest-rectangle-in-histogram": "Hard",
    # Binary Search
    "binary-search": "Easy",
    "search-a-2d-matrix": "Medium",
    "koko-eating-bananas": "Medium",
    "search-in-rotated-sorted-array": "Medium",
    "find-minimum-in-rotated-sorted-array": "Medium",
    "time-based-key-value-store": "Medium",
    "median-of-two-sorted-arrays": "Hard",
    # Linked List
    "reverse-linked-list": "Easy",
    "merge-two-sorted-lists": "Easy",
    "reorder-list": "Medium",
    "remove-nth-node-from-end-of-list": "Medium",
    "copy-list-with-random-pointer": "Medium",
    "add-two-numbers": "Medium",
    "linked-list-cycle": "Easy",
    "find-the-duplicate-number": "Medium",
    "lru-cache": "Medium",
    "merge-k-sorted-lists": "Hard",
    "reverse-nodes-in-k-group": "Hard",
    # Trees
    "invert-binary-tree": "Easy",
    "maximum-depth-of-binary-tree": "Easy",
    "diameter-of-binary-tree": "Easy",
    "balanced-binary-tree": "Easy",
    "same-tree": "Easy",
    "subtree-of-another-tree": "Easy",
    "lowest-common-ancestor-of-a-binary-search-tree": "Medium",
    "binary-tree-level-order-traversal": "Medium",
    "binary-tree-right-side-view": "Medium",
    "count-good-nodes-in-binary-tree": "Medium",
    "validate-binary-search-tree": "Medium",
    "kth-smallest-element-in-a-bst": "Medium",
    "construct-binary-tree-from-preorder-and-inorder-traversal": "Medium",
    "binary-tree-maximum-path-sum": "Hard",
    "serialize-and-deserialize-binary-tree": "Hard",
    # Tries
    "implement-trie-prefix-tree": "Medium",
    "design-add-and-search-words-data-structure": "Medium",
    "word-search-ii": "Hard",
    # Heap / Priority Queue
    "kth-largest-element-in-a-stream": "Easy",
    "last-stone-weight": "Easy",
    "k-closest-points-to-origin": "Medium",
    "kth-largest-element-in-an-array": "Medium",
    "task-scheduler": "Medium",
    "design-twitter": "Medium",
    "find-median-from-data-stream": "Hard",
    # Backtracking
    "subsets": "Medium",
    "combination-sum": "Medium",
    "permutations": "Medium",
    "subsets-ii": "Medium",
    "combination-sum-ii": "Medium",
    "word-search": "Medium",
    "palindrome-partitioning": "Medium",
    "letter-combinations-of-a-phone-number": "Medium",
    "n-queens": "Hard",
    # Graphs
    "number-of-islands": "Medium",
    "clone-graph": "Medium",
    "max-area-of-island": "Medium",
    "pacific-atlantic-water-flow": "Medium",
    "surrounded-regions": "Medium",
    "rotting-oranges": "Medium",
    "walls-and-gates": "Medium",
    "course-schedule": "Medium",
    "course-schedule-ii": "Medium",
    "redundant-connection": "Medium",
    "number-of-connected-components-in-an-undirected-graph": "Medium",
    "graph-valid-tree": "Medium",
    "word-ladder": "Hard",
    # Advanced Graphs
    "reconstruct-itinerary": "Hard",
    "min-cost-to-connect-all-points": "Medium",
    "network-delay-time": "Medium",
    "swim-in-rising-water": "Hard",
    "alien-dictionary": "Hard",
    "cheapest-flights-within-k-stops": "Medium",
    # 1-D Dynamic Programming
    "climbing-stairs": "Easy",
    "min-cost-climbing-stairs": "Easy",
    "house-robber": "Medium",
    "house-robber-ii": "Medium",
    "longest-palindromic-substring": "Medium",
    "palindromic-substrings": "Medium",
    "decode-ways": "Medium",
    "coin-change": "Medium",
    "maximum-product-subarray": "Medium",
    "word-break": "Medium",
    "longest-increasing-subsequence": "Medium",
    "partition-equal-subset-sum": "Medium",
    # 2-D Dynamic Programming
    "unique-paths": "Medium",
    "longest-common-subsequence": "Medium",
    "best-time-to-buy-and-sell-stock-with-cooldown": "Medium",
    "coin-change-ii": "Medium",
    "target-sum": "Medium",
    "interleaving-string": "Medium",
    "longest-increasing-path-in-a-matrix": "Hard",
    "distinct-subsequences": "Hard",
    "edit-distance": "Medium",
    "burst-balloons": "Hard",
    "regular-expression-matching": "Hard",
    # Greedy
    "maximum-subarray": "Medium",
    "jump-game": "Medium",
    "jump-game-ii": "Medium",
    "gas-station": "Medium",
    "hand-of-straights": "Medium",
    "merge-triplets-to-form-target-triplet": "Medium",
    "partition-labels": "Medium",
    "valid-parenthesis-string": "Medium",
    # Intervals
    "insert-interval": "Medium",
    "merge-intervals": "Medium",
    "non-overlapping-intervals": "Medium",
    "meeting-rooms": "Easy",
    "meeting-rooms-ii": "Medium",
    "minimum-interval-to-include-each-query": "Hard",
    # Math & Geometry
    "rotate-image": "Medium",
    "spiral-matrix": "Medium",
    "set-matrix-zeroes": "Medium",
    "happy-number": "Easy",
    "plus-one": "Easy",
    "pow-x-n": "Medium",
    "multiply-strings": "Medium",
    "detect-squares": "Medium",
    # Bit Manipulation
    "single-number": "Easy",
    "number-of-1-bits": "Easy",
    "counting-bits": "Easy",
    "reverse-bits": "Easy",
    "missing-number": "Easy",
    "sum-of-two-integers": "Medium",
    "reverse-integer": "Medium",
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
        if slug not in DIFFICULTY:
            # Hard-fail instead of silently defaulting to "Medium" — that bug
            # previously corrupted ~120 problems in data/neetcode150.js.
            raise ValueError(
                f"Missing LeetCode difficulty for slug {slug!r} (title: {title!r}). "
                "Add it to DIFFICULTY above before re-running the import."
            )
        current["problems"].append({
            "title": title,
            "slug": slug,
            "difficulty": DIFFICULTY[slug],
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
