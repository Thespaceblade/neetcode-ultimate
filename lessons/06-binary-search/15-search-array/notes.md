# 15. Search Array

## Goal
- Find a target in a sorted array in logarithmic time by halving the search space.

## Key Ideas
- Compare to the middle element and discard the half that cannot contain the target.
- Loop invariant: the answer, if any, lives in `[lo, hi]`.
- Always compute `mid = lo + (hi - lo) / 2` to avoid integer overflow.

## Implementation Notes
- Pick a single template and stick with it: closed `[lo, hi]` or half-open `[lo, hi)`.
- Make sure each iteration shrinks the range, or you will infinite loop on a 2-element window.

## Complexity
- Time: O(log n)
- Space: O(1)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
