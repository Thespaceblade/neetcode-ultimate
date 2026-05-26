# 21. Breadth First Search

## Goal
- Explore a tree or graph level by level, which is the right tool for shortest-hop questions.

## Key Ideas
- Use a queue: enqueue the root, then repeatedly dequeue a node and enqueue its children.
- Track the level by processing nodes in batches (`for _ in range(len(queue))`).
- In an unweighted graph, BFS finds the shortest path in number of edges.

## Implementation Notes
- For graphs, mark a node as visited when you enqueue it, not when you dequeue, or you will queue the same node multiple times.
- A deque is the right structure; a plain list `pop(0)` is O(n).

## Complexity
- Time: O(n) nodes visited
- Space: O(w) where w is the maximum width

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
