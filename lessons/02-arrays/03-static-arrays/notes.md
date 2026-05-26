# 03. Static Arrays

## Goal
- Understand how a fixed-size array sits in contiguous memory and what that buys you.

## Key Ideas
- Random access by index is O(1) because `addr = base + i * stride`.
- Size is fixed at creation; you cannot grow without allocating a new array.
- Insertion or deletion in the middle shifts elements, so it is O(n).

## Implementation Notes
- Pre-size the array to the upper bound when you know it.
- Track a separate `length` if you need a logical size smaller than capacity.

## Complexity
- Time: read/write O(1), insert/delete middle O(n)
- Space: O(n) for n elements

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
