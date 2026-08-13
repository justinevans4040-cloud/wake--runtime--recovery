# Lenovo Desktop Forensic Catalog

This package preserves the existing ForgeFront forensic scanner and provides a
Windows PowerShell launcher for cataloging the Lenovo's active Desktop and the
reported buried-treasure Azure MCP tool data under Cursor.

## Canonical files

- `forgefront_dell_forensic_scan.sh`: recovered original shell wrapper with the
  full Python content-aware forensic scanner embedded inside it.
- `Run-LenovoExistingForensicScanner.ps1`: Windows launcher that locates the
  recovered shell wrapper, extracts its embedded Python, and runs that scanner
  against the active Windows Desktop and the exact Cursor Azure MCP `tools`
  directory containing `postgres.json`.
- `data-locations-nas-2026-08-10.txt`: known Dell Vault, catalog, report, agent,
  media, import, and backup locations.

## Scan behavior

- Computes SHA-256 for every accessible file on the active Desktop and in the
  reported Cursor Azure MCP `tools` directory.
- Reads file content rather than relying on filenames.
- Inspects text, ZIP/Office archives, TAR archives, and SQLite schemas.
- Records known ForgeFront, WAKE, agent, and engine content tags.
- Writes a separate SQLite catalog, text report, and log for each source plus a
  combined run receipt.
- Writes `BURIED_TREASURE_POSTGRES_TARGET.csv` with the exact path, size,
  modified time, SHA-256, and catalog status of the reported `postgres.json`.
- Writes output under `%LOCALAPPDATA%\ForgeFront\LenovoCatalogs`, outside the
  Desktop being scanned.
- Does not copy payload files.
- Does not move or rename original files.
- Does not send scan output to the Dell or GitHub automatically.

## Run

From Windows PowerShell:

```powershell
PowerShell -ExecutionPolicy Bypass -File "$env:USERPROFILE\Downloads\Run-LenovoExistingForensicScanner.ps1"
```

The launcher checks the known Downloads path first and searches Downloads,
Documents, and the active Desktop for the recovered shell scanner when needed.

The reported buried-treasure target is:

`C:\Users\justi\.cursor\projects\c-Users-justi-Desktop-Crave-It-Create-It-crave-it-create-it\mcps\plugin-azure-azure\tools\postgres.json`

## Provenance

Recovered shell scanner SHA-256:
`6ec32757fea3e4e819450373d94de4d8257d668655ed00eb3e925943198e97b8`

The scanner logic is preserved from the embedded Python in the recovered shell
script. The Lenovo launcher changes the source and output locations only.
