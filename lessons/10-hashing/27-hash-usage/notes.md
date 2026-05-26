# 27. Hash Usage

## Goal
- Use hash sets and hash maps to trade O(n) space for O(1) lookups.

## Key Ideas
- A hash set answers "have I seen this value?" in expected O(1).
- A hash map associates each key with extra data (count, index, list of items, etc.).
- The classic pattern: walk the input once, ask the map a question, then store the current element.

## Implementation Notes
- Choose a Set for membership, a Map when you need a value alongside the key.
- Worst case is O(n) per operation under bad collisions, but expected O(1) for any sane hash.

## Complexity
- Time: insert/lookup expected O(1)
- Space: O(n)

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
