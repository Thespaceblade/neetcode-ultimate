# 04. Dynamic Arrays

## Goal
- Understand how a list/vector grows on demand while still giving O(1) indexed access.

## Key Ideas
- Backed by a static array plus a length and capacity counter.
- When length hits capacity, allocate a bigger buffer (usually 2x) and copy elements over.
- Doubling keeps `push` amortized O(1) even though a single resize is O(n).

## Implementation Notes
- Always grow by a constant factor, never by a constant amount, or push becomes O(n).
- Shrinking is optional; many libraries never reclaim capacity.

## Complexity
- Time: push amortized O(1), index O(1), middle insert/delete O(n)
- Space: O(n), up to 2x because of slack capacity

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
