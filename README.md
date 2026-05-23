# NeetCode DSA Beginners

Open `course.html` to use the local lesson player.

Folders:
- `lessons/` - your notes and Python implementations, grouped by module
- `practice/leetcode/` - one solution stub per LeetCode problem
- `practice/run.py` - local test runner for IDE-style feedback
- `assets/videos/` - symlinks to the extracted course videos
- `reference/python/` - symlinks to bundled Python reference code
- `source/` - extracted original course files kept for video/reference assets

Run local tests from this folder:

```bash
python3 practice/run.py remove-element
python3 practice/run.py valid-parentheses
python3 practice/run.py all
```

If links need rebuilding, run:
`python3 scripts/link_assets_from_source.py source`
