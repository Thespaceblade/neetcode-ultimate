# 25. Push And Pop

## Goal
- Add and remove elements from a heap while preserving both the shape and the order.

## Key Ideas
- Push: append to the end, then "sift up" while it is smaller than its parent.
- Pop: swap root with the last element, shrink the array, then "sift down" the new root.
- Both operations touch only one root-to-leaf path, which is height `log n`.

## Implementation Notes
- Sift down compares against the smaller child, not whichever child you check first.
- For a fixed-size top-K problem, push then pop when size exceeds K.

## Complexity
- Time: push O(log n), pop O(log n)
- Space: O(1) extra

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
