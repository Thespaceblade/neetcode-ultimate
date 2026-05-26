# 07. Doubly Linked Lists

## Goal
- Extend a linked list so each node knows both its previous and next neighbor.

## Key Ideas
- Each node holds `prev` and `next` plus a value.
- Backwards traversal becomes O(n), and removing a known node is O(1) without a separate predecessor walk.
- Use sentinel `head` and `tail` nodes so insert/remove never has null edge cases.

## Implementation Notes
- Always update four pointers when inserting between two nodes.
- Pair this list with a hash map of key to node for O(1) LRU-style operations.

## Complexity
- Time: access O(n), insert/delete given node O(1)
- Space: O(n) (extra pointer per node)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
