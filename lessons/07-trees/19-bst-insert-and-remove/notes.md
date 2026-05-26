# 19. BST Insert And Remove

## Goal
- Mutate a BST without breaking the search-tree invariant.

## Key Ideas
- Insert walks down comparing values; the new node becomes a leaf in the right slot.
- Remove has three cases: no child (drop), one child (splice in the child), two children (replace with successor/predecessor).
- The inorder successor of a node with two children is the leftmost node of its right subtree.

## Implementation Notes
- Return the (possibly new) subtree root from recursive calls; it keeps parent pointers consistent.
- After replacing with the successor, recurse to delete that successor in the right subtree.

## Complexity
- Time: O(h), so O(log n) balanced, O(n) worst
- Space: O(h) recursion

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
