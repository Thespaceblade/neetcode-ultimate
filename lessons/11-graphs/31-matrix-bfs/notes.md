# 31. Matrix BFS

## Goal
- Use BFS on a grid to find shortest paths in number of steps.

## Key Ideas
- Each "step" expands a frontier of cells one move at a time.
- Mark cells visited at enqueue time so the same cell never sits in the queue twice.
- Multi-source BFS: seed the queue with every starting cell before the loop.

## Implementation Notes
- Track distance by either enqueueing `(row, col, dist)` tuples or expanding one level per outer iteration.
- For 8-directional movement, swap in a different `dirs` array.

## Complexity
- Time: O(m * n)
- Space: O(m * n) for the queue and visited set

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
