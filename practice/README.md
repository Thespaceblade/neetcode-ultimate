# Local Practice Runner

This is a lightweight local substitute for the online coding panel.

It cannot reproduce NeetCode or LeetCode hidden server-side tests, but it can give fast feedback in your IDE for the public-style examples and extra edge cases we add here.

## Run

From the course folder:

```bash
python3 practice/run.py remove-element
python3 practice/run.py valid-parentheses
python3 practice/run.py all
```

## Solve

Write solutions in `practice/leetcode/<problem-slug>.py`.

Most problems use the normal LeetCode shape:

```python
class Solution:
    def methodName(self, ...):
        ...
```

Design problems, such as `min-stack`, define the requested class directly.

## Coverage

The runner starts with tests for the first DSA problem set:

- `remove-duplicates-from-sorted-array`
- `remove-element`
- `shuffle-the-array`
- `concatenation-of-array`
- `baseball-game`
- `valid-parentheses`
- `min-stack`

More tests can be added to `practice/test_cases.py` as you reach later lessons.
