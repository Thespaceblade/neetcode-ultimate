# 32. Adjacency List

## Goal
- Represent and traverse a general graph using an adjacency list.

## Key Ideas
- For each vertex, store the list of neighbors it has an edge to.
- Memory is O(V + E), which scales for sparse graphs unlike an adjacency matrix.
- DFS, BFS, topological sort, and cycle detection all consume the same adjacency list.

## Implementation Notes
- For undirected graphs, remember to add the edge in both directions.
- Use a `HashMap<Node, List<Node>>` when the node type is arbitrary; use `List<List<Integer>>` when nodes are `0..V-1`.

## Complexity
- Time: traversal O(V + E)
- Space: O(V + E)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
