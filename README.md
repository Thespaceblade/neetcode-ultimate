<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset=".github/images/cover.jpg">
  <source type="image/avif" srcset=".github/images/cover.avif">
  <img src=".github/images/cover.webp" width="100%" alt="NeetCode Ultimate: a local course player for data structures and algorithms">
</picture>

<p align="center">A local course player and practice workspace for data structures and algorithms.</p>

<img src=".github/images/roadmap.jpg" width="100%" alt="NeetCode Ultimate">

**Agents / Windows setup:** see [`AGENTS.md`](AGENTS.md). **Sharing the app with a friend:** see [`docs/DISTRIBUTION.md`](docs/DISTRIBUTION.md).

Open `course.html` to use the local NeetCode-style lesson player. The top-nav **Courses** tab now opens a catalog of every course in `../` (DSA, System Design for Beginners, System Design Interview 2022, OOD Interviews 2023); pick a card to load that course into the sidebar + player.

Or launch the desktop app:
`open "$HOME/Applications/NeetCode Ultimate.app"`

Folders:
- `lessons/` - your notes and Python implementations, grouped by module
- `lessons/*/*/problems/` - lesson-local problem lists and links, matching the course guide
- `practice/leetcode/` - one solution stub per LeetCode problem
- `practice/java/` - Java solution stubs used by the desktop coding workspace
- `practice/run.py` and `practice/run_java.py` - local test runners for IDE-style feedback
- `data/neetcode150.js` - generated local Roadmap / NeetCode 150 problem data
- `data/courses.js` - registry of every course shown in the Courses catalog (DSA + the 3 video-only sibling courses)
- `assets/videos/` - symlinks to the extracted course videos
- `reference/python/` - symlinks to bundled Python reference code
- `source/` - extracted original course files kept for video/reference assets

## Adding another course to the Courses catalog

The Courses tab is driven by the `window.COURSES` array in `data/courses.js`. Each entry looks like:

```js
{
  id: "my-course",                 // also the URL prefix: #<id>/<lessonSlug>
  title: "My Course Title",
  subtitle: "Source / instructor",
  description: "One-line course pitch.",
  kind: "video",                   // "dsa" enables the problems/coding/article panels
  thumbnail: "desktop/neetcode-ultimate.png",
  lessons: [
    { number: 1, slug: "01-intro", module: "MY COURSE", title: "Intro",
      video: "../my-course/lessons/01-intro.mp4", problems: [], references: [] },
    // ...
  ],
}
```

Drop the new course's videos in a sibling folder under `../`, register it in `data/courses.js`, and it shows up as a card on the catalog. Lesson progress for each course is stored separately under `state.tasks["<courseId>:<slug>:task:<key>"]`.

Run local tests from this folder:

```bash
python3 practice/run.py remove-element
python3 practice/run.py valid-parentheses
python3 practice/run.py all
python3 practice/run_java.py contains-duplicate
```

If links need rebuilding, run:
`python3 scripts/link_assets_from_source.py source`

If lesson files or problem links need rebuilding, run:
`python3 scripts/create_study_files.py`

If the NeetCode 150 roadmap data needs rebuilding from a clone of `dipjul/NeetCode-150`, run:
`python3 scripts/import_neetcode150.py /path/to/NeetCode-150/README.md`

Desktop app commands:

```bash
npm start
npm run make:icon
npm run make:mac              # macOS lightweight launcher
npm run make:mac:self-contained
npm run make:win              # Windows lightweight launcher (run on Windows)
npm run make:win:self-contained
```

`make:mac` / `make:win` build a lightweight launcher pointed at this course folder (set `desktop/course-root.json` from `desktop/course-root.json.example`).

`make:mac:self-contained` / `make:win:self-contained` build a larger bundle with course files, videos, references, and practice stubs included (requires `source/` present before packing).

## Auto-push solutions to GitHub

Replicates LeetCode's old "Sync to GitHub" feature: run a problem locally, and if all tests pass, only the solution file gets committed and pushed.

One-time setup (create the repo on GitHub first, then):

```bash
git remote add origin git@github.com:<you>/neetcode-dsa-beginners.git
git push -u origin main
```

Daily use, either manual or watcher-based:

```bash
npm run solve -- two-sum                # runs tests; on green, commits + pushes just the solution file
npm run solve -- two-sum -- --no-push   # commit only, skip push
npm run watch:solve                     # leave running in a side terminal; save a file and it auto-runs
```

`solve.py` only stages the specific solution file(s) under `practice/leetcode/` or `practice/java/`, so unrelated WIP edits (e.g. `course.js`) stay out of the commit. Re-running on an already-pushed solution is a no-op.
