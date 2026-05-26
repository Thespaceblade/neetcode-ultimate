# 02. RAM

## Goal
- Build a mental model of how variables and arrays sit in memory so Big-O makes sense later.

## Key Ideas
- RAM is a giant indexed array of bytes; every variable lives at some address.
- Primitive types take a fixed number of bytes; an `int` is usually 4 bytes.
- Memory access by address is O(1); searching memory for a value is not.

## Implementation Notes
- An array stores elements back-to-back, so element `i` is at `base + i * size`.
- Pointers/references hold an address rather than the value itself.

## Complexity
- Time: address lookup O(1)
- Space: 1 unit per primitive, more for references

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
