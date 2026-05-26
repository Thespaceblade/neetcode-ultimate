# 24. Heap Properties

## Goal
- Understand the heap shape and ordering rules that make a priority queue fast.

## Key Ideas
- A binary heap is a complete binary tree stored in an array.
- Min-heap rule: every parent is less than or equal to its children. Max-heap is the mirror.
- For index `i`: parent is `(i - 1) / 2`, children are `2*i + 1` and `2*i + 2`.

## Implementation Notes
- The root (`arr[0]`) is always the min (or max), which is why `peek` is O(1).
- Heaps do not give you sorted iteration; only repeated `pop` gives sorted output.

## Complexity
- Time: peek O(1)
- Space: O(n)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
