# 11. Insertion Sort

## Goal
- Sort by repeatedly placing the next unsorted element into its correct slot in the sorted prefix.

## Key Ideas
- Maintain the invariant that `arr[0..i]` is sorted after iteration `i`.
- Each new element is shifted left past every larger neighbor until it lands.
- Stable and in-place: equal keys keep their original order.

## Implementation Notes
- Best when input is already nearly sorted; outer loop does almost no work.
- Often used as a fallback inside hybrid sorts (e.g., Timsort) for tiny subarrays.

## Complexity
- Time: O(n^2) worst/average, O(n) best
- Space: O(1)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
