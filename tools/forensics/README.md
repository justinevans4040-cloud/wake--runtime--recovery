# Lenovo Justin Profile Exhaustive Forensic Catalog

This package preserves the existing ForgeFront forensic scanner and provides a
Windows PowerShell launcher for exhaustively cataloging the exact Lenovo profile
root `C:\Users\justi`.

## Canonical files (LOCKED 2026-08-19)

**Repo path (source of truth):**

```text
wake--runtime--recovery/tools/forensics/
```

**Lenovo clone:**

```text
C:\Users\justi\WORKSPACE\Active_Projects\_repo_template_rollout\wake--runtime--recovery\tools\forensics\
```

**Public mirror (always keep in sync with repo):**

```text
C:\Users\Public\Documents\ForgeFront\forensics\
```

**GitHub:** https://github.com/justinevans4040-cloud/wake--runtime--recovery — see root `README.md` START HERE.

- `forgefront_dell_forensic_scan.sh`: recovered original shell wrapper with the
  full Python content-aware forensic scanner (`dell_forensic_scanner_v1.py`) embedded inside it.
- `Run-LenovoExistingForensicScanner.ps1`: Windows launcher that locates the
  recovered shell wrapper, extracts its embedded Python, and runs that scanner
  against the entire `C:\Users\justi` tree, including hidden directories such
  as `.cursor` and the Azure MCP `tools` directory containing `postgres.json`.
- `data-locations-nas-2026-08-10.txt`: known Dell Vault, catalog, report, agent,
  media, import, and backup locations.

## Scan behavior

- Recursively enumerates every file in `C:\Users\justi`.
- Reads every byte of every file through SHA-256 and records it in
  `EVERY_FILE_SHA256.csv`.
- Reads file content rather than relying on filenames.
- Inspects text, ZIP/Office archives, TAR archives, and SQLite schemas.
- Records known ForgeFront, WAKE, agent, and engine content tags.
- Runs the existing content-aware scanner against the same exact folder.
- Verifies the SQLite row count equals the full-file manifest count.
- Fails instead of claiming completion when any file is unreadable, any scanner
  error occurs, any catalog hash is missing, or the counts differ.
- Writes `BURIED_TREASURE_POSTGRES_TARGET.csv` with the exact path, size,
  modified time, SHA-256, and catalog status of the reported `postgres.json`.
- Writes output under
  `C:\Users\Public\Documents\ForgeFront\LenovoCatalogs`, outside the profile
  being scanned.
- Does not copy payload files.
- Does not move or rename original files.
- Does not send scan output to the Dell or GitHub automatically.

## Run

From Windows PowerShell:

```powershell
PowerShell -ExecutionPolicy Bypass -File "C:\Users\Public\Documents\ForgeFront\forensics\Run-LenovoExistingForensicScanner.ps1"
```

Justin runs this. Agents do not auto-launch. Use a visible window if Justin orders a run.

The launcher checks the repo folder, Public mirror, then Downloads/Documents/Cursor.

The reported buried-treasure target is:

`C:\Users\justi\.cursor\projects\c-Users-justi-Desktop-Crave-It-Create-It-crave-it-create-it\mcps\plugin-azure-azure\tools\postgres.json`

## Provenance

Recovered shell scanner SHA-256:
`6ec32757fea3e4e819450373d94de4d8257d668655ed00eb3e925943198e97b8`

The scanner logic is preserved from the embedded Python in the recovered shell
script. The Lenovo launcher changes the source and output locations only.

## Three-slice IP search

`Invoke-ForgeFrontThreeSliceSearch.ps1` waits for a catalog whose
`VERIFICATION.txt` says `VERIFIED COMPLETE: True`, then divides every catalog
row into three balanced, non-overlapping ranges and searches them in parallel.

Priority order in `TOP_WINS_FASTAPI_SALES_AGENTS_PYTHON.csv`:

1. FastAPI and API-backend evidence
2. Sales, CRM, lead, outreach, revenue, proposal, booking, and payment evidence
3. Agent and persona evidence
4. Every userspace Python file

The search uses paths and catalog metadata, then reopens every text/code source
and stream-searches its full contents. Vendor caches remain in the complete
inventory but are excluded from the top-wins list. It also compares Lenovo
SHA-256 values over SSH with every compatible SQLite catalog in
`/mnt/storage/forgefront-vault/10_DATABASE` and SHA-256 manifests below
`/mnt/storage/forgefront-vault`. Only hashes and matching metadata cross SSH;
payload files are never copied.

Primary outputs:

- `SLICE_1_SEARCH.csv`, `SLICE_2_SEARCH.csv`, `SLICE_3_SEARCH.csv`
- `ALL_FILES_SEARCHED.csv`
- `TOP_WINS_FASTAPI_SALES_AGENTS_PYTHON.csv`
- `BURIED_IP_CANDIDATES.csv`
- `PROJECT_CLUSTERS.csv`
- `EXACT_DUPLICATE_FILES.csv`
- `CONTENT_READ_ERRORS.csv`
- `THREE_SLICE_SUMMARY.txt`

The summary records exact slice counts, merged unique-row coverage, full-content
read failures, bytes searched, Dell comparison status, and confirms that zero
payload files were copied or moved.
