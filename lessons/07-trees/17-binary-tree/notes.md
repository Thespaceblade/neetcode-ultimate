# 17. Binary Tree

## Goal
- Get comfortable with the node-and-pointers representation of a binary tree.

## Key Ideas
- Each node holds a value and up to two children: `left` and `right`.
- Trees can be balanced (height O(log n)) or degenerate (height O(n)).
- The three traversal orders are preorder, inorder, and postorder.

## Implementation Notes
- Recursion follows the structure of the tree: handle null, then left, then right.
- For iterative traversal, simulate the call stack with an explicit `Stack` or `Deque`.

## Complexity
- Time: any traversal O(n)
- Space: O(h) where h is height (recursion or explicit stack)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
