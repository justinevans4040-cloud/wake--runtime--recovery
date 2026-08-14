#!/usr/bin/env python3
"""
Build a Google Drive offload batch from a WAKE family move plan.

This script does not upload, copy, move, or delete files. It writes:
  - selected-offload.csv
  - rclone-files-from.txt
  - delete-after-verified.ps1
  - OFFLOAD-RUNBOOK.md

Use rclone copy + rclone check first. Run the generated delete script only after
the remote copy has been verified.
"""

from __future__ import annotations

import argparse
import csv
from pathlib import Path


DEFAULT_FAMILIES = [
    "WAKE-ForgeFront-IP",
    "Agents",
    "Operational-Papers",
    "Sales-Revenue",
    "Videos",
    "Audio",
    "Slides",
    "Spreadsheets",
]


def relative_to_root(path: Path, root: Path) -> str:
    try:
        rel = path.relative_to(root)
    except ValueError:
        raise SystemExit(f"Path is outside source root: {path}")
    return rel.as_posix()


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--plan", required=True, help="family-move-plan.csv")
    parser.add_argument("--source-root", default=r"C:\Users\justi")
    parser.add_argument("--output", required=True, help="Output batch folder")
    parser.add_argument("--families", nargs="*", default=DEFAULT_FAMILIES)
    parser.add_argument("--limit", type=int, default=0, help="Optional row limit for first batch")
    parser.add_argument("--remote", default="gdrive:WAKE_OFFLOAD/JUSTI_PROFILE")
    args = parser.parse_args()

    plan = Path(args.plan)
    source_root = Path(args.source_root)
    output = Path(args.output)
    output.mkdir(parents=True, exist_ok=True)

    wanted = set(args.families)
    selected = []
    with plan.open("r", newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        for row in reader:
            if row.get("family") not in wanted:
                continue
            source_path = Path(row["source_path"])
            row["relative_path"] = relative_to_root(source_path, source_root)
            selected.append(row)
            if args.limit and len(selected) >= args.limit:
                break

    selected_csv = output / "selected-offload.csv"
    files_from = output / "rclone-files-from.txt"
    delete_script = output / "delete-after-verified.ps1"
    runbook = output / "OFFLOAD-RUNBOOK.md"

    fields = list(selected[0].keys()) if selected else [
        "id", "family", "reason", "source_path", "relative_path", "sha256", "size_bytes"
    ]
    with selected_csv.open("w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(selected)

    with files_from.open("w", encoding="utf-8", newline="\n") as f:
        for row in selected:
            f.write(row["relative_path"] + "\n")

    delete_script.write_text(
        f'''[CmdletBinding()]
param(
  [switch]$ConfirmDelete
)

$Csv = "{selected_csv}"
if (-not $ConfirmDelete) {{
  throw "Refusing to delete. Re-run with -ConfirmDelete only after rclone check succeeds."
}}

$Rows = Import-Csv -LiteralPath $Csv
$Deleted = 0
$Missing = 0
$Errors = @()

foreach ($Row in $Rows) {{
  $Path = $Row.source_path
  if (-not (Test-Path -LiteralPath $Path -PathType Leaf)) {{
    $Missing++
    continue
  }}
  try {{
    Remove-Item -LiteralPath $Path -Force -ErrorAction Stop
    $Deleted++
  }} catch {{
    $Errors += [pscustomobject]@{{
      source_path = $Path
      error = $_.Exception.Message
    }}
  }}
}}

$Report = [pscustomobject]@{{
  csv = $Csv
  deleted = $Deleted
  missing = $Missing
  errors = $Errors.Count
  completed = (Get-Date).ToString("o")
}}
$Report | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath (Join-Path (Split-Path -Parent $Csv) "delete-report.json") -Encoding UTF8
if ($Errors.Count -gt 0) {{
  $Errors | Export-Csv -NoTypeInformation -Encoding UTF8 -LiteralPath (Join-Path (Split-Path -Parent $Csv) "delete-errors.csv")
  throw "Delete completed with errors. See delete-errors.csv"
}}
$Report | Format-List
''',
        encoding="utf-8",
    )

    family_list = ", ".join(args.families)
    runbook.write_text(
        f"""# Google Drive Offload Batch

This batch was built from:

`{plan}`

Selected families:

`{family_list}`

Rows selected: `{len(selected)}`

## Files

- `selected-offload.csv`: exact local files selected for offload.
- `rclone-files-from.txt`: relative paths for rclone.
- `delete-after-verified.ps1`: guarded local delete script.

## Required remote

Configured rclone remote:

`{args.remote}`

If `gdrive:` is not configured, run:

```powershell
rclone config
```

## Upload without local duplicate storage

```powershell
rclone copy "{source_root}" "{args.remote}" --files-from "{files_from}" --progress --transfers 4 --checkers 8 --create-empty-src-dirs
```

## Verify remote before deletion

```powershell
rclone check "{source_root}" "{args.remote}" --files-from "{files_from}" --one-way --size-only
```

## Delete local originals only after check succeeds

```powershell
PowerShell -ExecutionPolicy Bypass -File "{delete_script}" -ConfirmDelete
```

Do not run the delete step if `rclone check` reports missing or mismatched files.
""",
        encoding="utf-8",
    )

    print(f"Rows selected: {len(selected)}")
    print(f"Selected CSV: {selected_csv}")
    print(f"rclone files-from: {files_from}")
    print(f"Runbook: {runbook}")
    print("No files were copied, moved, uploaded, or deleted.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
