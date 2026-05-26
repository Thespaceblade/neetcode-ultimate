# 34. 2 Dimension DP

## Goal
- Extend DP to problems where state needs two coordinates, often a grid or a pair of strings.

## Key Ideas
- Define `dp[i][j]` precisely (e.g. "number of paths to cell (i, j)").
- The recurrence usually looks at one or two neighbors: `dp[i-1][j]`, `dp[i][j-1]`, `dp[i-1][j-1]`.
- Iteration order matters: each `dp[i][j]` must be computed after its dependencies.

## Implementation Notes
- If you only need the previous row, collapse to two 1D arrays (or one with care) for O(n) space.
- Examples: Unique Paths, Longest Common Subsequence, Edit Distance.

## Complexity
- Time: O(m * n)
- Space: O(m * n), often reducible to O(n)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
