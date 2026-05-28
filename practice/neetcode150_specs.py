"""Supplemental NeetCode 150 metadata for local practice.

This module intentionally keeps the extra NeetCode 150 cases separate from the
lesson-generated ``test_cases.py`` data. The test runner imports these entries
with ``setdefault`` so existing lesson-specific cases stay untouched.
"""

from __future__ import annotations


INF = 2147483647


NEETCODE150_TESTS = {
    # ------------------------------------------------------------------
    # TWO POINTERS
    # ------------------------------------------------------------------
    "valid-palindrome": {
        "kind": "solution_method",
        "method": "isPalindrome",
        "cases": [
            {"args": ["Was it a car or a cat I saw?"], "expected": True},
            {"args": ["tab a cat"], "expected": False},
            {"args": ["0P"], "expected": False},
        ],
    },
    "two-sum-ii-input-array-is-sorted": {
        "kind": "solution_method",
        "method": "twoSum",
        "cases": [
            {"args": [[2, 7, 11, 15], 9], "expected": [1, 2]},
            {"args": [[2, 3, 4], 6], "expected": [1, 3]},
            {"args": [[-1, 0], -1], "expected": [1, 2]},
        ],
    },
    "3sum": {
        "kind": "solution_method",
        "method": "threeSum",
        "check": "unordered_lists",
        "cases": [
            {"args": [[-1, 0, 1, 2, -1, -4]], "expected": [[-1, -1, 2], [-1, 0, 1]]},
            {"args": [[0, 1, 1]], "expected": []},
            {"args": [[0, 0, 0]], "expected": [[0, 0, 0]]},
        ],
    },
    "container-with-most-water": {
        "kind": "solution_method",
        "method": "maxArea",
        "cases": [
            {"args": [[1, 8, 6, 2, 5, 4, 8, 3, 7]], "expected": 49},
            {"args": [[1, 1]], "expected": 1},
        ],
    },
    "trapping-rain-water": {
        "kind": "solution_method",
        "method": "trap",
        "cases": [
            {"args": [[0, 2, 0, 3, 1, 0, 1, 3, 2, 1]], "expected": 9},
            {"args": [[4, 2, 0, 3, 2, 5]], "expected": 9},
            {"args": [[]], "expected": 0},
        ],
    },

    # ------------------------------------------------------------------
    # SLIDING WINDOW
    # ------------------------------------------------------------------
    "best-time-to-buy-and-sell-stock": {
        "kind": "solution_method",
        "method": "maxProfit",
        "cases": [
            {"args": [[7, 1, 5, 3, 6, 4]], "expected": 5},
            {"args": [[7, 6, 4, 3, 1]], "expected": 0},
        ],
    },
    "longest-substring-without-repeating-characters": {
        "kind": "solution_method",
        "method": "lengthOfLongestSubstring",
        "cases": [
            {"args": ["abcabcbb"], "expected": 3},
            {"args": ["bbbbb"], "expected": 1},
            {"args": ["pwwkew"], "expected": 3},
        ],
    },
    "longest-repeating-character-replacement": {
        "kind": "solution_method",
        "method": "characterReplacement",
        "cases": [
            {"args": ["ABAB", 2], "expected": 4},
            {"args": ["AABABBA", 1], "expected": 4},
        ],
    },
    "permutation-in-string": {
        "kind": "solution_method",
        "method": "checkInclusion",
        "cases": [
            {"args": ["ab", "eidbaooo"], "expected": True},
            {"args": ["ab", "eidboaoo"], "expected": False},
            {"args": ["adc", "dcda"], "expected": True},
        ],
    },
    "minimum-window-substring": {
        "kind": "solution_method",
        "method": "minWindow",
        "cases": [
            {"args": ["ADOBECODEBANC", "ABC"], "expected": "BANC"},
            {"args": ["a", "a"], "expected": "a"},
            {"args": ["a", "aa"], "expected": ""},
        ],
    },
    "sliding-window-maximum": {
        "kind": "solution_method",
        "method": "maxSlidingWindow",
        "cases": [
            {"args": [[1, 3, -1, -3, 5, 3, 6, 7], 3], "expected": [3, 3, 5, 5, 6, 7]},
            {"args": [[1], 1], "expected": [1]},
        ],
    },

    # ------------------------------------------------------------------
    # STACK
    # ------------------------------------------------------------------
    "evaluate-reverse-polish-notation": {
        "kind": "solution_method",
        "method": "evalRPN",
        "cases": [
            {"args": [["2", "1", "+", "3", "*"]], "expected": 9},
            {"args": [["4", "13", "5", "/", "+"]], "expected": 6},
            {"args": [["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]], "expected": 22},
        ],
    },
    "generate-parentheses": {
        "kind": "solution_method",
        "method": "generateParenthesis",
        "check": "unordered",
        "cases": [
            {"args": [3], "expected": ["((()))", "(()())", "(())()", "()(())", "()()()"]},
            {"args": [1], "expected": ["()"]},
        ],
    },
    "daily-temperatures": {
        "kind": "solution_method",
        "method": "dailyTemperatures",
        "cases": [
            {"args": [[73, 74, 75, 71, 69, 72, 76, 73]], "expected": [1, 1, 4, 2, 1, 1, 0, 0]},
            {"args": [[30, 40, 50, 60]], "expected": [1, 1, 1, 0]},
            {"args": [[30, 60, 90]], "expected": [1, 1, 0]},
        ],
    },
    "car-fleet": {
        "kind": "solution_method",
        "method": "carFleet",
        "cases": [
            {"args": [12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]], "expected": 3},
            {"args": [10, [3], [3]], "expected": 1},
            {"args": [100, [0, 2, 4], [4, 2, 1]], "expected": 1},
        ],
    },
    "largest-rectangle-in-histogram": {
        "kind": "solution_method",
        "method": "largestRectangleArea",
        "cases": [
            {"args": [[2, 1, 5, 6, 2, 3]], "expected": 10},
            {"args": [[2, 4]], "expected": 4},
        ],
    },

    # ------------------------------------------------------------------
    # BINARY SEARCH
    # ------------------------------------------------------------------
    "koko-eating-bananas": {
        "kind": "solution_method",
        "method": "minEatingSpeed",
        "cases": [
            {"args": [[3, 6, 7, 11], 8], "expected": 4},
            {"args": [[30, 11, 23, 4, 20], 5], "expected": 30},
            {"args": [[30, 11, 23, 4, 20], 6], "expected": 23},
        ],
    },
    "search-in-rotated-sorted-array": {
        "kind": "solution_method",
        "method": "search",
        "cases": [
            {"args": [[4, 5, 6, 7, 0, 1, 2], 0], "expected": 4},
            {"args": [[4, 5, 6, 7, 0, 1, 2], 3], "expected": -1},
            {"args": [[1], 0], "expected": -1},
        ],
    },
    "find-minimum-in-rotated-sorted-array": {
        "kind": "solution_method",
        "method": "findMin",
        "cases": [
            {"args": [[3, 4, 5, 1, 2]], "expected": 1},
            {"args": [[4, 5, 6, 7, 0, 1, 2]], "expected": 0},
            {"args": [[11, 13, 15, 17]], "expected": 11},
        ],
    },
    "time-based-key-value-store": {
        "kind": "class_ops",
        "class_name": "TimeMap",
        "cases": [
            {
                "ops": ["TimeMap", "set", "get", "get", "set", "get", "get"],
                "args": [[], ["foo", "bar", 1], ["foo", 1], ["foo", 3], ["foo", "bar2", 4], ["foo", 4], ["foo", 5]],
                "expected": [None, None, "bar", "bar", None, "bar2", "bar2"],
            },
        ],
    },
    "median-of-two-sorted-arrays": {
        "kind": "solution_method",
        "method": "findMedianSortedArrays",
        "check": "float_close",
        "cases": [
            {"args": [[1, 3], [2]], "expected": 2.0},
            {"args": [[1, 2], [3, 4]], "expected": 2.5},
        ],
    },

    # ------------------------------------------------------------------
    # LINKED LIST
    # ------------------------------------------------------------------
    "reorder-list": {
        "kind": "solution_method",
        "method": "reorderList",
        "input_transforms": ["linked_list"],
        "check": "linked_list_arg",
        "cases": [
            {"args": [[1, 2, 3, 4]], "expected": [1, 4, 2, 3]},
            {"args": [[1, 2, 3, 4, 5]], "expected": [1, 5, 2, 4, 3]},
        ],
    },
    "remove-nth-node-from-end-of-list": {
        "kind": "solution_method",
        "method": "removeNthFromEnd",
        "input_transforms": ["linked_list", None],
        "output_transform": "linked_list",
        "cases": [
            {"args": [[1, 2, 3, 4, 5], 2], "expected": [1, 2, 3, 5]},
            {"args": [[1], 1], "expected": []},
            {"args": [[1, 2], 1], "expected": [1]},
        ],
    },
    "copy-list-with-random-pointer": {
        "kind": "solution_method",
        "method": "copyRandomList",
        "input_transforms": ["random_list"],
        "output_transform": "random_list",
        "cases": [
            {"args": [[[7, None], [13, 0], [11, 4], [10, 2], [1, 0]]], "expected": [[7, None], [13, 0], [11, 4], [10, 2], [1, 0]]},
            {"args": [[[1, 1], [2, 1]]], "expected": [[1, 1], [2, 1]]},
            {"args": [[]], "expected": []},
        ],
    },
    "add-two-numbers": {
        "kind": "solution_method",
        "method": "addTwoNumbers",
        "input_transforms": ["linked_list", "linked_list"],
        "output_transform": "linked_list",
        "cases": [
            {"args": [[2, 4, 3], [5, 6, 4]], "expected": [7, 0, 8]},
            {"args": [[0], [0]], "expected": [0]},
            {"args": [[9, 9, 9, 9, 9, 9, 9], [9, 9, 9, 9]], "expected": [8, 9, 9, 9, 0, 0, 0, 1]},
        ],
    },
    "linked-list-cycle": {
        "kind": "solution_method",
        "method": "hasCycle",
        "input_transforms": ["linked_list_cycle"],
        "cases": [
            {"args": [{"values": [3, 2, 0, -4], "pos": 1}], "expected": True},
            {"args": [{"values": [1, 2], "pos": 0}], "expected": True},
            {"args": [{"values": [1], "pos": -1}], "expected": False},
        ],
    },
    "find-the-duplicate-number": {
        "kind": "solution_method",
        "method": "findDuplicate",
        "cases": [
            {"args": [[1, 3, 4, 2, 2]], "expected": 2},
            {"args": [[3, 1, 3, 4, 2]], "expected": 3},
        ],
    },
    "reverse-nodes-in-k-group": {
        "kind": "solution_method",
        "method": "reverseKGroup",
        "input_transforms": ["linked_list", None],
        "output_transform": "linked_list",
        "cases": [
            {"args": [[1, 2, 3, 4, 5], 2], "expected": [2, 1, 4, 3, 5]},
            {"args": [[1, 2, 3, 4, 5], 3], "expected": [3, 2, 1, 4, 5]},
        ],
    },

    # ------------------------------------------------------------------
    # TREES
    # ------------------------------------------------------------------
    "invert-binary-tree": {
        "kind": "solution_method",
        "method": "invertTree",
        "input_transforms": ["binary_tree"],
        "output_transform": "binary_tree",
        "cases": [
            {"args": [[4, 2, 7, 1, 3, 6, 9]], "expected": [4, 7, 2, 9, 6, 3, 1]},
            {"args": [[2, 1, 3]], "expected": [2, 3, 1]},
            {"args": [[]], "expected": []},
        ],
    },
    "maximum-depth-of-binary-tree": {
        "kind": "solution_method",
        "method": "maxDepth",
        "input_transforms": ["binary_tree"],
        "cases": [
            {"args": [[3, 9, 20, None, None, 15, 7]], "expected": 3},
            {"args": [[1, None, 2]], "expected": 2},
            {"args": [[]], "expected": 0},
        ],
    },
    "diameter-of-binary-tree": {
        "kind": "solution_method",
        "method": "diameterOfBinaryTree",
        "input_transforms": ["binary_tree"],
        "cases": [
            {"args": [[1, 2, 3, 4, 5]], "expected": 3},
            {"args": [[1, 2]], "expected": 1},
        ],
    },
    "balanced-binary-tree": {
        "kind": "solution_method",
        "method": "isBalanced",
        "input_transforms": ["binary_tree"],
        "cases": [
            {"args": [[3, 9, 20, None, None, 15, 7]], "expected": True},
            {"args": [[1, 2, 2, 3, 3, None, None, 4, 4]], "expected": False},
            {"args": [[]], "expected": True},
        ],
    },
    "same-tree": {
        "kind": "solution_method",
        "method": "isSameTree",
        "input_transforms": ["binary_tree", "binary_tree"],
        "cases": [
            {"args": [[1, 2, 3], [1, 2, 3]], "expected": True},
            {"args": [[1, 2], [1, None, 2]], "expected": False},
            {"args": [[1, 2, 1], [1, 1, 2]], "expected": False},
            {"args": [[], []], "expected": True},
        ],
    },
    "subtree-of-another-tree": {
        "kind": "solution_method",
        "method": "isSubtree",
        "input_transforms": ["binary_tree", "binary_tree"],
        "cases": [
            {"args": [[3, 4, 5, 1, 2], [4, 1, 2]], "expected": True},
            {"args": [[3, 4, 5, 1, 2, None, None, None, None, 0], [4, 1, 2]], "expected": False},
            {"args": [[1], [1]], "expected": True},
        ],
    },
    "count-good-nodes-in-binary-tree": {
        "kind": "solution_method",
        "method": "goodNodes",
        "input_transforms": ["binary_tree"],
        "cases": [
            {"args": [[3, 1, 4, 3, None, 1, 5]], "expected": 4},
            {"args": [[3, 3, None, 4, 2]], "expected": 3},
            {"args": [[1]], "expected": 1},
        ],
    },
    "validate-binary-search-tree": {
        "kind": "solution_method",
        "method": "isValidBST",
        "input_transforms": ["binary_tree"],
        "cases": [
            {"args": [[2, 1, 3]], "expected": True},
            {"args": [[5, 1, 4, None, None, 3, 6]], "expected": False},
            {"args": [[2, 2, 2]], "expected": False},
        ],
    },
    "binary-tree-maximum-path-sum": {
        "kind": "solution_method",
        "method": "maxPathSum",
        "input_transforms": ["binary_tree"],
        "cases": [
            {"args": [[1, 2, 3]], "expected": 6},
            {"args": [[-10, 9, 20, None, None, 15, 7]], "expected": 42},
            {"args": [[-3]], "expected": -3},
        ],
    },
    "serialize-and-deserialize-binary-tree": {
        "kind": "codec",
        "class_name": "Codec",
        "cases": [
            {"args": [[1, 2, 3, None, None, 4, 5]], "expected": [1, 2, 3, None, None, 4, 5]},
            {"args": [[]], "expected": []},
        ],
    },

    # ------------------------------------------------------------------
    # TRIES
    # ------------------------------------------------------------------
    "implement-trie-prefix-tree": {
        "kind": "class_ops",
        "class_name": "Trie",
        "cases": [
            {
                "ops": ["Trie", "insert", "search", "search", "startsWith", "insert", "search"],
                "args": [[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]],
                "expected": [None, None, True, False, True, None, True],
            },
        ],
    },
    "design-add-and-search-words-data-structure": {
        "kind": "class_ops",
        "class_name": "WordDictionary",
        "cases": [
            {
                "ops": ["WordDictionary", "addWord", "addWord", "addWord", "search", "search", "search", "search"],
                "args": [[], ["bad"], ["dad"], ["mad"], ["pad"], ["bad"], [".ad"], ["b.."]],
                "expected": [None, None, None, None, False, True, True, True],
            },
        ],
    },
    "word-search-ii": {
        "kind": "solution_method",
        "method": "findWords",
        "check": "unordered",
        "java_arg_types": ["char[][]", None],
        "cases": [
            {
                "args": [[["o", "a", "a", "n"], ["e", "t", "a", "e"], ["i", "h", "k", "r"], ["i", "f", "l", "v"]], ["oath", "pea", "eat", "rain"]],
                "expected": ["eat", "oath"],
            },
            {"args": [[["a", "b"], ["c", "d"]], ["abcb"]], "expected": []},
        ],
    },

    # ------------------------------------------------------------------
    # HEAP / PRIORITY QUEUE
    # ------------------------------------------------------------------
    "task-scheduler": {
        "kind": "solution_method",
        "method": "leastInterval",
        "java_arg_types": ["char[]", None],
        "cases": [
            {"args": [["A", "A", "A", "B", "B", "B"], 2], "expected": 8},
            {"args": [["A", "A", "A", "B", "B", "B"], 0], "expected": 6},
            {"args": [["A", "A", "A", "A", "A", "A", "B", "C", "D", "E", "F", "G"], 2], "expected": 16},
        ],
    },
    "design-twitter": {
        "kind": "class_ops",
        "class_name": "Twitter",
        "cases": [
            {
                "ops": ["Twitter", "postTweet", "getNewsFeed", "follow", "postTweet", "getNewsFeed", "unfollow", "getNewsFeed"],
                "args": [[], [1, 5], [1], [1, 2], [2, 6], [1], [1, 2], [1]],
                "expected": [None, None, [5], None, None, [6, 5], None, [5]],
            },
        ],
    },
    "find-median-from-data-stream": {
        "kind": "class_ops",
        "class_name": "MedianFinder",
        "cases": [
            {
                "ops": ["MedianFinder", "addNum", "addNum", "findMedian", "addNum", "findMedian"],
                "args": [[], [1], [2], [], [3], []],
                "expected": [None, None, None, 1.5, None, 2.0],
            },
        ],
    },

    # ------------------------------------------------------------------
    # BACKTRACKING
    # ------------------------------------------------------------------
    "permutations": {
        "kind": "solution_method",
        "method": "permute",
        "check": "unordered_lists",
        "cases": [
            {"args": [[1, 2, 3]], "expected": [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]},
            {"args": [[0, 1]], "expected": [[0, 1], [1, 0]]},
            {"args": [[1]], "expected": [[1]]},
        ],
    },
    "subsets-ii": {
        "kind": "solution_method",
        "method": "subsetsWithDup",
        "check": "unordered_lists",
        "cases": [
            {"args": [[1, 2, 2]], "expected": [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]},
            {"args": [[0]], "expected": [[], [0]]},
        ],
    },
    "combination-sum-ii": {
        "kind": "solution_method",
        "method": "combinationSum2",
        "check": "unordered_lists",
        "cases": [
            {"args": [[10, 1, 2, 7, 6, 1, 5], 8], "expected": [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]},
            {"args": [[2, 5, 2, 1, 2], 5], "expected": [[1, 2, 2], [5]]},
        ],
    },
    "word-search": {
        "kind": "solution_method",
        "method": "exist",
        "java_arg_types": ["char[][]", None],
        "cases": [
            {"args": [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCCED"], "expected": True},
            {"args": [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "SEE"], "expected": True},
            {"args": [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCB"], "expected": False},
        ],
    },
    "palindrome-partitioning": {
        "kind": "solution_method",
        "method": "partition",
        "check": "unordered_lists",
        "cases": [
            {"args": ["aab"], "expected": [["a", "a", "b"], ["aa", "b"]]},
            {"args": ["a"], "expected": [["a"]]},
        ],
    },
    "letter-combinations-of-a-phone-number": {
        "kind": "solution_method",
        "method": "letterCombinations",
        "check": "unordered",
        "cases": [
            {"args": ["23"], "expected": ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]},
            {"args": [""], "expected": []},
            {"args": ["2"], "expected": ["a", "b", "c"]},
        ],
    },
    "n-queens": {
        "kind": "solution_method",
        "method": "solveNQueens",
        "check": "unordered_boards",
        "cases": [
            {"args": [4], "expected": [[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]]},
            {"args": [1], "expected": [["Q"]]},
        ],
    },

    # ------------------------------------------------------------------
    # GRAPHS
    # ------------------------------------------------------------------
    "pacific-atlantic-water-flow": {
        "kind": "solution_method",
        "method": "pacificAtlantic",
        "check": "unordered_outer",
        "cases": [
            {
                "args": [[[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]]],
                "expected": [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]],
            },
            {"args": [[[1]]], "expected": [[0, 0]]},
        ],
    },
    "surrounded-regions": {
        "kind": "solution_method",
        "method": "solve",
        "check": "in_place",
        "java_arg_types": ["char[][]"],
        "cases": [
            {
                "args": [[["X", "X", "X", "X"], ["X", "O", "O", "X"], ["X", "X", "O", "X"], ["X", "O", "X", "X"]]],
                "expected": [["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "O", "X", "X"]],
            },
            {"args": [[["X"]]], "expected": [["X"]]},
        ],
    },
    "walls-and-gates": {
        "kind": "solution_method",
        "method": "islandsAndTreasure",
        "methods": ["islandsAndTreasure", "wallsAndGates"],
        "check": "in_place",
        "cases": [
            {
                "args": [[[INF, -1, 0, INF], [INF, INF, INF, -1], [INF, -1, INF, -1], [0, -1, INF, INF]]],
                "expected": [[3, -1, 0, 1], [2, 2, 1, -1], [1, -1, 2, -1], [0, -1, 3, 4]],
            },
            {"args": [[[0, -1], [INF, INF]]], "expected": [[0, -1], [1, 2]]},
        ],
    },
    "course-schedule-ii": {
        "kind": "solution_method",
        "method": "findOrder",
        "check": "course_order",
        "cases": [
            {"args": [2, [[1, 0]]], "expected": [0, 1]},
            {"args": [4, [[1, 0], [2, 0], [3, 1], [3, 2]]], "expected": [0, 1, 2, 3]},
            {"args": [1, []], "expected": [0]},
        ],
    },
    "redundant-connection": {
        "kind": "solution_method",
        "method": "findRedundantConnection",
        "cases": [
            {"args": [[[1, 2], [1, 3], [2, 3]]], "expected": [2, 3]},
            {"args": [[[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]], "expected": [1, 4]},
        ],
    },
    "number-of-connected-components-in-an-undirected-graph": {
        "kind": "solution_method",
        "method": "countComponents",
        "cases": [
            {"args": [5, [[0, 1], [1, 2], [3, 4]]], "expected": 2},
            {"args": [5, [[0, 1], [1, 2], [2, 3], [3, 4]]], "expected": 1},
        ],
    },
    "graph-valid-tree": {
        "kind": "solution_method",
        "method": "validTree",
        "cases": [
            {"args": [5, [[0, 1], [0, 2], [0, 3], [1, 4]]], "expected": True},
            {"args": [5, [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4]]], "expected": False},
            {"args": [4, [[0, 1], [2, 3]]], "expected": False},
        ],
    },
    "word-ladder": {
        "kind": "solution_method",
        "method": "ladderLength",
        "cases": [
            {"args": ["hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]], "expected": 5},
            {"args": ["hit", "cog", ["hot", "dot", "dog", "lot", "log"]], "expected": 0},
        ],
    },

    # ------------------------------------------------------------------
    # ADVANCED GRAPHS
    # ------------------------------------------------------------------
    "reconstruct-itinerary": {
        "kind": "solution_method",
        "method": "findItinerary",
        "cases": [
            {"args": [[["MUC", "LHR"], ["JFK", "MUC"], ["SFO", "SJC"], ["LHR", "SFO"]]], "expected": ["JFK", "MUC", "LHR", "SFO", "SJC"]},
            {"args": [[["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]], "expected": ["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"]},
        ],
    },
    "min-cost-to-connect-all-points": {
        "kind": "solution_method",
        "method": "minCostConnectPoints",
        "cases": [
            {"args": [[[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]], "expected": 20},
            {"args": [[[3, 12], [-2, 5], [-4, 1]]], "expected": 18},
        ],
    },
    "network-delay-time": {
        "kind": "solution_method",
        "method": "networkDelayTime",
        "cases": [
            {"args": [[[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2], "expected": 2},
            {"args": [[[1, 2, 1]], 2, 1], "expected": 1},
            {"args": [[[1, 2, 1]], 2, 2], "expected": -1},
        ],
    },
    "swim-in-rising-water": {
        "kind": "solution_method",
        "method": "swimInWater",
        "cases": [
            {"args": [[[0, 2], [1, 3]]], "expected": 3},
            {"args": [[[0, 1, 2, 3, 4], [24, 23, 22, 21, 5], [12, 13, 14, 15, 16], [11, 17, 18, 19, 20], [10, 9, 8, 7, 6]]], "expected": 16},
        ],
    },
    "alien-dictionary": {
        "kind": "solution_method",
        "method": "foreignDictionary",
        "methods": ["foreignDictionary", "alienOrder"],
        "check": "alien_dictionary",
        "cases": [
            {"args": [["z", "o"]], "expected": "zo"},
            {"args": [["hrn", "hrf", "er", "enn", "rfnn"]], "expected": "hernf"},
            {"args": [["abc", "ab"]], "expected": ""},
        ],
    },
    "cheapest-flights-within-k-stops": {
        "kind": "solution_method",
        "method": "findCheapestPrice",
        "cases": [
            {"args": [4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 1], "expected": 700},
            {"args": [3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 1], "expected": 200},
            {"args": [3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 0], "expected": 500},
        ],
    },

    # ------------------------------------------------------------------
    # 1-D DYNAMIC PROGRAMMING
    # ------------------------------------------------------------------
    "min-cost-climbing-stairs": {
        "kind": "solution_method",
        "method": "minCostClimbingStairs",
        "cases": [
            {"args": [[10, 15, 20]], "expected": 15},
            {"args": [[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]], "expected": 6},
        ],
    },
    "house-robber-ii": {
        "kind": "solution_method",
        "method": "rob",
        "cases": [
            {"args": [[2, 3, 2]], "expected": 3},
            {"args": [[1, 2, 3, 1]], "expected": 4},
            {"args": [[1, 2, 3]], "expected": 3},
        ],
    },
    "longest-palindromic-substring": {
        "kind": "solution_method",
        "method": "longestPalindrome",
        "check": "one_of",
        "cases": [
            {"args": ["babad"], "expected": ["bab", "aba"]},
            {"args": ["cbbd"], "expected": ["bb"]},
            {"args": ["a"], "expected": ["a"]},
        ],
    },
    "palindromic-substrings": {
        "kind": "solution_method",
        "method": "countSubstrings",
        "cases": [
            {"args": ["abc"], "expected": 3},
            {"args": ["aaa"], "expected": 6},
        ],
    },
    "decode-ways": {
        "kind": "solution_method",
        "method": "numDecodings",
        "cases": [
            {"args": ["12"], "expected": 2},
            {"args": ["226"], "expected": 3},
            {"args": ["06"], "expected": 0},
        ],
    },
    "coin-change": {
        "kind": "solution_method",
        "method": "coinChange",
        "cases": [
            {"args": [[1, 2, 5], 11], "expected": 3},
            {"args": [[2], 3], "expected": -1},
            {"args": [[1], 0], "expected": 0},
        ],
    },
    "maximum-product-subarray": {
        "kind": "solution_method",
        "method": "maxProduct",
        "cases": [
            {"args": [[2, 3, -2, 4]], "expected": 6},
            {"args": [[-2, 0, -1]], "expected": 0},
            {"args": [[-2, 3, -4]], "expected": 24},
        ],
    },
    "word-break": {
        "kind": "solution_method",
        "method": "wordBreak",
        "cases": [
            {"args": ["leetcode", ["leet", "code"]], "expected": True},
            {"args": ["applepenapple", ["apple", "pen"]], "expected": True},
            {"args": ["catsandog", ["cats", "dog", "sand", "and", "cat"]], "expected": False},
        ],
    },
    "longest-increasing-subsequence": {
        "kind": "solution_method",
        "method": "lengthOfLIS",
        "cases": [
            {"args": [[10, 9, 2, 5, 3, 7, 101, 18]], "expected": 4},
            {"args": [[0, 1, 0, 3, 2, 3]], "expected": 4},
            {"args": [[7, 7, 7, 7, 7, 7, 7]], "expected": 1},
        ],
    },
    "partition-equal-subset-sum": {
        "kind": "solution_method",
        "method": "canPartition",
        "cases": [
            {"args": [[1, 5, 11, 5]], "expected": True},
            {"args": [[1, 2, 3, 5]], "expected": False},
        ],
    },

    # ------------------------------------------------------------------
    # 2-D DYNAMIC PROGRAMMING
    # ------------------------------------------------------------------
    "best-time-to-buy-and-sell-stock-with-cooldown": {
        "kind": "solution_method",
        "method": "maxProfit",
        "cases": [
            {"args": [[1, 2, 3, 0, 2]], "expected": 3},
            {"args": [[1]], "expected": 0},
        ],
    },
    "coin-change-ii": {
        "kind": "solution_method",
        "method": "change",
        "cases": [
            {"args": [5, [1, 2, 5]], "expected": 4},
            {"args": [3, [2]], "expected": 0},
            {"args": [10, [10]], "expected": 1},
        ],
    },
    "target-sum": {
        "kind": "solution_method",
        "method": "findTargetSumWays",
        "cases": [
            {"args": [[1, 1, 1, 1, 1], 3], "expected": 5},
            {"args": [[1], 1], "expected": 1},
        ],
    },
    "interleaving-string": {
        "kind": "solution_method",
        "method": "isInterleave",
        "cases": [
            {"args": ["aabcc", "dbbca", "aadbbcbcac"], "expected": True},
            {"args": ["aabcc", "dbbca", "aadbbbaccc"], "expected": False},
            {"args": ["", "", ""], "expected": True},
        ],
    },
    "longest-increasing-path-in-a-matrix": {
        "kind": "solution_method",
        "method": "longestIncreasingPath",
        "cases": [
            {"args": [[[9, 9, 4], [6, 6, 8], [2, 1, 1]]], "expected": 4},
            {"args": [[[3, 4, 5], [3, 2, 6], [2, 2, 1]]], "expected": 4},
            {"args": [[[1]]], "expected": 1},
        ],
    },
    "distinct-subsequences": {
        "kind": "solution_method",
        "method": "numDistinct",
        "cases": [
            {"args": ["rabbbit", "rabbit"], "expected": 3},
            {"args": ["babgbag", "bag"], "expected": 5},
        ],
    },
    "edit-distance": {
        "kind": "solution_method",
        "method": "minDistance",
        "cases": [
            {"args": ["horse", "ros"], "expected": 3},
            {"args": ["intention", "execution"], "expected": 5},
        ],
    },
    "burst-balloons": {
        "kind": "solution_method",
        "method": "maxCoins",
        "cases": [
            {"args": [[3, 1, 5, 8]], "expected": 167},
            {"args": [[1, 5]], "expected": 10},
        ],
    },
    "regular-expression-matching": {
        "kind": "solution_method",
        "method": "isMatch",
        "cases": [
            {"args": ["aa", "a"], "expected": False},
            {"args": ["aa", "a*"], "expected": True},
            {"args": ["ab", ".*"], "expected": True},
        ],
    },

    # ------------------------------------------------------------------
    # GREEDY
    # ------------------------------------------------------------------
    "maximum-subarray": {
        "kind": "solution_method",
        "method": "maxSubArray",
        "cases": [
            {"args": [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], "expected": 6},
            {"args": [[1]], "expected": 1},
            {"args": [[5, 4, -1, 7, 8]], "expected": 23},
        ],
    },
    "jump-game": {
        "kind": "solution_method",
        "method": "canJump",
        "cases": [
            {"args": [[2, 3, 1, 1, 4]], "expected": True},
            {"args": [[3, 2, 1, 0, 4]], "expected": False},
        ],
    },
    "jump-game-ii": {
        "kind": "solution_method",
        "method": "jump",
        "cases": [
            {"args": [[2, 3, 1, 1, 4]], "expected": 2},
            {"args": [[2, 3, 0, 1, 4]], "expected": 2},
        ],
    },
    "gas-station": {
        "kind": "solution_method",
        "method": "canCompleteCircuit",
        "cases": [
            {"args": [[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]], "expected": 3},
            {"args": [[2, 3, 4], [3, 4, 3]], "expected": -1},
        ],
    },
    "hand-of-straights": {
        "kind": "solution_method",
        "method": "isNStraightHand",
        "cases": [
            {"args": [[1, 2, 3, 6, 2, 3, 4, 7, 8], 3], "expected": True},
            {"args": [[1, 2, 3, 4, 5], 4], "expected": False},
        ],
    },
    "merge-triplets-to-form-target-triplet": {
        "kind": "solution_method",
        "method": "mergeTriplets",
        "cases": [
            {"args": [[[2, 5, 3], [1, 8, 4], [1, 7, 5]], [2, 7, 5]], "expected": True},
            {"args": [[[3, 4, 5], [4, 5, 6]], [3, 2, 5]], "expected": False},
            {"args": [[[2, 5, 3], [2, 3, 4], [1, 2, 5], [5, 2, 3]], [5, 5, 5]], "expected": True},
        ],
    },
    "partition-labels": {
        "kind": "solution_method",
        "method": "partitionLabels",
        "cases": [
            {"args": ["ababcbacadefegdehijhklij"], "expected": [9, 7, 8]},
            {"args": ["eccbbbbdec"], "expected": [10]},
        ],
    },
    "valid-parenthesis-string": {
        "kind": "solution_method",
        "method": "checkValidString",
        "cases": [
            {"args": ["()"], "expected": True},
            {"args": ["(*)"], "expected": True},
            {"args": ["(*))"], "expected": True},
            {"args": ["("], "expected": False},
        ],
    },

    # ------------------------------------------------------------------
    # INTERVALS
    # ------------------------------------------------------------------
    "insert-interval": {
        "kind": "solution_method",
        "method": "insert",
        "cases": [
            {"args": [[[1, 3], [6, 9]], [2, 5]], "expected": [[1, 5], [6, 9]]},
            {"args": [[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]], "expected": [[1, 2], [3, 10], [12, 16]]},
        ],
    },
    "merge-intervals": {
        "kind": "solution_method",
        "method": "merge",
        "cases": [
            {"args": [[[1, 3], [2, 6], [8, 10], [15, 18]]], "expected": [[1, 6], [8, 10], [15, 18]]},
            {"args": [[[1, 4], [4, 5]]], "expected": [[1, 5]]},
        ],
    },
    "non-overlapping-intervals": {
        "kind": "solution_method",
        "method": "eraseOverlapIntervals",
        "cases": [
            {"args": [[[1, 2], [2, 3], [3, 4], [1, 3]]], "expected": 1},
            {"args": [[[1, 2], [1, 2], [1, 2]]], "expected": 2},
            {"args": [[[1, 2], [2, 3]]], "expected": 0},
        ],
    },
    "meeting-rooms": {
        "kind": "solution_method",
        "method": "canAttendMeetings",
        "input_transforms": ["intervals"],
        "cases": [
            {"args": [[[0, 30], [5, 10], [15, 20]]], "expected": False},
            {"args": [[[7, 10], [2, 4]]], "expected": True},
        ],
    },
    "meeting-rooms-ii": {
        "kind": "solution_method",
        "method": "minMeetingRooms",
        "input_transforms": ["intervals"],
        "cases": [
            {"args": [[[0, 30], [5, 10], [15, 20]]], "expected": 2},
            {"args": [[[7, 10], [2, 4]]], "expected": 1},
        ],
    },
    "minimum-interval-to-include-each-query": {
        "kind": "solution_method",
        "method": "minInterval",
        "cases": [
            {"args": [[[1, 4], [2, 4], [3, 6], [4, 4]], [2, 3, 4, 5]], "expected": [3, 3, 1, 4]},
            {"args": [[[2, 3], [2, 5], [1, 8], [20, 25]], [2, 19, 5, 22]], "expected": [2, -1, 4, 6]},
        ],
    },

    # ------------------------------------------------------------------
    # MATH & GEOMETRY
    # ------------------------------------------------------------------
    "rotate-image": {
        "kind": "solution_method",
        "method": "rotate",
        "check": "in_place",
        "cases": [
            {"args": [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], "expected": [[7, 4, 1], [8, 5, 2], [9, 6, 3]]},
            {"args": [[[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]]], "expected": [[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]},
        ],
    },
    "spiral-matrix": {
        "kind": "solution_method",
        "method": "spiralOrder",
        "cases": [
            {"args": [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], "expected": [1, 2, 3, 6, 9, 8, 7, 4, 5]},
            {"args": [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]], "expected": [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]},
        ],
    },
    "set-matrix-zeroes": {
        "kind": "solution_method",
        "method": "setZeroes",
        "check": "in_place",
        "cases": [
            {"args": [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]], "expected": [[1, 0, 1], [0, 0, 0], [1, 0, 1]]},
            {"args": [[[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]], "expected": [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]},
        ],
    },
    "happy-number": {
        "kind": "solution_method",
        "method": "isHappy",
        "cases": [
            {"args": [19], "expected": True},
            {"args": [2], "expected": False},
        ],
    },
    "plus-one": {
        "kind": "solution_method",
        "method": "plusOne",
        "cases": [
            {"args": [[1, 2, 3]], "expected": [1, 2, 4]},
            {"args": [[4, 3, 2, 1]], "expected": [4, 3, 2, 2]},
            {"args": [[9]], "expected": [1, 0]},
        ],
    },
    "pow-x-n": {
        "kind": "solution_method",
        "method": "myPow",
        "check": "float_close",
        "cases": [
            {"args": [2.0, 10], "expected": 1024.0},
            {"args": [2.1, 3], "expected": 9.261},
            {"args": [2.0, -2], "expected": 0.25},
        ],
    },
    "multiply-strings": {
        "kind": "solution_method",
        "method": "multiply",
        "cases": [
            {"args": ["2", "3"], "expected": "6"},
            {"args": ["123", "456"], "expected": "56088"},
        ],
    },
    "detect-squares": {
        "kind": "class_ops",
        "class_name": "DetectSquares",
        "cases": [
            {
                "ops": ["DetectSquares", "add", "add", "add", "count", "count", "add", "count"],
                "args": [[], [[3, 10]], [[11, 2]], [[3, 2]], [[11, 10]], [[14, 8]], [[11, 2]], [[11, 10]]],
                "expected": [None, None, None, None, 1, 0, None, 2],
            },
        ],
    },

    # ------------------------------------------------------------------
    # BIT MANIPULATION
    # ------------------------------------------------------------------
    "single-number": {
        "kind": "solution_method",
        "method": "singleNumber",
        "cases": [
            {"args": [[2, 2, 1]], "expected": 1},
            {"args": [[4, 1, 2, 1, 2]], "expected": 4},
            {"args": [[1]], "expected": 1},
        ],
    },
    "missing-number": {
        "kind": "solution_method",
        "method": "missingNumber",
        "cases": [
            {"args": [[3, 0, 1]], "expected": 2},
            {"args": [[0, 1]], "expected": 2},
            {"args": [[9, 6, 4, 2, 3, 5, 7, 0, 1]], "expected": 8},
        ],
    },
    "sum-of-two-integers": {
        "kind": "solution_method",
        "method": "getSum",
        "cases": [
            {"args": [1, 2], "expected": 3},
            {"args": [2, 3], "expected": 5},
            {"args": [-2, 3], "expected": 1},
        ],
    },
    "reverse-integer": {
        "kind": "solution_method",
        "method": "reverse",
        "cases": [
            {"args": [123], "expected": 321},
            {"args": [-123], "expected": -321},
            {"args": [120], "expected": 21},
            {"args": [1534236469], "expected": 0},
        ],
    },
}


SUPPORT_KIND = {
    "reverse-linked-list": "listnode",
    "merge-two-sorted-lists": "listnode",
    "reorder-list": "listnode",
    "remove-nth-node-from-end-of-list": "listnode",
    "add-two-numbers": "listnode",
    "linked-list-cycle": "listnode",
    "merge-k-sorted-lists": "listnode",
    "reverse-nodes-in-k-group": "listnode",
    "copy-list-with-random-pointer": "randomnode",
    "invert-binary-tree": "treenode",
    "maximum-depth-of-binary-tree": "treenode",
    "diameter-of-binary-tree": "treenode",
    "balanced-binary-tree": "treenode",
    "same-tree": "treenode",
    "subtree-of-another-tree": "treenode",
    "lowest-common-ancestor-of-a-binary-search-tree": "treenode",
    "binary-tree-level-order-traversal": "treenode",
    "binary-tree-right-side-view": "treenode",
    "count-good-nodes-in-binary-tree": "treenode",
    "validate-binary-search-tree": "treenode",
    "kth-smallest-element-in-a-bst": "treenode",
    "construct-binary-tree-from-preorder-and-inorder-traversal": "treenode",
    "binary-tree-maximum-path-sum": "treenode",
    "serialize-and-deserialize-binary-tree": "treenode",
    "clone-graph": "graphnode",
    "meeting-rooms": "interval",
    "meeting-rooms-ii": "interval",
}


PYTHON_SIGNATURES = {
    "contains-duplicate": "def hasDuplicate(self, nums: List[int]) -> bool:",
    "valid-anagram": "def isAnagram(self, s: str, t: str) -> bool:",
    "two-sum": "def twoSum(self, nums: List[int], target: int) -> List[int]:",
    "group-anagrams": "def groupAnagrams(self, strs: List[str]) -> List[List[str]]:",
    "top-k-frequent-elements": "def topKFrequent(self, nums: List[int], k: int) -> List[int]:",
    "product-of-array-except-self": "def productExceptSelf(self, nums: List[int]) -> List[int]:",
    "valid-sudoku": "def isValidSudoku(self, board: List[List[str]]) -> bool:",
    "longest-consecutive-sequence": "def longestConsecutive(self, nums: List[int]) -> int:",
    "valid-palindrome": "def isPalindrome(self, s: str) -> bool:",
    "two-sum-ii-input-array-is-sorted": "def twoSum(self, numbers: List[int], target: int) -> List[int]:",
    "3sum": "def threeSum(self, nums: List[int]) -> List[List[int]]:",
    "container-with-most-water": "def maxArea(self, height: List[int]) -> int:",
    "trapping-rain-water": "def trap(self, height: List[int]) -> int:",
    "best-time-to-buy-and-sell-stock": "def maxProfit(self, prices: List[int]) -> int:",
    "longest-substring-without-repeating-characters": "def lengthOfLongestSubstring(self, s: str) -> int:",
    "longest-repeating-character-replacement": "def characterReplacement(self, s: str, k: int) -> int:",
    "permutation-in-string": "def checkInclusion(self, s1: str, s2: str) -> bool:",
    "minimum-window-substring": "def minWindow(self, s: str, t: str) -> str:",
    "sliding-window-maximum": "def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:",
    "valid-parentheses": "def isValid(self, s: str) -> bool:",
    "evaluate-reverse-polish-notation": "def evalRPN(self, tokens: List[str]) -> int:",
    "generate-parentheses": "def generateParenthesis(self, n: int) -> List[str]:",
    "daily-temperatures": "def dailyTemperatures(self, temperatures: List[int]) -> List[int]:",
    "car-fleet": "def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:",
    "largest-rectangle-in-histogram": "def largestRectangleArea(self, heights: List[int]) -> int:",
    "binary-search": "def search(self, nums: List[int], target: int) -> int:",
    "search-a-2d-matrix": "def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:",
    "koko-eating-bananas": "def minEatingSpeed(self, piles: List[int], h: int) -> int:",
    "search-in-rotated-sorted-array": "def search(self, nums: List[int], target: int) -> int:",
    "find-minimum-in-rotated-sorted-array": "def findMin(self, nums: List[int]) -> int:",
    "median-of-two-sorted-arrays": "def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:",
    "reverse-linked-list": "def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:",
    "merge-two-sorted-lists": "def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:",
    "reorder-list": "def reorderList(self, head: Optional[ListNode]) -> None:",
    "remove-nth-node-from-end-of-list": "def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:",
    "copy-list-with-random-pointer": "def copyRandomList(self, head: 'Optional[Node]') -> 'Optional[Node]':",
    "add-two-numbers": "def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:",
    "linked-list-cycle": "def hasCycle(self, head: Optional[ListNode]) -> bool:",
    "find-the-duplicate-number": "def findDuplicate(self, nums: List[int]) -> int:",
    "merge-k-sorted-lists": "def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:",
    "reverse-nodes-in-k-group": "def reverseKGroup(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:",
    "invert-binary-tree": "def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:",
    "maximum-depth-of-binary-tree": "def maxDepth(self, root: Optional[TreeNode]) -> int:",
    "diameter-of-binary-tree": "def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:",
    "balanced-binary-tree": "def isBalanced(self, root: Optional[TreeNode]) -> bool:",
    "same-tree": "def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:",
    "subtree-of-another-tree": "def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool:",
    "lowest-common-ancestor-of-a-binary-search-tree": "def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':",
    "binary-tree-level-order-traversal": "def levelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:",
    "binary-tree-right-side-view": "def rightSideView(self, root: Optional[TreeNode]) -> List[int]:",
    "count-good-nodes-in-binary-tree": "def goodNodes(self, root: TreeNode) -> int:",
    "validate-binary-search-tree": "def isValidBST(self, root: Optional[TreeNode]) -> bool:",
    "kth-smallest-element-in-a-bst": "def kthSmallest(self, root: Optional[TreeNode], k: int) -> int:",
    "construct-binary-tree-from-preorder-and-inorder-traversal": "def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:",
    "binary-tree-maximum-path-sum": "def maxPathSum(self, root: Optional[TreeNode]) -> int:",
    "last-stone-weight": "def lastStoneWeight(self, stones: List[int]) -> int:",
    "k-closest-points-to-origin": "def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:",
    "kth-largest-element-in-an-array": "def findKthLargest(self, nums: List[int], k: int) -> int:",
    "task-scheduler": "def leastInterval(self, tasks: List[str], n: int) -> int:",
    "subsets": "def subsets(self, nums: List[int]) -> List[List[int]]:",
    "combination-sum": "def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:",
    "permutations": "def permute(self, nums: List[int]) -> List[List[int]]:",
    "subsets-ii": "def subsetsWithDup(self, nums: List[int]) -> List[List[int]]:",
    "combination-sum-ii": "def combinationSum2(self, candidates: List[int], target: int) -> List[List[int]]:",
    "word-search-ii": "def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:",
    "word-search": "def exist(self, board: List[List[str]], word: str) -> bool:",
    "palindrome-partitioning": "def partition(self, s: str) -> List[List[str]]:",
    "letter-combinations-of-a-phone-number": "def letterCombinations(self, digits: str) -> List[str]:",
    "n-queens": "def solveNQueens(self, n: int) -> List[List[str]]:",
    "number-of-islands": "def numIslands(self, grid: List[List[str]]) -> int:",
    "clone-graph": "def cloneGraph(self, node: Optional['Node']) -> Optional['Node']:",
    "max-area-of-island": "def maxAreaOfIsland(self, grid: List[List[int]]) -> int:",
    "pacific-atlantic-water-flow": "def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:",
    "surrounded-regions": "def solve(self, board: List[List[str]]) -> None:",
    "rotting-oranges": "def orangesRotting(self, grid: List[List[int]]) -> int:",
    "walls-and-gates": "def islandsAndTreasure(self, grid: List[List[int]]) -> None:",
    "course-schedule": "def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:",
    "course-schedule-ii": "def findOrder(self, numCourses: int, prerequisites: List[List[int]]) -> List[int]:",
    "redundant-connection": "def findRedundantConnection(self, edges: List[List[int]]) -> List[int]:",
    "number-of-connected-components-in-an-undirected-graph": "def countComponents(self, n: int, edges: List[List[int]]) -> int:",
    "graph-valid-tree": "def validTree(self, n: int, edges: List[List[int]]) -> bool:",
    "word-ladder": "def ladderLength(self, beginWord: str, endWord: str, wordList: List[str]) -> int:",
    "reconstruct-itinerary": "def findItinerary(self, tickets: List[List[str]]) -> List[str]:",
    "min-cost-to-connect-all-points": "def minCostConnectPoints(self, points: List[List[int]]) -> int:",
    "network-delay-time": "def networkDelayTime(self, times: List[List[int]], n: int, k: int) -> int:",
    "swim-in-rising-water": "def swimInWater(self, grid: List[List[int]]) -> int:",
    "alien-dictionary": "def foreignDictionary(self, words: List[str]) -> str:",
    "cheapest-flights-within-k-stops": "def findCheapestPrice(self, n: int, flights: List[List[int]], src: int, dst: int, k: int) -> int:",
    "climbing-stairs": "def climbStairs(self, n: int) -> int:",
    "min-cost-climbing-stairs": "def minCostClimbingStairs(self, cost: List[int]) -> int:",
    "house-robber": "def rob(self, nums: List[int]) -> int:",
    "house-robber-ii": "def rob(self, nums: List[int]) -> int:",
    "longest-palindromic-substring": "def longestPalindrome(self, s: str) -> str:",
    "palindromic-substrings": "def countSubstrings(self, s: str) -> int:",
    "decode-ways": "def numDecodings(self, s: str) -> int:",
    "coin-change": "def coinChange(self, coins: List[int], amount: int) -> int:",
    "maximum-product-subarray": "def maxProduct(self, nums: List[int]) -> int:",
    "word-break": "def wordBreak(self, s: str, wordDict: List[str]) -> bool:",
    "longest-increasing-subsequence": "def lengthOfLIS(self, nums: List[int]) -> int:",
    "partition-equal-subset-sum": "def canPartition(self, nums: List[int]) -> bool:",
    "unique-paths": "def uniquePaths(self, m: int, n: int) -> int:",
    "longest-common-subsequence": "def longestCommonSubsequence(self, text1: str, text2: str) -> int:",
    "best-time-to-buy-and-sell-stock-with-cooldown": "def maxProfit(self, prices: List[int]) -> int:",
    "coin-change-ii": "def change(self, amount: int, coins: List[int]) -> int:",
    "target-sum": "def findTargetSumWays(self, nums: List[int], target: int) -> int:",
    "interleaving-string": "def isInterleave(self, s1: str, s2: str, s3: str) -> bool:",
    "longest-increasing-path-in-a-matrix": "def longestIncreasingPath(self, matrix: List[List[int]]) -> int:",
    "distinct-subsequences": "def numDistinct(self, s: str, t: str) -> int:",
    "edit-distance": "def minDistance(self, word1: str, word2: str) -> int:",
    "burst-balloons": "def maxCoins(self, nums: List[int]) -> int:",
    "regular-expression-matching": "def isMatch(self, s: str, p: str) -> bool:",
    "maximum-subarray": "def maxSubArray(self, nums: List[int]) -> int:",
    "jump-game": "def canJump(self, nums: List[int]) -> bool:",
    "jump-game-ii": "def jump(self, nums: List[int]) -> int:",
    "gas-station": "def canCompleteCircuit(self, gas: List[int], cost: List[int]) -> int:",
    "hand-of-straights": "def isNStraightHand(self, hand: List[int], groupSize: int) -> bool:",
    "merge-triplets-to-form-target-triplet": "def mergeTriplets(self, triplets: List[List[int]], target: List[int]) -> bool:",
    "partition-labels": "def partitionLabels(self, s: str) -> List[int]:",
    "valid-parenthesis-string": "def checkValidString(self, s: str) -> bool:",
    "insert-interval": "def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:",
    "merge-intervals": "def merge(self, intervals: List[List[int]]) -> List[List[int]]:",
    "non-overlapping-intervals": "def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:",
    "meeting-rooms": "def canAttendMeetings(self, intervals: List[Interval]) -> bool:",
    "meeting-rooms-ii": "def minMeetingRooms(self, intervals: List[Interval]) -> int:",
    "minimum-interval-to-include-each-query": "def minInterval(self, intervals: List[List[int]], queries: List[int]) -> List[int]:",
    "rotate-image": "def rotate(self, matrix: List[List[int]]) -> None:",
    "spiral-matrix": "def spiralOrder(self, matrix: List[List[int]]) -> List[int]:",
    "set-matrix-zeroes": "def setZeroes(self, matrix: List[List[int]]) -> None:",
    "happy-number": "def isHappy(self, n: int) -> bool:",
    "plus-one": "def plusOne(self, digits: List[int]) -> List[int]:",
    "pow-x-n": "def myPow(self, x: float, n: int) -> float:",
    "multiply-strings": "def multiply(self, num1: str, num2: str) -> str:",
    "single-number": "def singleNumber(self, nums: List[int]) -> int:",
    "number-of-1-bits": "def hammingWeight(self, n: int) -> int:",
    "counting-bits": "def countBits(self, n: int) -> List[int]:",
    "reverse-bits": "def reverseBits(self, n: int) -> int:",
    "missing-number": "def missingNumber(self, nums: List[int]) -> int:",
    "sum-of-two-integers": "def getSum(self, a: int, b: int) -> int:",
    "reverse-integer": "def reverse(self, x: int) -> int:",
}


JAVA_SIGNATURES = {
    "same-tree": "public boolean isSameTree(TreeNode p, TreeNode q)",
}


JAVA_SIGNATURES.update({
    "contains-duplicate": "public boolean hasDuplicate(int[] nums)",
    "valid-anagram": "public boolean isAnagram(String s, String t)",
    "two-sum": "public int[] twoSum(int[] nums, int target)",
    "group-anagrams": "public List<List<String>> groupAnagrams(String[] strs)",
    "top-k-frequent-elements": "public int[] topKFrequent(int[] nums, int k)",
    "product-of-array-except-self": "public int[] productExceptSelf(int[] nums)",
    "valid-sudoku": "public boolean isValidSudoku(char[][] board)",
    "longest-consecutive-sequence": "public int longestConsecutive(int[] nums)",
    "valid-palindrome": "public boolean isPalindrome(String s)",
    "two-sum-ii-input-array-is-sorted": "public int[] twoSum(int[] numbers, int target)",
    "3sum": "public List<List<Integer>> threeSum(int[] nums)",
    "container-with-most-water": "public int maxArea(int[] height)",
    "trapping-rain-water": "public int trap(int[] height)",
    "best-time-to-buy-and-sell-stock": "public int maxProfit(int[] prices)",
    "longest-substring-without-repeating-characters": "public int lengthOfLongestSubstring(String s)",
    "longest-repeating-character-replacement": "public int characterReplacement(String s, int k)",
    "permutation-in-string": "public boolean checkInclusion(String s1, String s2)",
    "minimum-window-substring": "public String minWindow(String s, String t)",
    "sliding-window-maximum": "public int[] maxSlidingWindow(int[] nums, int k)",
    "valid-parentheses": "public boolean isValid(String s)",
    "evaluate-reverse-polish-notation": "public int evalRPN(String[] tokens)",
    "generate-parentheses": "public List<String> generateParenthesis(int n)",
    "daily-temperatures": "public int[] dailyTemperatures(int[] temperatures)",
    "car-fleet": "public int carFleet(int target, int[] position, int[] speed)",
    "largest-rectangle-in-histogram": "public int largestRectangleArea(int[] heights)",
    "binary-search": "public int search(int[] nums, int target)",
    "search-a-2d-matrix": "public boolean searchMatrix(int[][] matrix, int target)",
    "koko-eating-bananas": "public int minEatingSpeed(int[] piles, int h)",
    "search-in-rotated-sorted-array": "public int search(int[] nums, int target)",
    "find-minimum-in-rotated-sorted-array": "public int findMin(int[] nums)",
    "median-of-two-sorted-arrays": "public double findMedianSortedArrays(int[] nums1, int[] nums2)",
    "reverse-linked-list": "public ListNode reverseList(ListNode head)",
    "merge-two-sorted-lists": "public ListNode mergeTwoLists(ListNode list1, ListNode list2)",
    "reorder-list": "public void reorderList(ListNode head)",
    "remove-nth-node-from-end-of-list": "public ListNode removeNthFromEnd(ListNode head, int n)",
    "copy-list-with-random-pointer": "public Node copyRandomList(Node head)",
    "add-two-numbers": "public ListNode addTwoNumbers(ListNode l1, ListNode l2)",
    "linked-list-cycle": "public boolean hasCycle(ListNode head)",
    "find-the-duplicate-number": "public int findDuplicate(int[] nums)",
    "merge-k-sorted-lists": "public ListNode mergeKLists(ListNode[] lists)",
    "reverse-nodes-in-k-group": "public ListNode reverseKGroup(ListNode head, int k)",
    "invert-binary-tree": "public TreeNode invertTree(TreeNode root)",
    "maximum-depth-of-binary-tree": "public int maxDepth(TreeNode root)",
    "diameter-of-binary-tree": "public int diameterOfBinaryTree(TreeNode root)",
    "balanced-binary-tree": "public boolean isBalanced(TreeNode root)",
    "subtree-of-another-tree": "public boolean isSubtree(TreeNode root, TreeNode subRoot)",
    "lowest-common-ancestor-of-a-binary-search-tree": "public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q)",
    "binary-tree-level-order-traversal": "public List<List<Integer>> levelOrder(TreeNode root)",
    "binary-tree-right-side-view": "public List<Integer> rightSideView(TreeNode root)",
    "count-good-nodes-in-binary-tree": "public int goodNodes(TreeNode root)",
    "validate-binary-search-tree": "public boolean isValidBST(TreeNode root)",
    "kth-smallest-element-in-a-bst": "public int kthSmallest(TreeNode root, int k)",
    "construct-binary-tree-from-preorder-and-inorder-traversal": "public TreeNode buildTree(int[] preorder, int[] inorder)",
    "binary-tree-maximum-path-sum": "public int maxPathSum(TreeNode root)",
    "last-stone-weight": "public int lastStoneWeight(int[] stones)",
    "k-closest-points-to-origin": "public int[][] kClosest(int[][] points, int k)",
    "kth-largest-element-in-an-array": "public int findKthLargest(int[] nums, int k)",
    "task-scheduler": "public int leastInterval(char[] tasks, int n)",
    "subsets": "public List<List<Integer>> subsets(int[] nums)",
    "combination-sum": "public List<List<Integer>> combinationSum(int[] candidates, int target)",
    "permutations": "public List<List<Integer>> permute(int[] nums)",
    "subsets-ii": "public List<List<Integer>> subsetsWithDup(int[] nums)",
    "combination-sum-ii": "public List<List<Integer>> combinationSum2(int[] candidates, int target)",
    "word-search-ii": "public List<String> findWords(char[][] board, String[] words)",
    "word-search": "public boolean exist(char[][] board, String word)",
    "palindrome-partitioning": "public List<List<String>> partition(String s)",
    "letter-combinations-of-a-phone-number": "public List<String> letterCombinations(String digits)",
    "n-queens": "public List<List<String>> solveNQueens(int n)",
    "number-of-islands": "public int numIslands(char[][] grid)",
    "clone-graph": "public Node cloneGraph(Node node)",
    "max-area-of-island": "public int maxAreaOfIsland(int[][] grid)",
    "pacific-atlantic-water-flow": "public List<List<Integer>> pacificAtlantic(int[][] heights)",
    "surrounded-regions": "public void solve(char[][] board)",
    "rotting-oranges": "public int orangesRotting(int[][] grid)",
    "walls-and-gates": "public void islandsAndTreasure(int[][] grid)",
    "course-schedule": "public boolean canFinish(int numCourses, int[][] prerequisites)",
    "course-schedule-ii": "public int[] findOrder(int numCourses, int[][] prerequisites)",
    "redundant-connection": "public int[] findRedundantConnection(int[][] edges)",
    "number-of-connected-components-in-an-undirected-graph": "public int countComponents(int n, int[][] edges)",
    "graph-valid-tree": "public boolean validTree(int n, int[][] edges)",
    "word-ladder": "public int ladderLength(String beginWord, String endWord, List<String> wordList)",
    "reconstruct-itinerary": "public List<String> findItinerary(List<List<String>> tickets)",
    "min-cost-to-connect-all-points": "public int minCostConnectPoints(int[][] points)",
    "network-delay-time": "public int networkDelayTime(int[][] times, int n, int k)",
    "swim-in-rising-water": "public int swimInWater(int[][] grid)",
    "alien-dictionary": "public String foreignDictionary(String[] words)",
    "cheapest-flights-within-k-stops": "public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k)",
    "climbing-stairs": "public int climbStairs(int n)",
    "min-cost-climbing-stairs": "public int minCostClimbingStairs(int[] cost)",
    "house-robber": "public int rob(int[] nums)",
    "house-robber-ii": "public int rob(int[] nums)",
    "longest-palindromic-substring": "public String longestPalindrome(String s)",
    "palindromic-substrings": "public int countSubstrings(String s)",
    "decode-ways": "public int numDecodings(String s)",
    "coin-change": "public int coinChange(int[] coins, int amount)",
    "maximum-product-subarray": "public int maxProduct(int[] nums)",
    "word-break": "public boolean wordBreak(String s, List<String> wordDict)",
    "longest-increasing-subsequence": "public int lengthOfLIS(int[] nums)",
    "partition-equal-subset-sum": "public boolean canPartition(int[] nums)",
    "unique-paths": "public int uniquePaths(int m, int n)",
    "longest-common-subsequence": "public int longestCommonSubsequence(String text1, String text2)",
    "best-time-to-buy-and-sell-stock-with-cooldown": "public int maxProfit(int[] prices)",
    "coin-change-ii": "public int change(int amount, int[] coins)",
    "target-sum": "public int findTargetSumWays(int[] nums, int target)",
    "interleaving-string": "public boolean isInterleave(String s1, String s2, String s3)",
    "longest-increasing-path-in-a-matrix": "public int longestIncreasingPath(int[][] matrix)",
    "distinct-subsequences": "public int numDistinct(String s, String t)",
    "edit-distance": "public int minDistance(String word1, String word2)",
    "burst-balloons": "public int maxCoins(int[] nums)",
    "regular-expression-matching": "public boolean isMatch(String s, String p)",
    "maximum-subarray": "public int maxSubArray(int[] nums)",
    "jump-game": "public boolean canJump(int[] nums)",
    "jump-game-ii": "public int jump(int[] nums)",
    "gas-station": "public int canCompleteCircuit(int[] gas, int[] cost)",
    "hand-of-straights": "public boolean isNStraightHand(int[] hand, int groupSize)",
    "merge-triplets-to-form-target-triplet": "public boolean mergeTriplets(int[][] triplets, int[] target)",
    "partition-labels": "public List<Integer> partitionLabels(String s)",
    "valid-parenthesis-string": "public boolean checkValidString(String s)",
    "insert-interval": "public int[][] insert(int[][] intervals, int[] newInterval)",
    "merge-intervals": "public int[][] merge(int[][] intervals)",
    "non-overlapping-intervals": "public int eraseOverlapIntervals(int[][] intervals)",
    "meeting-rooms": "public boolean canAttendMeetings(List<Interval> intervals)",
    "meeting-rooms-ii": "public int minMeetingRooms(List<Interval> intervals)",
    "minimum-interval-to-include-each-query": "public int[] minInterval(int[][] intervals, int[] queries)",
    "rotate-image": "public void rotate(int[][] matrix)",
    "spiral-matrix": "public List<Integer> spiralOrder(int[][] matrix)",
    "set-matrix-zeroes": "public void setZeroes(int[][] matrix)",
    "happy-number": "public boolean isHappy(int n)",
    "plus-one": "public int[] plusOne(int[] digits)",
    "pow-x-n": "public double myPow(double x, int n)",
    "multiply-strings": "public String multiply(String num1, String num2)",
    "single-number": "public int singleNumber(int[] nums)",
    "number-of-1-bits": "public int hammingWeight(int n)",
    "counting-bits": "public int[] countBits(int n)",
    "reverse-bits": "public int reverseBits(int n)",
    "missing-number": "public int missingNumber(int[] nums)",
    "sum-of-two-integers": "public int getSum(int a, int b)",
    "reverse-integer": "public int reverse(int x)",
})


PYTHON_CLASS_STARTERS = {
    "min-stack": """class MinStack:
    def __init__(self):
        raise NotImplementedError

    def push(self, val: int) -> None:
        raise NotImplementedError

    def pop(self) -> None:
        raise NotImplementedError

    def top(self) -> int:
        raise NotImplementedError

    def getMin(self) -> int:
        raise NotImplementedError
""",
    "time-based-key-value-store": """class TimeMap:
    def __init__(self):
        raise NotImplementedError

    def set(self, key: str, value: str, timestamp: int) -> None:
        raise NotImplementedError

    def get(self, key: str, timestamp: int) -> str:
        raise NotImplementedError
""",
    "lru-cache": """class LRUCache:
    def __init__(self, capacity: int):
        raise NotImplementedError

    def get(self, key: int) -> int:
        raise NotImplementedError

    def put(self, key: int, value: int) -> None:
        raise NotImplementedError
""",
    "implement-trie-prefix-tree": """class Trie:
    def __init__(self):
        raise NotImplementedError

    def insert(self, word: str) -> None:
        raise NotImplementedError

    def search(self, word: str) -> bool:
        raise NotImplementedError

    def startsWith(self, prefix: str) -> bool:
        raise NotImplementedError
""",
    "design-add-and-search-words-data-structure": """class WordDictionary:
    def __init__(self):
        raise NotImplementedError

    def addWord(self, word: str) -> None:
        raise NotImplementedError

    def search(self, word: str) -> bool:
        raise NotImplementedError
""",
    "kth-largest-element-in-a-stream": """from typing import List


class KthLargest:
    def __init__(self, k: int, nums: List[int]):
        raise NotImplementedError

    def add(self, val: int) -> int:
        raise NotImplementedError
""",
    "design-twitter": """from typing import List


class Twitter:
    def __init__(self):
        raise NotImplementedError

    def postTweet(self, userId: int, tweetId: int) -> None:
        raise NotImplementedError

    def getNewsFeed(self, userId: int) -> List[int]:
        raise NotImplementedError

    def follow(self, followerId: int, followeeId: int) -> None:
        raise NotImplementedError

    def unfollow(self, followerId: int, followeeId: int) -> None:
        raise NotImplementedError
""",
    "find-median-from-data-stream": """class MedianFinder:
    def __init__(self):
        raise NotImplementedError

    def addNum(self, num: int) -> None:
        raise NotImplementedError

    def findMedian(self) -> float:
        raise NotImplementedError
""",
    "serialize-and-deserialize-binary-tree": """from __future__ import annotations
from typing import Optional


# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

class Codec:
    def serialize(self, root: Optional[TreeNode]) -> str:
        raise NotImplementedError

    def deserialize(self, data: str) -> Optional[TreeNode]:
        raise NotImplementedError
""",
    "detect-squares": """from typing import List


class DetectSquares:
    def __init__(self):
        raise NotImplementedError

    def add(self, point: List[int]) -> None:
        raise NotImplementedError

    def count(self, point: List[int]) -> int:
        raise NotImplementedError
""",
}


JAVA_CLASS_STARTERS = {
    "min-stack": """class MinStack {
    public MinStack() {
        throw new UnsupportedOperationException("Not implemented");
    }

    public void push(int val) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public void pop() {
        throw new UnsupportedOperationException("Not implemented");
    }

    public int top() {
        throw new UnsupportedOperationException("Not implemented");
    }

    public int getMin() {
        throw new UnsupportedOperationException("Not implemented");
    }
}
""",
    "time-based-key-value-store": """class TimeMap {
    public TimeMap() {
        throw new UnsupportedOperationException("Not implemented");
    }

    public void set(String key, String value, int timestamp) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public String get(String key, int timestamp) {
        throw new UnsupportedOperationException("Not implemented");
    }
}
""",
    "lru-cache": """class LRUCache {
    public LRUCache(int capacity) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public int get(int key) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public void put(int key, int value) {
        throw new UnsupportedOperationException("Not implemented");
    }
}
""",
    "implement-trie-prefix-tree": """class Trie {
    public Trie() {
        throw new UnsupportedOperationException("Not implemented");
    }

    public void insert(String word) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public boolean search(String word) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public boolean startsWith(String prefix) {
        throw new UnsupportedOperationException("Not implemented");
    }
}
""",
    "design-add-and-search-words-data-structure": """class WordDictionary {
    public WordDictionary() {
        throw new UnsupportedOperationException("Not implemented");
    }

    public void addWord(String word) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public boolean search(String word) {
        throw new UnsupportedOperationException("Not implemented");
    }
}
""",
    "kth-largest-element-in-a-stream": """class KthLargest {
    public KthLargest(int k, int[] nums) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public int add(int val) {
        throw new UnsupportedOperationException("Not implemented");
    }
}
""",
    "design-twitter": """class Twitter {
    public Twitter() {
        throw new UnsupportedOperationException("Not implemented");
    }

    public void postTweet(int userId, int tweetId) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public List<Integer> getNewsFeed(int userId) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public void follow(int followerId, int followeeId) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public void unfollow(int followerId, int followeeId) {
        throw new UnsupportedOperationException("Not implemented");
    }
}
""",
    "find-median-from-data-stream": """class MedianFinder {
    public MedianFinder() {
        throw new UnsupportedOperationException("Not implemented");
    }

    public void addNum(int num) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public double findMedian() {
        throw new UnsupportedOperationException("Not implemented");
    }
}
""",
    "serialize-and-deserialize-binary-tree": """/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode(int x) { val = x; }
 * }
 */
class Codec {
    public String serialize(TreeNode root) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public TreeNode deserialize(String data) {
        throw new UnsupportedOperationException("Not implemented");
    }
}
""",
    "detect-squares": """class DetectSquares {
    public DetectSquares() {
        throw new UnsupportedOperationException("Not implemented");
    }

    public void add(int[] point) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public int count(int[] point) {
        throw new UnsupportedOperationException("Not implemented");
    }
}
""",
}


def neetcode_blank_java_bodies(source: str) -> str:
    return source.replace('        throw new UnsupportedOperationException("Not implemented");', "        ")


SUPPORT_COMMENTS_PY = {
    "listnode": """# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
""",
    "treenode": """# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
""",
    "graphnode": """# Definition for a Node.
# class Node:
#     def __init__(self, val = 0, neighbors = None):
#         self.val = val
#         self.neighbors = neighbors if neighbors is not None else []
""",
    "randomnode": """# Definition for a Node.
# class Node:
#     def __init__(self, x: int, next: 'Node' = None, random: 'Node' = None):
#         self.val = int(x)
#         self.next = next
#         self.random = random
""",
    "interval": """# Definition of Interval:
# class Interval:
#     def __init__(self, start: int = 0, end: int = 0):
#         self.start = start
#         self.end = end
""",
}


SUPPORT_COMMENTS_JAVA = {
    "listnode": """/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */
""",
    "treenode": """/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
""",
    "graphnode": """/**
 * Definition for a Node.
 * class Node {
 *     public int val;
 *     public List<Node> neighbors;
 *     public Node() { val = 0; neighbors = new ArrayList<Node>(); }
 *     public Node(int _val) { val = _val; neighbors = new ArrayList<Node>(); }
 *     public Node(int _val, ArrayList<Node> _neighbors) { val = _val; neighbors = _neighbors; }
 * }
 */
""",
    "randomnode": """/**
 * Definition for a Node.
 * class Node {
 *     int val;
 *     Node next;
 *     Node random;
 *     public Node(int val) {
 *         this.val = val;
 *         this.next = null;
 *         this.random = null;
 *     }
 * }
 */
""",
    "interval": """/**
 * Definition of Interval:
 * public class Interval {
 *     public int start, end;
 *     public Interval(int start, int end) {
 *         this.start = start;
 *         this.end = end;
 *     }
 * }
 */
""",
}


def build_python_starter(slug: str) -> str:
    if slug == "encode-and-decode-strings":
        return """from typing import List


class Solution:
    def encode(self, strs: List[str]) -> str:
        raise NotImplementedError

    def decode(self, s: str) -> List[str]:
        raise NotImplementedError
"""
    if slug in PYTHON_CLASS_STARTERS:
        return PYTHON_CLASS_STARTERS[slug]
    signature = PYTHON_SIGNATURES[slug]
    support = SUPPORT_KIND.get(slug)
    lines = ["from __future__ import annotations", "from typing import List, Optional", ""]
    if support:
        lines.extend([SUPPORT_COMMENTS_PY[support].rstrip(), ""])
    lines.extend(["class Solution:", f"    {signature}", "        raise NotImplementedError", ""])
    return "\n".join(lines)


def build_java_starter(slug: str) -> str:
    if slug == "encode-and-decode-strings":
        return neetcode_blank_java_bodies("""class Solution {
    public String encode(List<String> strs) {
        throw new UnsupportedOperationException("Not implemented");
    }

    public List<String> decode(String str) {
        throw new UnsupportedOperationException("Not implemented");
    }
}
""")
    if slug in JAVA_CLASS_STARTERS:
        return neetcode_blank_java_bodies(JAVA_CLASS_STARTERS[slug])
    signature = JAVA_SIGNATURES[slug]
    support = SUPPORT_KIND.get(slug)
    lines = []
    if support:
        lines.extend([SUPPORT_COMMENTS_JAVA[support].rstrip(), ""])
    lines.extend([
        "class Solution {",
        f"    {signature} {{",
        "        ",
        "    }",
        "}",
        "",
    ])
    return "\n".join(lines)


def starter_templates(slugs: list[str]) -> dict:
    """Return full browser/desktop starter templates for the requested slugs."""
    return {
        "python": {slug: build_python_starter(slug) for slug in slugs if slug in PYTHON_SIGNATURES or slug in PYTHON_CLASS_STARTERS or slug == "encode-and-decode-strings"},
        "java": {slug: build_java_starter(slug) for slug in slugs if slug in JAVA_SIGNATURES or slug in JAVA_CLASS_STARTERS or slug == "encode-and-decode-strings"},
    }
