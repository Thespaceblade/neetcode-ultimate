# 22. BST Sets And Maps

## Goal
- Recognize that ordered Set and Map types in many languages are backed by balanced BSTs.

## Key Ideas
- TreeSet / TreeMap (Java), `std::set` / `std::map` (C++) give O(log n) ordered operations.
- Hash-based Set/Map give O(1) average but no ordering and no range queries.
- Use a BST-backed Set/Map when you need sorted iteration, floor/ceiling, or range scans.

## Implementation Notes
- Python's stdlib has no ordered set; use `sortedcontainers.SortedList` or `SortedDict`.
- Choose by access pattern: hashing for "is it there?", trees for "what is the nearest one?".

## Complexity
- Time: insert/erase/lookup O(log n)
- Space: O(n)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
