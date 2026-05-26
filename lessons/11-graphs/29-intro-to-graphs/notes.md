# 29. Intro To Graphs

## Goal
- Get the basic vocabulary of graphs: vertices, edges, directed vs undirected, weighted vs unweighted.

## Key Ideas
- A graph is a set of vertices `V` connected by edges `E`; trees and grids are special cases.
- Representations: adjacency list (sparse, most common), adjacency matrix (dense), edge list.
- Connectivity, cycles, and reachability are answered with DFS or BFS.

## Implementation Notes
- An adjacency list is usually a `Map<Node, List<Node>>` or `List<List<Integer>>`.
- A 2D grid is implicitly a graph where each cell connects to its 4 (or 8) neighbors.

## Complexity
- Time: traversals are O(V + E)
- Space: O(V + E) for adjacency list

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
