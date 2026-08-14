#!/usr/bin/env python3
"""
Build a Google Drive offload batch from a WAKE family move plan.

This script does not upload, copy, move, or delete files. It writes:
  - selected-offload.csv
  - upload-and-verify.ps1
  - verified-offload.csv
  - verified-offload-success.json
  - delete-after-verified.ps1
  - OFFLOAD-RUNBOOK.md

Run the generated upload script first. Run the generated delete script only
after the upload script writes verified-offload-success.json.
"""

from __future__ import annotations

import argparse
import csv
import hashlib
import json
import re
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

DEFAULT_EXCLUDED_ROOTS = {
    "appdata",
    ".android",
    ".antigravity",
    ".azure",
    ".cache",
    ".cargo",
    ".conda",
    ".config",
    ".cursor",
    ".docker",
    ".dotnet",
    ".git",
    ".gradle",
    ".ipython",
    ".jupyter",
    ".matplotlib",
    ".nuget",
    ".npm",
    ".ssh",
    ".templateengine",
    ".vscode",
    "androidstudioprojects",
    "antigravity.github.8.1.2026",
    "source",
    "repos",
    "workspace",
}

DEFAULT_EXCLUDED_EXTENSIONS = {
    ".lnk",
    ".url",
}

DEFAULT_PROTECTED_FILENAMES = {
    "desktop.ini",
    "ntuser.dat",
    "ntuser.dat.log1",
    "ntuser.dat.log2",
    "ntuser.ini",
    "thumbs.db",
}


def relative_to_root(path: Path, root: Path) -> str:
    try:
        rel = path.relative_to(root)
    except ValueError:
        raise SystemExit(f"Path is outside source root: {path}")
    return rel.as_posix()


def safe_remote_segment(value: str) -> str:
    value = value.strip().strip(".")
    value = re.sub(r'[<>:"\\|?*\x00-\x1f]+', "_", value)
    value = re.sub(r"\s+", " ", value)
    return value[:120] or "_"


def family_remote_path(remote: str, family: str, relative_path: str) -> str:
    clean_remote = remote.rstrip("/")
    clean_family = safe_remote_segment(family)
    return f"{clean_remote}/{clean_family}/{relative_path}"


def relative_root(relative_path: str) -> str:
    return relative_path.replace("\\", "/").split("/", 1)[0].lower()


def excluded_by_default(relative_path: str, excluded_roots: set[str]) -> bool:
    root = relative_root(relative_path)
    return root in excluded_roots or root.startswith(".")


def protected_file(relative_path: str, excluded_extensions: set[str], protected_filenames: set[str]) -> bool:
    path = Path(relative_path)
    name = path.name.lower()
    suffix = path.suffix.lower()
    return name in protected_filenames or suffix in excluded_extensions


def remote_parent_path(remote_path: str) -> str:
    parent, sep, _name = remote_path.rpartition("/")
    if not sep:
        raise SystemExit(f"Remote path has no parent folder: {remote_path}")
    return parent


