# DSA Course

Local course-style workspace for going lesson by lesson through the DSA course.

## Start Here
- Open [course.html](course.html) in your browser.
- Use the left lesson list as the course order.
- Each lesson gives you the video slot, notes file, implementation file, and LeetCode problems.
- Progress in `course.html` is saved in your browser.

## Workflow
1. Watch the lesson video.
2. Write the implementation from memory in that lesson's `implementation.py`.
3. Solve the linked LeetCode problems in `practice/leetcode/`.
4. Fill the matching lesson `notes.md`.
5. Mark the items complete in the course player.

## Current State
- The course dashboard and study files are rebuilt.
- The extracted RAR source folder is not currently present in this directory, so video/reference links are placeholders until the source folder is put back.
- Put the extracted course folder next to `courses/`, then run `python3 scripts/link_assets_from_source.py`.

## Files
- [course.html](course.html) - local course player
- [practice/leetcode/_index.md](practice/leetcode/_index.md) - all unique problem files
- `lessons/` - module folders, lesson notes, and implementation files
- `scripts/` - helper scripts for rebuilding templates and linking source assets
