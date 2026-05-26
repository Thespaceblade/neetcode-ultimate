# 09. Factorial

## Goal
- Use factorial as the cleanest example of a recursive function with a base case and a recursive step.

## Key Ideas
- `n! = n * (n - 1)!` with base case `0! = 1`.
- Every recursion needs a base case that does not recurse, otherwise the stack overflows.
- Recursive calls cost stack frames; depth `n` uses O(n) space.

## Implementation Notes
- Write the base case first, then the recursive case; it forces you to think about termination.
- The same problem is trivially iterative with a loop; do both to see the trade-off.

## Complexity
- Time: O(n)
- Space: O(n) call stack, O(1) iterative

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
