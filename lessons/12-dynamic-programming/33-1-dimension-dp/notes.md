# 33. 1 Dimension DP

## Goal
- Solve problems where the answer at index `i` depends on a few smaller indices.

## Key Ideas
- Define `dp[i]` clearly in words before writing any code.
- Find the recurrence: how does `dp[i]` relate to `dp[i-1]`, `dp[i-2]`, ...?
- If only the last few states are needed, drop the array and use a couple of variables.

## Implementation Notes
- Top-down (recursion + memo) is often easier to derive; bottom-up (iteration) is usually faster.
- Examples: Fibonacci, Climbing Stairs, House Robber.

## Complexity
- Time: O(n) (each state computed once)
- Space: O(n), often reducible to O(1)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
