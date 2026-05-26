# 35. Bit Operator

## Goal
- Use bitwise operators to manipulate integers at the bit level.

## Key Ideas
- The six operators: `&` AND, `|` OR, `^` XOR, `~` NOT, `<<` left shift, `>>` right shift.
- Test bit `i`: `(x >> i) & 1`. Set: `x | (1 << i)`. Clear: `x & ~(1 << i)`. Toggle: `x ^ (1 << i)`.
- XOR tricks: `x ^ x == 0` and `x ^ 0 == x`, useful for finding the unique element.

## Implementation Notes
- `x & (x - 1)` clears the lowest set bit; loop count is the number of set bits.
- In Java, prefer `>>>` (unsigned shift) when working with bit patterns rather than signed ints.

## Complexity
- Time: O(1) per operation, O(b) for b-bit traversal
- Space: O(1)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
