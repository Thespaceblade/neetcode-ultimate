# Sharing NeetCode Ultimate

## macOS → macOS friend

1. Build: `npm run make:mac:self-contained`
2. Zip `dist-contained/NeetCode Ultimate Self Contained-darwin-arm64/NeetCode Ultimate Self Contained.app`
3. Friend: unzip → drag to Applications → first open: **right-click → Open** (unsigned app)

## macOS → Windows friend

**Do not send the `.app`.**

1. Push this repo (or send a zip of the project + their own `source/` folder).
2. Friend (or their agent) follows **`AGENTS.md`** → “Mission: Windows user”.
3. Optional: on their PC, `npm run make:win:self-contained` and zip `dist-contained-win/`.

## What to include when sending files

| Recipient needs | Include |
|-----------------|--------|
| UI + roadmap + practice stubs | This git repo |
| Lesson videos | Their own `source/` export (not in git) |
| One-click Windows app | Self-contained build from their machine |

Typical full setup size with videos: **several GB** (Drive/Dropbox/we-transfer).

## Licensing

Only share with people allowed to use the NeetCode course content.
