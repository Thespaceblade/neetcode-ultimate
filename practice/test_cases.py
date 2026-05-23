"""Local test cases for the DSA course practice runner."""

TESTS = {
    "remove-duplicates-from-sorted-array": {
        "kind": "solution_method",
        "method": "removeDuplicates",
        "check": "prefix_exact",
        "cases": [
            {"args": [[1, 1, 2]], "expected": [1, 2]},
            {"args": [[0, 0, 1, 1, 1, 2, 2, 3, 3, 4]], "expected": [0, 1, 2, 3, 4]},
            {"args": [[1]], "expected": [1]},
        ],
    },
    "remove-element": {
        "kind": "solution_method",
        "method": "removeElement",
        "check": "prefix_multiset",
        "cases": [
            {"args": [[3, 2, 2, 3], 3], "expected": [2, 2]},
            {"args": [[0, 1, 2, 2, 3, 0, 4, 2], 2], "expected": [0, 1, 3, 0, 4]},
            {"args": [[1, 1, 1], 1], "expected": []},
            {"args": [[4, 5], 3], "expected": [4, 5]},
        ],
    },
    "shuffle-the-array": {
        "kind": "solution_method",
        "method": "shuffle",
        "cases": [
            {"args": [[2, 5, 1, 3, 4, 7], 3], "expected": [2, 3, 5, 4, 1, 7]},
            {"args": [[1, 2, 3, 4, 4, 3, 2, 1], 4], "expected": [1, 4, 2, 3, 3, 2, 4, 1]},
        ],
    },
    "concatenation-of-array": {
        "kind": "solution_method",
        "method": "getConcatenation",
        "cases": [
            {"args": [[1, 2, 1]], "expected": [1, 2, 1, 1, 2, 1]},
            {"args": [[1, 3, 2, 1]], "expected": [1, 3, 2, 1, 1, 3, 2, 1]},
        ],
    },
    "baseball-game": {
        "kind": "solution_method",
        "method": "calPoints",
        "cases": [
            {"args": [["5", "2", "C", "D", "+"]], "expected": 30},
            {"args": [["5", "-2", "4", "C", "D", "9", "+", "+"]], "expected": 27},
            {"args": [["1", "C"]], "expected": 0},
        ],
    },
    "valid-parentheses": {
        "kind": "solution_method",
        "method": "isValid",
        "cases": [
            {"args": ["()"], "expected": True},
            {"args": ["()[]{}"], "expected": True},
            {"args": ["(]"], "expected": False},
            {"args": ["([)]"], "expected": False},
            {"args": ["{[]}"], "expected": True},
            {"args": ["]"], "expected": False},
        ],
    },
    "min-stack": {
        "kind": "class_ops",
        "class_name": "MinStack",
        "cases": [
            {
                "ops": ["MinStack", "push", "push", "push", "getMin", "pop", "top", "getMin"],
                "args": [[], [-2], [0], [-3], [], [], [], []],
                "expected": [None, None, None, None, -3, None, 0, -2],
            },
            {
                "ops": ["MinStack", "push", "push", "getMin", "top", "pop", "getMin"],
                "args": [[], [2], [1], [], [], [], []],
                "expected": [None, None, None, 1, 1, None, 2],
            },
        ],
    },
}
