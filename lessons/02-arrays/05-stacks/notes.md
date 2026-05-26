# 05. Stacks

## Goal
- Use a LIFO container to model "last thing in is the first thing out" patterns.

## Key Ideas
- Only the top of the stack is reachable; you push on top and pop from the top.
- A dynamic array makes a great stack: append is push, pop_back is pop.
- Common uses: undo history, matching brackets, expression evaluation, DFS.

## Implementation Notes
- Track the top either with a pointer/index or by using the array's built-in length.
- `peek` (look without removing) is just `arr[len - 1]`.

## Complexity
- Time: push/pop/peek O(1) amortized
- Space: O(n)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
