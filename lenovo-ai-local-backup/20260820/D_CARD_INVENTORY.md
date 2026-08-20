# D-card inventory — Lenovo AI local backup

- **Machine:** Lenovo (Justin)
- **Card:** D: Removable ~30GB micro (Realtek CardReader), exFAT
- **Root on card:** `D:\AI_LOCAL_BACKUP`
- **Captured:** 2026-08-20 09:37:18 -07:00
- **Total on D:** 116866 files / 12.08 GB
- **GitHub branch:** `ai-local-backup-20260820` in `wake--runtime--recovery`
- **GitHub path:** `lenovo-ai-local-backup/20260820/`

## How this is split (smart rule)

1. **Full authoritative copy** lives on the D card.
2. **GitHub holds** the same tree for all files **under 100MB** (GitHub hard limit).
3. **Files over 100MB** are inventoried here with SHA256 and stay **only on D** until moved elsewhere.
4. After Windows reload: restore from D first; use GitHub as secondary for smaller files if the card is missing pieces.

## Sections on D

| Section | Files | Size GB | GitHub |
|---|---:|---:|---|
| Antigravity | 7272 | 0.922 | files <100MB on branch |
| Antigravity_IDE | 9577 | 1.387 | files <100MB on branch |
| Cursor_projects | 41244 | 0.272 | files <100MB on branch |
| Cursor_rules | 7 | 0 | files <100MB on branch |
| Cursor_skills | 2 | 0 | files <100MB on branch |
| Cursor_skills_cursor | 42 | 0 | files <100MB on branch |
| Gemini | 55075 | 8.464 | files <100MB on branch |
| GPT_OpenAI_Local | 3646 | 1.039 | files <100MB on branch |

## D-only large files (>100MB) — verify with SHA256

