# Agent guide: NeetCode Ultimate

This file is for **coding agents** (Cursor, Copilot, etc.) helping someone set up or fix **NeetCode Ultimate** on a new machine—especially **Windows**.

## What this repo is

- **NeetCode Ultimate**: local Electron app + `course.html` player for NeetCode-style DSA study.
- **Entry points**: `npm start` (dev), `course.html` (browser-only, limited), packaged apps under `dist/` / `dist-contained-win/`.
- **Course root**: directory that contains `course.html`, `course.js`, `assets/`, `lessons/`. The desktop app resolves it via `DSA_COURSE_ROOT`, `desktop/course-root.json`, or the bundled app folder (self-contained builds).

## Not in git (must exist locally)

| Path | Purpose |
|------|---------|
| `source/` | Extracted original course files (videos, references). **Required for lesson videos.** |
| `assets/videos/` | Usually symlinks/copies created by `scripts/link_assets_from_source.py` |
| `reference/python/` | Symlinks to reference code |
| `desktop/course-root.json` | Machine-specific absolute path (gitignored). Copy from `desktop/course-root.json.example`. |
| `node_modules/`, `dist/`, `dist-contained/`, `dist-win/`, `dist-contained-win/` | Build artifacts |

If the user only cloned this repo, **videos will not work** until they provide `source/` (from their own licensed course export) and run the linker script below.

---

## Mission: Windows user, full desktop app

**Goal:** `npm start` opens the app; lessons play; Practice → Run executes Python/Java tests.

### 1. Prerequisites (install if missing)

| Tool | Verify | Notes |
|------|--------|-------|
| **Node.js 20+ LTS** | `node -v` | Required for Electron |
| **Python 3.10+** | `python --version` | Must be on PATH; installer: check “Add python.exe to PATH” |
| **Java JDK 17+** (optional) | `java -version` & `javac -version` | Only for Java practice stubs |
| **Git** | `git --version` | To clone repo |

### 2. Clone and install

```powershell
git clone <REPO_URL> neetcode-dsa-beginners
cd neetcode-dsa-beginners
npm install
```

If `npm install` fails on `esbuild` or native modules, install [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) with “Desktop development with C++”, then retry.

### 3. Course content (`source/`)

1. Confirm `source/` exists and contains video files (user supplies from their course export).
2. If `assets/videos/` is empty or broken (common after zip from Mac):

```powershell
python scripts\link_assets_from_source.py source
python scripts\create_study_files.py
```

On macOS/Linux use `python3` instead of `python`.

### 4. Point the desktop app at the course folder

Create `desktop/course-root.json` (or set env var `DSA_COURSE_ROOT`):

```json
{
  "courseRoot": "C:\\Users\\<name>\\path\\to\\neetcode-dsa-beginners"
}
```

Use **forward slashes or escaped backslashes** in JSON. Example:

```json
{
  "courseRoot": "C:/Users/jane/Courses/neetcode-dsa-beginners"
}
```

Or in PowerShell for one session:

```powershell
$env:DSA_COURSE_ROOT = (Get-Location).Path
npm start
```

### 5. Run the app

```powershell
npm start
```

**Browser-only fallback** (no Run tests in UI): open `course.html` in Chrome/Edge.

### 6. Verify practice runner

```powershell
python practice\run.py two-sum
python practice\run_java.py two-sum
```

Electron uses `python` on Windows and `python3` on macOS/Linux (`DSA_PYTHON` overrides both).

### 7. Build a shareable Windows `.exe` (optional)

On a **Windows** machine:

```powershell
npm run make:win:self-contained
```

Output: `dist-contained-win/NeetCode Ultimate Self Contained-win32-x64/`

Zip that folder and send it. First launch may show **SmartScreen** → “More info” → “Run anyway” (unsigned app).

**Do not send a Mac `.app` to a Windows user.**

---

## Troubleshooting (decision tree)

| Symptom | Likely cause | Fix |
|---------|----------------|-----|
| **“DSA Course Not Found”** | Wrong/missing `course-root.json` or lightweight `.exe` without course files | Set `courseRoot` to folder containing `course.html`; or use self-contained build; or set `DSA_COURSE_ROOT` |
| **Videos don’t play** | Missing `source/` or broken symlinks after zip | Run `link_assets_from_source.py`; ensure real `.mp4` files under `assets/videos/` |
| **Run tests: spawn python ENOENT** | Python not on PATH | Install Python; reopen terminal; try `DSA_PYTHON=C:\Path\to\python.exe` |
| **Java tests fail** | JDK not installed | Install JDK 17+, ensure `java` and `javac` on PATH |
| **`npm start` does nothing / electron not found** | `npm install` not run | `npm install` in repo root |
| **Mac app on Windows** | Wrong artifact | Build with `make:win` on Windows |

---

## macOS notes (brief)

- Lightweight app: `npm run make:mac` → needs sibling course folder + `desktop/course-root.json`.
- Self-contained: `npm run make:mac:self-contained` → `dist-contained/.../*.app`
- Install: copy `.app` to `/Applications`; fix `course-root.json` if the course folder moved.

See `docs/DISTRIBUTION.md` for sharing with friends.

---

## Key paths for agents

| File | Role |
|------|------|
| `desktop/main.js` | Electron main process, course root resolution, test runner spawn |
| `desktop/preload.js` | IPC bridge `window.dsaCourse` |
| `course.html` / `course.js` | Web UI |
| `data/neetcode150.js` | Roadmap graph data |
| `practice/run.py` | Python test runner |
| `scripts/post_pack_self_contained.js` | Post-pack asset linking (all platforms) |
| `package.json` | `start`, `make:win`, `make:mac`, etc. |

---

## Commands reference

```bash
# Dev
npm start

# Regenerate roadmap support (optional)
python3 scripts/import_neetcode150.py /path/to/NeetCode-150/README.md
python3 scripts/generate_neetcode150_support.py

# Windows pack (on Windows)
npm run make:win
npm run make:win:self-contained

# macOS pack (on Mac)
npm run make:mac
npm run make:mac:self-contained
```

---

## Legal

Course videos and `source/` are **not redistributed** in this git repo. Only set up for users who already have the right to use that material.
