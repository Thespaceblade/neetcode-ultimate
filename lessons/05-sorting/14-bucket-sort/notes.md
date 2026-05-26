# 14. Bucket Sort

## Goal
- Sort in linear time when the input has a small, known range of values.

## Key Ideas
- Allocate one bucket per distinct value (or range), then count or append each element.
- Walk the buckets in order to reconstruct the sorted output.
- Not comparison-based, so it beats the O(n log n) lower bound when conditions hold.

## Implementation Notes
- Use it for things like character counts, ages, or `Sort Colors` where the alphabet is tiny.
- For continuous values, group into k buckets and sort within each bucket.

## Complexity
- Time: O(n + k) for k buckets
- Space: O(n + k)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
