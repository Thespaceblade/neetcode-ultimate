#!/usr/bin/env python3
"""Link videos and reference code from the extracted DSA course folder."""

from __future__ import annotations

import os
import re
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PARENT = ROOT.parent
COURSE_JS = ROOT / "course.js"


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


def find_source(argv: list[str]) -> Path | None:
    if len(argv) > 1:
        candidate = Path(argv[1]).expanduser()
        return candidate if candidate.exists() else None

    search_roots = [PARENT, PARENT.parent]
    matches = []
    for search_root in search_roots:
        matches.extend(
            path for path in search_root.iterdir()
            if path.is_dir()
            and "NeetCode" in path.name
            and "Algorithms" in path.name
            and "Data Structures" in path.name
        )
    return matches[0] if matches else None


def symlink_force(target: Path, link: Path) -> None:
    link.parent.mkdir(parents=True, exist_ok=True)
    if link.exists() or link.is_symlink():
        link.unlink()
    os.symlink(os.path.relpath(target, link.parent), link)


def first_match(paths: list[Path]) -> Path | None:
    return sorted(paths, key=lambda path: len(path.parts))[0] if paths else None


def main(argv: list[str]) -> int:
    source = find_source(argv)
    if source is None:
        print("No extracted DSA course source folder found.")
        print("Put it next to the courses/ folder or pass its path:")
        print("python3 scripts/link_assets_from_source.py '/path/to/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners'")
        return 1

    blocks = lesson_blocks(COURSE_JS.read_text())
    video_count = 0
    reference_count = 0

    for block in blocks:
        lesson_number = number(block)
        slug = quoted(block, "slug")
        video_link = quoted(block, "video")
        reference_link = quoted(block, "reference")
        if not slug or not video_link:
            continue

        video = first_match(list(source.glob(f"**/{lesson_number:02d}*.mp4")))
        if video:
            symlink_force(video, ROOT / video_link)
            video_count += 1

        if reference_link:
            candidates = [
                path for path in source.glob(f"**/{lesson_number:02d}*/*PYTHON CODE.txt")
                if path.is_file()
            ]
            reference = first_match(candidates)
            if reference:
                symlink_force(reference, ROOT / reference_link)
                reference_count += 1

    print(f"Source: {source}")
    print(f"Linked videos: {video_count}")
    print(f"Linked Python references: {reference_count}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
