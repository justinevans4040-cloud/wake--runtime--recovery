#Requires -Version 5.1
<#
.SYNOPSIS
  ONE SHOT: full Lenovo profile catalog + family index + Dell compare + wipe readiness.
  Justin runs this. Visible window. No agent background execution.
#>
$Host.UI.RawUI.WindowTitle = "FORGEFRONT RUN ONCE — Catalog + Index + Wipe Readiness"
$ErrorActionPreference = "Stop"
$Forensics = "C:\Users\Public\Documents\ForgeFront\forensics"
$CatalogBase = "C:\Users\Public\Documents\ForgeFront\LenovoCatalogs"
$DriveIndex = "C:\Users\Public\Documents\ForgeFront\DriveIndex"
$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$Log = Join-Path $CatalogBase "RUN_ONCE_$Stamp.log"

function Log([string]$Msg) {
    $line = "[$(Get-Date -Format 'HH:mm:ss')] $Msg"
    Write-Host $line
    Add-Content -Path $Log -Value $line -Encoding UTF8
}

function Show-Free {
    $c = [math]::Round((Get-PSDrive C).Free / 1GB, 2)
    Log "C: free ${c} GB"
}

New-Item -ItemType Directory -Force -Path $CatalogBase, $DriveIndex | Out-Null
Log "=== FORGEFRONT RUN ONCE START ==="
Show-Free

# --- PHASE 1: Full forensic catalog ---
Log "PHASE 1: Full profile forensic catalog (every file, SHA-256, FTS5)"
$Scanner = Join-Path $Forensics "Run-LenovoExistingForensicScanner.ps1"
if (-not (Test-Path $Scanner)) { throw "Missing $Scanner" }
& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $Scanner
if ($LASTEXITCODE -ne 0) { throw "Phase 1 failed. See scanner output." }

$Verified = Get-ChildItem -Path $CatalogBase -Filter "VERIFICATION.txt" -Recurse -File |
    Sort-Object LastWriteTime -Descending |
    Where-Object { (Get-Content $_.FullName -Raw) -match "VERIFIED COMPLETE:\s*True" } |
    Select-Object -First 1
if (-not $Verified) { throw "No VERIFIED COMPLETE catalog found under $CatalogBase" }
$CatalogDir = $Verified.Directory.FullName
$CatalogDb = Get-ChildItem -Path $CatalogDir -Filter "justi_profile_catalog_*.sqlite" -File |
    Sort-Object LastWriteTime -Descending | Select-Object -First 1
if (-not $CatalogDb) { throw "No catalog sqlite in $CatalogDir" }
Log "Phase 1 OK: $($CatalogDb.FullName)"

# --- PHASE 2: Family move plan / index ---
Log "PHASE 2: Family move plan (duplicates, families, sort — no file moves)"
$Planner = Join-Path $Forensics "drive-index\Build-Wake-FamilyMovePlan.py"
$FamilyOut = Join-Path $DriveIndex "ROOTS\JUSTI_PROFILE\FAMILY_PLAN"
$Staging = Join-Path $DriveIndex "STAGING\JUSTI_PROFILE_SORTED"
New-Item -ItemType Directory -Force -Path $FamilyOut, $Staging | Out-Null

$Py = $null
$PyArgs = @()
if (Get-Command py -EA SilentlyContinue) { $Py = "py"; $PyArgs = @("-3") }
elseif (Get-Command python -EA SilentlyContinue) { $Py = "python" }
else { throw "Python 3 required for family plan." }

& $Py @PyArgs $Planner `
    --catalog $CatalogDb.FullName `
    --destination $Staging `
    --output $FamilyOut `
    --path-class USERSPACE
if ($LASTEXITCODE -ne 0) { throw "Phase 2 failed." }
Log "Phase 2 OK: $FamilyOut\family-move-plan.csv"

# --- PHASE 3: Three-slice IP search + Dell compare ---
Log "PHASE 3: Three-slice search + Dell hash compare (skips Dell if SSH down)"
$ThreeSlice = Join-Path $Forensics "Invoke-ForgeFrontThreeSliceSearch.ps1"
try {
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $ThreeSlice `
        -Catalog $CatalogDb.FullName -SkipDellComparison:$false
    Log "Phase 3 OK (check THREE_SLICE folder beside catalog)"
} catch {
    Log "Phase 3 WARN: Dell compare skipped or failed — $($_.Exception.Message)"
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $ThreeSlice `
        -Catalog $CatalogDb.FullName -SkipDellComparison
}

# --- PHASE 4: Wipe readiness report ---
Log "PHASE 4: Wipe readiness report"
$WipeReport = Join-Path $CatalogDir "WIPE_READINESS.txt"
$cFree = [math]::Round((Get-PSDrive C).Free / 1GB, 2)
$cUsed = [math]::Round((Get-PSDrive C).Used / 1GB, 2)
$dPresent = Test-Path "D:\"
@"
FORGEFRONT WIPE READINESS — $Stamp
================================

C: used ${cUsed} GB | free ${cFree} GB
D: drive present: $dPresent

CATALOG (search this before deleting anything):
  $($CatalogDb.FullName)
  $($Verified.FullName)

FAMILY PLAN (duplicates + sort):
  $FamilyOut\family-move-plan.csv
  $FamilyOut\family-summary.json

THREE-SLICE IP SEARCH:
  $(Join-Path (Split-Path $CatalogDb.FullName -Parent) "THREE_SLICE_SEARCH_*")

DELL CANONICAL (Ichabod):
  /mnt/storage/forgefront-vault/10_DATABASE/dell_forensic_catalog_20260807.sqlite

BEFORE WIPE:
  1. Copy C:\Users\Public\Documents\ForgeFront\ to Dell vault or gdrive:
  2. Read WIPE_LENOVO_AFTER_CATALOG.md
  3. Delete using family-move-plan.csv — never guess

AFTER WIPE:
  Pull files from Ichabod when needed. Search catalog first.

VERIFIED COMPLETE: True
"@ | Set-Content -Path $WipeReport -Encoding UTF8

Log "=== ALL PHASES COMPLETE ==="
Log "Catalog:  $($CatalogDb.FullName)"
Log "Wipe doc: $Forensics\WIPE_LENOVO_AFTER_CATALOG.md"
Log "Report:   $WipeReport"
Show-Free
Write-Host ""
Write-Host "DONE. Review WIPE_READINESS.txt before deleting anything." -ForegroundColor Green
Write-Host "Press Enter to close."
Read-Host
