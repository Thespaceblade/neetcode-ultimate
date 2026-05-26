# 16. Search Range

## Goal
- Extend binary search to a monotonic boolean predicate, not just exact-match lookups.

## Key Ideas
- Many problems reduce to "find the smallest x such that f(x) is true".
- The predicate must be monotonic (false, false, ..., true, true), otherwise binary search does not apply.
- Examples: square root, capacity to ship in D days, minimum eating speed.

## Implementation Notes
- Set `lo` and `hi` to the smallest and largest plausible answers.
- After the loop, `lo == hi` is the boundary; verify it really satisfies the predicate.

## Complexity
- Time: O(log range * cost of predicate)
- Space: O(1)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
