# 30. Matrix DFS

## Goal
- Run DFS on a 2D grid by treating each cell as a node with up to four neighbors.

## Key Ideas
- Use a `dirs = [(1,0),(-1,0),(0,1),(0,-1)]` array to iterate neighbors cleanly.
- Mark cells visited by either using a separate `visited` set or by mutating the grid in place.
- DFS counts components, computes areas, or floods regions.

## Implementation Notes
- Check bounds and "blocked" cells before recursing to keep the base case simple.
- If you mutate the grid, document it; some problems forbid input mutation.

## Complexity
- Time: O(m * n) cells, each visited once
- Space: O(m * n) recursion in the worst case

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
