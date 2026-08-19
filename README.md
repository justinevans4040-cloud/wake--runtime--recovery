# wake--runtime--recovery

**GitHub:** https://github.com/justinevans4040-cloud/wake--runtime--recovery

---

## START HERE — Forensic file-search scanner (CANONICAL)

This is the **most important tool** in this repo. Do not lose it. Do not reinvent it. Do not run it silently.

### What it is

| Piece | File | Role |
|---|---|---|
| **Scanner core** | `tools/forensics/forgefront_dell_forensic_scan.sh` | Embeds `dell_forensic_scanner_v1.py` — SHA-256 every file, FTS5 `file_search`, content tags, archive/SQLite inspection |
| **Lenovo runner** | `tools/forensics/Run-LenovoExistingForensicScanner.ps1` | Windows launcher — scans `C:\Users\justi`, writes catalog to Public Documents |
| **Three-slice search** | `tools/forensics/Invoke-ForgeFrontThreeSliceSearch.ps1` | Parallel IP search after catalog is verified |
| **Drive index** | `tools/forensics/drive-index/` | Family move plans, Google Drive batch builder |
| **Full docs** | `tools/forensics/README.md` | Behavior, outputs, verification rules |

### Canonical paths on Lenovo (2026-08-19 locked)

**Repo (source of truth — clone or pull here):**

```text
C:\Users\justi\WORKSPACE\Active_Projects\_repo_template_rollout\wake--runtime--recovery\tools\forensics\
```

**Public mirror (survives profile moves — always copy from repo, never edit only here):**

```text
C:\Users\Public\Documents\ForgeFront\forensics\
```

**Scan output (never inside the profile being scanned):**

```text
C:\Users\Public\Documents\ForgeFront\LenovoCatalogs\
```

**Dell vault (Ubuntu — Dell clone catalog):**

```text
/mnt/storage/forgefront-vault/13_MANIFESTS/dell_forensic_scanner_v1.py
/mnt/storage/forgefront-vault/10_DATABASE/dell_forensic_catalog_20260807.sqlite
```

### Run (Justin runs this — agents do NOT auto-launch)

**ONE SHOT — full catalog + index + wipe readiness:**

```cmd
C:\Users\Public\Documents\ForgeFront\forensics\RUN_ONCE_LENOVO_CATALOG_AND_INDEX.cmd
```

See `tools/forensics/RUN_ONCE_README.md` and `WIPE_LENOVO_AFTER_CATALOG.md`.

Scanner only (Phase 1):

```powershell
PowerShell -ExecutionPolicy Bypass -File "C:\Users\Public\Documents\ForgeFront\forensics\Run-LenovoExistingForensicScanner.ps1"
```

### Agent rules (HARD)

1. **Location:** If asked for the forensic scanner, cite this README and `tools/forensics/` — never search the whole profile blind.
2. **No silent runs:** Do not start scans, robocopy moves, rclone pushes, or bulk offloads in background without a **visible window** Justin can watch, unless Justin explicitly says **go** in that thread.
3. **No inventing:** Do not write a replacement scanner. Use `forgefront_dell_forensic_scan.sh` / extracted `dell_forensic_scanner_v1.py`.
4. **Mirror on change:** After editing scanner files in the repo, copy to `C:\Users\Public\Documents\ForgeFront\forensics\`.

---

## Repo purpose

Preservation-first recovery for WAKE runtime, sales agents, Houston lineage, and ForgeFront IP. Index before move. Copy before delete. Verify before claiming done.

| Area | Path |
|---|---|
| Recovery log | `docs/recovery/recovery-log.md` |
| Source map | `docs/recovery/source-map.md` |
| Drive index template | `docs/recovery/drive-index-template.md` |
| Unresolved items | `docs/recovery/unresolved-items.md` |
| Recovered artifacts | `recovered/` |
| Provenance | `provenance/` |

See `STATUS.md`, `GOVERNANCE.md`, `CHANGELOG.md`.
