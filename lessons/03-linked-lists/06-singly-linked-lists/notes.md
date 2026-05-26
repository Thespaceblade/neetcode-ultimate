# 06. Singly Linked Lists

## Goal
- Represent a sequence as a chain of nodes that only knows about the next node.

## Key Ideas
- Each node holds a value and a `next` pointer; the list ends when `next` is null.
- A `head` pointer is enough to walk the whole list.
- Inserts/removes are O(1) once you have the predecessor node, but finding it is O(n).

## Implementation Notes
- Use a dummy/sentinel head to avoid special-casing the first node.
- Reverse with three pointers: `prev`, `curr`, `next`.

## Complexity
- Time: access/search O(n), insert/delete given a node O(1)
- Space: O(n)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
