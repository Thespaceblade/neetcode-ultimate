# 12. Merge Sort

## Goal
- Sort by divide and conquer: split the array in half, sort each half, merge them.

## Key Ideas
- Splitting is log n deep; each level merges a total of n elements.
- Merging two sorted arrays into one is a linear two-pointer walk.
- Stable, with predictable O(n log n) behavior on any input.

## Implementation Notes
- Allocate a single auxiliary buffer once instead of per recursion to reduce allocation overhead.
- For linked lists, merge sort is the natural choice: no random access needed.

## Complexity
- Time: O(n log n) best/average/worst
- Space: O(n) for the auxiliary buffer

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
