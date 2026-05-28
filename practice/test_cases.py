"""Local test cases for the DSA course practice runner.

Each entry covers the official LeetCode public examples (Example 1 / 2 / 3)
for the corresponding problem in the course. The runner in ``run.py`` reads
this dict and dispatches on ``kind``:

- ``solution_method``: instantiate ``Solution`` and call the requested method.
  Supports optional ``input_transforms`` / ``output_transform`` (linked list,
  binary tree, graph) and ``check`` overrides (``equals``, ``prefix_exact``,
  ``prefix_multiset``, ``in_place``, ``unordered``, ``unordered_outer``,
  ``unordered_lists``).
- ``class_ops``: replay a sequence of ``(op, args)`` against the requested
  class and compare the per-op return values.
- ``encode_decode``: call ``Solution.encode`` then ``Solution.decode`` and
  verify the roundtrip equals the original ``args[0]`` list of strings.

The optional ``java_arg_types`` list lets ``run_java.py`` override the
inferred Java argument type for individual positional args (e.g. emit
``char[][]`` for what Python stores as ``list[list[str]]``).
"""

TESTS = {
    # ------------------------------------------------------------------
    # 02 ARRAYS
    # ------------------------------------------------------------------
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

    # ------------------------------------------------------------------
    # 03 LINKED LISTS / QUEUES
    # ------------------------------------------------------------------
    "reverse-linked-list": {
        "kind": "solution_method",
        "method": "reverseList",
        "input_transforms": ["linked_list"],
        "output_transform": "linked_list",
        "cases": [
            {"args": [[1, 2, 3, 4, 5]], "expected": [5, 4, 3, 2, 1]},
            {"args": [[1, 2]], "expected": [2, 1]},
            {"args": [[]], "expected": []},
        ],
    },
    "merge-two-sorted-lists": {
        "kind": "solution_method",
        "method": "mergeTwoLists",
        "input_transforms": ["linked_list", "linked_list"],
        "output_transform": "linked_list",
        "cases": [
            {"args": [[1, 2, 4], [1, 3, 4]], "expected": [1, 1, 2, 3, 4, 4]},
            {"args": [[], []], "expected": []},
            {"args": [[], [0]], "expected": [0]},
        ],
    },
    "design-linked-list": {
        "kind": "class_ops",
        "class_name": "MyLinkedList",
        "cases": [
            {
                "ops": [
                    "MyLinkedList", "addAtHead", "addAtTail", "addAtIndex",
                    "get", "deleteAtIndex", "get",
                ],
                "args": [[], [1], [3], [1, 2], [1], [1], [1]],
                "expected": [None, None, None, None, 2, None, 3],
            },
        ],
    },
    "design-browser-history": {
        "kind": "class_ops",
        "class_name": "BrowserHistory",
        "cases": [
            {
                "ops": [
                    "BrowserHistory", "visit", "visit", "visit", "back", "back",
                    "forward", "visit", "forward", "back", "back",
                ],
                "args": [
                    ["leetcode.com"], ["google.com"], ["facebook.com"], ["youtube.com"],
                    [1], [1], [1], ["linkedin.com"], [2], [2], [7],
                ],
                "expected": [
                    None, None, None, None, "facebook.com", "google.com",
                    "facebook.com", None, "linkedin.com", "google.com", "leetcode.com",
                ],
            },
        ],
    },
    "number-of-students-unable-to-eat-lunch": {
        "kind": "solution_method",
        "method": "countStudents",
        "cases": [
            {"args": [[1, 1, 0, 0], [0, 1, 0, 1]], "expected": 0},
            {"args": [[1, 1, 1, 0, 0, 1], [1, 0, 0, 0, 1, 1]], "expected": 3},
        ],
    },
    "implement-stack-using-queues": {
        "kind": "class_ops",
        "class_name": "MyStack",
        "cases": [
            {
                "ops": ["MyStack", "push", "push", "top", "pop", "empty"],
                "args": [[], [1], [2], [], [], []],
                "expected": [None, None, None, 2, 2, False],
            },
        ],
    },

    # ------------------------------------------------------------------
    # 04 RECURSION
    # ------------------------------------------------------------------
    "fibonacci-number": {
        "kind": "solution_method",
        "method": "fib",
        "cases": [
            {"args": [2], "expected": 1},
            {"args": [3], "expected": 2},
            {"args": [4], "expected": 3},
        ],
    },
    "climbing-stairs": {
        "kind": "solution_method",
        "method": "climbStairs",
        "cases": [
            {"args": [2], "expected": 2},
            {"args": [3], "expected": 3},
        ],
    },

    # ------------------------------------------------------------------
    # 05 SORTING
    # ------------------------------------------------------------------
    "sort-an-array": {
        "kind": "solution_method",
        "method": "sortArray",
        "cases": [
            {"args": [[5, 2, 3, 1]], "expected": [1, 2, 3, 5]},
            {"args": [[5, 1, 1, 2, 0, 0]], "expected": [0, 0, 1, 1, 2, 5]},
        ],
    },
    "merge-k-sorted-lists": {
        "kind": "solution_method",
        "method": "mergeKLists",
        "input_transforms": ["linked_list_array"],
        "output_transform": "linked_list",
        "cases": [
            {"args": [[[1, 4, 5], [1, 3, 4], [2, 6]]], "expected": [1, 1, 2, 3, 4, 4, 5, 6]},
            {"args": [[]], "expected": []},
            {"args": [[[]]], "expected": []},
        ],
    },
    "kth-largest-element-in-an-array": {
        "kind": "solution_method",
        "method": "findKthLargest",
        "cases": [
            {"args": [[3, 2, 1, 5, 6, 4], 2], "expected": 5},
            {"args": [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], "expected": 4},
        ],
    },
    "sort-colors": {
        "kind": "solution_method",
        "method": "sortColors",
        "check": "in_place",
        "cases": [
            {"args": [[2, 0, 2, 1, 1, 0]], "expected": [0, 0, 1, 1, 2, 2]},
            {"args": [[2, 0, 1]], "expected": [0, 1, 2]},
        ],
    },

    # ------------------------------------------------------------------
    # 06 BINARY SEARCH
    # ------------------------------------------------------------------
    "binary-search": {
        "kind": "solution_method",
        "method": "search",
        "cases": [
            {"args": [[-1, 0, 3, 5, 9, 12], 9], "expected": 4},
            {"args": [[-1, 0, 3, 5, 9, 12], 2], "expected": -1},
        ],
    },
    "search-a-2d-matrix": {
        "kind": "solution_method",
        "method": "searchMatrix",
        "cases": [
            {"args": [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3], "expected": True},
            {"args": [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13], "expected": False},
        ],
    },

    # ------------------------------------------------------------------
    # 07 TREES
    # ------------------------------------------------------------------
    "search-in-a-binary-search-tree": {
        "kind": "solution_method",
        "method": "searchBST",
        "input_transforms": ["binary_tree", None],
        "output_transform": "binary_tree",
        "cases": [
            {"args": [[4, 2, 7, 1, 3], 2], "expected": [2, 1, 3]},
            {"args": [[4, 2, 7, 1, 3], 5], "expected": []},
        ],
    },
    "lowest-common-ancestor-of-a-binary-search-tree": {
        "kind": "solution_method",
        "method": "lowestCommonAncestor",
        "input_transforms": [
            "binary_tree",
            {"type": "tree_node_by_val", "tree_arg": 0},
            {"type": "tree_node_by_val", "tree_arg": 0},
        ],
        "output_transform": "tree_node_val",
        "cases": [
            {"args": [[6, 2, 8, 0, 4, 7, 9, None, None, 3, 5], 2, 8], "expected": 6},
            {"args": [[6, 2, 8, 0, 4, 7, 9, None, None, 3, 5], 2, 4], "expected": 2},
            {"args": [[2, 1], 2, 1], "expected": 2},
        ],
    },
    "insert-into-a-binary-search-tree": {
        "kind": "solution_method",
        "method": "insertIntoBST",
        "input_transforms": ["binary_tree", None],
        "output_transform": "binary_tree",
        "cases": [
            # Multiple valid BSTs exist; these match the canonical greedy-insert
            # results LeetCode shows in the example solutions.
            {"args": [[4, 2, 7, 1, 3], 5], "expected": [4, 2, 7, 1, 3, 5]},
            {
                "args": [[40, 20, 60, 10, 30, 50, 70], 25],
                "expected": [40, 20, 60, 10, 30, 50, 70, None, None, 25],
            },
        ],
    },
    "delete-node-in-a-bst": {
        "kind": "solution_method",
        "method": "deleteNode",
        "input_transforms": ["binary_tree", None],
        "output_transform": "binary_tree",
        "cases": [
            # Multiple valid BSTs exist; these match the LeetCode example output
            # for an implementation that replaces with the in-order successor.
            {
                "args": [[5, 3, 6, 2, 4, None, 7], 3],
                "expected": [5, 4, 6, 2, None, None, 7],
            },
            {
                "args": [[5, 3, 6, 2, 4, None, 7], 0],
                "expected": [5, 3, 6, 2, 4, None, 7],
            },
        ],
    },
    "binary-tree-inorder-traversal": {
        "kind": "solution_method",
        "method": "inorderTraversal",
        "input_transforms": ["binary_tree"],
        "cases": [
            {"args": [[1, None, 2, 3]], "expected": [1, 3, 2]},
            {"args": [[]], "expected": []},
            {"args": [[1]], "expected": [1]},
        ],
    },
    "kth-smallest-element-in-a-bst": {
        "kind": "solution_method",
        "method": "kthSmallest",
        "input_transforms": ["binary_tree", None],
        "cases": [
            {"args": [[3, 1, 4, None, 2], 1], "expected": 1},
            {"args": [[5, 3, 6, 2, 4, None, None, 1], 3], "expected": 3},
        ],
    },
    "construct-binary-tree-from-preorder-and-inorder-traversal": {
        "kind": "solution_method",
        "method": "buildTree",
        "output_transform": "binary_tree",
        "cases": [
            {
                "args": [[3, 9, 20, 15, 7], [9, 3, 15, 20, 7]],
                "expected": [3, 9, 20, None, None, 15, 7],
            },
            {"args": [[-1], [-1]], "expected": [-1]},
        ],
    },
    "binary-tree-level-order-traversal": {
        "kind": "solution_method",
        "method": "levelOrder",
        "input_transforms": ["binary_tree"],
        "cases": [
            {"args": [[3, 9, 20, None, None, 15, 7]], "expected": [[3], [9, 20], [15, 7]]},
            {"args": [[1]], "expected": [[1]]},
            {"args": [[]], "expected": []},
        ],
    },
    "binary-tree-right-side-view": {
        "kind": "solution_method",
        "method": "rightSideView",
        "input_transforms": ["binary_tree"],
        "cases": [
            {"args": [[1, 2, 3, None, 5, None, 4]], "expected": [1, 3, 4]},
            {"args": [[1, None, 3]], "expected": [1, 3]},
            {"args": [[]], "expected": []},
        ],
    },

    # ------------------------------------------------------------------
    # 08 BACKTRACKING
    # ------------------------------------------------------------------
    "path-sum": {
        "kind": "solution_method",
        "method": "hasPathSum",
        "input_transforms": ["binary_tree", None],
        "cases": [
            {
                "args": [[5, 4, 8, 11, None, 13, 4, 7, 2, None, None, None, 1], 22],
                "expected": True,
            },
            {"args": [[1, 2, 3], 5], "expected": False},
            {"args": [[], 0], "expected": False},
        ],
    },
    "subsets": {
        "kind": "solution_method",
        "method": "subsets",
        "check": "unordered_lists",
        "cases": [
            {
                "args": [[1, 2, 3]],
                "expected": [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]],
            },
            {"args": [[0]], "expected": [[], [0]]},
        ],
    },
    "combination-sum": {
        "kind": "solution_method",
        "method": "combinationSum",
        "check": "unordered_lists",
        "cases": [
            {"args": [[2, 3, 6, 7], 7], "expected": [[2, 2, 3], [7]]},
            {"args": [[2, 3, 5], 8], "expected": [[2, 2, 2, 2], [2, 3, 3], [3, 5]]},
            {"args": [[2], 1], "expected": []},
        ],
    },

    # ------------------------------------------------------------------
    # 09 HEAP / PRIORITY QUEUE
    # ------------------------------------------------------------------
    "kth-largest-element-in-a-stream": {
        "kind": "class_ops",
        "class_name": "KthLargest",
        "cases": [
            {
                "ops": ["KthLargest", "add", "add", "add", "add", "add"],
                "args": [[3, [4, 5, 8, 2]], [3], [5], [10], [9], [4]],
                "expected": [None, 4, 5, 5, 8, 8],
            },
        ],
    },
    "last-stone-weight": {
        "kind": "solution_method",
        "method": "lastStoneWeight",
        "cases": [
            {"args": [[2, 7, 4, 1, 8, 1]], "expected": 1},
            {"args": [[1]], "expected": 1},
        ],
    },
    "k-closest-points-to-origin": {
        "kind": "solution_method",
        "method": "kClosest",
        "check": "unordered_outer",
        "cases": [
            {"args": [[[1, 3], [-2, 2]], 1], "expected": [[-2, 2]]},
            {"args": [[[3, 3], [5, -1], [-2, 4]], 2], "expected": [[3, 3], [-2, 4]]},
        ],
    },

    # ------------------------------------------------------------------
    # 10 HASHING
    # ------------------------------------------------------------------
    "contains-duplicate": {
        "kind": "solution_method",
        "method": "containsDuplicate",
        "methods": ["hasDuplicate", "containsDuplicate"],
        "cases": [
            {"args": [[1, 2, 3, 3]], "expected": True},
            {"args": [[1, 2, 3, 4]], "expected": False},
            {"args": [[]], "expected": False},
            {"args": [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], "expected": True},
        ],
    },
    "two-sum": {
        "kind": "solution_method",
        "method": "twoSum",
        "check": "unordered",
        "cases": [
            {"args": [[2, 7, 11, 15], 9], "expected": [0, 1]},
            {"args": [[3, 2, 4], 6], "expected": [1, 2]},
            {"args": [[3, 3], 6], "expected": [0, 1]},
        ],
    },
    "lru-cache": {
        "kind": "class_ops",
        "class_name": "LRUCache",
        "cases": [
            {
                "ops": [
                    "LRUCache", "put", "put", "get", "put", "get",
                    "put", "get", "get", "get",
                ],
                "args": [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]],
                "expected": [None, None, None, 1, None, -1, None, -1, 3, 4],
            },
        ],
    },
    "design-hashset": {
        "kind": "class_ops",
        "class_name": "MyHashSet",
        "cases": [
            {
                "ops": [
                    "MyHashSet", "add", "add", "contains", "contains",
                    "add", "contains", "remove", "contains",
                ],
                "args": [[], [1], [2], [1], [3], [2], [2], [2], [2]],
                "expected": [None, None, None, True, False, None, True, None, False],
            },
        ],
    },
    "design-hashmap": {
        "kind": "class_ops",
        "class_name": "MyHashMap",
        "cases": [
            {
                "ops": [
                    "MyHashMap", "put", "put", "get", "get", "put",
                    "get", "remove", "get",
                ],
                "args": [[], [1, 1], [2, 2], [1], [3], [2, 1], [2], [2], [2]],
                "expected": [None, None, None, 1, -1, None, 1, None, -1],
            },
        ],
    },

    # ------------------------------------------------------------------
    # 11 GRAPHS
    # ------------------------------------------------------------------
    "number-of-islands": {
        "kind": "solution_method",
        "method": "numIslands",
        "java_arg_types": ["char[][]"],
        "cases": [
            {
                "args": [[
                    ["1", "1", "1", "1", "0"],
                    ["1", "1", "0", "1", "0"],
                    ["1", "1", "0", "0", "0"],
                    ["0", "0", "0", "0", "0"],
                ]],
                "expected": 1,
            },
            {
                "args": [[
                    ["1", "1", "0", "0", "0"],
                    ["1", "1", "0", "0", "0"],
                    ["0", "0", "1", "0", "0"],
                    ["0", "0", "0", "1", "1"],
                ]],
                "expected": 3,
            },
        ],
    },
    "max-area-of-island": {
        "kind": "solution_method",
        "method": "maxAreaOfIsland",
        "cases": [
            {
                "args": [[
                    [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
                    [0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
                    [0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0],
                    [0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
                ]],
                "expected": 6,
            },
            {"args": [[[0, 0, 0, 0, 0, 0, 0, 0]]], "expected": 0},
        ],
    },
    "shortest-path-in-binary-matrix": {
        "kind": "solution_method",
        "method": "shortestPathBinaryMatrix",
        "cases": [
            {"args": [[[0, 1], [1, 0]]], "expected": 2},
            {"args": [[[0, 0, 0], [1, 1, 0], [1, 1, 0]]], "expected": 4},
            {"args": [[[1, 0, 0], [1, 1, 0], [1, 1, 0]]], "expected": -1},
        ],
    },
    "rotting-oranges": {
        "kind": "solution_method",
        "method": "orangesRotting",
        "cases": [
            {"args": [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], "expected": 4},
            {"args": [[[2, 1, 1], [0, 1, 1], [1, 0, 1]]], "expected": -1},
            {"args": [[[0, 2]]], "expected": 0},
        ],
    },
    "clone-graph": {
        "kind": "solution_method",
        "method": "cloneGraph",
        "input_transforms": ["graph_adj"],
        "output_transform": "graph_adj",
        "cases": [
            {"args": [[[2, 4], [1, 3], [2, 4], [1, 3]]], "expected": [[2, 4], [1, 3], [2, 4], [1, 3]]},
            {"args": [[[]]], "expected": [[]]},
            {"args": [[]], "expected": []},
        ],
    },
    "course-schedule": {
        "kind": "solution_method",
        "method": "canFinish",
        "cases": [
            {"args": [2, [[1, 0]]], "expected": True},
            {"args": [2, [[1, 0], [0, 1]]], "expected": False},
        ],
    },

    # ------------------------------------------------------------------
    # 12 DYNAMIC PROGRAMMING
    # ------------------------------------------------------------------
    "house-robber": {
        "kind": "solution_method",
        "method": "rob",
        "cases": [
            {"args": [[1, 2, 3, 1]], "expected": 4},
            {"args": [[2, 7, 9, 3, 1]], "expected": 12},
        ],
    },
    "unique-paths": {
        "kind": "solution_method",
        "method": "uniquePaths",
        "cases": [
            {"args": [3, 7], "expected": 28},
            {"args": [3, 2], "expected": 3},
        ],
    },
    "unique-paths-ii": {
        "kind": "solution_method",
        "method": "uniquePathsWithObstacles",
        "cases": [
            {"args": [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]], "expected": 2},
            {"args": [[[0, 1], [0, 0]]], "expected": 1},
        ],
    },
    "longest-common-subsequence": {
        "kind": "solution_method",
        "method": "longestCommonSubsequence",
        "cases": [
            {"args": ["abcde", "ace"], "expected": 3},
            {"args": ["abc", "abc"], "expected": 3},
            {"args": ["abc", "def"], "expected": 0},
        ],
    },

    # ------------------------------------------------------------------
    # 13 BIT MANIPULATION
    # ------------------------------------------------------------------
    "number-of-1-bits": {
        "kind": "solution_method",
        "method": "hammingWeight",
        "cases": [
            {"args": [11], "expected": 3},
            {"args": [128], "expected": 1},
            {"args": [2147483645], "expected": 30},
        ],
    },
    "counting-bits": {
        "kind": "solution_method",
        "method": "countBits",
        "cases": [
            {"args": [2], "expected": [0, 1, 1]},
            {"args": [5], "expected": [0, 1, 1, 2, 1, 2]},
        ],
    },
    "reverse-bits": {
        "kind": "solution_method",
        "method": "reverseBits",
        "cases": [
            {"args": [43261596], "expected": 964176192},
            {"args": [4294967293], "expected": 3221225471},
        ],
    },

    # ------------------------------------------------------------------
    # NEETCODE 150 - ARRAYS & HASHING
    # ------------------------------------------------------------------
    "valid-anagram": {
        "kind": "solution_method",
        "method": "isAnagram",
        "cases": [
            {"args": ["anagram", "nagaram"], "expected": True},
            {"args": ["rat", "car"], "expected": False},
            {"args": ["a", "ab"], "expected": False},
            {"args": ["", ""], "expected": True},
        ],
    },
    "group-anagrams": {
        "kind": "solution_method",
        "method": "groupAnagrams",
        "check": "unordered_lists",
        "cases": [
            {
                "args": [["eat", "tea", "tan", "ate", "nat", "bat"]],
                "expected": [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]],
            },
            {"args": [[""]], "expected": [[""]]},
            {"args": [["a"]], "expected": [["a"]]},
        ],
    },
    "top-k-frequent-elements": {
        "kind": "solution_method",
        "method": "topKFrequent",
        "check": "unordered",
        "cases": [
            {"args": [[1, 1, 1, 2, 2, 3], 2], "expected": [1, 2]},
            {"args": [[1], 1], "expected": [1]},
        ],
    },
    "product-of-array-except-self": {
        "kind": "solution_method",
        "method": "productExceptSelf",
        "cases": [
            {"args": [[1, 2, 3, 4]], "expected": [24, 12, 8, 6]},
            {"args": [[-1, 1, 0, -3, 3]], "expected": [0, 0, 9, 0, 0]},
        ],
    },
    "valid-sudoku": {
        "kind": "solution_method",
        "method": "isValidSudoku",
        # The Java runner emits this single argument as `char[][]` instead of
        # the default String[][] inferred from list[list[str]].
        "java_arg_types": ["char[][]"],
        "cases": [
            {
                "args": [[
                    ["5", "3", ".", ".", "7", ".", ".", ".", "."],
                    ["6", ".", ".", "1", "9", "5", ".", ".", "."],
                    [".", "9", "8", ".", ".", ".", ".", "6", "."],
                    ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
                    ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
                    ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
                    [".", "6", ".", ".", ".", ".", "2", "8", "."],
                    [".", ".", ".", "4", "1", "9", ".", ".", "5"],
                    [".", ".", ".", ".", "8", ".", ".", "7", "9"],
                ]],
                "expected": True,
            },
            {
                "args": [[
                    ["8", "3", ".", ".", "7", ".", ".", ".", "."],
                    ["6", ".", ".", "1", "9", "5", ".", ".", "."],
                    [".", "9", "8", ".", ".", ".", ".", "6", "."],
                    ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
                    ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
                    ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
                    [".", "6", ".", ".", ".", ".", "2", "8", "."],
                    [".", ".", ".", "4", "1", "9", ".", ".", "5"],
                    [".", ".", ".", ".", "8", ".", ".", "7", "9"],
                ]],
                "expected": False,
            },
        ],
    },
    "longest-consecutive-sequence": {
        "kind": "solution_method",
        "method": "longestConsecutive",
        "cases": [
            {"args": [[100, 4, 200, 1, 3, 2]], "expected": 4},
            {"args": [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], "expected": 9},
            {"args": [[]], "expected": 0},
        ],
    },
    "encode-and-decode-strings": {
        "kind": "encode_decode",
        "cases": [
            {"args": [["neet", "code", "love", "you"]]},
            {"args": [["we", "say", ":", "yes"]]},
            {"args": [[""]]},
            {"args": [[]]},
        ],
    },
}


from neetcode150_specs import NEETCODE150_TESTS

for _slug, _config in NEETCODE150_TESTS.items():
    TESTS.setdefault(_slug, _config)
