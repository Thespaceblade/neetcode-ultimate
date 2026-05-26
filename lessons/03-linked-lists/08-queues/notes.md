# 08. Queues

## Goal
- Build a FIFO container where you enqueue at one end and dequeue at the other.

## Key Ideas
- Order is first in, first out: the opposite of a stack.
- A singly linked list with `head` and `tail` pointers gives O(1) enqueue and dequeue.
- A circular array (ring buffer) can do the same without dynamic allocation.

## Implementation Notes
- Enqueue updates `tail.next` and `tail`; dequeue advances `head`.
- Empty queue is when `head` is null; do not forget to also reset `tail`.

## Complexity
- Time: enqueue/dequeue O(1)
- Space: O(n)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
