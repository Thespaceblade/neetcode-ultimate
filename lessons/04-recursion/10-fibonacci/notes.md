# 10. Fibonacci

## Goal
- See why naive recursion can be exponential and how to fix it with memoization or iteration.

## Key Ideas
- `fib(n) = fib(n - 1) + fib(n - 2)` with base cases `fib(0) = 0`, `fib(1) = 1`.
- Plain recursion recomputes the same subproblems and runs in roughly O(2^n).
- Memoization or a bottom-up loop drops it to O(n).

## Implementation Notes
- Top-down: cache results by `n` in an array or map.
- Bottom-up: keep only the last two values to use O(1) space.

## Complexity
- Time: O(n) with memoization or iteration
- Space: O(n) memo, O(1) two-variable iteration

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