def ps_literal(value: object) -> str:
    return "'" + str(value).replace("'", "''") + "'"


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--plan", required=True, help="family-move-plan.csv")
    parser.add_argument("--source-root", default=r"C:\Users\justi")
    parser.add_argument("--output", required=True, help="Output batch folder")
    parser.add_argument("--families", nargs="*", default=DEFAULT_FAMILIES)
    parser.add_argument("--limit", type=int, default=0, help="Optional row limit for first batch")
    parser.add_argument("--remote", default="gdrive:WAKE_OFFLOAD/JUSTI_PROFILE")
    parser.add_argument(
        "--include-hidden-roots",
        action="store_true",
        help="Include dot-prefixed or live app/config roots. Default excludes them for delete-safe offload batches.",
    )
    parser.add_argument(
        "--include-protected-files",
        action="store_true",
        help="Include shortcuts and profile/control filenames. Use for full upload-all lanes.",
    )
    parser.add_argument(
        "--exclude-roots",
        nargs="*",
        default=sorted(DEFAULT_EXCLUDED_ROOTS),
        help="Top-level source-root folders to skip unless --include-hidden-roots is set.",
    )
    parser.add_argument(
        "--extra-exclude-roots",
        nargs="*",
        default=[],
        help="Additional top-level source-root folders to skip.",
    )
    parser.add_argument(
        "--exclude-extensions",
        nargs="*",
        default=sorted(DEFAULT_EXCLUDED_EXTENSIONS),
        help="File extensions to skip by default, for example .lnk.",
    )
    parser.add_argument(
        "--protected-filenames",
        nargs="*",
        default=sorted(DEFAULT_PROTECTED_FILENAMES),
        help="Exact filenames to never include in default delete-safe batches.",
    )
    args = parser.parse_args()

    plan = Path(args.plan)
    source_root = Path(args.source_root)
    output = Path(args.output)
    output.mkdir(parents=True, exist_ok=True)

    wanted = set(args.families)
    excluded_roots = {item.lower().strip("\\/") for item in args.exclude_roots}
    excluded_roots.update(item.lower().strip("\\/") for item in args.extra_exclude_roots)
    excluded_extensions = {item.lower() if item.startswith(".") else "." + item.lower() for item in args.exclude_extensions}
    protected_filenames = {item.lower() for item in args.protected_filenames}
    selected = []
    skipped_missing = 0
    with plan.open("r", newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        for row in reader:
            if row.get("family") not in wanted:
                continue
            source_path = Path(row["source_path"])
            row["relative_path"] = relative_to_root(source_path, source_root)
            if not args.include_hidden_roots and excluded_by_default(row["relative_path"], excluded_roots):
                continue
            if not args.include_protected_files and protected_file(row["relative_path"], excluded_extensions, protected_filenames):
                continue
            if not source_path.is_file():
                skipped_missing += 1
                continue
            row["remote_path"] = family_remote_path(args.remote, row["family"], row["relative_path"])
            row["remote_parent_path"] = remote_parent_path(row["remote_path"])
            selected.append(row)
            if args.limit and len(selected) >= args.limit:
                break

    selected_csv = output / "selected-offload.csv"
    upload_script = output / "upload-and-verify.ps1"
    verified_csv = output / "verified-offload.csv"
    success_marker = output / "verified-offload-success.json"
    delete_script = output / "delete-after-verified.ps1"
    runbook = output / "OFFLOAD-RUNBOOK.md"
    failure_csv = output / "upload-verify-errors.csv"

    fields = list(selected[0].keys()) if selected else [
        "id", "family", "reason", "source_path", "relative_path",
        "remote_path", "remote_parent_path", "sha256", "size_bytes"
    ]
    with selected_csv.open("w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(selected)

    selected_sha256 = hashlib.sha256(selected_csv.read_bytes()).hexdigest()
    csv_ps = ps_literal(selected_csv)
    verified_csv_ps = ps_literal(verified_csv)
    failure_csv_ps = ps_literal(failure_csv)
    success_marker_ps = ps_literal(success_marker)
    source_root_ps = ps_literal(source_root)
    remote_ps = ps_literal(args.remote)

    upload_script.write_text(
        f'''[CmdletBinding()]
param()

$Csv = {csv_ps}
$VerifiedCsv = {verified_csv_ps}
$ErrorsCsv = {failure_csv_ps}
$SuccessMarker = {success_marker_ps}
$SourceRoot = {source_root_ps}
$ExpectedCsvSha256 = '{selected_sha256}'
$Remote = {remote_ps}

$ActualCsvSha256 = (Get-FileHash -LiteralPath $Csv -Algorithm SHA256).Hash.ToLowerInvariant()
if ($ActualCsvSha256 -ne $ExpectedCsvSha256) {{
  throw "Selected CSV changed after batch generation. Refusing upload."
}}

if (-not (Get-Command rclone -ErrorAction SilentlyContinue)) {{
  throw "rclone was not found. Install/configure rclone before offload."
}}

$Rows = @(Import-Csv -LiteralPath $Csv)
$Verified = New-Object System.Collections.Generic.List[object]
$Errors = New-Object System.Collections.Generic.List[object]
$SourceRootFull = [System.IO.Path]::GetFullPath($SourceRoot).TrimEnd('\\')

foreach ($Row in $Rows) {{
  $Source = [System.IO.Path]::GetFullPath($Row.source_path)
  if (-not ($Source.StartsWith($SourceRootFull + '\\', [System.StringComparison]::OrdinalIgnoreCase))) {{
    $Errors.Add([pscustomobject]@{{ id=$Row.id; source_path=$Row.source_path; remote_path=$Row.remote_path; error="Source outside approved root" }})
    continue
  }}
  if (-not (Test-Path -LiteralPath $Source -PathType Leaf)) {{
    $Errors.Add([pscustomobject]@{{ id=$Row.id; source_path=$Source; remote_path=$Row.remote_path; error="Source file missing" }})
    continue
  }}
  if (-not ($Row.sha256 -match '^[0-9a-fA-F]{{64}}$')) {{
    $Errors.Add([pscustomobject]@{{ id=$Row.id; source_path=$Source; remote_path=$Row.remote_path; error="Missing or invalid SHA256 in manifest" }})
    continue
  }}
  $LocalSha = (Get-FileHash -LiteralPath $Source -Algorithm SHA256).Hash.ToLowerInvariant()
  if ($LocalSha -ne $Row.sha256.ToLowerInvariant()) {{
    $Errors.Add([pscustomobject]@{{ id=$Row.id; source_path=$Source; remote_path=$Row.remote_path; error="Local SHA256 changed before upload" }})
    continue
  }}

  & rclone copyto $Source $Row.remote_path --progress
  if ($LASTEXITCODE -ne 0) {{
    $Errors.Add([pscustomobject]@{{ id=$Row.id; source_path=$Source; remote_path=$Row.remote_path; error="rclone copyto failed with exit code $LASTEXITCODE" }})
    continue
  }}

  if ([string]::IsNullOrWhiteSpace($Row.remote_parent_path)) {{
    $Errors.Add([pscustomobject]@{{ id=$Row.id; source_path=$Source; remote_path=$Row.remote_path; error="Missing remote parent path" }})
    continue
  }}

  & rclone check $Source $Row.remote_parent_path --one-way
  if ($LASTEXITCODE -ne 0) {{
    $Errors.Add([pscustomobject]@{{ id=$Row.id; source_path=$Source; remote_path=$Row.remote_path; error="rclone check failed with exit code $LASTEXITCODE" }})
    continue
  }}

  $Verified.Add([pscustomobject]@{{
    id=$Row.id
    source_path=$Source
    remote_path=$Row.remote_path
    sha256=$Row.sha256.ToLowerInvariant()
    size_bytes=$Row.size_bytes
    verified_at=(Get-Date).ToString("o")
    verify_status="VERIFIED"
  }})
}}

$Verified | Export-Csv -NoTypeInformation -Encoding UTF8 -LiteralPath $VerifiedCsv
if ($Errors.Count -gt 0) {{
  $Errors | Export-Csv -NoTypeInformation -Encoding UTF8 -LiteralPath $ErrorsCsv
  throw "Upload/verify failed for $($Errors.Count) rows. No success marker written."
}}

$VerifiedCsvSha256 = (Get-FileHash -LiteralPath $VerifiedCsv -Algorithm SHA256).Hash.ToLowerInvariant()
$Marker = [pscustomobject]@{{
  selected_csv=$Csv
  selected_csv_sha256=$ExpectedCsvSha256
  verified_csv=$VerifiedCsv
  verified_csv_sha256=$VerifiedCsvSha256
  remote=$Remote
  selected_count=$Rows.Count
  verified_count=$Verified.Count
  completed=(Get-Date).ToString("o")
}}
$Marker | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath $SuccessMarker -Encoding UTF8
$Marker | Format-List
''',
        encoding="utf-8",
    )

    delete_script.write_text(
        f'''[CmdletBinding()]
param(
  [switch]$ConfirmDelete
)

$Csv = {csv_ps}
$VerifiedCsv = {verified_csv_ps}
$SuccessMarker = {success_marker_ps}
$SourceRoot = {source_root_ps}
$ExpectedCsvSha256 = '{selected_sha256}'
if (-not $ConfirmDelete) {{
  throw "Refusing to delete. Re-run with -ConfirmDelete only after rclone check succeeds."
}}

$ActualCsvSha256 = (Get-FileHash -LiteralPath $Csv -Algorithm SHA256).Hash.ToLowerInvariant()
if ($ActualCsvSha256 -ne $ExpectedCsvSha256) {{
  throw "Selected CSV changed after batch generation. Refusing delete."
}}
if (-not (Test-Path -LiteralPath $SuccessMarker -PathType Leaf)) {{
  throw "Verification success marker is missing. Refusing delete."
}}
$Marker = Get-Content -LiteralPath $SuccessMarker -Raw | ConvertFrom-Json
if ($Marker.selected_csv_sha256 -ne $ExpectedCsvSha256) {{
  throw "Verification marker does not match selected CSV. Refusing delete."
}}
$ActualVerifiedCsvSha256 = (Get-FileHash -LiteralPath $VerifiedCsv -Algorithm SHA256).Hash.ToLowerInvariant()
if ($Marker.verified_csv_sha256 -ne $ActualVerifiedCsvSha256) {{
  throw "Verified CSV changed after upload verification. Refusing delete."
}}

$Rows = @(Import-Csv -LiteralPath $Csv)
$VerifiedRows = @(Import-Csv -LiteralPath $VerifiedCsv)
if ([int]$Marker.selected_count -ne $Rows.Count -or [int]$Marker.verified_count -ne $VerifiedRows.Count) {{
  throw "Verification marker row counts do not match current CSV files. Refusing delete."
}}
$VerifiedById = @{{}}
foreach ($VerifiedRow in $VerifiedRows) {{
  if ($VerifiedRow.verify_status -eq "VERIFIED") {{
    $VerifiedById[$VerifiedRow.id] = $VerifiedRow
  }}
}}
if ($VerifiedById.Count -ne $Rows.Count) {{
  throw "Verified row count does not match selected row count. Refusing delete."
}}

$SourceRootFull = [System.IO.Path]::GetFullPath($SourceRoot).TrimEnd('\\')
$Deleted = 0
$Missing = 0
$Errors = @()

foreach ($Row in $Rows) {{
  $Path = [System.IO.Path]::GetFullPath($Row.source_path)
  if (-not ($Path.StartsWith($SourceRootFull + '\\', [System.StringComparison]::OrdinalIgnoreCase))) {{
    $Errors += [pscustomobject]@{{ source_path = $Path; error = "Source outside approved root" }}
    continue
  }}
  if (-not $VerifiedById.ContainsKey($Row.id)) {{
    $Errors += [pscustomobject]@{{ source_path = $Path; error = "Row was not verified" }}
    continue
  }}
  $VerifiedRow = $VerifiedById[$Row.id]
  if ($VerifiedRow.source_path -ne $Path -or $VerifiedRow.remote_path -ne $Row.remote_path -or $VerifiedRow.sha256 -ne $Row.sha256.ToLowerInvariant()) {{
    $Errors += [pscustomobject]@{{ source_path = $Path; error = "Verified row does not match selected row" }}
    continue
  }}
  if (-not ($Row.sha256 -match '^[0-9a-fA-F]{{64}}$')) {{
    $Errors += [pscustomobject]@{{ source_path = $Path; error = "Missing or invalid SHA256 in selected CSV" }}
    continue
  }}
  if (-not (Test-Path -LiteralPath $Path -PathType Leaf)) {{
    $Missing++
    continue
  }}
  try {{
    $LocalSha = (Get-FileHash -LiteralPath $Path -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($LocalSha -ne $Row.sha256.ToLowerInvariant()) {{
      throw "Local SHA256 changed after verification"
    }}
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
- `upload-and-verify.ps1`: uploads each file to its family folder and verifies it.
- `verified-offload.csv`: generated only by successful per-file verification.
- `verified-offload-success.json`: required deletion gate.
- `delete-after-verified.ps1`: guarded local delete script.

Skipped missing local sources while building this batch: `{skipped_missing}`

## Required remote

Configured rclone remote:

`{args.remote}`

If `gdrive:` is not configured, run:

```powershell
rclone config
```

## Upload and verify without local duplicate storage

```powershell
PowerShell -ExecutionPolicy Bypass -File "{upload_script}"
```

## Delete local originals only after check succeeds

```powershell
PowerShell -ExecutionPolicy Bypass -File "{delete_script}" -ConfirmDelete
```

Do not run the delete step unless `verified-offload-success.json` exists and
the upload script completed without errors.
""",
        encoding="utf-8",
    )

    print(f"Rows selected: {len(selected)}")
    print(f"Selected CSV: {selected_csv}")
    print(f"Upload/verify script: {upload_script}")
    print(f"Runbook: {runbook}")
    print("No files were copied, moved, uploaded, or deleted.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
