# 26. Heapify

## Goal
- Turn an arbitrary array into a valid heap in linear time, instead of inserting one by one.

## Key Ideas
- Walk from the last non-leaf down to index 0 and sift each node down.
- The cost is dominated by shallow levels, totaling O(n) — not O(n log n).
- Repeated pop after heapify gives an O(n log n) in-place sort (heap sort).

## Implementation Notes
- Last non-leaf is at index `(n / 2) - 1` (integer division).
- Python's `heapq.heapify` and Java's `PriorityQueue(Collection)` both use this approach.

## Complexity
- Time: heapify O(n), heap sort O(n log n)
- Space: O(1) in-place

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
