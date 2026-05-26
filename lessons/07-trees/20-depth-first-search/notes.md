# 20. Depth First Search

## Goal
- Use DFS to walk a tree (or graph) by exploring as deep as possible before backtracking.

## Key Ideas
- Three classic orders: preorder (root, left, right), inorder (left, root, right), postorder (left, right, root).
- Recursion is the natural fit; the call stack is the DFS stack.
- Inorder on a BST yields sorted values; postorder is the order to process children before the parent.

## Implementation Notes
- For an iterative version, push the right child first so the left child is processed first.
- For graphs, also track a `visited` set so cycles do not loop forever.

## Complexity
- Time: O(n) nodes visited
- Space: O(h) call stack

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
