# 28. Hash Implementation

## Goal
- Build a hash map from scratch so the "magic" of O(1) lookup becomes concrete.

## Key Ideas
- Hash function maps keys into bucket indices: `index = hash(key) % capacity`.
- Collisions are unavoidable; handle them with separate chaining or open addressing.
- Resize (rehash everything) when the load factor exceeds a threshold (commonly 0.5 - 0.75).

## Implementation Notes
- Separate chaining stores a list per bucket; open addressing probes nearby buckets.
- Always grow capacity to a prime or power of two to keep distribution healthy.

## Complexity
- Time: insert/lookup expected O(1), worst O(n)
- Space: O(n)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