| Size MB | SHA256 | Relative path on D |
|---:|---|---|
| 2730.3 | $(@{RelPath=Gemini\antigravity-browser-profile\OptGuideOnDeviceModel\2025.8.21.1028\weights.bin; SizeMB=2730.3; SizeBytes=2862920655; SHA256=FB4AD0FA9223AD862EB88712EDD1B813BEC11B4205C8046E5878B69FED5BB084; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.SHA256) | $(@{RelPath=Gemini\antigravity-browser-profile\OptGuideOnDeviceModel\2025.8.21.1028\weights.bin; SizeMB=2730.3; SizeBytes=2862920655; SHA256=FB4AD0FA9223AD862EB88712EDD1B813BEC11B4205C8046E5878B69FED5BB084; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.RelPath) |
| 1344.5 | $(@{RelPath=Gemini\antigravity-browser-profile\OptGuideOnDeviceModel\2025.8.21.1028\cache.bin; SizeMB=1344.5; SizeBytes=1409783784; SHA256=485858D795B18686EAE535260DFE0CB27D10958B3AF55E49E83EAB92B53903F8; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.SHA256) | $(@{RelPath=Gemini\antigravity-browser-profile\OptGuideOnDeviceModel\2025.8.21.1028\cache.bin; SizeMB=1344.5; SizeBytes=1409783784; SHA256=485858D795B18686EAE535260DFE0CB27D10958B3AF55E49E83EAB92B53903F8; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.RelPath) |
| 270.8 | $(@{RelPath=GPT_OpenAI_Local\Codex\bin\f71e347eb70b3d24\codex.exe; SizeMB=270.8; SizeBytes=283921712; SHA256=539D351A0F87D4186673A3BD65A480B2E87EBEB7324045019A2D23729770C092; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.SHA256) | $(@{RelPath=GPT_OpenAI_Local\Codex\bin\f71e347eb70b3d24\codex.exe; SizeMB=270.8; SizeBytes=283921712; SHA256=539D351A0F87D4186673A3BD65A480B2E87EBEB7324045019A2D23729770C092; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.RelPath) |
| 234.4 | $(@{RelPath=GPT_OpenAI_Local\Codex\bin\codex.exe; SizeMB=234.4; SizeBytes=245812016; SHA256=DD4ADF302B112FDC30FCE509A5E261A0A6F1118DC58AC2DA636EB84E0A6B3E3E; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.SHA256) | $(@{RelPath=GPT_OpenAI_Local\Codex\bin\codex.exe; SizeMB=234.4; SizeBytes=245812016; SHA256=DD4ADF302B112FDC30FCE509A5E261A0A6F1118DC58AC2DA636EB84E0A6B3E3E; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.RelPath) |
| 215 | $(@{RelPath=Gemini\antigravity\scratch\wake-engine-v6\release\win-unpacked\WAKE Engine V6.exe; SizeMB=215; SizeBytes=225453056; SHA256=AE12D6B327D07EF2659B9FF0FCBE46C6E16CF1F7E0C100AC3DF78FA1CB70E9C3; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.SHA256) | $(@{RelPath=Gemini\antigravity\scratch\wake-engine-v6\release\win-unpacked\WAKE Engine V6.exe; SizeMB=215; SizeBytes=225453056; SHA256=AE12D6B327D07EF2659B9FF0FCBE46C6E16CF1F7E0C100AC3DF78FA1CB70E9C3; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.RelPath) |
| 215 | $(@{RelPath=Gemini\antigravity\scratch\wake-engine-v6\node_modules\electron\dist\electron.exe; SizeMB=215; SizeBytes=225448960; SHA256=67CFF2CE5AC7976408AAC30E17E9266443A351B44EC1EE613B444867A78DC9D7; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.SHA256) | $(@{RelPath=Gemini\antigravity\scratch\wake-engine-v6\node_modules\electron\dist\electron.exe; SizeMB=215; SizeBytes=225448960; SHA256=67CFF2CE5AC7976408AAC30E17E9266443A351B44EC1EE613B444867A78DC9D7; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.RelPath) |
| 120.2 | $(@{RelPath=Gemini\antigravity-browser-profile\OptGuideOnDeviceClassifierModel\2026.2.12.1554\weights.bin; SizeMB=120.2; SizeBytes=126025728; SHA256=296E3479506B23CB6462CDB77AA3EB6A09CEE1C2D8E8B3BB76C755A147D585D1; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.SHA256) | $(@{RelPath=Gemini\antigravity-browser-profile\OptGuideOnDeviceClassifierModel\2026.2.12.1554\weights.bin; SizeMB=120.2; SizeBytes=126025728; SHA256=296E3479506B23CB6462CDB77AA3EB6A09CEE1C2D8E8B3BB76C755A147D585D1; Location=D:\AI_LOCAL_BACKUP only (excluded from git >100MB)}.RelPath) |

## Restore cheat sheet

```text
D:\AI_LOCAL_BACKUP\GPT_OpenAI_Local  ->  %LOCALAPPDATA%\OpenAI
D:\AI_LOCAL_BACKUP\Gemini            ->  %USERPROFILE%\.gemini
D:\AI_LOCAL_BACKUP\Antigravity      ->  %USERPROFILE%\.antigravity
D:\AI_LOCAL_BACKUP\Antigravity_IDE  ->  %USERPROFILE%\.antigravity-ide
D:\AI_LOCAL_BACKUP\Cursor_projects   ->  %USERPROFILE%\.cursor\projects
D:\AI_LOCAL_BACKUP\Cursor_skills     ->  %USERPROFILE%\.cursor\skills
D:\AI_LOCAL_BACKUP\Cursor_rules      ->  %USERPROFILE%\.cursor\rules
D:\AI_LOCAL_BACKUP\Cursor_skills_cursor -> %USERPROFILE%\.cursor\skills-cursor
```

Also see: `LARGE_FILES_EXCLUDED.md`, `D_CARD_FILE_MANIFEST.csv` (generated companion).

