# 18. Binary Search Trees

## Goal
- Add the BST ordering invariant on top of a binary tree to get fast ordered lookups.

## Key Ideas
- For every node: all left descendants are smaller, all right descendants are larger.
- Search descends one branch at a time, halving the work on a balanced tree.
- Inorder traversal of a BST gives the values in sorted order.

## Implementation Notes
- Skewed inputs (already sorted insertion) make the tree degenerate to a linked list.
- Self-balancing variants (AVL, Red-Black) guarantee O(log n) but are not needed for this lesson.

## Complexity
- Time: search/insert/delete O(log n) balanced, O(n) worst
- Space: O(n)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
