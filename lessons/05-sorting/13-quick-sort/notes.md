# 13. Quick Sort

## Goal
- Sort in place by partitioning around a pivot, then recursing on each side.

## Key Ideas
- Choose a pivot; move smaller elements left and larger ones right (partition).
- Recurse on the left and right partitions; the pivot is already in its final spot.
- Average O(n log n), but worst case O(n^2) when the pivot is consistently bad.

## Implementation Notes
- Use a randomized or median-of-three pivot to avoid worst-case behavior on sorted input.
- For small partitions, fall back to insertion sort for a measurable speedup.

## Complexity
- Time: O(n log n) average, O(n^2) worst
- Space: O(log n) average recursion depth

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
