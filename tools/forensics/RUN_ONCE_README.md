# RUN ONCE — Lenovo full catalog + index + wipe readiness

**You run this. Agents do not auto-launch.**

## One command (double-click or paste)

```cmd
C:\Users\Public\Documents\ForgeFront\forensics\RUN_ONCE_LENOVO_CATALOG_AND_INDEX.cmd
```

Opens a **visible** PowerShell window. Walk away. Come back when it says **ALL PHASES COMPLETE**.

## What it does (single pass, no test runs)

| Phase | Tool | Output |
|---|---|---|
| 1 | `Run-LenovoExistingForensicScanner.ps1` | Full `C:\Users\justi` catalog — every file SHA-256, FTS5 search, content tags |
| 2 | `Build-Wake-FamilyMovePlan.py` | `family-move-plan.csv` + `family-summary.json` — duplicates, families, sort plan |
| 3 | `Invoke-ForgeFrontThreeSliceSearch.ps1` | IP search + Dell hash compare (if SSH to Ichabod works) |
| 4 | Wipe readiness report | `WIPE_READINESS.txt` — what is safe to delete after you review |

## Where results land

```text
C:\Users\Public\Documents\ForgeFront\LenovoCatalogs\JUSTI_PROFILE_EXHAUSTIVE_<stamp>\
C:\Users\Public\Documents\ForgeFront\DriveIndex\ROOTS\JUSTI_PROFILE\FAMILY_PLAN\
```

**Search the catalog:** open the `.sqlite` in DB Browser or use `Inspect-WakeCatalog.py`.

## Before you wipe Lenovo

1. Phase 1 must show `VERIFIED COMPLETE: True` in `VERIFICATION.txt`
2. Copy `C:\Users\Public\Documents\ForgeFront\` to **Ichabod vault** (Dell is canonical):
   ```text
   /mnt/storage/forgefront-vault/10_DATABASE/
   /mnt/storage/forgefront-vault/13_MANIFESTS/
   ```
3. Read `WIPE_LENOVO_AFTER_CATALOG.md` in this folder
4. **Then** wipe profile junk — pull from Ichabod when you need files

## Dell (Ichabod) — already has most of it

```text
/mnt/storage/forgefront-vault/10_DATABASE/dell_forensic_catalog_20260807.sqlite
/mnt/storage/forgefront-vault/13_MANIFESTS/dell_forensic_scanner_v1.py
```

Phase 3 cross-checks Lenovo SHA-256 against Dell catalogs over SSH (`the_founder@100.77.131.28`).

## D: drive note

If `D:\` is not mounted, earlier C→D offloads are **not visible**. Dell vault + Google Drive (`gdrive:` via rclone) are the recovery paths. Plug D: back in before wipe if you need that copy local.

## Runtime

Phase 1 on a full profile: **hours**, not minutes. That is normal. The window shows progress (`/ETA`). Do not kill it.

## After wipe — Lenovo stays lean

Keep on Lenovo only:

- Windows + apps + Cursor
- ForgeFront active repos (2–3 max)
- `C:\Users\Public\Documents\ForgeFront\` (catalogs + forensics tools)

Everything else: search catalog → pull from Ichabod when needed.
