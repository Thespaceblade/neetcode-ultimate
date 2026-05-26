# 23. Tree Maze (Backtracking)

## Goal
- Use DFS plus undo to enumerate all valid paths or combinations through a search space.

## Key Ideas
- Treat each decision as a tree node; recurse to try a choice, then undo it before the next.
- Prune as early as possible (invalid state, target exceeded) to avoid exploring dead branches.
- "Choose, explore, un-choose" is the canonical pattern.

## Implementation Notes
- Mutate a shared path list and pop on the way back, instead of passing fresh copies.
- For combinations, advance the start index to avoid duplicate orderings.

## Complexity
- Time: depends on the search space, often exponential
- Space: O(depth) for the recursion plus the current path

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
