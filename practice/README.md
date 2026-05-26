# Local Practice Runner

This is a lightweight local substitute for the online coding panel.

It cannot reproduce NeetCode or LeetCode hidden server-side tests, but it can give fast feedback in your IDE for the public-style examples and extra edge cases we add here.

## Run

From the course folder:

```bash
python3 practice/run.py remove-element
python3 practice/run.py valid-parentheses
python3 practice/run.py all
python3 practice/run_java.py contains-duplicate
```

## Solve

Write solutions in `practice/leetcode/<problem-slug>.py`.
For Java, write solutions in `practice/java/<problem-slug>.java`; the desktop app's language selector reads and saves those files.

The same files are also linked inside each lesson's `problems/` folder, so you can work from the lesson directory while keeping one canonical solution file for the test runner.

Most problems use the normal LeetCode shape:

```python
class Solution:
    def methodName(self, ...):
        ...
```

Design problems, such as `min-stack`, define the requested class directly.

## Coverage

All ~54 problems in the course have local Python tests in `practice/test_cases.py`, each one mirroring the official LeetCode public Example 1 / 2 / 3.

For problems that use non-primitive inputs/outputs, the Python runner applies transforms automatically:

- Linked-list problems (e.g. `reverse-linked-list`, `merge-two-sorted-lists`, `merge-k-sorted-lists`) accept a plain array in the test case and the runner builds a `ListNode` chain before calling your solution.
- Binary-tree problems (e.g. `binary-tree-level-order-traversal`, `path-sum`, `lowest-common-ancestor-of-a-binary-search-tree`) accept a LeetCode level-order array (with `None` for missing nodes) and the runner builds a `TreeNode` tree.
- `clone-graph` accepts a 1-indexed adjacency list and the runner builds the graph of `Node` objects.

The runner prefers your own `ListNode` / `TreeNode` / `Node` class if you paste the LeetCode starter signature into the solution file; otherwise it falls back to the defaults in `practice/helpers.py`.

A few problems (e.g. `insert-into-a-binary-search-tree`, `delete-node-in-a-bst`) accept multiple valid trees on the LeetCode judge. Local tests use the canonical example output noted in the LeetCode prompt — if your implementation produces a different but valid tree you can adjust the expected value in `test_cases.py`.

Java support currently covers primitive-typed `solution_method` problems only (int / String / int[] / String[]). Class-design and linked-list / tree / graph problems still need dedicated Java harnesses before `python3 practice/run_java.py` can fully mirror the Python runner.
