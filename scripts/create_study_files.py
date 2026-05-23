#!/usr/bin/env python3
"""Create local notes, implementation, and LeetCode files used by course.html."""

from __future__ import annotations

import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
COURSE_JS = ROOT / "course.js"
LEETCODE_DIR = ROOT / "practice" / "leetcode"


def lesson_blocks(text: str) -> list[str]:
    marker = "const LESSONS = ["
    marker_index = text.find(marker)
    if marker_index == -1:
        return []

    text = text[marker_index + len(marker):]
    blocks: list[str] = []
    depth = 0
    start = None

    for index, char in enumerate(text):
        if char == "{":
            if depth == 0:
                start = index
            depth += 1
        elif char == "}":
            depth -= 1
            if depth == 0 and start is not None:
                blocks.append(text[start:index + 1])
                start = None
        elif char == "]" and depth == 0:
            break

    return blocks


def quoted(block: str, key: str) -> str | None:
    match = re.search(rf'{key}:\s*"([^"]+)"', block)
    return match.group(1) if match else None


def number(block: str) -> int:
    match = re.search(r"number:\s*(\d+)", block)
    if not match:
        raise ValueError(f"Missing lesson number in block: {block[:80]}")
    return int(match.group(1))


def problems(block: str) -> list[tuple[str, str]]:
    return re.findall(r'problem\("([^"]+)",\s*"([^"]+)"\)', block)


def write_once(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if not path.exists():
        path.write_text(text)


def note_template(lesson_number: int, title: str) -> str:
    return f"""# {lesson_number:02d}. {title}

## Goal
-

## Key Ideas
-

## Implementation Notes
-

## Complexity
- Time:
- Space:

## Mistakes
-

## Review
- [ ] Re-implement without looking
- [ ] Explain out loud
- [ ] Re-solve missed problems
"""


def implementation_template(lesson_number: int, title: str) -> str:
    return f'''"""
{lesson_number:02d}. {title}

Write this from memory after watching the lesson.
Only check the reference after a serious attempt.
"""


'''


def leetcode_template(title: str, slug: str, lesson_titles: list[str]) -> str:
    lessons = ", ".join(lesson_titles)
    return f'''"""
LeetCode: {title}
URL: https://leetcode.com/problems/{slug}/
Lesson(s): {lessons}

Paste the official LeetCode starter signature below, then solve it.
"""


'''


def main() -> None:
    text = COURSE_JS.read_text()
    blocks = lesson_blocks(text)
    problem_to_lessons: dict[str, tuple[str, list[str]]] = {}

    for block in blocks:
        lesson_number = number(block)
        title = quoted(block, "title") or f"Lesson {lesson_number}"
        notes = quoted(block, "notes")
        implementation = quoted(block, "implementation")

        if notes:
            write_once(ROOT / notes, note_template(lesson_number, title))
        if implementation:
            write_once(ROOT / implementation, implementation_template(lesson_number, title))

        for problem_title, slug in problems(block):
            stored_title, lessons = problem_to_lessons.setdefault(slug, (problem_title, []))
            lessons.append(f"{lesson_number:02d}. {title}")

    index_lines = [
        "# LeetCode Index",
        "",
        "Use the course player for lesson order. Check off solved problems here too if useful.",
        "",
    ]

    for slug in sorted(problem_to_lessons):
        title, lessons = problem_to_lessons[slug]
        write_once(LEETCODE_DIR / f"{slug}.py", leetcode_template(title, slug, lessons))
        index_lines.append(f"- [ ] [{title}](https://leetcode.com/problems/{slug}/) - [solution]({slug}.py) - {', '.join(lessons)}")

    write_once(LEETCODE_DIR / "_index.md", "\n".join(index_lines) + "\n")

    print(f"Lessons: {len(blocks)}")
    print(f"Unique LeetCode files: {len(problem_to_lessons)}")
    print(f"Workspace: {ROOT}")


if __name__ == "__main__":
    main()
